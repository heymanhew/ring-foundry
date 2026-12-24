(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ql="183",ns={ROTATE:0,DOLLY:1,PAN:2},ir={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kh=0,Vc=1,Jh=2,Ta=1,Qh=2,Is=3,lr=0,In=1,Zt=2,zi=0,is=1,Gc=2,Hc=3,Wc=4,ef=5,_r=100,tf=101,nf=102,rf=103,sf=104,af=200,of=201,lf=202,cf=203,Yo=204,jo=205,uf=206,df=207,hf=208,ff=209,pf=210,mf=211,gf=212,_f=213,vf=214,Zo=0,Ko=1,Jo=2,os=3,Qo=4,el=5,tl=6,nl=7,Yl=0,xf=1,Mf=2,Si=0,pd=1,md=2,gd=3,jl=4,_d=5,vd=6,xd=7,Md=300,wr=301,ls=302,co=303,uo=304,Xa=306,il=1e3,ki=1001,rl=1002,bn=1003,Sf=1004,Ks=1005,Cn=1006,ho=1007,Sr=1008,Yn=1009,Sd=1010,yd=1011,Gs=1012,Zl=1013,bi=1014,oi=1015,Gi=1016,Kl=1017,Jl=1018,Hs=1020,bd=35902,Ed=35899,wd=1021,Td=1022,li=1023,Hi=1026,yr=1027,Ql=1028,ec=1029,cs=1030,tc=1031,nc=1033,Aa=33776,Ca=33777,Ra=33778,Pa=33779,sl=35840,al=35841,ol=35842,ll=35843,cl=36196,ul=37492,dl=37496,hl=37488,fl=37489,pl=37490,ml=37491,gl=37808,_l=37809,vl=37810,xl=37811,Ml=37812,Sl=37813,yl=37814,bl=37815,El=37816,wl=37817,Tl=37818,Al=37819,Cl=37820,Rl=37821,Pl=36492,Dl=36494,Ll=36495,Il=36283,Fl=36284,Ul=36285,Nl=36286,yf=3200,ic=0,bf=1,er="",$n="srgb",us="srgb-linear",Fa="linear",Gt="srgb",Lr=7680,Xc=519,Ef=512,wf=513,Tf=514,rc=515,Af=516,Cf=517,sc=518,Rf=519,$c=35044,qc="300 es",Mi=2e3,Ws=2001;function Pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){const i=Ua("canvas");return i.style.display="block",i}const Yc={};function jc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ad(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Ad(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pt(...i){i=Ad(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Na(...i){const e=i.join(" ");e in Yc||(Yc[e]=!0,ot(...i))}function Lf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const If={[Zo]:Ko,[Jo]:tl,[Qo]:nl,[os]:el,[Ko]:Zo,[tl]:Jo,[nl]:Qo,[el]:os};class Ar{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zc=1234567;const Os=Math.PI/180,Xs=180/Math.PI;function fs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function ac(i,e){return(i%e+e)%e}function Ff(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Uf(i,e,t){return i!==e?(t-i)/(e-i):0}function Bs(i,e,t){return(1-t)*i+t*e}function Nf(i,e,t,n){return Bs(i,e,1-Math.exp(-t*n))}function Of(i,e=1){return e-Math.abs(ac(i,e*2)-e)}function Bf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vf(i,e){return i+Math.random()*(e-i)}function Gf(i){return i*(.5-Math.random())}function Hf(i){i!==void 0&&(Zc=i);let e=Zc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wf(i){return i*Os}function Xf(i){return i*Xs}function $f(i){return(i&i-1)===0&&i!==0}function qf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jf(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),u=a(t/2),l=s((e+n)/2),d=a((e+n)/2),p=s((e-n)/2),c=a((e-n)/2),g=s((n-e)/2),_=a((n-e)/2);switch(r){case"XYX":i.set(o*d,u*p,u*c,o*l);break;case"YZY":i.set(u*c,o*d,u*p,o*l);break;case"ZXZ":i.set(u*p,u*c,o*d,o*l);break;case"XZX":i.set(o*d,u*_,u*g,o*l);break;case"YXY":i.set(u*g,o*d,u*_,o*l);break;case"ZYZ":i.set(u*_,u*g,o*d,o*l);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function jr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const br={DEG2RAD:Os,RAD2DEG:Xs,generateUUID:fs,clamp:yt,euclideanModulo:ac,mapLinear:Ff,inverseLerp:Uf,lerp:Bs,damp:Nf,pingpong:Of,smoothstep:Bf,smootherstep:kf,randInt:zf,randFloat:Vf,randFloatSpread:Gf,seededRandom:Hf,degToRad:Wf,radToDeg:Xf,isPowerOfTwo:$f,ceilPowerOfTwo:qf,floorPowerOfTwo:Yf,setQuaternionFromProperEuler:jf,normalize:Dn,denormalize:jr};class ct{constructor(e=0,t=0){ct.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ei{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let u=n[r+0],l=n[r+1],d=n[r+2],p=n[r+3],c=s[a+0],g=s[a+1],_=s[a+2],m=s[a+3];if(p!==m||u!==c||l!==g||d!==_){let h=u*c+l*g+d*_+p*m;h<0&&(c=-c,g=-g,_=-_,m=-m,h=-h);let f=1-o;if(h<.9995){const M=Math.acos(h),b=Math.sin(M);f=Math.sin(f*M)/b,o=Math.sin(o*M)/b,u=u*f+c*o,l=l*f+g*o,d=d*f+_*o,p=p*f+m*o}else{u=u*f+c*o,l=l*f+g*o,d=d*f+_*o,p=p*f+m*o;const M=1/Math.sqrt(u*u+l*l+d*d+p*p);u*=M,l*=M,d*=M,p*=M}}e[t]=u,e[t+1]=l,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],u=n[r+1],l=n[r+2],d=n[r+3],p=s[a],c=s[a+1],g=s[a+2],_=s[a+3];return e[t]=o*_+d*p+u*g-l*c,e[t+1]=u*_+d*c+l*p-o*g,e[t+2]=l*_+d*g+o*c-u*p,e[t+3]=d*_-o*p-u*c-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,u=Math.sin,l=o(n/2),d=o(r/2),p=o(s/2),c=u(n/2),g=u(r/2),_=u(s/2);switch(a){case"XYZ":this._x=c*d*p+l*g*_,this._y=l*g*p-c*d*_,this._z=l*d*_+c*g*p,this._w=l*d*p-c*g*_;break;case"YXZ":this._x=c*d*p+l*g*_,this._y=l*g*p-c*d*_,this._z=l*d*_-c*g*p,this._w=l*d*p+c*g*_;break;case"ZXY":this._x=c*d*p-l*g*_,this._y=l*g*p+c*d*_,this._z=l*d*_+c*g*p,this._w=l*d*p-c*g*_;break;case"ZYX":this._x=c*d*p-l*g*_,this._y=l*g*p+c*d*_,this._z=l*d*_-c*g*p,this._w=l*d*p+c*g*_;break;case"YZX":this._x=c*d*p+l*g*_,this._y=l*g*p+c*d*_,this._z=l*d*_-c*g*p,this._w=l*d*p-c*g*_;break;case"XZY":this._x=c*d*p-l*g*_,this._y=l*g*p-c*d*_,this._z=l*d*_+c*g*p,this._w=l*d*p+c*g*_;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],u=t[9],l=t[2],d=t[6],p=t[10],c=n+o+p;if(c>0){const g=.5/Math.sqrt(c+1);this._w=.25/g,this._x=(d-u)*g,this._y=(s-l)*g,this._z=(a-r)*g}else if(n>o&&n>p){const g=2*Math.sqrt(1+n-o-p);this._w=(d-u)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+l)/g}else if(o>p){const g=2*Math.sqrt(1+o-n-p);this._w=(s-l)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(u+d)/g}else{const g=2*Math.sqrt(1+p-n-o);this._w=(a-r)/g,this._x=(s+l)/g,this._y=(u+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,u=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+r*l-s*u,this._y=r*d+a*u+s*o-n*l,this._z=s*d+a*l+n*u-r*o,this._w=a*d-n*o-r*u-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let u=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);u=Math.sin(u*l)/d,t=Math.sin(t*l)/d,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+s*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,u=e.w,l=2*(a*r-o*n),d=2*(o*t-s*r),p=2*(s*n-a*t);return this.x=t+u*l+a*p-o*d,this.y=n+u*d+o*l-s*p,this.z=r+u*p+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,u=t.z;return this.x=r*u-s*o,this.y=s*a-n*u,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new O,Kc=new Ei;class vt{constructor(e,t,n,r,s,a,o,u,l){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,l)}set(e,t,n,r,s,a,o,u,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=u,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],u=n[6],l=n[1],d=n[4],p=n[7],c=n[2],g=n[5],_=n[8],m=r[0],h=r[3],f=r[6],M=r[1],b=r[4],y=r[7],C=r[2],T=r[5],I=r[8];return s[0]=a*m+o*M+u*C,s[3]=a*h+o*b+u*T,s[6]=a*f+o*y+u*I,s[1]=l*m+d*M+p*C,s[4]=l*h+d*b+p*T,s[7]=l*f+d*y+p*I,s[2]=c*m+g*M+_*C,s[5]=c*h+g*b+_*T,s[8]=c*f+g*y+_*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*s*d+n*o*u+r*s*l-r*a*u}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],d=e[8],p=d*a-o*l,c=o*u-d*s,g=l*s-a*u,_=t*p+n*c+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/_;return e[0]=p*m,e[1]=(r*l-d*n)*m,e[2]=(o*n-r*a)*m,e[3]=c*m,e[4]=(d*t-r*u)*m,e[5]=(r*s-o*t)*m,e[6]=g*m,e[7]=(n*u-l*t)*m,e[8]=(a*t-n*s)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const u=Math.cos(s),l=Math.sin(s);return this.set(n*u,n*l,-n*(u*a+l*o)+a+e,-r*l,r*u,-r*(-l*a+u*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(po.makeScale(e,t)),this}rotate(e){return this.premultiply(po.makeRotation(-e)),this}translate(e,t){return this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const po=new vt,Jc=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){const i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Gt&&(r.r=Vi(r.r),r.g=Vi(r.g),r.b=Vi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(r.r=rs(r.r),r.g=rs(r.g),r.b=rs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===er?Fa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Na("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Na("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),i}const Dt=Zf();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ir;class Kf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ir===void 0&&(Ir=Ua("canvas")),Ir.width=e.width,Ir.height=e.height;const r=Ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ua("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Vi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jf=0;class oc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(mo(r[a].image)):s.push(mo(r[a]))}else s=mo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let Qf=0;const go=new O;class Fn extends Ar{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,n=ki,r=ki,s=Cn,a=Sr,o=li,u=Yn,l=Fn.DEFAULT_ANISOTROPY,d=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=fs(),this.name="",this.source=new oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=u,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(go).x}get height(){return this.source.getSize(go).y}get depth(){return this.source.getSize(go).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case il:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case il:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Md;Fn.DEFAULT_ANISOTROPY=1;class rn{constructor(e=0,t=0,n=0,r=1){rn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const u=e.elements,l=u[0],d=u[4],p=u[8],c=u[1],g=u[5],_=u[9],m=u[2],h=u[6],f=u[10];if(Math.abs(d-c)<.01&&Math.abs(p-m)<.01&&Math.abs(_-h)<.01){if(Math.abs(d+c)<.1&&Math.abs(p+m)<.1&&Math.abs(_+h)<.1&&Math.abs(l+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,y=(g+1)/2,C=(f+1)/2,T=(d+c)/4,I=(p+m)/4,S=(_+h)/4;return b>y&&b>C?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=T/n,s=I/n):y>C?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=T/r,s=S/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=I/s,r=S/s),this.set(n,r,s,t),this}let M=Math.sqrt((h-_)*(h-_)+(p-m)*(p-m)+(c-d)*(c-d));return Math.abs(M)<.001&&(M=1),this.x=(h-_)/M,this.y=(p-m)/M,this.z=(c-d)/M,this.w=Math.acos((l+g+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ep extends Ar{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new Fn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new oc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends ep{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cd extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tp extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ht{constructor(e,t,n,r,s,a,o,u,l,d,p,c,g,_,m,h){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,u,l,d,p,c,g,_,m,h)}set(e,t,n,r,s,a,o,u,l,d,p,c,g,_,m,h){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=u,f[2]=l,f[6]=d,f[10]=p,f[14]=c,f[3]=g,f[7]=_,f[11]=m,f[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Fr.setFromMatrixColumn(e,0).length(),s=1/Fr.setFromMatrixColumn(e,1).length(),a=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(r),l=Math.sin(r),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const c=a*d,g=a*p,_=o*d,m=o*p;t[0]=u*d,t[4]=-u*p,t[8]=l,t[1]=g+_*l,t[5]=c-m*l,t[9]=-o*u,t[2]=m-c*l,t[6]=_+g*l,t[10]=a*u}else if(e.order==="YXZ"){const c=u*d,g=u*p,_=l*d,m=l*p;t[0]=c+m*o,t[4]=_*o-g,t[8]=a*l,t[1]=a*p,t[5]=a*d,t[9]=-o,t[2]=g*o-_,t[6]=m+c*o,t[10]=a*u}else if(e.order==="ZXY"){const c=u*d,g=u*p,_=l*d,m=l*p;t[0]=c-m*o,t[4]=-a*p,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*d,t[9]=m-c*o,t[2]=-a*l,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){const c=a*d,g=a*p,_=o*d,m=o*p;t[0]=u*d,t[4]=_*l-g,t[8]=c*l+m,t[1]=u*p,t[5]=m*l+c,t[9]=g*l-_,t[2]=-l,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){const c=a*u,g=a*l,_=o*u,m=o*l;t[0]=u*d,t[4]=m-c*p,t[8]=_*p+g,t[1]=p,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=g*p+_,t[10]=c-m*p}else if(e.order==="XZY"){const c=a*u,g=a*l,_=o*u,m=o*l;t[0]=u*d,t[4]=-p,t[8]=l*d,t[1]=c*p+m,t[5]=a*d,t[9]=g*p-_,t[2]=_*p-g,t[6]=o*d,t[10]=m*p+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,n){const r=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),qi.crossVectors(n,Wn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),qi.crossVectors(n,Wn)),qi.normalize(),Js.crossVectors(Wn,qi),r[0]=qi.x,r[4]=Js.x,r[8]=Wn.x,r[1]=qi.y,r[5]=Js.y,r[9]=Wn.y,r[2]=qi.z,r[6]=Js.z,r[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],u=n[8],l=n[12],d=n[1],p=n[5],c=n[9],g=n[13],_=n[2],m=n[6],h=n[10],f=n[14],M=n[3],b=n[7],y=n[11],C=n[15],T=r[0],I=r[4],S=r[8],A=r[12],$=r[1],R=r[5],N=r[9],G=r[13],V=r[2],z=r[6],k=r[10],q=r[14],ie=r[3],ae=r[7],fe=r[11],Ce=r[15];return s[0]=a*T+o*$+u*V+l*ie,s[4]=a*I+o*R+u*z+l*ae,s[8]=a*S+o*N+u*k+l*fe,s[12]=a*A+o*G+u*q+l*Ce,s[1]=d*T+p*$+c*V+g*ie,s[5]=d*I+p*R+c*z+g*ae,s[9]=d*S+p*N+c*k+g*fe,s[13]=d*A+p*G+c*q+g*Ce,s[2]=_*T+m*$+h*V+f*ie,s[6]=_*I+m*R+h*z+f*ae,s[10]=_*S+m*N+h*k+f*fe,s[14]=_*A+m*G+h*q+f*Ce,s[3]=M*T+b*$+y*V+C*ie,s[7]=M*I+b*R+y*z+C*ae,s[11]=M*S+b*N+y*k+C*fe,s[15]=M*A+b*G+y*q+C*Ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],u=e[9],l=e[13],d=e[2],p=e[6],c=e[10],g=e[14],_=e[3],m=e[7],h=e[11],f=e[15],M=u*g-l*c,b=o*g-l*p,y=o*c-u*p,C=a*g-l*d,T=a*c-u*d,I=a*p-o*d;return t*(m*M-h*b+f*y)-n*(_*M-h*C+f*T)+r*(_*b-m*C+f*I)-s*(_*y-m*T+h*I)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],u=e[6],l=e[7],d=e[8],p=e[9],c=e[10],g=e[11],_=e[12],m=e[13],h=e[14],f=e[15],M=t*o-n*a,b=t*u-r*a,y=t*l-s*a,C=n*u-r*o,T=n*l-s*o,I=r*l-s*u,S=d*m-p*_,A=d*h-c*_,$=d*f-g*_,R=p*h-c*m,N=p*f-g*m,G=c*f-g*h,V=M*G-b*N+y*R+C*$-T*A+I*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/V;return e[0]=(o*G-u*N+l*R)*z,e[1]=(r*N-n*G-s*R)*z,e[2]=(m*I-h*T+f*C)*z,e[3]=(c*T-p*I-g*C)*z,e[4]=(u*$-a*G-l*A)*z,e[5]=(t*G-r*$+s*A)*z,e[6]=(h*y-_*I-f*b)*z,e[7]=(d*I-c*y+g*b)*z,e[8]=(a*N-o*$+l*S)*z,e[9]=(n*$-t*N-s*S)*z,e[10]=(_*T-m*y+f*M)*z,e[11]=(p*y-d*T-g*M)*z,e[12]=(o*A-a*R-u*S)*z,e[13]=(t*R-n*A+r*S)*z,e[14]=(m*b-_*C-h*M)*z,e[15]=(d*C-p*b+c*M)*z,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,u=e.z,l=s*a,d=s*o;return this.set(l*a+n,l*o-r*u,l*u+r*o,0,l*o+r*u,d*o+n,d*u-r*a,0,l*u-r*o,d*u+r*a,s*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,u=t._w,l=s+s,d=a+a,p=o+o,c=s*l,g=s*d,_=s*p,m=a*d,h=a*p,f=o*p,M=u*l,b=u*d,y=u*p,C=n.x,T=n.y,I=n.z;return r[0]=(1-(m+f))*C,r[1]=(g+y)*C,r[2]=(_-b)*C,r[3]=0,r[4]=(g-y)*T,r[5]=(1-(c+f))*T,r[6]=(h+M)*T,r[7]=0,r[8]=(_+b)*I,r[9]=(h-M)*I,r[10]=(1-(c+m))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Fr.set(r[0],r[1],r[2]).length();const o=Fr.set(r[4],r[5],r[6]).length(),u=Fr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Qn.copy(this);const l=1/a,d=1/o,p=1/u;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=d,Qn.elements[5]*=d,Qn.elements[6]*=d,Qn.elements[8]*=p,Qn.elements[9]*=p,Qn.elements[10]*=p,t.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=u,this}makePerspective(e,t,n,r,s,a,o=Mi,u=!1){const l=this.elements,d=2*s/(t-e),p=2*s/(n-r),c=(t+e)/(t-e),g=(n+r)/(n-r);let _,m;if(u)_=s/(a-s),m=a*s/(a-s);else if(o===Mi)_=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Ws)_=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=p,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Mi,u=!1){const l=this.elements,d=2/(t-e),p=2/(n-r),c=-(t+e)/(t-e),g=-(n+r)/(n-r);let _,m;if(u)_=1/(a-s),m=a/(a-s);else if(o===Mi)_=-2/(a-s),m=-(a+s)/(a-s);else if(o===Ws)_=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=c,l[1]=0,l[5]=p,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=_,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fr=new O,Qn=new Ht,np=new O(0,0,0),ip=new O(1,1,1),qi=new O,Js=new O,Wn=new O,eu=new Ht,tu=new Ei;class ui{constructor(e=0,t=0,n=0,r=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],u=r[1],l=r[5],d=r[9],p=r[2],c=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(u,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(c,g),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,g),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tu.setFromEuler(this),this.setFromQuaternion(tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rp=0;const nu=new O,Ur=new Ei,Ri=new Ht,Qs=new O,Ss=new O,sp=new O,ap=new Ei,iu=new O(1,0,0),ru=new O(0,1,0),su=new O(0,0,1),au={type:"added"},op={type:"removed"},Nr={type:"childadded",child:null},_o={type:"childremoved",child:null};class pn extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new O,t=new ui,n=new Ei,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ht},normalMatrix:{value:new vt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(iu,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return nu.copy(e).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(iu,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qs.copy(e):Qs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ss,Qs,this.up):Ri.lookAt(Qs,Ss,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),Ur.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let l=0,d=u.length;l<d;l++){const p=u[l];s(e.shapes,p)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,l=this.material.length;u<l;u++)o.push(s(e.materials,this.material[u]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];r.animations.push(s(e.animations,u))}}if(t){const o=a(e.geometries),u=a(e.materials),l=a(e.textures),d=a(e.images),p=a(e.shapes),c=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),c.length>0&&(n.skeletons=c),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const u=[];for(const l in o){const d=o[l];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}pn.DEFAULT_UP=new O(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rr extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lp={type:"move"};class vo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,u=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const m of e.hand.values()){const h=t.getJointPose(m,n),f=this._getHandJoint(l,m);h!==null&&(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=h.radius),f.visible=h!==null}const d=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],c=d.position.distanceTo(p.position),g=.02,_=.005;l.inputState.pinching&&c>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&c<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=r!==null),u!==null&&(u.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new rr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ea={h:0,s:0,l:0};function xo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class bt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=ac(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=xo(a,s,e+1/3),this.g=xo(a,s,e),this.b=xo(a,s,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=$n){function n(s){s!==void 0&&parseFloat(s)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$n){const n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Dt.workingToColorSpace(Tn.copy(this),e),Math.round(yt(Tn.r*255,0,255))*65536+Math.round(yt(Tn.g*255,0,255))*256+Math.round(yt(Tn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Tn.copy(this),t);const n=Tn.r,r=Tn.g,s=Tn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let u,l;const d=(o+a)/2;if(o===a)u=0,l=0;else{const p=a-o;switch(l=d<=.5?p/(a+o):p/(2-a-o),a){case n:u=(r-s)/p+(r<s?6:0);break;case r:u=(s-n)/p+2;break;case s:u=(n-r)/p+4;break}u/=6}return e.h=u,e.s=l,e.l=d,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=$n){Dt.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,n=Tn.g,r=Tn.b;return e!==$n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(ea);const n=Bs(Yi.h,ea.h,t),r=Bs(Yi.s,ea.s,t),s=Bs(Yi.l,ea.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new bt;bt.NAMES=Rd;class Pd extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ei=new O,Pi=new O,Mo=new O,Di=new O,Or=new O,Br=new O,ou=new O,So=new O,yo=new O,bo=new O,Eo=new rn,wo=new rn,To=new rn;class ai{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ei.subVectors(e,t),r.cross(ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ei.subVectors(r,t),Pi.subVectors(n,t),Mo.subVectors(e,t);const a=ei.dot(ei),o=ei.dot(Pi),u=ei.dot(Mo),l=Pi.dot(Pi),d=Pi.dot(Mo),p=a*l-o*o;if(p===0)return s.set(0,0,0),null;const c=1/p,g=(l*u-o*d)*c,_=(a*d-o*u)*c;return s.set(1-g-_,_,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,r,s,a,o,u){return this.getBarycoord(e,t,n,r,Di)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Di.x),u.addScaledVector(a,Di.y),u.addScaledVector(o,Di.z),u)}static getInterpolatedAttribute(e,t,n,r,s,a){return Eo.setScalar(0),wo.setScalar(0),To.setScalar(0),Eo.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,n),To.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Eo,s.x),a.addScaledVector(wo,s.y),a.addScaledVector(To,s.z),a}static isFrontFacing(e,t,n,r){return ei.subVectors(n,t),Pi.subVectors(e,t),ei.cross(Pi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ei.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return ai.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Or.subVectors(r,n),Br.subVectors(s,n),So.subVectors(e,n);const u=Or.dot(So),l=Br.dot(So);if(u<=0&&l<=0)return t.copy(n);yo.subVectors(e,r);const d=Or.dot(yo),p=Br.dot(yo);if(d>=0&&p<=d)return t.copy(r);const c=u*p-d*l;if(c<=0&&u>=0&&d<=0)return a=u/(u-d),t.copy(n).addScaledVector(Or,a);bo.subVectors(e,s);const g=Or.dot(bo),_=Br.dot(bo);if(_>=0&&g<=_)return t.copy(s);const m=g*l-u*_;if(m<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(Br,o);const h=d*_-g*p;if(h<=0&&p-d>=0&&g-_>=0)return ou.subVectors(s,r),o=(p-d)/(p-d+(g-_)),t.copy(r).addScaledVector(ou,o);const f=1/(h+m+c);return a=m*f,o=c*f,t.copy(n).addScaledVector(Or,a).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ti{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(s,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),na.subVectors(this.max,ys),kr.subVectors(e.a,ys),zr.subVectors(e.b,ys),Vr.subVectors(e.c,ys),ji.subVectors(zr,kr),Zi.subVectors(Vr,zr),dr.subVectors(kr,Vr);let t=[0,-ji.z,ji.y,0,-Zi.z,Zi.y,0,-dr.z,dr.y,ji.z,0,-ji.x,Zi.z,0,-Zi.x,dr.z,0,-dr.x,-ji.y,ji.x,0,-Zi.y,Zi.x,0,-dr.y,dr.x,0];return!Ao(t,kr,zr,Vr,na)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,kr,zr,Vr,na))?!1:(ia.crossVectors(ji,Zi),t=[ia.x,ia.y,ia.z],Ao(t,kr,zr,Vr,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Li=[new O,new O,new O,new O,new O,new O,new O,new O],ti=new O,ta=new Ti,kr=new O,zr=new O,Vr=new O,ji=new O,Zi=new O,dr=new O,ys=new O,na=new O,ia=new O,hr=new O;function Ao(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){hr.fromArray(i,s);const o=r.x*Math.abs(hr.x)+r.y*Math.abs(hr.y)+r.z*Math.abs(hr.z),u=e.dot(hr),l=t.dot(hr),d=n.dot(hr);if(Math.max(-Math.max(u,l,d),Math.min(u,l,d))>o)return!1}return!0}const on=new O,ra=new ct;let cp=0;class ln{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),r=Dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),r=Dn(r,this.array),s=Dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$c&&(e.usage=this.usage),e}}class Dd extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ld extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class en extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}const up=new Ti,bs=new O,Co=new O;class Cr{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(bs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Co)),this.expandByPoint(bs.copy(e.center).sub(Co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let dp=0;const Kn=new Ht,Ro=new pn,Gr=new O,Xn=new Ti,Es=new Ti,xn=new O;class Kt extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pf(e)?Ld:Dd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(Xn.min,Es.min),Xn.expandByPoint(xn),xn.addVectors(Xn.max,Es.max),Xn.expandByPoint(xn)):(Xn.expandByPoint(Es.min),Xn.expandByPoint(Es.max))}Xn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(xn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],u=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)xn.fromBufferAttribute(o,l),u&&(Gr.fromBufferAttribute(e,l),xn.add(Gr)),r=Math.max(r,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],u=[];for(let S=0;S<n.count;S++)o[S]=new O,u[S]=new O;const l=new O,d=new O,p=new O,c=new ct,g=new ct,_=new ct,m=new O,h=new O;function f(S,A,$){l.fromBufferAttribute(n,S),d.fromBufferAttribute(n,A),p.fromBufferAttribute(n,$),c.fromBufferAttribute(s,S),g.fromBufferAttribute(s,A),_.fromBufferAttribute(s,$),d.sub(l),p.sub(l),g.sub(c),_.sub(c);const R=1/(g.x*_.y-_.x*g.y);isFinite(R)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(R),h.copy(p).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(R),o[S].add(m),o[A].add(m),o[$].add(m),u[S].add(h),u[A].add(h),u[$].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let S=0,A=M.length;S<A;++S){const $=M[S],R=$.start,N=$.count;for(let G=R,V=R+N;G<V;G+=3)f(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new O,y=new O,C=new O,T=new O;function I(S){C.fromBufferAttribute(r,S),T.copy(C);const A=o[S];b.copy(A),b.sub(C.multiplyScalar(C.dot(A))).normalize(),y.crossVectors(T,A);const R=y.dot(u[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,R)}for(let S=0,A=M.length;S<A;++S){const $=M[S],R=$.start,N=$.count;for(let G=R,V=R+N;G<V;G+=3)I(e.getX(G+0)),I(e.getX(G+1)),I(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,g=n.count;c<g;c++)n.setXYZ(c,0,0,0);const r=new O,s=new O,a=new O,o=new O,u=new O,l=new O,d=new O,p=new O;if(e)for(let c=0,g=e.count;c<g;c+=3){const _=e.getX(c+0),m=e.getX(c+1),h=e.getX(c+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,h),d.subVectors(a,s),p.subVectors(r,s),d.cross(p),o.fromBufferAttribute(n,_),u.fromBufferAttribute(n,m),l.fromBufferAttribute(n,h),o.add(d),u.add(d),l.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(m,u.x,u.y,u.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let c=0,g=t.count;c<g;c+=3)r.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),d.subVectors(a,s),p.subVectors(r,s),d.cross(p),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,u){const l=o.array,d=o.itemSize,p=o.normalized,c=new l.constructor(u.length*d);let g=0,_=0;for(let m=0,h=u.length;m<h;m++){o.isInterleavedBufferAttribute?g=u[m]*o.data.stride+o.offset:g=u[m]*d;for(let f=0;f<d;f++)c[_++]=l[g++]}return new ln(c,d,p)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,n=this.index.array,r=this.attributes;for(const o in r){const u=r[o],l=e(u,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const u=[],l=s[o];for(let d=0,p=l.length;d<p;d++){const c=l[d],g=e(c,n);u.push(g)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,u=a.length;o<u;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const l in u)u[l]!==void 0&&(e[l]=u[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const l=n[u];e.data.attributes[u]=l.toJSON(e.data)}const r={};let s=!1;for(const u in this.morphAttributes){const l=this.morphAttributes[u],d=[];for(let p=0,c=l.length;p<c;p++){const g=l[p];d.push(g.toJSON(e.data))}d.length>0&&(r[u]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],p=s[l];for(let c=0,g=p.length;c<g;c++)d.push(p[c].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let hp=0;class Rr extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=is,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=jo,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==lr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==jo&&(n.blendDst=this.blendDst),this.blendEquation!==_r&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const u=s[o];delete u.metadata,a.push(u)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ii=new O,Po=new O,sa=new O,Ki=new O,Do=new O,aa=new O,Lo=new O;class $a{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Po.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Po);const s=e.distanceTo(t)*.5,a=-this.direction.dot(sa),o=Ki.dot(this.direction),u=-Ki.dot(sa),l=Ki.lengthSq(),d=Math.abs(1-a*a);let p,c,g,_;if(d>0)if(p=a*u-o,c=a*o-u,_=s*d,p>=0)if(c>=-_)if(c<=_){const m=1/d;p*=m,c*=m,g=p*(p+a*c+2*o)+c*(a*p+c+2*u)+l}else c=s,p=Math.max(0,-(a*c+o)),g=-p*p+c*(c+2*u)+l;else c=-s,p=Math.max(0,-(a*c+o)),g=-p*p+c*(c+2*u)+l;else c<=-_?(p=Math.max(0,-(-a*s+o)),c=p>0?-s:Math.min(Math.max(-s,-u),s),g=-p*p+c*(c+2*u)+l):c<=_?(p=0,c=Math.min(Math.max(-s,-u),s),g=c*(c+2*u)+l):(p=Math.max(0,-(a*s+o)),c=p>0?s:Math.min(Math.max(-s,-u),s),g=-p*p+c*(c+2*u)+l);else c=a>0?-s:s,p=Math.max(0,-(a*c+o)),g=-p*p+c*(c+2*u)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Po).addScaledVector(sa,c),g}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);const n=Ii.dot(this.direction),r=Ii.dot(Ii)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,u;const l=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,c=this.origin;return l>=0?(n=(e.min.x-c.x)*l,r=(e.max.x-c.x)*l):(n=(e.max.x-c.x)*l,r=(e.min.x-c.x)*l),d>=0?(s=(e.min.y-c.y)*d,a=(e.max.y-c.y)*d):(s=(e.max.y-c.y)*d,a=(e.min.y-c.y)*d),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-c.z)*p,u=(e.max.z-c.z)*p):(o=(e.max.z-c.z)*p,u=(e.min.z-c.z)*p),n>u||o>r)||((o>n||n!==n)&&(n=o),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,r,s){Do.subVectors(t,e),aa.subVectors(n,e),Lo.crossVectors(Do,aa);let a=this.direction.dot(Lo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ki.subVectors(this.origin,e);const u=o*this.direction.dot(aa.crossVectors(Ki,aa));if(u<0)return null;const l=o*this.direction.dot(Do.cross(Ki));if(l<0||u+l>a)return null;const d=-o*Ki.dot(Lo);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wi extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const lu=new Ht,fr=new $a,oa=new Cr,cu=new O,la=new O,ca=new O,ua=new O,Io=new O,da=new O,uu=new O,ha=new O;class Xt extends pn{constructor(e=new Kt,t=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){da.set(0,0,0);for(let u=0,l=s.length;u<l;u++){const d=o[u],p=s[u];d!==0&&(Io.fromBufferAttribute(p,e),a?da.addScaledVector(Io,d):da.addScaledVector(Io.sub(t),d))}t.add(da)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),fr.copy(e.ray).recast(e.near),!(oa.containsPoint(fr.origin)===!1&&(fr.intersectSphere(oa,cu)===null||fr.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(lu.copy(s).invert(),fr.copy(e.ray).applyMatrix4(lu),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,u=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,c=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,m=c.length;_<m;_++){const h=c[_],f=a[h.materialIndex],M=Math.max(h.start,g.start),b=Math.min(o.count,Math.min(h.start+h.count,g.start+g.count));for(let y=M,C=b;y<C;y+=3){const T=o.getX(y),I=o.getX(y+1),S=o.getX(y+2);r=fa(this,f,e,n,l,d,p,T,I,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{const _=Math.max(0,g.start),m=Math.min(o.count,g.start+g.count);for(let h=_,f=m;h<f;h+=3){const M=o.getX(h),b=o.getX(h+1),y=o.getX(h+2);r=fa(this,a,e,n,l,d,p,M,b,y),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(a))for(let _=0,m=c.length;_<m;_++){const h=c[_],f=a[h.materialIndex],M=Math.max(h.start,g.start),b=Math.min(u.count,Math.min(h.start+h.count,g.start+g.count));for(let y=M,C=b;y<C;y+=3){const T=y,I=y+1,S=y+2;r=fa(this,f,e,n,l,d,p,T,I,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{const _=Math.max(0,g.start),m=Math.min(u.count,g.start+g.count);for(let h=_,f=m;h<f;h+=3){const M=h,b=h+1,y=h+2;r=fa(this,a,e,n,l,d,p,M,b,y),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}}}function fp(i,e,t,n,r,s,a,o){let u;if(e.side===In?u=n.intersectTriangle(a,s,r,!0,o):u=n.intersectTriangle(r,s,a,e.side===lr,o),u===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ha);return l<t.near||l>t.far?null:{distance:l,point:ha.clone(),object:i}}function fa(i,e,t,n,r,s,a,o,u,l){i.getVertexPosition(o,la),i.getVertexPosition(u,ca),i.getVertexPosition(l,ua);const d=fp(i,e,t,n,la,ca,ua,uu);if(d){const p=new O;ai.getBarycoord(uu,la,ca,ua,p),r&&(d.uv=ai.getInterpolatedAttribute(r,o,u,l,p,new ct)),s&&(d.uv1=ai.getInterpolatedAttribute(s,o,u,l,p,new ct)),a&&(d.normal=ai.getInterpolatedAttribute(a,o,u,l,p,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const c={a:o,b:u,c:l,normal:new O,materialIndex:0};ai.getNormal(la,ca,ua,c.normal),d.face=c,d.barycoord=p}return d}class Id extends Fn{constructor(e=null,t=1,n=1,r,s,a,o,u,l=bn,d=bn,p,c){super(null,a,o,u,l,d,r,s,p,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class du extends ln{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hr=new Ht,hu=new Ht,pa=[],fu=new Ti,pp=new Ht,ws=new Xt,Ts=new Cr;class mp extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new du(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,pp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),fu.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(fu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Ts.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),e.ray.intersectsSphere(Ts)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Hr),hu.multiplyMatrices(n,Hr),ws.matrixWorld=hu,ws.raycast(e,pa);for(let a=0,o=pa.length;a<o;a++){const u=pa[a];u.instanceId=s,u.object=this,t.push(u)}pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new du(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Id(new Float32Array(r*this.count),r,this.count,Ql,oi));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,u=r*e;s[u]=o,s.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Fo=new O,gp=new O,_p=new vt;class Ni{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Fo.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Fo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_p.getNormalMatrix(e),r=this.coplanarPoint(Fo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pr=new Cr,vp=new ct(.5,.5),ma=new O;class cc{constructor(e=new Ni,t=new Ni,n=new Ni,r=new Ni,s=new Ni,a=new Ni){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],u=s[2],l=s[3],d=s[4],p=s[5],c=s[6],g=s[7],_=s[8],m=s[9],h=s[10],f=s[11],M=s[12],b=s[13],y=s[14],C=s[15];if(r[0].setComponents(l-a,g-d,f-_,C-M).normalize(),r[1].setComponents(l+a,g+d,f+_,C+M).normalize(),r[2].setComponents(l+o,g+p,f+m,C+b).normalize(),r[3].setComponents(l-o,g-p,f-m,C-b).normalize(),n)r[4].setComponents(u,c,h,y).normalize(),r[5].setComponents(l-u,g-c,f-h,C-y).normalize();else if(r[4].setComponents(l-u,g-c,f-h,C-y).normalize(),t===Mi)r[5].setComponents(l+u,g+c,f+h,C+y).normalize();else if(t===Ws)r[5].setComponents(u,c,h,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);const t=vp.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ma.x=r.normal.x>0?e.max.x:e.min.x,ma.y=r.normal.y>0?e.max.y:e.min.y,ma.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ds extends Rr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Oa=new O,Ba=new O,pu=new Ht,As=new $a,ga=new Cr,Uo=new O,mu=new O;class ka extends pn{constructor(e=new Kt,t=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Oa.fromBufferAttribute(t,r-1),Ba.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Oa.distanceTo(Ba);e.setAttribute("lineDistance",new en(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),ga.radius+=s,e.ray.intersectsSphere(ga)===!1)return;pu.copy(r).invert(),As.copy(e.ray).applyMatrix4(pu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,l=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){const g=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let m=g,h=_-1;m<h;m+=l){const f=d.getX(m),M=d.getX(m+1),b=_a(this,e,As,u,f,M,m);b&&t.push(b)}if(this.isLineLoop){const m=d.getX(_-1),h=d.getX(g),f=_a(this,e,As,u,m,h,_-1);f&&t.push(f)}}else{const g=Math.max(0,a.start),_=Math.min(c.count,a.start+a.count);for(let m=g,h=_-1;m<h;m+=l){const f=_a(this,e,As,u,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){const m=_a(this,e,As,u,_-1,g,_-1);m&&t.push(m)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function _a(i,e,t,n,r,s,a){const o=i.geometry.attributes.position;if(Oa.fromBufferAttribute(o,r),Ba.fromBufferAttribute(o,s),t.distanceSqToSegment(Oa,Ba,Uo,mu)>n)return;Uo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Uo);if(!(l<e.near||l>e.far))return{distance:l,point:mu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const gu=new O,_u=new O;class xp extends ka{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)gu.fromBufferAttribute(t,r),_u.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+gu.distanceTo(_u);e.setAttribute("lineDistance",new en(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mp extends ka{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fd extends Fn{constructor(e=[],t=wr,n,r,s,a,o,u,l,d){super(e,t,n,r,s,a,o,u,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $s extends Fn{constructor(e,t,n=bi,r,s,a,o=bn,u=bn,l,d=Hi,p=1){if(d!==Hi&&d!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:p};super(c,r,s,a,o,u,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Sp extends $s{constructor(e,t=bi,n=wr,r,s,a=bn,o=bn,u,l=Hi){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,n,r,s,a,o,u,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ud extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ps extends Kt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const u=[],l=[],d=[],p=[];let c=0,g=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(u),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(d,3)),this.setAttribute("uv",new en(p,2));function _(m,h,f,M,b,y,C,T,I,S,A){const $=y/I,R=C/S,N=y/2,G=C/2,V=T/2,z=I+1,k=S+1;let q=0,ie=0;const ae=new O;for(let fe=0;fe<k;fe++){const Ce=fe*R-G;for(let Te=0;Te<z;Te++){const ze=Te*$-N;ae[m]=ze*M,ae[h]=Ce*b,ae[f]=V,l.push(ae.x,ae.y,ae.z),ae[m]=0,ae[h]=0,ae[f]=T>0?1:-1,d.push(ae.x,ae.y,ae.z),p.push(Te/I),p.push(1-fe/S),q+=1}}for(let fe=0;fe<S;fe++)for(let Ce=0;Ce<I;Ce++){const Te=c+Ce+z*fe,ze=c+Ce+z*(fe+1),pt=c+(Ce+1)+z*(fe+1),ht=c+(Ce+1)+z*fe;u.push(Te,ze,ht),u.push(ze,pt,ht),ie+=6}o.addGroup(g,ie,A),g+=ie,c+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class uc extends Kt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],u=[],l=new O,d=new ct;a.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let p=0,c=3;p<=t;p++,c+=3){const g=n+p/t*r;l.x=e*Math.cos(g),l.y=e*Math.sin(g),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[c]/e+1)/2,d.y=(a[c+1]/e+1)/2,u.push(d.x,d.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new en(a,3)),this.setAttribute("normal",new en(o,3)),this.setAttribute("uv",new en(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class dc extends Kt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:u};const l=this;r=Math.floor(r),s=Math.floor(s);const d=[],p=[],c=[],g=[];let _=0;const m=[],h=n/2;let f=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new en(p,3)),this.setAttribute("normal",new en(c,3)),this.setAttribute("uv",new en(g,2));function M(){const y=new O,C=new O;let T=0;const I=(t-e)/n;for(let S=0;S<=s;S++){const A=[],$=S/s,R=$*(t-e)+e;for(let N=0;N<=r;N++){const G=N/r,V=G*u+o,z=Math.sin(V),k=Math.cos(V);C.x=R*z,C.y=-$*n+h,C.z=R*k,p.push(C.x,C.y,C.z),y.set(z,I,k).normalize(),c.push(y.x,y.y,y.z),g.push(G,1-$),A.push(_++)}m.push(A)}for(let S=0;S<r;S++)for(let A=0;A<s;A++){const $=m[A][S],R=m[A+1][S],N=m[A+1][S+1],G=m[A][S+1];(e>0||A!==0)&&(d.push($,R,G),T+=3),(t>0||A!==s-1)&&(d.push(R,N,G),T+=3)}l.addGroup(f,T,0),f+=T}function b(y){const C=_,T=new ct,I=new O;let S=0;const A=y===!0?e:t,$=y===!0?1:-1;for(let N=1;N<=r;N++)p.push(0,h*$,0),c.push(0,$,0),g.push(.5,.5),_++;const R=_;for(let N=0;N<=r;N++){const V=N/r*u+o,z=Math.cos(V),k=Math.sin(V);I.x=A*k,I.y=h*$,I.z=A*z,p.push(I.x,I.y,I.z),c.push(0,$,0),T.x=z*.5+.5,T.y=k*.5*$+.5,g.push(T.x,T.y),_++}for(let N=0;N<r;N++){const G=C+N,V=R+N;y===!0?d.push(V,V+1,G):d.push(V+1,V,G),S+=3}l.addGroup(f,S,y===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ms extends Kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),u=Math.floor(r),l=o+1,d=u+1,p=e/o,c=t/u,g=[],_=[],m=[],h=[];for(let f=0;f<d;f++){const M=f*c-a;for(let b=0;b<l;b++){const y=b*p-s;_.push(y,-M,0),m.push(0,0,1),h.push(b/o),h.push(1-f/u)}}for(let f=0;f<u;f++)for(let M=0;M<o;M++){const b=M+l*f,y=M+l*(f+1),C=M+1+l*(f+1),T=M+1+l*f;g.push(b,y,T),g.push(y,C,T)}this.setIndex(g),this.setAttribute("position",new en(_,3)),this.setAttribute("normal",new en(m,3)),this.setAttribute("uv",new en(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.widthSegments,e.heightSegments)}}function hs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ln(i){const e={};for(let t=0;t<i.length;t++){const n=hs(i[t]);for(const r in n)e[r]=n[r]}return e}function yp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const bp={clone:hs,merge:Ln};var Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Tp extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Oi extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ap extends Rr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cp extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rp extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class vu extends ds{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const xu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Mu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Mu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Pp{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,u;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,p){return l.push(d,p),this},this.removeHandler=function(d){const p=l.indexOf(d);return p!==-1&&l.splice(p,2),this},this.getHandler=function(d){for(let p=0,c=l.length;p<c;p+=2){const g=l[p],_=l[p+1];if(g.global&&(g.lastIndex=0),g.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Dp=new Pp;class hc{constructor(e){this.manager=e!==void 0?e:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}hc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fi={};class Lp extends Error{constructor(e,t){super(e),this.response=t}}class Ip extends hc{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=xu.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:r});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,u=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ot("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Fi[e],p=l.body.getReader(),c=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),g=c?parseInt(c):0,_=g!==0;let m=0;const h=new ReadableStream({start(f){M();function M(){p.read().then(({done:b,value:y})=>{if(b)f.close();else{m+=y.byteLength;const C=new ProgressEvent("progress",{lengthComputable:_,loaded:m,total:g});for(let T=0,I=d.length;T<I;T++){const S=d[T];S.onProgress&&S.onProgress(C)}f.enqueue(y),M()}},b=>{f.error(b)})}}});return new Response(h)}else throw new Lp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(u){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const p=/charset="?([^;"\s]*)"?/i.exec(o),c=p&&p[1]?p[1].toLowerCase():void 0,g=new TextDecoder(c);return l.arrayBuffer().then(_=>g.decode(_))}}}).then(l=>{xu.add(`file:${e}`,l);const d=Fi[e];delete Fi[e];for(let p=0,c=d.length;p<c;p++){const g=d[p];g.onLoad&&g.onLoad(l)}}).catch(l=>{const d=Fi[e];if(d===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let p=0,c=d.length;p<c;p++){const g=d[p];g.onError&&g.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class fc extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Fp extends fc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const No=new Ht,Su=new O,yu=new O;class Od{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yu),t.updateMatrixWorld(),No.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Ws||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(No)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const va=new O,xa=new Ei,_i=new O;class Bd extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(va,xa,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,xa,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(va,xa,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,xa,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new O,bu=new ct,Eu=new ct;class qn extends Bd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,bu,Eu),t.subVectors(Eu,bu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Os*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/u,t-=a.offsetY*n/l,r*=a.width/u,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Up extends Od{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class Np extends fc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Up}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class pc extends Bd{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,u=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Op extends Od{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mc extends fc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Op}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Wr=-90,Xr=1;class Bp extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new qn(Wr,Xr,e,t);r.layers=this.layers,this.add(r);const s=new qn(Wr,Xr,e,t);s.layers=this.layers,this.add(s);const a=new qn(Wr,Xr,e,t);a.layers=this.layers,this.add(a);const o=new qn(Wr,Xr,e,t);o.layers=this.layers,this.add(o);const u=new qn(Wr,Xr,e,t);u.layers=this.layers,this.add(u);const l=new qn(Wr,Xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,u]=t;for(const l of t)this.remove(l);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,u,l,d]=this.children,p=e.getRenderTarget(),c=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,c,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class kp extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const wu=new Ht;class qa{constructor(e,t,n=0,r=1/0){this.ray=new $a(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wu),this}intersectObject(e,t=!0,n=[]){return Ol(e,this,n,t),n.sort(Tu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ol(e[r],this,n,t);return n.sort(Tu),n}}function Tu(i,e){return i.distance-e.distance}function Ol(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Ol(s[a],e,t,!0)}}class Au{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class kd extends xp{constructor(e=10,t=10,n=4473924,r=8947848){n=new bt(n),r=new bt(r);const s=t/2,a=e/t,o=e/2,u=[],l=[];for(let c=0,g=0,_=-o;c<=t;c++,_+=a){u.push(-o,0,_,o,0,_),u.push(_,0,-o,_,0,o);const m=c===s?n:r;m.toArray(l,g),g+=3,m.toArray(l,g),g+=3,m.toArray(l,g),g+=3,m.toArray(l,g),g+=3}const d=new Kt;d.setAttribute("position",new en(u,3)),d.setAttribute("color",new en(l,3));const p=new ds({vertexColors:!0,toneMapped:!1});super(d,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class zp extends Ar{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){ot("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Cu(i,e,t,n){const r=Vp(n);switch(t){case wd:return i*e;case Ql:return i*e/r.components*r.byteLength;case ec:return i*e/r.components*r.byteLength;case cs:return i*e*2/r.components*r.byteLength;case tc:return i*e*2/r.components*r.byteLength;case Td:return i*e*3/r.components*r.byteLength;case li:return i*e*4/r.components*r.byteLength;case nc:return i*e*4/r.components*r.byteLength;case Aa:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(e,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case cl:case ul:case hl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Dl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Il:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vp(i){switch(i){case Yn:case Sd:return{byteLength:1,components:1};case Gs:case yd:case Gi:return{byteLength:2,components:1};case Kl:case Jl:return{byteLength:2,components:4};case bi:case Zl:case oi:return{byteLength:4,components:1};case bd:case Ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ql}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ql);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Gp(i){const e=new WeakMap;function t(o,u){const l=o.array,d=o.usage,p=l.byteLength,c=i.createBuffer();i.bindBuffer(u,c),i.bufferData(u,l,d),o.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:c,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,u,l){const d=u.array,p=u.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,d);else{p.sort((g,_)=>g.start-_.start);let c=0;for(let g=1;g<p.length;g++){const _=p[c],m=p[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++c,p[c]=m)}p.length=c+1;for(let g=0,_=p.length;g<_;g++){const m=p[g];i.bufferSubData(l,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,u));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,u),l.version=o.version}}return{get:r,remove:s,update:a}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Um=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Vm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Gm=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ag=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Kg=`#define DISTANCE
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
void main () {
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,r0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,a0=`#define MATCAP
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
}`,o0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,c0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,h0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,M0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Hp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:$p,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:jp,aomap_pars_fragment:Zp,batching_pars_vertex:Kp,batching_vertex:Jp,begin_vertex:Qp,beginnormal_vertex:em,bsdfs:tm,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:rm,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:am,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:um,color_vertex:dm,common:hm,cube_uv_reflection_fragment:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:_m,emissivemap_pars_fragment:vm,colorspace_fragment:xm,colorspace_pars_fragment:Mm,envmap_fragment:Sm,envmap_common_pars_fragment:ym,envmap_pars_fragment:bm,envmap_pars_vertex:Em,envmap_physical_pars_fragment:Um,envmap_vertex:wm,fog_vertex:Tm,fog_pars_vertex:Am,fog_fragment:Cm,fog_pars_fragment:Rm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Im,lights_pars_begin:Fm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:km,lights_physical_fragment:zm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Gm,lights_fragment_maps:Hm,lights_fragment_end:Wm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:jm,map_pars_fragment:Zm,map_particle_fragment:Km,map_particle_pars_fragment:Jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:eg,morphinstance_vertex:tg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:rg,morphtarget_vertex:sg,normal_fragment_begin:ag,normal_fragment_maps:og,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:ug,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:_g,premultiplied_alpha_fragment:vg,project_vertex:xg,dithering_fragment:Mg,dithering_pars_fragment:Sg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:wg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Cg,skinning_pars_vertex:Rg,skinning_vertex:Pg,skinnormal_vertex:Dg,specularmap_fragment:Lg,specularmap_pars_fragment:Ig,tonemapping_fragment:Fg,tonemapping_pars_fragment:Ug,transmission_fragment:Ng,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:kg,uv_vertex:zg,worldpos_vertex:Vg,background_vert:Gg,background_frag:Hg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:$g,cube_frag:qg,depth_vert:Yg,depth_frag:jg,distance_vert:Zg,distance_frag:Kg,equirect_vert:Jg,equirect_frag:Qg,linedashed_vert:e0,linedashed_frag:t0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:r0,meshlambert_frag:s0,meshmatcap_vert:a0,meshmatcap_frag:o0,meshnormal_vert:l0,meshnormal_frag:c0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:h0,meshphysical_frag:f0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:_0,shadow_vert:v0,shadow_frag:x0,sprite_vert:M0,sprite_frag:S0},Ue={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},xi={basic:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Ln([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Ln([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Ln([Ue.points,Ue.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Ln([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Ln([Ue.common,Ue.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Ln([Ue.sprite,Ue.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Ln([Ue.common,Ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Ln([Ue.lights,Ue.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};xi.physical={uniforms:Ln([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const Ma={r:0,b:0,g:0},mr=new ui,y0=new Ht;function b0(i,e,t,n,r,s){const a=new bt(0);let o=r===!0?0:1,u,l,d=null,p=0,c=null;function g(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){const y=M.backgroundBlurriness>0;b=e.get(b,y)}return b}function _(M){let b=!1;const y=g(M);y===null?h(a,o):y&&y.isColor&&(h(y,1),b=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){const y=g(b);y&&(y.isCubeTexture||y.mapping===Xa)?(l===void 0&&(l=new Xt(new ps(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:hs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),mr.copy(b.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(mr)),l.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Gt,(d!==y||p!==y.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,p=y.version,c=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new Xt(new ms(2,2),new di({name:"BackgroundMaterial",uniforms:hs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||c!==i.toneMapping)&&(u.material.needsUpdate=!0,d=y,p=y.version,c=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function h(M,b){M.getRGB(Ma,Nd(i)),t.buffers.color.setClear(Ma.r,Ma.g,Ma.b,b,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,h(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,h(a,o)},render:_,addToRenderList:m,dispose:f}}function E0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=c(null);let s=r,a=!1;function o(R,N,G,V,z){let k=!1;const q=p(R,V,G,N);s!==q&&(s=q,l(s.object)),k=g(R,V,G,z),k&&_(R,V,G,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(R,N,G,V),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function u(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function d(R){return i.deleteVertexArray(R)}function p(R,N,G,V){const z=V.wireframe===!0;let k=n[N.id];k===void 0&&(k={},n[N.id]=k);const q=R.isInstancedMesh===!0?R.id:0;let ie=k[q];ie===void 0&&(ie={},k[q]=ie);let ae=ie[G.id];ae===void 0&&(ae={},ie[G.id]=ae);let fe=ae[z];return fe===void 0&&(fe=c(u()),ae[z]=fe),fe}function c(R){const N=[],G=[],V=[];for(let z=0;z<t;z++)N[z]=0,G[z]=0,V[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:V,object:R,attributes:{},index:null}}function g(R,N,G,V){const z=s.attributes,k=N.attributes;let q=0;const ie=G.getAttributes();for(const ae in ie)if(ie[ae].location>=0){const Ce=z[ae];let Te=k[ae];if(Te===void 0&&(ae==="instanceMatrix"&&R.instanceMatrix&&(Te=R.instanceMatrix),ae==="instanceColor"&&R.instanceColor&&(Te=R.instanceColor)),Ce===void 0||Ce.attribute!==Te||Te&&Ce.data!==Te.data)return!0;q++}return s.attributesNum!==q||s.index!==V}function _(R,N,G,V){const z={},k=N.attributes;let q=0;const ie=G.getAttributes();for(const ae in ie)if(ie[ae].location>=0){let Ce=k[ae];Ce===void 0&&(ae==="instanceMatrix"&&R.instanceMatrix&&(Ce=R.instanceMatrix),ae==="instanceColor"&&R.instanceColor&&(Ce=R.instanceColor));const Te={};Te.attribute=Ce,Ce&&Ce.data&&(Te.data=Ce.data),z[ae]=Te,q++}s.attributes=z,s.attributesNum=q,s.index=V}function m(){const R=s.newAttributes;for(let N=0,G=R.length;N<G;N++)R[N]=0}function h(R){f(R,0)}function f(R,N){const G=s.newAttributes,V=s.enabledAttributes,z=s.attributeDivisors;G[R]=1,V[R]===0&&(i.enableVertexAttribArray(R),V[R]=1),z[R]!==N&&(i.vertexAttribDivisor(R,N),z[R]=N)}function M(){const R=s.newAttributes,N=s.enabledAttributes;for(let G=0,V=N.length;G<V;G++)N[G]!==R[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function b(R,N,G,V,z,k,q){q===!0?i.vertexAttribIPointer(R,N,G,z,k):i.vertexAttribPointer(R,N,G,V,z,k)}function y(R,N,G,V){m();const z=V.attributes,k=G.getAttributes(),q=N.defaultAttributeValues;for(const ie in k){const ae=k[ie];if(ae.location>=0){let fe=z[ie];if(fe===void 0&&(ie==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),ie==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor)),fe!==void 0){const Ce=fe.normalized,Te=fe.itemSize,ze=e.get(fe);if(ze===void 0)continue;const pt=ze.buffer,ht=ze.type,se=ze.bytesPerElement,me=ht===i.INT||ht===i.UNSIGNED_INT||fe.gpuType===Zl;if(fe.isInterleavedBufferAttribute){const Me=fe.data,Je=Me.stride,He=fe.offset;if(Me.isInstancedInterleavedBuffer){for(let tt=0;tt<ae.locationSize;tt++)f(ae.location+tt,Me.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let tt=0;tt<ae.locationSize;tt++)h(ae.location+tt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let tt=0;tt<ae.locationSize;tt++)b(ae.location+tt,Te/ae.locationSize,ht,Ce,Je*se,(He+Te/ae.locationSize*tt)*se,me)}else{if(fe.isInstancedBufferAttribute){for(let Me=0;Me<ae.locationSize;Me++)f(ae.location+Me,fe.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Me=0;Me<ae.locationSize;Me++)h(ae.location+Me);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Me=0;Me<ae.locationSize;Me++)b(ae.location+Me,Te/ae.locationSize,ht,Ce,Te*se,Te/ae.locationSize*Me*se,me)}}else if(q!==void 0){const Ce=q[ie];if(Ce!==void 0)switch(Ce.length){case 2:i.vertexAttrib2fv(ae.location,Ce);break;case 3:i.vertexAttrib3fv(ae.location,Ce);break;case 4:i.vertexAttrib4fv(ae.location,Ce);break;default:i.vertexAttrib1fv(ae.location,Ce)}}}}M()}function C(){A();for(const R in n){const N=n[R];for(const G in N){const V=N[G];for(const z in V){const k=V[z];for(const q in k)d(k[q].object),delete k[q];delete V[z]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;const N=n[R.id];for(const G in N){const V=N[G];for(const z in V){const k=V[z];for(const q in k)d(k[q].object),delete k[q];delete V[z]}}delete n[R.id]}function I(R){for(const N in n){const G=n[N];for(const V in G){const z=G[V];if(z[R.id]===void 0)continue;const k=z[R.id];for(const q in k)d(k[q].object),delete k[q];delete z[R.id]}}}function S(R){for(const N in n){const G=n[N],V=R.isInstancedMesh===!0?R.id:0,z=G[V];if(z!==void 0){for(const k in z){const q=z[k];for(const ie in q)d(q[ie].object),delete q[ie];delete z[k]}delete G[V],Object.keys(G).length===0&&delete n[N]}}}function A(){$(),a=!0,s!==r&&(s=r,l(s.object))}function $(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:$,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:h,disableUnusedAttributes:M}}function w0(i,e,t){let n;function r(l){n=l}function s(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function a(l,d,p){p!==0&&(i.drawArraysInstanced(n,l,d,p),t.update(d,n,p))}function o(l,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_];t.update(g,n,1)}function u(l,d,p,c){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<l.length;_++)a(l[_],d[_],c[_]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,d,0,c,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m]*c[m];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=u}function T0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==li&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const S=I===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Yn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==oi&&!S)}function u(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=u(l);d!==l&&(ot("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const p=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:c,maxTextures:g,maxVertexTextures:_,maxTextureSize:m,maxCubemapSize:h,maxAttributes:f,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,maxSamples:C,samples:T}}function A0(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Ni,o=new vt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(p,c){const g=p.length!==0||c||n!==0||r;return r=c,n=p.length,g},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,c){t=d(p,c,0)},this.setState=function(p,c,g){const _=p.clippingPlanes,m=p.clipIntersection,h=p.clipShadows,f=i.get(p);if(!r||_===null||_.length===0||s&&!h)s?d(null):l();else{const M=s?0:n,b=M*4;let y=f.clippingState||null;u.value=y,y=d(_,c,b,g);for(let C=0;C!==b;++C)y[C]=t[C];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function l(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,c,g,_){const m=p!==null?p.length:0;let h=null;if(m!==0){if(h=u.value,_!==!0||h===null){const f=g+m*4,M=c.matrixWorldInverse;o.getNormalMatrix(M),(h===null||h.length<f)&&(h=new Float32Array(f));for(let b=0,y=g;b!==m;++b,y+=4)a.copy(p[b]).applyMatrix4(M,o),a.normal.toArray(h,y),h[y+3]=a.constant}u.value=h,u.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,h}}const sr=4,Ru=[.125,.215,.35,.446,.526,.582],vr=20,C0=256,Cs=new pc,Pu=new bt;let Oo=null,Bo=0,ko=0,zo=!1;const R0=new O;class Bl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=R0}=s;Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,r,u,o),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Oo,Bo,ko),this._renderer.xr.enabled=zo,e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Gi,format:li,colorSpace:us,depthBuffer:!1},r=Du(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=P0(s)),this._blurMaterial=L0(s,e,t),this._ggxMaterial=D0(s,e,t)}return r}_compileMaterial(e){const t=new Xt(new Kt,e);this._renderer.compile(t,Cs)}_sceneToCubeUV(e,t,n,r,s){const u=new qn(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,c=p.autoClear,g=p.toneMapping;p.getClearColor(Pu),p.toneMapping=Si,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xt(new ps,new wi({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1})));const m=this._backgroundBox,h=m.material;let f=!1;const M=e.background;M?M.isColor&&(h.color.copy(M),e.background=null,f=!0):(h.color.copy(Pu),f=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(u.up.set(0,l[b],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+d[b],s.y,s.z)):y===1?(u.up.set(0,0,l[b]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+d[b],s.z)):(u.up.set(0,l[b],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+d[b]));const C=this._cubeSize;$r(r,y*C,b>2?C:0,C,C),p.setRenderTarget(r),f&&p.render(m,u),p.render(e,u)}p.toneMapping=g,p.autoClear=c,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===wr||e.mapping===ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const u=this._cubeSize;$r(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,Cs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const u=a.uniforms,l=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),p=Math.sqrt(l*l-d*d),c=0+l*1.25,g=p*c,{_lodMax:_}=this,m=this._sizeLods[n],h=3*m*(n>_-sr?n-_+sr:0),f=4*(this._cubeSize-m);u.envMap.value=e.texture,u.roughness.value=g,u.mipInt.value=_-t,$r(s,h,f,3*m,2*m),r.setRenderTarget(s),r.render(o,Cs),u.envMap.value=s.texture,u.roughness.value=0,u.mipInt.value=_-n,$r(e,h,f,3*m,2*m),r.setRenderTarget(e),r.render(o,Cs)}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const u=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Pt("blur direction must be either latitudinal or longitudinal!");const d=3,p=this._lodMeshes[r];p.material=l;const c=l.uniforms,g=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*vr-1),m=s/_,h=isFinite(s)?1+Math.floor(d*m):vr;h>vr&&ot(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${vr}`);const f=[];let M=0;for(let I=0;I<vr;++I){const S=I/m,A=Math.exp(-S*S/2);f.push(A),I===0?M+=A:I<h&&(M+=2*A)}for(let I=0;I<f.length;I++)f[I]=f[I]/M;c.envMap.value=e.texture,c.samples.value=h,c.weights.value=f,c.latitudinal.value=a==="latitudinal",o&&(c.poleAxis.value=o);const{_lodMax:b}=this;c.dTheta.value=_,c.mipInt.value=b-n;const y=this._sizeLods[r],C=3*y*(r>b-sr?r-b+sr:0),T=4*(this._cubeSize-y);$r(t,C,T,3*y,2*y),u.setRenderTarget(t),u.render(p,Cs)}}function P0(i){const e=[],t=[],n=[];let r=i;const s=i-sr+1+Ru.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let u=1/o;a>i-sr?u=Ru[a-i+sr-1]:a===0&&(u=0),t.push(u);const l=1/(o-2),d=-l,p=1+l,c=[d,d,p,d,p,p,d,d,p,p,d,p],g=6,_=6,m=3,h=2,f=1,M=new Float32Array(m*_*g),b=new Float32Array(h*_*g),y=new Float32Array(f*_*g);for(let T=0;T<g;T++){const I=T%3*2/3-1,S=T>2?0:-1,A=[I,S,0,I+2/3,S,0,I+2/3,S+1,0,I,S,0,I+2/3,S+1,0,I,S+1,0];M.set(A,m*_*T),b.set(c,h*_*T);const $=[T,T,T,T,T,T];y.set($,f*_*T)}const C=new Kt;C.setAttribute("position",new ln(M,m)),C.setAttribute("uv",new ln(b,h)),C.setAttribute("faceIndex",new ln(y,f)),n.push(new Xt(C,null)),r>sr&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Du(i,e,t){const n=new yi(i,e,t);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function D0(i,e,t){return new di({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:C0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ya(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function L0(i,e,t){const n=new Float32Array(vr),r=new O(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Lu(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Iu(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Ya(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Vd extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Fd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ps(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:zi});s.uniforms.tEquirect.value=t;const a=new Xt(r,s),o=t.minFilter;return t.minFilter===Sr&&(t.minFilter=Cn),new Bp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function I0(i){let e=new WeakMap,t=new WeakMap,n=null;function r(c,g=!1){return c==null?null:g?a(c):s(c)}function s(c){if(c&&c.isTexture){const g=c.mapping;if(g===co||g===uo)if(e.has(c)){const _=e.get(c).texture;return o(_,c.mapping)}else{const _=c.image;if(_&&_.height>0){const m=new Vd(_.height);return m.fromEquirectangularTexture(i,c),e.set(c,m),c.addEventListener("dispose",l),o(m.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture){const g=c.mapping,_=g===co||g===uo,m=g===wr||g===ls;if(_||m){let h=t.get(c);const f=h!==void 0?h.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return n===null&&(n=new Bl(i)),h=_?n.fromEquirectangular(c,h):n.fromCubemap(c,h),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),h.texture;if(h!==void 0)return h.texture;{const M=c.image;return _&&M&&M.height>0||m&&M&&u(M)?(n===null&&(n=new Bl(i)),h=_?n.fromEquirectangular(c):n.fromCubemap(c),h.texture.pmremVersion=c.pmremVersion,t.set(c,h),c.addEventListener("dispose",d),h.texture):null}}}return c}function o(c,g){return g===co?c.mapping=wr:g===uo&&(c.mapping=ls),c}function u(c){let g=0;const _=6;for(let m=0;m<_;m++)c[m]!==void 0&&g++;return g===_}function l(c){const g=c.target;g.removeEventListener("dispose",l);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(c){const g=c.target;g.removeEventListener("dispose",d);const _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:p}}function F0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Na("WebGLRenderer: "+n+" extension not supported."),r}}}function U0(i,e,t,n){const r={},s=new WeakMap;function a(p){const c=p.target;c.index!==null&&e.remove(c.index);for(const _ in c.attributes)e.remove(c.attributes[_]);c.removeEventListener("dispose",a),delete r[c.id];const g=s.get(c);g&&(e.remove(g),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(p,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c}function u(p){const c=p.attributes;for(const g in c)e.update(c[g],i.ARRAY_BUFFER)}function l(p){const c=[],g=p.index,_=p.attributes.position;let m=0;if(_===void 0)return;if(g!==null){const M=g.array;m=g.version;for(let b=0,y=M.length;b<y;b+=3){const C=M[b+0],T=M[b+1],I=M[b+2];c.push(C,T,T,I,I,C)}}else{const M=_.array;m=_.version;for(let b=0,y=M.length/3-1;b<y;b+=3){const C=b+0,T=b+1,I=b+2;c.push(C,T,T,I,I,C)}}const h=new(_.count>=65535?Ld:Dd)(c,1);h.version=m;const f=s.get(p);f&&e.remove(f),s.set(p,h)}function d(p){const c=s.get(p);if(c){const g=p.index;g!==null&&c.version<g.version&&l(p)}else l(p);return s.get(p)}return{get:o,update:u,getWireframeAttribute:d}}function N0(i,e,t){let n;function r(c){n=c}let s,a;function o(c){s=c.type,a=c.bytesPerElement}function u(c,g){i.drawElements(n,g,s,c*a),t.update(g,n,1)}function l(c,g,_){_!==0&&(i.drawElementsInstanced(n,g,s,c*a,_),t.update(g,n,_))}function d(c,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,c,0,_);let h=0;for(let f=0;f<_;f++)h+=g[f];t.update(h,n,1)}function p(c,g,_,m){if(_===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let f=0;f<c.length;f++)l(c[f]/a,g[f],m[f]);else{h.multiDrawElementsInstancedWEBGL(n,g,0,s,c,0,m,0,_);let f=0;for(let M=0;M<_;M++)f+=g[M]*m[M];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=u,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function O0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function B0(i,e,t){const n=new WeakMap,r=new rn;function s(a,o,u){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0;let c=n.get(o);if(c===void 0||c.count!==p){let A=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",A)};c!==void 0&&c.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),_===!0&&(b=2),m===!0&&(b=3);let y=o.attributes.position.count*b,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*C*4*p),I=new Cd(T,y,C,p);I.type=oi,I.needsUpdate=!0;const S=b*4;for(let $=0;$<p;$++){const R=h[$],N=f[$],G=M[$],V=y*C*4*$;for(let z=0;z<R.count;z++){const k=z*S;g===!0&&(r.fromBufferAttribute(R,z),T[V+k+0]=r.x,T[V+k+1]=r.y,T[V+k+2]=r.z,T[V+k+3]=0),_===!0&&(r.fromBufferAttribute(N,z),T[V+k+4]=r.x,T[V+k+5]=r.y,T[V+k+6]=r.z,T[V+k+7]=0),m===!0&&(r.fromBufferAttribute(G,z),T[V+k+8]=r.x,T[V+k+9]=r.y,T[V+k+10]=r.z,T[V+k+11]=G.itemSize===4?r.w:1)}}c={count:p,texture:I,size:new ct(y,C)},n.set(o,c),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",l)}u.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:s}}function k0(i,e,t,n,r){let s=new WeakMap;function a(l){const d=r.render.frame,p=l.geometry,c=e.get(l,p);if(s.get(c)!==d&&(e.update(c),s.set(c,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",u)===!1&&l.addEventListener("dispose",u),s.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){const g=l.skeleton;s.get(g)!==d&&(g.update(),s.set(g,d))}return c}function o(){s=new WeakMap}function u(l){const d=l.target;d.removeEventListener("dispose",u),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const z0={[pd]:"LINEAR_TONE_MAPPING",[md]:"REINHARD_TONE_MAPPING",[gd]:"CINEON_TONE_MAPPING",[jl]:"ACES_FILMIC_TONE_MAPPING",[vd]:"AGX_TONE_MAPPING",[xd]:"NEUTRAL_TONE_MAPPING",[_d]:"CUSTOM_TONE_MAPPING"};function V0(i,e,t,n,r){const s=new yi(e,t,{type:i,depthBuffer:n,stencilBuffer:r}),a=new yi(e,t,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),o=new Kt;o.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new en([0,2,0,0,2,0],2));const u=new Tp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Xt(o,u),d=new pc(-1,1,1,-1,0,1);let p=null,c=null,g=!1,_,m=null,h=[],f=!1;this.setSize=function(M,b){s.setSize(M,b),a.setSize(M,b);for(let y=0;y<h.length;y++){const C=h[y];C.setSize&&C.setSize(M,b)}},this.setEffects=function(M){h=M,f=h.length>0&&h[0].isRenderPass===!0;const b=s.width,y=s.height;for(let C=0;C<h.length;C++){const T=h[C];T.setSize&&T.setSize(b,y)}},this.begin=function(M,b){if(g||M.toneMapping===Si&&h.length===0)return!1;if(m=b,b!==null){const y=b.width,C=b.height;(s.width!==y||s.height!==C)&&this.setSize(y,C)}return f===!1&&M.setRenderTarget(s),_=M.toneMapping,M.toneMapping=Si,!0},this.hasRenderPass=function(){return f},this.end=function(M,b){M.toneMapping=_,g=!0;let y=s,C=a;for(let T=0;T<h.length;T++){const I=h[T];if(I.enabled!==!1&&(I.render(M,C,y,b),I.needsSwap!==!1)){const S=y;y=C,C=S}}if(p!==M.outputColorSpace||c!==M.toneMapping){p=M.outputColorSpace,c=M.toneMapping,u.defines={},Dt.getTransfer(p)===Gt&&(u.defines.SRGB_TRANSFER="");const T=z0[c];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(m),M.render(l,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),u.dispose()}}const Gd=new Fn,kl=new $s(1,1),Hd=new Cd,Wd=new tp,Xd=new Fd,Fu=[],Uu=[],Nu=new Float32Array(16),Ou=new Float32Array(9),Bu=new Float32Array(4);function gs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Fu[r];if(s===void 0&&(s=new Float32Array(r),Fu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ja(i,e){let t=Uu[e];t===void 0&&(t=new Int32Array(e),Uu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function $0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Bu.set(n),i.uniformMatrix2fv(this.addr,!1,Bu),gn(t,n)}}function q0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Ou.set(n),i.uniformMatrix3fv(this.addr,!1,Ou),gn(t,n)}}function Y0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Nu.set(n),i.uniformMatrix4fv(this.addr,!1,Nu),gn(t,n)}}function j0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function K0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function J0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function Q0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function i_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(kl.compareFunction=t.isReversedDepthBuffer()?sc:rc,s=kl):s=Gd,t.setTexture2D(e||s,r)}function r_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Wd,r)}function s_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Xd,r)}function a_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Hd,r)}function o_(i){switch(i){case 5126:return G0;case 35664:return H0;case 35665:return W0;case 35666:return X0;case 35674:return $0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return j0;case 35667:case 35671:return Z0;case 35668:case 35672:return K0;case 35669:case 35673:return J0;case 5125:return Q0;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(i,e){i.uniform1fv(this.addr,e)}function c_(i,e){const t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function u_(i,e){const t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function d_(i,e){const t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function h_(i,e){const t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function f_(i,e){const t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function p_(i,e){const t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function m_(i,e){i.uniform1iv(this.addr,e)}function g_(i,e){i.uniform2iv(this.addr,e)}function __(i,e){i.uniform3iv(this.addr,e)}function v_(i,e){i.uniform4iv(this.addr,e)}function x_(i,e){i.uniform1uiv(this.addr,e)}function M_(i,e){i.uniform2uiv(this.addr,e)}function S_(i,e){i.uniform3uiv(this.addr,e)}function y_(i,e){i.uniform4uiv(this.addr,e)}function b_(i,e,t){const n=this.cache,r=e.length,s=ja(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=kl:a=Gd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function E_(i,e,t){const n=this.cache,r=e.length,s=ja(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Wd,s[a])}function w_(i,e,t){const n=this.cache,r=e.length,s=ja(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Xd,s[a])}function T_(i,e,t){const n=this.cache,r=e.length,s=ja(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Hd,s[a])}function A_(i){switch(i){case 5126:return l_;case 35664:return c_;case 35665:return u_;case 35666:return d_;case 35674:return h_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return x_;case 36294:return M_;case 36295:return S_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}class C_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o_(t.type)}}class R_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A_(t.type)}}class P_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function ku(i,e){i.seq.push(e),i.map[e.id]=e}function D_(i,e,t){const n=i.name,r=n.length;for(Vo.lastIndex=0;;){const s=Vo.exec(n),a=Vo.lastIndex;let o=s[1];const u=s[2]==="]",l=s[3];if(u&&(o=o|0),l===void 0||l==="["&&a+2===r){ku(t,l===void 0?new C_(o,i,e):new R_(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new P_(o),ku(t,p)),t=p}}}class Da{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),u=e.getUniformLocation(t,o.name);D_(o,u,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function zu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const L_=37297;let I_=0;function F_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Vu=new vt;function U_(i){Dt._getMatrix(Vu,Dt.workingColorSpace,i);const e=`mat3( ${Vu.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Fa:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+F_(i.getShaderSource(e),o)}else return s}function N_(i,e){const t=U_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const O_={[pd]:"Linear",[md]:"Reinhard",[gd]:"Cineon",[jl]:"ACESFilmic",[vd]:"AgX",[xd]:"Neutral",[_d]:"Custom"};function B_(i,e){const t=O_[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sa=new O;function k_(){Dt.getLuminanceCoefficients(Sa);const i=Sa.x.toFixed(4),e=Sa.y.toFixed(4),t=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function V_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fs(i){return i!==""}function Hu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(i){return i.replace(H_,X_)}const W_=new Map;function X_(i,e){let t=St[e];if(t===void 0){const n=W_.get(e);if(n!==void 0)t=St[n],ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zl(t)}const $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(i){return i.replace($_,q_)}function q_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function $u(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Y_={[Ta]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function j_(i){return Y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Z_={[wr]:"ENVMAP_TYPE_CUBE",[ls]:"ENVMAP_TYPE_CUBE",[Xa]:"ENVMAP_TYPE_CUBE_UV"};function K_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Z_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const J_={[ls]:"ENVMAP_MODE_REFRACTION"};function Q_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":J_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ev={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function nv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function iv(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const u=j_(t),l=K_(t),d=Q_(t),p=tv(t),c=nv(t),g=z_(t),_=V_(s),m=r.createProgram();let h,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Fs).join(`
`),h.length>0&&(h+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Fs).join(`
`),f.length>0&&(f+=`
`)):(h=[$u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),f=[$u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?St.tonemapping_pars_fragment:"",t.toneMapping!==Si?B_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,N_("linearToOutputTexel",t.outputColorSpace),k_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fs).join(`
`)),a=zl(a),a=Hu(a,t),a=Wu(a,t),o=zl(o),o=Hu(o,t),o=Wu(o,t),a=Xu(a),o=Xu(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,f=["#define varying in",t.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=M+h+a,y=M+f+o,C=zu(r,r.VERTEX_SHADER,b),T=zu(r,r.FRAGMENT_SHADER,y);r.attachShader(m,C),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function I(R){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(m)||"",G=r.getShaderInfoLog(C)||"",V=r.getShaderInfoLog(T)||"",z=N.trim(),k=G.trim(),q=V.trim();let ie=!0,ae=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,C,T);else{const fe=Gu(r,C,"vertex"),Ce=Gu(r,T,"fragment");Pt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+fe+`
`+Ce)}else z!==""?ot("WebGLProgram: Program Info Log:",z):(k===""||q==="")&&(ae=!1);ae&&(R.diagnostics={runnable:ie,programLog:z,vertexShader:{log:k,prefix:h},fragmentShader:{log:q,prefix:f}})}r.deleteShader(C),r.deleteShader(T),S=new Da(r,m),A=G_(r,m)}let S;this.getUniforms=function(){return S===void 0&&I(this),S};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let $=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=r.getProgramParameter(m,L_)),$},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=T,this}let rv=0;class sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new av(e),t.set(e,n)),n}}class av{constructor(e){this.id=rv++,this.code=e,this.usedTimes=0}}function ov(i,e,t,n,r,s){const a=new lc,o=new sv,u=new Set,l=[],d=new Map,p=n.logarithmicDepthBuffer;let c=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return u.add(S),S===0?"uv":`uv${S}`}function m(S,A,$,R,N){const G=R.fog,V=N.geometry,z=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?R.environment:null,k=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,q=e.get(S.envMap||z,k),ie=q&&q.mapping===Xa?q.image.height:null,ae=g[S.type];S.precision!==null&&(c=n.getMaxPrecision(S.precision),c!==S.precision&&ot("WebGLProgram.getParameters:",S.precision,"not supported, using",c,"instead."));const fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ce=fe!==void 0?fe.length:0;let Te=0;V.morphAttributes.position!==void 0&&(Te=1),V.morphAttributes.normal!==void 0&&(Te=2),V.morphAttributes.color!==void 0&&(Te=3);let ze,pt,ht,se;if(ae){const At=xi[ae];ze=At.vertexShader,pt=At.fragmentShader}else ze=S.vertexShader,pt=S.fragmentShader,o.update(S),ht=o.getVertexShaderID(S),se=o.getFragmentShaderID(S);const me=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Je=N.isInstancedMesh===!0,He=N.isBatchedMesh===!0,tt=!!S.map,Tt=!!S.matcap,Ye=!!q,ut=!!S.aoMap,xt=!!S.lightMap,it=!!S.bumpMap,It=!!S.normalMap,X=!!S.displacementMap,Nt=!!S.emissiveMap,Mt=!!S.metalnessMap,mt=!!S.roughnessMap,De=S.anisotropy>0,U=S.clearcoat>0,w=S.dispersion>0,Z=S.iridescence>0,ue=S.sheen>0,he=S.transmission>0,ce=De&&!!S.anisotropyMap,ye=U&&!!S.clearcoatMap,Se=U&&!!S.clearcoatNormalMap,Ee=U&&!!S.clearcoatRoughnessMap,nt=Z&&!!S.iridescenceMap,pe=Z&&!!S.iridescenceThicknessMap,we=ue&&!!S.sheenColorMap,We=ue&&!!S.sheenRoughnessMap,$e=!!S.specularMap,Ie=!!S.specularColorMap,st=!!S.specularIntensityMap,Y=he&&!!S.transmissionMap,Re=he&&!!S.thicknessMap,Ae=!!S.gradientMap,Be=!!S.alphaMap,_e=S.alphaTest>0,oe=!!S.alphaHash,ke=!!S.extensions;let rt=Si;S.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(rt=i.toneMapping);const Ft={shaderID:ae,shaderType:S.type,shaderName:S.name,vertexShader:ze,fragmentShader:pt,defines:S.defines,customVertexShaderID:ht,customFragmentShaderID:se,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:c,batching:He,batchingColor:He&&N._colorsTexture!==null,instancing:Je,instancingColor:Je&&N.instanceColor!==null,instancingMorph:Je&&N.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:us,alphaToCoverage:!!S.alphaToCoverage,map:tt,matcap:Tt,envMap:Ye,envMapMode:Ye&&q.mapping,envMapCubeUVHeight:ie,aoMap:ut,lightMap:xt,bumpMap:it,normalMap:It,displacementMap:X,emissiveMap:Nt,normalMapObjectSpace:It&&S.normalMapType===bf,normalMapTangentSpace:It&&S.normalMapType===ic,metalnessMap:Mt,roughnessMap:mt,anisotropy:De,anisotropyMap:ce,clearcoat:U,clearcoatMap:ye,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ee,dispersion:w,iridescence:Z,iridescenceMap:nt,iridescenceThicknessMap:pe,sheen:ue,sheenColorMap:we,sheenRoughnessMap:We,specularMap:$e,specularColorMap:Ie,specularIntensityMap:st,transmission:he,transmissionMap:Y,thicknessMap:Re,gradientMap:Ae,opaque:S.transparent===!1&&S.blending===is&&S.alphaToCoverage===!1,alphaMap:Be,alphaTest:_e,alphaHash:oe,combine:S.combine,mapUv:tt&&_(S.map.channel),aoMapUv:ut&&_(S.aoMap.channel),lightMapUv:xt&&_(S.lightMap.channel),bumpMapUv:it&&_(S.bumpMap.channel),normalMapUv:It&&_(S.normalMap.channel),displacementMapUv:X&&_(S.displacementMap.channel),emissiveMapUv:Nt&&_(S.emissiveMap.channel),metalnessMapUv:Mt&&_(S.metalnessMap.channel),roughnessMapUv:mt&&_(S.roughnessMap.channel),anisotropyMapUv:ce&&_(S.anisotropyMap.channel),clearcoatMapUv:ye&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Se&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(S.sheenRoughnessMap.channel),specularMapUv:$e&&_(S.specularMap.channel),specularColorMapUv:Ie&&_(S.specularColorMap.channel),specularIntensityMapUv:st&&_(S.specularIntensityMap.channel),transmissionMapUv:Y&&_(S.transmissionMap.channel),thicknessMapUv:Re&&_(S.thicknessMap.channel),alphaMapUv:Be&&_(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(It||De),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(tt||Be),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||V.attributes.normal===void 0&&It===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Me,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Te,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&$.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:tt&&S.map.isVideoTexture===!0&&Dt.getTransfer(S.map.colorSpace)===Gt,decodeVideoTextureEmissive:Nt&&S.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(S.emissiveMap.colorSpace)===Gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zt,flipSided:S.side===In,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ft.vertexUv1s=u.has(1),Ft.vertexUv2s=u.has(2),Ft.vertexUv3s=u.has(3),u.clear(),Ft}function h(S){const A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(const $ in S.defines)A.push($),A.push(S.defines[$]);return S.isRawShaderMaterial===!1&&(f(A,S),M(A,S),A.push(i.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function f(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function M(S,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),S.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){const A=g[S.type];let $;if(A){const R=xi[A];$=bp.clone(R.uniforms)}else $=S.uniforms;return $}function y(S,A){let $=d.get(A);return $!==void 0?++$.usedTimes:($=new iv(i,A,S,r),l.push($),d.set(A,$)),$}function C(S){if(--S.usedTimes===0){const A=l.indexOf(S);l[A]=l[l.length-1],l.pop(),d.delete(S.cacheKey),S.destroy()}}function T(S){o.remove(S)}function I(){o.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:b,acquireProgram:y,releaseProgram:C,releaseShaderCache:T,programs:l,dispose:I}}function lv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,u){i.get(a)[o]=u}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function cv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yu(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(c){let g=0;return c.isInstancedMesh&&(g+=2),c.isSkinnedMesh&&(g+=1),g}function o(c,g,_,m,h,f){let M=i[e];return M===void 0?(M={id:c.id,object:c,geometry:g,material:_,materialVariant:a(c),groupOrder:m,renderOrder:c.renderOrder,z:h,group:f},i[e]=M):(M.id=c.id,M.object=c,M.geometry=g,M.material=_,M.materialVariant=a(c),M.groupOrder=m,M.renderOrder=c.renderOrder,M.z=h,M.group=f),e++,M}function u(c,g,_,m,h,f){const M=o(c,g,_,m,h,f);_.transmission>0?n.push(M):_.transparent===!0?r.push(M):t.push(M)}function l(c,g,_,m,h,f){const M=o(c,g,_,m,h,f);_.transmission>0?n.unshift(M):_.transparent===!0?r.unshift(M):t.unshift(M)}function d(c,g){t.length>1&&t.sort(c||cv),n.length>1&&n.sort(g||qu),r.length>1&&r.sort(g||qu)}function p(){for(let c=e,g=i.length;c<g;c++){const _=i[c];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:u,unshift:l,finish:p,sort:d}}function uv(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Yu,i.set(n,[a])):r>=s.length?(a=new Yu,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new bt};break;case"SpotLight":t={position:new O,direction:new O,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function hv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let fv=0;function pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mv(i){const e=new dv,t=hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const r=new O,s=new Ht,a=new Ht;function o(l){let d=0,p=0,c=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let g=0,_=0,m=0,h=0,f=0,M=0,b=0,y=0,C=0,T=0,I=0;l.sort(pv);for(let A=0,$=l.length;A<$;A++){const R=l[A],N=R.color,G=R.intensity,V=R.distance;let z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===cs?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)d+=N.r*G,p+=N.g*G,c+=N.b*G;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],G);I++}else if(R.isDirectionalLight){const k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,ie=t.get(R);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=R.shadow.matrix,M++}n.directional[g]=k,g++}else if(R.isSpotLight){const k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(N).multiplyScalar(G),k.distance=V,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[m]=k;const q=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,q.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[m]=q.matrix,R.castShadow){const ie=t.get(R);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,n.spotShadow[m]=ie,n.spotShadowMap[m]=z,y++}m++}else if(R.isRectAreaLight){const k=e.get(R);k.color.copy(N).multiplyScalar(G),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[h]=k,h++}else if(R.isPointLight){const k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){const q=R.shadow,ie=t.get(R);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,n.pointShadow[_]=ie,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=R.shadow.matrix,b++}n.point[_]=k,_++}else if(R.isHemisphereLight){const k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(G),k.groundColor.copy(R.groundColor).multiplyScalar(G),n.hemi[f]=k,f++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=c;const S=n.hash;(S.directionalLength!==g||S.pointLength!==_||S.spotLength!==m||S.rectAreaLength!==h||S.hemiLength!==f||S.numDirectionalShadows!==M||S.numPointShadows!==b||S.numSpotShadows!==y||S.numSpotMaps!==C||S.numLightProbes!==I)&&(n.directional.length=g,n.spot.length=m,n.rectArea.length=h,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=I,S.directionalLength=g,S.pointLength=_,S.spotLength=m,S.rectAreaLength=h,S.hemiLength=f,S.numDirectionalShadows=M,S.numPointShadows=b,S.numSpotShadows=y,S.numSpotMaps=C,S.numLightProbes=I,n.version=fv++)}function u(l,d){let p=0,c=0,g=0,_=0,m=0;const h=d.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){const b=l[f];if(b.isDirectionalLight){const y=n.directional[p];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(h),p++}else if(b.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(h),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(h),g++}else if(b.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(h),a.identity(),s.copy(b.matrixWorld),s.premultiply(h),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){const y=n.point[c];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(h),c++}else if(b.isHemisphereLight){const y=n.hemi[m];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(h),m++}}}return{setup:o,setupView:u,state:n}}function ju(i){const e=new mv(i),t=[],n=[];function r(d){l.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function u(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:a}}function gv(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new ju(i),e.set(r,[o])):s>=a.length?(o=new ju(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`,xv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Mv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Zu=new Ht,Rs=new O,Go=new O;function Sv(i,e,t){let n=new cc;const r=new ct,s=new ct,a=new rn,o=new Cp,u=new Rp,l={},d=t.maxTextureSize,p={[lr]:In,[In]:lr,[Zt]:Zt},c=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),g=c.clone();g.defines.HORIZONTAL_PASS=1;const _=new Kt;_.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Xt(_,c),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let f=this.type;this.render=function(T,I,S){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||T.length===0)return;this.type===Qh&&(ot("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ta);const A=i.getRenderTarget(),$=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(zi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const G=f!==this.type;G&&I.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(z=>z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,z=T.length;V<z;V++){const k=T[V],q=k.shadow;if(q===void 0){ot("WebGLShadowMap:",k,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);const ie=q.getFrameExtents();r.multiply(ie),s.copy(q.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ie.x),r.x=s.x*ie.x,q.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ie.y),r.y=s.y*ie.y,q.mapSize.y=s.y));const ae=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=ae,q.map===null||G===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Is){if(k.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new yi(r.x,r.y,{format:cs,type:Gi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),q.map.texture.name=k.name+".shadowMap",q.map.depthTexture=new $s(r.x,r.y,oi),q.map.depthTexture.name=k.name+".shadowMapDepth",q.map.depthTexture.format=Hi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=bn,q.map.depthTexture.magFilter=bn}else k.isPointLight?(q.map=new Vd(r.x),q.map.depthTexture=new Sp(r.x,bi)):(q.map=new yi(r.x,r.y),q.map.depthTexture=new $s(r.x,r.y,bi)),q.map.depthTexture.name=k.name+".shadowMap",q.map.depthTexture.format=Hi,this.type===Ta?(q.map.depthTexture.compareFunction=ae?sc:rc,q.map.depthTexture.minFilter=Cn,q.map.depthTexture.magFilter=Cn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=bn,q.map.depthTexture.magFilter=bn);q.camera.updateProjectionMatrix()}const fe=q.map.isWebGLCubeRenderTarget?6:1;for(let Ce=0;Ce<fe;Ce++){if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(q.map),i.clear());const Te=q.getViewport(Ce);a.set(s.x*Te.x,s.y*Te.y,s.x*Te.z,s.y*Te.w),N.viewport(a)}if(k.isPointLight){const Te=q.camera,ze=q.matrix,pt=k.distance||Te.far;pt!==Te.far&&(Te.far=pt,Te.updateProjectionMatrix()),Rs.setFromMatrixPosition(k.matrixWorld),Te.position.copy(Rs),Go.copy(Te.position),Go.add(xv[Ce]),Te.up.copy(Mv[Ce]),Te.lookAt(Go),Te.updateMatrixWorld(),ze.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Zu.multiplyMatrices(Te.projectionMatrix,Te.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Zu,Te.coordinateSystem,Te.reversedDepth)}else q.updateMatrices(k);n=q.getFrustum(),y(I,S,q.camera,k,this.type)}q.isPointLightShadow!==!0&&this.type===Is&&M(q,S),q.needsUpdate=!1}f=this.type,h.needsUpdate=!1,i.setRenderTarget(A,$,R)};function M(T,I){const S=e.update(m);c.defines.VSM_SAMPLES!==T.blurSamples&&(c.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,c.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new yi(r.x,r.y,{format:cs,type:Gi})),c.uniforms.shadow_pass.value=T.map.depthTexture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(I,null,S,c,m,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(I,null,S,g,m,null)}function b(T,I,S,A){let $=null;const R=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)$=R;else if($=S.isPointLight===!0?u:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const N=$.uuid,G=I.uuid;let V=l[N];V===void 0&&(V={},l[N]=V);let z=V[G];z===void 0&&(z=$.clone(),V[G]=z,I.addEventListener("dispose",C)),$=z}if($.visible=I.visible,$.wireframe=I.wireframe,A===Is?$.side=I.shadowSide!==null?I.shadowSide:I.side:$.side=I.shadowSide!==null?I.shadowSide:p[I.side],$.alphaMap=I.alphaMap,$.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,$.map=I.map,$.clipShadows=I.clipShadows,$.clippingPlanes=I.clippingPlanes,$.clipIntersection=I.clipIntersection,$.displacementMap=I.displacementMap,$.displacementScale=I.displacementScale,$.displacementBias=I.displacementBias,$.wireframeLinewidth=I.wireframeLinewidth,$.linewidth=I.linewidth,S.isPointLight===!0&&$.isMeshDistanceMaterial===!0){const N=i.properties.get($);N.light=S}return $}function y(T,I,S,A,$){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&$===Is)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const G=e.update(T),V=T.material;if(Array.isArray(V)){const z=G.groups;for(let k=0,q=z.length;k<q;k++){const ie=z[k],ae=V[ie.materialIndex];if(ae&&ae.visible){const fe=b(T,ae,A,$);T.onBeforeShadow(i,T,I,S,G,fe,ie),i.renderBufferDirect(S,null,G,fe,T,ie),T.onAfterShadow(i,T,I,S,G,fe,ie)}}}else if(V.visible){const z=b(T,V,A,$);T.onBeforeShadow(i,T,I,S,G,z,null),i.renderBufferDirect(S,null,G,z,T,null),T.onAfterShadow(i,T,I,S,G,z,null)}}const N=T.children;for(let G=0,V=N.length;G<V;G++)y(N[G],I,S,A,$)}function C(T){T.target.removeEventListener("dispose",C);for(const S in l){const A=l[S],$=T.target.uuid;$ in A&&(A[$].dispose(),delete A[$])}}}function yv(i,e){function t(){let Y=!1;const Re=new rn;let Ae=null;const Be=new rn(0,0,0,0);return{setMask:function(_e){Ae!==_e&&!Y&&(i.colorMask(_e,_e,_e,_e),Ae=_e)},setLocked:function(_e){Y=_e},setClear:function(_e,oe,ke,rt,Ft){Ft===!0&&(_e*=rt,oe*=rt,ke*=rt),Re.set(_e,oe,ke,rt),Be.equals(Re)===!1&&(i.clearColor(_e,oe,ke,rt),Be.copy(Re))},reset:function(){Y=!1,Ae=null,Be.set(-1,0,0,0)}}}function n(){let Y=!1,Re=!1,Ae=null,Be=null,_e=null;return{setReversed:function(oe){if(Re!==oe){const ke=e.get("EXT_clip_control");oe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Re=oe;const rt=_e;_e=null,this.setClear(rt)}},getReversed:function(){return Re},setTest:function(oe){oe?me(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(oe){Ae!==oe&&!Y&&(i.depthMask(oe),Ae=oe)},setFunc:function(oe){if(Re&&(oe=If[oe]),Be!==oe){switch(oe){case Zo:i.depthFunc(i.NEVER);break;case Ko:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=oe}},setLocked:function(oe){Y=oe},setClear:function(oe){_e!==oe&&(_e=oe,Re&&(oe=1-oe),i.clearDepth(oe))},reset:function(){Y=!1,Ae=null,Be=null,_e=null,Re=!1}}}function r(){let Y=!1,Re=null,Ae=null,Be=null,_e=null,oe=null,ke=null,rt=null,Ft=null;return{setTest:function(At){Y||(At?me(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(At){Re!==At&&!Y&&(i.stencilMask(At),Re=At)},setFunc:function(At,Ne,lt){(Ae!==At||Be!==Ne||_e!==lt)&&(i.stencilFunc(At,Ne,lt),Ae=At,Be=Ne,_e=lt)},setOp:function(At,Ne,lt){(oe!==At||ke!==Ne||rt!==lt)&&(i.stencilOp(At,Ne,lt),oe=At,ke=Ne,rt=lt)},setLocked:function(At){Y=At},setClear:function(At){Ft!==At&&(i.clearStencil(At),Ft=At)},reset:function(){Y=!1,Re=null,Ae=null,Be=null,_e=null,oe=null,ke=null,rt=null,Ft=null}}}const s=new t,a=new n,o=new r,u=new WeakMap,l=new WeakMap;let d={},p={},c=new WeakMap,g=[],_=null,m=!1,h=null,f=null,M=null,b=null,y=null,C=null,T=null,I=new bt(0,0,0),S=0,A=!1,$=null,R=null,N=null,G=null,V=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,q=0;const ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(ie)[1]),k=q>=1):ie.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),k=q>=2);let ae=null,fe={};const Ce=i.getParameter(i.SCISSOR_BOX),Te=i.getParameter(i.VIEWPORT),ze=new rn().fromArray(Ce),pt=new rn().fromArray(Te);function ht(Y,Re,Ae,Be){const _e=new Uint8Array(4),oe=i.createTexture();i.bindTexture(Y,oe),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Ae;ke++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Re+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return oe}const se={};se[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(os),it(!1),It(Vc),me(i.CULL_FACE),ut(zi);function me(Y){d[Y]!==!0&&(i.enable(Y),d[Y]=!0)}function Me(Y){d[Y]!==!1&&(i.disable(Y),d[Y]=!1)}function Je(Y,Re){return p[Y]!==Re?(i.bindFramebuffer(Y,Re),p[Y]=Re,Y===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Re),Y===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function He(Y,Re){let Ae=g,Be=!1;if(Y){Ae=c.get(Re),Ae===void 0&&(Ae=[],c.set(Re,Ae));const _e=Y.textures;if(Ae.length!==_e.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,ke=_e.length;oe<ke;oe++)Ae[oe]=i.COLOR_ATTACHMENT0+oe;Ae.length=_e.length,Be=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Ae)}function tt(Y){return _!==Y?(i.useProgram(Y),_=Y,!0):!1}const Tt={[_r]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};Tt[rf]=i.MIN,Tt[sf]=i.MAX;const Ye={[af]:i.ZERO,[of]:i.ONE,[lf]:i.SRC_COLOR,[Yo]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[uf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[jo]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[vf]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(Y,Re,Ae,Be,_e,oe,ke,rt,Ft,At){if(Y===zi){m===!0&&(Me(i.BLEND),m=!1);return}if(m===!1&&(me(i.BLEND),m=!0),Y!==ef){if(Y!==h||At!==A){if((f!==_r||y!==_r)&&(i.blendEquation(i.FUNC_ADD),f=_r,y=_r),At)switch(Y){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",Y);break}M=null,b=null,C=null,T=null,I.set(0,0,0),S=0,h=Y,A=At}return}_e=_e||Re,oe=oe||Ae,ke=ke||Be,(Re!==f||_e!==y)&&(i.blendEquationSeparate(Tt[Re],Tt[_e]),f=Re,y=_e),(Ae!==M||Be!==b||oe!==C||ke!==T)&&(i.blendFuncSeparate(Ye[Ae],Ye[Be],Ye[oe],Ye[ke]),M=Ae,b=Be,C=oe,T=ke),(rt.equals(I)===!1||Ft!==S)&&(i.blendColor(rt.r,rt.g,rt.b,Ft),I.copy(rt),S=Ft),h=Y,A=!1}function xt(Y,Re){Y.side===Zt?Me(i.CULL_FACE):me(i.CULL_FACE);let Ae=Y.side===In;Re&&(Ae=!Ae),it(Ae),Y.blending===is&&Y.transparent===!1?ut(zi):ut(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),s.setMask(Y.colorWrite);const Be=Y.stencilWrite;o.setTest(Be),Be&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Nt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(Y){$!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),$=Y)}function It(Y){Y!==Kh?(me(i.CULL_FACE),Y!==R&&(Y===Vc?i.cullFace(i.BACK):Y===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),R=Y}function X(Y){Y!==N&&(k&&i.lineWidth(Y),N=Y)}function Nt(Y,Re,Ae){Y?(me(i.POLYGON_OFFSET_FILL),(G!==Re||V!==Ae)&&(G=Re,V=Ae,a.getReversed()&&(Re=-Re),i.polygonOffset(Re,Ae))):Me(i.POLYGON_OFFSET_FILL)}function Mt(Y){Y?me(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function mt(Y){Y===void 0&&(Y=i.TEXTURE0+z-1),ae!==Y&&(i.activeTexture(Y),ae=Y)}function De(Y,Re,Ae){Ae===void 0&&(ae===null?Ae=i.TEXTURE0+z-1:Ae=ae);let Be=fe[Ae];Be===void 0&&(Be={type:void 0,texture:void 0},fe[Ae]=Be),(Be.type!==Y||Be.texture!==Re)&&(ae!==Ae&&(i.activeTexture(Ae),ae=Ae),i.bindTexture(Y,Re||se[Y]),Be.type=Y,Be.texture=Re)}function U(){const Y=fe[ae];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function ue(){try{i.texSubImage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function he(){try{i.texSubImage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function Se(){try{i.texStorage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function Ee(){try{i.texStorage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function nt(){try{i.texImage2D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function pe(){try{i.texImage3D(...arguments)}catch(Y){Pt("WebGLState:",Y)}}function we(Y){ze.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),ze.copy(Y))}function We(Y){pt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),pt.copy(Y))}function $e(Y,Re){let Ae=l.get(Re);Ae===void 0&&(Ae=new WeakMap,l.set(Re,Ae));let Be=Ae.get(Y);Be===void 0&&(Be=i.getUniformBlockIndex(Re,Y.name),Ae.set(Y,Be))}function Ie(Y,Re){const Be=l.get(Re).get(Y);u.get(Re)!==Be&&(i.uniformBlockBinding(Re,Be,Y.__bindingPointIndex),u.set(Re,Be))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ae=null,fe={},p={},c=new WeakMap,g=[],_=null,m=!1,h=null,f=null,M=null,b=null,y=null,C=null,T=null,I=new bt(0,0,0),S=0,A=!1,$=null,R=null,N=null,G=null,V=null,ze.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:me,disable:Me,bindFramebuffer:Je,drawBuffers:He,useProgram:tt,setBlending:ut,setMaterial:xt,setFlipSided:it,setCullFace:It,setLineWidth:X,setPolygonOffset:Nt,setScissorTest:Mt,activeTexture:mt,bindTexture:De,unbindTexture:U,compressedTexImage2D:w,compressedTexImage3D:Z,texImage2D:nt,texImage3D:pe,updateUBOMapping:$e,uniformBlockBinding:Ie,texStorage2D:Se,texStorage3D:Ee,texSubImage2D:ue,texSubImage3D:he,compressedTexSubImage2D:ce,compressedTexSubImage3D:ye,scissor:we,viewport:We,reset:st}}function bv(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,d=new WeakMap;let p;const c=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,w){return g?new OffscreenCanvas(U,w):Ua("canvas")}function m(U,w,Z){let ue=1;const he=De(U);if((he.width>Z||he.height>Z)&&(ue=Z/Math.max(he.width,he.height)),ue<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ce=Math.floor(ue*he.width),ye=Math.floor(ue*he.height);p===void 0&&(p=_(ce,ye));const Se=w?_(ce,ye):p;return Se.width=ce,Se.height=ye,Se.getContext("2d").drawImage(U,0,0,ce,ye),ot("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ce+"x"+ye+")."),Se}else return"data"in U&&ot("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),U;return U}function h(U){return U.generateMipmaps}function f(U){i.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,w,Z,ue,he=!1){if(U!==null){if(i[U]!==void 0)return i[U];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ce=w;if(w===i.RED&&(Z===i.FLOAT&&(ce=i.R32F),Z===i.HALF_FLOAT&&(ce=i.R16F),Z===i.UNSIGNED_BYTE&&(ce=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.R8UI),Z===i.UNSIGNED_SHORT&&(ce=i.R16UI),Z===i.UNSIGNED_INT&&(ce=i.R32UI),Z===i.BYTE&&(ce=i.R8I),Z===i.SHORT&&(ce=i.R16I),Z===i.INT&&(ce=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(ce=i.RG32F),Z===i.HALF_FLOAT&&(ce=i.RG16F),Z===i.UNSIGNED_BYTE&&(ce=i.RG8)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Z===i.UNSIGNED_INT&&(ce=i.RG32UI),Z===i.BYTE&&(ce=i.RG8I),Z===i.SHORT&&(ce=i.RG16I),Z===i.INT&&(ce=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Z===i.UNSIGNED_INT&&(ce=i.RGB32UI),Z===i.BYTE&&(ce=i.RGB8I),Z===i.SHORT&&(ce=i.RGB16I),Z===i.INT&&(ce=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Z===i.BYTE&&(ce=i.RGBA8I),Z===i.SHORT&&(ce=i.RGBA16I),Z===i.INT&&(ce=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),w===i.RGBA){const ye=he?Fa:Dt.getTransfer(ue);Z===i.FLOAT&&(ce=i.RGBA32F),Z===i.HALF_FLOAT&&(ce=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ce=ye===Gt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(U,w){let Z;return U?w===null||w===bi||w===Hs?Z=i.DEPTH24_STENCIL8:w===oi?Z=i.DEPTH32F_STENCIL8:w===Gs&&(Z=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bi||w===Hs?Z=i.DEPTH_COMPONENT24:w===oi?Z=i.DEPTH_COMPONENT32F:w===Gs&&(Z=i.DEPTH_COMPONENT16),Z}function C(U,w){return h(U)===!0||U.isFramebufferTexture&&U.minFilter!==bn&&U.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function T(U){const w=U.target;w.removeEventListener("dispose",T),S(w),w.isVideoTexture&&d.delete(w)}function I(U){const w=U.target;w.removeEventListener("dispose",I),$(w)}function S(U){const w=n.get(U);if(w.__webglInit===void 0)return;const Z=U.source,ue=c.get(Z);if(ue){const he=ue[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&A(U),Object.keys(ue).length===0&&c.delete(Z)}n.remove(U)}function A(U){const w=n.get(U);i.deleteTexture(w.__webglTexture);const Z=U.source,ue=c.get(Z);delete ue[w.__cacheKey],a.memory.textures--}function $(U){const w=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let he=0;he<w.__webglFramebuffer[ue].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[ue][he]);else i.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[ue]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Z=U.textures;for(let ue=0,he=Z.length;ue<he;ue++){const ce=n.get(Z[ue]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(Z[ue])}n.remove(U)}let R=0;function N(){R=0}function G(){const U=R;return U>=r.maxTextures&&ot("WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),R+=1,U}function V(U){const w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function z(U,w){const Z=n.get(U);if(U.isVideoTexture&&Mt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){const ue=U.image;if(ue===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{se(Z,U,w);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function k(U,w){const Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){se(Z,U,w);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function q(U,w){const Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){se(Z,U,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function ie(U,w){const Z=n.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&Z.__version!==U.version){me(Z,U,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}const ae={[il]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},fe={[bn]:i.NEAREST,[Sf]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ho]:i.LINEAR_MIPMAP_NEAREST,[Sr]:i.LINEAR_MIPMAP_LINEAR},Ce={[Ef]:i.NEVER,[Rf]:i.ALWAYS,[wf]:i.LESS,[rc]:i.LEQUAL,[Tf]:i.EQUAL,[sc]:i.GEQUAL,[Af]:i.GREATER,[Cf]:i.NOTEQUAL};function Te(U,w){if(w.type===oi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===ho||w.magFilter===Ks||w.magFilter===Sr||w.minFilter===Cn||w.minFilter===ho||w.minFilter===Ks||w.minFilter===Sr)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ae[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ae[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ae[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,fe[w.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,fe[w.minFilter]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==Ks&&w.minFilter!==Sr||w.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ze(U,w){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",T));const ue=w.source;let he=c.get(ue);he===void 0&&(he={},c.set(ue,he));const ce=V(w);if(ce!==U.__cacheKey){he[ce]===void 0&&(he[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),he[ce].usedTimes++;const ye=he[U.__cacheKey];ye!==void 0&&(he[U.__cacheKey].usedTimes--,ye.usedTimes===0&&A(w)),U.__cacheKey=ce,U.__webglTexture=he[ce].texture}return Z}function pt(U,w,Z){return Math.floor(Math.floor(U/Z)/w)}function ht(U,w,Z,ue){const ce=U.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,ue,w.data);else{ce.sort((pe,we)=>pe.start-we.start);let ye=0;for(let pe=1;pe<ce.length;pe++){const we=ce[ye],We=ce[pe],$e=we.start+we.count,Ie=pt(We.start,w.width,4),st=pt(we.start,w.width,4);We.start<=$e+1&&Ie===st&&pt(We.start+We.count-1,w.width,4)===Ie?we.count=Math.max(we.count,We.start+We.count-we.start):(++ye,ce[ye]=We)}ce.length=ye+1;const Se=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let pe=0,we=ce.length;pe<we;pe++){const We=ce[pe],$e=Math.floor(We.start/4),Ie=Math.ceil(We.count/4),st=$e%w.width,Y=Math.floor($e/w.width),Re=Ie,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,st,Y,Re,Ae,Z,ue,w.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function se(U,w,Z){let ue=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=i.TEXTURE_3D);const he=ze(U,w),ce=w.source;t.bindTexture(ue,U.__webglTexture,i.TEXTURE0+Z);const ye=n.get(ce);if(ce.version!==ye.__version||he===!0){t.activeTexture(i.TEXTURE0+Z);const Se=Dt.getPrimaries(Dt.workingColorSpace),Ee=w.colorSpace===er?null:Dt.getPrimaries(w.colorSpace),nt=w.colorSpace===er||Se===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pe=m(w.image,!1,r.maxTextureSize);pe=mt(w,pe);const we=s.convert(w.format,w.colorSpace),We=s.convert(w.type);let $e=b(w.internalFormat,we,We,w.colorSpace,w.isVideoTexture);Te(ue,w);let Ie;const st=w.mipmaps,Y=w.isVideoTexture!==!0,Re=ye.__version===void 0||he===!0,Ae=ce.dataReady,Be=C(w,pe);if(w.isDepthTexture)$e=y(w.format===yr,w.type),Re&&(Y?t.texStorage2D(i.TEXTURE_2D,1,$e,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,$e,pe.width,pe.height,0,we,We,null));else if(w.isDataTexture)if(st.length>0){Y&&Re&&t.texStorage2D(i.TEXTURE_2D,Be,$e,st[0].width,st[0].height);for(let _e=0,oe=st.length;_e<oe;_e++)Ie=st[_e],Y?Ae&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,we,We,Ie.data):t.texImage2D(i.TEXTURE_2D,_e,$e,Ie.width,Ie.height,0,we,We,Ie.data);w.generateMipmaps=!1}else Y?(Re&&t.texStorage2D(i.TEXTURE_2D,Be,$e,pe.width,pe.height),Ae&&ht(w,pe,we,We)):t.texImage2D(i.TEXTURE_2D,0,$e,pe.width,pe.height,0,we,We,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Y&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,$e,st[0].width,st[0].height,pe.depth);for(let _e=0,oe=st.length;_e<oe;_e++)if(Ie=st[_e],w.format!==li)if(we!==null)if(Y){if(Ae)if(w.layerUpdates.size>0){const ke=Cu(Ie.width,Ie.height,w.format,w.type);for(const rt of w.layerUpdates){const Ft=Ie.data.subarray(rt*ke/Ie.data.BYTES_PER_ELEMENT,(rt+1)*ke/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,rt,Ie.width,Ie.height,1,we,Ft)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ie.width,Ie.height,pe.depth,we,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,$e,Ie.width,Ie.height,pe.depth,0,Ie.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ie.width,Ie.height,pe.depth,we,We,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,$e,Ie.width,Ie.height,pe.depth,0,we,We,Ie.data)}else{Y&&Re&&t.texStorage2D(i.TEXTURE_2D,Be,$e,st[0].width,st[0].height);for(let _e=0,oe=st.length;_e<oe;_e++)Ie=st[_e],w.format!==li?we!==null?Y?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,we,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,$e,Ie.width,Ie.height,0,Ie.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Ae&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,we,We,Ie.data):t.texImage2D(i.TEXTURE_2D,_e,$e,Ie.width,Ie.height,0,we,We,Ie.data)}else if(w.isDataArrayTexture)if(Y){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,$e,pe.width,pe.height,pe.depth),Ae)if(w.layerUpdates.size>0){const _e=Cu(pe.width,pe.height,w.format,w.type);for(const oe of w.layerUpdates){const ke=pe.data.subarray(oe*_e/pe.data.BYTES_PER_ELEMENT,(oe+1)*_e/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,pe.width,pe.height,1,we,We,ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,we,We,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,pe.width,pe.height,pe.depth,0,we,We,pe.data);else if(w.isData3DTexture)Y?(Re&&t.texStorage3D(i.TEXTURE_3D,Be,$e,pe.width,pe.height,pe.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,we,We,pe.data)):t.texImage3D(i.TEXTURE_3D,0,$e,pe.width,pe.height,pe.depth,0,we,We,pe.data);else if(w.isFramebufferTexture){if(Re)if(Y)t.texStorage2D(i.TEXTURE_2D,Be,$e,pe.width,pe.height);else{let _e=pe.width,oe=pe.height;for(let ke=0;ke<Be;ke++)t.texImage2D(i.TEXTURE_2D,ke,$e,_e,oe,0,we,We,null),_e>>=1,oe>>=1}}else if(st.length>0){if(Y&&Re){const _e=De(st[0]);t.texStorage2D(i.TEXTURE_2D,Be,$e,_e.width,_e.height)}for(let _e=0,oe=st.length;_e<oe;_e++)Ie=st[_e],Y?Ae&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,we,We,Ie):t.texImage2D(i.TEXTURE_2D,_e,$e,we,We,Ie);w.generateMipmaps=!1}else if(Y){if(Re){const _e=De(pe);t.texStorage2D(i.TEXTURE_2D,Be,$e,_e.width,_e.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,We,pe)}else t.texImage2D(i.TEXTURE_2D,0,$e,we,We,pe);h(w)&&f(ue),ye.__version=ce.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function me(U,w,Z){if(w.image.length!==6)return;const ue=ze(U,w),he=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Z);const ce=n.get(he);if(he.version!==ce.__version||ue===!0){t.activeTexture(i.TEXTURE0+Z);const ye=Dt.getPrimaries(Dt.workingColorSpace),Se=w.colorSpace===er?null:Dt.getPrimaries(w.colorSpace),Ee=w.colorSpace===er||ye===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const nt=w.isCompressedTexture||w.image[0].isCompressedTexture,pe=w.image[0]&&w.image[0].isDataTexture,we=[];for(let oe=0;oe<6;oe++)!nt&&!pe?we[oe]=m(w.image[oe],!0,r.maxCubemapSize):we[oe]=pe?w.image[oe].image:w.image[oe],we[oe]=mt(w,we[oe]);const We=we[0],$e=s.convert(w.format,w.colorSpace),Ie=s.convert(w.type),st=b(w.internalFormat,$e,Ie,w.colorSpace),Y=w.isVideoTexture!==!0,Re=ce.__version===void 0||ue===!0,Ae=he.dataReady;let Be=C(w,We);Te(i.TEXTURE_CUBE_MAP,w);let _e;if(nt){Y&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,st,We.width,We.height);for(let oe=0;oe<6;oe++){_e=we[oe].mipmaps;for(let ke=0;ke<_e.length;ke++){const rt=_e[ke];w.format!==li?$e!==null?Y?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,rt.width,rt.height,$e,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,st,rt.width,rt.height,0,rt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,rt.width,rt.height,$e,Ie,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,st,rt.width,rt.height,0,$e,Ie,rt.data)}}}else{if(_e=w.mipmaps,Y&&Re){_e.length>0&&Be++;const oe=De(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,st,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(pe){Y?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,we[oe].width,we[oe].height,$e,Ie,we[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,we[oe].width,we[oe].height,0,$e,Ie,we[oe].data);for(let ke=0;ke<_e.length;ke++){const Ft=_e[ke].image[oe].image;Y?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,Ft.width,Ft.height,$e,Ie,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,st,Ft.width,Ft.height,0,$e,Ie,Ft.data)}}else{Y?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,$e,Ie,we[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,$e,Ie,we[oe]);for(let ke=0;ke<_e.length;ke++){const rt=_e[ke];Y?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,$e,Ie,rt.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,st,$e,Ie,rt.image[oe])}}}h(w)&&f(i.TEXTURE_CUBE_MAP),ce.__version=he.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function Me(U,w,Z,ue,he,ce){const ye=s.convert(Z.format,Z.colorSpace),Se=s.convert(Z.type),Ee=b(Z.internalFormat,ye,Se,Z.colorSpace),nt=n.get(w),pe=n.get(Z);if(pe.__renderTarget=w,!nt.__hasExternalTextures){const we=Math.max(1,w.width>>ce),We=Math.max(1,w.height>>ce);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ce,Ee,we,We,w.depth,0,ye,Se,null):t.texImage2D(he,ce,Ee,we,We,0,ye,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,he,pe.__webglTexture,0,X(w)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,he,pe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(U,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){const ue=w.depthTexture,he=ue&&ue.isDepthTexture?ue.type:null,ce=y(w.stencilBuffer,he),ye=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(w),ce,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(w),ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,U)}else{const ue=w.textures;for(let he=0;he<ue.length;he++){const ce=ue[he],ye=s.convert(ce.format,ce.colorSpace),Se=s.convert(ce.type),Ee=b(ce.internalFormat,ye,Se,ce.colorSpace);Nt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(w),Ee,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(w),Ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(U,w,Z){const ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=n.get(w.depthTexture);if(he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ue){if(he.__webglInit===void 0&&(he.__webglInit=!0,w.depthTexture.addEventListener("dispose",T)),he.__webglTexture===void 0){he.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Te(i.TEXTURE_CUBE_MAP,w.depthTexture);const nt=s.convert(w.depthTexture.format),pe=s.convert(w.depthTexture.type);let we;w.depthTexture.format===Hi?we=i.DEPTH_COMPONENT24:w.depthTexture.format===yr&&(we=i.DEPTH24_STENCIL8);for(let We=0;We<6;We++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,we,w.width,w.height,0,nt,pe,null)}}else z(w.depthTexture,0);const ce=he.__webglTexture,ye=X(w),Se=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Ee=w.depthTexture.format===yr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Hi)Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,Se,ce,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,Se,ce,0);else if(w.depthTexture.format===yr)Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,Se,ce,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,Se,ce,0);else throw new Error("Unknown depthTexture format")}function tt(U){const w=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){const ue=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",he)};ue.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=ue}if(U.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let ue=0;ue<6;ue++)He(w.__webglFramebuffer[ue],U,ue);else{const ue=U.texture.mipmaps;ue&&ue.length>0?He(w.__webglFramebuffer[0],U,0):He(w.__webglFramebuffer,U,0)}else if(Z){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=i.createRenderbuffer(),Je(w.__webglDepthbuffer[ue],U,!1);else{const he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ce)}}else{const ue=U.texture.mipmaps;if(ue&&ue.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Je(w.__webglDepthbuffer,U,!1);else{const he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(U,w,Z){const ue=n.get(U);w!==void 0&&Me(ue.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&tt(U)}function Ye(U){const w=U.texture,Z=n.get(U),ue=n.get(w);U.addEventListener("dispose",I);const he=U.textures,ce=U.isWebGLCubeRenderTarget===!0,ye=he.length>1;if(ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=w.version,a.memory.textures++),ce){Z.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[Se]=[];for(let Ee=0;Ee<w.mipmaps.length;Ee++)Z.__webglFramebuffer[Se][Ee]=i.createFramebuffer()}else Z.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Se=0;Se<w.mipmaps.length;Se++)Z.__webglFramebuffer[Se]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Se=0,Ee=he.length;Se<Ee;Se++){const nt=n.get(he[Se]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Nt(U)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Se=0;Se<he.length;Se++){const Ee=he[Se];Z.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Se]);const nt=s.convert(Ee.format,Ee.colorSpace),pe=s.convert(Ee.type),we=b(Ee.internalFormat,nt,pe,Ee.colorSpace,U.isXRRenderTarget===!0),We=X(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,we,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Te(i.TEXTURE_CUBE_MAP,w);for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)Me(Z.__webglFramebuffer[Se][Ee],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ee);else Me(Z.__webglFramebuffer[Se],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);h(w)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let Se=0,Ee=he.length;Se<Ee;Se++){const nt=he[Se],pe=n.get(nt);let we=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(we=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,pe.__webglTexture),Te(we,nt),Me(Z.__webglFramebuffer,U,nt,i.COLOR_ATTACHMENT0+Se,we,0),h(nt)&&f(we)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Se=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ue.__webglTexture),Te(Se,w),w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)Me(Z.__webglFramebuffer[Ee],U,w,i.COLOR_ATTACHMENT0,Se,Ee);else Me(Z.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,Se,0);h(w)&&f(Se),t.unbindTexture()}U.depthBuffer&&tt(U)}function ut(U){const w=U.textures;for(let Z=0,ue=w.length;Z<ue;Z++){const he=w[Z];if(h(he)){const ce=M(U),ye=n.get(he).__webglTexture;t.bindTexture(ce,ye),f(ce),t.unbindTexture()}}}const xt=[],it=[];function It(U){if(U.samples>0){if(Nt(U)===!1){const w=U.textures,Z=U.width,ue=U.height;let he=i.COLOR_BUFFER_BIT;const ce=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(U),Se=w.length>1;if(Se)for(let nt=0;nt<w.length;nt++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const Ee=U.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let nt=0;nt<w.length;nt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[nt]);const pe=n.get(w[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,he,i.NEAREST),u===!0&&(xt.length=0,it.length=0,xt.push(i.COLOR_ATTACHMENT0+nt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(xt.push(ce),it.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let nt=0;nt<w.length;nt++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,ye.__webglColorRenderbuffer[nt]);const pe=n.get(w[nt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&u){const w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function X(U){return Math.min(r.maxSamples,U.samples)}function Nt(U){const w=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Mt(U){const w=a.render.frame;d.get(U)!==w&&(d.set(U,w),U.update())}function mt(U,w){const Z=U.colorSpace,ue=U.format,he=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==us&&Z!==er&&(Dt.getTransfer(Z)===Gt?(ue!==li||he!==Yn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",Z)),w}function De(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=ie,this.rebindTextures=Tt,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ev(i,e){function t(n,r=er){let s;const a=Dt.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sd)return i.BYTE;if(n===yd)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Gi)return i.HALF_FLOAT;if(n===wd)return i.ALPHA;if(n===Td)return i.RGB;if(n===li)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===yr)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===Aa||n===Ca||n===Ra||n===Pa)if(a===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===al||n===ol||n===ll)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ul||n===dl||n===hl||n===fl||n===pl||n===ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cl||n===ul)return a===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===dl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return s.COMPRESSED_R11_EAC;if(n===fl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===pl)return s.COMPRESSED_RG11_EAC;if(n===ml)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===_l||n===vl||n===xl||n===Ml||n===Sl||n===yl||n===bl||n===El||n===wl||n===Tl||n===Al||n===Cl||n===Rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Dl||n===Ll)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Pl)return a===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Fl||n===Ul||n===Nl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Il)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`;class Av{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ud(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new di({vertexShader:wv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cv extends Ar{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",u=1,l=null,d=null,p=null,c=null,g=null,_=null;const m=typeof XRWebGLBinding<"u",h=new Av,f={},M=t.getContextAttributes();let b=null,y=null;const C=[],T=[],I=new ct;let S=null;const A=new qn;A.viewport=new rn;const $=new qn;$.viewport=new rn;const R=[A,$],N=new kp;let G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let me=C[se];return me===void 0&&(me=new vo,C[se]=me),me.getTargetRaySpace()},this.getControllerGrip=function(se){let me=C[se];return me===void 0&&(me=new vo,C[se]=me),me.getGripSpace()},this.getHand=function(se){let me=C[se];return me===void 0&&(me=new vo,C[se]=me),me.getHandSpace()};function z(se){const me=T.indexOf(se.inputSource);if(me===-1)return;const Me=C[me];Me!==void 0&&(Me.update(se.inputSource,se.frame,l||a),Me.dispatchEvent({type:se.type,data:se.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",q);for(let se=0;se<C.length;se++){const me=T[se];me!==null&&(T[se]=null,C[se].disconnect(me))}G=null,V=null,h.reset();for(const se in f)delete f[se];e.setRenderTarget(b),g=null,c=null,p=null,r=null,y=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return c!==null?c:g},this.getBinding=function(){return p===null&&m&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(I),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Je=null,He=null;M.depth&&(He=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=M.stencil?yr:Hi,Je=M.stencil?Hs:bi);const tt={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:s};p=this.getBinding(),c=p.createProjectionLayer(tt),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),y=new yi(c.textureWidth,c.textureHeight,{format:li,type:Yn,depthTexture:new $s(c.textureWidth,c.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const Me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new yi(g.framebufferWidth,g.framebufferHeight,{format:li,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),l=null,a=await r.requestReferenceSpace(o),ht.setContext(r),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function q(se){for(let me=0;me<se.removed.length;me++){const Me=se.removed[me],Je=T.indexOf(Me);Je>=0&&(T[Je]=null,C[Je].disconnect(Me))}for(let me=0;me<se.added.length;me++){const Me=se.added[me];let Je=T.indexOf(Me);if(Je===-1){for(let tt=0;tt<C.length;tt++)if(tt>=T.length){T.push(Me),Je=tt;break}else if(T[tt]===null){T[tt]=Me,Je=tt;break}if(Je===-1)break}const He=C[Je];He&&He.connect(Me)}}const ie=new O,ae=new O;function fe(se,me,Me){ie.setFromMatrixPosition(me.matrixWorld),ae.setFromMatrixPosition(Me.matrixWorld);const Je=ie.distanceTo(ae),He=me.projectionMatrix.elements,tt=Me.projectionMatrix.elements,Tt=He[14]/(He[10]-1),Ye=He[14]/(He[10]+1),ut=(He[9]+1)/He[5],xt=(He[9]-1)/He[5],it=(He[8]-1)/He[0],It=(tt[8]+1)/tt[0],X=Tt*it,Nt=Tt*It,Mt=Je/(-it+It),mt=Mt*-it;if(me.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(mt),se.translateZ(Mt),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),He[10]===-1)se.projectionMatrix.copy(me.projectionMatrix),se.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const De=Tt+Mt,U=Ye+Mt,w=X-mt,Z=Nt+(Je-mt),ue=ut*Ye/U*De,he=xt*Ye/U*De;se.projectionMatrix.makePerspective(w,Z,ue,he,De,U),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function Ce(se,me){me===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(me.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let me=se.near,Me=se.far;h.texture!==null&&(h.depthNear>0&&(me=h.depthNear),h.depthFar>0&&(Me=h.depthFar)),N.near=$.near=A.near=me,N.far=$.far=A.far=Me,(G!==N.near||V!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,V=N.far),N.layers.mask=se.layers.mask|6,A.layers.mask=N.layers.mask&-5,$.layers.mask=N.layers.mask&-3;const Je=se.parent,He=N.cameras;Ce(N,Je);for(let tt=0;tt<He.length;tt++)Ce(He[tt],Je);He.length===2?fe(N,A,$):N.projectionMatrix.copy(A.projectionMatrix),Te(se,N,Je)};function Te(se,me,Me){Me===null?se.matrix.copy(me.matrixWorld):(se.matrix.copy(Me.matrixWorld),se.matrix.invert(),se.matrix.multiply(me.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(me.projectionMatrix),se.projectionMatrixInverse.copy(me.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Xs*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(c===null&&g===null))return u},this.setFoveation=function(se){u=se,c!==null&&(c.fixedFoveation=se),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=se)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(N)},this.getCameraTexture=function(se){return f[se]};let ze=null;function pt(se,me){if(d=me.getViewerPose(l||a),_=me,d!==null){const Me=d.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let Je=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,Je=!0);for(let Ye=0;Ye<Me.length;Ye++){const ut=Me[Ye];let xt=null;if(g!==null)xt=g.getViewport(ut);else{const It=p.getViewSubImage(c,ut);xt=It.viewport,Ye===0&&(e.setRenderTargetTextures(y,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(y))}let it=R[Ye];it===void 0&&(it=new qn,it.layers.enable(Ye),it.viewport=new rn,R[Ye]=it),it.matrix.fromArray(ut.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ut.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(xt.x,xt.y,xt.width,xt.height),Ye===0&&(N.matrix.copy(it.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Je===!0&&N.cameras.push(it)}const He=r.enabledFeatures;if(He&&He.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){p=n.getBinding();const Ye=p.getDepthInformation(Me[0]);Ye&&Ye.isValid&&Ye.texture&&h.init(Ye,r.renderState)}if(He&&He.includes("camera-access")&&m){e.state.unbindTexture(),p=n.getBinding();for(let Ye=0;Ye<Me.length;Ye++){const ut=Me[Ye].camera;if(ut){let xt=f[ut];xt||(xt=new Ud,f[ut]=xt);const it=p.getCameraImage(ut);xt.sourceTexture=it}}}}for(let Me=0;Me<C.length;Me++){const Je=T[Me],He=C[Me];Je!==null&&He!==void 0&&He.update(Je,me,l||a)}ze&&ze(se,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),_=null}const ht=new zd;ht.setAnimationLoop(pt),this.setAnimationLoop=function(se){ze=se},this.dispose=function(){}}}const gr=new ui,Rv=new Ht;function Pv(i,e){function t(h,f){h.matrixAutoUpdate===!0&&h.updateMatrix(),f.value.copy(h.matrix)}function n(h,f){f.color.getRGB(h.fogColor.value,Nd(i)),f.isFog?(h.fogNear.value=f.near,h.fogFar.value=f.far):f.isFogExp2&&(h.fogDensity.value=f.density)}function r(h,f,M,b,y){f.isMeshBasicMaterial?s(h,f):f.isMeshLambertMaterial?(s(h,f),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(h,f),p(h,f)):f.isMeshPhongMaterial?(s(h,f),d(h,f),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(h,f),c(h,f),f.isMeshPhysicalMaterial&&g(h,f,y)):f.isMeshMatcapMaterial?(s(h,f),_(h,f)):f.isMeshDepthMaterial?s(h,f):f.isMeshDistanceMaterial?(s(h,f),m(h,f)):f.isMeshNormalMaterial?s(h,f):f.isLineBasicMaterial?(a(h,f),f.isLineDashedMaterial&&o(h,f)):f.isPointsMaterial?u(h,f,M,b):f.isSpriteMaterial?l(h,f):f.isShadowMaterial?(h.color.value.copy(f.color),h.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(h,f){h.opacity.value=f.opacity,f.color&&h.diffuse.value.copy(f.color),f.emissive&&h.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(h.map.value=f.map,t(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.bumpMap&&(h.bumpMap.value=f.bumpMap,t(f.bumpMap,h.bumpMapTransform),h.bumpScale.value=f.bumpScale,f.side===In&&(h.bumpScale.value*=-1)),f.normalMap&&(h.normalMap.value=f.normalMap,t(f.normalMap,h.normalMapTransform),h.normalScale.value.copy(f.normalScale),f.side===In&&h.normalScale.value.negate()),f.displacementMap&&(h.displacementMap.value=f.displacementMap,t(f.displacementMap,h.displacementMapTransform),h.displacementScale.value=f.displacementScale,h.displacementBias.value=f.displacementBias),f.emissiveMap&&(h.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,h.emissiveMapTransform)),f.specularMap&&(h.specularMap.value=f.specularMap,t(f.specularMap,h.specularMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest);const M=e.get(f),b=M.envMap,y=M.envMapRotation;b&&(h.envMap.value=b,gr.copy(y),gr.x*=-1,gr.y*=-1,gr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),h.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(gr)),h.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=f.reflectivity,h.ior.value=f.ior,h.refractionRatio.value=f.refractionRatio),f.lightMap&&(h.lightMap.value=f.lightMap,h.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,h.lightMapTransform)),f.aoMap&&(h.aoMap.value=f.aoMap,h.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,h.aoMapTransform))}function a(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,f.map&&(h.map.value=f.map,t(f.map,h.mapTransform))}function o(h,f){h.dashSize.value=f.dashSize,h.totalSize.value=f.dashSize+f.gapSize,h.scale.value=f.scale}function u(h,f,M,b){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.size.value=f.size*M,h.scale.value=b*.5,f.map&&(h.map.value=f.map,t(f.map,h.uvTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function l(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.rotation.value=f.rotation,f.map&&(h.map.value=f.map,t(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function d(h,f){h.specular.value.copy(f.specular),h.shininess.value=Math.max(f.shininess,1e-4)}function p(h,f){f.gradientMap&&(h.gradientMap.value=f.gradientMap)}function c(h,f){h.metalness.value=f.metalness,f.metalnessMap&&(h.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,h.metalnessMapTransform)),h.roughness.value=f.roughness,f.roughnessMap&&(h.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,h.roughnessMapTransform)),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)}function g(h,f,M){h.ior.value=f.ior,f.sheen>0&&(h.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),h.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(h.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,h.sheenColorMapTransform)),f.sheenRoughnessMap&&(h.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,h.sheenRoughnessMapTransform))),f.clearcoat>0&&(h.clearcoat.value=f.clearcoat,h.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(h.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,h.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(h.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===In&&h.clearcoatNormalScale.value.negate())),f.dispersion>0&&(h.dispersion.value=f.dispersion),f.iridescence>0&&(h.iridescence.value=f.iridescence,h.iridescenceIOR.value=f.iridescenceIOR,h.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(h.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,h.iridescenceMapTransform)),f.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),f.transmission>0&&(h.transmission.value=f.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(h.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,h.transmissionMapTransform)),h.thickness.value=f.thickness,f.thicknessMap&&(h.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=f.attenuationDistance,h.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(h.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(h.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=f.specularIntensity,h.specularColor.value.copy(f.specularColor),f.specularColorMap&&(h.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,h.specularColorMapTransform)),f.specularIntensityMap&&(h.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,h.specularIntensityMapTransform))}function _(h,f){f.matcap&&(h.matcap.value=f.matcap)}function m(h,f){const M=e.get(f).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Dv(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(M,b){const y=b.program;n.uniformBlockBinding(M,y)}function l(M,b){let y=r[M.id];y===void 0&&(_(M),y=d(M),r[M.id]=y,M.addEventListener("dispose",h));const C=b.program;n.updateUBOMapping(M,C);const T=e.render.frame;s[M.id]!==T&&(c(M),s[M.id]=T)}function d(M){const b=p();M.__bindingPointIndex=b;const y=i.createBuffer(),C=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function p(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(M){const b=r[M.id],y=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,I=y.length;T<I;T++){const S=Array.isArray(y[T])?y[T]:[y[T]];for(let A=0,$=S.length;A<$;A++){const R=S[A];if(g(R,T,A,C)===!0){const N=R.__offset,G=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let z=0;z<G.length;z++){const k=G[z],q=m(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,N+V,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(M,b,y,C){const T=M.value,I=b+"_"+y;if(C[I]===void 0)return typeof T=="number"||typeof T=="boolean"?C[I]=T:C[I]=T.clone(),!0;{const S=C[I];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return C[I]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function _(M){const b=M.uniforms;let y=0;const C=16;for(let I=0,S=b.length;I<S;I++){const A=Array.isArray(b[I])?b[I]:[b[I]];for(let $=0,R=A.length;$<R;$++){const N=A[$],G=Array.isArray(N.value)?N.value:[N.value];for(let V=0,z=G.length;V<z;V++){const k=G[V],q=m(k),ie=y%C,ae=ie%q.boundary,fe=ie+ae;y+=ae,fe!==0&&C-fe<q.storage&&(y+=C-fe),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=q.storage}}}const T=y%C;return T>0&&(y+=C-T),M.__size=y,M.__cache={},this}function m(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ot("WebGLRenderer: Unsupported uniform value type.",M),b}function h(M){const b=M.target;b.removeEventListener("dispose",h);const y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:u,update:l,dispose:f}}const Lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function Iv(){return vi===null&&(vi=new Id(Lv,16,16,cs,Gi),vi.name="DFG_LUT",vi.minFilter=Cn,vi.magFilter=Cn,vi.wrapS=ki,vi.wrapT=ki,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class Fv{constructor(e={}){const{canvas:t=Df(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:c=!1,outputBufferType:g=Yn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const m=g,h=new Set([nc,tc,ec]),f=new Set([Yn,bi,Gs,Hs,Kl,Jl]),M=new Uint32Array(4),b=new Int32Array(4);let y=null,C=null;const T=[],I=[];let S=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let $=!1;this._outputColorSpace=$n;let R=0,N=0,G=null,V=-1,z=null;const k=new rn,q=new rn;let ie=null;const ae=new bt(0);let fe=0,Ce=t.width,Te=t.height,ze=1,pt=null,ht=null;const se=new rn(0,0,Ce,Te),me=new rn(0,0,Ce,Te);let Me=!1;const Je=new cc;let He=!1,tt=!1;const Tt=new Ht,Ye=new O,ut=new rn,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function It(){return G===null?ze:1}let X=n;function Nt(D,K){return t.getContext(D,K)}try{const D={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ql}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Ft,!1),X===null){const K="webgl2";if(X=Nt(K,D),X===null)throw Nt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw Pt("WebGLRenderer: "+D.message),D}let Mt,mt,De,U,w,Z,ue,he,ce,ye,Se,Ee,nt,pe,we,We,$e,Ie,st,Y,Re,Ae,Be;function _e(){Mt=new F0(X),Mt.init(),Re=new Ev(X,Mt),mt=new T0(X,Mt,e,Re),De=new yv(X,Mt),mt.reversedDepthBuffer&&c&&De.buffers.depth.setReversed(!0),U=new O0(X),w=new lv,Z=new bv(X,Mt,De,w,mt,Re,U),ue=new I0(A),he=new Gp(X),Ae=new E0(X,he),ce=new U0(X,he,U,Ae),ye=new k0(X,ce,he,Ae,U),Ie=new B0(X,mt,Z),we=new A0(w),Se=new ov(A,ue,Mt,mt,Ae,we),Ee=new Pv(A,w),nt=new uv,pe=new gv(Mt),$e=new b0(A,ue,De,ye,_,u),We=new Sv(A,ye,mt),Be=new Dv(X,U,mt,De),st=new w0(X,Mt,U),Y=new N0(X,Mt,U),U.programs=Se.programs,A.capabilities=mt,A.extensions=Mt,A.properties=w,A.renderLists=nt,A.shadowMap=We,A.state=De,A.info=U}_e(),m!==Yn&&(S=new V0(m,t.width,t.height,r,s));const oe=new Cv(A,X);this.xr=oe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const D=Mt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Mt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ze},this.setPixelRatio=function(D){D!==void 0&&(ze=D,this.setSize(Ce,Te,!1))},this.getSize=function(D){return D.set(Ce,Te)},this.setSize=function(D,K,re=!0){if(oe.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=D,Te=K,t.width=Math.floor(D*ze),t.height=Math.floor(K*ze),re===!0&&(t.style.width=D+"px",t.style.height=K+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(Ce*ze,Te*ze).floor()},this.setDrawingBufferSize=function(D,K,re){Ce=D,Te=K,ze=re,t.width=Math.floor(D*re),t.height=Math.floor(K*re),this.setViewport(0,0,D,K)},this.setEffects=function(D){if(m===Yn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let K=0;K<D.length;K++)if(D[K].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(k)},this.getViewport=function(D){return D.copy(se)},this.setViewport=function(D,K,re,te){D.isVector4?se.set(D.x,D.y,D.z,D.w):se.set(D,K,re,te),De.viewport(k.copy(se).multiplyScalar(ze).round())},this.getScissor=function(D){return D.copy(me)},this.setScissor=function(D,K,re,te){D.isVector4?me.set(D.x,D.y,D.z,D.w):me.set(D,K,re,te),De.scissor(q.copy(me).multiplyScalar(ze).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(D){De.setScissorTest(Me=D)},this.setOpaqueSort=function(D){pt=D},this.setTransparentSort=function(D){ht=D},this.getClearColor=function(D){return D.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,re=!0){let te=0;if(D){let ne=!1;if(G!==null){const Le=G.texture.format;ne=h.has(Le)}if(ne){const Le=G.texture.type,Ve=f.has(Le),Fe=$e.getClearColor(),je=$e.getClearAlpha(),Ke=Fe.r,dt=Fe.g,gt=Fe.b;Ve?(M[0]=Ke,M[1]=dt,M[2]=gt,M[3]=je,X.clearBufferuiv(X.COLOR,0,M)):(b[0]=Ke,b[1]=dt,b[2]=gt,b[3]=je,X.clearBufferiv(X.COLOR,0,b))}else te|=X.COLOR_BUFFER_BIT}K&&(te|=X.DEPTH_BUFFER_BIT),re&&(te|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&X.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ft,!1),$e.dispose(),nt.dispose(),pe.dispose(),w.dispose(),ue.dispose(),ye.dispose(),Ae.dispose(),Be.dispose(),Se.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",_n),oe.removeEventListener("sessionend",Jt),Qt.stop()};function ke(D){D.preventDefault(),jc("WebGLRenderer: Context Lost."),$=!0}function rt(){jc("WebGLRenderer: Context Restored."),$=!1;const D=U.autoReset,K=We.enabled,re=We.autoUpdate,te=We.needsUpdate,ne=We.type;_e(),U.autoReset=D,We.enabled=K,We.autoUpdate=re,We.needsUpdate=te,We.type=ne}function Ft(D){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function At(D){const K=D.target;K.removeEventListener("dispose",At),Ne(K)}function Ne(D){lt(D),w.remove(D)}function lt(D){const K=w.get(D).programs;K!==void 0&&(K.forEach(function(re){Se.releaseProgram(re)}),D.isShaderMaterial&&Se.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,re,te,ne,Le){K===null&&(K=xt);const Ve=ne.isMesh&&ne.matrixWorld.determinant()<0,Fe=no(D,K,re,te,ne);De.setMaterial(te,Ve);let je=re.index,Ke=1;if(te.wireframe===!0){if(je=ce.getWireframeAttribute(re),je===void 0)return;Ke=2}const dt=re.drawRange,gt=re.attributes.position;let Qe=dt.start*Ke,Ot=(dt.start+dt.count)*Ke;Le!==null&&(Qe=Math.max(Qe,Le.start*Ke),Ot=Math.min(Ot,(Le.start+Le.count)*Ke)),je!==null?(Qe=Math.max(Qe,0),Ot=Math.min(Ot,je.count)):gt!=null&&(Qe=Math.max(Qe,0),Ot=Math.min(Ot,gt.count));const Yt=Ot-Qe;if(Yt<0||Yt===1/0)return;Ae.setup(ne,te,Fe,re,je);let Bt,Lt=st;if(je!==null&&(Bt=he.get(je),Lt=Y,Lt.setIndex(Bt)),ne.isMesh)te.wireframe===!0?(De.setLineWidth(te.wireframeLinewidth*It()),Lt.setMode(X.LINES)):Lt.setMode(X.TRIANGLES);else if(ne.isLine){let Et=te.linewidth;Et===void 0&&(Et=1),De.setLineWidth(Et*It()),ne.isLineSegments?Lt.setMode(X.LINES):ne.isLineLoop?Lt.setMode(X.LINE_LOOP):Lt.setMode(X.LINE_STRIP)}else ne.isPoints?Lt.setMode(X.POINTS):ne.isSprite&&Lt.setMode(X.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Na("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Et=ne._multiDrawStarts,Ze=ne._multiDrawCounts,Pn=ne._multiDrawCount,wt=je?he.get(je).bytesPerElement:1,Vn=w.get(te).currentProgram.getUniforms();for(let Zn=0;Zn<Pn;Zn++)Vn.setValue(X,"_gl_DrawID",Zn),Lt.render(Et[Zn]/wt,Ze[Zn])}else if(ne.isInstancedMesh)Lt.renderInstances(Qe,Yt,ne.count);else if(re.isInstancedBufferGeometry){const Et=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ze=Math.min(re.instanceCount,Et);Lt.renderInstances(Qe,Yt,Ze)}else Lt.render(Qe,Yt)};function Rt(D,K,re){D.transparent===!0&&D.side===Zt&&D.forceSinglePass===!1?(D.side=In,D.needsUpdate=!0,hi(D,K,re),D.side=lr,D.needsUpdate=!0,hi(D,K,re),D.side=Zt):hi(D,K,re)}this.compile=function(D,K,re=null){re===null&&(re=D),C=pe.get(re),C.init(K),I.push(C),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(K.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),D!==re&&D.traverseVisible(function(ne){ne.isLight&&ne.layers.test(K.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),C.setupLights();const te=new Set;return D.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Le=ne.material;if(Le)if(Array.isArray(Le))for(let Ve=0;Ve<Le.length;Ve++){const Fe=Le[Ve];Rt(Fe,re,ne),te.add(Fe)}else Rt(Le,re,ne),te.add(Le)}),C=I.pop(),te},this.compileAsync=function(D,K,re=null){const te=this.compile(D,K,re);return new Promise(ne=>{function Le(){if(te.forEach(function(Ve){w.get(Ve).currentProgram.isReady()&&te.delete(Ve)}),te.size===0){ne(D);return}setTimeout(Le,10)}Mt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let tn=null;function cn(D){tn&&tn(D)}function _n(){Qt.stop()}function Jt(){Qt.start()}const Qt=new zd;Qt.setAnimationLoop(cn),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(D){tn=D,oe.setAnimationLoop(D),D===null?Qt.stop():Qt.start()},oe.addEventListener("sessionstart",_n),oe.addEventListener("sessionend",Jt),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;const re=oe.enabled===!0&&oe.isPresenting===!0,te=S!==null&&(G===null||re)&&S.begin(A,G);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(K),K=oe.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,K,G),C=pe.get(D,I.length),C.init(K),I.push(C),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Je.setFromProjectionMatrix(Tt,Mi,K.reversedDepth),tt=this.localClippingEnabled,He=we.init(this.clippingPlanes,tt),y=nt.get(D,T.length),y.init(),T.push(y),oe.enabled===!0&&oe.isPresenting===!0){const Ve=A.xr.getDepthSensingMesh();Ve!==null&&Un(Ve,K,-1/0,A.sortObjects)}Un(D,K,0,A.sortObjects),y.finish(),A.sortObjects===!0&&y.sort(pt,ht),it=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,it&&$e.addToRenderList(y,D),this.info.render.frame++,He===!0&&we.beginShadows();const ne=C.state.shadowsArray;if(We.render(ne,D,K),He===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset(),(te&&S.hasRenderPass())===!1){const Ve=y.opaque,Fe=y.transmissive;if(C.setupLights(),K.isArrayCamera){const je=K.cameras;if(Fe.length>0)for(let Ke=0,dt=je.length;Ke<dt;Ke++){const gt=je[Ke];Rn(Ve,Fe,D,gt)}it&&$e.render(D);for(let Ke=0,dt=je.length;Ke<dt;Ke++){const gt=je[Ke];zn(y,D,gt,gt.viewport)}}else Fe.length>0&&Rn(Ve,Fe,D,K),it&&$e.render(D),zn(y,D,K)}G!==null&&N===0&&(Z.updateMultisampleRenderTarget(G),Z.updateRenderTargetMipmap(G)),te&&S.end(A),D.isScene===!0&&D.onAfterRender(A,D,K),Ae.resetDefaultState(),V=-1,z=null,I.pop(),I.length>0?(C=I[I.length-1],He===!0&&we.setGlobalState(A.clippingPlanes,C.state.camera)):C=null,T.pop(),T.length>0?y=T[T.length-1]:y=null};function Un(D,K,re,te){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)re=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)C.pushLight(D),D.castShadow&&C.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Je.intersectsSprite(D)){te&&ut.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Tt);const Ve=ye.update(D),Fe=D.material;Fe.visible&&y.push(D,Ve,Fe,re,ut.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Je.intersectsObject(D))){const Ve=ye.update(D),Fe=D.material;if(te&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ut.copy(D.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ut.copy(Ve.boundingSphere.center)),ut.applyMatrix4(D.matrixWorld).applyMatrix4(Tt)),Array.isArray(Fe)){const je=Ve.groups;for(let Ke=0,dt=je.length;Ke<dt;Ke++){const gt=je[Ke],Qe=Fe[gt.materialIndex];Qe&&Qe.visible&&y.push(D,Ve,Qe,re,ut.z,gt)}}else Fe.visible&&y.push(D,Ve,Fe,re,ut.z,null)}}const Le=D.children;for(let Ve=0,Fe=Le.length;Ve<Fe;Ve++)Un(Le[Ve],K,re,te)}function zn(D,K,re,te){const{opaque:ne,transmissive:Le,transparent:Ve}=D;C.setupLightsView(re),He===!0&&we.setGlobalState(A.clippingPlanes,re),te&&De.viewport(k.copy(te)),ne.length>0&&En(ne,K,re),Le.length>0&&En(Le,K,re),Ve.length>0&&En(Ve,K,re),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Rn(D,K,re,te){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[te.id]===void 0){const Qe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[te.id]=new yi(1,1,{generateMipmaps:!0,type:Qe?Gi:Yn,minFilter:Sr,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const Le=C.state.transmissionRenderTarget[te.id],Ve=te.viewport||k;Le.setSize(Ve.z*A.transmissionResolutionScale,Ve.w*A.transmissionResolutionScale);const Fe=A.getRenderTarget(),je=A.getActiveCubeFace(),Ke=A.getActiveMipmapLevel();A.setRenderTarget(Le),A.getClearColor(ae),fe=A.getClearAlpha(),fe<1&&A.setClearColor(16777215,.5),A.clear(),it&&$e.render(re);const dt=A.toneMapping;A.toneMapping=Si;const gt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),C.setupLightsView(te),He===!0&&we.setGlobalState(A.clippingPlanes,te),En(D,re,te),Z.updateMultisampleRenderTarget(Le),Z.updateRenderTargetMipmap(Le),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ot=0,Yt=K.length;Ot<Yt;Ot++){const Bt=K[Ot],{object:Lt,geometry:Et,material:Ze,group:Pn}=Bt;if(Ze.side===Zt&&Lt.layers.test(te.layers)){const wt=Ze.side;Ze.side=In,Ze.needsUpdate=!0,Ai(Lt,re,te,Et,Ze,Pn),Ze.side=wt,Ze.needsUpdate=!0,Qe=!0}}Qe===!0&&(Z.updateMultisampleRenderTarget(Le),Z.updateRenderTargetMipmap(Le))}A.setRenderTarget(Fe,je,Ke),A.setClearColor(ae,fe),gt!==void 0&&(te.viewport=gt),A.toneMapping=dt}function En(D,K,re){const te=K.isScene===!0?K.overrideMaterial:null;for(let ne=0,Le=D.length;ne<Le;ne++){const Ve=D[ne],{object:Fe,geometry:je,group:Ke}=Ve;let dt=Ve.material;dt.allowOverride===!0&&te!==null&&(dt=te),Fe.layers.test(re.layers)&&Ai(Fe,K,re,je,dt,Ke)}}function Ai(D,K,re,te,ne,Le){D.onBeforeRender(A,K,re,te,ne,Le),D.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ne.onBeforeRender(A,K,re,te,D,Le),ne.transparent===!0&&ne.side===Zt&&ne.forceSinglePass===!1?(ne.side=In,ne.needsUpdate=!0,A.renderBufferDirect(re,K,te,ne,D,Le),ne.side=lr,ne.needsUpdate=!0,A.renderBufferDirect(re,K,te,ne,D,Le),ne.side=Zt):A.renderBufferDirect(re,K,te,ne,D,Le),D.onAfterRender(A,K,re,te,ne,Le)}function hi(D,K,re){K.isScene!==!0&&(K=xt);const te=w.get(D),ne=C.state.lights,Le=C.state.shadowsArray,Ve=ne.state.version,Fe=Se.getParameters(D,ne.state,Le,K,re),je=Se.getProgramCacheKey(Fe);let Ke=te.programs;te.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?K.environment:null,te.fog=K.fog;const dt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;te.envMap=ue.get(D.envMap||te.environment,dt),te.envMapRotation=te.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,Ke===void 0&&(D.addEventListener("dispose",At),Ke=new Map,te.programs=Ke);let gt=Ke.get(je);if(gt!==void 0){if(te.currentProgram===gt&&te.lightsStateVersion===Ve)return Ci(D,Fe),gt}else Fe.uniforms=Se.getUniforms(D),D.onBeforeCompile(Fe,A),gt=Se.acquireProgram(Fe,je),Ke.set(je,gt),te.uniforms=Fe.uniforms;const Qe=te.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Qe.clippingPlanes=we.uniform),Ci(D,Fe),te.needsLights=Ys(D),te.lightsStateVersion=Ve,te.needsLights&&(Qe.ambientLightColor.value=ne.state.ambient,Qe.lightProbe.value=ne.state.probe,Qe.directionalLights.value=ne.state.directional,Qe.directionalLightShadows.value=ne.state.directionalShadow,Qe.spotLights.value=ne.state.spot,Qe.spotLightShadows.value=ne.state.spotShadow,Qe.rectAreaLights.value=ne.state.rectArea,Qe.ltc_1.value=ne.state.rectAreaLTC1,Qe.ltc_2.value=ne.state.rectAreaLTC2,Qe.pointLights.value=ne.state.point,Qe.pointLightShadows.value=ne.state.pointShadow,Qe.hemisphereLights.value=ne.state.hemi,Qe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ne.state.spotLightMatrix,Qe.spotLightMap.value=ne.state.spotLightMap,Qe.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.currentProgram=gt,te.uniformsList=null,gt}function fi(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=Da.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function Ci(D,K){const re=w.get(D);re.outputColorSpace=K.outputColorSpace,re.batching=K.batching,re.batchingColor=K.batchingColor,re.instancing=K.instancing,re.instancingColor=K.instancingColor,re.instancingMorph=K.instancingMorph,re.skinning=K.skinning,re.morphTargets=K.morphTargets,re.morphNormals=K.morphNormals,re.morphColors=K.morphColors,re.morphTargetsCount=K.morphTargetsCount,re.numClippingPlanes=K.numClippingPlanes,re.numIntersection=K.numClipIntersection,re.vertexAlphas=K.vertexAlphas,re.vertexTangents=K.vertexTangents,re.toneMapping=K.toneMapping}function no(D,K,re,te,ne){K.isScene!==!0&&(K=xt),Z.resetTextureUnits();const Le=K.fog,Ve=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?K.environment:null,Fe=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:us,je=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ke=ue.get(te.envMap||Ve,je),dt=te.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,gt=!!re.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Qe=!!re.morphAttributes.position,Ot=!!re.morphAttributes.normal,Yt=!!re.morphAttributes.color;let Bt=Si;te.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Bt=A.toneMapping);const Lt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Et=Lt!==void 0?Lt.length:0,Ze=w.get(te),Pn=C.state.lights;if(He===!0&&(tt===!0||D!==z)){const an=D===z&&te.id===V;we.setState(te,D,an)}let wt=!1;te.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Pn.state.version||Ze.outputColorSpace!==Fe||ne.isBatchedMesh&&Ze.batching===!1||!ne.isBatchedMesh&&Ze.batching===!0||ne.isBatchedMesh&&Ze.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Ze.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Ze.instancing===!1||!ne.isInstancedMesh&&Ze.instancing===!0||ne.isSkinnedMesh&&Ze.skinning===!1||!ne.isSkinnedMesh&&Ze.skinning===!0||ne.isInstancedMesh&&Ze.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ze.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ze.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ze.instancingMorph===!1&&ne.morphTexture!==null||Ze.envMap!==Ke||te.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==we.numPlanes||Ze.numIntersection!==we.numIntersection)||Ze.vertexAlphas!==dt||Ze.vertexTangents!==gt||Ze.morphTargets!==Qe||Ze.morphNormals!==Ot||Ze.morphColors!==Yt||Ze.toneMapping!==Bt||Ze.morphTargetsCount!==Et)&&(wt=!0):(wt=!0,Ze.__version=te.version);let Vn=Ze.currentProgram;wt===!0&&(Vn=hi(te,K,ne));let Zn=!1,pi=!1,Wi=!1;const Vt=Vn.getUniforms(),un=Ze.uniforms;if(De.useProgram(Vn.program)&&(Zn=!0,pi=!0,Wi=!0),te.id!==V&&(V=te.id,pi=!0),Zn||z!==D){De.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Vt.setValue(X,"projectionMatrix",D.projectionMatrix),Vt.setValue(X,"viewMatrix",D.matrixWorldInverse);const gi=Vt.map.cameraPosition;gi!==void 0&&gi.setValue(X,Ye.setFromMatrixPosition(D.matrixWorld)),mt.logarithmicDepthBuffer&&Vt.setValue(X,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Vt.setValue(X,"isOrthographic",D.isOrthographicCamera===!0),z!==D&&(z=D,pi=!0,Wi=!0)}if(Ze.needsLights&&(Pn.state.directionalShadowMap.length>0&&Vt.setValue(X,"directionalShadowMap",Pn.state.directionalShadowMap,Z),Pn.state.spotShadowMap.length>0&&Vt.setValue(X,"spotShadowMap",Pn.state.spotShadowMap,Z),Pn.state.pointShadowMap.length>0&&Vt.setValue(X,"pointShadowMap",Pn.state.pointShadowMap,Z)),ne.isSkinnedMesh){Vt.setOptional(X,ne,"bindMatrix"),Vt.setOptional(X,ne,"bindMatrixInverse");const an=ne.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Vt.setValue(X,"boneTexture",an.boneTexture,Z))}ne.isBatchedMesh&&(Vt.setOptional(X,ne,"batchingTexture"),Vt.setValue(X,"batchingTexture",ne._matricesTexture,Z),Vt.setOptional(X,ne,"batchingIdTexture"),Vt.setValue(X,"batchingIdTexture",ne._indirectTexture,Z),Vt.setOptional(X,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Vt.setValue(X,"batchingColorTexture",ne._colorsTexture,Z));const mi=re.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&Ie.update(ne,re,Vn),(pi||Ze.receiveShadow!==ne.receiveShadow)&&(Ze.receiveShadow=ne.receiveShadow,Vt.setValue(X,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&K.environment!==null&&(un.envMapIntensity.value=K.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Iv()),pi&&(Vt.setValue(X,"toneMappingExposure",A.toneMappingExposure),Ze.needsLights&&Pr(un,Wi),Le&&te.fog===!0&&Ee.refreshFogUniforms(un,Le),Ee.refreshMaterialUniforms(un,te,ze,Te,C.state.transmissionRenderTarget[D.id]),Da.upload(X,fi(Ze),un,Z)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Da.upload(X,fi(Ze),un,Z),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Vt.setValue(X,"center",ne.center),Vt.setValue(X,"modelViewMatrix",ne.modelViewMatrix),Vt.setValue(X,"normalMatrix",ne.normalMatrix),Vt.setValue(X,"modelMatrix",ne.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const an=te.uniformsGroups;for(let gi=0,Xi=an.length;gi<Xi;gi++){const js=an[gi];Be.update(js,Vn),Be.bind(js,Vn)}}return Vn}function Pr(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function Ys(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(D,K,re){const te=w.get(D);te.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),w.get(D.texture).__webglTexture=K,w.get(D.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:re,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){const re=w.get(D);re.__webglFramebuffer=K,re.__useDefaultFramebuffer=K===void 0};const Dr=X.createFramebuffer();this.setRenderTarget=function(D,K=0,re=0){G=D,R=K,N=re;let te=null,ne=!1,Le=!1;if(D){const Fe=w.get(D);if(Fe.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(X.FRAMEBUFFER,Fe.__webglFramebuffer),k.copy(D.viewport),q.copy(D.scissor),ie=D.scissorTest,De.viewport(k),De.scissor(q),De.setScissorTest(ie),V=-1;return}else if(Fe.__webglFramebuffer===void 0)Z.setupRenderTarget(D);else if(Fe.__hasExternalTextures)Z.rebindTextures(D,w.get(D.texture).__webglTexture,w.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const dt=D.depthTexture;if(Fe.__boundDepthTexture!==dt){if(dt!==null&&w.has(dt)&&(D.width!==dt.image.width||D.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(D)}}const je=D.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Le=!0);const Ke=w.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ke[K])?te=Ke[K][re]:te=Ke[K],ne=!0):D.samples>0&&Z.useMultisampledRTT(D)===!1?te=w.get(D).__webglMultisampledFramebuffer:Array.isArray(Ke)?te=Ke[re]:te=Ke,k.copy(D.viewport),q.copy(D.scissor),ie=D.scissorTest}else k.copy(se).multiplyScalar(ze).floor(),q.copy(me).multiplyScalar(ze).floor(),ie=Me;if(re!==0&&(te=Dr),De.bindFramebuffer(X.FRAMEBUFFER,te)&&De.drawBuffers(D,te),De.viewport(k),De.scissor(q),De.setScissorTest(ie),ne){const Fe=w.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+K,Fe.__webglTexture,re)}else if(Le){const Fe=K;for(let je=0;je<D.textures.length;je++){const Ke=w.get(D.textures[je]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+je,Ke.__webglTexture,re,Fe)}}else if(D!==null&&re!==0){const Fe=w.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Fe.__webglTexture,re)}V=-1},this.readRenderTargetPixels=function(D,K,re,te,ne,Le,Ve,Fe=0){if(!(D&&D.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=w.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je){De.bindFramebuffer(X.FRAMEBUFFER,je);try{const Ke=D.textures[Fe],dt=Ke.format,gt=Ke.type;if(D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Fe),!mt.textureFormatReadable(dt)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(gt)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-te&&re>=0&&re<=D.height-ne&&X.readPixels(K,re,te,ne,Re.convert(dt),Re.convert(gt),Le)}finally{const Ke=G!==null?w.get(G).__webglFramebuffer:null;De.bindFramebuffer(X.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(D,K,re,te,ne,Le,Ve,Fe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=w.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je)if(K>=0&&K<=D.width-te&&re>=0&&re<=D.height-ne){De.bindFramebuffer(X.FRAMEBUFFER,je);const Ke=D.textures[Fe],dt=Ke.format,gt=Ke.type;if(D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Fe),!mt.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Qe),X.bufferData(X.PIXEL_PACK_BUFFER,Le.byteLength,X.STREAM_READ),X.readPixels(K,re,te,ne,Re.convert(dt),Re.convert(gt),0);const Ot=G!==null?w.get(G).__webglFramebuffer:null;De.bindFramebuffer(X.FRAMEBUFFER,Ot);const Yt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Lf(X,Yt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Qe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Le),X.deleteBuffer(Qe),X.deleteSync(Yt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,re=0){const te=Math.pow(2,-re),ne=Math.floor(D.image.width*te),Le=Math.floor(D.image.height*te),Ve=K!==null?K.x:0,Fe=K!==null?K.y:0;Z.setTexture2D(D,0),X.copyTexSubImage2D(X.TEXTURE_2D,re,0,0,Ve,Fe,ne,Le),De.unbindTexture()};const io=X.createFramebuffer(),ro=X.createFramebuffer();this.copyTextureToTexture=function(D,K,re=null,te=null,ne=0,Le=0){let Ve,Fe,je,Ke,dt,gt,Qe,Ot,Yt;const Bt=D.isCompressedTexture?D.mipmaps[Le]:D.image;if(re!==null)Ve=re.max.x-re.min.x,Fe=re.max.y-re.min.y,je=re.isBox3?re.max.z-re.min.z:1,Ke=re.min.x,dt=re.min.y,gt=re.isBox3?re.min.z:0;else{const un=Math.pow(2,-ne);Ve=Math.floor(Bt.width*un),Fe=Math.floor(Bt.height*un),D.isDataArrayTexture?je=Bt.depth:D.isData3DTexture?je=Math.floor(Bt.depth*un):je=1,Ke=0,dt=0,gt=0}te!==null?(Qe=te.x,Ot=te.y,Yt=te.z):(Qe=0,Ot=0,Yt=0);const Lt=Re.convert(K.format),Et=Re.convert(K.type);let Ze;K.isData3DTexture?(Z.setTexture3D(K,0),Ze=X.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Z.setTexture2DArray(K,0),Ze=X.TEXTURE_2D_ARRAY):(Z.setTexture2D(K,0),Ze=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,K.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,K.unpackAlignment);const Pn=X.getParameter(X.UNPACK_ROW_LENGTH),wt=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Vn=X.getParameter(X.UNPACK_SKIP_PIXELS),Zn=X.getParameter(X.UNPACK_SKIP_ROWS),pi=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Bt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Bt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ke),X.pixelStorei(X.UNPACK_SKIP_ROWS,dt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,gt);const Wi=D.isDataArrayTexture||D.isData3DTexture,Vt=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){const un=w.get(D),mi=w.get(K),an=w.get(un.__renderTarget),gi=w.get(mi.__renderTarget);De.bindFramebuffer(X.READ_FRAMEBUFFER,an.__webglFramebuffer),De.bindFramebuffer(X.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let Xi=0;Xi<je;Xi++)Wi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,w.get(D).__webglTexture,ne,gt+Xi),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,w.get(K).__webglTexture,Le,Yt+Xi)),X.blitFramebuffer(Ke,dt,Ve,Fe,Qe,Ot,Ve,Fe,X.DEPTH_BUFFER_BIT,X.NEAREST);De.bindFramebuffer(X.READ_FRAMEBUFFER,null),De.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ne!==0||D.isRenderTargetTexture||w.has(D)){const un=w.get(D),mi=w.get(K);De.bindFramebuffer(X.READ_FRAMEBUFFER,io),De.bindFramebuffer(X.DRAW_FRAMEBUFFER,ro);for(let an=0;an<je;an++)Wi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,un.__webglTexture,ne,gt+an):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,un.__webglTexture,ne),Vt?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,mi.__webglTexture,Le,Yt+an):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,mi.__webglTexture,Le),ne!==0?X.blitFramebuffer(Ke,dt,Ve,Fe,Qe,Ot,Ve,Fe,X.COLOR_BUFFER_BIT,X.NEAREST):Vt?X.copyTexSubImage3D(Ze,Le,Qe,Ot,Yt+an,Ke,dt,Ve,Fe):X.copyTexSubImage2D(Ze,Le,Qe,Ot,Ke,dt,Ve,Fe);De.bindFramebuffer(X.READ_FRAMEBUFFER,null),De.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Vt?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(Ze,Le,Qe,Ot,Yt,Ve,Fe,je,Lt,Et,Bt.data):K.isCompressedArrayTexture?X.compressedTexSubImage3D(Ze,Le,Qe,Ot,Yt,Ve,Fe,je,Lt,Bt.data):X.texSubImage3D(Ze,Le,Qe,Ot,Yt,Ve,Fe,je,Lt,Et,Bt):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Le,Qe,Ot,Ve,Fe,Lt,Et,Bt.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Le,Qe,Ot,Bt.width,Bt.height,Lt,Bt.data):X.texSubImage2D(X.TEXTURE_2D,Le,Qe,Ot,Ve,Fe,Lt,Et,Bt);X.pixelStorei(X.UNPACK_ROW_LENGTH,Pn),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,wt),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Vn),X.pixelStorei(X.UNPACK_SKIP_ROWS,Zn),X.pixelStorei(X.UNPACK_SKIP_IMAGES,pi),Le===0&&K.generateMipmaps&&X.generateMipmap(Ze),De.unbindTexture()},this.initRenderTarget=function(D){w.get(D).__webglFramebuffer===void 0&&Z.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Z.setTextureCube(D,0):D.isData3DTexture?Z.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Z.setTexture2DArray(D,0):Z.setTexture2D(D,0),De.unbindTexture()},this.resetState=function(){R=0,N=0,G=null,De.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}const Ku={type:"change"},gc={type:"start"},$d={type:"end"},ya=new $a,Ju=new Ni,Uv=Math.cos(70*br.DEG2RAD),hn=new O,On=2*Math.PI,Wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ho=1e-6;class Nv extends zp{constructor(e,t=null){super(e,t),this.state=Wt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:ir.ROTATE,TWO:ir.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Ei,this._lastTargetPosition=new O,this._quat=new Ei().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Au,this._sphericalDelta=new Au,this._scale=1,this._panOffset=new O,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new O,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bv.bind(this),this._onPointerDown=Ov.bind(this),this._onPointerUp=kv.bind(this),this._onContextMenu=$v.bind(this),this._onMouseWheel=Gv.bind(this),this._onKeyDown=Hv.bind(this),this._onTouchStart=Wv.bind(this),this._onTouchMove=Xv.bind(this),this._onMouseDown=zv.bind(this),this._onMouseMove=Vv.bind(this),this._interceptControlDown=qv.bind(this),this._interceptControlUp=Yv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ku),this.update(),this.state=Wt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;hn.copy(t).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=On:n>Math.PI&&(n-=On),r<-Math.PI?r+=On:r>Math.PI&&(r-=On),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),t.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=hn.length();a=this._clampDistance(o*this._scale);const u=o-a;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),s=!!u}else if(this.object.isOrthographicCamera){const o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=u!==this.object.zoom;const l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ya.origin.copy(this.object.position),ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ya.direction))<Uv?this.object.lookAt(this.target):(Ju.setFromNormalAndCoplanarPoint(this.object.up,this.target),ya.intersectPlane(Ju,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ho||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ho||this._lastTargetPosition.distanceToSquared(this.target)>Ho?(this.dispatchEvent(Ku),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){hn.setFromMatrixColumn(t,0),hn.multiplyScalar(-e),this._panOffset.add(hn)}_panUp(e,t){this.screenSpacePanning===!0?hn.setFromMatrixColumn(t,1):(hn.setFromMatrixColumn(t,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(e),this._panOffset.add(hn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;hn.copy(r).sub(this.target);let s=hn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ct,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ov(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Bv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function kv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($d),this.state=Wt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function zv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Wt.DOLLY;break;case ns.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Wt.ROTATE}break;case ns.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Wt.PAN}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(gc)}function Vv(i){switch(this.state){case Wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Gv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Wt.NONE||(i.preventDefault(),this.dispatchEvent(gc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($d))}function Hv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Wv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ir.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Wt.TOUCH_ROTATE;break;case ir.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Wt.TOUCH_PAN;break;default:this.state=Wt.NONE}break;case 2:switch(this.touches.TWO){case ir.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Wt.TOUCH_DOLLY_PAN;break;case ir.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Wt.TOUCH_DOLLY_ROTATE;break;default:this.state=Wt.NONE}break;default:this.state=Wt.NONE}this.state!==Wt.NONE&&this.dispatchEvent(gc)}function Xv(i){switch(this._trackPointer(i),this.state){case Wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Wt.NONE}}function $v(i){this.enabled!==!1&&i.preventDefault()}function qv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class jv extends Pd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new ps;e.deleteAttribute("uv");const t=new Oi({side:In}),n=new Oi,r=new Np(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Xt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new mp(e,n,6),o=new pn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const u=new Xt(e,qr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const l=new Xt(e,qr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new Xt(e,qr(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const p=new Xt(e,qr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const c=new Xt(e,qr(20));c.position.set(3.235,11.486,-12.541),c.scale.set(2.5,2,.1),this.add(c);const g=new Xt(e,qr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function qr(i){return new Ap({color:0,emissive:16777215,emissiveIntensity:i})}function Za(i){return 11.63+.8128*i}function Ka(i){return(i-11.63)/.8128}function Zv(i){return Math.PI*i}const Qu=["A","A½","B","B½","C","C½","D","D½","E","E½","F","F½","G","G½","H","H½","I","I½","J","J½","K","K½","L","L½","M","M½","N","N½","O","O½","P","P½","Q","Q½","R","R½","S","S½","T","T½","U","U½","V","V½","W","W½","X","X½","Y","Y½","Z","Z½","Z+1","Z+1½","Z+2","Z+2½","Z+3","Z+3½","Z+4","Z+4½","Z+5","Z+5½","Z+6"];function Kv(i){const e=Math.PI*i,t=Math.round((e-37.5)/.625);return t<0?"< A":t>=Qu.length?"> Z+6":Qu[t]}function Jv(i){return Kv(Za(i))}function Vl(i){const e=Math.round(i*4)/4,t=Math.floor(e),n=e-t;return n===0?`${t}`:n===.25?`${t}¼`:n===.5?`${t}½`:n===.75?`${t}¾`:e.toFixed(2)}const Us=[{id:"none",name:"No Compensation (Exact)",shortName:"Exact",shrinkagePct:0,densityGcm3:10.36,color:14212320,metalness:.9,roughness:.2,notes:"Exports exact target diameter (use if testing fit or compensating in slicer)."},{id:"silver925",name:"Sterling Silver (925)",shortName:"Silver 925",shrinkagePct:1.8,densityGcm3:10.36,color:15132908,metalness:.95,roughness:.16,notes:"Classic jewelry sand-casting alloy. ~1.5–2.0% solidification shrinkage."},{id:"silver999",name:"Fine Silver (.999)",shortName:"Silver 999",shrinkagePct:1.9,densityGcm3:10.49,color:15922424,metalness:.97,roughness:.13,notes:"Pure silver (99.9% Ag, 10.49 g/cm³). Freezes rapidly at 961.8°C (~1.5–2.0% shrinkage); use good vents & flux. Very soft — easy to size on a mandrel."},{id:"gold14k",name:"14k Yellow Gold",shortName:"14k Gold",shrinkagePct:1.6,densityGcm3:13.07,color:15057260,metalness:.95,roughness:.17,notes:"Flows cleanly in Delft clay. ~1.5–1.8% shrinkage."},{id:"gold18k",name:"18k Yellow Gold",shortName:"18k Gold",shrinkagePct:1.5,densityGcm3:15.58,color:15778896,metalness:.96,roughness:.15,notes:"High density helps fill fine details cleanly."},{id:"bronze",name:"Silicon / Jewelers Bronze",shortName:"Bronze",shrinkagePct:2,densityGcm3:8.8,color:13208146,metalness:.92,roughness:.22,notes:"Great affordable practice alloy with crisp detail in Delft clay."},{id:"brass",name:"Yellow Brass",shortName:"Brass",shrinkagePct:2,densityGcm3:8.5,color:14268508,metalness:.92,roughness:.22,notes:"Affordable warm-gold look; use good ventilation when melting zinc alloys."},{id:"pewter",name:"Pewter (Lead-Free)",shortName:"Pewter",shrinkagePct:.5,densityGcm3:7.28,color:11383996,metalness:.85,roughness:.28,notes:"Low melting point (~230°C) — ideal for first test pours in a new kit."},{id:"aluminum",name:"Aluminum",shortName:"Aluminum",shrinkagePct:1.5,densityGcm3:2.7,color:13686492,metalness:.88,roughness:.24,notes:"Lightweight practice metal; low hydrostatic pressure needs generous sprues."}],Qv=Us.filter(i=>i.id!=="none"),ed=[{id:"comfort",name:"Comfort Fit (Court)",description:"Rounded inside & outside — releases effortlessly from casting sand."},{id:"halfround",name:"Half-Round (D-Shape)",description:"Domed outer band with adjustable inner Comfort Fit — classic wedding band."},{id:"flat",name:"Flat / Pipe Cut",description:"Clean architectural flat band with edge bevels & sand draft."},{id:"beveled",name:"Beveled Edge",description:"Flat center ridge with crisp 45° chamfered shoulders."},{id:"knife",name:"Knife Edge",description:"Peaked central ridge — natural draft angle for sand release."},{id:"tapered",name:"Tapered Band",description:"Refined band wider on top that tapers gracefully down to the palm shank."},{id:"cathedral",name:"Cathedral",description:"Graceful rising arch shoulders sweeping up to an elevated top crown."},{id:"signet",name:"Signet Ring",description:"Tapered shank flaring to a flat bezel face — 7 classic & geometric shapes."}],td=[{id:"oval",name:"Oval",description:"Classic elliptical signet table."},{id:"cushion",name:"Cushion",description:"Softly rounded pillow-square face."},{id:"octagon",name:"Octagon",description:"Crisp 8-sided chamfered geometric table."},{id:"square",name:"Square",description:"Architectural square bezel with eased corners."},{id:"rectangle",name:"Rectangle",description:"Sleek elongated rectangular signet face."},{id:"flattop",name:"Flat Top Plane",description:"Clean edge-to-edge flat plane cut across the top."},{id:"round",name:"Round",description:"Classic circular bezel table."}];function An(i,e,t){return Math.max(e,Math.min(t,i))}function qs(i=0){return 1/(1-An((Number(i)||0)/100,0,.25))}function _c(i=5.5,e=0){const t=An((Number(e)||0)/100,0,.6);return Math.max(1.8,(Number(i)||5.5)*(1-t))}function vc(i=5.5,e=0){const t=_c(i,e);let n=Math.floor(t*.7949*4)/4;for(;n>1.5&&Math.round(n/t*100)>=80;)n-=.25;return An(n,1.5,3.5)}function ss(i){if(!i)return 0;const e=i.getAttribute("position");if(!e)return 0;const t=i.getIndex(),n=Math.floor(t?t.count/3:e.count/3);let r=0;const s=new O,a=new O,o=new O,u=new O;for(let l=0;l<n;l++){const d=t?t.getX(l*3):l*3,p=t?t.getX(l*3+1):l*3+1,c=t?t.getX(l*3+2):l*3+2;s.fromBufferAttribute(e,d),a.fromBufferAttribute(e,p),o.fromBufferAttribute(e,c),u.crossVectors(a,o),r+=s.dot(u)}return Math.abs(r/6)/1e3}function tr(i,e,t){const n=An((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Wo(i,e,t){if(t<=1e-6)return Math.min(i,e);const n=An(.5+.5*(e-i)/t,0,1);return e*(1-n)+i*n-t*n*(1-n)}function qd({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:r,comfortFitMm:s=.35,draftAngleDeg:a=2.5}){const o=n/2,u=Math.max(0,(t-.55)*.45),l=Math.tan(a*Math.PI/180),d=Math.min(o*l,u),p=An(r,.05,Math.min(o*.48,t*.48)),c=An(s,0,Math.min(t*.42,1.15));return function(_){const m=An(Math.abs(_),0,1),h=m*o,f=m*d,M=.05*tr(.86,1,m),b=c*Math.pow(m,1.9);let y=e+b+M+f*.48,C=e+t-f;if(i==="comfort"){const T=Math.sqrt(Math.max(0,1-m*m*.94)),I=e+t*.38,S=t*.62;C=I+S*T-f*.45}else if(i==="halfround"){const T=Math.sqrt(Math.max(0,1-m*m*.96));C=e+t*.26+t*.74*T-f*.35}else if(i==="tapered"){const T=Math.sqrt(Math.max(0,1-m*m*.88));C=e+t*.44+t*.56*T-f*.4}else if(i==="beveled"){const T=1-An(Math.max(p*1.8,t*.42)/o,.12,.45),I=Math.min(t*.36,(1-T)*o*.9);if(m>T){const S=(m-T)/Math.max(1e-5,1-T);C=e+t-I*S-f*.7}else C=e+t-f*.7}else if(i==="knife"){const I=(Math.sqrt(m*m+.015)-Math.sqrt(.015))/(Math.sqrt(1.015)-Math.sqrt(.015)),S=t*.34,A=t*.66;C=e+S+A*(1-I)-f*.25}else if(i==="cathedral"){const T=Math.sqrt(Math.max(0,1-m*m*.92)),I=1-Math.pow(m,1.45),S=.55*T+.45*I;C=e+t*.32+t*.68*S-f*.35}else{const T=An(p/o,.02,.42),I=tr(1-T,1,m),S=p*.65*(1-Math.sqrt(Math.max(0,1-I*I)));C=e+t-S-f}if(C<y+.35){const T=.5*(y+C);y=T-.175,C=T+.175}return{rIn:y,rOut:C,zAbs:h}}}function ex({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:r,comfortFitMm:s=.35,draftAngleDeg:a,halfOnly:o,profileSamples:u}){const l=n/2,d=An(r,.05,Math.min(l*.48,t*.48)),p=qd({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:r,comfortFitMm:s,draftAngleDeg:a}),c=[],g=Math.max(8,Math.floor(u/2));if(o){for(let M=0;M<=g;M++){const b=M/g,{rOut:y,zAbs:C}=p(b);c.push([y,C])}const _=p(1),m=4;for(let M=1;M<m;M++){const b=M/m,y=_.rOut*(1-b)+_.rIn*b,C=Math.sin(b*Math.PI)*Math.min(d*.35,.25);c.push([y,l+C])}for(let M=g;M>=0;M--){const b=M/g,{rIn:y,zAbs:C}=p(b);c.push([y,C])}const h=p(0),f=3;for(let M=1;M<f;M++){const b=M/f,y=h.rIn*(1-b)+h.rOut*b;c.push([y,0])}}else{for(let h=-g;h<=g;h++){const f=h/g,{rOut:M,zAbs:b}=p(f);c.push([M,Math.sign(f)*b])}const _=p(1),m=4;for(let h=1;h<m;h++){const f=h/m,M=_.rOut*(1-f)+_.rIn*f,b=Math.sin(f*Math.PI)*Math.min(d*.35,.25);c.push([M,l+b])}for(let h=g;h>=-g;h--){const f=h/g,{rIn:M,zAbs:b}=p(f);c.push([M,Math.sign(f)*b])}for(let h=1;h<m;h++){const f=h/m,M=_.rIn*(1-f)+_.rOut*f,b=Math.sin(f*Math.PI)*Math.min(d*.35,.25);c.push([M,-(l+b)])}}return c}function tx(i,e,t,n){const r=Math.abs(e),s=Math.abs(t);if(i==="round"){const u=Math.max(1e-4,n*.94);return Math.hypot(r/u,s/u)}if(i==="cushion"){const u=Math.max(1e-4,n*.96),l=Math.max(1e-4,n*.94);return Math.pow(Math.pow(r/u,3.6)+Math.pow(s/l,3.6),1/3.6)}if(i==="square"){const u=Math.max(1e-4,n*.94),l=Math.max(1e-4,n*.94);return Math.pow(Math.pow(r/u,10)+Math.pow(s/l,10),.1)}if(i==="rectangle"){const u=Math.max(1e-4,n*1.28),l=Math.max(1e-4,n*.78);return Math.pow(Math.pow(r/u,10)+Math.pow(s/l,10),.1)}if(i==="octagon"){const u=Math.max(1e-4,n*1.02),l=Math.max(1e-4,n*.95),d=r/u,p=s/l,c=(d+p)/Math.SQRT2,g=14;return Math.pow(Math.pow(d,g)+Math.pow(p,g)+Math.pow(c,g),1/g)}const a=Math.max(1e-4,n*1.15),o=Math.max(1e-4,n*.94);return Math.hypot(r/a,s/o)}function nx(i,e){const{profile:t="comfort",innerDiameterMm:n=18.14,bandWidthMm:r=5,wallThicknessMm:s=2.2,edgeRoundingMm:a=.5,comfortFitMm:o=.35,bottomTaperPct:u=0,draftAngleDeg:l=2.5,signetFaceWidthMm:d=12,signetTopThicknessMm:p=4.2,signetShape:c="oval",radialSegments:g=128,profileSamples:_=24}=i,m=n/2,h=t==="signet",f=t==="cathedral",M=t==="tapered",b=h?c==="flattop"?"flat":"comfort":t,y=[],C=h?Math.max(g,192):f?Math.max(g,160):g,T=h?Math.max(_,32):_,I=An(u/100,0,.6),S=Math.max(1.8,r*(1-I)),A=Math.max(.8,p-s),$=m+s+A,R=c==="flattop"?Math.min(A*.42+.75,p*.38):Math.min(A*.32+.55,p*.34),N=$-R,G=Math.max(2.2,s*1.15),V=m+s+G-.55;for(let fe=0;fe<C;fe++){const Ce=fe/C*Math.PI*2,Te=Math.cos(Ce),ze=Math.sin(Ce),pt=.5*(1+ze);let ht=S+(r-S)*Math.pow(pt,1.15),se=s;if(M)se=s*(.94+.22*Math.pow(pt,1.4));else if(f){const Je=Math.pow(tr(.32,1,pt),1.85);se=s+G*Je;const He=tr(.55,1,pt)*.22;ht=Math.max(1.9,ht*(1-He))}else if(h){const He=Math.pow(pt,c==="square"||c==="cushion"||c==="octagon"?1.32:c==="rectangle"||c==="flattop"?1.25:c==="round"?1.75:1.5),tt=Math.pow(pt,1.9),Tt=Math.max(r,d);ht=S+(Tt-S)*He,se=s+A*tt}const me=ex({profile:b,innerRadius:m,wallThickness:se,bandWidth:ht,edgeRounding:a,comfortFitMm:o,draftAngleDeg:l,halfOnly:e,profileSamples:T}),Me=[];for(let Je=0;Je<me.length;Je++){let[He,tt]=me[Je],Tt=He*Te,Ye=He*ze;if(f&&ze>.72){if(He>m+s*.45){const xt=Wo(Ye,V,.35);xt<Ye&&(Ye=Math.max(m*ze+1,xt))}}else if(h&&ze>.12&&He>m+s*.42)if(c==="flattop"){const xt=An(a*.55,.12,.48),it=Wo(Ye,N,xt);if(it<Ye){const It=m*ze+.9;Ye=Math.max(It,it)}}else{const xt=Math.max(r*.52,d*.5),it=tx(c,Tt,tt,xt),It=tr(.3,.88,ze),X=c==="octagon"||c==="square"||c==="rectangle",Nt=X?tr(1.16,.92,it):tr(1.18,.78,it);He+=Nt*(X?1.45:1.05)*It,Tt=He*Te,Ye=He*ze;const mt=X?An(a*.5,.12,.45):An(a*.8,.18,.75),De=Wo(Ye,N,mt);if(De<Ye){const U=m*ze+.9;Ye=Math.max(U,De)}}Me.push([Tt,Ye,tt])}y.push(Me)}const z=y[0].length,k=new Float32Array(C*z*3),q=[];for(let fe=0;fe<C;fe++)for(let Ce=0;Ce<z;Ce++){const Te=(fe*z+Ce)*3,ze=y[fe][Ce];k[Te]=ze[0],k[Te+1]=ze[1],k[Te+2]=ze[2]}for(let fe=0;fe<C;fe++){const Ce=(fe+1)%C;for(let Te=0;Te<z;Te++){const ze=(Te+1)%z,pt=fe*z+Te,ht=Ce*z+Te,se=Ce*z+ze,me=fe*z+ze;q.push(pt,ht,se),q.push(pt,se,me)}}const ie=new Kt;ie.setAttribute("position",new ln(k,3)),ie.setIndex(q),ie.computeBoundingBox();const ae=ie.boundingBox.min.z;return Math.abs(ae)>1e-6&&ie.translate(0,0,-ae),ie.computeVertexNormals(),ie}function nd({baseCenter:i,uAxis:e,dirIn:t,wAxis:n,totalLength:r,evalCrossSection:s,evalTopArch:a=null,halfOnly:o=!1,lengthSteps:u=28,radialSteps:l=36}){const d=[],p=[],c=o?Math.max(16,Math.floor(l/2)):l,g=new O,_=[];for(let M=0;M<=u;M++){const b=M/u,{rx:y,rz:C,uOffset:T=0}=s(b),I=d.length/3;_.push(I);const S=b*b*b,A=b*r,$=o?c+1:c;for(let R=0;R<$;R++){const N=o?R/c*Math.PI:R/c*Math.PI*2,G=T+y*Math.cos(N),V=C*Math.sin(N),z=a?S*a(G):0,k=A+z;g.copy(i).addScaledVector(e,G).addScaledVector(n,V).addScaledVector(t,k),d.push(g.x,g.y,g.z)}}for(let M=0;M<u;M++){const b=_[M],y=_[M+1];if(o){for(let A=0;A<c;A++){const $=b+A,R=y+A,N=y+A+1,G=b+A+1;p.push($,R,N),p.push($,N,G)}const C=b,T=b+c,I=y,S=y+c;p.push(C,T,S),p.push(C,S,I)}else for(let C=0;C<c;C++){const T=(C+1)%c,I=b+C,S=y+C,A=y+T,$=b+T;p.push(I,S,A),p.push(I,A,$)}}const m=_[0];if(o)for(let M=1;M<c;M++)p.push(m,m+M,m+M+1);else{const M=s(0),b=d.length/3;g.copy(i).addScaledVector(e,M.uOffset||0),d.push(g.x,g.y,g.z);for(let y=0;y<c;y++){const C=(y+1)%c;p.push(b,m+y,m+C)}}const h=_[u];if(o)for(let M=1;M<c;M++)p.push(h,h+M+1,h+M);else{const M=s(1),b=a?a(M.uOffset||0):0,y=d.length/3;g.copy(i).addScaledVector(e,M.uOffset||0).addScaledVector(t,r+b),d.push(g.x,g.y,g.z);for(let C=0;C<c;C++){const T=(C+1)%c;p.push(y,h+T,h+C)}}const f=new Kt;return f.setAttribute("position",new en(d,3)),f.setIndex(p),f.computeVertexNormals(),f}function Yd({style:i="cylinder",contactPoint:e,outDir:t,uAxis:n,wAxis:r,sprueDiameterMm:s=3.5,sprueLengthMm:a=14,embedMm:o=1,ringOuterRadiusMm:u=11.5,maxBandHalfWidthMm:l=4,halfOnly:d=!1}){const p=t.clone().normalize().negate(),c=n.clone().normalize(),g=new O().crossVectors(c,p).normalize();c.crossVectors(p,g).normalize(),g.dot(r)<0&&(c.negate(),g.negate());const _=s*.5,m=a+o,h=e.clone().addScaledVector(p,-a),f=Math.max(6,u),M=b=>{const y=Math.min(Math.abs(b),f*.72);return f-Math.sqrt(Math.max(.01,f*f-y*y))};if(i==="fan"){const b=Math.min(_*1.65,f*.55),y=Math.min(Math.max(.75,_*.6),l*.72);return nd({baseCenter:h,uAxis:c,dirIn:p,wAxis:g,totalLength:m,evalCrossSection:C=>{const T=tr(.42,.96,C),I=_+(b-_)*T,S=_+(y-_)*T;return{rx:I,rz:S,uOffset:0}},evalTopArch:C=>M(C)*.92,halfOnly:d,lengthSteps:28,radialSteps:44})}return nd({baseCenter:h,uAxis:c,dirIn:p,wAxis:g,totalLength:m,evalCrossSection:()=>({rx:_,rz:_,uOffset:0}),evalTopArch:b=>M(b)*.92,halfOnly:d,lengthSteps:12,radialSteps:36})}function ix(i,e){const{profile:t="comfort",signetShape:n="oval",innerDiameterMm:r=18.14,wallThicknessMm:s=2.2,bandWidthMm:a=5.5,bottomTaperPct:o=0,edgeRoundingMm:u=.5,comfortFitMm:l=.35,draftAngleDeg:d=2.5,sprueStyle:p="cylinder",sprueDiameterMm:c=vc(a,o),sprueLengthMm:g=14,patternMode:_="full"}=i;e.computeBoundingBox();const m=_!=="full",h=m?0:.5*(e.boundingBox.min.z+e.boundingBox.max.z),f=t==="tapered"?s*.94:s,M=r/2,b=M+f,y=_c(a,o),C=y*.5,T=Math.min(1.1,f*.56),S=qd({profile:t==="signet"?n==="flattop"?"flat":"comfort":t,innerRadius:M,wallThickness:f,bandWidth:y,edgeRounding:u,comfortFitMm:l,draftAngleDeg:d}),A=S(0).rOut,$=c*.5,R=p==="fan"?Math.min(Math.max(.75,$*.6),C*.72):$,N=An(R/Math.max(.5,C),0,.96),G=S(N),V=Math.max(0,A-G.rOut),z=Math.max(.35,G.rOut-G.rIn),k=Math.max(T,V+Math.min(T,z*.55)),q=Math.max(T,A-(G.rIn+Math.max(.28,z*.3))),ie=Math.min(k,q);return Yd({style:p,contactPoint:new O(0,-b,h),outDir:new O(0,-1,0),uAxis:new O(1,0,0),wAxis:new O(0,0,1),sprueDiameterMm:c,sprueLengthMm:g,embedMm:ie,ringOuterRadiusMm:b,maxBandHalfWidthMm:C,halfOnly:m})}function Tr(i){let e=0,t=0;const n=i.map(d=>{var m;const p=d.getAttribute("position"),c=d.getIndex(),g=p.count,_=c?c.count:g;return e+=g,t+=_,{pos:p,idx:c,vCount:g,iCount:_,partRanges:(m=d.userData)==null?void 0:m.partRanges}}),r=new Float32Array(e*3),s=new Uint32Array(t),a=[];let o=0,u=0;for(const d of n){const p=u/3,c=d.iCount/3;if(Array.isArray(d.partRanges)&&d.partRanges.length>0)if(d.partRanges.reduce((_,m)=>_+m.triCount,0)===c)for(const _ of d.partRanges)a.push({startTri:p+_.startTri,triCount:_.triCount});else a.push({startTri:p,triCount:c});else a.push({startTri:p,triCount:c});if(r.set(d.pos.array,o*3),d.idx){const g=d.idx.array;for(let _=0;_<g.length;_++)s[u+_]=g[_]+o}else for(let g=0;g<d.vCount;g++)s[u+g]=g+o;o+=d.vCount,u+=d.iCount}const l=new Kt;return l.setAttribute("position",new ln(r,3)),l.setIndex(new ln(s,1)),l.userData.partRanges=a,l.computeVertexNormals(),l}function jd(i,e,t,n,r,s,a=32){const o=r+s,u=new dc(t,n,o,a,1,!1),l=e.clone().normalize(),d=new Ei().setFromUnitVectors(new O(0,-1,0),l);u.applyQuaternion(d);const p=i.clone().addScaledVector(l,(r-s)*.5);return u.translate(p.x,p.y,p.z),u}function Zd(i,e=1,t={}){const{attachSide:n="-y",sprueStyle:r="cylinder",sprueDiameterMm:s=2,sprueLengthMm:a=14,embedMm:o=1.2,includeVents:u=!1}=t;i.computeBoundingBox();const l=i.boundingBox.clone();l.min.multiplyScalar(e),l.max.multiplyScalar(e);const d=l.getCenter(new O),p=l.getSize(new O),c=Math.max(p.x,p.y,p.z,10),g={"-y":new O(0,-1,0),"+y":new O(0,1,0),"-x":new O(-1,0,0),"+x":new O(1,0,0),"-z":new O(0,0,-1)},_=(g[n]||g["-y"]).clone();let m,h,f,M,b;n==="-y"||n==="+y"?(b=p.y,p.x>=p.z?(m=new O(1,0,0),h=new O(0,0,1),f=p.x,M=p.z):(m=new O(0,0,1),h=new O(1,0,0),f=p.z,M=p.x)):n==="-x"||n==="+x"?(b=p.x,p.y>=p.z?(m=new O(0,1,0),h=new O(0,0,1),f=p.y,M=p.z):(m=new O(0,0,1),h=new O(0,1,0),f=p.z,M=p.y)):(b=p.z,p.x>=p.y?(m=new O(1,0,0),h=new O(0,1,0),f=p.x,M=p.y):(m=new O(0,1,0),h=new O(1,0,0),f=p.y,M=p.x));const y=new wi({side:Zt}),C=new Xt(i,y);C.scale.setScalar(e),C.updateMatrixWorld(!0);const T=new qa,I=N=>{const G=N.clone().normalize(),V=d.clone().addScaledVector(G,c+10);T.set(V,G.clone().negate());const z=T.intersectObject(C,!1);return z.length>0?z[0].point.clone():new O(d.x+G.x*p.x*.5,d.y+G.y*p.y*.5,d.z+G.z*p.z*.5)},S=[],A=I(_),$=Math.max(7,.5*Math.min(f,b));if(S.push(Yd({style:r,contactPoint:A,outDir:_,uAxis:m,wAxis:h,sprueDiameterMm:s,sprueLengthMm:a,embedMm:o,ringOuterRadiusMm:$,maxBandHalfWidthMm:Math.max(1.2,M*.5),halfOnly:!1})),u){const N=_.clone().negate(),G=42*Math.PI/180;for(const V of[-1,1]){const z=N.clone().applyAxisAngle(h,V*G).normalize(),k=I(z);S.push(jd(k,z,.65,.9,12,.9,20))}}if(y.dispose(),S.length===1)return S[0];const R=Tr(S);return S.forEach(N=>N.dispose()),R}function xc(i="-y"){const e={"-y":new O(0,-1,0),"+y":new O(0,1,0),"-x":new O(-1,0,0),"+x":new O(1,0,0),"-z":new O(0,0,-1)},t=e[i]||e["-y"],n=new O(0,0,-1);return new Ei().setFromUnitVectors(t,n)}function rx(i){const{patternMode:e="full",includeSprue:t=!1,includeVents:n=!1,printOrientation:r="flat",shrinkagePct:s=0}=i,a=qs(s),o=1/(a*a*a),u=a===1?i:{...i,innerDiameterMm:(i.innerDiameterMm??18.14)*a,bandWidthMm:(i.bandWidthMm??5)*a,wallThicknessMm:(i.wallThicknessMm??2.2)*a,comfortFitMm:(i.comfortFitMm??.35)*a,edgeRoundingMm:(i.edgeRoundingMm??.5)*a,signetFaceWidthMm:(i.signetFaceWidthMm??12)*a,signetTopThicknessMm:(i.signetTopThicknessMm??4.2)*a},l=e!=="full",d=nx(u,l),p=[d],c=ss(d);let g=0;if(t){const C=ix(u,d);g+=ss(C),p.push(C)}if(t&&n){d.computeBoundingBox();const C=l?0:.5*(d.boundingBox.min.z+d.boundingBox.max.z),T=new wi({side:Zt}),I=new Xt(d,T);I.updateMatrixWorld(!0);const S=new qa;for(const A of[52,128]){const $=A*Math.PI/180,R=new O(Math.cos($),Math.sin($),0),N=new O(R.x*60,R.y*60,Math.max(.5,C));S.set(N,R.clone().negate());const G=S.intersectObject(I,!1),V=G.length?new O(G[0].point.x,G[0].point.y,l?.65:C):new O(R.x*(u.innerDiameterMm/2+u.wallThicknessMm),R.y*(u.innerDiameterMm/2+u.wallThicknessMm),l?.65:C),z=jd(V,R,.65,.9,11,.9,18);g+=ss(z),p.push(z)}T.dispose()}let _=p.length===1?d:Tr(p);p.length>1&&p.forEach(C=>C.dispose()),!l&&r==="upright"&&_.rotateX(Math.PI/2),_.computeBoundingBox();const m=.5*(_.boundingBox.min.x+_.boundingBox.max.x),h=.5*(_.boundingBox.min.y+_.boundingBox.max.y),f=_.boundingBox.min.z;_.translate(-m,-h,-f),_.computeBoundingBox();const M=l?2:1,b=c*M*o,y=g*M*o;if(e==="split_pair"){const T=(_.boundingBox.max.x-_.boundingBox.min.x)*.5+3,I=_.clone();I.translate(-T,0,0);const S=_.clone();S.translate(T,0,0);const A=Tr([I,S]);return _.dispose(),I.dispose(),S.dispose(),A.userData.pieceVolumeCm3=b,A.userData.sprueVolumeCm3=y,A}return _.userData.pieceVolumeCm3=b,_.userData.sprueVolumeCm3=y,_}function Er(i,e,t){return Math.max(e,Math.min(t,i))}function id(i,e,t){const n=Er((t-i)/(e-i),0,1);return n*n*(3-2*n)}const rd=[{id:"coin",name:"Coin / Medallion",description:"Classic circular medallion — timeless for sand textures or stamping."},{id:"oval",name:"Oval Medallion",description:"Elegant vertical oval silhouette with smooth uniform draft."},{id:"teardrop",name:"Teardrop / Pear",description:"Organic tapered teardrop with a sand-friendly rounded tip."},{id:"dogtag",name:"Dog Tag / Bar",description:"Clean rounded rectangle / vertical bar pendant."},{id:"shield",name:"Shield / Crest",description:"Bold heraldic crest silhouette — great for statement castings."},{id:"hexagon",name:"Hexagon",description:"6-sided geometric medallion with softened corners."},{id:"octagon",name:"Octagon",description:"8-sided chamfered geometric medallion."},{id:"diamond",name:"Diamond / Kite",description:"Sharp faceted kite/diamond silhouette with eased points."},{id:"heart",name:"Heart",description:"Softly sculpted heart with castable top cleft and full draft."}],sd=[{id:"flat_bevel",name:"Flat-Back Beveled",description:"Flat back on Z = 0, drafted sides & beveled top — 1-sided mold, prints support-free."},{id:"flat_dome",name:"Flat-Back Domed",description:"Flat back on Z = 0 with smooth cabochon dome — releases effortlessly from sand."},{id:"coin_rim",name:"Raised Coin Rim",description:"Flat back with drafted outer border rim and gently recessed center field (0% undercuts)."},{id:"double_sided",name:"Double-Sided Pillow",description:"Symmetrical across mid-plane for 2-part cope & drag molds with full draft both ways."}],ad=[{id:"solid_tab",name:"Solid Tab (Drill Later)",description:"Tapered top bail tab with no fragile sand hole — drill cleanly after casting."},{id:"drilled_tab",name:"Tab w/ Drafted Hole",description:"Integrated bail eyelet with a generous drafted through-hole."},{id:"none",name:"No Bail (Plain)",description:"Clean silhouette — drill into top edge or solder a jump ring after casting."}];function od(i,e,t=0,n=.04){const r=2*Math.PI/e,s=((i-t)%r+r)%r-r*.5,a=Math.cos(r*.5)/Math.max(.1,Math.cos(s));return 1/Math.pow(Math.pow(1/a,1/(1-n*8))+n*.15,1-n*8)}function sx(i,e,t,n=96){const r=e*.5,s=t*.5,a=[];if(i==="coin"){const o=Math.min(r,s);for(let u=0;u<n;u++){const l=u/n*Math.PI*2;a.push([o*Math.cos(l),o*Math.sin(l)])}return a}if(i==="oval"){for(let o=0;o<n;o++){const u=o/n*Math.PI*2;a.push([r*Math.cos(u),s*Math.sin(u)])}return a}if(i==="dogtag"){const o=Math.min(r,s)*.34,u=Math.max(.5,r-o),l=Math.max(.5,s-o),d=Math.max(6,Math.floor(n/8)),p=Math.max(4,Math.floor(n/8)),c=[{cx:u,cy:l,a0:0,a1:Math.PI*.5},{cx:-u,cy:l,a0:Math.PI*.5,a1:Math.PI},{cx:-u,cy:-l,a0:Math.PI,a1:Math.PI*1.5},{cx:u,cy:-l,a0:Math.PI*1.5,a1:Math.PI*2}];for(let g=0;g<4;g++){const _=c[g],m=c[(g+1)%4];for(let y=0;y<d;y++){const C=_.a0+y/d*(_.a1-_.a0);a.push([_.cx+o*Math.cos(C),_.cy+o*Math.sin(C)])}const h=_.cx+o*Math.cos(_.a1),f=_.cy+o*Math.sin(_.a1),M=m.cx+o*Math.cos(m.a0),b=m.cy+o*Math.sin(m.a0);for(let y=0;y<p;y++){const C=y/p;a.push([h+(M-h)*C,f+(b-f)*C])}}return a}if(i==="teardrop"){for(let u=0;u<n;u++){const l=u/n*Math.PI*2,d=Math.sin(l),p=Math.cos(l),c=.5*(1+d),g=Math.pow(1-.72*Math.pow(c,1.35),.75),_=r*p*(.28+.88*g),m=s*d;a.push([_,m])}let o=0;for(const u of a)o=Math.max(o,Math.abs(u[0]));if(o>1e-4){const u=r/o;for(const l of a)l[0]*=u}return a}if(i==="shield"){for(let u=0;u<n;u++){const l=u/n*Math.PI*2,d=Math.cos(l),p=Math.sin(l);let c,g;if(p>=.42)Math.min(1,Math.abs(d)/Math.max(.01,p*1.12))<.92?(c=r*(d/Math.max(.42,p))*.92,c=Er(c,-r,r),g=s*(.94+.06*Math.cos(c/r*Math.PI*.5))):(c=Math.sign(d)*r,g=s*.94);else{const _=Er((.42-p)/1.42,0,1),m=Math.pow(1-Math.pow(_,1.85),.72);c=Math.sign(d)*r*Math.max(0,m)*Math.min(1,Math.abs(d)*1.35+.15*(1-_)),g=s*(.94-1.94*Math.pow(_,.95))}a.push([c,g])}const o=[];for(let u=0;u<n;u++){const l=a[(u-1+n)%n],d=a[u],p=a[(u+1)%n];o.push([.22*l[0]+.56*d[0]+.22*p[0],.22*l[1]+.56*d[1]+.22*p[1]])}return Ps(o,r,s)}if(i==="hexagon"){for(let o=0;o<n;o++){const u=o/n*Math.PI*2,l=od(u,6,Math.PI/6,.04);a.push([r*l*Math.cos(u),s*l*Math.sin(u)])}return Ps(a,r,s)}if(i==="octagon"){for(let o=0;o<n;o++){const u=o/n*Math.PI*2,l=od(u,8,Math.PI/8,.035);a.push([r*l*Math.cos(u),s*l*Math.sin(u)])}return Ps(a,r,s)}if(i==="diamond"){const o=[[0,s],[-r,s*.14],[0,-s],[r,s*.14]],u=Math.max(8,Math.floor(n/4)),l=[];for(let p=0;p<4;p++){const c=o[p],g=o[(p+1)%4];for(let _=0;_<u;_++){const m=_/u;l.push([c[0]+(g[0]-c[0])*m,c[1]+(g[1]-c[1])*m])}}let d=l;for(let p=0;p<3;p++){const c=[],g=d.length;for(let _=0;_<g;_++){const m=d[(_-1+g)%g],h=d[_],f=d[(_+1)%g];c.push([.25*m[0]+.5*h[0]+.25*f[0],.25*m[1]+.5*h[1]+.25*f[1]])}d=c}return Ps(d,r,s)}if(i==="heart"){for(let o=0;o<n;o++){const u=(1-o/n)*Math.PI*2,l=16*Math.pow(Math.sin(u),3),d=13*Math.cos(u)-4.6*Math.cos(2*u)-1.6*Math.cos(3*u)-.45*Math.cos(4*u);a.push([l,d])}return Ps(a,r,s)}for(let o=0;o<n;o++){const u=o/n*Math.PI*2;a.push([r*Math.cos(u),s*Math.sin(u)])}return a}function Ps(i,e,t){let n=1/0,r=-1/0,s=1/0,a=-1/0;for(const g of i)g[0]<n&&(n=g[0]),g[0]>r&&(r=g[0]),g[1]<s&&(s=g[1]),g[1]>a&&(a=g[1]);const o=.5*(n+r),u=.5*(s+a),l=2*e/Math.max(1e-4,r-n),d=2*t/Math.max(1e-4,a-s),p=i.map(([g,_])=>[(g-o)*l,(_-u)*d]);let c=0;for(let g=0;g<p.length;g++){const _=p[g],m=p[(g+1)%p.length];c+=_[0]*m[1]-m[0]*_[1]}return c<0&&p.reverse(),p}function ax(i,e,t,n){const r=i.length,s=e.length,a=[],o=[];for(let c=0;c<s;c++){const{scale:g,z:_}=e[c];for(let m=0;m<r;m++)a.push(i[m][0]*g,i[m][1]*g,_)}for(let c=0;c<s-1;c++){const g=c*r,_=(c+1)*r;for(let m=0;m<r;m++){const h=(m+1)%r,f=g+m,M=g+h,b=_+h,y=_+m;o.push(f,M,b),o.push(f,b,y)}}const u=a.length/3;a.push(0,0,t);for(let c=0;c<r;c++){const g=(c+1)%r;o.push(u,g,c)}const l=a.length/3;a.push(0,0,n);const d=(s-1)*r;for(let c=0;c<r;c++){const g=(c+1)%r;o.push(l,d+c,d+g)}const p=new Kt;return p.setAttribute("position",new en(a,3)),p.setIndex(o),p.computeVertexNormals(),p}function Gl(i){const{shape:e="coin",profile:t="flat_bevel",widthMm:n=22,heightMm:r=28,thicknessMm:s=3.2,edgeBevelMm:a=.65,draftAngleDeg:o=4}=i,u=sx(e,n,r,96),l=.25*(n+r),d=Math.tan(Er(o,1,14)*Math.PI/180),p=Er(a,.12,Math.min(s*.45,l*.35)),c=[];let g=0,_=s;if(t==="flat_dome"){const h=Math.min(.18,s*d/Math.max(2,l));for(let f=0;f<=16;f++){const b=f/16*Math.PI*.5,y=Math.cos(b),C=Math.max(.03,y*(1-h*Math.sin(b)*.45)),T=s*Math.sin(b);f<16&&c.push({scale:C,z:T})}g=0,_=s}else if(t==="double_sided"){const m=s*.5,h=Math.min(.22,m*d/Math.max(2,l)),f=Math.min(.22,p/Math.max(2,l)),M=Math.max(.15,m-p*.7),b=6;for(let y=b;y>=1;y--){const C=y/b,T=id(.5,1,C),I=1-h*C-f*(1-Math.sqrt(Math.max(0,1-T*T))),S=m-(M*Math.min(1,C*1.25)+(m-M)*T);c.push({scale:Math.max(.15,I),z:Math.max(0,S)})}c.push({scale:1,z:m});for(let y=1;y<=b;y++){const C=y/b,T=id(.5,1,C),I=1-h*C-f*(1-Math.sqrt(Math.max(0,1-T*T))),S=m+(M*Math.min(1,C*1.25)+(m-M)*T);c.push({scale:Math.max(.15,I),z:Math.min(s,S)})}g=0,_=s}else if(t==="coin_rim"){const m=Math.min(.22,s*d/Math.max(2,l)),h=Math.max(.75,1-m-.04),f=Er(1.8/Math.max(4,l),.1,.22),M=Math.max(.45,h-f),b=Math.min(s*.36,1.15),y=Math.max(1.1,s-b),C=Math.max(.06,b*.75/Math.max(3,l)),T=Math.max(.25,M-C);c.push({scale:1,z:0}),c.push({scale:1-m*.55,z:s*.55}),c.push({scale:1-m*.9,z:s-p*.45}),c.push({scale:h,z:s}),c.push({scale:M,z:s}),c.push({scale:.5*(M+T),z:.5*(s+y)}),c.push({scale:T,z:y}),g=0,_=y}else{const m=Math.max(.3,s-p),h=Math.min(.24,m*d/Math.max(2,l)),f=Math.min(.24,p/Math.max(2,l));c.push({scale:1,z:0}),c.push({scale:1-h*.5,z:m*.5}),c.push({scale:1-h,z:m});const M=5;for(let b=1;b<=M;b++){const C=b/M*Math.PI*.5,T=1-h-f*(1-Math.cos(C)),I=m+p*Math.sin(C);c.push({scale:Math.max(.15,T),z:I})}g=0,_=s}return ax(u,c,g,_)}function ox(i,e){i.computeBoundingBox();const t=i.boundingBox.max.y,n=new wi({side:Zt}),r=new Xt(i,n);r.updateMatrixWorld(!0);const a=new qa(new O(0,t+10,e),new O(0,-1,0)).intersectObject(r,!1);return n.dispose(),a.length>0?a[0].point.y:t}function lx(i,e){const{bailStyle:t="solid_tab",bailHoleDiamMm:n=3.6,bailRotate90:r=!1,thicknessMm:s=3.2,draftAngleDeg:a=4,profile:o="flat_bevel"}=i;if(t==="none")return null;e.computeBoundingBox();const u=e.boundingBox.max.y,l=Math.min(s,Math.max(2,s*.85)),d=o==="double_sided",p=d||r,c=p?.5*(s-l):0,g=s*.5,_=d?s*.5:Math.min(.35,l*.25),m=ox(e,_),h=Math.max(0,u-m),f=V=>(r&&(V.translate(0,0,-g),V.rotateY(Math.PI/2),V.translate(0,0,g),V.computeVertexNormals()),V);if(t==="solid_tab"){const V=Math.max(5.5,n+3.2),z=Math.max(6.2,n+3.8),q=m-2.2,ie=Math.max(m+z*.72,u+z*.52),ae=ie-q,fe=Gl({shape:"oval",profile:p?"double_sided":"flat_bevel",widthMm:V,heightMm:ae,thicknessMm:l,edgeBevelMm:Math.min(.45,l*.2),draftAngleDeg:Math.max(3.5,a)});return fe.translate(0,.5*(q+ie),c),f(fe)}const M=Math.max(1.3,n*.5),b=Math.max(1.6,n*.48),y=M+b,C=Math.tan(Er(Math.max(4,a),2,14)*Math.PI/180),T=48,I=[];if(p){const V=l*.5,z=Math.min(V*C,b*.3),k=Math.min(.35,b*.22);I.push([y-z-k*.5,-V]),I.push([y,0]),I.push([y-z-k*.5,V]),I.push([M+z+k*.4,V]),I.push([M,0]),I.push([M+z+k*.4,-V])}else{const V=Math.min(l*C,b*.34),z=Math.min(.35,b*.22);I.push([y,0]),I.push([y-V,l-z]),I.push([y-V-z*.6,l]),I.push([M+V+z*.5,l]),I.push([M+V,l-z]),I.push([M,0])}const S=I.length,A=new Float32Array(T*S*3),$=[];for(let V=0;V<T;V++){const z=V/T*Math.PI*2,k=Math.cos(z),q=Math.sin(z);for(let ie=0;ie<S;ie++){const ae=(V*S+ie)*3,[fe,Ce]=I[ie];A[ae]=fe*k,A[ae+1]=fe*q,A[ae+2]=Ce+(p?l*.5:0)}}for(let V=0;V<T;V++){const z=(V+1)%T;for(let k=0;k<S;k++){const q=(k+1)%S,ie=V*S+k,ae=z*S+k,fe=z*S+q,Ce=V*S+q;$.push(ie,ae,fe),$.push(ie,fe,Ce)}}const R=new Kt;R.setAttribute("position",new ln(A,3)),R.setIndex($);const N=h>.6?Math.max(m+M+b*.45,u+M*.25):m+M+b*.25;if(R.translate(0,N,c),R.computeVertexNormals(),N-y>m-1){const V=m-2.2,z=N-M-b*.2,k=Math.max(2.5,z-V),q=Math.max(3.6,b*2.15),ie=Gl({shape:"dogtag",profile:p?"double_sided":"flat_bevel",widthMm:q,heightMm:k,thicknessMm:l,edgeBevelMm:Math.min(.4,l*.18),draftAngleDeg:Math.max(3.5,a)});ie.translate(0,.5*(V+z),c);const ae=Tr([R,ie]);return R.dispose(),ie.dispose(),f(ae)}return f(R)}function cx(i){const{shrinkagePct:e=0,includeSprue:t=!1,includeVents:n=!1,sprueStyle:r="cylinder",sprueDiameterMm:s=2,sprueLengthMm:a=14,printOrientation:o="flat"}=i,u=qs(e),l=1/(u*u*u),d={...i,widthMm:i.widthMm*u,heightMm:i.heightMm*u,thicknessMm:i.thicknessMm*u,edgeBevelMm:(i.edgeBevelMm??.65)*u,bailHoleDiamMm:(i.bailHoleDiamMm??3.6)*u},p=Gl(d),c=lx(d,p),g=[p];c&&g.push(c);let _=g.length===1?p:Tr(g);g.length>1&&g.forEach(y=>y.dispose());const m=ss(_);let h=0;if(t){const y=Zd(_,1,{attachSide:"-y",sprueStyle:r,sprueDiameterMm:s,sprueLengthMm:a,embedMm:1.2,includeVents:n});h=ss(y);const C=Tr([_,y]);_.dispose(),y.dispose(),_=C}t&&o==="upright"&&_.applyQuaternion(xc("-y")),_.computeBoundingBox();const f=.5*(_.boundingBox.min.x+_.boundingBox.max.x),M=.5*(_.boundingBox.min.y+_.boundingBox.max.y),b=_.boundingBox.min.z;return _.translate(-f,-M,-b),_.computeBoundingBox(),_.computeBoundingSphere(),_.userData.pieceVolumeCm3=m*l,_.userData.sprueVolumeCm3=h*l,_}function Jr(i,e,t){return Math.max(e,Math.min(t,i))}function Xo(i,e,t){const n=Jr((t-i)/(e-i),0,1);return n*n*(3-2*n)}function ld(i="z"){return i==="y"?{boreName:"y",boreIdx:1,uIdx:0,vIdx:2,boreVec:new O(0,1,0),uVec:new O(1,0,0),vVec:new O(0,0,1)}:i==="x"?{boreName:"x",boreIdx:0,uIdx:1,vIdx:2,boreVec:new O(1,0,0),uVec:new O(0,1,0),vVec:new O(0,0,1)}:{boreName:"z",boreIdx:2,uIdx:0,vIdx:1,boreVec:new O(0,0,1),uVec:new O(1,0,0),vVec:new O(0,1,0)}}function ux(i,e,t,n,r,s){const a=Math.max(1,Math.ceil(Math.hypot(r-t,s-n)*2));for(let o=0;o<=a;o++){const u=o/a,l=Math.round(t+(r-t)*u),d=Math.round(n+(s-n)*u);for(let p=-1;p<=1;p++){const c=d+p;if(!(c<0||c>=e))for(let g=-1;g<=1;g++){const _=l+g;_>=0&&_<e&&(i[c*e+_]=1)}}}}function Ja(i,e="auto"){i.computeBoundingBox();const t=i.boundingBox,n=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z];let r;e==="x"||e==="y"||e==="z"?r=[e]:r=["x","y","z"].sort((f,M)=>{const b={x:0,y:1,z:2};return n[b[f]]-n[b[M]]});const s=i.getAttribute("position"),a=i.getIndex(),o=Math.floor(a?a.count/3:s.count/3),u=(h,f)=>f===0?s.getX(h):f===1?s.getY(h):s.getZ(h);function l(h){const f=ld(h),M=[t.min.x,t.min.y,t.min.z][f.boreIdx],b=[t.max.x,t.max.y,t.max.z][f.boreIdx],y=[t.min.x,t.min.y,t.min.z][f.uIdx],C=[t.max.x,t.max.y,t.max.z][f.uIdx],T=[t.min.x,t.min.y,t.min.z][f.vIdx],I=[t.max.x,t.max.y,t.max.z][f.vIdx],S=b-M,A=C-y,$=I-T,R=.5*(M+b);if(S<.5||A<5||$<5)return null;const N=96,G=2,V=N-G*2-1,z=Math.max(A,$),k=z/V,q=y-.5*(z-A)-G*k,ie=T-.5*(z-$)-G*k,ae=Ne=>(Ne-q)/k,fe=Ne=>(Ne-ie)/k,Ce=new Uint8Array(N*N),Te=[R-S*.12,R-S*.06,R,R+S*.06,R+S*.12],ze=Te[0],pt=Te[Te.length-1],ht=[0,0,0],se=[0,0,0],me=[0,0,0];for(let Ne=0;Ne<o;Ne++){const lt=a?a.getX(Ne*3):Ne*3,Rt=a?a.getX(Ne*3+1):Ne*3+1,tn=a?a.getX(Ne*3+2):Ne*3+2;me[0]=u(lt,f.boreIdx),me[1]=u(Rt,f.boreIdx),me[2]=u(tn,f.boreIdx);const cn=Math.min(me[0],me[1],me[2]),_n=Math.max(me[0],me[1],me[2]);if(!(_n<ze||cn>pt)){ht[0]=u(lt,f.uIdx),ht[1]=u(Rt,f.uIdx),ht[2]=u(tn,f.uIdx),se[0]=u(lt,f.vIdx),se[1]=u(Rt,f.vIdx),se[2]=u(tn,f.vIdx);for(const Jt of Te){if(cn>Jt||_n<Jt)continue;const Qt=[],Un=[];for(let zn=0;zn<3;zn++){const Rn=zn,En=(zn+1)%3,Ai=me[Rn]-Jt,hi=me[En]-Jt;if(Ai<=0&&hi>=0||Ai>=0&&hi<=0){const fi=hi-Ai;if(Math.abs(fi)>1e-8){const Ci=-Ai/fi;Ci>=0&&Ci<=1&&(Qt.push(ht[Rn]+(ht[En]-ht[Rn])*Ci),Un.push(se[Rn]+(se[En]-se[Rn])*Ci))}}}Qt.length>=2&&ux(Ce,N,ae(Qt[0]),fe(Un[0]),ae(Qt[1]),fe(Un[1]))}}}const Me=new Uint8Array(N*N),Je=new Int32Array(N*N);let He=0,tt=0;const Tt=(Ne,lt)=>{const Rt=lt*N+Ne;!Me[Rt]&&!Ce[Rt]&&(Me[Rt]=1,Je[tt++]=Rt)};for(let Ne=0;Ne<N;Ne++)Tt(Ne,0),Tt(Ne,N-1),Tt(0,Ne),Tt(N-1,Ne);for(;He<tt;){const Ne=Je[He++],lt=Ne%N,Rt=(Ne-lt)/N;lt>0&&Tt(lt-1,Rt),lt<N-1&&Tt(lt+1,Rt),Rt>0&&Tt(lt,Rt-1),Rt<N-1&&Tt(lt,Rt+1)}const Ye=new Int32Array(N*N);let ut=[],xt=0;for(let Ne=1;Ne<N-1;Ne++)for(let lt=1;lt<N-1;lt++){const Rt=Ne*N+lt;if(Me[Rt]||Ce[Rt]||Ye[Rt])continue;xt++;const tn=[];let cn=0,_n=0;for(Ye[Rt]=xt,Je[_n++]=Rt;cn<_n;){const Jt=Je[cn++];tn.push(Jt);const Qt=Jt%N,Un=(Jt-Qt)/N;for(const[zn,Rn]of[[Qt-1,Un],[Qt+1,Un],[Qt,Un-1],[Qt,Un+1]]){if(zn<=0||zn>=N-1||Rn<=0||Rn>=N-1)continue;const En=Rn*N+zn;!Me[En]&&!Ce[En]&&!Ye[En]&&(Ye[En]=xt,Je[_n++]=En)}}tn.length>ut.length&&(ut=tn)}if(ut.length<25)return null;const it=[];for(let Ne=0;Ne<N;Ne++)for(let lt=0;lt<N;lt++)Ce[Ne*N+lt]&&it.push([lt,Ne]);let It=-1,X=0,Nt=0;for(const Ne of ut){const lt=Ne%N,Rt=(Ne-lt)/N;let tn=1/0;for(let cn=0;cn<it.length;cn++){const _n=lt-it[cn][0],Jt=Rt-it[cn][1],Qt=_n*_n+Jt*Jt;Qt<tn&&(tn=Qt)}tn>It&&(It=tn,X=lt,Nt=Rt)}const Mt=Math.sqrt(It)*k;if(Mt<3.5)return null;let mt=q+X*k,De=ie+Nt*k;const U=new O,w=[0,0,0];w[f.uIdx]=mt,w[f.vIdx]=De,w[f.boreIdx]=M-5,U.set(w[0],w[1],w[2]);const Z=new wi({side:Zt}),ue=new Xt(i,Z);ue.updateMatrixWorld(!0);const ce=new qa(U,f.boreVec.clone()).intersectObject(ue,!1);if(Z.dispose(),ce.length>0)return null;const ye=36,Se=new Float64Array(ye).fill(1/0),Ee=new Float64Array(ye),nt=new Float64Array(ye),pe=Math.max(.4,S*.28);for(let Ne=0;Ne<s.count;Ne++){const lt=u(Ne,f.boreIdx);if(Math.abs(lt-R)>pe)continue;const Rt=u(Ne,f.uIdx),tn=u(Ne,f.vIdx),cn=Math.hypot(Rt-mt,tn-De);if(cn<Mt*.55||cn>Mt*1.45)continue;const _n=Math.atan2(tn-De,Rt-mt),Jt=Math.floor((_n+Math.PI)/(2*Math.PI)*ye)%ye;cn<Se[Jt]&&(Se[Jt]=cn,Ee[Jt]=Rt,nt[Jt]=tn)}const we=[];let We=0,$e=0,Ie=0;for(let Ne=0;Ne<ye;Ne++)if(Number.isFinite(Se[Ne])){we.push(Se[Ne]);const lt=(Ne+ye/2)%ye;Number.isFinite(Se[lt])&&(We+=.5*(Ee[Ne]+Ee[lt]),$e+=.5*(nt[Ne]+nt[lt]),Ie++)}Ie>=8&&(mt=We/Ie,De=$e/Ie);const st=[];for(let Ne=0;Ne<ye;Ne++)Number.isFinite(Se[Ne])&&st.push(Math.hypot(Ee[Ne]-mt,nt[Ne]-De));st.sort((Ne,lt)=>Ne-lt);const Y=st.length>=8?st[Math.floor(st.length*.5)]:Mt,Re=ut.length*k*k,Ae=Math.PI*Y*Y,Be=Math.min(Re,Ae)/Math.max(Re,Ae,1e-4),_e=new O,oe=[0,0,0];oe[f.uIdx]=mt,oe[f.vIdx]=De,oe[f.boreIdx]=R,_e.set(oe[0],oe[1],oe[2]);const ke=Y*2,rt=ke>=10&&ke<=28?1.25:.7,Ft=S<=Math.min(A,$)*1.05?1.2:.75,At=Be*rt*Ft*Math.min(1,we.length/24);return{detected:!0,boreAxis:h,basis:f,center:_e,centerU:mt,centerV:De,midW:R,spanW:S,innerRadiusMm:Y,innerDiameterMm:ke,circularity:Be,score:At}}let d=null;for(const h of r){const f=l(h);f&&(!d||f.score>d.score)&&(d=f)}if(d)return d;const p=r[0],c=ld(p),g=t.getCenter(new O),_=n[c.boreIdx],m=Math.max(5,Math.min(n[c.uIdx],n[c.vIdx])*.36);return{detected:!1,boreAxis:p,basis:c,center:g,centerU:[g.x,g.y,g.z][c.uIdx],centerV:[g.x,g.y,g.z][c.vIdx],midW:[g.x,g.y,g.z][c.boreIdx],spanW:_,innerRadiusMm:m,innerDiameterMm:m*2,circularity:0,score:0}}function dx(i,e,t={}){const{targetInnerDiamMm:n=e.innerDiameterMm,widthScalePct:r=100,wallDeltaMm:s=0,bottomTaperPct:a=0,comfortFitMm:o=0,draftDeg:u=0,flipTopBottom:l=!1}=t,d=i.clone(),p=d.getAttribute("position"),{basis:c,centerU:g,centerV:_,midW:m,spanW:h,innerRadiusMm:f}=e,M=Math.max(4,n*.5),b=M-f,y=Jr(r/100,.4,2.5),C=Jr(a/100,0,.55),T=Math.tan(Jr(u,0,12)*Math.PI/180),I=Math.max(.5,h*.5),S=l?-1:1;if(Math.abs(b)<1e-4&&Math.abs(y-1)<1e-4&&Math.abs(s)<1e-4&&C<1e-4&&o<1e-4&&T<1e-5)return d.userData.boreCenter=e.center.clone(),d.userData.boreRadius=e.innerRadiusMm,d;const $=[0,0,0];for(let z=0;z<p.count;z++){$[0]=p.getX(z),$[1]=p.getY(z),$[2]=p.getZ(z);const k=$[c.uIdx]-g,q=$[c.vIdx]-_,ie=$[c.boreIdx]-m,ae=Math.hypot(k,q),fe=ae>1e-6?1/ae:0,Ce=k*fe,Te=q*fe;let ze=ae+b;if(Math.abs(s)>1e-4){const se=Xo(f+.15,f+1.35,ae);ze+=s*se}let pt=ie*y;if(C>1e-4){const se=.5*(1+Te*S),me=1-C+C*Math.pow(se,1.25);pt*=me}const ht=Jr(Math.abs(ie)/I,0,1);if(o>1e-4){const se=Xo(f+1.15,f+.12,ae);ze+=o*Math.pow(ht,2)*se}if(T>1e-5){const se=Math.abs(pt),me=Math.min(se*T,.85),Me=Xo(f+.35,f+1.4,ae),Je=1-Me;ze+=me*(.55*Je-.9*Me)}ze=Math.max(.5,ze),$[c.uIdx]=g+ze*Ce,$[c.vIdx]=_+ze*Te,$[c.boreIdx]=m+pt,p.setXYZ(z,$[0],$[1],$[2])}p.needsUpdate=!0,d.computeBoundingBox();const R=d.boundingBox,N=.5*(R.min.x+R.max.x),G=.5*(R.min.y+R.max.y),V=R.min.z;return d.translate(-N,-G,-V),d.computeBoundingBox(),d.computeBoundingSphere(),d.computeVertexNormals(),d.userData.boreCenter=new O(e.center.x-N,e.center.y-G,e.center.z-V),d.userData.boreRadius=M,d}function Qa(i,e){i.computeBoundingBox();const t=i.boundingBox,n=i.getAttribute("position"),r=p=>{const c=Math.abs(p.x),g=Math.abs(p.y),_=Math.abs(p.z);return _>=c&&_>=g?p.z>=0?"+Z":"-Z":g>=c&&g>=_?p.y>=0?"+Y":"-Y":p.x>=0?"+X":"-X"};if(e&&e.detected){const{basis:p,centerU:c,centerV:g}=e,_=36,m=new Float64Array(_).fill(0),h=[0,0,0];for(let y=0;y<n.count;y++){h[0]=n.getX(y),h[1]=n.getY(y),h[2]=n.getZ(y);const C=h[p.uIdx]-c,T=h[p.vIdx]-g,I=Math.hypot(C,T),S=Math.atan2(T,C),A=Math.floor((S+Math.PI)/(2*Math.PI)*_)%_;I>m[A]&&(m[A]=I)}const f=[];let M=0,b=0;for(let y=0;y<_;y++)m[y]>0&&(f.push(m[y]),m[y]>b&&(b=m[y],M=y));if(f.length>=12){f.sort((T,I)=>T-I);const y=f[Math.floor(f.length*.4)],C=b-y;if(C>=6.8){const T=(M+.5)/_*2*Math.PI-Math.PI,I=Math.cos(T),S=Math.sin(T),A=y+Math.max(2,C*.25),$=y+C*.72;let R=1/0,N=-1/0,G=0;for(let z=0;z<n.count;z++){h[0]=n.getX(z),h[1]=n.getY(z),h[2]=n.getZ(z);const k=h[p.uIdx]-c,q=h[p.vIdx]-g,ie=k*I+q*S;if(ie>=A&&ie<=$){const ae=-k*S+q*I;ae<R&&(R=ae),ae>N&&(N=ae),G++}}const V=G>=6?N-R:1/0;if(G>=6&&V<y*1.55){const z=new O().addScaledVector(p.uVec,I).addScaledVector(p.vVec,S).normalize();return{detected:!0,lengthMm:C,side:r(z),reason:`Stalk extending ~${C.toFixed(1)} mm on ${r(z)}`}}}}return{detected:!1,lengthMm:0,side:null,reason:null}}const s=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z],a=[0,1,2].sort((p,c)=>s[c]-s[p]),o=a[0],u=a[1],l=s[o],d=s[u];if(l>=26&&d>=10){const c=[t.min.x,t.min.y,t.min.z][o],g=new Float64Array(24).fill(1/0),_=new Float64Array(24).fill(-1/0),m=[0,0,0];for(let C=0;C<n.count;C++){m[0]=n.getX(C),m[1]=n.getY(C),m[2]=n.getZ(C);const T=Jr(Math.floor((m[o]-c)/l*24),0,23),I=m[u];I<g[T]&&(g[T]=I),I>_[T]&&(_[T]=I)}const h=Array.from({length:24},(C,T)=>Number.isFinite(g[T])?_[T]-g[T]:0),f=l/24,M=C=>{const T=Math.floor(12),I=[];for(let k=0;k<T;k++){const q=C?k:23-k;I.push(h[q])}const S=I[0],A=I[1];let $=-1,R=1/0;for(let k=2;k<Math.min(I.length,10);k++){const q=I[k];q>.5&&q<R&&(R=q,$=k)}let N=0,G=0;for(let k=0;k<I.length;k++){const q=I[k];if(q<d*.45&&q>.5)G++,N=k+1;else if(k<=4&&q<d*.72)N=k+1;else break}const V=N*f;if($>=2&&R<d*.44&&S>=A*.92&&S>R*1.18&&V>=8.5&&G>=2||V>=11.5&&G>=5){const k=new O;return k.setComponent(o,C?-1:1),{detected:!0,lengthMm:V,side:r(k),reason:`Stalk extending ~${V.toFixed(1)} mm on ${r(k)}`}}return null},b=M(!0);if(b)return b;const y=M(!1);if(y)return y}return{detected:!1,lengthMm:0,side:null,reason:null}}class hx extends hc{constructor(e){super(e)}load(e,t,n,r){const s=this,a=new Ip(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(s.parse(o))}catch(u){r?r(u):console.error(u),s.manager.itemError(e)}},n,r)}parse(e){function t(l){const d=new DataView(l),p=32/8*3+32/8*3*3+16/8,c=d.getUint32(80,!0);if(80+32/8+c*p===d.byteLength)return!0;const _=[115,111,108,105,100];for(let m=0;m<5;m++)if(n(_,d,m))return!1;return!0}function n(l,d,p){for(let c=0,g=l.length;c<g;c++)if(l[c]!==d.getUint8(p+c))return!1;return!0}function r(l){const d=new DataView(l),p=d.getUint32(80,!0);let c,g,_,m=!1,h,f,M,b,y;for(let R=0;R<70;R++)d.getUint32(R,!1)==1129270351&&d.getUint8(R+4)==82&&d.getUint8(R+5)==61&&(m=!0,h=new Float32Array(p*3*3),f=d.getUint8(R+6)/255,M=d.getUint8(R+7)/255,b=d.getUint8(R+8)/255,y=d.getUint8(R+9)/255);const C=84,T=50,I=new Kt,S=new Float32Array(p*3*3),A=new Float32Array(p*3*3),$=new bt;for(let R=0;R<p;R++){const N=C+R*T,G=d.getFloat32(N,!0),V=d.getFloat32(N+4,!0),z=d.getFloat32(N+8,!0);if(m){const k=d.getUint16(N+48,!0);(k&32768)===0?(c=(k&31)/31,g=(k>>5&31)/31,_=(k>>10&31)/31):(c=f,g=M,_=b)}for(let k=1;k<=3;k++){const q=N+k*12,ie=R*3*3+(k-1)*3;S[ie]=d.getFloat32(q,!0),S[ie+1]=d.getFloat32(q+4,!0),S[ie+2]=d.getFloat32(q+8,!0),A[ie]=G,A[ie+1]=V,A[ie+2]=z,m&&($.setRGB(c,g,_,$n),h[ie]=$.r,h[ie+1]=$.g,h[ie+2]=$.b)}}return I.setAttribute("position",new ln(S,3)),I.setAttribute("normal",new ln(A,3)),m&&(I.setAttribute("color",new ln(h,3)),I.hasColors=!0,I.alpha=y),I}function s(l){const d=new Kt,p=/solid([\s\S]*?)endsolid/g,c=/facet([\s\S]*?)endfacet/g,g=/solid\s(.+)/;let _=0;const m=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,h=new RegExp("vertex"+m+m+m,"g"),f=new RegExp("normal"+m+m+m,"g"),M=[],b=[],y=[],C=new O;let T,I=0,S=0,A=0;for(;(T=p.exec(l))!==null;){S=A;const $=T[0],R=(T=g.exec($))!==null?T[1]:"";for(y.push(R);(T=c.exec($))!==null;){let V=0,z=0;const k=T[0];for(;(T=f.exec(k))!==null;)C.x=parseFloat(T[1]),C.y=parseFloat(T[2]),C.z=parseFloat(T[3]),z++;for(;(T=h.exec(k))!==null;)M.push(parseFloat(T[1]),parseFloat(T[2]),parseFloat(T[3])),b.push(C.x,C.y,C.z),V++,A++;z!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+_),V!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+_),_++}const N=S,G=A-S;d.userData.groupNames=y,d.addGroup(N,G,I),I++}return d.setAttribute("position",new en(M,3)),d.setAttribute("normal",new en(b,3)),d}function a(l){return typeof l!="string"?new TextDecoder().decode(l):l}function o(l){if(typeof l=="string"){const d=new Uint8Array(l.length);for(let p=0;p<l.length;p++)d[p]=l.charCodeAt(p)&255;return d.buffer||d}else return l}const u=o(e);return t(u)?r(u):s(a(e))}}const fx=new hx;function px(i){const e=fx.parse(i);e.computeBoundingBox();const t=e.boundingBox,n=.5*(t.min.x+t.max.x),r=.5*(t.min.y+t.max.y),s=t.min.z;return e.translate(-n,-r,-s),e.computeBoundingBox(),e.computeBoundingSphere(),e.getAttribute("normal")||e.computeVertexNormals(),e}function mx(i,e=1){const t=i.getAttribute("position"),n=i.getIndex(),r=n?n.count/3:t.count/3,s=new O,a=new O,o=new O,u=new O,l=new O;let d=0,p=0;for(let M=0;M<r;M++){const b=n?n.getX(M*3):M*3,y=n?n.getX(M*3+1):M*3+1,C=n?n.getX(M*3+2):M*3+2;s.fromBufferAttribute(t,b).multiplyScalar(e),a.fromBufferAttribute(t,y).multiplyScalar(e),o.fromBufferAttribute(t,C).multiplyScalar(e),u.crossVectors(a,o),d+=s.dot(u)/6,l.subVectors(a,s),u.subVectors(o,s),p+=.5*l.cross(u).length()}i.computeBoundingBox();const c=i.boundingBox,g=(c.max.x-c.min.x)*e,_=(c.max.y-c.min.y)*e,m=(c.max.z-c.min.z)*e,h=Math.abs(d),f=h/1e3;return{triangleCount:Math.round(r),signedVolumeMm3:d,volumeMm3:h,volumeCm3:f,surfaceAreaMm2:p,sizeX:g,sizeY:_,sizeZ:m,invertedNormals:d<0}}function Hl(i,e={}){const{pullAxis:t="z",partingCoord:n=null,singleSided:r=!1,toleranceDeg:s=1.2}=e;i.computeBoundingBox();const a=i.boundingBox,o=t==="x"?0:t==="y"?1:2,u=[a.min.x,a.min.y,a.min.z][o],l=[a.max.x,a.max.y,a.max.z][o],d=n!==null?n:r?u:.5*(u+l),p=i.getAttribute("position"),c=i.getIndex(),g=Math.floor(c?c.count/3:p.count/3),_=new O,m=new O,h=new O,f=new O,M=new O,b=new O,y=-Math.sin(s*Math.PI/180),C=Math.sin(s*Math.PI/180);let T=0,I=0,S=0;for(let A=0;A<g;A++){const $=c?c.getX(A*3):A*3,R=c?c.getX(A*3+1):A*3+1,N=c?c.getX(A*3+2):A*3+2;_.fromBufferAttribute(p,$),m.fromBufferAttribute(p,R),h.fromBufferAttribute(p,N),f.subVectors(m,_),M.subVectors(h,_),b.crossVectors(f,M);const G=.5*b.length();if(G<1e-8)continue;b.normalize();const V=o===0?(_.x+m.x+h.x)/3:o===1?(_.y+m.y+h.y)/3:(_.z+m.z+h.z)/3;if(Math.abs(V-d)<.08)continue;const z=r||V>=d?1:-1,q=(o===0?b.x:o===1?b.y:b.z)*z;T+=G,q<y?I+=G:q<C&&(S+=G)}return{undercutPct:T>0?I/T*100:0,verticalPct:T>0?S/T*100:0,cleanRelease:T>0?I/T<.005:!0}}function gx(i,e={}){const{scale:t=1,headerText:n="Ring Foundry Studio - Sand Casting Pattern (mm)"}=e,r=i.getAttribute("position"),s=i.getIndex(),a=Math.floor(s?s.count/3:r.count/3);i.computeBoundingBox();const o=-i.boundingBox.min.z*t,u=84+a*50,l=new ArrayBuffer(u),d=new DataView(l),c=new TextEncoder().encode(n.slice(0,79));for(let y=0;y<80;y++)d.setUint8(y,y<c.length?c[y]:32);d.setUint32(80,a,!0);const g=new O,_=new O,m=new O,h=new O,f=new O,M=new O;let b=84;for(let y=0;y<a;y++){const C=s?s.getX(y*3):y*3,T=s?s.getX(y*3+1):y*3+1,I=s?s.getX(y*3+2):y*3+2;g.fromBufferAttribute(r,C).multiplyScalar(t),_.fromBufferAttribute(r,T).multiplyScalar(t),m.fromBufferAttribute(r,I).multiplyScalar(t),g.z+=o,_.z+=o,m.z+=o,h.subVectors(_,g),f.subVectors(m,g),M.crossVectors(h,f),M.lengthSq()>1e-18?M.normalize():M.set(0,0,1),d.setFloat32(b,M.x,!0),b+=4,d.setFloat32(b,M.y,!0),b+=4,d.setFloat32(b,M.z,!0),b+=4,d.setFloat32(b,g.x,!0),b+=4,d.setFloat32(b,g.y,!0),b+=4,d.setFloat32(b,g.z,!0),b+=4,d.setFloat32(b,_.x,!0),b+=4,d.setFloat32(b,_.y,!0),b+=4,d.setFloat32(b,_.z,!0),b+=4,d.setFloat32(b,m.x,!0),b+=4,d.setFloat32(b,m.y,!0),b+=4,d.setFloat32(b,m.z,!0),b+=4,d.setUint16(b,0,!0),b+=2}return l}function ba(i,e){const t=new Blob([i],{type:"application/octet-stream"}),n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1500)}function _x({pullAxis:i=new O(0,0,1),partingPlaneCoord:e=0,minDraftDeg:t=1.5,clippingPlanes:n=[]}={}){return new di({clipping:!0,clippingPlanes:n,side:Zt,uniforms:{uPullAxis:{value:i.clone().normalize()},uPartingCoord:{value:e},uMinSin:{value:Math.sin(t*Math.PI/180)},uLightDir1:{value:new O(.55,.75,.35).normalize()},uLightDir2:{value:new O(-.6,-.3,.7).normalize()}},vertexShader:`
      #include <clipping_planes_pars_vertex>
      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldNormal;

      void main() {
        vLocalPos = position;
        vLocalNormal = normalize(normal);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,fragmentShader:`
      #include <clipping_planes_pars_fragment>
      uniform vec3 uPullAxis;
      uniform float uPartingCoord;
      uniform float uMinSin;
      uniform vec3 uLightDir1;
      uniform vec3 uLightDir2;

      varying vec3 vLocalPos;
      varying vec3 vLocalNormal;
      varying vec3 vWorldNormal;

      void main() {
        #include <clipping_planes_fragment>

        // Compute true geometric triangle face normal (avoids smoothed-normal bleed across sharp 90° parting edges)
        vec3 geoN = cross(dFdx(vLocalPos), dFdy(vLocalPos));
        vec3 n = length(geoN) > 1e-8 ? normalize(geoN) : normalize(vLocalNormal);
        if (!gl_FrontFacing) n = -n;

        float coord = dot(vLocalPos, uPullAxis);
        // Symmetric two-part flask: above parting plane pulls along +uPullAxis, below along -uPullAxis
        float sideSign = coord >= (uPartingCoord - 0.02) ? 1.0 : -1.0;
        float draftDot = dot(n, uPullAxis * sideSign);

        vec3 goodColor = vec3(0.18, 0.72, 0.45);     // Emerald: clean positive draft
        vec3 warnColor = vec3(0.95, 0.68, 0.16);     // Amber: vertical / near-0 draft
        vec3 badColor  = vec3(0.88, 0.24, 0.24);     // Crimson: undercut!

        vec3 baseColor;
        if (draftDot >= uMinSin) {
          float t = clamp((draftDot - uMinSin) / 0.18, 0.0, 1.0);
          baseColor = mix(vec3(0.45, 0.78, 0.34), goodColor, t);
        } else if (draftDot >= -uMinSin) {
          float t = (draftDot + uMinSin) / max(0.0001, 2.0 * uMinSin);
          baseColor = mix(badColor, warnColor, smoothstep(0.0, 0.35, t));
        } else {
          baseColor = badColor;
        }

        // Subtle parting-line highlight band
        float distToParting = abs(coord - uPartingCoord);
        if (distToParting < 0.14) {
          baseColor = mix(baseColor, vec3(1.0, 0.96, 0.85), 0.55);
        }

        vec3 wn = normalize(vWorldNormal);
        if (!gl_FrontFacing) wn = -wn;
        float diff1 = max(dot(wn, uLightDir1), 0.0);
        float diff2 = max(dot(wn, uLightDir2), 0.0);
        float lit = 0.38 + 0.55 * diff1 + 0.22 * diff2;

        gl_FragColor = vec4(baseColor * lit, 1.0);
      }
    `})}const vx=""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href,xx="modulepreload",Mx=function(i,e){return new URL(i,e).href},cd={},Sx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let a=function(d){return Promise.all(d.map(p=>Promise.resolve(p).then(c=>({status:"fulfilled",value:c}),c=>({status:"rejected",reason:c}))))};const o=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),l=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));r=a(t.map(d=>{if(d=Mx(d,n),d in cd)return;cd[d]=!0;const p=d.endsWith(".css"),c=p?'[rel="stylesheet"]':"";if(!!n)for(let m=o.length-1;m>=0;m--){const h=o[m];if(h.href===d&&(!p||h.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${c}`))return;const _=document.createElement("link");if(_.rel=p?"stylesheet":xx,p||(_.as="script"),_.crossOrigin="",_.href=d,l&&_.setAttribute("nonce",l),document.head.appendChild(_),p)return new Promise((m,h)=>{_.addEventListener("load",m),_.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};async function yx(i={}){var Bc,kc,zc;var e,t=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=((kc=(Bc=globalThis.process)==null?void 0:Bc.versions)==null?void 0:kc.node)&&((zc=globalThis.process)==null?void 0:zc.type)!="renderer";if(s){const{createRequire:v}=await Sx(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url);var a=v(import.meta.url)}var o=!1;t.setup=function(){if(o)return;o=!0,t.initTBB();function v(B,W,le=(ve=>ve)){if(W)for(let ve of W)B.push_back(le(ve));return B}function x(B=0){return typeof B!="object"&&(B={segments:B}),{...t._DefaultCircularQuality(),...B}}t.segmentsFor=function(B,W){return t._SegmentsFor(x(W),B)},t.forDivisions=function(B,W){return t._ForDivisions(B,W)};function L(B,W=(le=>le)){const le=[],ve=B.size();for(let Pe=0;Pe<ve;Pe++)le.push(W(B.get(Pe)));return le}function F(B,W,le){const ve={failed:!1,failure:void 0},Pe=Uc(B(ve),W);let Xe;try{Xe=le(Pe)}finally{Nc(Pe)}if(ve.failed)throw Xe.delete(),ve.failure;return Xe}function H(B){return B._IsEmpty()?B.status():"NoError"}function J(B){const W=H(B);if(W!=="NoError")throw new t.ManifoldError(W)}function ee(B){for(const W of B){const le=H(W);if(le!=="NoError"){for(const ve of B)ve.delete();throw new t.ManifoldError(le)}}return B}function Q(B){return ee([B])[0]}function de(B){return typeof(B==null?void 0:B[0])=="number"||typeof(B==null?void 0:B.x)=="number"}function ge(B){let W=Array.isArray(B)?B:[...B];if(W.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};de(W[0])&&(W=[W]);const le=W.length;let ve=0,Pe=W!==B;for(let nn=0;nn<le;nn++){let Hn=W[nn];Array.isArray(Hn)||(Pe||(W=W.slice(),Pe=!0),Hn=[...Hn],W[nn]=Hn),ve+=Hn.length}const Xe=new Float64Array(ve*2),Ut=new Uint32Array(le+1);let _t=0,$t=0;for(let nn=0;nn<le;nn++){const Hn=W[nn],jt=Hn.length;for(let xs=0;xs<jt;xs++){const Ms=Hn[xs];Array.isArray(Ms)?(Xe[_t++]=Ms[0],Xe[_t++]=Ms[1]):(Xe[_t++]=Ms.x,Xe[_t++]=Ms.y)}$t+=jt,Ut[nn+1]=$t}return{points:Xe,offsets:Ut}}function xe(B){return B[0]instanceof Array?{x:B[0][0],y:B[0][1]}:typeof B[0]=="number"?{x:B[0],y:B[1]??0}:B[0]}function be(B){return B[0]instanceof Array?{x:B[0][0],y:B[0][1],z:B[0][2]}:typeof B[0]=="number"?{x:B[0],y:B[1]??0,z:B[2]??0}:B[0]}function Oe(B){if(B==="Square")return 0;if(B==="Round")return 1;if(B==="Miter")return 2;if(B==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ge(B,W){if(B.length!==W)throw new TypeError(`Expected matrix with ${W} elements`)}const qe=t.CrossSection;function et(B,W){if(B instanceof qe)return W(B);const le=new t.CrossSection(B);try{return W(le)}finally{le.delete()}}t.CrossSection.prototype.translate=function(...B){return this._Translate(xe(B))},t.CrossSection.prototype.scale=function(B){return typeof B=="number"?this._Scale({x:B,y:B}):this._Scale(xe([B]))},t.CrossSection.prototype.transform=function(B){return Ge(B,9),this._Transform(B)},t.CrossSection.prototype.mirror=function(B){return this._Mirror(xe([B]))},t.CrossSection.prototype.warp=function(B){return F(W=>function(le){if(!W.failed)try{const ve=Ye(le,"double"),Pe=Ye(le+8,"double"),Xe=[ve,Pe];B(Xe),ut(le,Xe[0],"double"),ut(le+8,Xe[1],"double")}catch(ve){W.failed=!0,W.failure=ve}},"vi",W=>this._Warp(W))},t.CrossSection.prototype.warpBatch=function(B){return F(W=>function(le,ve){if(!W.failed)try{const Pe=t.HEAPF64??R;if(!Pe)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Xe=new Float64Array(Pe.buffer,le,ve*2).slice();B(Xe,ve);const Ut=t.HEAPF64??R;new Float64Array(Ut.buffer,le,ve*2).set(Xe)}catch(Pe){W.failed=!0,W.failure=Pe}},"vii",W=>this._WarpBatch(W))},t.CrossSection.prototype.decompose=function(){const B=this._Decompose(),W=L(B);return B.delete(),W},t.CrossSection.prototype.bounds=function(){const B=this._Bounds();return{min:["x","y"].map(W=>B.min[W]),max:["x","y"].map(W=>B.max[W])}},t.CrossSection.prototype.windingNumber=function(B){const W=new t.Vector_vec2;for(const Pe of B)W.push_back(xe([Pe]));const le=this._WindingNumber(W);W.delete();const ve=L(le);return le.delete(),ve},t.CrossSection.prototype.offset=function(B,W="Round",le=2,ve=0){return this._Offset(B,Oe(W),le,x(ve))},t.CrossSection.prototype.simplify=function(B=0){return this._Simplify(B)},t.CrossSection.prototype.extrude=function(B,W=0,le=0,ve=[1,1],Pe=!1){typeof ve=="number"&&(ve=[ve,ve]),ve=xe([ve]);const Xe=this._ToPolygons(),Ut=t._Extrude(Xe,B,W,le,ve);Xe.delete();const _t=Q(Ut);if(!Pe)return _t;const $t=_t._Translate({x:0,y:0,z:-B/2});return _t.delete(),$t},t.CrossSection.prototype.revolve=function(B=0,W=360){const le=this._ToPolygons(),ve=t._Revolve(le,x(B),W);return le.delete(),Q(ve)},t.CrossSection.prototype.add=function(B){return et(B,W=>this._add(W))},t.CrossSection.prototype.subtract=function(B){return et(B,W=>this._subtract(W))},t.CrossSection.prototype.intersect=function(B){return et(B,W=>this._intersect(W))},t.CrossSection.prototype.toPolygons=function(){const{points:B,offsets:W}=this._ToPolygonsPacked(),le=W.length-1,ve=new Array(le);for(let Pe=0;Pe<le;Pe++){const Xe=W[Pe],Ut=W[Pe+1],_t=new Array(Ut-Xe);for(let $t=Xe,nn=0;$t<Ut;$t++,nn++)_t[nn]=[B[$t*2],B[$t*2+1]];ve[Pe]=_t}return ve},t.Manifold.prototype.warp=function(B){const W=F(le=>function(ve){if(!le.failed)try{const Pe=Ye(ve,"double"),Xe=Ye(ve+8,"double"),Ut=Ye(ve+16,"double"),_t=[Pe,Xe,Ut];B(_t),ut(ve,_t[0],"double"),ut(ve+8,_t[1],"double"),ut(ve+16,_t[2],"double")}catch(Pe){le.failed=!0,le.failure=Pe}},"vi",le=>this._Warp(le));return Q(W)},t.Manifold.prototype.warpBatch=function(B){const W=F(le=>function(ve,Pe){if(!le.failed)try{const Xe=t.HEAPF64??R;if(!Xe)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Ut=new Float64Array(Xe.buffer,ve,Pe*3).slice();B(Ut,Pe);const _t=t.HEAPF64??R;new Float64Array(_t.buffer,ve,Pe*3).set(Ut)}catch(Xe){le.failed=!0,le.failure=Xe}},"vii",le=>this._WarpBatch(le));return Q(W)};for(const B of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){const W=t.Manifold.prototype["_"+B[0].toUpperCase()+B.slice(1)];t.Manifold.prototype[B]=function(...le){return Q(W.apply(this,le))}}t.Manifold.prototype.asOriginal=function(B=-1){return Q(this._AsOriginal(B))};for(const B of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){const W=t.Manifold.prototype["_"+B[0].toUpperCase()+B.slice(1)];t.Manifold.prototype[B]=function(...le){return J(this),W.apply(this,le)}}t.Manifold.prototype.getPrecision=function(){const B=this._GetPrecision();return J(this),B},t.Manifold.prototype.minGap=function(B,W){return J(this),J(B),this._MinGap(B,W)},t.Manifold.prototype.calculateNormals=function(B=52.5){return Q(this._CalculateNormals(B))},t.Manifold.prototype.smoothByNormals=function(){return Q(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(B,W){const le=this._NumProp(),ve=F(Pe=>function(Xe,Ut,_t){if(!Pe.failed)try{const $t=[];for(let jt=0;jt<B;++jt)$t[jt]=Ye(Xe+8*jt,"double");const nn=[];for(let jt=0;jt<3;++jt)nn[jt]=Ye(Ut+8*jt,"double");const Hn=[];for(let jt=0;jt<le;++jt)Hn[jt]=Ye(_t+8*jt,"double");W($t,nn,Hn);for(let jt=0;jt<B;++jt)ut(Xe+8*jt,$t[jt],"double")}catch($t){Pe.failed=!0,Pe.failure=$t}},"viii",Pe=>this._SetProperties(B,Pe));return Q(ve)},t.Manifold.prototype.translate=function(...B){return this._Translate(be(B))},t.Manifold.prototype.rotate=function(B,W,le){return Array.isArray(B)?this._Rotate(...B):this._Rotate(B,W??0,le??0)},t.Manifold.prototype.scale=function(B){return typeof B=="number"?this._Scale({x:B,y:B,z:B}):this._Scale(be([B]))},t.Manifold.prototype.transform=function(B){return Ge(B,16),this._Transform(B)},t.Manifold.prototype.mirror=function(B){return this._Mirror(be([B]))},t.Manifold.prototype.trimByPlane=function(B,W=0){return this._TrimByPlane(be([B]),W)},t.Manifold.prototype.slice=function(B=0){J(this);const W=this._Slice(B),le=new qe(W);return W.delete(),le},t.Manifold.prototype.project=function(){J(this);const B=this._Project(),W=new qe(B);return B.delete(),W},t.Manifold.prototype.windingNumber=function(B){J(this);const W=new t.Vector_vec3;for(const Pe of B)W.push_back(be([Pe]));const le=this._WindingNumber(W);W.delete();const ve=L(le);return le.delete(),ve},t.Manifold.prototype.rayCast=function(B,W){J(this);const le=this._RayCast(be([B]),be([W])),ve=L(le,Pe=>({originalID:Pe.originalID,faceID:Pe.faceID,distance:Pe.distance,position:["x","y","z"].map(Xe=>Pe.position[Xe]),normal:["x","y","z"].map(Xe=>Pe.normal[Xe]),crossing:Pe.crossing}));return le.delete(),ve},t.Manifold.prototype.split=function(B){const W=this._Split(B),le=L(W);return W.delete(),ee(le)},t.Manifold.prototype.splitByPlane=function(B,W=0){const le=this._SplitByPlane(be([B]),W),ve=L(le);return le.delete(),ee(ve)},t.Manifold.prototype.decompose=function(){const B=this._Decompose(),W=L(B);return B.delete(),ee(W)},t.Manifold.prototype.boundingBox=function(){J(this);const B=this._boundingBox();return{min:["x","y","z"].map(W=>B.min[W]),max:["x","y","z"].map(W=>B.max[W])}},t.Manifold.prototype.simplify=function(B=0){return Q(this._Simplify(B))};class at{constructor(W,{numProp:le=3,triVerts:ve=new Uint32Array,vertProperties:Pe=new W,mergeFromVert:Xe=new Uint32Array,mergeToVert:Ut=new Uint32Array,runIndex:_t=new Uint32Array,runOriginalID:$t=new Uint32Array,faceID:nn=new Uint32Array,halfedgeTangent:Hn=new W,runTransform:jt=new W,runFlags:xs=new Uint8Array}={}){this.numProp=le,this.triVerts=ve,this.vertProperties=Pe,this.mergeFromVert=Xe,this.mergeToVert=Ut,this.runIndex=_t,this.runOriginalID=$t,this.faceID=nn,this.halfedgeTangent=Hn,this.runTransform=jt,this.runFlags=xs}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(W){return this.triVerts.subarray(3*W,3*(W+1))}position(W){return this.vertProperties.subarray(this.numProp*W,this.numProp*W+3)}extras(W){return this.vertProperties.subarray(this.numProp*W+3,this.numProp*(W+1))}tangent(W){return this.halfedgeTangent.subarray(4*W,4*(W+1))}transform(W){var ve;const le=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(W>=0&&12*(W+1)<=(((ve=this.runTransform)==null?void 0:ve.length)??0)))return le;for(const Pe of[0,1,2,3])for(const Xe of[0,1,2])le[4*Pe+Xe]=this.runTransform[12*W+3*Pe+Xe];return le}backside(W){return this.runFlags!=null&&W<this.runFlags.length&&(this.runFlags[W]&1)!==0}hasNormals(W){return this.runFlags!=null&&W<this.runFlags.length&&(this.runFlags[W]&2)!==0}}class ft extends at{constructor(W){super(Float32Array,W)}merge(W=0){return new ft(t._Merge(this,W))}}class kt extends at{constructor(W){super(Float64Array,W)}merge(W=0){return new kt(t._Merge64(this,W))}}const zt=Symbol.for("manifold-3d.Mesh64");kt.prototype[zt]=!0,t.Mesh=ft,t.Mesh64=kt,t.Manifold.prototype.getMesh=function(){return J(this),new ft(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return J(this),new kt(this._GetMesh64JS())},t.ManifoldError=function(W,...le){var Xe;const ve=t._ErrorMessage(((Xe=t.status[W])==null?void 0:Xe.value)??-1),Pe=Error.apply(this,[ve,...le]);Pe.name=this.name="ManifoldError",this.message=Pe.message,this.stack=Pe.stack,this.code=W},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(B){const{points:W,offsets:le}=ge(B);return t._OfPolygonsPacked(W,le)},t.CrossSection.evenOdd=function(B){const{points:W,offsets:le}=ge(B);return t._EvenOdd(W,le)},t.CrossSection.nonZero=function(B){const{points:W,offsets:le}=ge(B);return t._NonZero(W,le)},t.CrossSection.square=function(...B){let W;B.length==0?W={x:1,y:1}:typeof B[0]=="number"?W={x:B[0],y:B[0]}:W=xe(B);const le=B[1]||!1;return t._Square(W,le)},t.CrossSection.circle=function(B,W=0){return t._Circle(B,x(W))};function vn(B){return function(...W){W.length==1&&(W=W[0]);const le=new t.Vector_crossSection;for(const Pe of W)et(Pe,Xe=>le.push_back(Xe));const ve=t["_crossSection"+B](le);return le.delete(),ve}}t.CrossSection.union=vn("UnionN"),t.CrossSection.difference=vn("DifferenceN"),t.CrossSection.intersection=vn("IntersectionN");function dn(B,W){v(B,W,le=>le instanceof Array?{x:le[0],y:le[1]}:le)}t.CrossSection.hull=function(...B){B.length==1&&(B=B[0]);let W=new t.Vector_vec2;for(const ve of B)if(ve instanceof qe)t._crossSectionCollectVertices(W,ve);else if(de(ve))dn(W,[ve]);else{const Pe=de(ve[0])?[ve]:ve;for(const Xe of Pe)dn(W,Xe)}const le=t._crossSectionHullPoints(W);return W.delete(),le},t.CrossSection.prototype=Object.create(qe.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>B=>B instanceof qe});const Mn=t.Manifold;t.Manifold=function(B){return Q(B!=null&&B[zt]?t._FromMesh64(B):t._FromMesh(B))},t.Manifold.tetrahedron=function(){return Q(t._Tetrahedron())},t.Manifold.cube=function(...B){let W;B.length==0?W={x:1,y:1,z:1}:typeof B[0]=="number"?W={x:B[0],y:B[0],z:B[0]}:W=be(B);const le=B[1]||!1;return Q(t._Cube(W,le))},t.Manifold.cylinder=function(B,W,le=-1,ve=0,Pe=!1){return Q(t._Cylinder(B,W,le,x(ve),Pe))},t.Manifold.sphere=function(B,W=0){return Q(t._Sphere(B,x(W)))},t.Manifold.extrude=function(B,W,le=0,ve=0,Pe=[1,1],Xe=!1){return et(B,Ut=>Ut.extrude(W,le,ve,Pe,Xe))},t.Manifold.revolve=function(B,W=0,le=360){return et(B,ve=>ve.revolve(W,le))},t.Manifold.reserveIDs=function(B){return t._ReserveIDs(B)};function Sn(B){return function(...W){W.length==1&&(W=W[0]);const le=new t.Vector_manifold;for(const Pe of W)le.push_back(Pe);const ve=t["_manifold"+B+"N"](le);return le.delete(),ve}}t.Manifold.union=Sn("Union"),t.Manifold.difference=Sn("Difference"),t.Manifold.intersection=Sn("Intersection");function Nn(B,W,le){return F(ve=>function(Pe){if(ve.failed)return W-1;try{const Xe=Ye(Pe,"double"),Ut=Ye(Pe+8,"double"),_t=Ye(Pe+16,"double");return B([Xe,Ut,_t])}catch(Xe){return ve.failed=!0,ve.failure=Xe,W-1}},"di",le)}t.Manifold.levelSet=function(B,W,le,ve=0,Pe=-1){const Xe={min:{x:W.min[0],y:W.min[1],z:W.min[2]},max:{x:W.max[0],y:W.max[1],z:W.max[2]}};return Q(Nn(B,ve,Ut=>t._LevelSet(Ut,Xe,le,ve,Pe)))},t.ExecutionContext.prototype.fromMesh=function(B){return Q(B!=null&&B[zt]?this._FromMesh64(B):this._FromMesh(B))},t.ExecutionContext.prototype.levelSet=function(B,W,le,ve=0,Pe=-1){const Xe={min:{x:W.min[0],y:W.min[1],z:W.min[2]},max:{x:W.max[0],y:W.max[1],z:W.max[2]}};return Q(Nn(B,ve,Ut=>this._LevelSet(Ut,Xe,le,ve,Pe)))};function Gn(B,W){v(B,W,le=>le instanceof Array?{x:le[0],y:le[1],z:le[2]}:le)}t.Manifold.hull=function(...B){B.length==1&&(B=B[0]);const W=[],le=new t.Vector_vec3;for(const _t of B)_t instanceof Mn?W.push(_t):de(_t)?Gn(le,[_t]):Gn(le,_t);if(le.size()==0){const _t=new t.Vector_manifold;v(_t,W),le.delete();const $t=t._manifoldHull(_t);return _t.delete(),Q($t)}let ve=1/0;for(const _t of W){const $t=H(_t);if($t!=="NoError")throw le.delete(),new t.ManifoldError($t);t._manifoldCollectVertices(le,_t),_t._IsEmpty()||(ve=Math.min(ve,_t._GetPrecision()))}const Pe=t._manifoldHullPoints(le);if(le.delete(),!isFinite(ve)||ve==Pe._GetPrecision())return Q(Pe);const Xe=Pe._WithPrecision(ve);Pe.delete();const Ut=Xe._Hull();return Xe.delete(),Q(Ut)},t.Manifold.prototype=Object.create(Mn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>B=>B instanceof Mn}),t.triangulate=function(B,W=-1,le=!0){const{points:ve,offsets:Pe}=ge(B),Xe=t._Triangulate(ve,Pe,W,le),Ut=Xe.length/3,_t=new Array(Ut);for(let $t=0,nn=0;$t<Ut;$t++,nn+=3)_t[$t]=[Xe[nn],Xe[nn+1],Xe[nn+2]];return _t},t.version=function(){const B=t._Version();return[B[0],B[1],B[2]]}};var u=import.meta.url,l="";function d(v){return t.locateFile?t.locateFile(v,l):l+v}var p,c;if(s){var g=a("node:fs");u.startsWith("file:")&&(l=a("node:path").dirname(a("node:url").fileURLToPath(u))+"/"),c=v=>{v=f(v)?new URL(v):v;var x=g.readFileSync(v);return x},p=async(v,x=!0)=>{v=f(v)?new URL(v):v;var L=g.readFileSync(v,x?void 0:"utf8");return L},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else if(n||r){try{l=new URL(".",u).href}catch{}r&&(c=v=>{var x=new XMLHttpRequest;return x.open("GET",v,!1),x.responseType="arraybuffer",x.send(null),new Uint8Array(x.response)}),p=async v=>{if(f(v))return new Promise((L,F)=>{var H=new XMLHttpRequest;H.open("GET",v,!0),H.responseType="arraybuffer",H.onload=()=>{if(H.status==200||H.status==0&&H.response){L(H.response);return}F(H.status)},H.onerror=F,H.send(null)});var x=await fetch(v,{credentials:"same-origin"});if(x.ok)return x.arrayBuffer();throw new Error(x.status+" : "+x.url)}}console.log.bind(console);var _=console.error.bind(console),m,h=!1,f=v=>v.startsWith("file://"),M,b,y,C,T,I,S,A,$,R,N,G,V=!1;function z(){var v=Zs.buffer;y=new Int8Array(v),T=new Int16Array(v),C=new Uint8Array(v),I=new Uint16Array(v),S=new Int32Array(v),A=new Uint32Array(v),$=new Float32Array(v),R=new Float64Array(v),N=new BigInt64Array(v),G=new BigUint64Array(v)}function k(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Tt(t.preRun.shift());Me(tt)}function q(){V=!0,ur.K()}function ie(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)He(t.postRun.shift());Me(Je)}function ae(v){var L;(L=t.onAbort)==null||L.call(t,v),v="Aborted("+v+")",_(v),h=!0,v+=". Build with -sASSERTIONS for more info.";var x=new WebAssembly.RuntimeError(v);throw b==null||b(x),x}var fe;function Ce(){return t.locateFile?d("manifold.wasm"):new URL(""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href,import.meta.url).href}function Te(v){if(v==fe&&m)return new Uint8Array(m);if(c)return c(v);throw"both async and sync fetching of the wasm failed"}async function ze(v){if(!m)try{var x=await p(v);return new Uint8Array(x)}catch{}return Te(v)}async function pt(v,x){try{var L=await ze(v),F=await WebAssembly.instantiate(L,x);return F}catch(H){_(`failed to asynchronously prepare wasm: ${H}`),ae(H)}}async function ht(v,x,L){if(!v&&!f(x)&&!s)try{var F=fetch(x,{credentials:"same-origin"}),H=await WebAssembly.instantiateStreaming(F,L);return H}catch(J){_(`wasm streaming compile failed: ${J}`),_("falling back to ArrayBuffer instantiation")}return pt(x,L)}function se(){var v={a:Yh};return v}async function me(){function v(J,ee){return ur=J.exports,ur=jh(ur),qh(ur),z(),ur}function x(J){return v(J.instance)}var L=se();if(t.instantiateWasm)return new Promise((J,ee)=>{t.instantiateWasm(L,(Q,de)=>{J(v(Q))})});fe??(fe=Ce());var F=await ht(m,fe,L),H=x(F);return H}var Me=v=>{for(;v.length>0;)v.shift()(t)},Je=[],He=v=>Je.push(v),tt=[],Tt=v=>tt.push(v);function Ye(v,x="i8"){switch(x.endsWith("*")&&(x="*"),x){case"i1":return y[v>>>0];case"i8":return y[v>>>0];case"i16":return T[v>>>1>>>0];case"i32":return S[v>>>2>>>0];case"i64":return N[v>>>3>>>0];case"float":return $[v>>>2>>>0];case"double":return R[v>>>3>>>0];case"*":return A[v>>>2>>>0];default:ae(`invalid type for getValue: ${x}`)}}function ut(v,x,L="i8"){switch(L.endsWith("*")&&(L="*"),L){case"i1":y[v>>>0]=x;break;case"i8":y[v>>>0]=x;break;case"i16":T[v>>>1>>>0]=x;break;case"i32":S[v>>>2>>>0]=x;break;case"i64":N[v>>>3>>>0]=BigInt(x);break;case"float":$[v>>>2>>>0]=x;break;case"double":R[v>>>3>>>0]=x;break;case"*":A[v>>>2>>>0]=x;break;default:ae(`invalid type for setValue: ${L}`)}}class xt{constructor(x){this.excPtr=x,this.ptr=x-24}set_type(x){A[this.ptr+4>>>2>>>0]=x}get_type(){return A[this.ptr+4>>>2>>>0]}set_destructor(x){A[this.ptr+8>>>2>>>0]=x}get_destructor(){return A[this.ptr+8>>>2>>>0]}set_caught(x){x=x?1:0,y[this.ptr+12>>>0]=x}get_caught(){return y[this.ptr+12>>>0]!=0}set_rethrown(x){x=x?1:0,y[this.ptr+13>>>0]=x}get_rethrown(){return y[this.ptr+13>>>0]!=0}init(x,L){this.set_adjusted_ptr(0),this.set_type(x),this.set_destructor(L)}set_adjusted_ptr(x){A[this.ptr+16>>>2>>>0]=x}get_adjusted_ptr(){return A[this.ptr+16>>>2>>>0]}}var it=0;function It(v,x,L){v>>>=0,x>>>=0,L>>>=0;var F=new xt(v);throw F.init(x,L),it=v,it}var X=()=>ae(""),Nt={},Mt=v=>{for(;v.length;){var x=v.pop(),L=v.pop();L(x)}};function mt(v){return this.fromWireType(A[v>>>2>>>0])}var De={},U={},w={},Z=class extends Error{constructor(x){super(x),this.name="InternalError"}},ue=v=>{throw new Z(v)},he=(v,x,L)=>{v.forEach(Q=>w[Q]=x);function F(Q){var de=L(Q);de.length!==v.length&&ue("Mismatched type converter count");for(var ge=0;ge<v.length;++ge)pe(v[ge],de[ge])}var H=new Array(x.length),J=[],ee=0;for(let[Q,de]of x.entries())U.hasOwnProperty(de)?H[Q]=U[de]:(J.push(de),De.hasOwnProperty(de)||(De[de]=[]),De[de].push(()=>{H[Q]=U[de],++ee,ee===J.length&&F(H)}));J.length===0&&F(H)},ce=function(v){v>>>=0;var x=Nt[v];delete Nt[v];var L=x.rawConstructor,F=x.rawDestructor,H=x.fields,J=H.map(ee=>ee.getterReturnType).concat(H.map(ee=>ee.setterArgumentType));he([v],J,ee=>{var Q={};for(var[de,ge]of H.entries()){const xe=ee[de],be=ge.getter,Oe=ge.getterContext,Ge=ee[de+H.length],qe=ge.setter,et=ge.setterContext;Q[ge.fieldName]={read:at=>xe.fromWireType(be(Oe,at)),write:(at,ft)=>{var kt=[];qe(et,at,Ge.toWireType(kt,ft)),Mt(kt)},optional:xe.optional}}return[{name:x.name,fromWireType:xe=>{var be={};for(var Oe in Q)be[Oe]=Q[Oe].read(xe);return F(xe),be},toWireType:(xe,be)=>{for(var Oe in Q)if(!(Oe in be)&&!Q[Oe].optional)throw new TypeError(`Missing field: "${Oe}"`);var Ge=L();for(Oe in Q)Q[Oe].write(Ge,be[Oe]);return xe!==null&&xe.push(F,Ge),Ge},readValueFromPointer:mt,destructorFunction:F}]})},ye=v=>{v>>>=0;for(var x="";;){var L=C[v++>>>0];if(!L)return x;x+=String.fromCharCode(L)}},Se=class extends Error{constructor(x){super(x),this.name="BindingError"}},Ee=v=>{throw new Se(v)};function nt(v,x,L={}){var F=x.name;if(v||Ee(`type "${F}" must have a positive integer typeid pointer`),U.hasOwnProperty(v)){if(L.ignoreDuplicateRegistrations)return;Ee(`Cannot register type '${F}' twice`)}if(U[v]=x,delete w[v],De.hasOwnProperty(v)){var H=De[v];delete De[v],H.forEach(J=>J())}}function pe(v,x,L={}){return nt(v,x,L)}var we=(v,x,L)=>{switch(x){case 1:return L?F=>y[F>>>0]:F=>C[F>>>0];case 2:return L?F=>T[F>>>1>>>0]:F=>I[F>>>1>>>0];case 4:return L?F=>S[F>>>2>>>0]:F=>A[F>>>2>>>0];case 8:return L?F=>N[F>>>3>>>0]:F=>G[F>>>3>>>0];default:throw new TypeError(`invalid integer width (${x}): ${v}`)}},We=function(v,x,L,F,H){v>>>=0,x>>>=0,L>>>=0,x=ye(x);const J=F===0n;let ee=Q=>Q;if(J){const Q=L*8;ee=de=>BigInt.asUintN(Q,de),H=ee(H)}pe(v,{name:x,fromWireType:ee,toWireType:(Q,de)=>(typeof de=="number"&&(de=BigInt(de)),de),readValueFromPointer:we(x,L,!J),destructorFunction:null})};function $e(v,x,L,F){v>>>=0,x>>>=0,x=ye(x),pe(v,{name:x,fromWireType:function(H){return!!H},toWireType:function(H,J){return J?L:F},readValueFromPointer:function(H){return this.fromWireType(C[H>>>0])},destructorFunction:null})}var Ie=v=>({count:v.count,deleteScheduled:v.deleteScheduled,preservePointerOnDelete:v.preservePointerOnDelete,ptr:v.ptr,ptrType:v.ptrType,smartPtr:v.smartPtr,smartPtrType:v.smartPtrType}),st=v=>{function x(L){return L.$$.ptrType.registeredClass.name}Ee(x(v)+" instance already deleted")},Y=!1,Re=v=>{},Ae=v=>{v.smartPtr?v.smartPtrType.rawDestructor(v.smartPtr):v.ptrType.registeredClass.rawDestructor(v.ptr)},Be=v=>{v.count.value-=1;var x=v.count.value===0;x&&Ae(v)},_e=v=>globalThis.FinalizationRegistry?(Y=new FinalizationRegistry(x=>{Be(x.$$)}),_e=x=>{var L=x.$$,F=!!L.smartPtr;if(F){var H={$$:L};Y.register(x,H,x)}return x},Re=x=>Y.unregister(x),_e(v)):(_e=x=>x,v),oe=()=>{let v=ke.prototype;Object.assign(v,{isAliasOf(L){if(!(this instanceof ke)||!(L instanceof ke))return!1;var F=this.$$.ptrType.registeredClass,H=this.$$.ptr;L.$$=L.$$;for(var J=L.$$.ptrType.registeredClass,ee=L.$$.ptr;F.baseClass;)H=F.upcast(H),F=F.baseClass;for(;J.baseClass;)ee=J.upcast(ee),J=J.baseClass;return F===J&&H===ee},clone(){if(this.$$.ptr||st(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var L=_e(Object.create(Object.getPrototypeOf(this),{$$:{value:Ie(this.$$)}}));return L.$$.count.value+=1,L.$$.deleteScheduled=!1,L},delete(){this.$$.ptr||st(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Ee("Object already scheduled for deletion"),Re(this),Be(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||st(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&Ee("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const x=Symbol.dispose;x&&(v[x]=v.delete)};function ke(){}var rt=(v,x)=>Object.defineProperty(x,"name",{value:v}),Ft={},At=(v,x,L)=>{if(v[x].overloadTable===void 0){var F=v[x];v[x]=function(...H){return v[x].overloadTable.hasOwnProperty(H.length)||Ee(`Function '${L}' called with an invalid number of arguments (${H.length}) - expects one of (${v[x].overloadTable})!`),v[x].overloadTable[H.length].apply(this,H)},v[x].overloadTable=[],v[x].overloadTable[F.argCount]=F}},Ne=(v,x,L)=>{t.hasOwnProperty(v)?((L===void 0||t[v].overloadTable!==void 0&&t[v].overloadTable[L]!==void 0)&&Ee(`Cannot register public name '${v}' twice`),At(t,v,v),t[v].overloadTable.hasOwnProperty(L)&&Ee(`Cannot register multiple overloads of a function with the same number of arguments (${L})!`),t[v].overloadTable[L]=x):(t[v]=x,t[v].argCount=L)},lt=48,Rt=57,tn=v=>{v=v.replace(/[^a-zA-Z0-9_]/g,"$");var x=v.charCodeAt(0);return x>=lt&&x<=Rt?`_${v}`:v};function cn(v,x,L,F,H,J,ee,Q){this.name=v,this.constructor=x,this.instancePrototype=L,this.rawDestructor=F,this.baseClass=H,this.getActualType=J,this.upcast=ee,this.downcast=Q,this.pureVirtualFunctions=[]}var _n=(v,x,L)=>{for(;x!==L;)x.upcast||Ee(`Expected null or instance of ${L.name}, got an instance of ${x.name}`),v=x.upcast(v),x=x.baseClass;return v},Jt=v=>{if(v===null)return"null";var x=typeof v;return x==="object"||x==="array"||x==="function"?v.toString():""+v};function Qt(v,x){if(x===null)return this.isReference&&Ee(`null is not a valid ${this.name}`),0;x.$$||Ee(`Cannot pass "${Jt(x)}" as a ${this.name}`),x.$$.ptr||Ee(`Cannot pass deleted object as a pointer of type ${this.name}`);var L=x.$$.ptrType.registeredClass,F=_n(x.$$.ptr,L,this.registeredClass);return F}function Un(v,x){var L;if(x===null)return this.isReference&&Ee(`null is not a valid ${this.name}`),this.isSmartPointer?(L=this.rawConstructor(),v!==null&&v.push(this.rawDestructor,L),L):0;(!x||!x.$$)&&Ee(`Cannot pass "${Jt(x)}" as a ${this.name}`),x.$$.ptr||Ee(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&x.$$.ptrType.isConst&&Ee(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);var F=x.$$.ptrType.registeredClass;if(L=_n(x.$$.ptr,F,this.registeredClass),this.isSmartPointer)switch(x.$$.smartPtr===void 0&&Ee("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:x.$$.smartPtrType===this?L=x.$$.smartPtr:Ee(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:L=x.$$.smartPtr;break;case 2:if(x.$$.smartPtrType===this)L=x.$$.smartPtr;else{var H=x.clone();L=this.rawShare(L,Et.toHandle(()=>H.delete())),v!==null&&v.push(this.rawDestructor,L)}break;default:Ee("Unsupported sharing policy")}return L}function zn(v,x){if(x===null)return this.isReference&&Ee(`null is not a valid ${this.name}`),0;x.$$||Ee(`Cannot pass "${Jt(x)}" as a ${this.name}`),x.$$.ptr||Ee(`Cannot pass deleted object as a pointer of type ${this.name}`),x.$$.ptrType.isConst&&Ee(`Cannot convert argument of type ${x.$$.ptrType.name} to parameter type ${this.name}`);var L=x.$$.ptrType.registeredClass,F=_n(x.$$.ptr,L,this.registeredClass);return F}var Rn=(v,x,L)=>{if(x===L)return v;if(L.baseClass===void 0)return null;var F=Rn(v,x,L.baseClass);return F===null?null:L.downcast(F)},En={},Ai=(v,x)=>{for(x===void 0&&Ee("ptr should not be undefined");v.baseClass;)x=v.upcast(x),v=v.baseClass;return x},hi=(v,x)=>(x=Ai(v,x),En[x]),fi=(v,x)=>{(!x.ptrType||!x.ptr)&&ue("makeClassHandle requires ptr and ptrType");var L=!!x.smartPtrType,F=!!x.smartPtr;return L!==F&&ue("Both smartPtrType and smartPtr must be specified"),x.count={value:1},_e(Object.create(v,{$$:{value:x,writable:!0}}))};function Ci(v){var x=this.getPointee(v);if(!x)return this.destructor(v),null;var L=hi(this.registeredClass,x);if(L!==void 0){if(L.$$.count.value===0)return L.$$.ptr=x,L.$$.smartPtr=v,L.clone();var F=L.clone();return this.destructor(v),F}function H(){return this.isSmartPointer?fi(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:x,smartPtrType:this,smartPtr:v}):fi(this.registeredClass.instancePrototype,{ptrType:this,ptr:v})}var J=this.registeredClass.getActualType(x),ee=Ft[J];if(!ee)return H.call(this);var Q;this.isConst?Q=ee.constPointerType:Q=ee.pointerType;var de=Rn(x,this.registeredClass,Q.registeredClass);return de===null?H.call(this):this.isSmartPointer?fi(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:de,smartPtrType:this,smartPtr:v}):fi(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:de})}var no=()=>{Object.assign(Pr.prototype,{getPointee(v){return this.rawGetPointee&&(v=this.rawGetPointee(v)),v},destructor(v){var x;(x=this.rawDestructor)==null||x.call(this,v)},readValueFromPointer:mt,fromWireType:Ci})};function Pr(v,x,L,F,H,J,ee,Q,de,ge,xe){this.name=v,this.registeredClass=x,this.isReference=L,this.isConst=F,this.isSmartPointer=H,this.pointeeType=J,this.sharingPolicy=ee,this.rawGetPointee=Q,this.rawConstructor=de,this.rawShare=ge,this.rawDestructor=xe,!H&&x.baseClass===void 0?F?(this.toWireType=Qt,this.destructorFunction=null):(this.toWireType=zn,this.destructorFunction=null):this.toWireType=Un}var Ys=(v,x,L)=>{t.hasOwnProperty(v)||ue("Replacing nonexistent public symbol"),t[v].overloadTable!==void 0&&L!==void 0?t[v].overloadTable[L]=x:(t[v]=x,t[v].argCount=L)},Dr=v=>vs.get(v),io=(v,x,L=[],F=!1)=>{var H=Dr(x),J=H(...L);function ee(Q){return v[0]=="p"?Q>>>0:Q}return ee(J)},ro=(v,x,L=!1)=>(...F)=>io(v,x,F,L),D=(v,x,L=!1)=>{v=ye(v);function F(){if(v.includes("p"))return ro(v,x,L);var J=Dr(x);return J}var H=F();return typeof H!="function"&&Ee(`unknown function pointer with signature ${v}: ${x}`),H};class K extends Error{}var re=v=>{var x=Oc(v),L=ye(x);return $i(x),L},te=(v,x)=>{var L=[],F={};function H(J){if(!F[J]&&!U[J]){if(w[J]){w[J].forEach(H);return}L.push(J),F[J]=!0}}throw x.forEach(H),new K(`${v}: `+L.map(re).join([", "]))};function ne(v,x,L,F,H,J,ee,Q,de,ge,xe,be,Oe){v>>>=0,x>>>=0,L>>>=0,F>>>=0,H>>>=0,J>>>=0,ee>>>=0,Q>>>=0,de>>>=0,ge>>>=0,xe>>>=0,be>>>=0,Oe>>>=0,xe=ye(xe),J=D(H,J),Q&&(Q=D(ee,Q)),ge&&(ge=D(de,ge)),Oe=D(be,Oe);var Ge=tn(xe);Ne(Ge,function(){te(`Cannot construct ${xe} due to unbound types`,[F])}),he([v,x,L],F?[F]:[],qe=>{var Sn;qe=qe[0];var et,at;F?(et=qe.registeredClass,at=et.instancePrototype):at=ke.prototype;var ft=rt(xe,function(...Nn){if(Object.getPrototypeOf(this)!==kt)throw new Se(`Use 'new' to construct ${xe}`);if(zt.constructor_body===void 0)throw new Se(`${xe} has no accessible constructor`);var Gn=zt.constructor_body[Nn.length];if(Gn===void 0)throw new Se(`Tried to invoke ctor of ${xe} with invalid number of parameters (${Nn.length}) - expected (${Object.keys(zt.constructor_body).toString()}) parameters instead!`);return Gn.apply(this,Nn)}),kt=Object.create(at,{constructor:{value:ft}});ft.prototype=kt;var zt=new cn(xe,ft,kt,Oe,et,J,Q,ge);zt.baseClass&&((Sn=zt.baseClass).__derivedClasses??(Sn.__derivedClasses=[]),zt.baseClass.__derivedClasses.push(zt));var vn=new Pr(xe,zt,!0,!1,!1),dn=new Pr(xe+"*",zt,!1,!1,!1),Mn=new Pr(xe+" const*",zt,!1,!0,!1);return Ft[v]={pointerType:dn,constPointerType:Mn},Ys(Ge,ft),[vn,dn,Mn]})}var Le=(v,x)=>{for(var L=[],F=0;F<v;F++)L.push(A[x+F*4>>>2>>>0]);return L};function Ve(v){for(var x=1;x<v.length;++x)if(v[x]!==null&&v[x].destructorFunction===void 0)return!0;return!1}var Fe={ftfn:function(x,L,F,H,J,ee,Q,de){return function(ge){var xe=de(null,ge),be=F(H,xe),Oe=ee(be);return Oe}},ftf:function(x,L,F,H,J,ee,Q){return function(){var de=F(H),ge=ee(de);return ge}},tffn:function(x,L,F,H,J,ee,Q){return function(){var de=Q(null,this);F(H,de)}},ttfn:function(x,L,F,H,J,ee,Q){return function(){var de=Q(null,this),ge=F(H,de),xe=ee(ge);return xe}},ttfnn:function(x,L,F,H,J,ee,Q,de){return function(ge){var xe=Q(null,this),be=de(null,ge),Oe=F(H,xe,be),Ge=ee(Oe);return Ge}},ttfnntnnn:function(x,L,F,H,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=Q(null,this),vn=de(null,qe),dn=ge(null,et),Mn=xe(null,at),Sn=be(null,ft),Nn=Oe(null,kt),Gn=F(H,zt,vn,dn,Mn,Sn,Nn);Ge(dn);var B=ee(Gn);return B}},tffnt:function(x,L,F,H,J,ee,Q,de,ge){return function(xe){var be=Q(null,this),Oe=de(null,xe);F(H,be,Oe),ge(Oe)}},tffnnt:function(x,L,F,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=Q(null,this),qe=de(null,be),et=ge(null,Oe);F(H,Ge,qe,et),xe(et)}},ttfnnt:function(x,L,F,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=Q(null,this),qe=de(null,be),et=ge(null,Oe),at=F(H,Ge,qe,et);xe(et);var ft=ee(at);return ft}},tffnn:function(x,L,F,H,J,ee,Q,de){return function(ge){var xe=Q(null,this),be=de(null,ge);F(H,xe,be)}},tffnnn:function(x,L,F,H,J,ee,Q,de,ge){return function(xe,be){var Oe=Q(null,this),Ge=de(null,xe),qe=ge(null,be);F(H,Oe,Ge,qe)}},ttfnnn:function(x,L,F,H,J,ee,Q,de,ge){return function(xe,be){var Oe=Q(null,this),Ge=de(null,xe),qe=ge(null,be),et=F(H,Oe,Ge,qe),at=ee(et);return at}},ttfnt:function(x,L,F,H,J,ee,Q,de,ge){return function(xe){var be=Q(null,this),Oe=de(null,xe),Ge=F(H,be,Oe);ge(Oe);var qe=ee(Ge);return qe}},ttfnnnnt:function(x,L,F,H,J,ee,Q,de,ge,xe,be,Oe){return function(Ge,qe,et,at){var ft=Q(null,this),kt=de(null,Ge),zt=ge(null,qe),vn=xe(null,et),dn=be(null,at),Mn=F(H,ft,kt,zt,vn,dn);Oe(dn);var Sn=ee(Mn);return Sn}},ftfnn:function(x,L,F,H,J,ee,Q,de,ge){return function(xe,be){var Oe=de(null,xe),Ge=ge(null,be),qe=F(H,Oe,Ge),et=ee(qe);return et}},ftftn:function(x,L,F,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=de(null,be),qe=ge(null,Oe),et=F(H,Ge,qe);xe(Ge);var at=ee(et);return at}},ftfnt:function(x,L,F,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=de(null,be),qe=ge(null,Oe),et=F(H,Ge,qe);xe(qe);var at=ee(et);return at}},fffnn:function(x,L,F,H,J,ee,Q,de,ge){return function(xe,be){var Oe=de(null,xe),Ge=ge(null,be);F(H,Oe,Ge)}},ttfntn:function(x,L,F,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=Q(null,this),qe=de(null,be),et=ge(null,Oe),at=F(H,Ge,qe,et);xe(qe);var ft=ee(at);return ft}},ttfnnnn:function(x,L,F,H,J,ee,Q,de,ge,xe){return function(be,Oe,Ge){var qe=Q(null,this),et=de(null,be),at=ge(null,Oe),ft=xe(null,Ge),kt=F(H,qe,et,at,ft),zt=ee(kt);return zt}},ttfntt:function(x,L,F,H,J,ee,Q,de,ge,xe,be){return function(Oe,Ge){var qe=Q(null,this),et=de(null,Oe),at=ge(null,Ge),ft=F(H,qe,et,at);xe(et),be(at);var kt=ee(ft);return kt}},ftfnnntn:function(x,L,F,H,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=de(null,qe),vn=ge(null,et),dn=xe(null,at),Mn=be(null,ft),Sn=Oe(null,kt),Nn=F(H,zt,vn,dn,Mn,Sn);Ge(Mn);var Gn=ee(Nn);return Gn}},ftfnnnnt:function(x,L,F,H,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=de(null,qe),vn=ge(null,et),dn=xe(null,at),Mn=be(null,ft),Sn=Oe(null,kt),Nn=F(H,zt,vn,dn,Mn,Sn);Ge(Sn);var Gn=ee(Nn);return Gn}},ftfnnnn:function(x,L,F,H,J,ee,Q,de,ge,xe,be){return function(Oe,Ge,qe,et){var at=de(null,Oe),ft=ge(null,Ge),kt=xe(null,qe),zt=be(null,et),vn=F(H,at,ft,kt,zt),dn=ee(vn);return dn}},ftfntn:function(x,L,F,H,J,ee,Q,de,ge,xe,be){return function(Oe,Ge,qe){var et=de(null,Oe),at=ge(null,Ge),ft=xe(null,qe),kt=F(H,et,at,ft);be(at);var zt=ee(kt);return zt}},ftfntnnn:function(x,L,F,H,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=de(null,qe),vn=ge(null,et),dn=xe(null,at),Mn=be(null,ft),Sn=Oe(null,kt),Nn=F(H,zt,vn,dn,Mn,Sn);Ge(vn);var Gn=ee(Nn);return Gn}},fff:function(x,L,F,H,J,ee,Q){return function(){F(H)}}};function je(v,x,L,F){const H=[x?"t":"f",L?"t":"f",F?"t":"f"];for(let J=x?1:2;J<v.length;++J){const ee=v[J];let Q="";ee.destructorFunction===void 0?Q="u":ee.destructorFunction===null?Q="n":Q="t",H.push(Q)}return H.join("")}function Ke(v,x,L,F,H,J){var ee=x.length;ee<2&&Ee("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var Q=x[1]!==null&&L!==null,de=Ve(x),ge=!x[0].isVoid,xe=x[0],be=x[1],Oe=[v,Ee,F,H,Mt,xe.fromWireType.bind(xe),be==null?void 0:be.toWireType.bind(be)],Ge=2;Ge<ee;++Ge){var qe=x[Ge];Oe.push(qe.toWireType.bind(qe))}if(!de)for(var Ge=Q?1:2;Ge<x.length;++Ge)x[Ge].destructorFunction!==null&&Oe.push(x[Ge].destructorFunction);var et=je(x,Q,ge,J),at=Fe[et](...Oe);return rt(v,at)}var dt=function(v,x,L,F,H,J){v>>>=0,L>>>=0,F>>>=0,H>>>=0,J>>>=0;var ee=Le(x,L);H=D(F,H),he([],[v],Q=>{Q=Q[0];var de=`constructor ${Q.name}`;if(Q.registeredClass.constructor_body===void 0&&(Q.registeredClass.constructor_body=[]),Q.registeredClass.constructor_body[x-1]!==void 0)throw new Se(`Cannot register multiple constructors with identical number of parameters (${x-1}) for class '${Q.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return Q.registeredClass.constructor_body[x-1]=()=>{te(`Cannot construct ${Q.name} due to unbound types`,ee)},he([],ee,ge=>(ge.splice(1,0,null),Q.registeredClass.constructor_body[x-1]=Ke(de,ge,null,H,J),[])),[]})},gt=v=>{v=v.trim();const x=v.indexOf("(");return x===-1?v:v.slice(0,x)},Qe=function(v,x,L,F,H,J,ee,Q,de,ge){v>>>=0,x>>>=0,F>>>=0,H>>>=0,J>>>=0,ee>>>=0;var xe=Le(L,F);x=ye(x),x=gt(x),J=D(H,J,de),he([],[v],be=>{be=be[0];var Oe=`${be.name}.${x}`;x.startsWith("@@")&&(x=Symbol[x.substring(2)]),Q&&be.registeredClass.pureVirtualFunctions.push(x);function Ge(){te(`Cannot call ${Oe} due to unbound types`,xe)}var qe=be.registeredClass.instancePrototype,et=qe[x];return et===void 0||et.overloadTable===void 0&&et.className!==be.name&&et.argCount===L-2?(Ge.argCount=L-2,Ge.className=be.name,qe[x]=Ge):(At(qe,x,Oe),qe[x].overloadTable[L-2]=Ge),he([],xe,at=>{var ft=Ke(Oe,at,be,J,ee,de);return qe[x].overloadTable===void 0?(ft.argCount=L-2,qe[x]=ft):qe[x].overloadTable[L-2]=ft,[]}),[]})},Ot=function(v,x,L){v>>>=0,x>>>=0,v=ye(v),he([],[x],F=>(F=F[0],t[v]=F.fromWireType(L),[]))},Yt=[],Bt=[0,1,,1,null,1,!0,1,!1,1];function Lt(v){v>>>=0,v>9&&--Bt[v+1]===0&&(Bt[v]=void 0,Yt.push(v))}var Et={toValue:v=>(v||Ee(`Cannot use deleted val. handle = ${v}`),Bt[v]),toHandle:v=>{switch(v){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const x=Yt.pop()||Bt.length;return Bt[x]=v,Bt[x+1]=1,x}}}},Ze={name:"emscripten::val",fromWireType:v=>{var x=Et.toValue(v);return Lt(v),x},toWireType:(v,x)=>Et.toHandle(x),readValueFromPointer:mt,destructorFunction:null};function Pn(v){return v>>>=0,pe(v,Ze)}var wt=(v,x,L)=>{switch(x){case 1:return L?function(F){return this.fromWireType(y[F>>>0])}:function(F){return this.fromWireType(C[F>>>0])};case 2:return L?function(F){return this.fromWireType(T[F>>>1>>>0])}:function(F){return this.fromWireType(I[F>>>1>>>0])};case 4:return L?function(F){return this.fromWireType(S[F>>>2>>>0])}:function(F){return this.fromWireType(A[F>>>2>>>0])};default:throw new TypeError(`invalid integer width (${x}): ${v}`)}};function Vn(v){return v===0?"object":v===1?"number":"string"}function Zn(v,x,L,F,H){v>>>=0,x>>>=0,L>>>=0,x=ye(x);const J=Vn(H);switch(J){case"object":{let ge=function(){};ge.values={},pe(v,{name:x,constructor:ge,valueType:J,fromWireType:function(xe){return this.constructor.values[xe]},toWireType:(xe,be)=>be.value,readValueFromPointer:wt(x,L,F),destructorFunction:null}),Ne(x,ge);break}case"number":{var ee={};pe(v,{name:x,keysMap:ee,valueType:J,fromWireType:ge=>ge,toWireType:(ge,xe)=>xe,readValueFromPointer:wt(x,L,F),destructorFunction:null}),Ne(x,ee),delete t[x].argCount;break}case"string":{var Q={},de={},ee={};pe(v,{name:x,valuesMap:Q,reverseMap:de,keysMap:ee,valueType:J,fromWireType:function(xe){return this.reverseMap[xe]},toWireType:function(xe,be){return this.valuesMap[be]},readValueFromPointer:wt(x,L,F),destructorFunction:null}),Ne(x,ee),delete t[x].argCount;break}}}var pi=(v,x)=>{var L=U[v];return L===void 0&&Ee(`${x} has unknown type ${re(v)}`),L};function Wi(v,x,L){v>>>=0,x>>>=0;var F=pi(v,"enum");switch(x=ye(x),F.valueType){case"object":{var H=F.constructor,J=Object.create(F.constructor.prototype,{value:{value:L},constructor:{value:rt(`${F.name}_${x}`,function(){})}});H.values[L]=J,H[x]=J;break}case"number":{F.keysMap[x]=L;break}case"string":{F.valuesMap[x]=L,F.reverseMap[L]=x,F.keysMap[x]=x;break}}}var Vt=(v,x)=>{switch(x){case 4:return function(L){return this.fromWireType($[L>>>2>>>0])};case 8:return function(L){return this.fromWireType(R[L>>>3>>>0])};default:throw new TypeError(`invalid float width (${x}): ${v}`)}},un=function(v,x,L){v>>>=0,x>>>=0,L>>>=0,x=ye(x),pe(v,{name:x,fromWireType:F=>F,toWireType:(F,H)=>H,readValueFromPointer:Vt(x,L),destructorFunction:null})};function mi(v,x,L,F,H,J,ee,Q){v>>>=0,L>>>=0,F>>>=0,H>>>=0,J>>>=0;var de=Le(x,L);v=ye(v),v=gt(v),H=D(F,H,ee),Ne(v,function(){te(`Cannot call ${v} due to unbound types`,de)},x-1),he([],de,ge=>{var xe=[ge[0],null].concat(ge.slice(1));return Ys(v,Ke(v,xe,null,H,J,ee),x-1),[]})}var an=function(v,x,L,F,H){v>>>=0,x>>>=0,L>>>=0,x=ye(x);const J=F===0;let ee=de=>de;if(J){var Q=32-8*L;ee=de=>de<<Q>>>Q,H=ee(H)}pe(v,{name:x,fromWireType:ee,toWireType:(de,ge)=>ge,readValueFromPointer:we(x,L,F!==0),destructorFunction:null})},gi=(v,x,L)=>{const F=(H,J)=>{let ee=0;return{next(){if(ee>=H)return{done:!0};const Q=ee;return ee++,{value:J(Q),done:!1}},[Symbol.iterator](){return this}}};v[Symbol.iterator]||(v[Symbol.iterator]=function(){const H=this[x]();return F(H,J=>this[L](J))})},Xi=function(v,x,L,F){v>>>=0,x>>>=0,L>>>=0,F>>>=0,L=ye(L),F=ye(F),he([],[v,x],H=>{const J=H[0];return gi(J.registeredClass.instancePrototype,L,F),[]})};function js(v,x,L){v>>>=0,L>>>=0;var F=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],H=F[x];function J(ee){var Q=A[ee>>>2>>>0],de=A[ee+4>>>2>>>0];return new H(y.buffer,de,Q)}L=ye(L),pe(v,{name:L,fromWireType:J,readValueFromPointer:J},{ignoreDuplicateRegistrations:!0})}var ah=Object.assign({optional:!0},Ze);function oh(v,x){v>>>=0,pe(v,ah)}var lh=(v,x,L,F)=>{if(L>>>=0,!(F>0))return 0;for(var H=L,J=L+F-1,ee=0;ee<v.length;++ee){var Q=v.codePointAt(ee);if(Q<=127){if(L>=J)break;x[L++>>>0]=Q}else if(Q<=2047){if(L+1>=J)break;x[L++>>>0]=192|Q>>6,x[L++>>>0]=128|Q&63}else if(Q<=65535){if(L+2>=J)break;x[L++>>>0]=224|Q>>12,x[L++>>>0]=128|Q>>6&63,x[L++>>>0]=128|Q&63}else{if(L+3>=J)break;x[L++>>>0]=240|Q>>18,x[L++>>>0]=128|Q>>12&63,x[L++>>>0]=128|Q>>6&63,x[L++>>>0]=128|Q&63,ee++}}return x[L>>>0]=0,L-H},ch=(v,x,L)=>lh(v,C,x,L),uh=v=>{for(var x=0,L=0;L<v.length;++L){var F=v.charCodeAt(L);F<=127?x++:F<=2047?x+=2:F>=55296&&F<=57343?(x+=4,++L):x+=3}return x},Rc=globalThis.TextDecoder&&new TextDecoder,Pc=(v,x,L,F)=>{var H=x+L;if(F)return H;for(;v[x]&&!(x>=H);)++x;return x},dh=(v,x=0,L,F)=>{x>>>=0;var H=Pc(v,x,L,F);if(H-x>16&&v.buffer&&Rc)return Rc.decode(v.subarray(x,H));for(var J="";x<H;){var ee=v[x++];if(!(ee&128)){J+=String.fromCharCode(ee);continue}var Q=v[x++]&63;if((ee&224)==192){J+=String.fromCharCode((ee&31)<<6|Q);continue}var de=v[x++]&63;if((ee&240)==224?ee=(ee&15)<<12|Q<<6|de:ee=(ee&7)<<18|Q<<12|de<<6|v[x++]&63,ee<65536)J+=String.fromCharCode(ee);else{var ge=ee-65536;J+=String.fromCharCode(55296|ge>>10,56320|ge&1023)}}return J},hh=(v,x,L)=>(v>>>=0,v?dh(C,v,x,L):"");function fh(v,x){v>>>=0,x>>>=0,x=ye(x),pe(v,{name:x,fromWireType(L){var F=A[L>>>2>>>0],H=L+4,J;return J=hh(H,F,!0),$i(L),J},toWireType(L,F){F instanceof ArrayBuffer&&(F=new Uint8Array(F));var H,J=typeof F=="string";J||ArrayBuffer.isView(F)&&F.BYTES_PER_ELEMENT==1||Ee("Cannot pass non-string to std::string"),J?H=uh(F):H=F.length;var ee=lo(4+H+1),Q=ee+4;return A[ee>>>2>>>0]=H,J?ch(F,Q,H+1):C.set(F,Q>>>0),L!==null&&L.push($i,ee),ee},readValueFromPointer:mt,destructorFunction(L){$i(L)}})}var Dc=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,ph=(v,x,L)=>{var F=v>>>1,H=Pc(I,F,x/2,L);if(H-F>16&&Dc)return Dc.decode(I.subarray(F>>>0,H>>>0));for(var J="",ee=F;ee<H;++ee){var Q=I[ee>>>0];J+=String.fromCharCode(Q)}return J},mh=(v,x,L)=>{if(L??(L=2147483647),L<2)return 0;L-=2;for(var F=x,H=L<v.length*2?L/2:v.length,J=0;J<H;++J){var ee=v.charCodeAt(J);T[x>>>1>>>0]=ee,x+=2}return T[x>>>1>>>0]=0,x-F},gh=v=>v.length*2,_h=(v,x,L)=>{for(var F="",H=v>>>2,J=0;!(J>=x/4);J++){var ee=A[H+J>>>0];if(!ee&&!L)break;F+=String.fromCodePoint(ee)}return F},vh=(v,x,L)=>{if(x>>>=0,L??(L=2147483647),L<4)return 0;for(var F=x,H=F+L-4,J=0;J<v.length;++J){var ee=v.codePointAt(J);if(ee>65535&&J++,S[x>>>2>>>0]=ee,x+=4,x+4>H)break}return S[x>>>2>>>0]=0,x-F},xh=v=>{for(var x=0,L=0;L<v.length;++L){var F=v.codePointAt(L);F>65535&&L++,x+=4}return x};function Mh(v,x,L){v>>>=0,x>>>=0,L>>>=0,L=ye(L);var F,H,J;x===2?(F=ph,H=mh,J=gh):(F=_h,H=vh,J=xh),pe(v,{name:L,fromWireType:ee=>{var Q=A[ee>>>2>>>0],de=F(ee+4,Q*x,!0);return $i(ee),de},toWireType:(ee,Q)=>{typeof Q!="string"&&Ee(`Cannot pass non-string to C++ string type ${L}`);var de=J(Q),ge=lo(4+de+x);return A[ge>>>2>>>0]=de/x,H(Q,ge+4,de+x),ee!==null&&ee.push($i,ge),ge},readValueFromPointer:mt,destructorFunction(ee){$i(ee)}})}function Sh(v,x,L,F,H,J){v>>>=0,x>>>=0,L>>>=0,F>>>=0,H>>>=0,J>>>=0,Nt[v]={name:ye(x),rawConstructor:D(L,F),rawDestructor:D(H,J),fields:[]}}function yh(v,x,L,F,H,J,ee,Q,de,ge){v>>>=0,x>>>=0,L>>>=0,F>>>=0,H>>>=0,J>>>=0,ee>>>=0,Q>>>=0,de>>>=0,ge>>>=0,Nt[v].fields.push({fieldName:ye(x),getterReturnType:L,getter:D(F,H),getterContext:J,setterArgumentType:ee,setter:D(Q,de),setterContext:ge})}var bh=function(v,x){v>>>=0,x>>>=0,x=ye(x),pe(v,{isVoid:!0,name:x,fromWireType:()=>{},toWireType:(L,F)=>{}})};function Eh(v,x){v>>>=0,x>>>=0,v=Et.toValue(v),x=Et.toValue(x),v.set(x)}var so=[],wh=v=>{var x=so.length;return so.push(v),x},Th=(v,x)=>{for(var L=new Array(v),F=0;F<v;++F)L[F]=pi(A[x+F*4>>>2>>>0],`parameter ${F}`);return L},Ah=(v,x,L)=>{var F=[],H=v(F,L);return F.length&&(A[x>>>2>>>0]=Et.toHandle(F)),H},Ch={},Lc=v=>{var x=Ch[v];return x===void 0?ye(v):x},Rh=function(v,x,L){x>>>=0;var F=8,[H,...J]=Th(v,x),ee=H.toWireType.bind(H),Q=J.map(be=>be.readValueFromPointer.bind(be));v--;var de=new Array(v),ge=(be,Oe,Ge,qe)=>{for(var et=0,at=0;at<v;++at)de[at]=Q[at](qe+et),et+=F;var ft;switch(L){case 0:ft=Et.toValue(be).apply(null,de);break;case 2:ft=Reflect.construct(Et.toValue(be),de);break;case 3:ft=de[0];break;case 1:ft=Et.toValue(be)[Lc(Oe)](...de);break}return Ah(ee,Ge,ft)},xe=`methodCaller<(${J.map(be=>be.name)}) => ${H.name}>`;return wh(rt(xe,ge))};function Ph(v,x){return v>>>=0,x>>>=0,v=Et.toValue(v),x=Et.toValue(x),v==x}function Dh(v,x){return v>>>=0,x>>>=0,v=Et.toValue(v),x=Et.toValue(x),Et.toHandle(v[x])}function Lh(v){v>>>=0,v>9&&(Bt[v+1]+=1)}function Ih(v,x,L,F,H){return v>>>=0,x>>>=0,L>>>=0,F>>>=0,H>>>=0,so[v](x,L,F,H)}function Fh(v){return v>>>=0,Et.toHandle(Lc(v))}function Uh(){return Et.toHandle({})}function Nh(v){v>>>=0;var x=Et.toValue(v);Mt(x),Lt(v)}function Oh(v,x,L){v>>>=0,x>>>=0,L>>>=0,v=Et.toValue(v),x=Et.toValue(x),L=Et.toValue(L),v[x]=L}var Bh=()=>4294901760,kh=(v,x)=>Math.ceil(v/x)*x,zh=v=>{var x=Zs.buffer.byteLength,L=(v-x+65535)/65536|0;try{return Zs.grow(L),z(),1}catch{}};function Vh(v){v>>>=0;var x=C.length,L=Bh();if(v>L)return!1;for(var F=1;F<=4;F*=2){var H=x*(1+.2/F);H=Math.min(H,v+100663296);var J=Math.min(L,kh(Math.max(v,H),65536)),ee=zh(J);if(ee)return!0}return!1}var Gh=(v,x)=>{if(cr)for(var L=v;L<v+x;L++){var F=Dr(L);F&&cr.set(F,L)}},cr,Hh=v=>(cr||(cr=new WeakMap,Gh(0,vs.length)),cr.get(v)||0),ao=[],Wh=()=>ao.length?ao.pop():vs.grow(1),oo=(v,x)=>vs.set(v,x),Ic=v=>{const x=v.length;return[x%128|128,x>>7,...v]},Xh={i:127,p:127,j:126,f:125,d:124,e:111},Fc=v=>Ic(Array.from(v,x=>{var L=Xh[x];return L})),$h=(v,x)=>{var L=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Ic([1,96,...Fc(x.slice(1)),...Fc(x[0]==="v"?"":x[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),F=new WebAssembly.Module(L),H=new WebAssembly.Instance(F,{e:{f:v}}),J=H.exports.f;return J},Uc=(v,x)=>{var L=Hh(v);if(L)return L;var F=Wh();try{oo(F,v)}catch(J){if(!(J instanceof TypeError))throw J;var H=$h(v,x);oo(F,H)}return cr.set(v,F),F},Nc=v=>{cr.delete(Dr(v)),oo(v,null),ao.push(v)};if(oe(),no(),t.noExitRuntime&&t.noExitRuntime,t.print&&t.print,t.printErr&&(_=t.printErr),t.wasmBinary&&(m=t.wasmBinary),t.arguments&&t.arguments,t.thisProgram&&t.thisProgram,t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Uc,t.removeFunction=Nc;var Oc,lo,$i,Zs,vs;function qh(v){Oc=v.L,lo=v.N,$i=v.O,Zs=v.J,vs=v.M}var Yh={q:It,C:X,l:ce,x:We,F:$e,i:ne,k:dt,a:Qe,I:Ot,D:Pn,A:Zn,z:Wi,w:un,c:mi,j:an,n:Xi,d:js,o:oh,E:fh,s:Mh,m:Sh,h:yh,G:bh,r:Eh,g:Rh,b:Lt,p:Ph,H:Dh,y:Lh,f:Ih,t:Fh,u:Uh,e:Nh,v:Oh,B:Vh};function jh(v){v=Object.assign({},v);var x=F=>H=>F(H)>>>0,L=F=>()=>F()>>>0;return v.L=x(v.L),v.N=x(v.N),v._emscripten_stack_alloc=x(v._emscripten_stack_alloc),v.emscripten_stack_get_current=L(v.emscripten_stack_get_current),v}function Zh(){k();function v(){var x;t.calledRun=!0,!h&&(q(),M==null||M(t),(x=t.onRuntimeInitialized)==null||x.call(t),ie())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),v()},1)):v()}var ur;return ur=await me(),Zh(),V?e=t:e=new Promise((v,x)=>{M=v,b=x}),e}let Wl=null,$o=null;function bx(i){Wl=i}async function Kd(){return $o||($o=(async()=>{const e=await yx(Wl?{locateFile:()=>Wl}:void 0);return e.setup(),e})()),$o}function Ex(i,e,t,n,r=1,s=1e4){const a=new Map,o=[],u=[];let l=0;const d=p=>{const c=i.getX(p)*r,g=i.getY(p)*r,_=i.getZ(p)*r,m=`${Math.round(c*s)},${Math.round(g*s)},${Math.round(_*s)}`;let h=a.get(m);return h===void 0&&(h=o.length/3,a.set(m,h),o.push(c,g,_)),h};for(let p=0;p<n;p++){const c=t+p,g=e?e.getX(c*3):c*3,_=e?e.getX(c*3+1):c*3+1,m=e?e.getX(c*3+2):c*3+2,h=d(g),f=d(_),M=d(m);if(h===f||f===M||M===h)continue;const b=o[h*3],y=o[h*3+1],C=o[h*3+2],T=o[f*3],I=o[f*3+1],S=o[f*3+2],A=o[M*3],$=o[M*3+1],R=o[M*3+2],N=T-b,G=I-y,V=S-C,z=A-b,k=$-y,q=R-C,ie=G*q-V*k,ae=V*z-N*q,fe=N*k-G*z;ie*ie+ae*ae+fe*fe<1e-16||(l+=b*(I*R-S*$)-y*(T*R-S*A)+C*(T*$-I*A),u.push(h,f,M))}if(l<0)for(let p=0;p<u.length;p+=3){const c=u[p+1];u[p+1]=u[p+2],u[p+2]=c}return{vertProperties:new Float32Array(o),triVerts:new Uint32Array(u)}}function wx(i,e,t,n=1){const r=new Map,s=[],a=new Int32Array(t*3),o=[],u=c=>{const g=i.getX(c)*n,_=i.getY(c)*n,m=i.getZ(c)*n,h=`${Math.round(g*1e4)},${Math.round(_*1e4)},${Math.round(m*1e4)}`;let f=r.get(h);return f===void 0&&(f=s.length/3,r.set(h,f),s.push(g,_,m),o.push([])),f};let l=0;for(let c=0;c<t;c++){const g=e?e.getX(c*3):c*3,_=e?e.getX(c*3+1):c*3+1,m=e?e.getX(c*3+2):c*3+2,h=u(g),f=u(_),M=u(m);h===f||f===M||M===h||(a[l*3]=h,a[l*3+1]=f,a[l*3+2]=M,o[h].push(l),o[f].push(l),o[M].push(l),l++)}const d=new Uint8Array(l),p=[];for(let c=0;c<l;c++){if(d[c])continue;const g=[],_=[c];for(d[c]=1;_.length>0;){const b=_.pop();g.push(b);for(let y=0;y<3;y++){const C=o[a[b*3+y]];for(let T=0;T<C.length;T++){const I=C[T];d[I]||(d[I]=1,_.push(I))}}}const m=new Map,h=[],f=[];let M=0;for(let b=0;b<g.length;b++){const y=g[b],C=[0,0,0];for(let ie=0;ie<3;ie++){const ae=a[y*3+ie];let fe=m.get(ae);fe===void 0&&(fe=h.length/3,m.set(ae,fe),h.push(s[ae*3],s[ae*3+1],s[ae*3+2])),C[ie]=fe}const[T,I,S]=C,A=h[T*3],$=h[T*3+1],R=h[T*3+2],N=h[I*3],G=h[I*3+1],V=h[I*3+2],z=h[S*3],k=h[S*3+1],q=h[S*3+2];M+=A*(G*q-V*k)-$*(N*q-V*z)+R*(N*k-G*z),f.push(T,I,S)}if(M<0)for(let b=0;b<f.length;b+=3){const y=f[b+1];f[b+1]=f[b+2],f[b+2]=y}p.push({vertProperties:new Float32Array(h),triVerts:new Uint32Array(f)})}return p}async function Tx(i,e={}){var f;const{scale:t=1}=e,n=i.getAttribute("position");if(!n)return{geometry:i,fused:!1,reason:"missing-position"};const r=i.getIndex(),s=Math.floor(r?r.count/3:n.count/3);if(s===0)return{geometry:i,fused:!1,reason:"empty"};let a=null;const o=(f=i.userData)==null?void 0:f.partRanges;if(Array.isArray(o)&&o.length>0&&o.reduce((b,y)=>b+y.triCount,0)===s){if(o.length===1)return{geometry:i,fused:!1,reason:"single-part"};a=o.map(b=>({type:"range",startTri:b.startTri,triCount:b.triCount}))}let u=null;if(!a){if(u=wx(n,r,s,t),u.length<=1)return{geometry:i,fused:!1,reason:"single-component"};a=u.map(M=>({type:"data",data:M}))}const l=performance.now(),d=await Kd(),{Manifold:p,Mesh:c}=d,g=M=>{const b=M.type==="range"?[1e4,1e5]:[null];let y=null;for(const C of b){const T=M.type==="range"?Ex(n,r,M.startTri,M.triCount,t,C):M.data;if(y=T,T.triVerts.length===0)return{manifold:null,data:T};try{const I=new c({numProp:3,vertProperties:T.vertProperties,triVerts:T.triVerts});I.merge();const S=new p(I);if(S.status()==="NoError"&&S.numTri()>0)return{manifold:S,data:T};S.delete()}catch{}}return{manifold:null,data:y}},_=[],m=[];let h=null;try{for(const S of a){const{manifold:A,data:$}=g(S);A?_.push(A):$&&$.triVerts.length>0&&m.push($)}if(_.length<=1)return{geometry:i,fused:!1,reason:"insufficient-manifold-parts"};if(h=p.union(_),h.status()!=="NoError"||h.numTri()===0)throw new Error(`Boolean union failed (${h.status()})`);const M=h.getMesh(),b=new Float32Array(M.vertProperties.length);b.set(M.vertProperties);const y=new Uint32Array(M.triVerts.length);y.set(M.triVerts);let C=b,T=y;if(m.length>0){let S=b.length/3,A=y.length;for(const N of m)S+=N.vertProperties.length/3,A+=N.triVerts.length;C=new Float32Array(S*3),T=new Uint32Array(A),C.set(b,0),T.set(y,0);let $=b.length/3,R=y.length;for(const N of m){C.set(N.vertProperties,$*3);for(let G=0;G<N.triVerts.length;G++)T[R+G]=N.triVerts[G]+$;$+=N.vertProperties.length/3,R+=N.triVerts.length}}const I=new Kt;return I.setAttribute("position",new ln(C,3)),I.setIndex(new ln(T,1)),I.computeVertexNormals(),I.computeBoundingBox(),I.computeBoundingSphere(),{geometry:I,fused:!0,partial:m.length>0,inputParts:_.length,fallbackParts:m.length,outputTriCount:T.length/3,outputGenus:m.length===0?h.genus():null,elapsedMs:performance.now()-l}}catch(M){return console.warn("[Ring Foundry] Manifold boolean union skipped, exporting original mesh:",M),{geometry:i,fused:!1,reason:(M==null?void 0:M.message)||"union-error"}}finally{for(const M of _)try{M.delete()}catch{}if(h)try{h.delete()}catch{}}}bx(vx);const Ax="2.1.4",Jd="8a817e9",Cx="2026-12-24",Xl=`v${Ax}`,Ea=`${Xl} (${Jd})`,Ui={bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5},Yr={widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4},P={mode:"creator",creator:{useCustomDiameter:!1,usSize:9,customDiameterMm:18.95,alloyId:"silver925",shrinkagePct:1.8,profile:"comfort",bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5,signetShape:"oval",signetFaceWidthMm:12,signetTopThicknessMm:4.4,patternMode:"full",printOrientation:"flat",includeSprue:!1,includeVents:!1,sprueStyle:"cylinder",autoSprueDiameter:!0,sprueDiameterMm:vc(Ui.bandWidthMm,Ui.bottomTaperPct),sprueLengthMm:14},pendant:{shape:"coin",profile:"flat_bevel",bailStyle:"solid_tab",bailHoleDiamMm:3.6,bailRotate90:!1,widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4,alloyId:"silver925",shrinkagePct:1.8,includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueDiameterMm:2,sprueLengthMm:14,printOrientation:"flat",includeVents:!1},flask:{shape:"rect",lengthIn:4.25,widthIn:2.75,diameterIn:2.5,rotated:!1,safeMarginMm:12,showFlask:!0},viewer:{files:[],activeFileId:null,deform:{forcedBoreAxis:"auto",showBoreGuide:!0,sizeTouched:!1,targetUsSize:9,shrinkPct:0,widthScalePct:100,wallDeltaMm:0,bottomTaperPct:0,flipTopBottom:!1,comfortFitMm:0,draftDeg:0},includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueSide:"-y",sprueDiameterMm:2,sprueLengthMm:14,sprueEmbedMm:1.2,standOnSprueBase:!0,includeVents:!1,clipAxis:"off",clipFraction:.5},viewport:{materialPreset:"flat",pullAxis:"z",wireframe:!1,showPartingPlane:!1,showGrid:!0}},j=i=>document.getElementById(i),E={workspace:j("workspace"),mobileExpand3dBtn:j("mobile-expand-3d-btn"),mobileDrawerTabs:j("mobile-drawer-tabs"),tabCreator:j("tab-creator"),tabPendant:j("tab-pendant"),tabViewer:j("tab-viewer"),panelCreator:j("panel-creator"),panelPendant:j("panel-pendant"),panelViewer:j("panel-viewer"),globalStlInput:j("global-stl-input"),viewerStlInput:j("viewer-stl-input"),emptyStlInput:j("empty-stl-input"),headerExportBtn:j("header-export-btn"),noSprueModal:j("nosprue-modal"),noSprueAddBtn:j("nosprue-add-btn"),noSprueExportAnywayBtn:j("nosprue-export-anyway-btn"),noSprueCancelBtn:j("nosprue-cancel-btn"),channelSwitchModal:j("channel-switch-modal"),channelCancelBtn:j("channel-cancel-btn"),customDiamToggle:j("custom-diam-toggle"),usSizeControls:j("us-size-controls"),customDiamControls:j("custom-diam-controls"),usSizeSlider:j("us-size-slider"),usSizeReadout:j("us-size-readout"),customDiamInput:j("custom-diam-input"),convDiam:j("conv-diam"),convEu:j("conv-eu"),convUk:j("conv-uk"),printedDiamBadge:j("printed-diam-badge"),alloyPreset:j("alloy-preset"),shrinkageSlider:j("shrinkage-slider"),shrinkageReadout:j("shrinkage-readout"),alloyNote:j("alloy-note"),profileGrid:j("profile-grid"),profileDesc:j("profile-desc"),signetOptions:j("signet-options"),signetShapeGrid:j("signet-shape-grid"),signetShapeDesc:j("signet-shape-desc"),signetFaceWidth:j("signet-face-width"),signetFaceWidthVal:j("signet-face-width-val"),signetTopThick:j("signet-top-thick"),signetTopThickVal:j("signet-top-thick-val"),bandWidth:j("band-width"),bandWidthVal:j("band-width-val"),bottomTaper:j("bottom-taper"),bottomTaperVal:j("bottom-taper-val"),wallThick:j("wall-thick"),wallThickVal:j("wall-thick-val"),thinWallWarn:j("thin-wall-warn"),comfortFit:j("comfort-fit"),comfortFitVal:j("comfort-fit-val"),edgeRound:j("edge-round"),edgeRoundVal:j("edge-round-val"),draftAngle:j("draft-angle"),draftAngleVal:j("draft-angle-val"),resetDimsBtn:j("reset-dims-btn"),patternModeGroup:j("pattern-mode-group"),splitModeHint:j("split-mode-hint"),orientationGroup:j("orientation-group"),orientationHint:j("orientation-hint"),includeSprue:j("include-sprue"),includeVents:j("include-vents"),sprueOptions:j("sprue-options"),sprueAutoDiam:j("sprue-auto-diam"),sprueDiam:j("sprue-diam"),sprueDiamVal:j("sprue-diam-val"),sprueLen:j("sprue-len"),sprueLenVal:j("sprue-len-val"),creatorExportBtn:j("creator-export-btn"),sendToViewerBtn:j("send-to-viewer-btn"),exportFilenamePreview:j("export-filename-preview"),pendantShapeGrid:j("pendant-shape-grid"),pendantShapeDesc:j("pendant-shape-desc"),pendantProfileGrid:j("pendant-profile-grid"),pendantProfileDesc:j("pendant-profile-desc"),pendantBailGroup:j("pendant-bail-group"),pendantBailDesc:j("pendant-bail-desc"),pendantBailSizeWrap:j("pendant-bail-size-wrap"),pendantBailHole:j("pendant-bail-hole"),pendantBailHoleVal:j("pendant-bail-hole-val"),pendantBailRotate90:j("pendant-bail-rotate90"),pendantResetDimsBtn:j("pendant-reset-dims-btn"),pendantWidth:j("pendant-width"),pendantWidthVal:j("pendant-width-val"),pendantHeight:j("pendant-height"),pendantHeightVal:j("pendant-height-val"),pendantThick:j("pendant-thick"),pendantThickVal:j("pendant-thick-val"),pendantThinWarn:j("pendant-thin-warn"),pendantBevel:j("pendant-bevel"),pendantBevelVal:j("pendant-bevel-val"),pendantDraft:j("pendant-draft"),pendantDraftVal:j("pendant-draft-val"),pendantAlloyPreset:j("pendant-alloy-preset"),pendantShrinkSlider:j("pendant-shrink-slider"),pendantShrinkVal:j("pendant-shrink-val"),pendantIncludeSprue:j("pendant-include-sprue"),pendantSprueOptions:j("pendant-sprue-options"),pendantSprueDiam:j("pendant-sprue-diam"),pendantSprueDiamVal:j("pendant-sprue-diam-val"),pendantSprueLen:j("pendant-sprue-len"),pendantSprueLenVal:j("pendant-sprue-len-val"),pendantSprueUpright:j("pendant-sprue-upright"),pendantIncludeVents:j("pendant-include-vents"),pendantExportBtn:j("pendant-export-btn"),pendantToViewerBtn:j("pendant-to-viewer-btn"),pendantFilenamePreview:j("pendant-filename-preview"),stlDropBox:j("stl-drop-box"),stlFileList:j("stl-file-list"),clipAxisGroup:j("clip-axis-group"),clipSliderWrap:j("clip-slider-wrap"),clipSlider:j("clip-slider"),clipVal:j("clip-val"),viewerLayFlatBtn:j("viewer-lay-flat-btn"),viewerResetAdjBtn:j("viewer-reset-adj-btn"),boreDetectedVal:j("bore-detected-val"),boreAxisGroup:j("bore-axis-group"),showBoreGuide:j("show-bore-guide"),deformUsSize:j("deform-us-size"),deformUsVal:j("deform-us-val"),deformShrinkPct:j("deform-shrink-pct"),deformShrinkVal:j("deform-shrink-val"),deformWidthPct:j("deform-width-pct"),deformWidthVal:j("deform-width-val"),deformWallMm:j("deform-wall-mm"),deformWallVal:j("deform-wall-val"),deformTaperPct:j("deform-taper-pct"),deformTaperVal:j("deform-taper-val"),deformFlipTop:j("deform-flip-top"),deformComfortMm:j("deform-comfort-mm"),deformComfortVal:j("deform-comfort-val"),deformDraftDeg:j("deform-draft-deg"),deformDraftVal:j("deform-draft-val"),viewerSprueDetectedBanner:j("viewer-sprue-detected-banner"),viewerSprueDetectedMsg:j("viewer-sprue-detected-msg"),viewerSprueOverride:j("viewer-sprue-override"),viewerSprueToggleRow:j("viewer-sprue-toggle-row"),viewerIncludeSprue:j("viewer-include-sprue"),viewerSprueOptions:j("viewer-sprue-options"),viewerSprueSideGroup:j("viewer-sprue-side-group"),viewerSprueDiam:j("viewer-sprue-diam"),viewerSprueDiamVal:j("viewer-sprue-diam-val"),viewerSprueLen:j("viewer-sprue-len"),viewerSprueLenVal:j("viewer-sprue-len-val"),viewerSprueEmbed:j("viewer-sprue-embed"),viewerSprueEmbedVal:j("viewer-sprue-embed-val"),viewerStandOnSprue:j("viewer-stand-on-sprue"),viewerIncludeVents:j("viewer-include-vents"),viewerExportBtn:j("viewer-export-btn"),viewportWrap:j("viewport-wrap"),viewport:j("viewport"),navLegend:j("nav-legend"),navLegendText:j("nav-legend-text"),navLegendClose:j("nav-legend-close"),qnavZoomIn:j("qnav-zoom-in"),qnavZoomOut:j("qnav-zoom-out"),qnavCenter:j("qnav-center"),qnavSpin:j("qnav-spin"),qnavHelp:j("qnav-help"),dragOverlay:j("drag-overlay"),draftLegend:j("draft-legend"),pullAxisGroup:j("pull-axis-group"),viewerEmptyState:j("viewer-empty-state"),loadPatternIntoViewer:j("load-pattern-into-viewer"),materialGroup:j("material-group"),toggleWireframe:j("toggle-wireframe"),toggleParting:j("toggle-parting"),toggleFlask:j("toggle-flask"),toggleGrid:j("toggle-grid"),cameraGroup:j("camera-group"),flaskFitBadge:j("flask-fit-badge"),flaskShapeGroup:j("flask-shape-group"),flaskRectInputs:j("flask-rect-inputs"),flaskRoundInputs:j("flask-round-inputs"),flaskLenIn:j("flask-len-in"),flaskWidIn:j("flask-wid-in"),flaskDiamIn:j("flask-diam-in"),flaskDiamMmVal:j("flask-diam-mm-val"),flaskMmReadout:j("flask-mm-readout"),flaskRotateBtn:j("flask-rotate-btn"),activeSourceBadge:j("active-source-badge"),statX:j("stat-x"),statY:j("stat-y"),statZ:j("stat-z"),statVol:j("stat-vol"),statTris:j("stat-tris"),statNormals:j("stat-normals"),weightNote:j("weight-note"),weightPieceCol:j("weight-piece-col"),weightTbody:j("weight-tbody"),foundryChecklist:j("foundry-checklist")},ci=new Pd,yn=new qn(40,1,.1,2e3);yn.position.set(34,30,38);const Jn=new Fv({antialias:!0,alpha:!0});Jn.setPixelRatio(Math.min(window.devicePixelRatio,2));Jn.toneMapping=jl;Jn.toneMappingExposure=1.15;Jn.localClippingEnabled=!0;E.viewport.appendChild(Jn.domElement);const Rx=new Bl(Jn),ud=Rx.fromScene(new jv,.04).texture;ci.environment=null;const La=new Fp(14477045,2501690,.45);ci.add(La);const ks=new mc(16774890,1.85);ks.position.set(45,70,50);ci.add(ks);const zs=new mc(12177653,.85);zs.position.set(-55,25,-40);ci.add(zs);const Vs=new mc(16172924,.65);Vs.position.set(0,-35,-50);ci.add(Vs);const Mc=()=>window.matchMedia("(max-width: 900px)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0,Ct=new Nv(yn,Jn.domElement);Ct.enableDamping=!0;Ct.dampingFactor=.08;Ct.rotateSpeed=Mc()?.72:.9;Ct.zoomSpeed=.95;Ct.panSpeed=.85;Ct.enablePan=!Mc();Ct.zoomToCursor=!1;Ct.minDistance=8;Ct.maxDistance=400;Ct.autoRotate=!1;Ct.autoRotateSpeed=2;Ct.touches={ONE:ir.ROTATE,TWO:ir.DOLLY_PAN};Ct.target.set(0,3,0);let za=!1;function Ns(){const i=P.viewport.materialPreset==="draft",e=!za&&!i,t=Mc();Ct.enablePan=!t,Ct.rotateSpeed=t?.72:.9,E.navLegend.classList.toggle("hidden",!e),E.qnavHelp.classList.toggle("hidden",!za||i),E.navLegendText.textContent=t?"1-finger: Rotate · 2-finger pinch: Zoom · Double-tap: Center":"Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Double-click: Center"}const Sc=new rr,Px=new kd(140,14,4937064,2633533),Qd=new kd(140,140,2106931,1843242);Qd.position.y=-.02;Sc.add(Px,Qd);ci.add(Sc);const _s=new rr;_s.rotation.x=-Math.PI/2;ci.add(_s);const ni=new rr;_s.add(ni);function Ia(){var d,p;for(;ni.children.length;){const c=ni.children.pop();(d=c.geometry)==null||d.dispose(),(p=c.material)==null||p.dispose()}ni.visible=P.flask.showFlask;const i=P.flask.safeMarginMm,e=P.flask.shape==="round";if(E.flaskRectInputs.classList.toggle("hidden",e),E.flaskRoundInputs.classList.toggle("hidden",!e),E.flaskRotateBtn.classList.toggle("hidden",e),e){const c=Math.max(25,(Number(P.flask.diameterIn)||2.5)*25.4),g=c*.5,_=Math.max(4,g-i),m=(f,M,b,y=!1)=>{const T=[];for(let $=0;$<=96;$++){const R=$/96*Math.PI*2;T.push(new O(Math.cos(R)*f,Math.sin(R)*f,M))}const I=new Kt().setFromPoints(T),S=y?new vu({color:b,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new ds({color:b,transparent:!0,opacity:.92}),A=new ka(I,S);return y&&A.computeLineDistances(),A};ni.add(m(g,.12,15051084,!1)),ni.add(m(_,.14,3458939,!0));const h=new Xt(new uc(_,72),new wi({color:3458939,transparent:!0,opacity:.04,side:Zt,depthWrite:!1}));h.position.z=.06,ni.add(h),E.flaskDiamMmVal.textContent=`${c.toFixed(1)} mm`,E.flaskMmReadout.textContent=`Ø ${c.toFixed(1)} mm (safe Ø ${(_*2).toFixed(1)} mm)`;return}const t=Math.max(25,(Number(P.flask.lengthIn)||4.25)*25.4),n=Math.max(25,(Number(P.flask.widthIn)||2.75)*25.4),r=P.flask.rotated?t:n,s=P.flask.rotated?n:t,a=(c,g,_,m,h=!1)=>{const f=c*.5,M=g*.5,b=[new O(-f,-M,_),new O(f,-M,_),new O(f,M,_),new O(-f,M,_),new O(-f,-M,_)],y=new Kt().setFromPoints(b),C=h?new vu({color:m,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new ds({color:m,transparent:!0,opacity:.92}),T=new ka(y,C);return h&&T.computeLineDistances(),T};ni.add(a(r,s,.12,15051084,!1));const o=Math.max(4,r-i*2),u=Math.max(4,s-i*2);ni.add(a(o,u,.14,3458939,!0));const l=new Xt(new ms(o,u),new wi({color:3458939,transparent:!0,opacity:.04,side:Zt,depthWrite:!1}));l.position.z=.06,ni.add(l),E.flaskMmReadout.textContent=`${r.toFixed(1)} × ${s.toFixed(1)} mm (${i} mm safe wall)`}const Bn=new rr;_s.add(Bn);const wa=new Ni(new O(0,-1,0),1e3),nr=[],Dx=new ms(60,60),Lx=new wi({color:15051084,transparent:!0,opacity:.16,side:Zt,depthWrite:!1}),ii=new Xt(Dx,Lx);ii.visible=!1;_s.add(ii);const dd={flat:new Oi({color:13358046,metalness:.08,roughness:.62,flatShading:!0,side:Zt}),satin:new Oi({color:15002095,metalness:.82,roughness:.36,envMapIntensity:.38,side:Zt}),silver:new Oi({color:15265008,metalness:.94,roughness:.17,side:Zt}),gold:new Oi({color:15713115,metalness:.95,roughness:.16,side:Zt}),bronze:new Oi({color:13207630,metalness:.91,roughness:.23,side:Zt}),pla:new Oi({color:5215689,metalness:.06,roughness:.52,side:Zt})},Va=_x({pullAxis:new O(0,0,1),partingPlaneCoord:0,minDraftDeg:1.5});let as=null,ar=null,xr=null,Bi=null,kn=null,si=null,Qi=null,ri=null;const Zr=new Oi({color:15047500,metalness:.72,roughness:.28,side:Zt});function Ix(i){i==="flat"||i==="pla"?(ci.environment=null,La.intensity=.45,ks.intensity=1.85,zs.intensity=.85,Vs.intensity=.65):i==="satin"?(ci.environment=ud,La.intensity=.25,ks.intensity=1.35,zs.intensity=.55,Vs.intensity=.45):(ci.environment=ud,La.intensity=0,ks.intensity=1.35,zs.intensity=.55,Vs.intensity=.45);const e=i==="flat";Zr.flatShading!==e&&(Zr.flatShading=e,Zr.metalness=e?.12:.72,Zr.roughness=e?.58:.28,Zr.needsUpdate=!0)}function Fx(){const i=P.viewport.materialPreset;Ix(i);const e=i==="draft"?Va:dd[i]||dd.flat;return e.clippingPlanes=nr,e.needsUpdate=!0,e}function jn(){return P.viewer.files.find(i=>i.id===P.viewer.activeFileId)||null}function eh(i){const e=P.viewer.deform;return!e.sizeTouched&&e.shrinkPct===0?i.innerDiameterMm:(e.sizeTouched?Za(e.targetUsSize):i.innerDiameterMm)*qs(e.shrinkPct)}function eo(){xr&&(xr.dispose(),xr=null);const i=jn();if(!i)return;const e=P.viewer.deform;if(!e.sizeTouched&&e.shrinkPct===0&&e.widthScalePct===100&&e.wallDeltaMm===0&&e.bottomTaperPct===0&&e.comfortFitMm===0&&e.draftDeg===0){xr=i.geometry.clone();return}const n=eh(i.boreInfo);xr=dx(i.geometry,i.boreInfo,{targetInnerDiamMm:n,widthScalePct:e.widthScalePct,wallDeltaMm:e.wallDeltaMm,bottomTaperPct:e.bottomTaperPct,comfortFitMm:e.comfortFitMm,draftDeg:e.draftDeg,flipTopBottom:e.flipTopBottom})}function Qr(){if(P.mode==="creator")return{geometry:as,scale:1};if(P.mode==="pendant")return{geometry:ar,scale:1};const i=jn();return i?(xr||eo(),{geometry:xr||i.geometry,scale:1}):{geometry:null,scale:1}}function fn(i=!1){kn&&(Bn.remove(kn),kn=null),si&&(Bn.remove(si),si=null),Bi&&(Bi.dispose(),Bi=null),ri&&(Bn.remove(ri),ri.geometry.dispose(),ri.material.dispose(),ri=null),Qi&&(Bn.remove(Qi),Qi.geometry.dispose(),Qi.material.dispose(),Qi=null),Bn.position.set(0,0,0),Bn.quaternion.identity();const{geometry:e,scale:t}=Qr();if(E.viewerEmptyState.classList.toggle("hidden",!(P.mode==="viewer"&&!e)),!e){es(null,1);return}const n=Fx();if(kn=new Xt(e,n),kn.scale.setScalar(t),Bn.add(kn),P.mode==="viewer"&&P.viewer.includeSprue){Bi=Zd(e,t,{attachSide:P.viewer.sprueSide,sprueStyle:P.viewer.sprueStyle,sprueDiameterMm:P.viewer.sprueDiameterMm,sprueLengthMm:P.viewer.sprueLengthMm,embedMm:P.viewer.sprueEmbedMm,includeVents:P.viewer.includeVents});const r=P.viewport.materialPreset==="draft"?Va:Zr;r.clippingPlanes=nr,r.needsUpdate=!0,si=new Xt(Bi,r),Bn.add(si),P.viewer.standOnSprueBase&&Bn.quaternion.copy(xc(P.viewer.sprueSide)),Bn.updateMatrixWorld(!0);const s=new Ht().copy(_s.matrixWorld).invert(),a=new Ti;for(const l of[kn,si]){l.geometry.computeBoundingBox();const d=l.geometry.boundingBox.clone(),p=new Ht().multiplyMatrices(s,l.matrixWorld);d.applyMatrix4(p),a.union(d)}const o=.5*(a.min.x+a.max.x),u=.5*(a.min.y+a.max.y);Bn.position.set(-o,-u,-a.min.z)}if(P.viewport.wireframe){const r=new wi({color:724242,wireframe:!0,transparent:!0,opacity:.35,clippingPlanes:nr});ri=new Xt(e.clone(),r),ri.scale.setScalar(t*1.001),Bn.add(ri)}if(P.mode==="viewer"&&P.viewer.deform.showBoreGuide){const r=jn();if(r!=null&&r.boreInfo){const s=e.userData.boreCenter||r.boreInfo.center,a=e.userData.boreRadius||r.boreInfo.innerRadiusMm,{uVec:o,vVec:u}=r.boreInfo.basis,l=[],d=72;for(let g=0;g<d;g++){const _=g/d*Math.PI*2;l.push(s.clone().addScaledVector(o,Math.cos(_)*a).addScaledVector(u,Math.sin(_)*a))}const p=new Kt().setFromPoints(l),c=new ds({color:r.boreInfo.detected?3458939:15772984,transparent:!0,opacity:.85,depthTest:!1});Qi=new Mp(p,c),Qi.renderOrder=950,Bn.add(Qi)}}th(e,t),$l(),es(e,t),i?Kr():nh()}function th(i,e){i.computeBoundingBox();const t=i.boundingBox,n=(t.max.x-t.min.x)*e,r=(t.max.y-t.min.y)*e,s=(t.max.z-t.min.z)*e,a=Math.max(n,r,s,24),o=P.viewport.pullAxis;let u=new O(0,0,1),l=0;o==="z"?(u.set(0,0,1),l=P.mode==="creator"&&P.creator.patternMode!=="full"||P.mode==="pendant"&&P.pendant.profile!=="double_sided"?t.min.z:.5*(t.min.z+t.max.z),ii.rotation.set(0,0,0),ii.position.set(.5*(t.min.x+t.max.x)*e,.5*(t.min.y+t.max.y)*e,l*e)):o==="y"?(u.set(0,1,0),l=.5*(t.min.y+t.max.y),ii.rotation.set(Math.PI/2,0,0),ii.position.set(.5*(t.min.x+t.max.x)*e,l*e,.5*(t.min.z+t.max.z)*e)):(u.set(1,0,0),l=.5*(t.min.x+t.max.x),ii.rotation.set(0,Math.PI/2,0),ii.position.set(l*e,.5*(t.min.y+t.max.y)*e,.5*(t.min.z+t.max.z)*e)),ii.scale.setScalar(a*1.45/60),ii.visible=P.viewport.showPartingPlane,Va.uniforms.uPullAxis.value.copy(u),Va.uniforms.uPartingCoord.value=l}function $l(){if(nr.length=0,P.mode==="viewer"&&P.viewer.clipAxis!=="off"&&kn){const i=new Ti().setFromObject(kn),e=P.viewer.clipFraction;if(P.viewer.clipAxis==="z"){const t=br.lerp(i.min.y,i.max.y,e);wa.set(new O(0,-1,0),t)}else if(P.viewer.clipAxis==="x"){const t=br.lerp(i.min.x,i.max.x,e);wa.set(new O(-1,0,0),t)}else if(P.viewer.clipAxis==="y"){const t=br.lerp(i.max.z,i.min.z,e);wa.set(new O(0,0,1),-t)}nr.push(wa)}kn&&(kn.material.clippingPlanes=nr,kn.material.needsUpdate=!0),si&&(si.material.clippingPlanes=nr,si.material.needsUpdate=!0),ri&&(ri.material.clippingPlanes=nr,ri.material.needsUpdate=!0)}function yc(){if(!kn)return null;const i=new Ti().setFromObject(kn);si&&i.expandByObject(si);const e=i.getBoundingSphere(new Cr),t=i.getSize(new O),n=i.getCenter(new O);return{worldBox:i,sphere:e,size:t,center:n}}function Ga(){const i=Ct.enableDamping;Ct.enableDamping=!1,Ct.update(),Ct.enableDamping=i}function nh(){const i=yc();if(!i)return;const e=i.center.clone(),t=yn.position.clone().sub(Ct.target);Ct.target.copy(e),yn.position.copy(e).add(t),Ga()}function Kr(i="iso"){const e=yc();if(!e)return;const{sphere:t,size:n,center:r}=e,s=window.matchMedia("(max-width: 900px)").matches,a=Math.max(t.radius,8),o=br.degToRad(yn.fov),u=2*Math.atan(Math.tan(o*.5)*Math.max(.4,yn.aspect)),l=Math.min(o,u)*.5,d=s?2.45:1.75,p=Math.max(24,a/Math.sin(l)*d),c=r.clone();if(Ct.target.copy(c),i==="top")yn.position.set(c.x,c.y+p,c.z+.01);else if(i==="front")yn.position.set(c.x,c.y+Math.max(n.y,8)*.12,c.z+p);else if(i==="side")yn.position.set(c.x+p,c.y+Math.max(n.y,8)*.12,c.z);else{const g=new O(-.23,.56,.8).normalize();yn.position.copy(c).addScaledVector(g,p)}Ga()}function hd(i){const e=yc();if(e){const r=yn.position.clone().sub(Ct.target),s=br.clamp(r.length()*i,Ct.minDistance,Ct.maxDistance);r.setLength(s),Ct.target.copy(e.center),yn.position.copy(e.center).add(r),Ga();return}const t=yn.position.clone().sub(Ct.target),n=br.clamp(t.length()*i,Ct.minDistance,Ct.maxDistance);t.setLength(n),yn.position.copy(Ct.target).add(t),Ga()}function bc(){return P.creator.useCustomDiameter?Math.max(10,Math.min(32,Number(P.creator.customDiameterMm)||18.95)):Za(P.creator.usSize)}function Ux(){return bc()*qs(P.creator.shrinkagePct)}function Ec(){const i=P.creator,e=bc(),t=i.useCustomDiameter?`${e.toFixed(2)}mm`:`US${i.usSize}`,n=i.patternMode==="split_half"?"-half":i.patternMode==="split_pair"?"-splitpair":"",r=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"",s=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",a=i.profile==="signet"?`-${i.signetShape}`:"";return`ring-${i.profile}${a}-${t}${s}${n}${r}.stl`}function qt(i=!1){const e=P.creator,t=bc(),n=Ux(),r=e.useCustomDiameter?Ka(t):e.usSize;E.usSizeReadout.textContent=`US ${Vl(e.usSize)}`,E.convDiam.textContent=`${t.toFixed(2)} mm`,E.convEu.textContent=`${Zv(t).toFixed(1)}`,E.convUk.textContent=Jv(r),E.printedDiamBadge.textContent=`Print Ø ${n.toFixed(2)} mm`,E.shrinkageReadout.textContent=`${e.shrinkagePct.toFixed(1)}%`,E.bandWidthVal.textContent=`${e.bandWidthMm.toFixed(2)} mm`;const s=_c(e.bandWidthMm,e.bottomTaperPct);E.bottomTaperVal.textContent=e.bottomTaperPct>0?`${e.bottomTaperPct.toFixed(0)}% (${s.toFixed(2)} mm)`:`0% (${e.bandWidthMm.toFixed(2)} mm)`,E.wallThickVal.textContent=`${e.wallThicknessMm.toFixed(1)} mm`,E.thinWallWarn.classList.toggle("hidden",e.wallThicknessMm>=1.5),E.comfortFitVal.textContent=`${e.comfortFitMm.toFixed(2)} mm`,E.edgeRoundVal.textContent=`${e.edgeRoundingMm.toFixed(2)} mm`,E.draftAngleVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,E.signetFaceWidthVal.textContent=`${e.signetFaceWidthMm.toFixed(1)} mm`,E.signetTopThickVal.textContent=`${e.signetTopThicknessMm.toFixed(1)} mm`;const a=Math.round(e.sprueDiameterMm/s*100);E.sprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm (${a}%)`,E.sprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,E.signetOptions.classList.toggle("hidden",e.profile!=="signet"),E.sprueOptions.classList.toggle("hidden",!e.includeSprue),E.exportFilenamePreview.textContent=Ec();const o={full:"1-piece pattern pressed halfway into drag sand, then cope packed on top.",split_half:"Flat-backed half ring (Z = 0) — prints support-free on FDM. Print 2 copies to press cope & drag.",split_pair:"Both flat-backed halves side-by-side on Z = 0 — ready to slice & print with zero supports."};E.splitModeHint.textContent=o[e.patternMode];const u=e.patternMode!=="full",l=u?"flat":e.printOrientation;for(const d of E.orientationGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d.dataset.orient===l),d.dataset.orient==="upright"&&(d.disabled=u);E.orientationHint.textContent=u?"Split halves always lie flat on their Z = 0 parting plane for support-free printing.":l==="upright"?e.includeSprue?"Flat pouring cup end of the sprue sits squarely on the build plate (Z = 0).":"Ring stands upright on the bottom shank (Z = 0).":"Ring lies flat on the build plate (Z = 0).",as&&as.dispose(),as=rx({profile:e.profile,innerDiameterMm:t,shrinkagePct:e.shrinkagePct,bandWidthMm:e.bandWidthMm,bottomTaperPct:e.bottomTaperPct,wallThicknessMm:e.wallThicknessMm,comfortFitMm:e.comfortFitMm,edgeRoundingMm:e.edgeRoundingMm,draftAngleDeg:e.draftAngleDeg,signetFaceWidthMm:Math.max(e.signetFaceWidthMm,e.bandWidthMm+1),signetTopThicknessMm:Math.max(e.signetTopThicknessMm,e.wallThicknessMm+.8),signetShape:e.signetShape,patternMode:e.patternMode,printOrientation:l,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm}),P.mode==="creator"&&(or(!u&&l==="upright"?"y":"z"),fn(i))}function wc(){const i=P.pendant,e=i.bailStyle==="none"?"":`-${i.bailStyle}${i.bailRotate90?"-rot90":""}`,t=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",n=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"";return`pendant-${i.shape}-${i.profile}-${i.widthMm.toFixed(0)}x${i.heightMm.toFixed(0)}mm${e}${t}${n}.stl`}function sn(i=!1){const e=P.pendant;E.pendantWidthVal.textContent=`${e.widthMm.toFixed(1)} mm`,E.pendantHeightVal.textContent=`${e.heightMm.toFixed(1)} mm`,E.pendantThickVal.textContent=`${e.thicknessMm.toFixed(1)} mm`,E.pendantThinWarn.classList.toggle("hidden",e.thicknessMm>=2),E.pendantBevelVal.textContent=`${e.edgeBevelMm.toFixed(2)} mm`,E.pendantDraftVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,E.pendantBailHoleVal.textContent=`${e.bailHoleDiamMm.toFixed(1)} mm`,E.pendantBailSizeWrap.classList.toggle("hidden",e.bailStyle==="none"),E.pendantBailRotate90.checked=!!e.bailRotate90,E.pendantShrinkVal.textContent=`${e.shrinkagePct.toFixed(1)}%`,E.pendantSprueOptions.classList.toggle("hidden",!e.includeSprue),E.pendantSprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,E.pendantSprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,E.pendantFilenamePreview.textContent=wc(),ar&&ar.dispose(),ar=cx({shape:e.shape,profile:e.profile,bailStyle:e.bailStyle,bailHoleDiamMm:e.bailHoleDiamMm,bailRotate90:e.bailRotate90,widthMm:e.widthMm,heightMm:e.heightMm,thicknessMm:e.thicknessMm,edgeBevelMm:e.edgeBevelMm,draftAngleDeg:e.draftAngleDeg,shrinkagePct:e.shrinkagePct,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm,printOrientation:e.printOrientation}),P.mode==="pendant"&&(or(e.includeSprue&&e.printOrientation==="upright"?"y":"z"),fn(i))}let Nx=1;async function fd(i){const e=Array.from(i).filter(n=>n.name.toLowerCase().endsWith(".stl"));if(!e.length)return;const t=e[0];try{const n=await t.arrayBuffer();Ha(t.name,n,t.size)}catch(n){console.error("Failed to parse STL:",t.name,n),alert(`Could not read "${t.name}": ${n.message}`);return}Mr("viewer")}function Ha(i,e,t=e.byteLength){for(const o of P.viewer.files)o.geometry.dispose();P.viewer.files=[];const n=px(e),r=Ja(n,"auto"),s=Qa(n,r),a=`stl-${Nx++}`;P.viewer.files.push({id:a,name:i,geometry:n,sizeBytes:t,boreInfo:r,existingSprue:s}),P.viewer.activeFileId=a,Ac(),ih()}function Ox(i){const e=P.viewer.files.findIndex(t=>t.id===i);e!==-1&&(P.viewer.files[e].geometry.dispose(),P.viewer.files.splice(e,1),P.viewer.activeFileId===i&&(P.viewer.activeFileId=null,Ac()),ih(),P.mode==="viewer"&&fn(!0))}function ih(){const i=P.viewer.files.length;E.stlDropBox.classList.toggle("hidden",i>0),E.viewerExportBtn.disabled=!P.viewer.activeFileId,P.mode==="viewer"&&(E.headerExportBtn.disabled=!P.viewer.activeFileId),E.stlFileList.innerHTML="";for(const e of P.viewer.files){const t=document.createElement("li");t.className="file-item active";const n=document.createElement("div");n.style.minWidth="0";const r=document.createElement("div");r.className="file-item-name",r.textContent=e.name,r.title=e.name;const s=Math.max(1,Math.round(e.sizeBytes/1024)),a=document.createElement("div");a.className="file-item-meta",a.textContent=`${s.toLocaleString()} KB`,n.append(r,a);const o=document.createElement("button");o.type="button",o.className="file-remove-btn",o.title="Clear loaded STL",o.textContent="×",o.addEventListener("click",u=>{u.stopPropagation(),Ox(e.id)}),t.append(n,o),E.stlFileList.appendChild(t)}}function or(i){P.viewport.pullAxis=i;for(const e of E.pullAxisGroup.querySelectorAll(".seg-btn"))e.classList.toggle("active",e.dataset.pull===i)}function Tc(i){var n;if(!i)return"z";if((n=i.boreInfo)!=null&&n.detected)return i.boreInfo.boreAxis;let e="z",t=1/0;for(const r of["z","y","x"]){const s=Hl(i.geometry,{pullAxis:r,singleSided:!1});s.undercutPct<t&&(t=s.undercutPct,e=r)}return e}function Bx(i){const e=jn();if(!e)return;i(e.geometry),e.geometry.computeBoundingBox();const t=e.geometry.boundingBox,n=.5*(t.min.x+t.max.x),r=.5*(t.min.y+t.max.y);e.geometry.translate(-n,-r,-t.min.z),e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere(),e.geometry.computeVertexNormals(),e.boreInfo=Ja(e.geometry,"auto"),e.existingSprue=Qa(e.geometry,e.boreInfo),P.viewer.deform.forcedBoreAxis="auto";for(const s of E.boreAxisGroup.querySelectorAll(".seg-btn"))s.classList.toggle("active",s.dataset.baxis==="auto");or(Tc(e)),Wa(),eo(),to(),fn(!1)}function Ac(){const i=jn(),e=P.viewer.deform;if(P.viewer.overrideSprueLock=!1,E.viewerSprueOverride.checked=!1,e.forcedBoreAxis="auto",e.sizeTouched=!1,e.shrinkPct=0,e.widthScalePct=100,e.wallDeltaMm=0,e.bottomTaperPct=0,e.flipTopBottom=!1,e.comfortFitMm=0,e.draftDeg=0,i){i.boreInfo=Ja(i.geometry,"auto"),i.existingSprue=Qa(i.geometry,i.boreInfo),or(Tc(i));const t=rh(Ka(i.boreInfo.innerDiameterMm));e.targetUsSize=t,E.deformUsSize.value=String(t)}for(const t of E.boreAxisGroup.querySelectorAll(".seg-btn"))t.classList.toggle("active",t.dataset.baxis==="auto");E.deformShrinkPct.value="0",E.deformWidthPct.value="100",E.deformWallMm.value="0",E.deformTaperPct.value="0",E.deformFlipTop.checked=!1,E.deformComfortMm.value="0",E.deformDraftDeg.value="0",Wa(),eo(),to()}function Wa(){const i=jn(),e=i==null?void 0:i.existingSprue,t=!!(e!=null&&e.detected),n=t&&!P.viewer.overrideSprueLock;E.viewerSprueDetectedBanner.classList.toggle("hidden",!t),t&&(E.viewerSprueDetectedMsg.textContent=P.viewer.overrideSprueLock?`${e.reason} (manual override enabled).`:`${e.reason} — adding an extra sprue is disabled.`),E.viewerIncludeSprue.disabled=n,E.viewerSprueToggleRow.classList.toggle("disabled",n),n&&(P.viewer.includeSprue=!1,E.viewerIncludeSprue.checked=!1,E.viewerSprueOptions.classList.add("hidden"))}function rh(i){const e=Math.round(i*4)/4;return Math.max(3,Math.min(15,e))}function to(){const i=jn(),e=P.viewer.deform;if(!i)E.boreDetectedVal.textContent="—",E.deformUsVal.textContent="—";else{const n=i.boreInfo,r=Ka(n.innerDiameterMm),s=n.boreAxis.toUpperCase();E.boreDetectedVal.textContent=n.detected?`Ø ${n.innerDiameterMm.toFixed(2)} mm · US ${Vl(r)} (${s})`:`No bore found (${s} fallback)`,E.boreDetectedVal.style.color=n.detected?"var(--good)":"var(--warn)";const a=eh(n);!e.sizeTouched&&e.shrinkPct===0?E.deformUsVal.textContent=`Original (${n.innerDiameterMm.toFixed(2)} mm)`:e.sizeTouched?E.deformUsVal.textContent=`US ${Vl(e.targetUsSize)} → Ø ${a.toFixed(2)} mm`:E.deformUsVal.textContent=`Ø ${a.toFixed(2)} mm (+${e.shrinkPct.toFixed(1)}%)`}E.deformShrinkVal.textContent=`${e.shrinkPct.toFixed(1)}%`,E.deformWidthVal.textContent=`${e.widthScalePct.toFixed(0)}%`;const t=e.wallDeltaMm>0?"+":"";E.deformWallVal.textContent=`${t}${e.wallDeltaMm.toFixed(2)} mm`,E.deformTaperVal.textContent=`${e.bottomTaperPct.toFixed(0)}%`,E.deformComfortVal.textContent=`${e.comfortFitMm.toFixed(2)} mm`,E.deformDraftVal.textContent=`${e.draftDeg.toFixed(1)}°`}function es(i,e){var S,A,$;if(!i){E.activeSourceBadge.textContent="Empty",E.statX.textContent="—",E.statY.textContent="—",E.statZ.textContent="—",E.statVol.textContent="—",E.statTris.textContent="—",E.statNormals.textContent="—",E.weightTbody.innerHTML="",E.foundryChecklist.innerHTML='<li class="tip">Load an STL file or switch to Ring Pattern Creator to analyze geometry and metal weight.</li>';return}const t=mx(i,e),n=P.mode==="creator"?"Ring Creator":P.mode==="pendant"?"Pendant Creator":((S=P.viewer.files.find(R=>R.id===P.viewer.activeFileId))==null?void 0:S.name)||"STL";E.activeSourceBadge.textContent=n,E.activeSourceBadge.title=n,E.statX.textContent=`${t.sizeX.toFixed(2)} mm`,E.statY.textContent=`${t.sizeY.toFixed(2)} mm`,E.statZ.textContent=`${t.sizeZ.toFixed(2)} mm`,E.statVol.textContent=`${t.volumeCm3.toFixed(3)} cm³`,E.statTris.textContent=t.triangleCount.toLocaleString(),E.statNormals.textContent=t.invertedNormals?"Check normals":"Outward ✓",E.statNormals.style.color=t.invertedNormals?"var(--warn)":"var(--good)";const r=P.flask.safeMarginMm,s=P.flask.shape==="round",a=Math.max(25,(Number(P.flask.lengthIn)||4.25)*25.4),o=Math.max(25,(Number(P.flask.widthIn)||2.75)*25.4),u=Math.max(25,(Number(P.flask.diameterIn)||2.5)*25.4),l=Math.max(a,o),d=Math.min(a,o),p=[t.sizeX,t.sizeY,t.sizeZ].sort((R,N)=>N-R),c=p[0],g=p[1];let _=c;if(s){i.computeBoundingBox();const R=i.boundingBox,N=[{idx:0,span:R.max.x-R.min.x,mid:.5*(R.min.x+R.max.x)},{idx:1,span:R.max.y-R.min.y,mid:.5*(R.min.y+R.max.y)},{idx:2,span:R.max.z-R.min.z,mid:.5*(R.min.z+R.max.z)}].sort((q,ie)=>ie.span-q.span),G=N[0],V=N[1],z=i.getAttribute("position");let k=0;for(let q=0;q<z.count;q++){const ie=(z.array[q*3+G.idx]-G.mid)*e,ae=(z.array[q*3+V.idx]-V.mid)*e,fe=ie*ie+ae*ae;fe>k&&(k=fe)}_=2*Math.sqrt(k)}const m=s?_<=u:c<=l&&g<=d,h=s?_<=Math.max(0,u-r*2):c<=l-r*2&&g<=d-r*2;E.flaskFitBadge.classList.remove("good-pill","warn-pill","bad-pill"),h?(E.flaskFitBadge.textContent="Safe Fit ✓",E.flaskFitBadge.classList.add("good-pill")):m?(E.flaskFitBadge.textContent="Tight Wall",E.flaskFitBadge.classList.add("warn-pill")):(E.flaskFitBadge.textContent="Too Large!",E.flaskFitBadge.classList.add("bad-pill"));let f,M=0;if(typeof((A=i.userData)==null?void 0:A.pieceVolumeCm3)=="number")f=i.userData.pieceVolumeCm3,M=i.userData.sprueVolumeCm3||0;else{if(f=t.volumeCm3,P.mode==="viewer"&&P.viewer.deform.shrinkPct>0){const R=qs(P.viewer.deform.shrinkPct);f=t.volumeCm3/R}P.mode==="viewer"&&Bi&&(M=ss(Bi))}E.weightPieceCol&&(E.weightPieceCol.textContent=P.mode==="pendant"?"Pendant (g)":P.mode==="creator"?"Ring (g)":"Piece (g)"),E.weightNote&&(M>0?E.weightNote.innerHTML="Piece weight excludes sprue &amp; shrinkage. Melt includes your attached sprue + <strong>20%</strong> button head.":E.weightNote.innerHTML="Finished cast piece weight (excludes shrinkage). Melt adds <strong>+40%</strong> for sprue &amp; button head.");const b=P.mode==="pendant"?P.pendant.alloyId:P.mode==="creator"?P.creator.alloyId:null;E.weightTbody.innerHTML="";for(const R of Qv){const N=f*R.densityGcm3,G=M>0?(f+M)*R.densityGcm3+N*.2:N*1.4,V=document.createElement("tr");b&&b===R.id&&(V.className="highlight"),V.innerHTML=`
      <td>${R.shortName}</td>
      <td class="num">${N.toFixed(1)} g</td>
      <td class="num">${G.toFixed(1)} g</td>
    `,E.weightTbody.appendChild(V)}const y=[];let C=P.viewport.pullAxis,T=!1;P.mode==="creator"?(C=P.creator.patternMode==="full"&&P.creator.printOrientation==="upright"?"y":"z",T=P.creator.patternMode!=="full"):P.mode==="pendant"&&(C=P.pendant.includeSprue&&P.pendant.printOrientation==="upright"?"y":"z",T=P.pendant.profile!=="double_sided"&&C==="z");const I=Hl(i,{pullAxis:C,singleSided:T});if(I.cleanRelease)y.push({cls:"ok",text:`Undercut audit: ${I.undercutPct.toFixed(1)}% along ${C.toUpperCase()} — clean sand pull ✓`});else{let R="";if(P.mode==="viewer"){let N=C,G=I.undercutPct;for(const V of["z","y","x"]){if(V===C)continue;const z=Hl(i,{pullAxis:V,singleSided:!1});z.undercutPct<G-1&&(G=z.undercutPct,N=V)}N!==C&&(R=` (${N.toUpperCase()} axis is cleaner at ${G.toFixed(1)}%)`)}y.push({cls:"warn",text:`Undercut audit: ${I.undercutPct.toFixed(1)}% overhang along ${C.toUpperCase()}${R} — inspect with “Draft Check” or rotate pull axis.`})}if(s?m?h?y.push({cls:"ok",text:`Fits inside your ${P.flask.diameterIn}" round flask (Ø ${u.toFixed(1)} mm) with ≥ ${r} mm safe sand wall clearance.`}):y.push({cls:"warn",text:`Fits inside your ${P.flask.diameterIn}" round flask (Ø ${u.toFixed(1)} mm), but leaves < ${r} mm of packed sand clearance near the wall.`}):y.push({cls:"warn",text:`Pattern span (Ø ${_.toFixed(1)} mm) exceeds your ${P.flask.diameterIn}" round flask interior (Ø ${u.toFixed(1)} mm).`}):m?h?y.push({cls:"ok",text:`Fits inside your ${P.flask.lengthIn}" × ${P.flask.widthIn}" flask with ≥ ${r} mm safe sand wall clearance.`}):y.push({cls:"warn",text:`Fits inside ${P.flask.lengthIn}" × ${P.flask.widthIn}" flask, but leaves < ${r} mm of packed sand clearance near the wall.`}):y.push({cls:"warn",text:`Pattern footprint (${c.toFixed(1)} × ${g.toFixed(1)} mm) exceeds your ${P.flask.lengthIn}" × ${P.flask.widthIn}" flask interior (${l.toFixed(1)} × ${d.toFixed(1)} mm).`}),P.mode==="creator"){const R=P.creator;R.wallThicknessMm<1.5?y.push({cls:"warn",text:`Wall thickness (${R.wallThicknessMm.toFixed(1)} mm) is thin for gravity sand casting. Aim for ≥ 1.8 mm so molten metal fills cleanly.`}):y.push({cls:"ok",text:`Wall thickness (${R.wallThicknessMm.toFixed(1)} mm) is solid for Delft clay / Petrobond flow.`}),R.draftAngleDeg>=1.5?y.push({cls:"ok",text:`Draft taper (${R.draftAngleDeg.toFixed(1)}°) helps pull the pattern out without tearing the central sand core.`}):y.push({cls:"warn",text:`Draft taper is ${R.draftAngleDeg.toFixed(1)}°. Adding 2–3° draft prevents vertical walls from dragging sand.`}),R.patternMode==="full"?y.push({cls:"tip",text:"Using an FDM printer? Try “Split Pair ×2” to print flat-backed halves with zero supports, then sand lightly before pressing."}):y.push({cls:"ok",text:"Flat-backed split pattern sits flush on Z = 0 — prints support-free and aligns cleanly on the flask parting line."}),R.shrinkagePct>0?y.push({cls:"ok",text:`Oversized +${R.shrinkagePct.toFixed(1)}% so the cooled metal ring finishes close to target size.`}):y.push({cls:"tip",text:"Shrinkage is 0%. Silver/gold/bronze typically shrink 1.5–2.0% when cooling."})}else if(P.mode==="pendant"){const R=P.pendant;R.thicknessMm<2?y.push({cls:"warn",text:`Thickness (${R.thicknessMm.toFixed(1)} mm) is thin for wide sand-cast pendants — aim for ≥ 2.4 mm to prevent cold shuts.`}):y.push({cls:"ok",text:`Thickness (${R.thicknessMm.toFixed(1)} mm) & ${R.draftAngleDeg.toFixed(1)}° draft are well suited for clean Delft clay impressions.`}),R.profile==="double_sided"?y.push({cls:"tip",text:"Double-Sided Pillow parts along the mid-plane — press halfway into drag sand, dust parting powder, then ram the cope."}):y.push({cls:"ok",text:"Flat-back pendant rests flush on Z = 0 — prints support-free and forms a clean 1-sided drag impression."}),R.bailStyle==="solid_tab"?y.push({cls:"ok",text:R.bailRotate90?"90° Rotated Solid Bail Tab avoids fragile horizontal sand cores — drill sideways for a direct chain pass-through after casting.":"Solid Bail Tab avoids fragile sand cores — simply drill your jump-ring hole after casting."}):R.bailStyle==="drilled_tab"&&R.bailRotate90&&y.push({cls:"warn",text:"90° Rotated Open Bail Hole runs horizontally (chain-through-side): great for lost-wax/resin casting, but creates an undercut hole in 2-part sand — switch to Solid Bail Tab and drill after casting for Delft clay."})}else{const R=jn();($=R==null?void 0:R.existingSprue)!=null&&$.detected&&y.push({cls:"ok",text:`Existing pouring sprue detected (${R.existingSprue.reason}) — extra sprue disabled to prevent double-spruing.`}),P.viewer.includeSprue&&y.push({cls:"ok",text:`Straight Cylinder sprue (${P.viewer.sprueDiameterMm.toFixed(2)} mm neck Ø, ${P.viewer.sprueLengthMm.toFixed(0)} mm long${P.viewer.includeVents?" + 2 air vents":""}) attached on ${P.viewer.sprueSide.toUpperCase()} side and included in STL export.`}),y.push({cls:"tip",text:"Click “Draft Check” in the bottom toolbar and switch Pull Axis (Z/Y/X) to spot red undercuts before pressing into sand."}),y.push({cls:"tip",text:"Tip: Use Cross-Section Slicer (Sand-Casting Prep → Z/Y/X) to slice the STL open and confirm it is solid inside — many downloaded files have hollowed-out backs made for lost-wax casting."}),Math.max(t.sizeX,t.sizeY,t.sizeZ)>90?y.push({cls:"warn",text:"Model exceeds 90 mm — check if it was exported in inches/meters before printing."}):Math.max(t.sizeX,t.sizeY,t.sizeZ)<5?y.push({cls:"warn",text:"Model is smaller than 5 mm — it may have been exported in cm or inches instead of millimeters."}):y.push({cls:"ok",text:`Dimensions (${t.sizeX.toFixed(1)} × ${t.sizeY.toFixed(1)} × ${t.sizeZ.toFixed(1)} mm) look right for millimeter-scale jewelry.`})}E.foundryChecklist.innerHTML=y.map(R=>`<li class="${R.cls}">${R.text}</li>`).join("")}function Mr(i){P.mode=i;const e=i==="creator",t=i==="pendant",n=i==="viewer";if(E.tabCreator.classList.toggle("active",e),E.tabPendant.classList.toggle("active",t),E.tabViewer.classList.toggle("active",n),E.tabCreator.setAttribute("aria-selected",String(e)),E.tabPendant.setAttribute("aria-selected",String(t)),E.tabViewer.setAttribute("aria-selected",String(n)),E.panelCreator.classList.toggle("hidden",!e),E.panelPendant.classList.toggle("hidden",!t),E.panelViewer.classList.toggle("hidden",!n),t&&!ar&&sn(!1),E.headerExportBtn.textContent=e?"Export Ring STL":t?"Export Pendant STL":"Export STL",E.headerExportBtn.disabled=n&&!P.viewer.activeFileId,n){const r=jn();r&&or(Tc(r))}else e?or(P.creator.patternMode==="full"&&P.creator.printOrientation==="upright"?"y":"z"):t&&or(P.pendant.includeSprue&&P.pendant.printOrientation==="upright"?"y":"z");fn(!1)}function kx(){var e;if(P.mode==="creator")return!!P.creator.includeSprue;if(P.mode==="pendant")return!!P.pendant.includeSprue;const i=jn();return!!(P.viewer.includeSprue||(e=i==null?void 0:i.existingSprue)!=null&&e.detected)}function Ds(){E.noSprueModal.classList.add("hidden")}let qo=!1;async function ts(i,{scale:e=1,headerText:t}={}){const n=await Tx(i,{scale:e});try{const r=n.fused?1:e;return gx(n.geometry,{scale:r,headerText:t})}finally{n.fused&&n.geometry&&n.geometry!==i&&n.geometry.dispose()}}async function Ls(i=!1){if(qo)return;const{geometry:e,scale:t}=Qr();if(e){if(!i&&!kx()){E.noSprueModal.classList.remove("hidden");return}qo=!0;try{if(P.mode==="creator"){const n=Ec(),r=await ts(e,{scale:1,headerText:`Ring Foundry Studio ${Ea} | ${n}`});ba(r,n)}else if(P.mode==="pendant"){const n=wc(),r=await ts(e,{scale:1,headerText:`Ring Foundry Studio ${Ea} | ${n}`});ba(r,n)}else{const n=jn(),r=((n==null?void 0:n.name)||"model.stl").replace(/\.stl$/i,"");let s="";const a=P.viewer.deform;a.sizeTouched&&(s+=`-US${a.targetUsSize}`),a.shrinkPct>0&&(s+=`-shrink${a.shrinkPct.toFixed(1)}pct`),a.widthScalePct!==100&&(s+=`-w${a.widthScalePct}pct`),Math.abs(a.wallDeltaMm)>.01&&(s+=`-wall${a.wallDeltaMm>0?"+":""}${a.wallDeltaMm.toFixed(2)}`),a.bottomTaperPct>0&&(s+=`-taper${a.bottomTaperPct}pct`),a.draftDeg>0&&(s+=`-draft${a.draftDeg}deg`);const o=P.viewer.includeSprue?`-sprue-${P.viewer.sprueStyle}${P.viewer.includeVents?"-vents":""}`:"",u=`${r}${s}${o}.stl`;if(P.viewer.includeSprue&&Bi){const l=e.clone();l.scale(t,t,t);const d=Tr([l,Bi]);P.viewer.standOnSprueBase&&d.applyQuaternion(xc(P.viewer.sprueSide)),d.computeBoundingBox();const p=.5*(d.boundingBox.min.x+d.boundingBox.max.x),c=.5*(d.boundingBox.min.y+d.boundingBox.max.y);d.translate(-p,-c,-d.boundingBox.min.z);const g=await ts(d,{scale:1,headerText:`Ring Foundry Studio ${Ea} | ${u}`});l.dispose(),d.dispose(),ba(g,u)}else{const l=await ts(e,{scale:t,headerText:`Ring Foundry Studio ${Ea} | ${u}`});ba(l,u)}}}finally{qo=!1}}}function zx(){const i=j("app-version-badge"),e=[Xl];e.push(`commit ${Jd}`),e.push(`built ${Cx}`);const t=`Ring Foundry Studio ${e.join(" • ")}`;i&&(i.textContent=Xl,i.title=t)}function Vx(){var g,_;zx(),E.customDiamToggle.checked=P.creator.useCustomDiameter,E.usSizeSlider.value=String(P.creator.usSize),E.shrinkageSlider.value=String(P.creator.shrinkagePct),E.bandWidth.value=String(P.creator.bandWidthMm),E.bottomTaper.value=String(P.creator.bottomTaperPct),E.wallThick.value=String(P.creator.wallThicknessMm),E.comfortFit.value=String(P.creator.comfortFitMm),E.edgeRound.value=String(P.creator.edgeRoundingMm),E.draftAngle.value=String(P.creator.draftAngleDeg),E.signetFaceWidth.value=String(P.creator.signetFaceWidthMm),E.signetTopThick.value=String(P.creator.signetTopThicknessMm),E.includeSprue.checked=P.creator.includeSprue,E.includeVents.checked=P.creator.includeVents,E.sprueAutoDiam&&(E.sprueAutoDiam.checked=P.creator.autoSprueDiameter),E.sprueDiam.value=String(P.creator.sprueDiameterMm),E.sprueLen.value=String(P.creator.sprueLengthMm);const i=()=>{if(!P.creator.autoSprueDiameter)return;const m=vc(P.creator.bandWidthMm,P.creator.bottomTaperPct);P.creator.sprueDiameterMm=m,E.sprueDiam.value=String(m)};E.pendantWidth.value=String(P.pendant.widthMm),E.pendantHeight.value=String(P.pendant.heightMm),E.pendantThick.value=String(P.pendant.thicknessMm),E.pendantBevel.value=String(P.pendant.edgeBevelMm),E.pendantDraft.value=String(P.pendant.draftAngleDeg),E.pendantBailHole.value=String(P.pendant.bailHoleDiamMm),E.pendantBailRotate90.checked=P.pendant.bailRotate90,E.pendantShrinkSlider.value=String(P.pendant.shrinkagePct),E.pendantIncludeSprue.checked=P.pendant.includeSprue,E.pendantSprueDiam.value=String(P.pendant.sprueDiameterMm),E.pendantSprueLen.value=String(P.pendant.sprueLengthMm),E.pendantSprueUpright.checked=P.pendant.printOrientation==="upright",E.pendantIncludeVents.checked=P.pendant.includeVents,E.showBoreGuide.checked=P.viewer.deform.showBoreGuide,E.viewerIncludeSprue.checked=P.viewer.includeSprue,E.viewerSprueOverride.checked=P.viewer.overrideSprueLock,E.viewerSprueDiam.value=String(P.viewer.sprueDiameterMm),E.viewerSprueLen.value=String(P.viewer.sprueLengthMm),E.viewerSprueEmbed.value=String(P.viewer.sprueEmbedMm),E.viewerStandOnSprue.checked=P.viewer.standOnSprueBase,E.viewerIncludeVents.checked=P.viewer.includeVents,E.flaskLenIn.value=String(P.flask.lengthIn),E.flaskWidIn.value=String(P.flask.widthIn),E.flaskDiamIn.value=P.flask.diameterIn.toFixed(2);for(const m of E.flaskShapeGroup.querySelectorAll(".seg-btn"))m.classList.toggle("active",m.dataset.fshape===P.flask.shape);for(const m of Us){const h=document.createElement("option");h.value=m.id,h.textContent=`${m.name} (${m.shrinkagePct.toFixed(1)}%)`,E.alloyPreset.appendChild(h),E.pendantAlloyPreset.appendChild(h.cloneNode(!0))}E.alloyPreset.value=P.creator.alloyId,E.pendantAlloyPreset.value=P.pendant.alloyId,E.alloyNote.textContent=((g=Us.find(m=>m.id===P.creator.alloyId))==null?void 0:g.notes)||"";let e=35,t=P.creator.bottomTaperPct,n=null;for(const m of ed){const h=document.createElement("button");h.type="button",h.className=`profile-btn${m.id===P.creator.profile?" active":""}`,h.dataset.profile=m.id,h.textContent=m.name,h.addEventListener("click",()=>{const f=P.creator.profile;P.creator.profile=m.id;for(const M of E.profileGrid.querySelectorAll(".profile-btn"))M.classList.toggle("active",M.dataset.profile===m.id);E.profileDesc.textContent=m.description,m.id==="tapered"&&f!=="tapered"?(t=P.creator.bottomTaperPct,P.creator.bottomTaperPct=e,E.bottomTaper.value=String(e),i()):m.id!=="tapered"&&f==="tapered"&&(e=P.creator.bottomTaperPct,P.creator.bottomTaperPct=t,E.bottomTaper.value=String(t),i()),m.id==="comfort"?n===null&&P.creator.comfortFitMm<.25&&(n=P.creator.comfortFitMm,P.creator.comfortFitMm=.45,E.comfortFit.value="0.45"):n!==null&&(P.creator.comfortFitMm=n,E.comfortFit.value=String(n),n=null),qt(!1)}),E.profileGrid.appendChild(h)}E.profileDesc.textContent=ed[0].description;for(const m of td){const h=document.createElement("button");h.type="button",h.className=`shape-btn${m.id===P.creator.signetShape?" active":""}`,h.dataset.shape=m.id,h.textContent=m.name,h.addEventListener("click",()=>{P.creator.signetShape=m.id;for(const f of E.signetShapeGrid.querySelectorAll(".shape-btn"))f.classList.toggle("active",f.dataset.shape===m.id);E.signetShapeDesc.textContent=m.description,qt(!1)}),E.signetShapeGrid.appendChild(h)}E.signetShapeDesc.textContent=td[0].description;for(const m of rd){const h=document.createElement("button");h.type="button",h.className=`profile-btn${m.id===P.pendant.shape?" active":""}`,h.dataset.pshape=m.id,h.textContent=m.name,h.addEventListener("click",()=>{P.pendant.shape=m.id;for(const f of E.pendantShapeGrid.querySelectorAll(".profile-btn"))f.classList.toggle("active",f.dataset.pshape===m.id);if(E.pendantShapeDesc.textContent=m.description,m.id==="coin"&&Math.abs(P.pendant.widthMm-P.pendant.heightMm)>.5){const f=Math.round(.5*(P.pendant.widthMm+P.pendant.heightMm));P.pendant.widthMm=f,P.pendant.heightMm=f,E.pendantWidth.value=String(f),E.pendantHeight.value=String(f)}sn(!1)}),E.pendantShapeGrid.appendChild(h)}E.pendantShapeDesc.textContent=rd[0].description;for(const m of sd){const h=document.createElement("button");h.type="button",h.className=`profile-btn${m.id===P.pendant.profile?" active":""}`,h.dataset.pprof=m.id,h.textContent=m.name,h.addEventListener("click",()=>{P.pendant.profile=m.id;for(const f of E.pendantProfileGrid.querySelectorAll(".profile-btn"))f.classList.toggle("active",f.dataset.pprof===m.id);E.pendantProfileDesc.textContent=m.description,sn(!1)}),E.pendantProfileGrid.appendChild(h)}E.pendantProfileDesc.textContent=sd[0].description;for(const m of ad){const h=document.createElement("button");h.type="button",h.className=`seg-btn${m.id===P.pendant.bailStyle?" active":""}`,h.dataset.pbail=m.id,h.textContent=m.id==="solid_tab"?"Solid Tab":m.id==="drilled_tab"?"Drafted Hole":"None",h.addEventListener("click",()=>{P.pendant.bailStyle=m.id;for(const f of E.pendantBailGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f.dataset.pbail===m.id);E.pendantBailDesc.textContent=m.description,sn(!1)}),E.pendantBailGroup.appendChild(h)}E.pendantBailDesc.textContent=ad[0].description,E.mobileDrawerTabs.addEventListener("click",m=>{const h=m.target.closest("[data-mpanel]");if(!h)return;const f=h.dataset.mpanel==="specs";E.workspace.classList.toggle("mobile-show-specs",f);for(const M of E.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab")){const b=M===h;M.classList.toggle("active",b),M.setAttribute("aria-selected",String(b))}}),E.mobileExpand3dBtn.addEventListener("click",()=>{const m=E.workspace.classList.toggle("mobile-3d-expanded");E.mobileExpand3dBtn.textContent=m?"⤡ Controls":"⤢ Full 3D",requestAnimationFrame(()=>{Cc(),nh()})}),Ns(),E.navLegendClose.addEventListener("click",()=>{za=!0,Ns()}),E.qnavHelp.addEventListener("click",()=>{za=!1,Ns()}),E.qnavZoomIn.addEventListener("click",()=>hd(.8)),E.qnavZoomOut.addEventListener("click",()=>hd(1.25)),E.qnavCenter.addEventListener("click",()=>Kr("iso")),E.qnavSpin.addEventListener("click",()=>{Ct.autoRotate=!Ct.autoRotate,E.qnavSpin.classList.toggle("active",Ct.autoRotate)});let r=0,s=null,a=null;Jn.domElement.addEventListener("dblclick",()=>{Kr("iso")}),Jn.domElement.addEventListener("touchstart",m=>{m.touches.length===1?a={x:m.touches[0].clientX,y:m.touches[0].clientY}:a=null},{passive:!0}),Jn.domElement.addEventListener("touchend",m=>{if(m.touches.length>0||m.changedTouches.length!==1||!a)return;const h=m.changedTouches[0];if(Math.hypot(h.clientX-a.x,h.clientY-a.y)>16)return;const M=Date.now(),b=s?Math.hypot(h.clientX-s.x,h.clientY-s.y):0;M-r<340&&b<44?(m.preventDefault(),Kr("iso"),requestAnimationFrame(()=>Kr("iso")),r=0,s=null):(r=M,s={x:h.clientX,y:h.clientY})},{passive:!1}),E.tabCreator.addEventListener("click",()=>Mr("creator")),E.tabPendant.addEventListener("click",()=>Mr("pendant")),E.tabViewer.addEventListener("click",()=>Mr("viewer"));const o=m=>{var h;(h=m.target.files)!=null&&h.length&&(fd(m.target.files),m.target.value="")};E.globalStlInput.addEventListener("change",o),E.viewerStlInput.addEventListener("change",o),E.emptyStlInput.addEventListener("change",o);let u=0;if(window.addEventListener("dragenter",m=>{m.preventDefault(),u++,E.dragOverlay.classList.remove("hidden"),E.stlDropBox.classList.add("drag-active")}),window.addEventListener("dragover",m=>{m.preventDefault()}),window.addEventListener("dragleave",m=>{m.preventDefault(),u=Math.max(0,u-1),u===0&&(E.dragOverlay.classList.add("hidden"),E.stlDropBox.classList.remove("drag-active"))}),window.addEventListener("drop",m=>{var h,f;m.preventDefault(),u=0,E.dragOverlay.classList.add("hidden"),E.stlDropBox.classList.remove("drag-active"),(f=(h=m.dataTransfer)==null?void 0:h.files)!=null&&f.length&&fd(m.dataTransfer.files)}),E.customDiamToggle.addEventListener("change",()=>{if(P.creator.useCustomDiameter=E.customDiamToggle.checked,E.usSizeControls.classList.toggle("hidden",P.creator.useCustomDiameter),E.customDiamControls.classList.toggle("hidden",!P.creator.useCustomDiameter),P.creator.useCustomDiameter){const m=Za(P.creator.usSize);P.creator.customDiameterMm=Number(m.toFixed(2)),E.customDiamInput.value=m.toFixed(2)}qt(!1)}),E.usSizeSlider.addEventListener("input",()=>{P.creator.usSize=parseFloat(E.usSizeSlider.value),qt(!1)}),E.customDiamInput.addEventListener("input",()=>{P.creator.customDiameterMm=parseFloat(E.customDiamInput.value)||18.95,qt(!1)}),E.alloyPreset.addEventListener("change",()=>{const m=Us.find(h=>h.id===E.alloyPreset.value);m&&(P.creator.alloyId=m.id,P.creator.shrinkagePct=m.shrinkagePct,E.shrinkageSlider.value=String(m.shrinkagePct),E.alloyNote.textContent=m.notes,qt(!1))}),E.shrinkageSlider.addEventListener("input",()=>{P.creator.shrinkagePct=parseFloat(E.shrinkageSlider.value),qt(!1)}),E.signetFaceWidth.addEventListener("input",()=>{P.creator.signetFaceWidthMm=parseFloat(E.signetFaceWidth.value),qt(!1)}),E.signetTopThick.addEventListener("input",()=>{P.creator.signetTopThicknessMm=parseFloat(E.signetTopThick.value),qt(!1)}),E.bandWidth.addEventListener("input",()=>{P.creator.bandWidthMm=parseFloat(E.bandWidth.value),i(),qt(!1)}),E.bottomTaper.addEventListener("input",()=>{const m=parseFloat(E.bottomTaper.value);P.creator.bottomTaperPct=m,P.creator.profile==="tapered"?e=m:t=m,i(),qt(!1)}),E.wallThick.addEventListener("input",()=>{P.creator.wallThicknessMm=parseFloat(E.wallThick.value),qt(!1)}),E.comfortFit.addEventListener("input",()=>{n=null,P.creator.comfortFitMm=parseFloat(E.comfortFit.value),qt(!1)}),E.edgeRound.addEventListener("input",()=>{P.creator.edgeRoundingMm=parseFloat(E.edgeRound.value),qt(!1)}),E.draftAngle.addEventListener("input",()=>{P.creator.draftAngleDeg=parseFloat(E.draftAngle.value),qt(!1)}),E.resetDimsBtn.addEventListener("click",()=>{e=35,t=Ui.bottomTaperPct,n=null,Object.assign(P.creator,Ui),P.creator.profile==="tapered"&&(P.creator.bottomTaperPct=e),E.bandWidth.value=String(Ui.bandWidthMm),E.bottomTaper.value=String(P.creator.bottomTaperPct),E.wallThick.value=String(Ui.wallThicknessMm),E.comfortFit.value=String(Ui.comfortFitMm),E.edgeRound.value=String(Ui.edgeRoundingMm),E.draftAngle.value=String(Ui.draftAngleDeg),P.creator.autoSprueDiameter=!0,E.sprueAutoDiam&&(E.sprueAutoDiam.checked=!0),i(),qt(!1)}),E.patternModeGroup.addEventListener("click",m=>{const h=m.target.closest("[data-mode]");if(h){P.creator.patternMode=h.dataset.mode;for(const f of E.patternModeGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===h);qt(!0)}}),E.orientationGroup.addEventListener("click",m=>{const h=m.target.closest("[data-orient]");!h||h.disabled||(P.creator.printOrientation=h.dataset.orient,qt(!0))}),E.includeSprue.addEventListener("change",()=>{P.creator.includeSprue=E.includeSprue.checked,P.creator.patternMode==="full"&&(P.creator.printOrientation=P.creator.includeSprue?"upright":"flat"),qt(!0)}),E.includeVents.addEventListener("change",()=>{P.creator.includeVents=E.includeVents.checked,qt(!1)}),E.sprueAutoDiam&&E.sprueAutoDiam.addEventListener("change",()=>{P.creator.autoSprueDiameter=E.sprueAutoDiam.checked,i(),qt(!1)}),E.sprueDiam.addEventListener("input",()=>{P.creator.sprueDiameterMm=parseFloat(E.sprueDiam.value),P.creator.autoSprueDiameter&&(P.creator.autoSprueDiameter=!1,E.sprueAutoDiam&&(E.sprueAutoDiam.checked=!1)),qt(!1)}),E.sprueLen.addEventListener("input",()=>{P.creator.sprueLengthMm=parseFloat(E.sprueLen.value),qt(!1)}),E.headerExportBtn.addEventListener("click",()=>Ls(!1)),E.creatorExportBtn.addEventListener("click",()=>Ls(!1)),E.pendantExportBtn.addEventListener("click",()=>Ls(!1)),E.viewerExportBtn.addEventListener("click",()=>Ls(!1)),E.noSprueExportAnywayBtn.addEventListener("click",()=>{Ds(),Ls(!0)}),E.noSprueCancelBtn.addEventListener("click",Ds),E.noSprueModal.addEventListener("click",m=>{m.target===E.noSprueModal&&Ds()}),window.addEventListener("keydown",m=>{m.key==="Escape"&&(E.noSprueModal.classList.contains("hidden")||Ds(),E.channelSwitchModal&&!E.channelSwitchModal.classList.contains("hidden")&&E.channelSwitchModal.classList.add("hidden"))}),E.channelSwitchModal){const m=()=>E.channelSwitchModal.classList.add("hidden");for(const h of document.querySelectorAll("a.channel-toggle"))h.addEventListener("click",f=>{f.preventDefault(),E.channelSwitchModal.classList.remove("hidden")});(_=E.channelCancelBtn)==null||_.addEventListener("click",m),E.channelSwitchModal.addEventListener("click",h=>{h.target===E.channelSwitchModal&&m()})}E.noSprueAddBtn.addEventListener("click",()=>{Ds(),E.workspace.classList.remove("mobile-show-specs");for(const m of E.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab"))m.classList.toggle("active",m.dataset.mpanel==="controls");P.mode==="creator"?(P.creator.includeSprue=!0,E.includeSprue.checked=!0,P.creator.patternMode==="full"&&(P.creator.printOrientation="upright"),qt(!1),E.includeSprue.scrollIntoView({behavior:"smooth",block:"center"})):P.mode==="pendant"?(P.pendant.includeSprue=!0,E.pendantIncludeSprue.checked=!0,sn(!1),E.pendantIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"})):P.mode==="viewer"&&!E.viewerIncludeSprue.disabled&&(P.viewer.includeSprue=!0,E.viewerIncludeSprue.checked=!0,E.viewerSprueOptions.classList.remove("hidden"),fn(!1),E.viewerIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"}))});const l=async()=>{if(!as)return;const m=Ec(),h=await ts(as,{scale:1});Ha(m,h,h.byteLength),Mr("viewer")};E.sendToViewerBtn.addEventListener("click",l),E.loadPatternIntoViewer.addEventListener("click",l),E.pendantToViewerBtn.addEventListener("click",async()=>{if(ar||sn(!1),!ar)return;const m=wc(),h=await ts(ar,{scale:1});Ha(m,h,h.byteLength),Mr("viewer")}),E.pendantBailHole.addEventListener("input",()=>{P.pendant.bailHoleDiamMm=parseFloat(E.pendantBailHole.value),sn(!1)}),E.pendantBailRotate90.addEventListener("change",()=>{P.pendant.bailRotate90=E.pendantBailRotate90.checked,sn(!1)}),E.pendantWidth.addEventListener("input",()=>{P.pendant.widthMm=parseFloat(E.pendantWidth.value),P.pendant.shape==="coin"&&(P.pendant.heightMm=P.pendant.widthMm,E.pendantHeight.value=String(P.pendant.heightMm)),sn(!1)}),E.pendantHeight.addEventListener("input",()=>{P.pendant.heightMm=parseFloat(E.pendantHeight.value),P.pendant.shape==="coin"&&(P.pendant.widthMm=P.pendant.heightMm,E.pendantWidth.value=String(P.pendant.widthMm)),sn(!1)}),E.pendantThick.addEventListener("input",()=>{P.pendant.thicknessMm=parseFloat(E.pendantThick.value),sn(!1)}),E.pendantBevel.addEventListener("input",()=>{P.pendant.edgeBevelMm=parseFloat(E.pendantBevel.value),sn(!1)}),E.pendantDraft.addEventListener("input",()=>{P.pendant.draftAngleDeg=parseFloat(E.pendantDraft.value),sn(!1)}),E.pendantResetDimsBtn.addEventListener("click",()=>{Object.assign(P.pendant,Yr),E.pendantWidth.value=String(Yr.widthMm),E.pendantHeight.value=String(Yr.heightMm),E.pendantThick.value=String(Yr.thicknessMm),E.pendantBevel.value=String(Yr.edgeBevelMm),E.pendantDraft.value=String(Yr.draftAngleDeg),sn(!1)}),E.pendantAlloyPreset.addEventListener("change",()=>{const m=Us.find(h=>h.id===E.pendantAlloyPreset.value);m&&(P.pendant.alloyId=m.id,P.pendant.shrinkagePct=m.shrinkagePct,E.pendantShrinkSlider.value=String(m.shrinkagePct),sn(!1))}),E.pendantShrinkSlider.addEventListener("input",()=>{P.pendant.shrinkagePct=parseFloat(E.pendantShrinkSlider.value),sn(!1)}),E.pendantIncludeSprue.addEventListener("change",()=>{P.pendant.includeSprue=E.pendantIncludeSprue.checked,sn(!0)}),E.pendantSprueDiam.addEventListener("input",()=>{P.pendant.sprueDiameterMm=parseFloat(E.pendantSprueDiam.value),sn(!1)}),E.pendantSprueLen.addEventListener("input",()=>{P.pendant.sprueLengthMm=parseFloat(E.pendantSprueLen.value),sn(!1)}),E.pendantSprueUpright.addEventListener("change",()=>{P.pendant.printOrientation=E.pendantSprueUpright.checked?"upright":"flat",sn(!0)}),E.pendantIncludeVents.addEventListener("change",()=>{P.pendant.includeVents=E.pendantIncludeVents.checked,sn(!1)});const d=()=>{P.flask.lengthIn=Math.max(1.5,parseFloat(E.flaskLenIn.value)||4.25),P.flask.widthIn=Math.max(1.5,parseFloat(E.flaskWidIn.value)||2.75),P.flask.diameterIn=Math.max(1.25,parseFloat(E.flaskDiamIn.value)||2.5),Ia();const{geometry:m,scale:h}=Qr();m&&es(m,h)};E.flaskShapeGroup.addEventListener("click",m=>{const h=m.target.closest("[data-fshape]");if(!h)return;P.flask.shape=h.dataset.fshape;for(const b of E.flaskShapeGroup.querySelectorAll(".seg-btn"))b.classList.toggle("active",b===h);Ia();const{geometry:f,scale:M}=Qr();f&&es(f,M)}),E.flaskLenIn.addEventListener("input",d),E.flaskWidIn.addEventListener("input",d),E.flaskDiamIn.addEventListener("input",d),E.flaskRotateBtn.addEventListener("click",()=>{P.flask.rotated=!P.flask.rotated,Ia();const{geometry:m,scale:h}=Qr();m&&es(m,h)}),E.clipAxisGroup.addEventListener("click",m=>{const h=m.target.closest("[data-axis]");if(h){P.viewer.clipAxis=h.dataset.axis;for(const f of E.clipAxisGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===h);E.clipSliderWrap.classList.toggle("hidden",P.viewer.clipAxis==="off"),$l()}}),E.clipSlider.addEventListener("input",()=>{const m=parseFloat(E.clipSlider.value);P.viewer.clipFraction=m/100,E.clipVal.textContent=`${m.toFixed(0)}%`,$l()}),E.viewerLayFlatBtn.addEventListener("click",()=>{var f;const m=jn();if(!m)return;const h=((f=m.boreInfo)==null?void 0:f.boreAxis)||"z";h!=="z"&&Bx(M=>{h==="y"?M.rotateX(-Math.PI/2):h==="x"&&M.rotateY(Math.PI/2)})});const p=()=>{eo(),to(),P.mode==="viewer"&&fn(!1)};E.viewerResetAdjBtn.addEventListener("click",()=>{Ac(),P.mode==="viewer"&&fn(!1)}),E.boreAxisGroup.addEventListener("click",m=>{const h=m.target.closest("[data-baxis]");if(!h)return;P.viewer.deform.forcedBoreAxis=h.dataset.baxis;for(const M of E.boreAxisGroup.querySelectorAll(".seg-btn"))M.classList.toggle("active",M===h);const f=jn();if(f){if(f.boreInfo=Ja(f.geometry,P.viewer.deform.forcedBoreAxis),f.existingSprue=Qa(f.geometry,f.boreInfo),Wa(),!P.viewer.deform.sizeTouched){const M=rh(Ka(f.boreInfo.innerDiameterMm));P.viewer.deform.targetUsSize=M,E.deformUsSize.value=String(M)}p()}}),E.showBoreGuide.addEventListener("change",()=>{P.viewer.deform.showBoreGuide=E.showBoreGuide.checked,P.mode==="viewer"&&fn(!1)}),E.deformUsSize.addEventListener("input",()=>{P.viewer.deform.sizeTouched=!0,P.viewer.deform.targetUsSize=parseFloat(E.deformUsSize.value),p()}),E.deformShrinkPct.addEventListener("input",()=>{P.viewer.deform.shrinkPct=parseFloat(E.deformShrinkPct.value),p()}),document.querySelectorAll("[data-deform-shrink]").forEach(m=>{m.addEventListener("click",()=>{const h=parseFloat(m.dataset.deformShrink);E.deformShrinkPct.value=String(h),P.viewer.deform.shrinkPct=h,p()})}),E.deformWidthPct.addEventListener("input",()=>{P.viewer.deform.widthScalePct=parseFloat(E.deformWidthPct.value),p()}),E.deformWallMm.addEventListener("input",()=>{P.viewer.deform.wallDeltaMm=parseFloat(E.deformWallMm.value),p()}),E.deformTaperPct.addEventListener("input",()=>{P.viewer.deform.bottomTaperPct=parseFloat(E.deformTaperPct.value),p()}),E.deformFlipTop.addEventListener("change",()=>{P.viewer.deform.flipTopBottom=E.deformFlipTop.checked,p()}),E.deformComfortMm.addEventListener("input",()=>{P.viewer.deform.comfortFitMm=parseFloat(E.deformComfortMm.value),p()}),E.deformDraftDeg.addEventListener("input",()=>{P.viewer.deform.draftDeg=parseFloat(E.deformDraftDeg.value),p()});const c=()=>{E.viewerSprueOptions.classList.toggle("hidden",!P.viewer.includeSprue),E.viewerSprueDiamVal.textContent=`${P.viewer.sprueDiameterMm.toFixed(2)} mm`,E.viewerSprueLenVal.textContent=`${P.viewer.sprueLengthMm.toFixed(0)} mm`,E.viewerSprueEmbedVal.textContent=`${P.viewer.sprueEmbedMm.toFixed(1)} mm`};c(),E.viewerSprueOverride.addEventListener("change",()=>{P.viewer.overrideSprueLock=E.viewerSprueOverride.checked,Wa(),P.mode==="viewer"&&fn(!1)}),E.viewerIncludeSprue.addEventListener("change",()=>{E.viewerIncludeSprue.disabled||(P.viewer.includeSprue=E.viewerIncludeSprue.checked,c(),P.mode==="viewer"&&fn(!1))}),E.viewerSprueSideGroup.addEventListener("click",m=>{const h=m.target.closest("[data-side]");if(h){P.viewer.sprueSide=h.dataset.side;for(const f of E.viewerSprueSideGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===h);P.mode==="viewer"&&fn(!0)}}),E.viewerSprueDiam.addEventListener("input",()=>{P.viewer.sprueDiameterMm=parseFloat(E.viewerSprueDiam.value),c(),P.mode==="viewer"&&fn(!1)}),E.viewerSprueLen.addEventListener("input",()=>{P.viewer.sprueLengthMm=parseFloat(E.viewerSprueLen.value),c(),P.mode==="viewer"&&fn(!1)}),E.viewerSprueEmbed.addEventListener("input",()=>{P.viewer.sprueEmbedMm=parseFloat(E.viewerSprueEmbed.value),c(),P.mode==="viewer"&&fn(!1)}),E.viewerStandOnSprue.addEventListener("change",()=>{P.viewer.standOnSprueBase=E.viewerStandOnSprue.checked,P.mode==="viewer"&&fn(!0)}),E.viewerIncludeVents.addEventListener("change",()=>{P.viewer.includeVents=E.viewerIncludeVents.checked,P.mode==="viewer"&&fn(!1)}),E.materialGroup.addEventListener("click",m=>{const h=m.target.closest("[data-mat]");if(!h)return;P.viewport.materialPreset=h.dataset.mat;for(const M of E.materialGroup.querySelectorAll(".tb-btn"))M.classList.toggle("active",M===h);const f=P.viewport.materialPreset==="draft";E.draftLegend.classList.toggle("hidden",!f),Ns(),fn(!1)}),E.pullAxisGroup.addEventListener("click",m=>{const h=m.target.closest("[data-pull]");if(!h)return;or(h.dataset.pull);const{geometry:f,scale:M}=Qr();f&&(th(f,M),es(f,M))}),E.toggleWireframe.addEventListener("click",()=>{P.viewport.wireframe=!P.viewport.wireframe,E.toggleWireframe.classList.toggle("active",P.viewport.wireframe),fn(!1)}),E.toggleParting.addEventListener("click",()=>{P.viewport.showPartingPlane=!P.viewport.showPartingPlane,E.toggleParting.classList.toggle("active",P.viewport.showPartingPlane),ii.visible=P.viewport.showPartingPlane}),E.toggleFlask.addEventListener("click",()=>{P.flask.showFlask=!P.flask.showFlask,E.toggleFlask.classList.toggle("active",P.flask.showFlask),ni.visible=P.flask.showFlask}),E.toggleGrid.addEventListener("click",()=>{P.viewport.showGrid=!P.viewport.showGrid,E.toggleGrid.classList.toggle("active",P.viewport.showGrid),Sc.visible=P.viewport.showGrid}),E.cameraGroup.addEventListener("click",m=>{const h=m.target.closest("[data-cam]");h&&Kr(h.dataset.cam)})}async function Gx(){const i=window.location.hostname;if(!(i!=="127.0.0.1"&&i!=="localhost"))try{const e=await fetch("/api/preloaded");if(!e.ok)return;const t=await e.json();if(!Array.isArray(t)||t.length===0)return;for(const n of t){const r=await fetch(`/api/preloaded/${n.index}`);if(!r.ok)continue;const s=await r.arrayBuffer();Ha(n.name,s,s.byteLength)}P.viewer.files.length>0&&Mr("viewer")}catch{}}function Cc(){const i=E.viewport.clientWidth,e=E.viewport.clientHeight;i===0||e===0||(yn.aspect=i/e,yn.updateProjectionMatrix(),Jn.setSize(i,e,!0),Ns())}const Hx=new ResizeObserver(Cc);Hx.observe(E.viewport);function sh(){requestAnimationFrame(sh),Ct.update(),Jn.render(ci,yn)}Vx();Ia();to();Cc();qt(!0);sh();Gx();setTimeout(()=>Kd().catch(()=>{}),800);
