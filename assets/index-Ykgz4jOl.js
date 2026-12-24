(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ec="183",as={ROTATE:0,DOLLY:1,PAN:2},rr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},of=0,Zc=1,lf=2,Fa=1,cf=2,Ns=3,lr=0,Fn=1,Qt=2,Gi=0,os=1,Kc=2,Jc=3,Qc=4,uf=5,vr=100,df=101,hf=102,ff=103,pf=104,mf=200,gf=201,_f=202,vf=203,nl=204,il=205,xf=206,Mf=207,Sf=208,yf=209,bf=210,Ef=211,wf=212,Tf=213,Af=214,rl=0,sl=1,al=2,ds=3,ol=4,ll=5,cl=6,ul=7,tc=0,Cf=1,Rf=2,bi=0,bd=1,Ed=2,wd=3,nc=4,Td=5,Ad=6,Cd=7,Rd=300,Tr=301,hs=302,go=303,_o=304,eo=306,dl=1e3,zi=1001,hl=1002,bn=1003,Pf=1004,sa=1005,Rn=1006,vo=1007,Sr=1008,Kn=1009,Pd=1010,Dd=1011,Xs=1012,ic=1013,wi=1014,ci=1015,Wi=1016,rc=1017,sc=1018,$s=1020,Ld=35902,Id=35899,Fd=1021,Ud=1022,ui=1023,Xi=1026,yr=1027,ac=1028,oc=1029,fs=1030,lc=1031,cc=1033,Ua=33776,Na=33777,Oa=33778,Ba=33779,fl=35840,pl=35841,ml=35842,gl=35843,_l=36196,vl=37492,xl=37496,Ml=37488,Sl=37489,yl=37490,bl=37491,El=37808,wl=37809,Tl=37810,Al=37811,Cl=37812,Rl=37813,Pl=37814,Dl=37815,Ll=37816,Il=37817,Fl=37818,Ul=37819,Nl=37820,Ol=37821,Bl=36492,kl=36494,zl=36495,Vl=36283,Gl=36284,Hl=36285,Wl=36286,Df=3200,uc=0,Lf=1,nr="",jn="srgb",ps="srgb-linear",Ha="linear",Gt="srgb",Fr=7680,eu=519,If=512,Ff=513,Uf=514,dc=515,Nf=516,Of=517,hc=518,Bf=519,tu=35044,nu="300 es",yi=2e3,qs=2001;function kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){const i=Wa("canvas");return i.style.display="block",i}const iu={};function ru(...i){const e="THREE."+i.shift();console.log(e,...i)}function Nd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Nd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pt(...i){i=Nd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xa(...i){const e=i.join(" ");e in iu||(iu[e]=!0,ot(...i))}function Vf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Gf={[rl]:sl,[al]:cl,[ol]:ul,[ds]:ll,[sl]:rl,[cl]:al,[ul]:ol,[ll]:ds};class Cr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let su=1234567;const zs=Math.PI/180,Ys=180/Math.PI;function gs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function fc(i,e){return(i%e+e)%e}function Hf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Wf(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function Xf(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function $f(i,e=1){return e-Math.abs(fc(i,e*2)-e)}function qf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zf(i,e){return i+Math.random()*(e-i)}function Kf(i){return i*(.5-Math.random())}function Jf(i){i!==void 0&&(su=i);let e=su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qf(i){return i*zs}function ep(i){return i*Ys}function tp(i){return(i&i-1)===0&&i!==0}function np(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rp(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),f=a((e+n)/2),p=s((e-n)/2),u=a((e-n)/2),g=s((n-e)/2),_=a((n-e)/2);switch(r){case"XYX":i.set(o*f,c*p,c*u,o*l);break;case"YZY":i.set(c*u,o*f,c*p,o*l);break;case"ZXZ":i.set(c*p,c*u,o*f,o*l);break;case"XZX":i.set(o*f,c*_,c*g,o*l);break;case"YXY":i.set(c*g,o*f,c*_,o*l);break;case"ZYZ":i.set(c*_,c*g,o*f,o*l);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Er={DEG2RAD:zs,RAD2DEG:Ys,generateUUID:gs,clamp:yt,euclideanModulo:fc,mapLinear:Hf,inverseLerp:Wf,lerp:Vs,damp:Xf,pingpong:$f,smoothstep:qf,smootherstep:Yf,randInt:jf,randFloat:Zf,randFloatSpread:Kf,seededRandom:Jf,degToRad:Qf,radToDeg:ep,isPowerOfTwo:tp,ceilPowerOfTwo:np,floorPowerOfTwo:ip,setQuaternionFromProperEuler:rp,normalize:Ln,denormalize:Jr};class ct{constructor(e=0,t=0){ct.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ti{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],f=n[r+2],p=n[r+3],u=s[a+0],g=s[a+1],_=s[a+2],m=s[a+3];if(p!==m||c!==u||l!==g||f!==_){let d=c*u+l*g+f*_+p*m;d<0&&(u=-u,g=-g,_=-_,m=-m,d=-d);let h=1-o;if(d<.9995){const M=Math.acos(d),E=Math.sin(M);h=Math.sin(h*M)/E,o=Math.sin(o*M)/E,c=c*h+u*o,l=l*h+g*o,f=f*h+_*o,p=p*h+m*o}else{c=c*h+u*o,l=l*h+g*o,f=f*h+_*o,p=p*h+m*o;const M=1/Math.sqrt(c*c+l*l+f*f+p*p);c*=M,l*=M,f*=M,p*=M}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],f=n[r+3],p=s[a],u=s[a+1],g=s[a+2],_=s[a+3];return e[t]=o*_+f*p+c*g-l*u,e[t+1]=c*_+f*u+l*p-o*g,e[t+2]=l*_+f*g+o*u-c*p,e[t+3]=f*_-o*p-c*u-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(r/2),p=o(s/2),u=c(n/2),g=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=u*f*p+l*g*_,this._y=l*g*p-u*f*_,this._z=l*f*_+u*g*p,this._w=l*f*p-u*g*_;break;case"YXZ":this._x=u*f*p+l*g*_,this._y=l*g*p-u*f*_,this._z=l*f*_-u*g*p,this._w=l*f*p+u*g*_;break;case"ZXY":this._x=u*f*p-l*g*_,this._y=l*g*p+u*f*_,this._z=l*f*_+u*g*p,this._w=l*f*p-u*g*_;break;case"ZYX":this._x=u*f*p-l*g*_,this._y=l*g*p+u*f*_,this._z=l*f*_-u*g*p,this._w=l*f*p+u*g*_;break;case"YZX":this._x=u*f*p+l*g*_,this._y=l*g*p+u*f*_,this._z=l*f*_-u*g*p,this._w=l*f*p-u*g*_;break;case"XZY":this._x=u*f*p-l*g*_,this._y=l*g*p-u*f*_,this._z=l*f*_+u*g*p,this._w=l*f*p+u*g*_;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],p=t[10],u=n+o+p;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(f-c)*g,this._y=(s-l)*g,this._z=(a-r)*g}else if(n>o&&n>p){const g=2*Math.sqrt(1+n-o-p);this._w=(f-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+l)/g}else if(o>p){const g=2*Math.sqrt(1+o-n-p);this._w=(s-l)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+f)/g}else{const g=2*Math.sqrt(1+p-n-o);this._w=(a-r)/g,this._x=(s+l)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+r*l-s*c,this._y=r*f+a*c+s*o-n*l,this._z=s*f+a*l+n*c-r*o,this._w=a*f-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(au.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),f=2*(o*t-s*r),p=2*(s*n-a*t);return this.x=t+c*l+a*p-o*f,this.y=n+c*f+o*l-s*p,this.z=r+c*p+s*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xo.copy(this).projectOnVector(e),this.sub(xo)}reflect(e){return this.sub(xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xo=new O,au=new Ti;class vt{constructor(e,t,n,r,s,a,o,c,l){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],p=n[7],u=n[2],g=n[5],_=n[8],m=r[0],d=r[3],h=r[6],M=r[1],E=r[4],y=r[7],R=r[2],T=r[5],D=r[8];return s[0]=a*m+o*M+c*R,s[3]=a*d+o*E+c*T,s[6]=a*h+o*y+c*D,s[1]=l*m+f*M+p*R,s[4]=l*d+f*E+p*T,s[7]=l*h+f*y+p*D,s[2]=u*m+g*M+_*R,s[5]=u*d+g*E+_*T,s[8]=u*h+g*y+_*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*s*f+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],p=f*a-o*l,u=o*c-f*s,g=l*s-a*c,_=t*p+n*u+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/_;return e[0]=p*m,e[1]=(r*l-f*n)*m,e[2]=(o*n-r*a)*m,e[3]=u*m,e[4]=(f*t-r*c)*m,e[5]=(r*s-o*t)*m,e[6]=g*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*s)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Mo=new vt,ou=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){const i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Gt&&(r.r=Hi(r.r),r.g=Hi(r.g),r.b=Hi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(r.r=ls(r.r),r.g=ls(r.g),r.b=ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?Ha:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Xa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Xa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:e,whitePoint:n,transfer:Ha,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),i}const Dt=sp();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ur;class ap{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=Wa("canvas")),Ur.width=e.width,Ur.height=e.height;const r=Ur.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Hi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let op=0;class pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(So(r[a].image)):s.push(So(r[a]))}else s=So(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ap.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let lp=0;const yo=new O;class Un extends Cr{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,n=zi,r=zi,s=Rn,a=Sr,o=ui,c=Kn,l=Un.DEFAULT_ANISOTROPY,f=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=gs(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yo).x}get height(){return this.source.getSize(yo).y}get depth(){return this.source.getSize(yo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dl:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dl:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Rd;Un.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,t=0,n=0,r=1){an.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],f=c[4],p=c[8],u=c[1],g=c[5],_=c[9],m=c[2],d=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(p-m)<.01&&Math.abs(_-d)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+m)<.1&&Math.abs(_+d)<.1&&Math.abs(l+g+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,y=(g+1)/2,R=(h+1)/2,T=(f+u)/4,D=(p+m)/4,S=(_+d)/4;return E>y&&E>R?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=T/n,s=D/n):y>R?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=T/r,s=S/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=D/s,r=S/s),this.set(n,r,s,t),this}let M=Math.sqrt((d-_)*(d-_)+(p-m)*(p-m)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(d-_)/M,this.y=(p-m)/M,this.z=(u-f)/M,this.w=Math.acos((l+g+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cp extends Cr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new Un(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new pc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends cp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Od extends Un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class up extends Un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wt{constructor(e,t,n,r,s,a,o,c,l,f,p,u,g,_,m,d){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,f,p,u,g,_,m,d)}set(e,t,n,r,s,a,o,c,l,f,p,u,g,_,m,d){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=p,h[14]=u,h[3]=g,h[7]=_,h[11]=m,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Nr.setFromMatrixColumn(e,0).length(),s=1/Nr.setFromMatrixColumn(e,1).length(),a=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const u=a*f,g=a*p,_=o*f,m=o*p;t[0]=c*f,t[4]=-c*p,t[8]=l,t[1]=g+_*l,t[5]=u-m*l,t[9]=-o*c,t[2]=m-u*l,t[6]=_+g*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*f,g=c*p,_=l*f,m=l*p;t[0]=u+m*o,t[4]=_*o-g,t[8]=a*l,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=g*o-_,t[6]=m+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*f,g=c*p,_=l*f,m=l*p;t[0]=u-m*o,t[4]=-a*p,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*f,t[9]=m-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*f,g=a*p,_=o*f,m=o*p;t[0]=c*f,t[4]=_*l-g,t[8]=u*l+m,t[1]=c*p,t[5]=m*l+u,t[9]=g*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,g=a*l,_=o*c,m=o*l;t[0]=c*f,t[4]=m-u*p,t[8]=_*p+g,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=g*p+_,t[10]=u-m*p}else if(e.order==="XZY"){const u=a*c,g=a*l,_=o*c,m=o*l;t[0]=c*f,t[4]=-p,t[8]=l*f,t[1]=u*p+m,t[5]=a*f,t[9]=g*p-_,t[2]=_*p-g,t[6]=o*f,t[10]=m*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dp,e,hp)}lookAt(e,t,n){const r=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ji.crossVectors(n,qn),ji.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ji.crossVectors(n,qn)),ji.normalize(),aa.crossVectors(qn,ji),r[0]=ji.x,r[4]=aa.x,r[8]=qn.x,r[1]=ji.y,r[5]=aa.y,r[9]=qn.y,r[2]=ji.z,r[6]=aa.z,r[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],p=n[5],u=n[9],g=n[13],_=n[2],m=n[6],d=n[10],h=n[14],M=n[3],E=n[7],y=n[11],R=n[15],T=r[0],D=r[4],S=r[8],A=r[12],W=r[1],F=r[5],I=r[9],V=r[13],G=r[2],z=r[6],k=r[10],Y=r[14],ie=r[3],re=r[7],fe=r[11],Ee=r[15];return s[0]=a*T+o*W+c*G+l*ie,s[4]=a*D+o*F+c*z+l*re,s[8]=a*S+o*I+c*k+l*fe,s[12]=a*A+o*V+c*Y+l*Ee,s[1]=f*T+p*W+u*G+g*ie,s[5]=f*D+p*F+u*z+g*re,s[9]=f*S+p*I+u*k+g*fe,s[13]=f*A+p*V+u*Y+g*Ee,s[2]=_*T+m*W+d*G+h*ie,s[6]=_*D+m*F+d*z+h*re,s[10]=_*S+m*I+d*k+h*fe,s[14]=_*A+m*V+d*Y+h*Ee,s[3]=M*T+E*W+y*G+R*ie,s[7]=M*D+E*F+y*z+R*re,s[11]=M*S+E*I+y*k+R*fe,s[15]=M*A+E*V+y*Y+R*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],p=e[6],u=e[10],g=e[14],_=e[3],m=e[7],d=e[11],h=e[15],M=c*g-l*u,E=o*g-l*p,y=o*u-c*p,R=a*g-l*f,T=a*u-c*f,D=a*p-o*f;return t*(m*M-d*E+h*y)-n*(_*M-d*R+h*T)+r*(_*E-m*R+h*D)-s*(_*y-m*T+d*D)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],p=e[9],u=e[10],g=e[11],_=e[12],m=e[13],d=e[14],h=e[15],M=t*o-n*a,E=t*c-r*a,y=t*l-s*a,R=n*c-r*o,T=n*l-s*o,D=r*l-s*c,S=f*m-p*_,A=f*d-u*_,W=f*h-g*_,F=p*d-u*m,I=p*h-g*m,V=u*h-g*d,G=M*V-E*I+y*F+R*W-T*A+D*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/G;return e[0]=(o*V-c*I+l*F)*z,e[1]=(r*I-n*V-s*F)*z,e[2]=(m*D-d*T+h*R)*z,e[3]=(u*T-p*D-g*R)*z,e[4]=(c*W-a*V-l*A)*z,e[5]=(t*V-r*W+s*A)*z,e[6]=(d*y-_*D-h*E)*z,e[7]=(f*D-u*y+g*E)*z,e[8]=(a*I-o*W+l*S)*z,e[9]=(n*W-t*I-s*S)*z,e[10]=(_*T-m*y+h*M)*z,e[11]=(p*y-f*T-g*M)*z,e[12]=(o*A-a*F-c*S)*z,e[13]=(t*F-n*A+r*S)*z,e[14]=(m*E-_*R-d*M)*z,e[15]=(f*R-p*E+u*M)*z,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,f=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,f*o+n,f*c-r*a,0,l*c-r*o,f*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,f=a+a,p=o+o,u=s*l,g=s*f,_=s*p,m=a*f,d=a*p,h=o*p,M=c*l,E=c*f,y=c*p,R=n.x,T=n.y,D=n.z;return r[0]=(1-(m+h))*R,r[1]=(g+y)*R,r[2]=(_-E)*R,r[3]=0,r[4]=(g-y)*T,r[5]=(1-(u+h))*T,r[6]=(d+M)*T,r[7]=0,r[8]=(_+E)*D,r[9]=(d-M)*D,r[10]=(1-(u+m))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Nr.set(r[0],r[1],r[2]).length();const o=Nr.set(r[4],r[5],r[6]).length(),c=Nr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ti.copy(this);const l=1/a,f=1/o,p=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=f,ti.elements[5]*=f,ti.elements[6]*=f,ti.elements[8]*=p,ti.elements[9]*=p,ti.elements[10]*=p,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=yi,c=!1){const l=this.elements,f=2*s/(t-e),p=2*s/(n-r),u=(t+e)/(t-e),g=(n+r)/(n-r);let _,m;if(c)_=s/(a-s),m=a*s/(a-s);else if(o===yi)_=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===qs)_=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=yi,c=!1){const l=this.elements,f=2/(t-e),p=2/(n-r),u=-(t+e)/(t-e),g=-(n+r)/(n-r);let _,m;if(c)_=1/(a-s),m=a/(a-s);else if(o===yi)_=-2/(a-s),m=-(a+s)/(a-s);else if(o===qs)_=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=_,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Nr=new O,ti=new Wt,dp=new O(0,0,0),hp=new O(1,1,1),ji=new O,aa=new O,qn=new O,cu=new Wt,uu=new Ti;class di{constructor(e=0,t=0,n=0,r=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],f=r[9],p=r[2],u=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uu.setFromEuler(this),this.setFromQuaternion(uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class mc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fp=0;const du=new O,Or=new Ti,Pi=new Wt,oa=new O,Es=new O,pp=new O,mp=new Ti,hu=new O(1,0,0),fu=new O(0,1,0),pu=new O(0,0,1),mu={type:"added"},gp={type:"removed"},Br={type:"childadded",child:null},bo={type:"childremoved",child:null};class pn extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new O,t=new di,n=new Ti,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Wt},normalMatrix:{value:new vt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(hu,e)}rotateY(e){return this.rotateOnAxis(fu,e)}rotateZ(e){return this.rotateOnAxis(pu,e)}translateOnAxis(e,t){return du.copy(e).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hu,e)}translateY(e){return this.translateOnAxis(fu,e)}translateZ(e){return this.translateOnAxis(pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Es,oa,this.up):Pi.lookAt(oa,Es,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(Pi),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mu),Br.child=e,this.dispatchEvent(Br),Br.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mu),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),p=a(e.shapes),u=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}pn.DEFAULT_UP=new O(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Vi extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _p={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const m of e.hand.values()){const d=t.getJointPose(m,n),h=this._getHandJoint(l,m);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}const f=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=f.position.distanceTo(p.position),g=.02,_=.005;l.inputState.pinching&&u>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},la={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class bt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=fc(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=wo(a,s,e+1/3),this.g=wo(a,s,e),this.b=wo(a,s,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=jn){function n(s){s!==void 0&&parseFloat(s)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){const n=Bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return Dt.workingToColorSpace(Tn.copy(this),e),Math.round(yt(Tn.r*255,0,255))*65536+Math.round(yt(Tn.g*255,0,255))*256+Math.round(yt(Tn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Tn.copy(this),t);const n=Tn.r,r=Tn.g,s=Tn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const p=a-o;switch(l=f<=.5?p/(a+o):p/(2-a-o),a){case n:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-n)/p+2;break;case s:c=(n-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=jn){Dt.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,n=Tn.g,r=Tn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(la);const n=Vs(Zi.h,la.h,t),r=Vs(Zi.s,la.s,t),s=Vs(Zi.l,la.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new bt;bt.NAMES=Bd;class kd extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ni=new O,Di=new O,To=new O,Li=new O,kr=new O,zr=new O,gu=new O,Ao=new O,Co=new O,Ro=new O,Po=new an,Do=new an,Lo=new an;class li{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ni.subVectors(e,t),r.cross(ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ni.subVectors(r,t),Di.subVectors(n,t),To.subVectors(e,t);const a=ni.dot(ni),o=ni.dot(Di),c=ni.dot(To),l=Di.dot(Di),f=Di.dot(To),p=a*l-o*o;if(p===0)return s.set(0,0,0),null;const u=1/p,g=(l*c-o*f)*u,_=(a*f-o*c)*u;return s.set(1-g-_,_,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Li.x),c.addScaledVector(a,Li.y),c.addScaledVector(o,Li.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Po.setScalar(0),Do.setScalar(0),Lo.setScalar(0),Po.fromBufferAttribute(e,t),Do.fromBufferAttribute(e,n),Lo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Po,s.x),a.addScaledVector(Do,s.y),a.addScaledVector(Lo,s.z),a}static isFrontFacing(e,t,n,r){return ni.subVectors(n,t),Di.subVectors(e,t),ni.cross(Di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ni.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return li.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;kr.subVectors(r,n),zr.subVectors(s,n),Ao.subVectors(e,n);const c=kr.dot(Ao),l=zr.dot(Ao);if(c<=0&&l<=0)return t.copy(n);Co.subVectors(e,r);const f=kr.dot(Co),p=zr.dot(Co);if(f>=0&&p<=f)return t.copy(r);const u=c*p-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(kr,a);Ro.subVectors(e,s);const g=kr.dot(Ro),_=zr.dot(Ro);if(_>=0&&g<=_)return t.copy(s);const m=g*l-c*_;if(m<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(zr,o);const d=f*_-g*p;if(d<=0&&p-f>=0&&g-_>=0)return gu.subVectors(s,r),o=(p-f)/(p-f+(g-_)),t.copy(r).addScaledVector(gu,o);const h=1/(d+m+u);return a=m*h,o=u*h,t.copy(n).addScaledVector(kr,a).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ai{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(s,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),ua.subVectors(this.max,ws),Vr.subVectors(e.a,ws),Gr.subVectors(e.b,ws),Hr.subVectors(e.c,ws),Ki.subVectors(Gr,Vr),Ji.subVectors(Hr,Gr),hr.subVectors(Vr,Hr);let t=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-hr.z,hr.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,hr.z,0,-hr.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-hr.y,hr.x,0];return!Io(t,Vr,Gr,Hr,ua)||(t=[1,0,0,0,1,0,0,0,1],!Io(t,Vr,Gr,Hr,ua))?!1:(da.crossVectors(Ki,Ji),t=[da.x,da.y,da.z],Io(t,Vr,Gr,Hr,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ii=[new O,new O,new O,new O,new O,new O,new O,new O],ii=new O,ca=new Ai,Vr=new O,Gr=new O,Hr=new O,Ki=new O,Ji=new O,hr=new O,ws=new O,ua=new O,da=new O,fr=new O;function Io(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){fr.fromArray(i,s);const o=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),c=e.dot(fr),l=t.dot(fr),f=n.dot(fr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const ln=new O,ha=new ct;let vp=0;class cn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),n=Ln(n,this.array),r=Ln(r,this.array),s=Ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tu&&(e.usage=this.usage),e}}class zd extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vd extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Yt extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const xp=new Ai,Ts=new O,Fo=new O;class Rr{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);const t=Ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ts,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(Fo)),this.expandByPoint(Ts.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Mp=0;const Qn=new Wt,Uo=new pn,Wr=new O,Yn=new Ai,As=new Ai,xn=new O;class jt extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?Vd:zd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return Uo.lookAt(e),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];As.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(Yn.min,As.min),Yn.expandByPoint(xn),xn.addVectors(Yn.max,As.max),Yn.expandByPoint(xn)):(Yn.expandByPoint(As.min),Yn.expandByPoint(As.max))}Yn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(xn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)xn.fromBufferAttribute(o,l),c&&(Wr.fromBufferAttribute(e,l),xn.add(Wr)),r=Math.max(r,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let S=0;S<n.count;S++)o[S]=new O,c[S]=new O;const l=new O,f=new O,p=new O,u=new ct,g=new ct,_=new ct,m=new O,d=new O;function h(S,A,W){l.fromBufferAttribute(n,S),f.fromBufferAttribute(n,A),p.fromBufferAttribute(n,W),u.fromBufferAttribute(s,S),g.fromBufferAttribute(s,A),_.fromBufferAttribute(s,W),f.sub(l),p.sub(l),g.sub(u),_.sub(u);const F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(F),d.copy(p).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(F),o[S].add(m),o[A].add(m),o[W].add(m),c[S].add(d),c[A].add(d),c[W].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let S=0,A=M.length;S<A;++S){const W=M[S],F=W.start,I=W.count;for(let V=F,G=F+I;V<G;V+=3)h(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const E=new O,y=new O,R=new O,T=new O;function D(S){R.fromBufferAttribute(r,S),T.copy(R);const A=o[S];E.copy(A),E.sub(R.multiplyScalar(R.dot(A))).normalize(),y.crossVectors(T,A);const F=y.dot(c[S])<0?-1:1;a.setXYZW(S,E.x,E.y,E.z,F)}for(let S=0,A=M.length;S<A;++S){const W=M[S],F=W.start,I=W.count;for(let V=F,G=F+I;V<G;V+=3)D(e.getX(V+0)),D(e.getX(V+1)),D(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);const r=new O,s=new O,a=new O,o=new O,c=new O,l=new O,f=new O,p=new O;if(e)for(let u=0,g=e.count;u<g;u+=3){const _=e.getX(u+0),m=e.getX(u+1),d=e.getX(u+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,d),f.subVectors(a,s),p.subVectors(r,s),f.cross(p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,d),o.add(f),c.add(f),l.add(f),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let u=0,g=t.count;u<g;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),p.subVectors(r,s),f.cross(p),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,c){const l=o.array,f=o.itemSize,p=o.normalized,u=new l.constructor(c.length*f);let g=0,_=0;for(let m=0,d=c.length;m<d;m++){o.isInterleavedBufferAttribute?g=c[m]*o.data.stride+o.offset:g=c[m]*f;for(let h=0;h<f;h++)u[_++]=l[g++]}return new cn(u,f,p)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let f=0,p=l.length;f<p;f++){const u=l[f],g=e(u,n);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let p=0,u=l.length;p<u;p++){const g=l[p];f.push(g.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],p=s[l];for(let u=0,g=p.length;u<g;u++)f.push(p[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,f=a.length;l<f;l++){const p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Sp=0;class Pr extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=os,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==lr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==vr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Fi=new O,No=new O,fa=new O,Qi=new O,Oo=new O,pa=new O,Bo=new O;class to{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){No.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(No);const s=e.distanceTo(t)*.5,a=-this.direction.dot(fa),o=Qi.dot(this.direction),c=-Qi.dot(fa),l=Qi.lengthSq(),f=Math.abs(1-a*a);let p,u,g,_;if(f>0)if(p=a*c-o,u=a*o-c,_=s*f,p>=0)if(u>=-_)if(u<=_){const m=1/f;p*=m,u*=m,g=p*(p+a*u+2*o)+u*(a*p+u+2*c)+l}else u=s,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*c)+l;else u=-s,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*c)+l;else u<=-_?(p=Math.max(0,-(-a*s+o)),u=p>0?-s:Math.min(Math.max(-s,-c),s),g=-p*p+u*(u+2*c)+l):u<=_?(p=0,u=Math.min(Math.max(-s,-c),s),g=u*(u+2*c)+l):(p=Math.max(0,-(a*s+o)),u=p>0?s:Math.min(Math.max(-s,-c),s),g=-p*p+u*(u+2*c)+l);else u=a>0?-s:s,p=Math.max(0,-(a*u+o)),g=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(No).addScaledVector(fa,u),g}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);const n=Fi.dot(this.direction),r=Fi.dot(Fi)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,r,s){Oo.subVectors(t,e),pa.subVectors(n,e),Bo.crossVectors(Oo,pa);let a=this.direction.dot(Bo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,e);const c=o*this.direction.dot(pa.crossVectors(Qi,pa));if(c<0)return null;const l=o*this.direction.dot(Oo.cross(Qi));if(l<0||c+l>a)return null;const f=-o*Qi.dot(Bo);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hi extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _u=new Wt,pr=new to,ma=new Rr,vu=new O,ga=new O,_a=new O,va=new O,ko=new O,xa=new O,xu=new O,Ma=new O;class Ht extends pn{constructor(e=new jt,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){xa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=o[c],p=s[c];f!==0&&(ko.fromBufferAttribute(p,e),a?xa.addScaledVector(ko,f):xa.addScaledVector(ko.sub(t),f))}t.add(xa)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),pr.copy(e.ray).recast(e.near),!(ma.containsPoint(pr.origin)===!1&&(pr.intersectSphere(ma,vu)===null||pr.origin.distanceToSquared(vu)>(e.far-e.near)**2))&&(_u.copy(s).invert(),pr.copy(e.ray).applyMatrix4(_u),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,p=s.attributes.normal,u=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,m=u.length;_<m;_++){const d=u[_],h=a[d.materialIndex],M=Math.max(d.start,g.start),E=Math.min(o.count,Math.min(d.start+d.count,g.start+g.count));for(let y=M,R=E;y<R;y+=3){const T=o.getX(y),D=o.getX(y+1),S=o.getX(y+2);r=Sa(this,h,e,n,l,f,p,T,D,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const _=Math.max(0,g.start),m=Math.min(o.count,g.start+g.count);for(let d=_,h=m;d<h;d+=3){const M=o.getX(d),E=o.getX(d+1),y=o.getX(d+2);r=Sa(this,a,e,n,l,f,p,M,E,y),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,m=u.length;_<m;_++){const d=u[_],h=a[d.materialIndex],M=Math.max(d.start,g.start),E=Math.min(c.count,Math.min(d.start+d.count,g.start+g.count));for(let y=M,R=E;y<R;y+=3){const T=y,D=y+1,S=y+2;r=Sa(this,h,e,n,l,f,p,T,D,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const _=Math.max(0,g.start),m=Math.min(c.count,g.start+g.count);for(let d=_,h=m;d<h;d+=3){const M=d,E=d+1,y=d+2;r=Sa(this,a,e,n,l,f,p,M,E,y),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}}function yp(i,e,t,n,r,s,a,o){let c;if(e.side===Fn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===lr,o),c===null)return null;Ma.copy(o),Ma.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ma);return l<t.near||l>t.far?null:{distance:l,point:Ma.clone(),object:i}}function Sa(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,ga),i.getVertexPosition(c,_a),i.getVertexPosition(l,va);const f=yp(i,e,t,n,ga,_a,va,xu);if(f){const p=new O;li.getBarycoord(xu,ga,_a,va,p),r&&(f.uv=li.getInterpolatedAttribute(r,o,c,l,p,new ct)),s&&(f.uv1=li.getInterpolatedAttribute(s,o,c,l,p,new ct)),a&&(f.normal=li.getInterpolatedAttribute(a,o,c,l,p,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new O,materialIndex:0};li.getNormal(ga,_a,va,u.normal),f.face=u,f.barycoord=p}return f}class Gd extends Un{constructor(e=null,t=1,n=1,r,s,a,o,c,l=bn,f=bn,p,u){super(null,a,o,c,l,f,r,s,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mu extends cn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xr=new Wt,Su=new Wt,ya=[],yu=new Ai,bp=new Wt,Cs=new Ht,Rs=new Rr;class Ep extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mu(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,bp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),yu.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(yu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Rs.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xr),Su.multiplyMatrices(n,Xr),Cs.matrixWorld=Su,Cs.raycast(e,ya);for(let a=0,o=ya.length;a<o;a++){const c=ya[a];c.instanceId=s,c.object=this,t.push(c)}ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gd(new Float32Array(r*this.count),r,this.count,ac,ci));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zo=new O,wp=new O,Tp=new vt;class Oi{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=zo.subVectors(n,t).cross(wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(zo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Tp.getNormalMatrix(e),r=this.coplanarPoint(zo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mr=new Rr,Ap=new ct(.5,.5),ba=new O;class gc{constructor(e=new Oi,t=new Oi,n=new Oi,r=new Oi,s=new Oi,a=new Oi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],f=s[4],p=s[5],u=s[6],g=s[7],_=s[8],m=s[9],d=s[10],h=s[11],M=s[12],E=s[13],y=s[14],R=s[15];if(r[0].setComponents(l-a,g-f,h-_,R-M).normalize(),r[1].setComponents(l+a,g+f,h+_,R+M).normalize(),r[2].setComponents(l+o,g+p,h+m,R+E).normalize(),r[3].setComponents(l-o,g-p,h-m,R-E).normalize(),n)r[4].setComponents(c,u,d,y).normalize(),r[5].setComponents(l-c,g-u,h-d,R-y).normalize();else if(r[4].setComponents(l-c,g-u,h-d,R-y).normalize(),t===yi)r[5].setComponents(l+c,g+u,h+d,R+y).normalize();else if(t===qs)r[5].setComponents(c,u,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);const t=Ap.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ba.x=r.normal.x>0?e.max.x:e.min.x,ba.y=r.normal.y>0?e.max.y:e.min.y,ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ar extends Pr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $a=new O,qa=new O,bu=new Wt,Ps=new to,Ea=new Rr,Vo=new O,Eu=new O;class js extends pn{constructor(e=new jt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)$a.fromBufferAttribute(t,r-1),qa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=$a.distanceTo(qa);e.setAttribute("lineDistance",new Yt(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ea.radius+=s,e.ray.intersectsSphere(Ea)===!1)return;bu.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(bu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){const g=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let m=g,d=_-1;m<d;m+=l){const h=f.getX(m),M=f.getX(m+1),E=wa(this,e,Ps,c,h,M,m);E&&t.push(E)}if(this.isLineLoop){const m=f.getX(_-1),d=f.getX(g),h=wa(this,e,Ps,c,m,d,_-1);h&&t.push(h)}}else{const g=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let m=g,d=_-1;m<d;m+=l){const h=wa(this,e,Ps,c,m,m+1,m);h&&t.push(h)}if(this.isLineLoop){const m=wa(this,e,Ps,c,_-1,g,_-1);m&&t.push(m)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function wa(i,e,t,n,r,s,a){const o=i.geometry.attributes.position;if($a.fromBufferAttribute(o,r),qa.fromBufferAttribute(o,s),t.distanceSqToSegment($a,qa,Vo,Eu)>n)return;Vo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Vo);if(!(l<e.near||l>e.far))return{distance:l,point:Eu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const wu=new O,Tu=new O;class Cp extends js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)wu.fromBufferAttribute(t,r),Tu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+wu.distanceTo(Tu);e.setAttribute("lineDistance",new Yt(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rp extends js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Hd extends Un{constructor(e=[],t=Tr,n,r,s,a,o,c,l,f){super(e,t,n,r,s,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zs extends Un{constructor(e,t,n=wi,r,s,a,o=bn,c=bn,l,f=Xi,p=1){if(f!==Xi&&f!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:p};super(u,r,s,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Pp extends Zs{constructor(e,t=wi,n=Tr,r,s,a=bn,o=bn,c,l=Xi){const f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,n,r,s,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Wd extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _s extends jt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],f=[],p=[];let u=0,g=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(p,2));function _(m,d,h,M,E,y,R,T,D,S,A){const W=y/D,F=R/S,I=y/2,V=R/2,G=T/2,z=D+1,k=S+1;let Y=0,ie=0;const re=new O;for(let fe=0;fe<k;fe++){const Ee=fe*F-V;for(let Ae=0;Ae<z;Ae++){const ze=Ae*W-I;re[m]=ze*M,re[d]=Ee*E,re[h]=G,l.push(re.x,re.y,re.z),re[m]=0,re[d]=0,re[h]=T>0?1:-1,f.push(re.x,re.y,re.z),p.push(Ae/D),p.push(1-fe/S),Y+=1}}for(let fe=0;fe<S;fe++)for(let Ee=0;Ee<D;Ee++){const Ae=u+Ee+z*fe,ze=u+Ee+z*(fe+1),pt=u+(Ee+1)+z*(fe+1),ht=u+(Ee+1)+z*fe;c.push(Ae,ze,ht),c.push(ze,pt,ht),ie+=6}o.addGroup(g,ie,A),g+=ie,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _c extends jt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],c=[],l=new O,f=new ct;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){const g=n+p/t*r;l.x=e*Math.cos(g),l.y=e*Math.sin(g),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,c.push(f.x,f.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(o,3)),this.setAttribute("uv",new Yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vc extends jt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],p=[],u=[],g=[];let _=0;const m=[],d=n/2;let h=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(g,2));function M(){const y=new O,R=new O;let T=0;const D=(t-e)/n;for(let S=0;S<=s;S++){const A=[],W=S/s,F=W*(t-e)+e;for(let I=0;I<=r;I++){const V=I/r,G=V*c+o,z=Math.sin(G),k=Math.cos(G);R.x=F*z,R.y=-W*n+d,R.z=F*k,p.push(R.x,R.y,R.z),y.set(z,D,k).normalize(),u.push(y.x,y.y,y.z),g.push(V,1-W),A.push(_++)}m.push(A)}for(let S=0;S<r;S++)for(let A=0;A<s;A++){const W=m[A][S],F=m[A+1][S],I=m[A+1][S+1],V=m[A][S+1];(e>0||A!==0)&&(f.push(W,F,V),T+=3),(t>0||A!==s-1)&&(f.push(F,I,V),T+=3)}l.addGroup(h,T,0),h+=T}function E(y){const R=_,T=new ct,D=new O;let S=0;const A=y===!0?e:t,W=y===!0?1:-1;for(let I=1;I<=r;I++)p.push(0,d*W,0),u.push(0,W,0),g.push(.5,.5),_++;const F=_;for(let I=0;I<=r;I++){const G=I/r*c+o,z=Math.cos(G),k=Math.sin(G);D.x=A*k,D.y=d*W,D.z=A*z,p.push(D.x,D.y,D.z),u.push(0,W,0),T.x=z*.5+.5,T.y=k*.5*W+.5,g.push(T.x,T.y),_++}for(let I=0;I<r;I++){const V=R+I,G=F+I;y===!0?f.push(G,G+1,V):f.push(G+1,G,V),S+=3}l.addGroup(h,S,y===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vs extends jt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,f=c+1,p=e/o,u=t/c,g=[],_=[],m=[],d=[];for(let h=0;h<f;h++){const M=h*u-a;for(let E=0;E<l;E++){const y=E*p-s;_.push(y,-M,0),m.push(0,0,1),d.push(E/o),d.push(1-h/c)}}for(let h=0;h<c;h++)for(let M=0;M<o;M++){const E=M+l*h,y=M+l*(h+1),R=M+1+l*(h+1),T=M+1+l*h;g.push(E,y,T),g.push(y,R,T)}this.setIndex(g),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.widthSegments,e.heightSegments)}}class xc extends jt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const f=[],p=new O,u=new O,g=[],_=[],m=[],d=[];for(let h=0;h<=n;h++){const M=[],E=h/n;let y=0;h===0&&a===0?y=.5/t:h===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const T=R/t;p.x=-e*Math.cos(r+T*s)*Math.sin(a+E*o),p.y=e*Math.cos(a+E*o),p.z=e*Math.sin(r+T*s)*Math.sin(a+E*o),_.push(p.x,p.y,p.z),u.copy(p).normalize(),m.push(u.x,u.y,u.z),d.push(T+y,1-E),M.push(l++)}f.push(M)}for(let h=0;h<n;h++)for(let M=0;M<t;M++){const E=f[h][M+1],y=f[h][M],R=f[h+1][M],T=f[h+1][M+1];(h!==0||a>0)&&g.push(E,y,T),(h!==n-1||c<Math.PI)&&g.push(y,R,T)}this.setIndex(g),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ms(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function In(i){const e={};for(let t=0;t<i.length;t++){const n=ms(i[t]);for(const r in n)e[r]=n[r]}return e}function Dp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Lp={clone:ms,merge:In};var Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Up extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bi extends Pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Np extends Pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Op extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bp extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Au extends Ar{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Cu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ru(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ru(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ru(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class kp{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,p){return l.push(f,p),this},this.removeHandler=function(f){const p=l.indexOf(f);return p!==-1&&l.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=l.length;p<u;p+=2){const g=l[p],_=l[p+1];if(g.global&&(g.lastIndex=0),g.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const zp=new kp;class Mc{constructor(e){this.manager=e!==void 0?e:zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class Vp extends Error{constructor(e,t){super(e),this.response=t}}class Gp extends Mc{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Cu.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:r});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ot("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const f=Ui[e],p=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),g=u?parseInt(u):0,_=g!==0;let m=0;const d=new ReadableStream({start(h){M();function M(){p.read().then(({done:E,value:y})=>{if(E)h.close();else{m+=y.byteLength;const R=new ProgressEvent("progress",{lengthComputable:_,loaded:m,total:g});for(let T=0,D=f.length;T<D;T++){const S=f[T];S.onProgress&&S.onProgress(R)}h.enqueue(y),M()}},E=>{h.error(E)})}}});return new Response(d)}else throw new Vp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return l.json();default:if(o==="")return l.text();{const p=/charset="?([^;"\s]*)"?/i.exec(o),u=p&&p[1]?p[1].toLowerCase():void 0,g=new TextDecoder(u);return l.arrayBuffer().then(_=>g.decode(_))}}}).then(l=>{Cu.add(`file:${e}`,l);const f=Ui[e];delete Ui[e];for(let p=0,u=f.length;p<u;p++){const g=f[p];g.onLoad&&g.onLoad(l)}}).catch(l=>{const f=Ui[e];if(f===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let p=0,u=f.length;p<u;p++){const g=f[p];g.onError&&g.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Sc extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Hp extends Sc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Go=new Wt,Pu=new O,Du=new O;class $d{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gc,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pu),Du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Du),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===qs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ta=new O,Aa=new Ti,xi=new O;class qd extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Aa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ta,Aa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const er=new O,Lu=new ct,Iu=new ct;class Zn extends qd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Iu),t.subVectors(Iu,Lu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Wp extends $d{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}}class Xp extends Sc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class yc extends qd{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $p extends $d{constructor(){super(new yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bc extends Sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new $p}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const $r=-90,qr=1;class qp extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Zn($r,qr,e,t);r.layers=this.layers,this.add(r);const s=new Zn($r,qr,e,t);s.layers=this.layers,this.add(s);const a=new Zn($r,qr,e,t);a.layers=this.layers,this.add(a);const o=new Zn($r,qr,e,t);o.layers=this.layers,this.add(o);const c=new Zn($r,qr,e,t);c.layers=this.layers,this.add(c);const l=new Zn($r,qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,f]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,u,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Yp extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Fu=new Wt;class Qs{constructor(e,t,n=0,r=1/0){this.ray=new to(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(Uu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Xl(e[r],this,n,t);return n.sort(Uu),n}}function Uu(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Xl(s[a],e,t,!0)}}class Nu{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Yd extends Cp{constructor(e=10,t=10,n=4473924,r=8947848){n=new bt(n),r=new bt(r);const s=t/2,a=e/t,o=e/2,c=[],l=[];for(let u=0,g=0,_=-o;u<=t;u++,_+=a){c.push(-o,0,_,o,0,_),c.push(_,0,-o,_,0,o);const m=u===s?n:r;m.toArray(l,g),g+=3,m.toArray(l,g),g+=3,m.toArray(l,g),g+=3,m.toArray(l,g),g+=3}const f=new jt;f.setAttribute("position",new Yt(c,3)),f.setAttribute("color",new Yt(l,3));const p=new Ar({vertexColors:!0,toneMapped:!1});super(f,p),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class jp extends Cr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){ot("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Ou(i,e,t,n){const r=Zp(n);switch(t){case Fd:return i*e;case ac:return i*e/r.components*r.byteLength;case oc:return i*e/r.components*r.byteLength;case fs:return i*e*2/r.components*r.byteLength;case lc:return i*e*2/r.components*r.byteLength;case Ud:return i*e*3/r.components*r.byteLength;case ui:return i*e*4/r.components*r.byteLength;case cc:return i*e*4/r.components*r.byteLength;case Ua:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case _l:case vl:case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case yl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case kl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zp(i){switch(i){case Kn:case Pd:return{byteLength:1,components:1};case Xs:case Dd:case Wi:return{byteLength:2,components:1};case rc:case sc:return{byteLength:2,components:4};case wi:case ic:case ci:return{byteLength:4,components:1};case Ld:case Id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ec}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ec);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Kp(i){const e=new WeakMap;function t(o,c){const l=o.array,f=o.usage,p=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),o.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,c,l){const f=c.array,p=c.updateRanges;if(i.bindBuffer(l,o),p.length===0)i.bufferSubData(l,0,f);else{p.sort((g,_)=>g.start-_.start);let u=0;for(let g=1;g<p.length;g++){const _=p[u],m=p[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++u,p[u]=m)}p.length=u+1;for(let g=0,_=p.length;g<_;g++){const m=p[g];i.bufferSubData(l,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Zm=`uniform sampler2D dfgLUT;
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
}`,Km=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,og=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,r0=`#if DEPTH_PACKING == 3200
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
}`,s0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,v0=`#define NORMAL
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
}`,x0=`#define PHONG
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
}`,M0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,E0=`#define TOON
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
}`,w0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,C0=`uniform vec3 color;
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
}`,R0=`uniform float rotation;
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
}`,P0=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Jp,alphahash_pars_fragment:Qp,alphamap_fragment:em,alphamap_pars_fragment:tm,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:rm,aomap_pars_fragment:sm,batching_pars_vertex:am,batching_vertex:om,begin_vertex:lm,beginnormal_vertex:cm,bsdfs:um,iridescence_fragment:dm,bumpmap_pars_fragment:hm,clipping_planes_fragment:fm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:_m,color_pars_fragment:vm,color_pars_vertex:xm,color_vertex:Mm,common:Sm,cube_uv_reflection_fragment:ym,defaultnormal_vertex:bm,displacementmap_pars_vertex:Em,displacementmap_vertex:wm,emissivemap_fragment:Tm,emissivemap_pars_fragment:Am,colorspace_fragment:Cm,colorspace_pars_fragment:Rm,envmap_fragment:Pm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Lm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Wm,envmap_vertex:Fm,fog_vertex:Um,fog_pars_vertex:Nm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:km,lightmap_pars_fragment:zm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Hm,lights_toon_fragment:Xm,lights_toon_pars_fragment:$m,lights_phong_fragment:qm,lights_phong_pars_fragment:Ym,lights_physical_fragment:jm,lights_physical_pars_fragment:Zm,lights_fragment_begin:Km,lights_fragment_maps:Jm,lights_fragment_end:Qm,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:rg,map_pars_fragment:sg,map_particle_fragment:ag,map_particle_pars_fragment:og,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:ug,morphcolor_vertex:dg,morphnormal_vertex:hg,morphtarget_pars_vertex:fg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:_g,normal_pars_vertex:vg,normal_vertex:xg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:Eg,opaque_fragment:wg,packing:Tg,premultiplied_alpha_fragment:Ag,project_vertex:Cg,dithering_fragment:Rg,dithering_pars_fragment:Pg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Fg,shadowmap_vertex:Ug,shadowmask_pars_fragment:Ng,skinbase_vertex:Og,skinning_pars_vertex:Bg,skinning_vertex:kg,skinnormal_vertex:zg,specularmap_fragment:Vg,specularmap_pars_fragment:Gg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:$g,uv_pars_fragment:qg,uv_pars_vertex:Yg,uv_vertex:jg,worldpos_vertex:Zg,background_vert:Kg,background_frag:Jg,backgroundCube_vert:Qg,backgroundCube_frag:e0,cube_vert:t0,cube_frag:n0,depth_vert:i0,depth_frag:r0,distance_vert:s0,distance_frag:a0,equirect_vert:o0,equirect_frag:l0,linedashed_vert:c0,linedashed_frag:u0,meshbasic_vert:d0,meshbasic_frag:h0,meshlambert_vert:f0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:_0,meshnormal_frag:v0,meshphong_vert:x0,meshphong_frag:M0,meshphysical_vert:S0,meshphysical_frag:y0,meshtoon_vert:b0,meshtoon_frag:E0,points_vert:w0,points_frag:T0,shadow_vert:A0,shadow_frag:C0,sprite_vert:R0,sprite_frag:P0},Ue={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Si={basic:{uniforms:In([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:In([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:In([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:In([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:In([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:In([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:In([Ue.points,Ue.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:In([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:In([Ue.common,Ue.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:In([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:In([Ue.sprite,Ue.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:In([Ue.common,Ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:In([Ue.lights,Ue.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Si.physical={uniforms:In([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const Ca={r:0,b:0,g:0},gr=new di,D0=new Wt;function L0(i,e,t,n,r,s){const a=new bt(0);let o=r===!0?0:1,c,l,f=null,p=0,u=null;function g(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){const y=M.backgroundBlurriness>0;E=e.get(E,y)}return E}function _(M){let E=!1;const y=g(M);y===null?d(a,o):y&&y.isColor&&(d(y,1),E=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,E){const y=g(E);y&&(y.isCubeTexture||y.mapping===eo)?(l===void 0&&(l=new Ht(new _s(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ms(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,T,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),gr.copy(E.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(gr)),l.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Gt,(f!==y||p!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,p=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ht(new vs(2,2),new fi({name:"BackgroundMaterial",uniforms:ms(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,E){M.getRGB(Ca,Xd(i)),t.buffers.color.setClear(Ca.r,Ca.g,Ca.b,E,s)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,d(a,o)},render:_,addToRenderList:m,dispose:h}}function I0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(F,I,V,G,z){let k=!1;const Y=p(F,G,V,I);s!==Y&&(s=Y,l(s.object)),k=g(F,G,V,z),k&&_(F,G,V,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(F,I,V,G),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function f(F){return i.deleteVertexArray(F)}function p(F,I,V,G){const z=G.wireframe===!0;let k=n[I.id];k===void 0&&(k={},n[I.id]=k);const Y=F.isInstancedMesh===!0?F.id:0;let ie=k[Y];ie===void 0&&(ie={},k[Y]=ie);let re=ie[V.id];re===void 0&&(re={},ie[V.id]=re);let fe=re[z];return fe===void 0&&(fe=u(c()),re[z]=fe),fe}function u(F){const I=[],V=[],G=[];for(let z=0;z<t;z++)I[z]=0,V[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:G,object:F,attributes:{},index:null}}function g(F,I,V,G){const z=s.attributes,k=I.attributes;let Y=0;const ie=V.getAttributes();for(const re in ie)if(ie[re].location>=0){const Ee=z[re];let Ae=k[re];if(Ae===void 0&&(re==="instanceMatrix"&&F.instanceMatrix&&(Ae=F.instanceMatrix),re==="instanceColor"&&F.instanceColor&&(Ae=F.instanceColor)),Ee===void 0||Ee.attribute!==Ae||Ae&&Ee.data!==Ae.data)return!0;Y++}return s.attributesNum!==Y||s.index!==G}function _(F,I,V,G){const z={},k=I.attributes;let Y=0;const ie=V.getAttributes();for(const re in ie)if(ie[re].location>=0){let Ee=k[re];Ee===void 0&&(re==="instanceMatrix"&&F.instanceMatrix&&(Ee=F.instanceMatrix),re==="instanceColor"&&F.instanceColor&&(Ee=F.instanceColor));const Ae={};Ae.attribute=Ee,Ee&&Ee.data&&(Ae.data=Ee.data),z[re]=Ae,Y++}s.attributes=z,s.attributesNum=Y,s.index=G}function m(){const F=s.newAttributes;for(let I=0,V=F.length;I<V;I++)F[I]=0}function d(F){h(F,0)}function h(F,I){const V=s.newAttributes,G=s.enabledAttributes,z=s.attributeDivisors;V[F]=1,G[F]===0&&(i.enableVertexAttribArray(F),G[F]=1),z[F]!==I&&(i.vertexAttribDivisor(F,I),z[F]=I)}function M(){const F=s.newAttributes,I=s.enabledAttributes;for(let V=0,G=I.length;V<G;V++)I[V]!==F[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function E(F,I,V,G,z,k,Y){Y===!0?i.vertexAttribIPointer(F,I,V,z,k):i.vertexAttribPointer(F,I,V,G,z,k)}function y(F,I,V,G){m();const z=G.attributes,k=V.getAttributes(),Y=I.defaultAttributeValues;for(const ie in k){const re=k[ie];if(re.location>=0){let fe=z[ie];if(fe===void 0&&(ie==="instanceMatrix"&&F.instanceMatrix&&(fe=F.instanceMatrix),ie==="instanceColor"&&F.instanceColor&&(fe=F.instanceColor)),fe!==void 0){const Ee=fe.normalized,Ae=fe.itemSize,ze=e.get(fe);if(ze===void 0)continue;const pt=ze.buffer,ht=ze.type,ae=ze.bytesPerElement,me=ht===i.INT||ht===i.UNSIGNED_INT||fe.gpuType===ic;if(fe.isInterleavedBufferAttribute){const Me=fe.data,Je=Me.stride,He=fe.offset;if(Me.isInstancedInterleavedBuffer){for(let tt=0;tt<re.locationSize;tt++)h(re.location+tt,Me.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let tt=0;tt<re.locationSize;tt++)d(re.location+tt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let tt=0;tt<re.locationSize;tt++)E(re.location+tt,Ae/re.locationSize,ht,Ee,Je*ae,(He+Ae/re.locationSize*tt)*ae,me)}else{if(fe.isInstancedBufferAttribute){for(let Me=0;Me<re.locationSize;Me++)h(re.location+Me,fe.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Me=0;Me<re.locationSize;Me++)d(re.location+Me);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Me=0;Me<re.locationSize;Me++)E(re.location+Me,Ae/re.locationSize,ht,Ee,Ae*ae,Ae/re.locationSize*Me*ae,me)}}else if(Y!==void 0){const Ee=Y[ie];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv(re.location,Ee);break;case 3:i.vertexAttrib3fv(re.location,Ee);break;case 4:i.vertexAttrib4fv(re.location,Ee);break;default:i.vertexAttrib1fv(re.location,Ee)}}}}M()}function R(){A();for(const F in n){const I=n[F];for(const V in I){const G=I[V];for(const z in G){const k=G[z];for(const Y in k)f(k[Y].object),delete k[Y];delete G[z]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;const I=n[F.id];for(const V in I){const G=I[V];for(const z in G){const k=G[z];for(const Y in k)f(k[Y].object),delete k[Y];delete G[z]}}delete n[F.id]}function D(F){for(const I in n){const V=n[I];for(const G in V){const z=V[G];if(z[F.id]===void 0)continue;const k=z[F.id];for(const Y in k)f(k[Y].object),delete k[Y];delete z[F.id]}}}function S(F){for(const I in n){const V=n[I],G=F.isInstancedMesh===!0?F.id:0,z=V[G];if(z!==void 0){for(const k in z){const Y=z[k];for(const ie in Y)f(Y[ie].object),delete Y[ie];delete z[k]}delete V[G],Object.keys(V).length===0&&delete n[I]}}}function A(){W(),a=!0,s!==r&&(s=r,l(s.object))}function W(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:W,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:D,initAttributes:m,enableAttribute:d,disableUnusedAttributes:M}}function F0(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function a(l,f,p){p!==0&&(i.drawArraysInstanced(n,l,f,p),t.update(f,n,p))}function o(l,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,p);let g=0;for(let _=0;_<p;_++)g+=f[_];t.update(g,n,1)}function c(l,f,p,u){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<l.length;_++)a(l[_],f[_],u[_]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m]*u[m];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function U0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(D){return!(D!==ui&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){const S=D===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Kn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ci&&!S)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(ot("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const p=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:_,maxTextureSize:m,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:y,maxSamples:R,samples:T}}function N0(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Oi,o=new vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){const g=p.length!==0||u||n!==0||r;return r=u,n=p.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,u){t=f(p,u,0)},this.setState=function(p,u,g){const _=p.clippingPlanes,m=p.clipIntersection,d=p.clipShadows,h=i.get(p);if(!r||_===null||_.length===0||s&&!d)s?f(null):l();else{const M=s?0:n,E=M*4;let y=h.clippingState||null;c.value=y,y=f(_,u,E,g);for(let R=0;R!==E;++R)y[R]=t[R];h.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(p,u,g,_){const m=p!==null?p.length:0;let d=null;if(m!==0){if(d=c.value,_!==!0||d===null){const h=g+m*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(d===null||d.length<h)&&(d=new Float32Array(h));for(let E=0,y=g;E!==m;++E,y+=4)a.copy(p[E]).applyMatrix4(M,o),a.normal.toArray(d,y),d[y+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,d}}const sr=4,Bu=[.125,.215,.35,.446,.526,.582],xr=20,O0=256,Ds=new yc,ku=new bt;let Ho=null,Wo=0,Xo=0,$o=!1;const B0=new O;class $l{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=B0}=s;Ho=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ho,Wo,Xo),this._renderer.xr.enabled=$o,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Tr||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ho=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Wi,format:ui,colorSpace:ps,depthBuffer:!1},r=zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=k0(s)),this._blurMaterial=V0(s,e,t),this._ggxMaterial=z0(s,e,t)}return r}_compileMaterial(e){const t=new Ht(new jt,e);this._renderer.compile(t,Ds)}_sceneToCubeUV(e,t,n,r,s){const c=new Zn(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,u=p.autoClear,g=p.toneMapping;p.getClearColor(ku),p.toneMapping=bi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new _s,new hi({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1})));const m=this._backgroundBox,d=m.material;let h=!1;const M=e.background;M?M.isColor&&(d.color.copy(M),e.background=null,h=!0):(d.color.copy(ku),h=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(c.up.set(0,l[E],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[E],s.y,s.z)):y===1?(c.up.set(0,0,l[E]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[E],s.z)):(c.up.set(0,l[E],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[E]));const R=this._cubeSize;Yr(r,y*R,E>2?R:0,R,R),p.setRenderTarget(r),h&&p.render(m,c),p.render(e,c)}p.toneMapping=g,p.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Tr||e.mapping===hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Yr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ds)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),p=Math.sqrt(l*l-f*f),u=0+l*1.25,g=p*u,{_lodMax:_}=this,m=this._sizeLods[n],d=3*m*(n>_-sr?n-_+sr:0),h=4*(this._cubeSize-m);c.envMap.value=e.texture,c.roughness.value=g,c.mipInt.value=_-t,Yr(s,d,h,3*m,2*m),r.setRenderTarget(s),r.render(o,Ds),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=_-n,Yr(e,d,h,3*m,2*m),r.setRenderTarget(e),r.render(o,Ds)}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Pt("blur direction must be either latitudinal or longitudinal!");const f=3,p=this._lodMeshes[r];p.material=l;const u=l.uniforms,g=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*xr-1),m=s/_,d=isFinite(s)?1+Math.floor(f*m):xr;d>xr&&ot(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${xr}`);const h=[];let M=0;for(let D=0;D<xr;++D){const S=D/m,A=Math.exp(-S*S/2);h.push(A),D===0?M+=A:D<d&&(M+=2*A)}for(let D=0;D<h.length;D++)h[D]=h[D]/M;u.envMap.value=e.texture,u.samples.value=d,u.weights.value=h,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:E}=this;u.dTheta.value=_,u.mipInt.value=E-n;const y=this._sizeLods[r],R=3*y*(r>E-sr?r-E+sr:0),T=4*(this._cubeSize-y);Yr(t,R,T,3*y,2*y),c.setRenderTarget(t),c.render(p,Ds)}}function k0(i){const e=[],t=[],n=[];let r=i;const s=i-sr+1+Bu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>i-sr?c=Bu[a-i+sr-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),f=-l,p=1+l,u=[f,f,p,f,p,p,f,f,p,p,f,p],g=6,_=6,m=3,d=2,h=1,M=new Float32Array(m*_*g),E=new Float32Array(d*_*g),y=new Float32Array(h*_*g);for(let T=0;T<g;T++){const D=T%3*2/3-1,S=T>2?0:-1,A=[D,S,0,D+2/3,S,0,D+2/3,S+1,0,D,S,0,D+2/3,S+1,0,D,S+1,0];M.set(A,m*_*T),E.set(u,d*_*T);const W=[T,T,T,T,T,T];y.set(W,h*_*T)}const R=new jt;R.setAttribute("position",new cn(M,m)),R.setAttribute("uv",new cn(E,d)),R.setAttribute("faceIndex",new cn(y,h)),n.push(new Ht(R,null)),r>sr&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function zu(i,e,t){const n=new Ei(i,e,t);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function z0(i,e,t){return new fi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:O0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:no(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function V0(i,e,t){const n=new Float32Array(xr),r=new O(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:no(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Vu(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:no(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Gu(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:no(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function no(){return`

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
	`}class Zd extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _s(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Gi});s.uniforms.tEquirect.value=t;const a=new Ht(r,s),o=t.minFilter;return t.minFilter===Sr&&(t.minFilter=Rn),new qp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function G0(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,g=!1){return u==null?null:g?a(u):s(u)}function s(u){if(u&&u.isTexture){const g=u.mapping;if(g===go||g===_o)if(e.has(u)){const _=e.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const m=new Zd(_.height);return m.fromEquirectangularTexture(i,u),e.set(u,m),u.addEventListener("dispose",l),o(m.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const g=u.mapping,_=g===go||g===_o,m=g===Tr||g===hs;if(_||m){let d=t.get(u);const h=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return n===null&&(n=new $l(i)),d=_?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),d.texture;if(d!==void 0)return d.texture;{const M=u.image;return _&&M&&M.height>0||m&&M&&c(M)?(n===null&&(n=new $l(i)),d=_?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,t.set(u,d),u.addEventListener("dispose",f),d.texture):null}}}return u}function o(u,g){return g===go?u.mapping=Tr:g===_o&&(u.mapping=hs),u}function c(u){let g=0;const _=6;for(let m=0;m<_;m++)u[m]!==void 0&&g++;return g===_}function l(u){const g=u.target;g.removeEventListener("dispose",l);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function f(u){const g=u.target;g.removeEventListener("dispose",f);const _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:p}}function H0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Xa("WebGLRenderer: "+n+" extension not supported."),r}}}function W0(i,e,t,n){const r={},s=new WeakMap;function a(p){const u=p.target;u.index!==null&&e.remove(u.index);for(const _ in u.attributes)e.remove(u.attributes[_]);u.removeEventListener("dispose",a),delete r[u.id];const g=s.get(u);g&&(e.remove(g),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(p,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function c(p){const u=p.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER)}function l(p){const u=[],g=p.index,_=p.attributes.position;let m=0;if(_===void 0)return;if(g!==null){const M=g.array;m=g.version;for(let E=0,y=M.length;E<y;E+=3){const R=M[E+0],T=M[E+1],D=M[E+2];u.push(R,T,T,D,D,R)}}else{const M=_.array;m=_.version;for(let E=0,y=M.length/3-1;E<y;E+=3){const R=E+0,T=E+1,D=E+2;u.push(R,T,T,D,D,R)}}const d=new(_.count>=65535?Vd:zd)(u,1);d.version=m;const h=s.get(p);h&&e.remove(h),s.set(p,d)}function f(p){const u=s.get(p);if(u){const g=p.index;g!==null&&u.version<g.version&&l(p)}else l(p);return s.get(p)}return{get:o,update:c,getWireframeAttribute:f}}function X0(i,e,t){let n;function r(u){n=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,g){i.drawElements(n,g,s,u*a),t.update(g,n,1)}function l(u,g,_){_!==0&&(i.drawElementsInstanced(n,g,s,u*a,_),t.update(g,n,_))}function f(u,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,u,0,_);let d=0;for(let h=0;h<_;h++)d+=g[h];t.update(d,n,1)}function p(u,g,_,m){if(_===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<u.length;h++)l(u[h]/a,g[h],m[h]);else{d.multiDrawElementsInstancedWEBGL(n,g,0,s,u,0,m,0,_);let h=0;for(let M=0;M<_;M++)h+=g[M]*m[M];t.update(h,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function $0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function q0(i,e,t){const n=new WeakMap,r=new an;function s(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0;let u=n.get(o);if(u===void 0||u.count!==p){let A=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),_===!0&&(E=2),m===!0&&(E=3);let y=o.attributes.position.count*E,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*R*4*p),D=new Od(T,y,R,p);D.type=ci,D.needsUpdate=!0;const S=E*4;for(let W=0;W<p;W++){const F=d[W],I=h[W],V=M[W],G=y*R*4*W;for(let z=0;z<F.count;z++){const k=z*S;g===!0&&(r.fromBufferAttribute(F,z),T[G+k+0]=r.x,T[G+k+1]=r.y,T[G+k+2]=r.z,T[G+k+3]=0),_===!0&&(r.fromBufferAttribute(I,z),T[G+k+4]=r.x,T[G+k+5]=r.y,T[G+k+6]=r.z,T[G+k+7]=0),m===!0&&(r.fromBufferAttribute(V,z),T[G+k+8]=r.x,T[G+k+9]=r.y,T[G+k+10]=r.z,T[G+k+11]=V.itemSize===4?r.w:1)}}u={count:p,texture:D,size:new ct(y,R)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Y0(i,e,t,n,r){let s=new WeakMap;function a(l){const f=r.render.frame,p=l.geometry,u=e.get(l,p);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,f))),l.isSkinnedMesh){const g=l.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return u}function o(){s=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}const j0={[bd]:"LINEAR_TONE_MAPPING",[Ed]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[nc]:"ACES_FILMIC_TONE_MAPPING",[Ad]:"AGX_TONE_MAPPING",[Cd]:"NEUTRAL_TONE_MAPPING",[Td]:"CUSTOM_TONE_MAPPING"};function Z0(i,e,t,n,r){const s=new Ei(e,t,{type:i,depthBuffer:n,stencilBuffer:r}),a=new Ei(e,t,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),o=new jt;o.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Yt([0,2,0,0,2,0],2));const c=new Up({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Ht(o,c),f=new yc(-1,1,1,-1,0,1);let p=null,u=null,g=!1,_,m=null,d=[],h=!1;this.setSize=function(M,E){s.setSize(M,E),a.setSize(M,E);for(let y=0;y<d.length;y++){const R=d[y];R.setSize&&R.setSize(M,E)}},this.setEffects=function(M){d=M,h=d.length>0&&d[0].isRenderPass===!0;const E=s.width,y=s.height;for(let R=0;R<d.length;R++){const T=d[R];T.setSize&&T.setSize(E,y)}},this.begin=function(M,E){if(g||M.toneMapping===bi&&d.length===0)return!1;if(m=E,E!==null){const y=E.width,R=E.height;(s.width!==y||s.height!==R)&&this.setSize(y,R)}return h===!1&&M.setRenderTarget(s),_=M.toneMapping,M.toneMapping=bi,!0},this.hasRenderPass=function(){return h},this.end=function(M,E){M.toneMapping=_,g=!0;let y=s,R=a;for(let T=0;T<d.length;T++){const D=d[T];if(D.enabled!==!1&&(D.render(M,R,y,E),D.needsSwap!==!1)){const S=y;y=R,R=S}}if(p!==M.outputColorSpace||u!==M.toneMapping){p=M.outputColorSpace,u=M.toneMapping,c.defines={},Dt.getTransfer(p)===Gt&&(c.defines.SRGB_TRANSFER="");const T=j0[u];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(m),M.render(l,f),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),a.dispose(),o.dispose(),c.dispose()}}const Kd=new Un,ql=new Zs(1,1),Jd=new Od,Qd=new up,eh=new Hd,Hu=[],Wu=[],Xu=new Float32Array(16),$u=new Float32Array(9),qu=new Float32Array(4);function xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Hu[r];if(s===void 0&&(s=new Float32Array(r),Hu[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function io(i,e){let t=Wu[e];t===void 0&&(t=new Int32Array(e),Wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function J0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function Q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function t_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),gn(t,n)}}function n_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),gn(t,n)}}function i_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),gn(t,n)}}function r_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function l_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function d_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function h_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ql.compareFunction=t.isReversedDepthBuffer()?hc:dc,s=ql):s=Kd,t.setTexture2D(e||s,r)}function f_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qd,r)}function p_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||eh,r)}function m_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Jd,r)}function g_(i){switch(i){case 5126:return K0;case 35664:return J0;case 35665:return Q0;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return r_;case 35667:case 35671:return s_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function __(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){const t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function x_(i,e){const t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function M_(i,e){const t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function S_(i,e){const t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y_(i,e){const t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b_(i,e){const t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E_(i,e){i.uniform1iv(this.addr,e)}function w_(i,e){i.uniform2iv(this.addr,e)}function T_(i,e){i.uniform3iv(this.addr,e)}function A_(i,e){i.uniform4iv(this.addr,e)}function C_(i,e){i.uniform1uiv(this.addr,e)}function R_(i,e){i.uniform2uiv(this.addr,e)}function P_(i,e){i.uniform3uiv(this.addr,e)}function D_(i,e){i.uniform4uiv(this.addr,e)}function L_(i,e,t){const n=this.cache,r=e.length,s=io(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql:a=Kd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function I_(i,e,t){const n=this.cache,r=e.length,s=io(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Qd,s[a])}function F_(i,e,t){const n=this.cache,r=e.length,s=io(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||eh,s[a])}function U_(i,e,t){const n=this.cache,r=e.length,s=io(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Jd,s[a])}function N_(i){switch(i){case 5126:return __;case 35664:return v_;case 35665:return x_;case 35666:return M_;case 35674:return S_;case 35675:return y_;case 35676:return b_;case 5124:case 35670:return E_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return C_;case 36294:return R_;case 36295:return P_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return U_}}class O_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}}class B_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N_(t.type)}}class k_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Yu(i,e){i.seq.push(e),i.map[e.id]=e}function z_(i,e,t){const n=i.name,r=n.length;for(qo.lastIndex=0;;){const s=qo.exec(n),a=qo.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Yu(t,l===void 0?new O_(o,i,e):new B_(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new k_(o),Yu(t,p)),t=p}}}class ka{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);z_(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function ju(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const V_=37297;let G_=0;function H_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Zu=new vt;function W_(i){Dt._getMatrix(Zu,Dt.workingColorSpace,i);const e=`mat3( ${Zu.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Ha:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ku(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+H_(i.getShaderSource(e),o)}else return s}function X_(i,e){const t=W_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const $_={[bd]:"Linear",[Ed]:"Reinhard",[wd]:"Cineon",[nc]:"ACESFilmic",[Ad]:"AgX",[Cd]:"Neutral",[Td]:"Custom"};function q_(i,e){const t=$_[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ra=new O;function Y_(){Dt.getLuminanceCoefficients(Ra);const i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function Z_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Os(i){return i!==""}function Ju(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(J_,ev)}const Q_=new Map;function ev(i,e){let t=St[e];if(t===void 0){const n=Q_.get(e);if(n!==void 0)t=St[n],ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yl(t)}const tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(tv,nv)}function nv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function td(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const iv={[Fa]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function rv(i){return iv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sv={[Tr]:"ENVMAP_TYPE_CUBE",[hs]:"ENVMAP_TYPE_CUBE",[eo]:"ENVMAP_TYPE_CUBE_UV"};function av(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":sv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const ov={[hs]:"ENVMAP_MODE_REFRACTION"};function lv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ov[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cv={[tc]:"ENVMAP_BLENDING_MULTIPLY",[Cf]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function uv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cv[i.combine]||"ENVMAP_BLENDING_NONE"}function dv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hv(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=rv(t),l=av(t),f=lv(t),p=uv(t),u=dv(t),g=j_(t),_=Z_(s),m=r.createProgram();let d,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Os).join(`
`),d.length>0&&(d+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Os).join(`
`),h.length>0&&(h+=`
`)):(d=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),h=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?St.tonemapping_pars_fragment:"",t.toneMapping!==bi?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=Yl(a),a=Ju(a,t),a=Qu(a,t),o=Yl(o),o=Ju(o,t),o=Qu(o,t),a=ed(a),o=ed(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,h=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=M+d+a,y=M+h+o,R=ju(r,r.VERTEX_SHADER,E),T=ju(r,r.FRAGMENT_SHADER,y);r.attachShader(m,R),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function D(F){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(m)||"",V=r.getShaderInfoLog(R)||"",G=r.getShaderInfoLog(T)||"",z=I.trim(),k=V.trim(),Y=G.trim();let ie=!0,re=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,R,T);else{const fe=Ku(r,R,"vertex"),Ee=Ku(r,T,"fragment");Pt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+z+`
`+fe+`
`+Ee)}else z!==""?ot("WebGLProgram: Program Info Log:",z):(k===""||Y==="")&&(re=!1);re&&(F.diagnostics={runnable:ie,programLog:z,vertexShader:{log:k,prefix:d},fragmentShader:{log:Y,prefix:h}})}r.deleteShader(R),r.deleteShader(T),S=new ka(r,m),A=K_(r,m)}let S;this.getUniforms=function(){return S===void 0&&D(this),S};let A;this.getAttributes=function(){return A===void 0&&D(this),A};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=r.getProgramParameter(m,V_)),W},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=T,this}let fv=0;class pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new mv(e),t.set(e,n)),n}}class mv{constructor(e){this.id=fv++,this.code=e,this.usedTimes=0}}function gv(i,e,t,n,r,s){const a=new mc,o=new pv,c=new Set,l=[],f=new Map,p=n.logarithmicDepthBuffer;let u=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,A,W,F,I){const V=F.fog,G=I.geometry,z=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,k=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,Y=e.get(S.envMap||z,k),ie=Y&&Y.mapping===eo?Y.image.height:null,re=g[S.type];S.precision!==null&&(u=n.getMaxPrecision(S.precision),u!==S.precision&&ot("WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ee=fe!==void 0?fe.length:0;let Ae=0;G.morphAttributes.position!==void 0&&(Ae=1),G.morphAttributes.normal!==void 0&&(Ae=2),G.morphAttributes.color!==void 0&&(Ae=3);let ze,pt,ht,ae;if(re){const At=Si[re];ze=At.vertexShader,pt=At.fragmentShader}else ze=S.vertexShader,pt=S.fragmentShader,o.update(S),ht=o.getVertexShaderID(S),ae=o.getFragmentShaderID(S);const me=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Je=I.isInstancedMesh===!0,He=I.isBatchedMesh===!0,tt=!!S.map,Tt=!!S.matcap,Ye=!!Y,ut=!!S.aoMap,xt=!!S.lightMap,it=!!S.bumpMap,It=!!S.normalMap,$=!!S.displacementMap,Nt=!!S.emissiveMap,Mt=!!S.metalnessMap,mt=!!S.roughnessMap,De=S.anisotropy>0,N=S.clearcoat>0,w=S.dispersion>0,Z=S.iridescence>0,ue=S.sheen>0,he=S.transmission>0,ce=De&&!!S.anisotropyMap,ye=N&&!!S.clearcoatMap,Se=N&&!!S.clearcoatNormalMap,we=N&&!!S.clearcoatRoughnessMap,nt=Z&&!!S.iridescenceMap,pe=Z&&!!S.iridescenceThicknessMap,Te=ue&&!!S.sheenColorMap,We=ue&&!!S.sheenRoughnessMap,$e=!!S.specularMap,Ie=!!S.specularColorMap,st=!!S.specularIntensityMap,j=he&&!!S.transmissionMap,Re=he&&!!S.thicknessMap,Ce=!!S.gradientMap,Be=!!S.alphaMap,_e=S.alphaTest>0,oe=!!S.alphaHash,ke=!!S.extensions;let rt=bi;S.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(rt=i.toneMapping);const Ft={shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:ze,fragmentShader:pt,defines:S.defines,customVertexShaderID:ht,customFragmentShaderID:ae,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:He,batchingColor:He&&I._colorsTexture!==null,instancing:Je,instancingColor:Je&&I.instanceColor!==null,instancingMorph:Je&&I.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ps,alphaToCoverage:!!S.alphaToCoverage,map:tt,matcap:Tt,envMap:Ye,envMapMode:Ye&&Y.mapping,envMapCubeUVHeight:ie,aoMap:ut,lightMap:xt,bumpMap:it,normalMap:It,displacementMap:$,emissiveMap:Nt,normalMapObjectSpace:It&&S.normalMapType===Lf,normalMapTangentSpace:It&&S.normalMapType===uc,metalnessMap:Mt,roughnessMap:mt,anisotropy:De,anisotropyMap:ce,clearcoat:N,clearcoatMap:ye,clearcoatNormalMap:Se,clearcoatRoughnessMap:we,dispersion:w,iridescence:Z,iridescenceMap:nt,iridescenceThicknessMap:pe,sheen:ue,sheenColorMap:Te,sheenRoughnessMap:We,specularMap:$e,specularColorMap:Ie,specularIntensityMap:st,transmission:he,transmissionMap:j,thicknessMap:Re,gradientMap:Ce,opaque:S.transparent===!1&&S.blending===os&&S.alphaToCoverage===!1,alphaMap:Be,alphaTest:_e,alphaHash:oe,combine:S.combine,mapUv:tt&&_(S.map.channel),aoMapUv:ut&&_(S.aoMap.channel),lightMapUv:xt&&_(S.lightMap.channel),bumpMapUv:it&&_(S.bumpMap.channel),normalMapUv:It&&_(S.normalMap.channel),displacementMapUv:$&&_(S.displacementMap.channel),emissiveMapUv:Nt&&_(S.emissiveMap.channel),metalnessMapUv:Mt&&_(S.metalnessMap.channel),roughnessMapUv:mt&&_(S.roughnessMap.channel),anisotropyMapUv:ce&&_(S.anisotropyMap.channel),clearcoatMapUv:ye&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Se&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(S.sheenRoughnessMap.channel),specularMapUv:$e&&_(S.specularMap.channel),specularColorMapUv:Ie&&_(S.specularColorMap.channel),specularIntensityMapUv:st&&_(S.specularIntensityMap.channel),transmissionMapUv:j&&_(S.transmissionMap.channel),thicknessMapUv:Re&&_(S.thicknessMap.channel),alphaMapUv:Be&&_(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(It||De),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(tt||Be),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||G.attributes.normal===void 0&&It===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Me,skinning:I.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ae,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:tt&&S.map.isVideoTexture===!0&&Dt.getTransfer(S.map.colorSpace)===Gt,decodeVideoTextureEmissive:Nt&&S.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(S.emissiveMap.colorSpace)===Gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Qt,flipSided:S.side===Fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function d(S){const A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(const W in S.defines)A.push(W),A.push(S.defines[W]);return S.isRawShaderMaterial===!1&&(h(A,S),M(A,S),A.push(i.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function h(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function M(S,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),S.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),S.push(a.mask)}function E(S){const A=g[S.type];let W;if(A){const F=Si[A];W=Lp.clone(F.uniforms)}else W=S.uniforms;return W}function y(S,A){let W=f.get(A);return W!==void 0?++W.usedTimes:(W=new hv(i,A,S,r),l.push(W),f.set(A,W)),W}function R(S){if(--S.usedTimes===0){const A=l.indexOf(S);l[A]=l[l.length-1],l.pop(),f.delete(S.cacheKey),S.destroy()}}function T(S){o.remove(S)}function D(){o.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:E,acquireProgram:y,releaseProgram:R,releaseShaderCache:T,programs:l,dispose:D}}function _v(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function id(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,m,d,h){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:m,renderOrder:u.renderOrder,z:d,group:h},i[e]=M):(M.id=u.id,M.object=u,M.geometry=g,M.material=_,M.materialVariant=a(u),M.groupOrder=m,M.renderOrder=u.renderOrder,M.z=d,M.group=h),e++,M}function c(u,g,_,m,d,h){const M=o(u,g,_,m,d,h);_.transmission>0?n.push(M):_.transparent===!0?r.push(M):t.push(M)}function l(u,g,_,m,d,h){const M=o(u,g,_,m,d,h);_.transmission>0?n.unshift(M):_.transparent===!0?r.unshift(M):t.unshift(M)}function f(u,g){t.length>1&&t.sort(u||vv),n.length>1&&n.sort(g||nd),r.length>1&&r.sort(g||nd)}function p(){for(let u=e,g=i.length;u<g;u++){const _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:p,sort:f}}function xv(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new id,i.set(n,[a])):r>=s.length?(a=new id,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new bt};break;case"SpotLight":t={position:new O,direction:new O,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Sv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let yv=0;function bv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ev(i){const e=new Mv,t=Sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const r=new O,s=new Wt,a=new Wt;function o(l){let f=0,p=0,u=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let g=0,_=0,m=0,d=0,h=0,M=0,E=0,y=0,R=0,T=0,D=0;l.sort(bv);for(let A=0,W=l.length;A<W;A++){const F=l[A],I=F.color,V=F.intensity,G=F.distance;let z=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===fs?z=F.shadow.map.texture:z=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=I.r*V,p+=I.g*V,u+=I.b*V;else if(F.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(F.sh.coefficients[k],V);D++}else if(F.isDirectionalLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const Y=F.shadow,ie=t.get(F);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=F.shadow.matrix,M++}n.directional[g]=k,g++}else if(F.isSpotLight){const k=e.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(I).multiplyScalar(V),k.distance=G,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,n.spot[m]=k;const Y=F.shadow;if(F.map&&(n.spotLightMap[R]=F.map,R++,Y.updateMatrices(F),F.castShadow&&T++),n.spotLightMatrix[m]=Y.matrix,F.castShadow){const ie=t.get(F);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,n.spotShadow[m]=ie,n.spotShadowMap[m]=z,y++}m++}else if(F.isRectAreaLight){const k=e.get(F);k.color.copy(I).multiplyScalar(V),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),n.rectArea[d]=k,d++}else if(F.isPointLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){const Y=F.shadow,ie=t.get(F);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,ie.shadowCameraNear=Y.camera.near,ie.shadowCameraFar=Y.camera.far,n.pointShadow[_]=ie,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=F.shadow.matrix,E++}n.point[_]=k,_++}else if(F.isHemisphereLight){const k=e.get(F);k.skyColor.copy(F.color).multiplyScalar(V),k.groundColor.copy(F.groundColor).multiplyScalar(V),n.hemi[h]=k,h++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=u;const S=n.hash;(S.directionalLength!==g||S.pointLength!==_||S.spotLength!==m||S.rectAreaLength!==d||S.hemiLength!==h||S.numDirectionalShadows!==M||S.numPointShadows!==E||S.numSpotShadows!==y||S.numSpotMaps!==R||S.numLightProbes!==D)&&(n.directional.length=g,n.spot.length=m,n.rectArea.length=d,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=D,S.directionalLength=g,S.pointLength=_,S.spotLength=m,S.rectAreaLength=d,S.hemiLength=h,S.numDirectionalShadows=M,S.numPointShadows=E,S.numSpotShadows=y,S.numSpotMaps=R,S.numLightProbes=D,n.version=yv++)}function c(l,f){let p=0,u=0,g=0,_=0,m=0;const d=f.matrixWorldInverse;for(let h=0,M=l.length;h<M;h++){const E=l[h];if(E.isDirectionalLight){const y=n.directional[p];y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),p++}else if(E.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),g++}else if(E.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(d),a.identity(),s.copy(E.matrixWorld),s.premultiply(d),a.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(d),u++}else if(E.isHemisphereLight){const y=n.hemi[m];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:n}}function rd(i){const e=new Ev(i),t=[],n=[];function r(f){l.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function wv(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new rd(i),e.set(r,[o])):s>=a.length?(o=new rd(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`,Cv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Rv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],sd=new Wt,Ls=new O,Yo=new O;function Pv(i,e,t){let n=new gc;const r=new ct,s=new ct,a=new an,o=new Op,c=new Bp,l={},f=t.maxTextureSize,p={[lr]:Fn,[Fn]:lr,[Qt]:Qt},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Tv,fragmentShader:Av}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const _=new jt;_.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Ht(_,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let h=this.type;this.render=function(T,D,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===cf&&(ot("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Fa);const A=i.getRenderTarget(),W=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Gi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const V=h!==this.type;V&&D.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(z=>z.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,z=T.length;G<z;G++){const k=T[G],Y=k.shadow;if(Y===void 0){ot("WebGLShadowMap:",k,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const ie=Y.getFrameExtents();r.multiply(ie),s.copy(Y.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ie.x),r.x=s.x*ie.x,Y.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ie.y),r.y=s.y*ie.y,Y.mapSize.y=s.y));const re=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=re,Y.map===null||V===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ns){if(k.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Ei(r.x,r.y,{format:fs,type:Wi,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),Y.map.texture.name=k.name+".shadowMap",Y.map.depthTexture=new Zs(r.x,r.y,ci),Y.map.depthTexture.name=k.name+".shadowMapDepth",Y.map.depthTexture.format=Xi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=bn,Y.map.depthTexture.magFilter=bn}else k.isPointLight?(Y.map=new Zd(r.x),Y.map.depthTexture=new Pp(r.x,wi)):(Y.map=new Ei(r.x,r.y),Y.map.depthTexture=new Zs(r.x,r.y,wi)),Y.map.depthTexture.name=k.name+".shadowMap",Y.map.depthTexture.format=Xi,this.type===Fa?(Y.map.depthTexture.compareFunction=re?hc:dc,Y.map.depthTexture.minFilter=Rn,Y.map.depthTexture.magFilter=Rn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=bn,Y.map.depthTexture.magFilter=bn);Y.camera.updateProjectionMatrix()}const fe=Y.map.isWebGLCubeRenderTarget?6:1;for(let Ee=0;Ee<fe;Ee++){if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(Y.map),i.clear());const Ae=Y.getViewport(Ee);a.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),I.viewport(a)}if(k.isPointLight){const Ae=Y.camera,ze=Y.matrix,pt=k.distance||Ae.far;pt!==Ae.far&&(Ae.far=pt,Ae.updateProjectionMatrix()),Ls.setFromMatrixPosition(k.matrixWorld),Ae.position.copy(Ls),Yo.copy(Ae.position),Yo.add(Cv[Ee]),Ae.up.copy(Rv[Ee]),Ae.lookAt(Yo),Ae.updateMatrixWorld(),ze.makeTranslation(-Ls.x,-Ls.y,-Ls.z),sd.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(sd,Ae.coordinateSystem,Ae.reversedDepth)}else Y.updateMatrices(k);n=Y.getFrustum(),y(D,S,Y.camera,k,this.type)}Y.isPointLightShadow!==!0&&this.type===Ns&&M(Y,S),Y.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(A,W,F)};function M(T,D){const S=e.update(m);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ei(r.x,r.y,{format:fs,type:Wi})),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(D,null,S,u,m,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(D,null,S,g,m,null)}function E(T,D,S,A){let W=null;const F=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)W=F;else if(W=S.isPointLight===!0?c:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const I=W.uuid,V=D.uuid;let G=l[I];G===void 0&&(G={},l[I]=G);let z=G[V];z===void 0&&(z=W.clone(),G[V]=z,D.addEventListener("dispose",R)),W=z}if(W.visible=D.visible,W.wireframe=D.wireframe,A===Ns?W.side=D.shadowSide!==null?D.shadowSide:D.side:W.side=D.shadowSide!==null?D.shadowSide:p[D.side],W.alphaMap=D.alphaMap,W.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,W.map=D.map,W.clipShadows=D.clipShadows,W.clippingPlanes=D.clippingPlanes,W.clipIntersection=D.clipIntersection,W.displacementMap=D.displacementMap,W.displacementScale=D.displacementScale,W.displacementBias=D.displacementBias,W.wireframeLinewidth=D.wireframeLinewidth,W.linewidth=D.linewidth,S.isPointLight===!0&&W.isMeshDistanceMaterial===!0){const I=i.properties.get(W);I.light=S}return W}function y(T,D,S,A,W){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&W===Ns)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const V=e.update(T),G=T.material;if(Array.isArray(G)){const z=V.groups;for(let k=0,Y=z.length;k<Y;k++){const ie=z[k],re=G[ie.materialIndex];if(re&&re.visible){const fe=E(T,re,A,W);T.onBeforeShadow(i,T,D,S,V,fe,ie),i.renderBufferDirect(S,null,V,fe,T,ie),T.onAfterShadow(i,T,D,S,V,fe,ie)}}}else if(G.visible){const z=E(T,G,A,W);T.onBeforeShadow(i,T,D,S,V,z,null),i.renderBufferDirect(S,null,V,z,T,null),T.onAfterShadow(i,T,D,S,V,z,null)}}const I=T.children;for(let V=0,G=I.length;V<G;V++)y(I[V],D,S,A,W)}function R(T){T.target.removeEventListener("dispose",R);for(const S in l){const A=l[S],W=T.target.uuid;W in A&&(A[W].dispose(),delete A[W])}}}function Dv(i,e){function t(){let j=!1;const Re=new an;let Ce=null;const Be=new an(0,0,0,0);return{setMask:function(_e){Ce!==_e&&!j&&(i.colorMask(_e,_e,_e,_e),Ce=_e)},setLocked:function(_e){j=_e},setClear:function(_e,oe,ke,rt,Ft){Ft===!0&&(_e*=rt,oe*=rt,ke*=rt),Re.set(_e,oe,ke,rt),Be.equals(Re)===!1&&(i.clearColor(_e,oe,ke,rt),Be.copy(Re))},reset:function(){j=!1,Ce=null,Be.set(-1,0,0,0)}}}function n(){let j=!1,Re=!1,Ce=null,Be=null,_e=null;return{setReversed:function(oe){if(Re!==oe){const ke=e.get("EXT_clip_control");oe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Re=oe;const rt=_e;_e=null,this.setClear(rt)}},getReversed:function(){return Re},setTest:function(oe){oe?me(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(oe){Ce!==oe&&!j&&(i.depthMask(oe),Ce=oe)},setFunc:function(oe){if(Re&&(oe=Gf[oe]),Be!==oe){switch(oe){case rl:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=oe}},setLocked:function(oe){j=oe},setClear:function(oe){_e!==oe&&(_e=oe,Re&&(oe=1-oe),i.clearDepth(oe))},reset:function(){j=!1,Ce=null,Be=null,_e=null,Re=!1}}}function r(){let j=!1,Re=null,Ce=null,Be=null,_e=null,oe=null,ke=null,rt=null,Ft=null;return{setTest:function(At){j||(At?me(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(At){Re!==At&&!j&&(i.stencilMask(At),Re=At)},setFunc:function(At,Ne,lt){(Ce!==At||Be!==Ne||_e!==lt)&&(i.stencilFunc(At,Ne,lt),Ce=At,Be=Ne,_e=lt)},setOp:function(At,Ne,lt){(oe!==At||ke!==Ne||rt!==lt)&&(i.stencilOp(At,Ne,lt),oe=At,ke=Ne,rt=lt)},setLocked:function(At){j=At},setClear:function(At){Ft!==At&&(i.clearStencil(At),Ft=At)},reset:function(){j=!1,Re=null,Ce=null,Be=null,_e=null,oe=null,ke=null,rt=null,Ft=null}}}const s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let f={},p={},u=new WeakMap,g=[],_=null,m=!1,d=null,h=null,M=null,E=null,y=null,R=null,T=null,D=new bt(0,0,0),S=0,A=!1,W=null,F=null,I=null,V=null,G=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Y=0;const ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(ie)[1]),k=Y>=1):ie.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),k=Y>=2);let re=null,fe={};const Ee=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),ze=new an().fromArray(Ee),pt=new an().fromArray(Ae);function ht(j,Re,Ce,Be){const _e=new Uint8Array(4),oe=i.createTexture();i.bindTexture(j,oe),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Ce;ke++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Re+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return oe}const ae={};ae[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(ds),it(!1),It(Zc),me(i.CULL_FACE),ut(Gi);function me(j){f[j]!==!0&&(i.enable(j),f[j]=!0)}function Me(j){f[j]!==!1&&(i.disable(j),f[j]=!1)}function Je(j,Re){return p[j]!==Re?(i.bindFramebuffer(j,Re),p[j]=Re,j===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Re),j===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function He(j,Re){let Ce=g,Be=!1;if(j){Ce=u.get(Re),Ce===void 0&&(Ce=[],u.set(Re,Ce));const _e=j.textures;if(Ce.length!==_e.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,ke=_e.length;oe<ke;oe++)Ce[oe]=i.COLOR_ATTACHMENT0+oe;Ce.length=_e.length,Be=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Ce)}function tt(j){return _!==j?(i.useProgram(j),_=j,!0):!1}const Tt={[vr]:i.FUNC_ADD,[df]:i.FUNC_SUBTRACT,[hf]:i.FUNC_REVERSE_SUBTRACT};Tt[ff]=i.MIN,Tt[pf]=i.MAX;const Ye={[mf]:i.ZERO,[gf]:i.ONE,[_f]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[Mf]:i.ONE_MINUS_DST_ALPHA,[Ef]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(j,Re,Ce,Be,_e,oe,ke,rt,Ft,At){if(j===Gi){m===!0&&(Me(i.BLEND),m=!1);return}if(m===!1&&(me(i.BLEND),m=!0),j!==uf){if(j!==d||At!==A){if((h!==vr||y!==vr)&&(i.blendEquation(i.FUNC_ADD),h=vr,y=vr),At)switch(j){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",j);break}else switch(j){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",j);break}M=null,E=null,R=null,T=null,D.set(0,0,0),S=0,d=j,A=At}return}_e=_e||Re,oe=oe||Ce,ke=ke||Be,(Re!==h||_e!==y)&&(i.blendEquationSeparate(Tt[Re],Tt[_e]),h=Re,y=_e),(Ce!==M||Be!==E||oe!==R||ke!==T)&&(i.blendFuncSeparate(Ye[Ce],Ye[Be],Ye[oe],Ye[ke]),M=Ce,E=Be,R=oe,T=ke),(rt.equals(D)===!1||Ft!==S)&&(i.blendColor(rt.r,rt.g,rt.b,Ft),D.copy(rt),S=Ft),d=j,A=!1}function xt(j,Re){j.side===Qt?Me(i.CULL_FACE):me(i.CULL_FACE);let Ce=j.side===Fn;Re&&(Ce=!Ce),it(Ce),j.blending===os&&j.transparent===!1?ut(Gi):ut(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),s.setMask(j.colorWrite);const Be=j.stencilWrite;o.setTest(Be),Be&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Nt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(j){W!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),W=j)}function It(j){j!==of?(me(i.CULL_FACE),j!==F&&(j===Zc?i.cullFace(i.BACK):j===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),F=j}function $(j){j!==I&&(k&&i.lineWidth(j),I=j)}function Nt(j,Re,Ce){j?(me(i.POLYGON_OFFSET_FILL),(V!==Re||G!==Ce)&&(V=Re,G=Ce,a.getReversed()&&(Re=-Re),i.polygonOffset(Re,Ce))):Me(i.POLYGON_OFFSET_FILL)}function Mt(j){j?me(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function mt(j){j===void 0&&(j=i.TEXTURE0+z-1),re!==j&&(i.activeTexture(j),re=j)}function De(j,Re,Ce){Ce===void 0&&(re===null?Ce=i.TEXTURE0+z-1:Ce=re);let Be=fe[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},fe[Ce]=Be),(Be.type!==j||Be.texture!==Re)&&(re!==Ce&&(i.activeTexture(Ce),re=Ce),i.bindTexture(j,Re||ae[j]),Be.type=j,Be.texture=Re)}function N(){const j=fe[re];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function ue(){try{i.texSubImage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function he(){try{i.texSubImage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function Se(){try{i.texStorage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function we(){try{i.texStorage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function nt(){try{i.texImage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function pe(){try{i.texImage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function Te(j){ze.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),ze.copy(j))}function We(j){pt.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),pt.copy(j))}function $e(j,Re){let Ce=l.get(Re);Ce===void 0&&(Ce=new WeakMap,l.set(Re,Ce));let Be=Ce.get(j);Be===void 0&&(Be=i.getUniformBlockIndex(Re,j.name),Ce.set(j,Be))}function Ie(j,Re){const Be=l.get(Re).get(j);c.get(Re)!==Be&&(i.uniformBlockBinding(Re,Be,j.__bindingPointIndex),c.set(Re,Be))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},re=null,fe={},p={},u=new WeakMap,g=[],_=null,m=!1,d=null,h=null,M=null,E=null,y=null,R=null,T=null,D=new bt(0,0,0),S=0,A=!1,W=null,F=null,I=null,V=null,G=null,ze.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:me,disable:Me,bindFramebuffer:Je,drawBuffers:He,useProgram:tt,setBlending:ut,setMaterial:xt,setFlipSided:it,setCullFace:It,setLineWidth:$,setPolygonOffset:Nt,setScissorTest:Mt,activeTexture:mt,bindTexture:De,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:Z,texImage2D:nt,texImage3D:pe,updateUBOMapping:$e,uniformBlockBinding:Ie,texStorage2D:Se,texStorage3D:we,texSubImage2D:ue,texSubImage3D:he,compressedTexSubImage2D:ce,compressedTexSubImage3D:ye,scissor:Te,viewport:We,reset:st}}function Lv(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,f=new WeakMap;let p;const u=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,w){return g?new OffscreenCanvas(N,w):Wa("canvas")}function m(N,w,Z){let ue=1;const he=De(N);if((he.width>Z||he.height>Z)&&(ue=Z/Math.max(he.width,he.height)),ue<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ce=Math.floor(ue*he.width),ye=Math.floor(ue*he.height);p===void 0&&(p=_(ce,ye));const Se=w?_(ce,ye):p;return Se.width=ce,Se.height=ye,Se.getContext("2d").drawImage(N,0,0,ce,ye),ot("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ce+"x"+ye+")."),Se}else return"data"in N&&ot("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),N;return N}function d(N){return N.generateMipmaps}function h(N){i.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(N,w,Z,ue,he=!1){if(N!==null){if(i[N]!==void 0)return i[N];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ce=w;if(w===i.RED&&(Z===i.FLOAT&&(ce=i.R32F),Z===i.HALF_FLOAT&&(ce=i.R16F),Z===i.UNSIGNED_BYTE&&(ce=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.R8UI),Z===i.UNSIGNED_SHORT&&(ce=i.R16UI),Z===i.UNSIGNED_INT&&(ce=i.R32UI),Z===i.BYTE&&(ce=i.R8I),Z===i.SHORT&&(ce=i.R16I),Z===i.INT&&(ce=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(ce=i.RG32F),Z===i.HALF_FLOAT&&(ce=i.RG16F),Z===i.UNSIGNED_BYTE&&(ce=i.RG8)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Z===i.UNSIGNED_INT&&(ce=i.RG32UI),Z===i.BYTE&&(ce=i.RG8I),Z===i.SHORT&&(ce=i.RG16I),Z===i.INT&&(ce=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Z===i.UNSIGNED_INT&&(ce=i.RGB32UI),Z===i.BYTE&&(ce=i.RGB8I),Z===i.SHORT&&(ce=i.RGB16I),Z===i.INT&&(ce=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Z===i.BYTE&&(ce=i.RGBA8I),Z===i.SHORT&&(ce=i.RGBA16I),Z===i.INT&&(ce=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),w===i.RGBA){const ye=he?Ha:Dt.getTransfer(ue);Z===i.FLOAT&&(ce=i.RGBA32F),Z===i.HALF_FLOAT&&(ce=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ce=ye===Gt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function y(N,w){let Z;return N?w===null||w===wi||w===$s?Z=i.DEPTH24_STENCIL8:w===ci?Z=i.DEPTH32F_STENCIL8:w===Xs&&(Z=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===wi||w===$s?Z=i.DEPTH_COMPONENT24:w===ci?Z=i.DEPTH_COMPONENT32F:w===Xs&&(Z=i.DEPTH_COMPONENT16),Z}function R(N,w){return d(N)===!0||N.isFramebufferTexture&&N.minFilter!==bn&&N.minFilter!==Rn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function T(N){const w=N.target;w.removeEventListener("dispose",T),S(w),w.isVideoTexture&&f.delete(w)}function D(N){const w=N.target;w.removeEventListener("dispose",D),W(w)}function S(N){const w=n.get(N);if(w.__webglInit===void 0)return;const Z=N.source,ue=u.get(Z);if(ue){const he=ue[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&A(N),Object.keys(ue).length===0&&u.delete(Z)}n.remove(N)}function A(N){const w=n.get(N);i.deleteTexture(w.__webglTexture);const Z=N.source,ue=u.get(Z);delete ue[w.__cacheKey],a.memory.textures--}function W(N){const w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let he=0;he<w.__webglFramebuffer[ue].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[ue][he]);else i.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[ue]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Z=N.textures;for(let ue=0,he=Z.length;ue<he;ue++){const ce=n.get(Z[ue]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(Z[ue])}n.remove(N)}let F=0;function I(){F=0}function V(){const N=F;return N>=r.maxTextures&&ot("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),F+=1,N}function G(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function z(N,w){const Z=n.get(N);if(N.isVideoTexture&&Mt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){const ue=N.image;if(ue===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(Z,N,w);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function k(N,w){const Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){ae(Z,N,w);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function Y(N,w){const Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){ae(Z,N,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function ie(N,w){const Z=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&Z.__version!==N.version){me(Z,N,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}const re={[dl]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},fe={[bn]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[Sr]:i.LINEAR_MIPMAP_LINEAR},Ee={[If]:i.NEVER,[Bf]:i.ALWAYS,[Ff]:i.LESS,[dc]:i.LEQUAL,[Uf]:i.EQUAL,[hc]:i.GEQUAL,[Nf]:i.GREATER,[Of]:i.NOTEQUAL};function Ae(N,w){if(w.type===ci&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Rn||w.magFilter===vo||w.magFilter===sa||w.magFilter===Sr||w.minFilter===Rn||w.minFilter===vo||w.minFilter===sa||w.minFilter===Sr)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,re[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,re[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,re[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,fe[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,fe[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==sa&&w.minFilter!==Sr||w.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ze(N,w){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",T));const ue=w.source;let he=u.get(ue);he===void 0&&(he={},u.set(ue,he));const ce=G(w);if(ce!==N.__cacheKey){he[ce]===void 0&&(he[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),he[ce].usedTimes++;const ye=he[N.__cacheKey];ye!==void 0&&(he[N.__cacheKey].usedTimes--,ye.usedTimes===0&&A(w)),N.__cacheKey=ce,N.__webglTexture=he[ce].texture}return Z}function pt(N,w,Z){return Math.floor(Math.floor(N/Z)/w)}function ht(N,w,Z,ue){const ce=N.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,ue,w.data);else{ce.sort((pe,Te)=>pe.start-Te.start);let ye=0;for(let pe=1;pe<ce.length;pe++){const Te=ce[ye],We=ce[pe],$e=Te.start+Te.count,Ie=pt(We.start,w.width,4),st=pt(Te.start,w.width,4);We.start<=$e+1&&Ie===st&&pt(We.start+We.count-1,w.width,4)===Ie?Te.count=Math.max(Te.count,We.start+We.count-Te.start):(++ye,ce[ye]=We)}ce.length=ye+1;const Se=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let pe=0,Te=ce.length;pe<Te;pe++){const We=ce[pe],$e=Math.floor(We.start/4),Ie=Math.ceil(We.count/4),st=$e%w.width,j=Math.floor($e/w.width),Re=Ie,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,j),t.texSubImage2D(i.TEXTURE_2D,0,st,j,Re,Ce,Z,ue,w.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function ae(N,w,Z){let ue=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=i.TEXTURE_3D);const he=ze(N,w),ce=w.source;t.bindTexture(ue,N.__webglTexture,i.TEXTURE0+Z);const ye=n.get(ce);if(ce.version!==ye.__version||he===!0){t.activeTexture(i.TEXTURE0+Z);const Se=Dt.getPrimaries(Dt.workingColorSpace),we=w.colorSpace===nr?null:Dt.getPrimaries(w.colorSpace),nt=w.colorSpace===nr||Se===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pe=m(w.image,!1,r.maxTextureSize);pe=mt(w,pe);const Te=s.convert(w.format,w.colorSpace),We=s.convert(w.type);let $e=E(w.internalFormat,Te,We,w.colorSpace,w.isVideoTexture);Ae(ue,w);let Ie;const st=w.mipmaps,j=w.isVideoTexture!==!0,Re=ye.__version===void 0||he===!0,Ce=ce.dataReady,Be=R(w,pe);if(w.isDepthTexture)$e=y(w.format===yr,w.type),Re&&(j?t.texStorage2D(i.TEXTURE_2D,1,$e,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,$e,pe.width,pe.height,0,Te,We,null));else if(w.isDataTexture)if(st.length>0){j&&Re&&t.texStorage2D(i.TEXTURE_2D,Be,$e,st[0].width,st[0].height);for(let _e=0,oe=st.length;_e<oe;_e++)Ie=st[_e],j?Ce&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,Te,We,Ie.data):t.texImage2D(i.TEXTURE_2D,_e,$e,Ie.width,Ie.height,0,Te,We,Ie.data);w.generateMipmaps=!1}else j?(Re&&t.texStorage2D(i.TEXTURE_2D,Be,$e,pe.width,pe.height),Ce&&ht(w,pe,Te,We)):t.texImage2D(i.TEXTURE_2D,0,$e,pe.width,pe.height,0,Te,We,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){j&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,$e,st[0].width,st[0].height,pe.depth);for(let _e=0,oe=st.length;_e<oe;_e++)if(Ie=st[_e],w.format!==ui)if(Te!==null)if(j){if(Ce)if(w.layerUpdates.size>0){const ke=Ou(Ie.width,Ie.height,w.format,w.type);for(const rt of w.layerUpdates){const Ft=Ie.data.subarray(rt*ke/Ie.data.BYTES_PER_ELEMENT,(rt+1)*ke/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,rt,Ie.width,Ie.height,1,Te,Ft)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ie.width,Ie.height,pe.depth,Te,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,$e,Ie.width,Ie.height,pe.depth,0,Ie.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ie.width,Ie.height,pe.depth,Te,We,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,$e,Ie.width,Ie.height,pe.depth,0,Te,We,Ie.data)}else{j&&Re&&t.texStorage2D(i.TEXTURE_2D,Be,$e,st[0].width,st[0].height);for(let _e=0,oe=st.length;_e<oe;_e++)Ie=st[_e],w.format!==ui?Te!==null?j?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,Te,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,$e,Ie.width,Ie.height,0,Ie.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ce&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,Te,We,Ie.data):t.texImage2D(i.TEXTURE_2D,_e,$e,Ie.width,Ie.height,0,Te,We,Ie.data)}else if(w.isDataArrayTexture)if(j){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,$e,pe.width,pe.height,pe.depth),Ce)if(w.layerUpdates.size>0){const _e=Ou(pe.width,pe.height,w.format,w.type);for(const oe of w.layerUpdates){const ke=pe.data.subarray(oe*_e/pe.data.BYTES_PER_ELEMENT,(oe+1)*_e/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,pe.width,pe.height,1,Te,We,ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,We,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,pe.width,pe.height,pe.depth,0,Te,We,pe.data);else if(w.isData3DTexture)j?(Re&&t.texStorage3D(i.TEXTURE_3D,Be,$e,pe.width,pe.height,pe.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,We,pe.data)):t.texImage3D(i.TEXTURE_3D,0,$e,pe.width,pe.height,pe.depth,0,Te,We,pe.data);else if(w.isFramebufferTexture){if(Re)if(j)t.texStorage2D(i.TEXTURE_2D,Be,$e,pe.width,pe.height);else{let _e=pe.width,oe=pe.height;for(let ke=0;ke<Be;ke++)t.texImage2D(i.TEXTURE_2D,ke,$e,_e,oe,0,Te,We,null),_e>>=1,oe>>=1}}else if(st.length>0){if(j&&Re){const _e=De(st[0]);t.texStorage2D(i.TEXTURE_2D,Be,$e,_e.width,_e.height)}for(let _e=0,oe=st.length;_e<oe;_e++)Ie=st[_e],j?Ce&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Te,We,Ie):t.texImage2D(i.TEXTURE_2D,_e,$e,Te,We,Ie);w.generateMipmaps=!1}else if(j){if(Re){const _e=De(pe);t.texStorage2D(i.TEXTURE_2D,Be,$e,_e.width,_e.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,We,pe)}else t.texImage2D(i.TEXTURE_2D,0,$e,Te,We,pe);d(w)&&h(ue),ye.__version=ce.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function me(N,w,Z){if(w.image.length!==6)return;const ue=ze(N,w),he=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Z);const ce=n.get(he);if(he.version!==ce.__version||ue===!0){t.activeTexture(i.TEXTURE0+Z);const ye=Dt.getPrimaries(Dt.workingColorSpace),Se=w.colorSpace===nr?null:Dt.getPrimaries(w.colorSpace),we=w.colorSpace===nr||ye===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const nt=w.isCompressedTexture||w.image[0].isCompressedTexture,pe=w.image[0]&&w.image[0].isDataTexture,Te=[];for(let oe=0;oe<6;oe++)!nt&&!pe?Te[oe]=m(w.image[oe],!0,r.maxCubemapSize):Te[oe]=pe?w.image[oe].image:w.image[oe],Te[oe]=mt(w,Te[oe]);const We=Te[0],$e=s.convert(w.format,w.colorSpace),Ie=s.convert(w.type),st=E(w.internalFormat,$e,Ie,w.colorSpace),j=w.isVideoTexture!==!0,Re=ce.__version===void 0||ue===!0,Ce=he.dataReady;let Be=R(w,We);Ae(i.TEXTURE_CUBE_MAP,w);let _e;if(nt){j&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,st,We.width,We.height);for(let oe=0;oe<6;oe++){_e=Te[oe].mipmaps;for(let ke=0;ke<_e.length;ke++){const rt=_e[ke];w.format!==ui?$e!==null?j?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,rt.width,rt.height,$e,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,st,rt.width,rt.height,0,rt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,rt.width,rt.height,$e,Ie,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,st,rt.width,rt.height,0,$e,Ie,rt.data)}}}else{if(_e=w.mipmaps,j&&Re){_e.length>0&&Be++;const oe=De(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,st,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(pe){j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Te[oe].width,Te[oe].height,$e,Ie,Te[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,Te[oe].width,Te[oe].height,0,$e,Ie,Te[oe].data);for(let ke=0;ke<_e.length;ke++){const Ft=_e[ke].image[oe].image;j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,Ft.width,Ft.height,$e,Ie,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,st,Ft.width,Ft.height,0,$e,Ie,Ft.data)}}else{j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,$e,Ie,Te[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,$e,Ie,Te[oe]);for(let ke=0;ke<_e.length;ke++){const rt=_e[ke];j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,$e,Ie,rt.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,st,$e,Ie,rt.image[oe])}}}d(w)&&h(i.TEXTURE_CUBE_MAP),ce.__version=he.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Me(N,w,Z,ue,he,ce){const ye=s.convert(Z.format,Z.colorSpace),Se=s.convert(Z.type),we=E(Z.internalFormat,ye,Se,Z.colorSpace),nt=n.get(w),pe=n.get(Z);if(pe.__renderTarget=w,!nt.__hasExternalTextures){const Te=Math.max(1,w.width>>ce),We=Math.max(1,w.height>>ce);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ce,we,Te,We,w.depth,0,ye,Se,null):t.texImage2D(he,ce,we,Te,We,0,ye,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,he,pe.__webglTexture,0,$(w)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,he,pe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(N,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){const ue=w.depthTexture,he=ue&&ue.isDepthTexture?ue.type:null,ce=y(w.stencilBuffer,he),ye=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(w),ce,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(w),ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,N)}else{const ue=w.textures;for(let he=0;he<ue.length;he++){const ce=ue[he],ye=s.convert(ce.format,ce.colorSpace),Se=s.convert(ce.type),we=E(ce.internalFormat,ye,Se,ce.colorSpace);Nt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(w),we,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(w),we,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,we,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(N,w,Z){const ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=n.get(w.depthTexture);if(he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ue){if(he.__webglInit===void 0&&(he.__webglInit=!0,w.depthTexture.addEventListener("dispose",T)),he.__webglTexture===void 0){he.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,w.depthTexture);const nt=s.convert(w.depthTexture.format),pe=s.convert(w.depthTexture.type);let Te;w.depthTexture.format===Xi?Te=i.DEPTH_COMPONENT24:w.depthTexture.format===yr&&(Te=i.DEPTH24_STENCIL8);for(let We=0;We<6;We++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Te,w.width,w.height,0,nt,pe,null)}}else z(w.depthTexture,0);const ce=he.__webglTexture,ye=$(w),Se=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,we=w.depthTexture.format===yr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xi)Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Se,ce,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,we,Se,ce,0);else if(w.depthTexture.format===yr)Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Se,ce,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,we,Se,ce,0);else throw new Error("Unknown depthTexture format")}function tt(N){const w=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const ue=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",he)};ue.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=ue}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let ue=0;ue<6;ue++)He(w.__webglFramebuffer[ue],N,ue);else{const ue=N.texture.mipmaps;ue&&ue.length>0?He(w.__webglFramebuffer[0],N,0):He(w.__webglFramebuffer,N,0)}else if(Z){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=i.createRenderbuffer(),Je(w.__webglDepthbuffer[ue],N,!1);else{const he=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ce)}}else{const ue=N.texture.mipmaps;if(ue&&ue.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Je(w.__webglDepthbuffer,N,!1);else{const he=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(N,w,Z){const ue=n.get(N);w!==void 0&&Me(ue.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&tt(N)}function Ye(N){const w=N.texture,Z=n.get(N),ue=n.get(w);N.addEventListener("dispose",D);const he=N.textures,ce=N.isWebGLCubeRenderTarget===!0,ye=he.length>1;if(ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=w.version,a.memory.textures++),ce){Z.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[Se]=[];for(let we=0;we<w.mipmaps.length;we++)Z.__webglFramebuffer[Se][we]=i.createFramebuffer()}else Z.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Se=0;Se<w.mipmaps.length;Se++)Z.__webglFramebuffer[Se]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Se=0,we=he.length;Se<we;Se++){const nt=n.get(he[Se]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Nt(N)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Se=0;Se<he.length;Se++){const we=he[Se];Z.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Se]);const nt=s.convert(we.format,we.colorSpace),pe=s.convert(we.type),Te=E(we.internalFormat,nt,pe,we.colorSpace,N.isXRRenderTarget===!0),We=$(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Te,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,w);for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)Me(Z.__webglFramebuffer[Se][we],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,we);else Me(Z.__webglFramebuffer[Se],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);d(w)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let Se=0,we=he.length;Se<we;Se++){const nt=he[Se],pe=n.get(nt);let Te=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Te=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,pe.__webglTexture),Ae(Te,nt),Me(Z.__webglFramebuffer,N,nt,i.COLOR_ATTACHMENT0+Se,Te,0),d(nt)&&h(Te)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Se=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ue.__webglTexture),Ae(Se,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)Me(Z.__webglFramebuffer[we],N,w,i.COLOR_ATTACHMENT0,Se,we);else Me(Z.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,Se,0);d(w)&&h(Se),t.unbindTexture()}N.depthBuffer&&tt(N)}function ut(N){const w=N.textures;for(let Z=0,ue=w.length;Z<ue;Z++){const he=w[Z];if(d(he)){const ce=M(N),ye=n.get(he).__webglTexture;t.bindTexture(ce,ye),h(ce),t.unbindTexture()}}}const xt=[],it=[];function It(N){if(N.samples>0){if(Nt(N)===!1){const w=N.textures,Z=N.width,ue=N.height;let he=i.COLOR_BUFFER_BIT;const ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(N),Se=w.length>1;if(Se)for(let nt=0;nt<w.length;nt++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const we=N.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let nt=0;nt<w.length;nt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[nt]);const pe=n.get(w[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,he,i.NEAREST),c===!0&&(xt.length=0,it.length=0,xt.push(i.COLOR_ATTACHMENT0+nt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(xt.push(ce),it.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let nt=0;nt<w.length;nt++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,ye.__webglColorRenderbuffer[nt]);const pe=n.get(w[nt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function $(N){return Math.min(r.maxSamples,N.samples)}function Nt(N){const w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Mt(N){const w=a.render.frame;f.get(N)!==w&&(f.set(N,w),N.update())}function mt(N,w){const Z=N.colorSpace,ue=N.format,he=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==ps&&Z!==nr&&(Dt.getTransfer(Z)===Gt?(ue!==ui||he!==Kn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",Z)),w}function De(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=ie,this.rebindTextures=Tt,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Iv(i,e){function t(n,r=nr){let s;const a=Dt.getTransfer(r);if(n===Kn)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Id)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pd)return i.BYTE;if(n===Dd)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===Fd)return i.ALPHA;if(n===Ud)return i.RGB;if(n===ui)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===yr)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===Ua||n===Na||n===Oa||n===Ba)if(a===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===xl||n===Ml||n===Sl||n===yl||n===bl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_l||n===vl)return a===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return s.COMPRESSED_R11_EAC;if(n===Sl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===yl)return s.COMPRESSED_RG11_EAC;if(n===bl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===wl||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Dl||n===Ll||n===Il||n===Fl||n===Ul||n===Nl||n===Ol)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===El)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===kl||n===zl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Bl)return a===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Gl||n===Hl||n===Wl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`;class Nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Wd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:Fv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ov extends Cr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,f=null,p=null,u=null,g=null,_=null;const m=typeof XRWebGLBinding<"u",d=new Nv,h={},M=t.getContextAttributes();let E=null,y=null;const R=[],T=[],D=new ct;let S=null;const A=new Zn;A.viewport=new an;const W=new Zn;W.viewport=new an;const F=[A,W],I=new Yp;let V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let me=R[ae];return me===void 0&&(me=new Eo,R[ae]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ae){let me=R[ae];return me===void 0&&(me=new Eo,R[ae]=me),me.getGripSpace()},this.getHand=function(ae){let me=R[ae];return me===void 0&&(me=new Eo,R[ae]=me),me.getHandSpace()};function z(ae){const me=T.indexOf(ae.inputSource);if(me===-1)return;const Me=R[me];Me!==void 0&&(Me.update(ae.inputSource,ae.frame,l||a),Me.dispatchEvent({type:ae.type,data:ae.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Y);for(let ae=0;ae<R.length;ae++){const me=T[ae];me!==null&&(T[ae]=null,R[ae].disconnect(me))}V=null,G=null,d.reset();for(const ae in h)delete h[ae];e.setRenderTarget(E),g=null,u=null,p=null,r=null,y=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return p===null&&m&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(D),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Je=null,He=null;M.depth&&(He=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=M.stencil?yr:Xi,Je=M.stencil?$s:wi);const tt={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:s};p=this.getBinding(),u=p.createProjectionLayer(tt),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Ei(u.textureWidth,u.textureHeight,{format:ui,type:Kn,depthTexture:new Zs(u.textureWidth,u.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new Ei(g.framebufferWidth,g.framebufferHeight,{format:ui,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ht.setContext(r),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function Y(ae){for(let me=0;me<ae.removed.length;me++){const Me=ae.removed[me],Je=T.indexOf(Me);Je>=0&&(T[Je]=null,R[Je].disconnect(Me))}for(let me=0;me<ae.added.length;me++){const Me=ae.added[me];let Je=T.indexOf(Me);if(Je===-1){for(let tt=0;tt<R.length;tt++)if(tt>=T.length){T.push(Me),Je=tt;break}else if(T[tt]===null){T[tt]=Me,Je=tt;break}if(Je===-1)break}const He=R[Je];He&&He.connect(Me)}}const ie=new O,re=new O;function fe(ae,me,Me){ie.setFromMatrixPosition(me.matrixWorld),re.setFromMatrixPosition(Me.matrixWorld);const Je=ie.distanceTo(re),He=me.projectionMatrix.elements,tt=Me.projectionMatrix.elements,Tt=He[14]/(He[10]-1),Ye=He[14]/(He[10]+1),ut=(He[9]+1)/He[5],xt=(He[9]-1)/He[5],it=(He[8]-1)/He[0],It=(tt[8]+1)/tt[0],$=Tt*it,Nt=Tt*It,Mt=Je/(-it+It),mt=Mt*-it;if(me.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(mt),ae.translateZ(Mt),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),He[10]===-1)ae.projectionMatrix.copy(me.projectionMatrix),ae.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const De=Tt+Mt,N=Ye+Mt,w=$-mt,Z=Nt+(Je-mt),ue=ut*Ye/N*De,he=xt*Ye/N*De;ae.projectionMatrix.makePerspective(w,Z,ue,he,De,N),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Ee(ae,me){me===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(me.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let me=ae.near,Me=ae.far;d.texture!==null&&(d.depthNear>0&&(me=d.depthNear),d.depthFar>0&&(Me=d.depthFar)),I.near=W.near=A.near=me,I.far=W.far=A.far=Me,(V!==I.near||G!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,G=I.far),I.layers.mask=ae.layers.mask|6,A.layers.mask=I.layers.mask&-5,W.layers.mask=I.layers.mask&-3;const Je=ae.parent,He=I.cameras;Ee(I,Je);for(let tt=0;tt<He.length;tt++)Ee(He[tt],Je);He.length===2?fe(I,A,W):I.projectionMatrix.copy(A.projectionMatrix),Ae(ae,I,Je)};function Ae(ae,me,Me){Me===null?ae.matrix.copy(me.matrixWorld):(ae.matrix.copy(Me.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(me.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(me.projectionMatrix),ae.projectionMatrixInverse.copy(me.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Ys*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&g===null))return c},this.setFoveation=function(ae){c=ae,u!==null&&(u.fixedFoveation=ae),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ae)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(ae){return h[ae]};let ze=null;function pt(ae,me){if(f=me.getViewerPose(l||a),_=me,f!==null){const Me=f.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let Je=!1;Me.length!==I.cameras.length&&(I.cameras.length=0,Je=!0);for(let Ye=0;Ye<Me.length;Ye++){const ut=Me[Ye];let xt=null;if(g!==null)xt=g.getViewport(ut);else{const It=p.getViewSubImage(u,ut);xt=It.viewport,Ye===0&&(e.setRenderTargetTextures(y,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(y))}let it=F[Ye];it===void 0&&(it=new Zn,it.layers.enable(Ye),it.viewport=new an,F[Ye]=it),it.matrix.fromArray(ut.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ut.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(xt.x,xt.y,xt.width,xt.height),Ye===0&&(I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Je===!0&&I.cameras.push(it)}const He=r.enabledFeatures;if(He&&He.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&m){p=n.getBinding();const Ye=p.getDepthInformation(Me[0]);Ye&&Ye.isValid&&Ye.texture&&d.init(Ye,r.renderState)}if(He&&He.includes("camera-access")&&m){e.state.unbindTexture(),p=n.getBinding();for(let Ye=0;Ye<Me.length;Ye++){const ut=Me[Ye].camera;if(ut){let xt=h[ut];xt||(xt=new Wd,h[ut]=xt);const it=p.getCameraImage(ut);xt.sourceTexture=it}}}}for(let Me=0;Me<R.length;Me++){const Je=T[Me],He=R[Me];Je!==null&&He!==void 0&&He.update(Je,me,l||a)}ze&&ze(ae,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),_=null}const ht=new jd;ht.setAnimationLoop(pt),this.setAnimationLoop=function(ae){ze=ae},this.dispose=function(){}}}const _r=new di,Bv=new Wt;function kv(i,e){function t(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Xd(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function r(d,h,M,E,y){h.isMeshBasicMaterial?s(d,h):h.isMeshLambertMaterial?(s(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(d,h),p(d,h)):h.isMeshPhongMaterial?(s(d,h),f(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(d,h),u(d,h),h.isMeshPhysicalMaterial&&g(d,h,y)):h.isMeshMatcapMaterial?(s(d,h),_(d,h)):h.isMeshDepthMaterial?s(d,h):h.isMeshDistanceMaterial?(s(d,h),m(d,h)):h.isMeshNormalMaterial?s(d,h):h.isLineBasicMaterial?(a(d,h),h.isLineDashedMaterial&&o(d,h)):h.isPointsMaterial?c(d,h,M,E):h.isSpriteMaterial?l(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,t(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===Fn&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,t(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===Fn&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,t(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,t(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);const M=e.get(h),E=M.envMap,y=M.envMapRotation;E&&(d.envMap.value=E,_r.copy(y),_r.x*=-1,_r.y*=-1,_r.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),d.envMapRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(_r)),d.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,d.aoMapTransform))}function a(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform))}function o(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function c(d,h,M,E){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*M,d.scale.value=E*.5,h.map&&(d.map.value=h.map,t(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function l(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function f(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function p(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function u(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function g(d,h,M){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Fn&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,h){h.matcap&&(d.matcap.value=h.matcap)}function m(d,h){const M=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function zv(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){const y=E.program;n.uniformBlockBinding(M,y)}function l(M,E){let y=r[M.id];y===void 0&&(_(M),y=f(M),r[M.id]=y,M.addEventListener("dispose",d));const R=E.program;n.updateUBOMapping(M,R);const T=e.render.frame;s[M.id]!==T&&(u(M),s[M.id]=T)}function f(M){const E=p();M.__bindingPointIndex=E;const y=i.createBuffer(),R=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function p(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const E=r[M.id],y=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,D=y.length;T<D;T++){const S=Array.isArray(y[T])?y[T]:[y[T]];for(let A=0,W=S.length;A<W;A++){const F=S[A];if(g(F,T,A,R)===!0){const I=F.__offset,V=Array.isArray(F.value)?F.value:[F.value];let G=0;for(let z=0;z<V.length;z++){const k=V[z],Y=m(k);typeof k=="number"||typeof k=="boolean"?(F.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+G,F.__data)):k.isMatrix3?(F.__data[0]=k.elements[0],F.__data[1]=k.elements[1],F.__data[2]=k.elements[2],F.__data[3]=0,F.__data[4]=k.elements[3],F.__data[5]=k.elements[4],F.__data[6]=k.elements[5],F.__data[7]=0,F.__data[8]=k.elements[6],F.__data[9]=k.elements[7],F.__data[10]=k.elements[8],F.__data[11]=0):(k.toArray(F.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(M,E,y,R){const T=M.value,D=E+"_"+y;if(R[D]===void 0)return typeof T=="number"||typeof T=="boolean"?R[D]=T:R[D]=T.clone(),!0;{const S=R[D];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return R[D]=T,!0}else if(S.equals(T)===!1)return S.copy(T),!0}return!1}function _(M){const E=M.uniforms;let y=0;const R=16;for(let D=0,S=E.length;D<S;D++){const A=Array.isArray(E[D])?E[D]:[E[D]];for(let W=0,F=A.length;W<F;W++){const I=A[W],V=Array.isArray(I.value)?I.value:[I.value];for(let G=0,z=V.length;G<z;G++){const k=V[G],Y=m(k),ie=y%R,re=ie%Y.boundary,fe=ie+re;y+=re,fe!==0&&R-fe<Y.storage&&(y+=R-fe),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=Y.storage}}}const T=y%R;return T>0&&(y+=R-T),M.__size=y,M.__cache={},this}function m(M){const E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ot("WebGLRenderer: Unsupported uniform value type.",M),E}function d(M){const E=M.target;E.removeEventListener("dispose",d);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function h(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:l,dispose:h}}const Vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function Gv(){return Mi===null&&(Mi=new Gd(Vv,16,16,fs,Wi),Mi.name="DFG_LUT",Mi.minFilter=Rn,Mi.magFilter=Rn,Mi.wrapS=zi,Mi.wrapT=zi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class Hv{constructor(e={}){const{canvas:t=zf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Kn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const m=g,d=new Set([cc,lc,oc]),h=new Set([Kn,wi,Xs,$s,rc,sc]),M=new Uint32Array(4),E=new Int32Array(4);let y=null,R=null;const T=[],D=[];let S=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let W=!1;this._outputColorSpace=jn;let F=0,I=0,V=null,G=-1,z=null;const k=new an,Y=new an;let ie=null;const re=new bt(0);let fe=0,Ee=t.width,Ae=t.height,ze=1,pt=null,ht=null;const ae=new an(0,0,Ee,Ae),me=new an(0,0,Ee,Ae);let Me=!1;const Je=new gc;let He=!1,tt=!1;const Tt=new Wt,Ye=new O,ut=new an,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function It(){return V===null?ze:1}let $=n;function Nt(P,K){return t.getContext(P,K)}try{const P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ec}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Ft,!1),$===null){const K="webgl2";if($=Nt(K,P),$===null)throw Nt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw Pt("WebGLRenderer: "+P.message),P}let Mt,mt,De,N,w,Z,ue,he,ce,ye,Se,we,nt,pe,Te,We,$e,Ie,st,j,Re,Ce,Be;function _e(){Mt=new H0($),Mt.init(),Re=new Iv($,Mt),mt=new U0($,Mt,e,Re),De=new Dv($,Mt),mt.reversedDepthBuffer&&u&&De.buffers.depth.setReversed(!0),N=new $0($),w=new _v,Z=new Lv($,Mt,De,w,mt,Re,N),ue=new G0(A),he=new Kp($),Ce=new I0($,he),ce=new W0($,he,N,Ce),ye=new Y0($,ce,he,Ce,N),Ie=new q0($,mt,Z),Te=new N0(w),Se=new gv(A,ue,Mt,mt,Ce,Te),we=new kv(A,w),nt=new xv,pe=new wv(Mt),$e=new L0(A,ue,De,ye,_,c),We=new Pv(A,ye,mt),Be=new zv($,N,mt,De),st=new F0($,Mt,N),j=new X0($,Mt,N),N.programs=Se.programs,A.capabilities=mt,A.extensions=Mt,A.properties=w,A.renderLists=nt,A.shadowMap=We,A.state=De,A.info=N}_e(),m!==Kn&&(S=new Z0(m,t.width,t.height,r,s));const oe=new Ov(A,$);this.xr=oe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const P=Mt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Mt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ze},this.setPixelRatio=function(P){P!==void 0&&(ze=P,this.setSize(Ee,Ae,!1))},this.getSize=function(P){return P.set(Ee,Ae)},this.setSize=function(P,K,se=!0){if(oe.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=P,Ae=K,t.width=Math.floor(P*ze),t.height=Math.floor(K*ze),se===!0&&(t.style.width=P+"px",t.style.height=K+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(Ee*ze,Ae*ze).floor()},this.setDrawingBufferSize=function(P,K,se){Ee=P,Ae=K,ze=se,t.width=Math.floor(P*se),t.height=Math.floor(K*se),this.setViewport(0,0,P,K)},this.setEffects=function(P){if(m===Kn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let K=0;K<P.length;K++)if(P[K].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(ae)},this.setViewport=function(P,K,se,te){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,K,se,te),De.viewport(k.copy(ae).multiplyScalar(ze).round())},this.getScissor=function(P){return P.copy(me)},this.setScissor=function(P,K,se,te){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,K,se,te),De.scissor(Y.copy(me).multiplyScalar(ze).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(P){De.setScissorTest(Me=P)},this.setOpaqueSort=function(P){pt=P},this.setTransparentSort=function(P){ht=P},this.getClearColor=function(P){return P.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(P=!0,K=!0,se=!0){let te=0;if(P){let ne=!1;if(V!==null){const Le=V.texture.format;ne=d.has(Le)}if(ne){const Le=V.texture.type,Ve=h.has(Le),Fe=$e.getClearColor(),je=$e.getClearAlpha(),Ke=Fe.r,dt=Fe.g,gt=Fe.b;Ve?(M[0]=Ke,M[1]=dt,M[2]=gt,M[3]=je,$.clearBufferuiv($.COLOR,0,M)):(E[0]=Ke,E[1]=dt,E[2]=gt,E[3]=je,$.clearBufferiv($.COLOR,0,E))}else te|=$.COLOR_BUFFER_BIT}K&&(te|=$.DEPTH_BUFFER_BIT),se&&(te|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&$.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ft,!1),$e.dispose(),nt.dispose(),pe.dispose(),w.dispose(),ue.dispose(),ye.dispose(),Ce.dispose(),Be.dispose(),Se.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",_n),oe.removeEventListener("sessionend",en),tn.stop()};function ke(P){P.preventDefault(),ru("WebGLRenderer: Context Lost."),W=!0}function rt(){ru("WebGLRenderer: Context Restored."),W=!1;const P=N.autoReset,K=We.enabled,se=We.autoUpdate,te=We.needsUpdate,ne=We.type;_e(),N.autoReset=P,We.enabled=K,We.autoUpdate=se,We.needsUpdate=te,We.type=ne}function Ft(P){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function At(P){const K=P.target;K.removeEventListener("dispose",At),Ne(K)}function Ne(P){lt(P),w.remove(P)}function lt(P){const K=w.get(P).programs;K!==void 0&&(K.forEach(function(se){Se.releaseProgram(se)}),P.isShaderMaterial&&Se.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,se,te,ne,Le){K===null&&(K=xt);const Ve=ne.isMesh&&ne.matrixWorld.determinant()<0,Fe=lo(P,K,se,te,ne);De.setMaterial(te,Ve);let je=se.index,Ke=1;if(te.wireframe===!0){if(je=ce.getWireframeAttribute(se),je===void 0)return;Ke=2}const dt=se.drawRange,gt=se.attributes.position;let Qe=dt.start*Ke,Ot=(dt.start+dt.count)*Ke;Le!==null&&(Qe=Math.max(Qe,Le.start*Ke),Ot=Math.min(Ot,(Le.start+Le.count)*Ke)),je!==null?(Qe=Math.max(Qe,0),Ot=Math.min(Ot,je.count)):gt!=null&&(Qe=Math.max(Qe,0),Ot=Math.min(Ot,gt.count));const Zt=Ot-Qe;if(Zt<0||Zt===1/0)return;Ce.setup(ne,te,Fe,se,je);let Bt,Lt=st;if(je!==null&&(Bt=he.get(je),Lt=j,Lt.setIndex(Bt)),ne.isMesh)te.wireframe===!0?(De.setLineWidth(te.wireframeLinewidth*It()),Lt.setMode($.LINES)):Lt.setMode($.TRIANGLES);else if(ne.isLine){let Et=te.linewidth;Et===void 0&&(Et=1),De.setLineWidth(Et*It()),ne.isLineSegments?Lt.setMode($.LINES):ne.isLineLoop?Lt.setMode($.LINE_LOOP):Lt.setMode($.LINE_STRIP)}else ne.isPoints?Lt.setMode($.POINTS):ne.isSprite&&Lt.setMode($.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Xa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Et=ne._multiDrawStarts,Ze=ne._multiDrawCounts,Dn=ne._multiDrawCount,wt=je?he.get(je).bytesPerElement:1,Wn=w.get(te).currentProgram.getUniforms();for(let Jn=0;Jn<Dn;Jn++)Wn.setValue($,"_gl_DrawID",Jn),Lt.render(Et[Jn]/wt,Ze[Jn])}else if(ne.isInstancedMesh)Lt.renderInstances(Qe,Zt,ne.count);else if(se.isInstancedBufferGeometry){const Et=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ze=Math.min(se.instanceCount,Et);Lt.renderInstances(Qe,Zt,Ze)}else Lt.render(Qe,Zt)};function Rt(P,K,se){P.transparent===!0&&P.side===Qt&&P.forceSinglePass===!1?(P.side=Fn,P.needsUpdate=!0,pi(P,K,se),P.side=lr,P.needsUpdate=!0,pi(P,K,se),P.side=Qt):pi(P,K,se)}this.compile=function(P,K,se=null){se===null&&(se=P),R=pe.get(se),R.init(K),D.push(R),se.traverseVisible(function(ne){ne.isLight&&ne.layers.test(K.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),P!==se&&P.traverseVisible(function(ne){ne.isLight&&ne.layers.test(K.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),R.setupLights();const te=new Set;return P.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Le=ne.material;if(Le)if(Array.isArray(Le))for(let Ve=0;Ve<Le.length;Ve++){const Fe=Le[Ve];Rt(Fe,se,ne),te.add(Fe)}else Rt(Le,se,ne),te.add(Le)}),R=D.pop(),te},this.compileAsync=function(P,K,se=null){const te=this.compile(P,K,se);return new Promise(ne=>{function Le(){if(te.forEach(function(Ve){w.get(Ve).currentProgram.isReady()&&te.delete(Ve)}),te.size===0){ne(P);return}setTimeout(Le,10)}Mt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let nn=null;function un(P){nn&&nn(P)}function _n(){tn.stop()}function en(){tn.start()}const tn=new jd;tn.setAnimationLoop(un),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(P){nn=P,oe.setAnimationLoop(P),P===null?tn.stop():tn.start()},oe.addEventListener("sessionstart",_n),oe.addEventListener("sessionend",en),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;const se=oe.enabled===!0&&oe.isPresenting===!0,te=S!==null&&(V===null||se)&&S.begin(A,V);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(K),K=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,K,V),R=pe.get(P,D.length),R.init(K),D.push(R),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Je.setFromProjectionMatrix(Tt,yi,K.reversedDepth),tt=this.localClippingEnabled,He=Te.init(this.clippingPlanes,tt),y=nt.get(P,T.length),y.init(),T.push(y),oe.enabled===!0&&oe.isPresenting===!0){const Ve=A.xr.getDepthSensingMesh();Ve!==null&&On(Ve,K,-1/0,A.sortObjects)}On(P,K,0,A.sortObjects),y.finish(),A.sortObjects===!0&&y.sort(pt,ht),it=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,it&&$e.addToRenderList(y,P),this.info.render.frame++,He===!0&&Te.beginShadows();const ne=R.state.shadowsArray;if(We.render(ne,P,K),He===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(te&&S.hasRenderPass())===!1){const Ve=y.opaque,Fe=y.transmissive;if(R.setupLights(),K.isArrayCamera){const je=K.cameras;if(Fe.length>0)for(let Ke=0,dt=je.length;Ke<dt;Ke++){const gt=je[Ke];Pn(Ve,Fe,P,gt)}it&&$e.render(P);for(let Ke=0,dt=je.length;Ke<dt;Ke++){const gt=je[Ke];Hn(y,P,gt,gt.viewport)}}else Fe.length>0&&Pn(Ve,Fe,P,K),it&&$e.render(P),Hn(y,P,K)}V!==null&&I===0&&(Z.updateMultisampleRenderTarget(V),Z.updateRenderTargetMipmap(V)),te&&S.end(A),P.isScene===!0&&P.onAfterRender(A,P,K),Ce.resetDefaultState(),G=-1,z=null,D.pop(),D.length>0?(R=D[D.length-1],He===!0&&Te.setGlobalState(A.clippingPlanes,R.state.camera)):R=null,T.pop(),T.length>0?y=T[T.length-1]:y=null};function On(P,K,se,te){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)R.pushLight(P),P.castShadow&&R.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Je.intersectsSprite(P)){te&&ut.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Tt);const Ve=ye.update(P),Fe=P.material;Fe.visible&&y.push(P,Ve,Fe,se,ut.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Je.intersectsObject(P))){const Ve=ye.update(P),Fe=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ut.copy(P.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ut.copy(Ve.boundingSphere.center)),ut.applyMatrix4(P.matrixWorld).applyMatrix4(Tt)),Array.isArray(Fe)){const je=Ve.groups;for(let Ke=0,dt=je.length;Ke<dt;Ke++){const gt=je[Ke],Qe=Fe[gt.materialIndex];Qe&&Qe.visible&&y.push(P,Ve,Qe,se,ut.z,gt)}}else Fe.visible&&y.push(P,Ve,Fe,se,ut.z,null)}}const Le=P.children;for(let Ve=0,Fe=Le.length;Ve<Fe;Ve++)On(Le[Ve],K,se,te)}function Hn(P,K,se,te){const{opaque:ne,transmissive:Le,transparent:Ve}=P;R.setupLightsView(se),He===!0&&Te.setGlobalState(A.clippingPlanes,se),te&&De.viewport(k.copy(te)),ne.length>0&&En(ne,K,se),Le.length>0&&En(Le,K,se),Ve.length>0&&En(Ve,K,se),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Pn(P,K,se,te){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[te.id]===void 0){const Qe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[te.id]=new Ei(1,1,{generateMipmaps:!0,type:Qe?Wi:Kn,minFilter:Sr,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const Le=R.state.transmissionRenderTarget[te.id],Ve=te.viewport||k;Le.setSize(Ve.z*A.transmissionResolutionScale,Ve.w*A.transmissionResolutionScale);const Fe=A.getRenderTarget(),je=A.getActiveCubeFace(),Ke=A.getActiveMipmapLevel();A.setRenderTarget(Le),A.getClearColor(re),fe=A.getClearAlpha(),fe<1&&A.setClearColor(16777215,.5),A.clear(),it&&$e.render(se);const dt=A.toneMapping;A.toneMapping=bi;const gt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),R.setupLightsView(te),He===!0&&Te.setGlobalState(A.clippingPlanes,te),En(P,se,te),Z.updateMultisampleRenderTarget(Le),Z.updateRenderTargetMipmap(Le),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ot=0,Zt=K.length;Ot<Zt;Ot++){const Bt=K[Ot],{object:Lt,geometry:Et,material:Ze,group:Dn}=Bt;if(Ze.side===Qt&&Lt.layers.test(te.layers)){const wt=Ze.side;Ze.side=Fn,Ze.needsUpdate=!0,Ci(Lt,se,te,Et,Ze,Dn),Ze.side=wt,Ze.needsUpdate=!0,Qe=!0}}Qe===!0&&(Z.updateMultisampleRenderTarget(Le),Z.updateRenderTargetMipmap(Le))}A.setRenderTarget(Fe,je,Ke),A.setClearColor(re,fe),gt!==void 0&&(te.viewport=gt),A.toneMapping=dt}function En(P,K,se){const te=K.isScene===!0?K.overrideMaterial:null;for(let ne=0,Le=P.length;ne<Le;ne++){const Ve=P[ne],{object:Fe,geometry:je,group:Ke}=Ve;let dt=Ve.material;dt.allowOverride===!0&&te!==null&&(dt=te),Fe.layers.test(se.layers)&&Ci(Fe,K,se,je,dt,Ke)}}function Ci(P,K,se,te,ne,Le){P.onBeforeRender(A,K,se,te,ne,Le),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ne.onBeforeRender(A,K,se,te,P,Le),ne.transparent===!0&&ne.side===Qt&&ne.forceSinglePass===!1?(ne.side=Fn,ne.needsUpdate=!0,A.renderBufferDirect(se,K,te,ne,P,Le),ne.side=lr,ne.needsUpdate=!0,A.renderBufferDirect(se,K,te,ne,P,Le),ne.side=Qt):A.renderBufferDirect(se,K,te,ne,P,Le),P.onAfterRender(A,K,se,te,ne,Le)}function pi(P,K,se){K.isScene!==!0&&(K=xt);const te=w.get(P),ne=R.state.lights,Le=R.state.shadowsArray,Ve=ne.state.version,Fe=Se.getParameters(P,ne.state,Le,K,se),je=Se.getProgramCacheKey(Fe);let Ke=te.programs;te.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?K.environment:null,te.fog=K.fog;const dt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;te.envMap=ue.get(P.envMap||te.environment,dt),te.envMapRotation=te.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",At),Ke=new Map,te.programs=Ke);let gt=Ke.get(je);if(gt!==void 0){if(te.currentProgram===gt&&te.lightsStateVersion===Ve)return Ri(P,Fe),gt}else Fe.uniforms=Se.getUniforms(P),P.onBeforeCompile(Fe,A),gt=Se.acquireProgram(Fe,je),Ke.set(je,gt),te.uniforms=Fe.uniforms;const Qe=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Qe.clippingPlanes=Te.uniform),Ri(P,Fe),te.needsLights=na(P),te.lightsStateVersion=Ve,te.needsLights&&(Qe.ambientLightColor.value=ne.state.ambient,Qe.lightProbe.value=ne.state.probe,Qe.directionalLights.value=ne.state.directional,Qe.directionalLightShadows.value=ne.state.directionalShadow,Qe.spotLights.value=ne.state.spot,Qe.spotLightShadows.value=ne.state.spotShadow,Qe.rectAreaLights.value=ne.state.rectArea,Qe.ltc_1.value=ne.state.rectAreaLTC1,Qe.ltc_2.value=ne.state.rectAreaLTC2,Qe.pointLights.value=ne.state.point,Qe.pointLightShadows.value=ne.state.pointShadow,Qe.hemisphereLights.value=ne.state.hemi,Qe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ne.state.spotLightMatrix,Qe.spotLightMap.value=ne.state.spotLightMap,Qe.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.currentProgram=gt,te.uniformsList=null,gt}function mi(P){if(P.uniformsList===null){const K=P.currentProgram.getUniforms();P.uniformsList=ka.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function Ri(P,K){const se=w.get(P);se.outputColorSpace=K.outputColorSpace,se.batching=K.batching,se.batchingColor=K.batchingColor,se.instancing=K.instancing,se.instancingColor=K.instancingColor,se.instancingMorph=K.instancingMorph,se.skinning=K.skinning,se.morphTargets=K.morphTargets,se.morphNormals=K.morphNormals,se.morphColors=K.morphColors,se.morphTargetsCount=K.morphTargetsCount,se.numClippingPlanes=K.numClippingPlanes,se.numIntersection=K.numClipIntersection,se.vertexAlphas=K.vertexAlphas,se.vertexTangents=K.vertexTangents,se.toneMapping=K.toneMapping}function lo(P,K,se,te,ne){K.isScene!==!0&&(K=xt),Z.resetTextureUnits();const Le=K.fog,Ve=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?K.environment:null,Fe=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ps,je=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ke=ue.get(te.envMap||Ve,je),dt=te.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,gt=!!se.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Qe=!!se.morphAttributes.position,Ot=!!se.morphAttributes.normal,Zt=!!se.morphAttributes.color;let Bt=bi;te.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Bt=A.toneMapping);const Lt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Et=Lt!==void 0?Lt.length:0,Ze=w.get(te),Dn=R.state.lights;if(He===!0&&(tt===!0||P!==z)){const on=P===z&&te.id===G;Te.setState(te,P,on)}let wt=!1;te.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Dn.state.version||Ze.outputColorSpace!==Fe||ne.isBatchedMesh&&Ze.batching===!1||!ne.isBatchedMesh&&Ze.batching===!0||ne.isBatchedMesh&&Ze.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Ze.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Ze.instancing===!1||!ne.isInstancedMesh&&Ze.instancing===!0||ne.isSkinnedMesh&&Ze.skinning===!1||!ne.isSkinnedMesh&&Ze.skinning===!0||ne.isInstancedMesh&&Ze.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ze.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ze.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ze.instancingMorph===!1&&ne.morphTexture!==null||Ze.envMap!==Ke||te.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Te.numPlanes||Ze.numIntersection!==Te.numIntersection)||Ze.vertexAlphas!==dt||Ze.vertexTangents!==gt||Ze.morphTargets!==Qe||Ze.morphNormals!==Ot||Ze.morphColors!==Zt||Ze.toneMapping!==Bt||Ze.morphTargetsCount!==Et)&&(wt=!0):(wt=!0,Ze.__version=te.version);let Wn=Ze.currentProgram;wt===!0&&(Wn=pi(te,K,ne));let Jn=!1,gi=!1,$i=!1;const Vt=Wn.getUniforms(),dn=Ze.uniforms;if(De.useProgram(Wn.program)&&(Jn=!0,gi=!0,$i=!0),te.id!==G&&(G=te.id,gi=!0),Jn||z!==P){De.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Vt.setValue($,"projectionMatrix",P.projectionMatrix),Vt.setValue($,"viewMatrix",P.matrixWorldInverse);const vi=Vt.map.cameraPosition;vi!==void 0&&vi.setValue($,Ye.setFromMatrixPosition(P.matrixWorld)),mt.logarithmicDepthBuffer&&Vt.setValue($,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Vt.setValue($,"isOrthographic",P.isOrthographicCamera===!0),z!==P&&(z=P,gi=!0,$i=!0)}if(Ze.needsLights&&(Dn.state.directionalShadowMap.length>0&&Vt.setValue($,"directionalShadowMap",Dn.state.directionalShadowMap,Z),Dn.state.spotShadowMap.length>0&&Vt.setValue($,"spotShadowMap",Dn.state.spotShadowMap,Z),Dn.state.pointShadowMap.length>0&&Vt.setValue($,"pointShadowMap",Dn.state.pointShadowMap,Z)),ne.isSkinnedMesh){Vt.setOptional($,ne,"bindMatrix"),Vt.setOptional($,ne,"bindMatrixInverse");const on=ne.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Vt.setValue($,"boneTexture",on.boneTexture,Z))}ne.isBatchedMesh&&(Vt.setOptional($,ne,"batchingTexture"),Vt.setValue($,"batchingTexture",ne._matricesTexture,Z),Vt.setOptional($,ne,"batchingIdTexture"),Vt.setValue($,"batchingIdTexture",ne._indirectTexture,Z),Vt.setOptional($,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Vt.setValue($,"batchingColorTexture",ne._colorsTexture,Z));const _i=se.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&Ie.update(ne,se,Wn),(gi||Ze.receiveShadow!==ne.receiveShadow)&&(Ze.receiveShadow=ne.receiveShadow,Vt.setValue($,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&K.environment!==null&&(dn.envMapIntensity.value=K.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Gv()),gi&&(Vt.setValue($,"toneMappingExposure",A.toneMappingExposure),Ze.needsLights&&Lr(dn,$i),Le&&te.fog===!0&&we.refreshFogUniforms(dn,Le),we.refreshMaterialUniforms(dn,te,ze,Ae,R.state.transmissionRenderTarget[P.id]),ka.upload($,mi(Ze),dn,Z)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ka.upload($,mi(Ze),dn,Z),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Vt.setValue($,"center",ne.center),Vt.setValue($,"modelViewMatrix",ne.modelViewMatrix),Vt.setValue($,"normalMatrix",ne.normalMatrix),Vt.setValue($,"modelMatrix",ne.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const on=te.uniformsGroups;for(let vi=0,qi=on.length;vi<qi;vi++){const ia=on[vi];Be.update(ia,Wn),Be.bind(ia,Wn)}}return Wn}function Lr(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function na(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(P,K,se){const te=w.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),w.get(P.texture).__webglTexture=K,w.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:se,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,K){const se=w.get(P);se.__webglFramebuffer=K,se.__useDefaultFramebuffer=K===void 0};const Ir=$.createFramebuffer();this.setRenderTarget=function(P,K=0,se=0){V=P,F=K,I=se;let te=null,ne=!1,Le=!1;if(P){const Fe=w.get(P);if(Fe.__useDefaultFramebuffer!==void 0){De.bindFramebuffer($.FRAMEBUFFER,Fe.__webglFramebuffer),k.copy(P.viewport),Y.copy(P.scissor),ie=P.scissorTest,De.viewport(k),De.scissor(Y),De.setScissorTest(ie),G=-1;return}else if(Fe.__webglFramebuffer===void 0)Z.setupRenderTarget(P);else if(Fe.__hasExternalTextures)Z.rebindTextures(P,w.get(P.texture).__webglTexture,w.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const dt=P.depthTexture;if(Fe.__boundDepthTexture!==dt){if(dt!==null&&w.has(dt)&&(P.width!==dt.image.width||P.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(P)}}const je=P.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Le=!0);const Ke=w.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ke[K])?te=Ke[K][se]:te=Ke[K],ne=!0):P.samples>0&&Z.useMultisampledRTT(P)===!1?te=w.get(P).__webglMultisampledFramebuffer:Array.isArray(Ke)?te=Ke[se]:te=Ke,k.copy(P.viewport),Y.copy(P.scissor),ie=P.scissorTest}else k.copy(ae).multiplyScalar(ze).floor(),Y.copy(me).multiplyScalar(ze).floor(),ie=Me;if(se!==0&&(te=Ir),De.bindFramebuffer($.FRAMEBUFFER,te)&&De.drawBuffers(P,te),De.viewport(k),De.scissor(Y),De.setScissorTest(ie),ne){const Fe=w.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+K,Fe.__webglTexture,se)}else if(Le){const Fe=K;for(let je=0;je<P.textures.length;je++){const Ke=w.get(P.textures[je]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+je,Ke.__webglTexture,se,Fe)}}else if(P!==null&&se!==0){const Fe=w.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Fe.__webglTexture,se)}G=-1},this.readRenderTargetPixels=function(P,K,se,te,ne,Le,Ve,Fe=0){if(!(P&&P.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=w.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je){De.bindFramebuffer($.FRAMEBUFFER,je);try{const Ke=P.textures[Fe],dt=Ke.format,gt=Ke.type;if(P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Fe),!mt.textureFormatReadable(dt)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(gt)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-te&&se>=0&&se<=P.height-ne&&$.readPixels(K,se,te,ne,Re.convert(dt),Re.convert(gt),Le)}finally{const Ke=V!==null?w.get(V).__webglFramebuffer:null;De.bindFramebuffer($.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,K,se,te,ne,Le,Ve,Fe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=w.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je)if(K>=0&&K<=P.width-te&&se>=0&&se<=P.height-ne){De.bindFramebuffer($.FRAMEBUFFER,je);const Ke=P.textures[Fe],dt=Ke.format,gt=Ke.type;if(P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Fe),!mt.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Qe),$.bufferData($.PIXEL_PACK_BUFFER,Le.byteLength,$.STREAM_READ),$.readPixels(K,se,te,ne,Re.convert(dt),Re.convert(gt),0);const Ot=V!==null?w.get(V).__webglFramebuffer:null;De.bindFramebuffer($.FRAMEBUFFER,Ot);const Zt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Vf($,Zt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Qe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Le),$.deleteBuffer(Qe),$.deleteSync(Zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,K=null,se=0){const te=Math.pow(2,-se),ne=Math.floor(P.image.width*te),Le=Math.floor(P.image.height*te),Ve=K!==null?K.x:0,Fe=K!==null?K.y:0;Z.setTexture2D(P,0),$.copyTexSubImage2D($.TEXTURE_2D,se,0,0,Ve,Fe,ne,Le),De.unbindTexture()};const co=$.createFramebuffer(),uo=$.createFramebuffer();this.copyTextureToTexture=function(P,K,se=null,te=null,ne=0,Le=0){let Ve,Fe,je,Ke,dt,gt,Qe,Ot,Zt;const Bt=P.isCompressedTexture?P.mipmaps[Le]:P.image;if(se!==null)Ve=se.max.x-se.min.x,Fe=se.max.y-se.min.y,je=se.isBox3?se.max.z-se.min.z:1,Ke=se.min.x,dt=se.min.y,gt=se.isBox3?se.min.z:0;else{const dn=Math.pow(2,-ne);Ve=Math.floor(Bt.width*dn),Fe=Math.floor(Bt.height*dn),P.isDataArrayTexture?je=Bt.depth:P.isData3DTexture?je=Math.floor(Bt.depth*dn):je=1,Ke=0,dt=0,gt=0}te!==null?(Qe=te.x,Ot=te.y,Zt=te.z):(Qe=0,Ot=0,Zt=0);const Lt=Re.convert(K.format),Et=Re.convert(K.type);let Ze;K.isData3DTexture?(Z.setTexture3D(K,0),Ze=$.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Z.setTexture2DArray(K,0),Ze=$.TEXTURE_2D_ARRAY):(Z.setTexture2D(K,0),Ze=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,K.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,K.unpackAlignment);const Dn=$.getParameter($.UNPACK_ROW_LENGTH),wt=$.getParameter($.UNPACK_IMAGE_HEIGHT),Wn=$.getParameter($.UNPACK_SKIP_PIXELS),Jn=$.getParameter($.UNPACK_SKIP_ROWS),gi=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Bt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Bt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ke),$.pixelStorei($.UNPACK_SKIP_ROWS,dt),$.pixelStorei($.UNPACK_SKIP_IMAGES,gt);const $i=P.isDataArrayTexture||P.isData3DTexture,Vt=K.isDataArrayTexture||K.isData3DTexture;if(P.isDepthTexture){const dn=w.get(P),_i=w.get(K),on=w.get(dn.__renderTarget),vi=w.get(_i.__renderTarget);De.bindFramebuffer($.READ_FRAMEBUFFER,on.__webglFramebuffer),De.bindFramebuffer($.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let qi=0;qi<je;qi++)$i&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,w.get(P).__webglTexture,ne,gt+qi),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,w.get(K).__webglTexture,Le,Zt+qi)),$.blitFramebuffer(Ke,dt,Ve,Fe,Qe,Ot,Ve,Fe,$.DEPTH_BUFFER_BIT,$.NEAREST);De.bindFramebuffer($.READ_FRAMEBUFFER,null),De.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ne!==0||P.isRenderTargetTexture||w.has(P)){const dn=w.get(P),_i=w.get(K);De.bindFramebuffer($.READ_FRAMEBUFFER,co),De.bindFramebuffer($.DRAW_FRAMEBUFFER,uo);for(let on=0;on<je;on++)$i?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dn.__webglTexture,ne,gt+on):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,dn.__webglTexture,ne),Vt?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,_i.__webglTexture,Le,Zt+on):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,_i.__webglTexture,Le),ne!==0?$.blitFramebuffer(Ke,dt,Ve,Fe,Qe,Ot,Ve,Fe,$.COLOR_BUFFER_BIT,$.NEAREST):Vt?$.copyTexSubImage3D(Ze,Le,Qe,Ot,Zt+on,Ke,dt,Ve,Fe):$.copyTexSubImage2D(Ze,Le,Qe,Ot,Ke,dt,Ve,Fe);De.bindFramebuffer($.READ_FRAMEBUFFER,null),De.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Vt?P.isDataTexture||P.isData3DTexture?$.texSubImage3D(Ze,Le,Qe,Ot,Zt,Ve,Fe,je,Lt,Et,Bt.data):K.isCompressedArrayTexture?$.compressedTexSubImage3D(Ze,Le,Qe,Ot,Zt,Ve,Fe,je,Lt,Bt.data):$.texSubImage3D(Ze,Le,Qe,Ot,Zt,Ve,Fe,je,Lt,Et,Bt):P.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Le,Qe,Ot,Ve,Fe,Lt,Et,Bt.data):P.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Le,Qe,Ot,Bt.width,Bt.height,Lt,Bt.data):$.texSubImage2D($.TEXTURE_2D,Le,Qe,Ot,Ve,Fe,Lt,Et,Bt);$.pixelStorei($.UNPACK_ROW_LENGTH,Dn),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,wt),$.pixelStorei($.UNPACK_SKIP_PIXELS,Wn),$.pixelStorei($.UNPACK_SKIP_ROWS,Jn),$.pixelStorei($.UNPACK_SKIP_IMAGES,gi),Le===0&&K.generateMipmaps&&$.generateMipmap(Ze),De.unbindTexture()},this.initRenderTarget=function(P){w.get(P).__webglFramebuffer===void 0&&Z.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Z.setTextureCube(P,0):P.isData3DTexture?Z.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Z.setTexture2DArray(P,0):Z.setTexture2D(P,0),De.unbindTexture()},this.resetState=function(){F=0,I=0,V=null,De.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}const ad={type:"change"},Ec={type:"start"},th={type:"end"},Pa=new to,od=new Oi,Wv=Math.cos(70*Er.DEG2RAD),fn=new O,kn=2*Math.PI,Xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jo=1e-6;class Xv extends jp{constructor(e,t=null){super(e,t),this.state=Xt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:rr.ROTATE,TWO:rr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Ti,this._lastTargetPosition=new O,this._quat=new Ti().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nu,this._sphericalDelta=new Nu,this._scale=1,this._panOffset=new O,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new O,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qv.bind(this),this._onPointerDown=$v.bind(this),this._onPointerUp=Yv.bind(this),this._onContextMenu=tx.bind(this),this._onMouseWheel=Kv.bind(this),this._onKeyDown=Jv.bind(this),this._onTouchStart=Qv.bind(this),this._onTouchMove=ex.bind(this),this._onMouseDown=jv.bind(this),this._onMouseMove=Zv.bind(this),this._interceptControlDown=nx.bind(this),this._interceptControlUp=ix.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ad),this.update(),this.state=Xt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;fn.copy(t).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===Xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=kn:n>Math.PI&&(n-=kn),r<-Math.PI?r+=kn:r>Math.PI&&(r-=kn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),t.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=fn.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Pa.origin.copy(this.object.position),Pa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pa.direction))<Wv?this.object.lookAt(this.target):(od.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pa.intersectPlane(od,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>jo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jo||this._lastTargetPosition.distanceToSquared(this.target)>jo?(this.dispatchEvent(ad),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?kn/60*this.autoRotateSpeed*e:kn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){fn.setFromMatrixColumn(t,0),fn.multiplyScalar(-e),this._panOffset.add(fn)}_panUp(e,t){this.screenSpacePanning===!0?fn.setFromMatrixColumn(t,1):(fn.setFromMatrixColumn(t,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(e),this._panOffset.add(fn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;fn.copy(r).sub(this.target);let s=fn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(kn*this._rotateDelta.x/t.clientHeight),this._rotateUp(kn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ct,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function $v(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Yv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(th),this.state=Xt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function jv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Xt.DOLLY;break;case as.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xt.ROTATE}break;case as.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xt.PAN}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Ec)}function Zv(i){switch(this.state){case Xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Kv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Xt.NONE||(i.preventDefault(),this.dispatchEvent(Ec),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(th))}function Jv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Qv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case rr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Xt.TOUCH_ROTATE;break;case rr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Xt.TOUCH_PAN;break;default:this.state=Xt.NONE}break;case 2:switch(this.touches.TWO){case rr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Xt.TOUCH_DOLLY_PAN;break;case rr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Xt.TOUCH_DOLLY_ROTATE;break;default:this.state=Xt.NONE}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Ec)}function ex(i){switch(this._trackPointer(i),this.state){case Xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Xt.NONE}}function tx(i){this.enabled!==!1&&i.preventDefault()}function nx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ix(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class rx extends kd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new _s;e.deleteAttribute("uv");const t=new Bi({side:Fn}),n=new Bi,r=new Xp(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Ht(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Ep(e,n,6),o=new pn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new Ht(e,jr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Ht(e,jr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const f=new Ht(e,jr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const p=new Ht(e,jr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const u=new Ht(e,jr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const g=new Ht(e,jr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function jr(i){return new Np({color:0,emissive:16777215,emissiveIntensity:i})}function ro(i){return 11.63+.8128*i}function ea(i){return(i-11.63)/.8128}function sx(i){return Math.PI*i}const ld=["A","A½","B","B½","C","C½","D","D½","E","E½","F","F½","G","G½","H","H½","I","I½","J","J½","K","K½","L","L½","M","M½","N","N½","O","O½","P","P½","Q","Q½","R","R½","S","S½","T","T½","U","U½","V","V½","W","W½","X","X½","Y","Y½","Z","Z½","Z+1","Z+1½","Z+2","Z+2½","Z+3","Z+3½","Z+4","Z+4½","Z+5","Z+5½","Z+6"];function ax(i){const e=Math.PI*i,t=Math.round((e-37.5)/.625);return t<0?"< A":t>=ld.length?"> Z+6":ld[t]}function ox(i){return ax(ro(i))}function Ya(i){const e=Math.round(i*4)/4,t=Math.floor(e),n=e-t;return n===0?`${t}`:n===.25?`${t}¼`:n===.5?`${t}½`:n===.75?`${t}¾`:e.toFixed(2)}const Bs=[{id:"none",name:"No Compensation (Exact)",shortName:"Exact",shrinkagePct:0,densityGcm3:10.36,color:14212320,metalness:.9,roughness:.2,notes:"Exports exact target diameter (use if testing fit or compensating in slicer)."},{id:"silver925",name:"Sterling Silver (925)",shortName:"Silver 925",shrinkagePct:1.8,densityGcm3:10.36,color:15132908,metalness:.95,roughness:.16,notes:"Classic jewelry sand-casting alloy. ~1.5–2.0% solidification shrinkage."},{id:"silver999",name:"Fine Silver (.999)",shortName:"Silver 999",shrinkagePct:1.9,densityGcm3:10.49,color:15922424,metalness:.97,roughness:.13,notes:"Pure silver (99.9% Ag, 10.49 g/cm³). Freezes rapidly at 961.8°C (~1.5–2.0% shrinkage); use good vents & flux. Very soft — easy to size on a mandrel."},{id:"gold14k",name:"14k Yellow Gold",shortName:"14k Gold",shrinkagePct:1.6,densityGcm3:13.07,color:15057260,metalness:.95,roughness:.17,notes:"Flows cleanly in Delft clay. ~1.5–1.8% shrinkage."},{id:"gold18k",name:"18k Yellow Gold",shortName:"18k Gold",shrinkagePct:1.5,densityGcm3:15.58,color:15778896,metalness:.96,roughness:.15,notes:"High density helps fill fine details cleanly."},{id:"bronze",name:"Silicon / Jewelers Bronze",shortName:"Bronze",shrinkagePct:2,densityGcm3:8.8,color:13208146,metalness:.92,roughness:.22,notes:"Great affordable practice alloy with crisp detail in Delft clay."},{id:"brass",name:"Yellow Brass",shortName:"Brass",shrinkagePct:2,densityGcm3:8.5,color:14268508,metalness:.92,roughness:.22,notes:"Affordable warm-gold look; use good ventilation when melting zinc alloys."},{id:"pewter",name:"Pewter (Lead-Free)",shortName:"Pewter",shrinkagePct:.5,densityGcm3:7.28,color:11383996,metalness:.85,roughness:.28,notes:"Low melting point (~230°C) — ideal for first test pours in a new kit."},{id:"aluminum",name:"Aluminum",shortName:"Aluminum",shrinkagePct:1.5,densityGcm3:2.7,color:13686492,metalness:.88,roughness:.24,notes:"Lightweight practice metal; low hydrostatic pressure needs generous sprues."}],lx=Bs.filter(i=>i.id!=="none"),cd=[{id:"comfort",name:"Comfort Fit (Court)",description:"Rounded inside & outside — releases effortlessly from casting sand."},{id:"halfround",name:"Half-Round (D-Shape)",description:"Domed outer band with adjustable inner Comfort Fit — classic wedding band."},{id:"flat",name:"Flat / Pipe Cut",description:"Clean architectural flat band with edge bevels & sand draft."},{id:"beveled",name:"Beveled Edge",description:"Flat center ridge with crisp 45° chamfered shoulders."},{id:"knife",name:"Knife Edge",description:"Peaked central ridge — natural draft angle for sand release."},{id:"tapered",name:"Tapered Band",description:"Refined band wider on top that tapers gracefully down to the palm shank."},{id:"cathedral",name:"Cathedral",description:"Graceful rising arch shoulders sweeping up to an elevated top crown."},{id:"signet",name:"Signet Ring",description:"Tapered shank flaring to a flat bezel face — 7 classic & geometric shapes."}],ud=[{id:"oval",name:"Oval",description:"Classic elliptical signet table."},{id:"cushion",name:"Cushion",description:"Softly rounded pillow-square face."},{id:"octagon",name:"Octagon",description:"Crisp 8-sided chamfered geometric table."},{id:"square",name:"Square",description:"Architectural square bezel with eased corners."},{id:"rectangle",name:"Rectangle",description:"Sleek elongated rectangular signet face."},{id:"flattop",name:"Flat Top Plane",description:"Clean edge-to-edge flat plane cut across the top."},{id:"round",name:"Round",description:"Classic circular bezel table."}];function Cn(i,e,t){return Math.max(e,Math.min(t,i))}function ta(i=0){return 1/(1-Cn((Number(i)||0)/100,0,.25))}function wc(i=5.5,e=0){const t=Cn((Number(e)||0)/100,0,.6);return Math.max(1.8,(Number(i)||5.5)*(1-t))}function Tc(i=5.5,e=0){const t=wc(i,e);let n=Math.floor(t*.7949*4)/4;for(;n>1.5&&Math.round(n/t*100)>=80;)n-=.25;return Cn(n,1.5,3.5)}function cs(i){if(!i)return 0;const e=i.getAttribute("position");if(!e)return 0;const t=i.getIndex(),n=Math.floor(t?t.count/3:e.count/3);let r=0;const s=new O,a=new O,o=new O,c=new O;for(let l=0;l<n;l++){const f=t?t.getX(l*3):l*3,p=t?t.getX(l*3+1):l*3+1,u=t?t.getX(l*3+2):l*3+2;s.fromBufferAttribute(e,f),a.fromBufferAttribute(e,p),o.fromBufferAttribute(e,u),c.crossVectors(a,o),r+=s.dot(c)}return Math.abs(r/6)/1e3}function Vn(i,e,t){const n=Cn((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Zo(i,e,t){if(t<=1e-6)return Math.min(i,e);const n=Cn(.5+.5*(e-i)/t,0,1);return e*(1-n)+i*n-t*n*(1-n)}function nh({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:r,comfortFitMm:s=.35,draftAngleDeg:a=2.5}){const o=n/2,c=Math.max(0,(t-.55)*.45),l=Math.tan(a*Math.PI/180),f=Math.min(o*l,c),p=Cn(r,.05,Math.min(o*.48,t*.48)),u=Cn(s,0,Math.min(t*.42,1.15));return function(_){const m=Cn(Math.abs(_),0,1),d=m*o,h=m*f,M=.05*Vn(.86,1,m),E=u*Math.pow(m,1.9);let y=e+E+M+h*.48,R=e+t-h;if(i==="comfort"){const T=Math.sqrt(Math.max(0,1-m*m*.94)),D=e+t*.38,S=t*.62;R=D+S*T-h*.45}else if(i==="halfround"){const T=Math.sqrt(Math.max(0,1-m*m*.96));R=e+t*.26+t*.74*T-h*.35}else if(i==="tapered"){const T=Math.sqrt(Math.max(0,1-m*m*.88));R=e+t*.44+t*.56*T-h*.4}else if(i==="beveled"){const T=1-Cn(Math.max(p*1.8,t*.42)/o,.12,.45),D=Math.min(t*.36,(1-T)*o*.9);if(m>T){const S=(m-T)/Math.max(1e-5,1-T);R=e+t-D*S-h*.7}else R=e+t-h*.7}else if(i==="knife"){const D=(Math.sqrt(m*m+.015)-Math.sqrt(.015))/(Math.sqrt(1.015)-Math.sqrt(.015)),S=t*.34,A=t*.66;R=e+S+A*(1-D)-h*.25}else if(i==="cathedral"){const T=Math.sqrt(Math.max(0,1-m*m*.92)),D=1-Math.pow(m,1.45),S=.55*T+.45*D;R=e+t*.32+t*.68*S-h*.35}else{const T=Cn(p/o,.02,.42),D=Vn(1-T,1,m),S=p*.65*(1-Math.sqrt(Math.max(0,1-D*D)));R=e+t-S-h}if(R<y+.35){const T=.5*(y+R);y=T-.175,R=T+.175}return{rIn:y,rOut:R,zAbs:d}}}function cx({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:r,comfortFitMm:s=.35,draftAngleDeg:a,halfOnly:o,profileSamples:c}){const l=n/2,f=Cn(r,.05,Math.min(l*.48,t*.48)),p=nh({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:r,comfortFitMm:s,draftAngleDeg:a}),u=[],g=Math.max(8,Math.floor(c/2));if(o){for(let M=0;M<=g;M++){const E=M/g,{rOut:y,zAbs:R}=p(E);u.push([y,R])}const _=p(1),m=4;for(let M=1;M<m;M++){const E=M/m,y=_.rOut*(1-E)+_.rIn*E,R=Math.sin(E*Math.PI)*Math.min(f*.35,.25);u.push([y,l+R])}for(let M=g;M>=0;M--){const E=M/g,{rIn:y,zAbs:R}=p(E);u.push([y,R])}const d=p(0),h=3;for(let M=1;M<h;M++){const E=M/h,y=d.rIn*(1-E)+d.rOut*E;u.push([y,0])}}else{for(let d=-g;d<=g;d++){const h=d/g,{rOut:M,zAbs:E}=p(h);u.push([M,Math.sign(h)*E])}const _=p(1),m=4;for(let d=1;d<m;d++){const h=d/m,M=_.rOut*(1-h)+_.rIn*h,E=Math.sin(h*Math.PI)*Math.min(f*.35,.25);u.push([M,l+E])}for(let d=g;d>=-g;d--){const h=d/g,{rIn:M,zAbs:E}=p(h);u.push([M,Math.sign(h)*E])}for(let d=1;d<m;d++){const h=d/m,M=_.rIn*(1-h)+_.rOut*h,E=Math.sin(h*Math.PI)*Math.min(f*.35,.25);u.push([M,-(l+E)])}}return u}function ux(i,e,t,n){const r=Math.abs(e),s=Math.abs(t);if(i==="round"){const c=Math.max(1e-4,n*.94);return Math.hypot(r/c,s/c)}if(i==="cushion"){const c=Math.max(1e-4,n*.96),l=Math.max(1e-4,n*.94);return Math.pow(Math.pow(r/c,3.6)+Math.pow(s/l,3.6),1/3.6)}if(i==="square"){const c=Math.max(1e-4,n*.94),l=Math.max(1e-4,n*.94);return Math.pow(Math.pow(r/c,10)+Math.pow(s/l,10),.1)}if(i==="rectangle"){const c=Math.max(1e-4,n*1.28),l=Math.max(1e-4,n*.78);return Math.pow(Math.pow(r/c,10)+Math.pow(s/l,10),.1)}if(i==="octagon"){const c=Math.max(1e-4,n*1.02),l=Math.max(1e-4,n*.95),f=r/c,p=s/l,u=(f+p)/Math.SQRT2,g=14;return Math.pow(Math.pow(f,g)+Math.pow(p,g)+Math.pow(u,g),1/g)}const a=Math.max(1e-4,n*1.15),o=Math.max(1e-4,n*.94);return Math.hypot(r/a,s/o)}function dx(i,e){const{profile:t="comfort",innerDiameterMm:n=18.14,bandWidthMm:r=5,wallThicknessMm:s=2.2,edgeRoundingMm:a=.5,comfortFitMm:o=.35,bottomTaperPct:c=0,draftAngleDeg:l=2.5,signetFaceWidthMm:f=12,signetTopThicknessMm:p=4.2,signetShape:u="oval",radialSegments:g=128,profileSamples:_=24}=i,m=n/2,d=t==="signet",h=t==="cathedral",M=t==="tapered",E=d?u==="flattop"?"flat":"comfort":t,y=[],R=d?Math.max(g,192):h?Math.max(g,160):g,T=d?Math.max(_,32):_,D=Cn(c/100,0,.6),S=Math.max(1.8,r*(1-D)),A=Math.max(.8,p-s),W=m+s+A,F=u==="flattop"?Math.min(A*.42+.75,p*.38):Math.min(A*.32+.55,p*.34),I=W-F,V=Math.max(2.2,s*1.15),G=m+s+V-.55;for(let fe=0;fe<R;fe++){const Ee=fe/R*Math.PI*2,Ae=Math.cos(Ee),ze=Math.sin(Ee),pt=.5*(1+ze);let ht=S+(r-S)*Math.pow(pt,1.15),ae=s;if(M)ae=s*(.94+.22*Math.pow(pt,1.4));else if(h){const Je=Math.pow(Vn(.32,1,pt),1.85);ae=s+V*Je;const He=Vn(.55,1,pt)*.22;ht=Math.max(1.9,ht*(1-He))}else if(d){const He=Math.pow(pt,u==="square"||u==="cushion"||u==="octagon"?1.32:u==="rectangle"||u==="flattop"?1.25:u==="round"?1.75:1.5),tt=Math.pow(pt,1.9),Tt=Math.max(r,f);ht=S+(Tt-S)*He,ae=s+A*tt}const me=cx({profile:E,innerRadius:m,wallThickness:ae,bandWidth:ht,edgeRounding:a,comfortFitMm:o,draftAngleDeg:l,halfOnly:e,profileSamples:T}),Me=[];for(let Je=0;Je<me.length;Je++){let[He,tt]=me[Je],Tt=He*Ae,Ye=He*ze;if(h&&ze>.72){if(He>m+s*.45){const xt=Zo(Ye,G,.35);xt<Ye&&(Ye=Math.max(m*ze+1,xt))}}else if(d&&ze>.12&&He>m+s*.42)if(u==="flattop"){const xt=Cn(a*.55,.12,.48),it=Zo(Ye,I,xt);if(it<Ye){const It=m*ze+.9;Ye=Math.max(It,it)}}else{const xt=Math.max(r*.52,f*.5),it=ux(u,Tt,tt,xt),It=Vn(.3,.88,ze),$=u==="octagon"||u==="square"||u==="rectangle",Nt=$?Vn(1.16,.92,it):Vn(1.18,.78,it);He+=Nt*($?1.45:1.05)*It,Tt=He*Ae,Ye=He*ze;const mt=$?Cn(a*.5,.12,.45):Cn(a*.8,.18,.75),De=Zo(Ye,I,mt);if(De<Ye){const N=m*ze+.9;Ye=Math.max(N,De)}}Me.push([Tt,Ye,tt])}y.push(Me)}const z=y[0].length,k=new Float32Array(R*z*3),Y=[];for(let fe=0;fe<R;fe++)for(let Ee=0;Ee<z;Ee++){const Ae=(fe*z+Ee)*3,ze=y[fe][Ee];k[Ae]=ze[0],k[Ae+1]=ze[1],k[Ae+2]=ze[2]}for(let fe=0;fe<R;fe++){const Ee=(fe+1)%R;for(let Ae=0;Ae<z;Ae++){const ze=(Ae+1)%z,pt=fe*z+Ae,ht=Ee*z+Ae,ae=Ee*z+ze,me=fe*z+ze;Y.push(pt,ht,ae),Y.push(pt,ae,me)}}const ie=new jt;ie.setAttribute("position",new cn(k,3)),ie.setIndex(Y),ie.computeBoundingBox();const re=ie.boundingBox.min.z;return Math.abs(re)>1e-6&&ie.translate(0,0,-re),ie.computeVertexNormals(),ie}function Zr({baseCenter:i,uAxis:e,dirIn:t,wAxis:n,totalLength:r,evalCrossSection:s,evalTopArch:a=null,halfOnly:o=!1,lengthSteps:c=28,radialSteps:l=36}){const f=[],p=[],u=o?Math.max(16,Math.floor(l/2)):l,g=new O,_=[];for(let M=0;M<=c;M++){const E=M/c,{rx:y,rz:R,uOffset:T=0}=s(E),D=f.length/3;_.push(D);const S=E*E*E,A=E*r,W=o?u+1:u;for(let F=0;F<W;F++){const I=o?F/u*Math.PI:F/u*Math.PI*2,V=T+y*Math.cos(I),G=R*Math.sin(I),z=a?S*a(V):0,k=A+z;g.copy(i).addScaledVector(e,V).addScaledVector(n,G).addScaledVector(t,k),f.push(g.x,g.y,g.z)}}for(let M=0;M<c;M++){const E=_[M],y=_[M+1];if(o){for(let A=0;A<u;A++){const W=E+A,F=y+A,I=y+A+1,V=E+A+1;p.push(W,F,I),p.push(W,I,V)}const R=E,T=E+u,D=y,S=y+u;p.push(R,T,S),p.push(R,S,D)}else for(let R=0;R<u;R++){const T=(R+1)%u,D=E+R,S=y+R,A=y+T,W=E+T;p.push(D,S,A),p.push(D,A,W)}}const m=_[0];if(o)for(let M=1;M<u;M++)p.push(m,m+M,m+M+1);else{const M=s(0),E=f.length/3;g.copy(i).addScaledVector(e,M.uOffset||0),f.push(g.x,g.y,g.z);for(let y=0;y<u;y++){const R=(y+1)%u;p.push(E,m+y,m+R)}}const d=_[c];if(o)for(let M=1;M<u;M++)p.push(d,d+M+1,d+M);else{const M=s(1),E=a?a(M.uOffset||0):0,y=f.length/3;g.copy(i).addScaledVector(e,M.uOffset||0).addScaledVector(t,r+E),f.push(g.x,g.y,g.z);for(let R=0;R<u;R++){const T=(R+1)%u;p.push(y,d+T,d+R)}}const h=new jt;return h.setAttribute("position",new Yt(f,3)),h.setIndex(p),h.computeVertexNormals(),h}function ih({style:i="bell",contactPoint:e,outDir:t,uAxis:n,wAxis:r,sprueDiameterMm:s=2,sprueLengthMm:a=14,embedMm:o=1,ringOuterRadiusMm:c=11.5,maxBandHalfWidthMm:l=4,halfOnly:f=!1}){const p=t.clone().normalize().negate(),u=n.clone().normalize(),g=new O().crossVectors(u,p).normalize();u.crossVectors(p,g).normalize(),g.dot(r)<0&&(u.negate(),g.negate());const _=s*.5,m=a+o,d=e.clone().addScaledVector(p,-a),h=Math.max(6,c),M=T=>{const D=Math.min(Math.abs(T),h*.72);return h-Math.sqrt(Math.max(.01,h*h-D*D))};if(i==="cylinder")return Zr({baseCenter:d,uAxis:u,dirIn:p,wAxis:g,totalLength:m,evalCrossSection:()=>({rx:_,rz:_,uOffset:0}),evalTopArch:T=>M(T)*.92,halfOnly:f,lengthSteps:12,radialSteps:36});if(i==="cone"){const T=_*1.7,D=_;return Zr({baseCenter:d,uAxis:u,dirIn:p,wAxis:g,totalLength:m,evalCrossSection:S=>{const A=T*(1-S)+D*S;return{rx:A,rz:A,uOffset:0}},evalTopArch:S=>M(S)*.92,halfOnly:f,lengthSteps:14,radialSteps:36})}if(i==="fan"){const T=_*1.95,D=_*2.35,S=Math.min(_*.62,l*.72);return Zr({baseCenter:d,uAxis:u,dirIn:p,wAxis:g,totalLength:m,evalCrossSection:A=>{const W=Math.pow(1-Vn(0,.36,A),2.1),F=Vn(.45,.96,A),I=_+(T-_)*W+(D-_)*F,V=_+(T-_)*W+(S-_)*F;return{rx:I,rz:V,uOffset:0}},evalTopArch:A=>M(A)*.92,halfOnly:f,lengthSteps:28,radialSteps:40})}if(i==="ybranch"){const T=_*2.15,D=.44,S=m*(D+.06),A=Zr({baseCenter:d,uAxis:u,dirIn:p,wAxis:g,totalLength:S,evalCrossSection:Y=>{const ie=Math.pow(1-Vn(0,.72,Y),2.1),re=_*1.05+(T-_*1.05)*ie;return{rx:re,rz:re,uOffset:0}},evalTopArch:null,halfOnly:f,lengthSteps:16,radialSteps:36}),W=d.clone().addScaledVector(p,m*(D-.04)),F=m*(1-D+.04)-o*.15,I=Math.min(h*.56,Math.max(_*2.8,5.5)),V=Math.max(.95,_*.78),G=Math.min(V,l*.88),z=[A];for(const Y of[-1,1]){const ie=Zr({baseCenter:W,uAxis:u,dirIn:p,wAxis:g,totalLength:F,evalCrossSection:re=>{const fe=Vn(0,1,re),Ee=Vn(.75,1,re)*.25;return{rx:V*(1.05-.1*re+Ee),rz:G*(1-.05*re),uOffset:Y*I*fe}},evalTopArch:re=>M(re),halfOnly:f,lengthSteps:22,radialSteps:28});z.push(ie)}const k=cr(z);return z.forEach(Y=>Y.dispose()),k}const E=_*2.35,y=Math.min(_*2.2,h*.68),R=Math.min(_*1.12,l*.94);return Zr({baseCenter:d,uAxis:u,dirIn:p,wAxis:g,totalLength:m,evalCrossSection:T=>{const D=Math.pow(1-Vn(0,.44,T),2.35),S=Vn(.5,.96,T),A=Math.pow(S,1.15),W=_+(E-_)*D+(y-_)*A,F=_+(E-_)*D+(R-_)*A;return{rx:W,rz:F,uOffset:0}},evalTopArch:T=>M(T)*.95,halfOnly:f,lengthSteps:34,radialSteps:44})}function hx(i,e){const{profile:t="comfort",signetShape:n="oval",innerDiameterMm:r=18.14,wallThicknessMm:s=2.2,bandWidthMm:a=5.5,bottomTaperPct:o=0,edgeRoundingMm:c=.5,comfortFitMm:l=.35,draftAngleDeg:f=2.5,sprueStyle:p="cylinder",sprueDiameterMm:u=Tc(a,o),sprueLengthMm:g=14,patternMode:_="full"}=i;e.computeBoundingBox();const m=_!=="full",d=m?0:.5*(e.boundingBox.min.z+e.boundingBox.max.z),h=t==="tapered"?s*.94:s,M=r/2,E=M+h,y=wc(a,o),R=y*.5,T=Math.min(1.1,h*.56),S=nh({profile:t==="signet"?n==="flattop"?"flat":"comfort":t,innerRadius:M,wallThickness:h,bandWidth:y,edgeRounding:c,comfortFitMm:l,draftAngleDeg:f}),A=S(0).rOut,W=u*.5,F=p==="fan"?Math.min(W*.62,R*.72):p==="ybranch"?Math.min(Math.max(.95,W*.78),R*.88):p==="bell"?Math.min(W*1.12,R*.94):W,I=Cn(F/Math.max(.5,R),0,.96),V=S(I),G=Math.max(0,A-V.rOut),z=Math.max(.35,V.rOut-V.rIn),k=Math.max(T,G+Math.min(T,z*.55)),Y=Math.max(T,A-(V.rIn+Math.max(.28,z*.3))),ie=Math.min(k,Y);return ih({style:p,contactPoint:new O(0,-E,d),outDir:new O(0,-1,0),uAxis:new O(1,0,0),wAxis:new O(0,0,1),sprueDiameterMm:u,sprueLengthMm:g,embedMm:ie,ringOuterRadiusMm:E,maxBandHalfWidthMm:R,halfOnly:m})}function cr(i){let e=0,t=0;const n=i.map(f=>{var m;const p=f.getAttribute("position"),u=f.getIndex(),g=p.count,_=u?u.count:g;return e+=g,t+=_,{pos:p,idx:u,vCount:g,iCount:_,partRanges:(m=f.userData)==null?void 0:m.partRanges}}),r=new Float32Array(e*3),s=new Uint32Array(t),a=[];let o=0,c=0;for(const f of n){const p=c/3,u=f.iCount/3;if(Array.isArray(f.partRanges)&&f.partRanges.length>0)if(f.partRanges.reduce((_,m)=>_+m.triCount,0)===u)for(const _ of f.partRanges)a.push({startTri:p+_.startTri,triCount:_.triCount});else a.push({startTri:p,triCount:u});else a.push({startTri:p,triCount:u});if(r.set(f.pos.array,o*3),f.idx){const g=f.idx.array;for(let _=0;_<g.length;_++)s[c+_]=g[_]+o}else for(let g=0;g<f.vCount;g++)s[c+g]=g+o;o+=f.vCount,c+=f.iCount}const l=new jt;return l.setAttribute("position",new cn(r,3)),l.setIndex(new cn(s,1)),l.userData.partRanges=a,l.computeVertexNormals(),l}function rh(i,e,t,n,r,s,a=32){const o=r+s,c=new vc(t,n,o,a,1,!1),l=e.clone().normalize(),f=new Ti().setFromUnitVectors(new O(0,-1,0),l);c.applyQuaternion(f);const p=i.clone().addScaledVector(l,(r-s)*.5);return c.translate(p.x,p.y,p.z),c}function sh(i,e=1,t={}){const{attachSide:n="-y",sprueStyle:r="cylinder",sprueDiameterMm:s=2,sprueLengthMm:a=14,embedMm:o=1.2,includeVents:c=!1}=t;i.computeBoundingBox();const l=i.boundingBox.clone();l.min.multiplyScalar(e),l.max.multiplyScalar(e);const f=l.getCenter(new O),p=l.getSize(new O),u=Math.max(p.x,p.y,p.z,10),g={"-y":new O(0,-1,0),"+y":new O(0,1,0),"-x":new O(-1,0,0),"+x":new O(1,0,0),"-z":new O(0,0,-1)},_=(g[n]||g["-y"]).clone();let m,d,h,M,E;n==="-y"||n==="+y"?(E=p.y,p.x>=p.z?(m=new O(1,0,0),d=new O(0,0,1),h=p.x,M=p.z):(m=new O(0,0,1),d=new O(1,0,0),h=p.z,M=p.x)):n==="-x"||n==="+x"?(E=p.x,p.y>=p.z?(m=new O(0,1,0),d=new O(0,0,1),h=p.y,M=p.z):(m=new O(0,0,1),d=new O(0,1,0),h=p.z,M=p.y)):(E=p.z,p.x>=p.y?(m=new O(1,0,0),d=new O(0,1,0),h=p.x,M=p.y):(m=new O(0,1,0),d=new O(1,0,0),h=p.y,M=p.x));const y=new hi({side:Qt}),R=new Ht(i,y);R.scale.setScalar(e),R.updateMatrixWorld(!0);const T=new Qs,D=I=>{const V=I.clone().normalize(),G=f.clone().addScaledVector(V,u+10);T.set(G,V.clone().negate());const z=T.intersectObject(R,!1);return z.length>0?z[0].point.clone():new O(f.x+V.x*p.x*.5,f.y+V.y*p.y*.5,f.z+V.z*p.z*.5)},S=[],A=D(_),W=Math.max(7,.5*Math.min(h,E));if(S.push(ih({style:r,contactPoint:A,outDir:_,uAxis:m,wAxis:d,sprueDiameterMm:s,sprueLengthMm:a,embedMm:o,ringOuterRadiusMm:W,maxBandHalfWidthMm:Math.max(1.2,M*.5),halfOnly:!1})),c){const I=_.clone().negate(),V=42*Math.PI/180;for(const G of[-1,1]){const z=I.clone().applyAxisAngle(d,G*V).normalize(),k=D(z);S.push(rh(k,z,.65,.9,12,.9,20))}}if(y.dispose(),S.length===1)return S[0];const F=cr(S);return S.forEach(I=>I.dispose()),F}function Ac(i="-y"){const e={"-y":new O(0,-1,0),"+y":new O(0,1,0),"-x":new O(-1,0,0),"+x":new O(1,0,0),"-z":new O(0,0,-1)},t=e[i]||e["-y"],n=new O(0,0,-1);return new Ti().setFromUnitVectors(t,n)}function fx(i){const{patternMode:e="full",includeSprue:t=!1,includeVents:n=!1,printOrientation:r="flat",shrinkagePct:s=0}=i,a=ta(s),o=1/(a*a*a),c=a===1?i:{...i,innerDiameterMm:(i.innerDiameterMm??18.14)*a,bandWidthMm:(i.bandWidthMm??5)*a,wallThicknessMm:(i.wallThicknessMm??2.2)*a,comfortFitMm:(i.comfortFitMm??.35)*a,edgeRoundingMm:(i.edgeRoundingMm??.5)*a,signetFaceWidthMm:(i.signetFaceWidthMm??12)*a,signetTopThicknessMm:(i.signetTopThicknessMm??4.2)*a},l=e!=="full",f=dx(c,l),p=[f],u=cs(f);let g=0;if(t){const R=hx(c,f);g+=cs(R),p.push(R)}if(t&&n){f.computeBoundingBox();const R=l?0:.5*(f.boundingBox.min.z+f.boundingBox.max.z),T=new hi({side:Qt}),D=new Ht(f,T);D.updateMatrixWorld(!0);const S=new Qs;for(const A of[52,128]){const W=A*Math.PI/180,F=new O(Math.cos(W),Math.sin(W),0),I=new O(F.x*60,F.y*60,Math.max(.5,R));S.set(I,F.clone().negate());const V=S.intersectObject(D,!1),G=V.length?new O(V[0].point.x,V[0].point.y,l?.65:R):new O(F.x*(c.innerDiameterMm/2+c.wallThicknessMm),F.y*(c.innerDiameterMm/2+c.wallThicknessMm),l?.65:R),z=rh(G,F,.65,.9,11,.9,18);g+=cs(z),p.push(z)}T.dispose()}let _=p.length===1?f:cr(p);p.length>1&&p.forEach(R=>R.dispose()),!l&&r==="upright"&&_.rotateX(Math.PI/2),_.computeBoundingBox();const m=.5*(_.boundingBox.min.x+_.boundingBox.max.x),d=.5*(_.boundingBox.min.y+_.boundingBox.max.y),h=_.boundingBox.min.z;_.translate(-m,-d,-h),_.computeBoundingBox();const M=l?2:1,E=u*M*o,y=g*M*o;if(e==="split_pair"){const T=(_.boundingBox.max.x-_.boundingBox.min.x)*.5+3,D=_.clone();D.translate(-T,0,0);const S=_.clone();S.translate(T,0,0);const A=cr([D,S]);return _.dispose(),D.dispose(),S.dispose(),A.userData.pieceVolumeCm3=E,A.userData.sprueVolumeCm3=y,A}return _.userData.pieceVolumeCm3=E,_.userData.sprueVolumeCm3=y,_}function wr(i,e,t){return Math.max(e,Math.min(t,i))}function dd(i,e,t){const n=wr((t-i)/(e-i),0,1);return n*n*(3-2*n)}const hd=[{id:"coin",name:"Coin / Medallion",description:"Classic circular medallion — timeless for sand textures or stamping."},{id:"oval",name:"Oval Medallion",description:"Elegant vertical oval silhouette with smooth uniform draft."},{id:"teardrop",name:"Teardrop / Pear",description:"Organic tapered teardrop with a sand-friendly rounded tip."},{id:"dogtag",name:"Dog Tag / Bar",description:"Clean rounded rectangle / vertical bar pendant."},{id:"shield",name:"Shield / Crest",description:"Bold heraldic crest silhouette — great for statement castings."},{id:"hexagon",name:"Hexagon",description:"6-sided geometric medallion with softened corners."},{id:"octagon",name:"Octagon",description:"8-sided chamfered geometric medallion."},{id:"diamond",name:"Diamond / Kite",description:"Sharp faceted kite/diamond silhouette with eased points."},{id:"heart",name:"Heart",description:"Softly sculpted heart with castable top cleft and full draft."}],fd=[{id:"flat_bevel",name:"Flat-Back Beveled",description:"Flat back on Z = 0, drafted sides & beveled top — 1-sided mold, prints support-free."},{id:"flat_dome",name:"Flat-Back Domed",description:"Flat back on Z = 0 with smooth cabochon dome — releases effortlessly from sand."},{id:"coin_rim",name:"Raised Coin Rim",description:"Flat back with drafted outer border rim and gently recessed center field (0% undercuts)."},{id:"double_sided",name:"Double-Sided Pillow",description:"Symmetrical across mid-plane for 2-part cope & drag molds with full draft both ways."}],pd=[{id:"solid_tab",name:"Solid Tab (Drill Later)",description:"Tapered top bail tab with no fragile sand hole — drill cleanly after casting."},{id:"drilled_tab",name:"Tab w/ Drafted Hole",description:"Integrated bail eyelet with a generous drafted through-hole."},{id:"none",name:"No Bail (Plain)",description:"Clean silhouette — drill into top edge or solder a jump ring after casting."}];function md(i,e,t=0,n=.04){const r=2*Math.PI/e,s=((i-t)%r+r)%r-r*.5,a=Math.cos(r*.5)/Math.max(.1,Math.cos(s));return 1/Math.pow(Math.pow(1/a,1/(1-n*8))+n*.15,1-n*8)}function px(i,e,t,n=96){const r=e*.5,s=t*.5,a=[];if(i==="coin"){const o=Math.min(r,s);for(let c=0;c<n;c++){const l=c/n*Math.PI*2;a.push([o*Math.cos(l),o*Math.sin(l)])}return a}if(i==="oval"){for(let o=0;o<n;o++){const c=o/n*Math.PI*2;a.push([r*Math.cos(c),s*Math.sin(c)])}return a}if(i==="dogtag"){const o=Math.min(r,s)*.34,c=Math.max(.5,r-o),l=Math.max(.5,s-o),f=Math.max(6,Math.floor(n/8)),p=Math.max(4,Math.floor(n/8)),u=[{cx:c,cy:l,a0:0,a1:Math.PI*.5},{cx:-c,cy:l,a0:Math.PI*.5,a1:Math.PI},{cx:-c,cy:-l,a0:Math.PI,a1:Math.PI*1.5},{cx:c,cy:-l,a0:Math.PI*1.5,a1:Math.PI*2}];for(let g=0;g<4;g++){const _=u[g],m=u[(g+1)%4];for(let y=0;y<f;y++){const R=_.a0+y/f*(_.a1-_.a0);a.push([_.cx+o*Math.cos(R),_.cy+o*Math.sin(R)])}const d=_.cx+o*Math.cos(_.a1),h=_.cy+o*Math.sin(_.a1),M=m.cx+o*Math.cos(m.a0),E=m.cy+o*Math.sin(m.a0);for(let y=0;y<p;y++){const R=y/p;a.push([d+(M-d)*R,h+(E-h)*R])}}return a}if(i==="teardrop"){for(let c=0;c<n;c++){const l=c/n*Math.PI*2,f=Math.sin(l),p=Math.cos(l),u=.5*(1+f),g=Math.pow(1-.72*Math.pow(u,1.35),.75),_=r*p*(.28+.88*g),m=s*f;a.push([_,m])}let o=0;for(const c of a)o=Math.max(o,Math.abs(c[0]));if(o>1e-4){const c=r/o;for(const l of a)l[0]*=c}return a}if(i==="shield"){for(let c=0;c<n;c++){const l=c/n*Math.PI*2,f=Math.cos(l),p=Math.sin(l);let u,g;if(p>=.42)Math.min(1,Math.abs(f)/Math.max(.01,p*1.12))<.92?(u=r*(f/Math.max(.42,p))*.92,u=wr(u,-r,r),g=s*(.94+.06*Math.cos(u/r*Math.PI*.5))):(u=Math.sign(f)*r,g=s*.94);else{const _=wr((.42-p)/1.42,0,1),m=Math.pow(1-Math.pow(_,1.85),.72);u=Math.sign(f)*r*Math.max(0,m)*Math.min(1,Math.abs(f)*1.35+.15*(1-_)),g=s*(.94-1.94*Math.pow(_,.95))}a.push([u,g])}const o=[];for(let c=0;c<n;c++){const l=a[(c-1+n)%n],f=a[c],p=a[(c+1)%n];o.push([.22*l[0]+.56*f[0]+.22*p[0],.22*l[1]+.56*f[1]+.22*p[1]])}return Is(o,r,s)}if(i==="hexagon"){for(let o=0;o<n;o++){const c=o/n*Math.PI*2,l=md(c,6,Math.PI/6,.04);a.push([r*l*Math.cos(c),s*l*Math.sin(c)])}return Is(a,r,s)}if(i==="octagon"){for(let o=0;o<n;o++){const c=o/n*Math.PI*2,l=md(c,8,Math.PI/8,.035);a.push([r*l*Math.cos(c),s*l*Math.sin(c)])}return Is(a,r,s)}if(i==="diamond"){const o=[[0,s],[-r,s*.14],[0,-s],[r,s*.14]],c=Math.max(8,Math.floor(n/4)),l=[];for(let p=0;p<4;p++){const u=o[p],g=o[(p+1)%4];for(let _=0;_<c;_++){const m=_/c;l.push([u[0]+(g[0]-u[0])*m,u[1]+(g[1]-u[1])*m])}}let f=l;for(let p=0;p<3;p++){const u=[],g=f.length;for(let _=0;_<g;_++){const m=f[(_-1+g)%g],d=f[_],h=f[(_+1)%g];u.push([.25*m[0]+.5*d[0]+.25*h[0],.25*m[1]+.5*d[1]+.25*h[1]])}f=u}return Is(f,r,s)}if(i==="heart"){for(let o=0;o<n;o++){const c=(1-o/n)*Math.PI*2,l=16*Math.pow(Math.sin(c),3),f=13*Math.cos(c)-4.6*Math.cos(2*c)-1.6*Math.cos(3*c)-.45*Math.cos(4*c);a.push([l,f])}return Is(a,r,s)}for(let o=0;o<n;o++){const c=o/n*Math.PI*2;a.push([r*Math.cos(c),s*Math.sin(c)])}return a}function Is(i,e,t){let n=1/0,r=-1/0,s=1/0,a=-1/0;for(const g of i)g[0]<n&&(n=g[0]),g[0]>r&&(r=g[0]),g[1]<s&&(s=g[1]),g[1]>a&&(a=g[1]);const o=.5*(n+r),c=.5*(s+a),l=2*e/Math.max(1e-4,r-n),f=2*t/Math.max(1e-4,a-s),p=i.map(([g,_])=>[(g-o)*l,(_-c)*f]);let u=0;for(let g=0;g<p.length;g++){const _=p[g],m=p[(g+1)%p.length];u+=_[0]*m[1]-m[0]*_[1]}return u<0&&p.reverse(),p}function mx(i,e,t,n){const r=i.length,s=e.length,a=[],o=[];for(let u=0;u<s;u++){const{scale:g,z:_}=e[u];for(let m=0;m<r;m++)a.push(i[m][0]*g,i[m][1]*g,_)}for(let u=0;u<s-1;u++){const g=u*r,_=(u+1)*r;for(let m=0;m<r;m++){const d=(m+1)%r,h=g+m,M=g+d,E=_+d,y=_+m;o.push(h,M,E),o.push(h,E,y)}}const c=a.length/3;a.push(0,0,t);for(let u=0;u<r;u++){const g=(u+1)%r;o.push(c,g,u)}const l=a.length/3;a.push(0,0,n);const f=(s-1)*r;for(let u=0;u<r;u++){const g=(u+1)%r;o.push(l,f+u,f+g)}const p=new jt;return p.setAttribute("position",new Yt(a,3)),p.setIndex(o),p.computeVertexNormals(),p}function jl(i){const{shape:e="coin",profile:t="flat_bevel",widthMm:n=22,heightMm:r=28,thicknessMm:s=3.2,edgeBevelMm:a=.65,draftAngleDeg:o=4}=i,c=px(e,n,r,96),l=.25*(n+r),f=Math.tan(wr(o,1,14)*Math.PI/180),p=wr(a,.12,Math.min(s*.45,l*.35)),u=[];let g=0,_=s;if(t==="flat_dome"){const d=Math.min(.18,s*f/Math.max(2,l));for(let h=0;h<=16;h++){const E=h/16*Math.PI*.5,y=Math.cos(E),R=Math.max(.03,y*(1-d*Math.sin(E)*.45)),T=s*Math.sin(E);h<16&&u.push({scale:R,z:T})}g=0,_=s}else if(t==="double_sided"){const m=s*.5,d=Math.min(.22,m*f/Math.max(2,l)),h=Math.min(.22,p/Math.max(2,l)),M=Math.max(.15,m-p*.7),E=6;for(let y=E;y>=1;y--){const R=y/E,T=dd(.5,1,R),D=1-d*R-h*(1-Math.sqrt(Math.max(0,1-T*T))),S=m-(M*Math.min(1,R*1.25)+(m-M)*T);u.push({scale:Math.max(.15,D),z:Math.max(0,S)})}u.push({scale:1,z:m});for(let y=1;y<=E;y++){const R=y/E,T=dd(.5,1,R),D=1-d*R-h*(1-Math.sqrt(Math.max(0,1-T*T))),S=m+(M*Math.min(1,R*1.25)+(m-M)*T);u.push({scale:Math.max(.15,D),z:Math.min(s,S)})}g=0,_=s}else if(t==="coin_rim"){const m=Math.min(.22,s*f/Math.max(2,l)),d=Math.max(.75,1-m-.04),h=wr(1.8/Math.max(4,l),.1,.22),M=Math.max(.45,d-h),E=Math.min(s*.36,1.15),y=Math.max(1.1,s-E),R=Math.max(.06,E*.75/Math.max(3,l)),T=Math.max(.25,M-R);u.push({scale:1,z:0}),u.push({scale:1-m*.55,z:s*.55}),u.push({scale:1-m*.9,z:s-p*.45}),u.push({scale:d,z:s}),u.push({scale:M,z:s}),u.push({scale:.5*(M+T),z:.5*(s+y)}),u.push({scale:T,z:y}),g=0,_=y}else{const m=Math.max(.3,s-p),d=Math.min(.24,m*f/Math.max(2,l)),h=Math.min(.24,p/Math.max(2,l));u.push({scale:1,z:0}),u.push({scale:1-d*.5,z:m*.5}),u.push({scale:1-d,z:m});const M=5;for(let E=1;E<=M;E++){const R=E/M*Math.PI*.5,T=1-d-h*(1-Math.cos(R)),D=m+p*Math.sin(R);u.push({scale:Math.max(.15,T),z:D})}g=0,_=s}return mx(c,u,g,_)}function gx(i,e){i.computeBoundingBox();const t=i.boundingBox.max.y,n=new hi({side:Qt}),r=new Ht(i,n);r.updateMatrixWorld(!0);const a=new Qs(new O(0,t+10,e),new O(0,-1,0)).intersectObject(r,!1);return n.dispose(),a.length>0?a[0].point.y:t}function _x(i,e){const{bailStyle:t="solid_tab",bailHoleDiamMm:n=3.6,bailRotate90:r=!1,thicknessMm:s=3.2,draftAngleDeg:a=4,profile:o="flat_bevel"}=i;if(t==="none")return null;e.computeBoundingBox();const c=e.boundingBox.max.y,l=Math.min(s,Math.max(2,s*.85)),f=o==="double_sided",p=f||r,u=p?.5*(s-l):0,g=s*.5,_=f?s*.5:Math.min(.35,l*.25),m=gx(e,_),d=Math.max(0,c-m),h=G=>(r&&(G.translate(0,0,-g),G.rotateY(Math.PI/2),G.translate(0,0,g),G.computeVertexNormals()),G);if(t==="solid_tab"){const G=Math.max(5.5,n+3.2),z=Math.max(6.2,n+3.8),Y=m-2.2,ie=Math.max(m+z*.72,c+z*.52),re=ie-Y,fe=jl({shape:"oval",profile:p?"double_sided":"flat_bevel",widthMm:G,heightMm:re,thicknessMm:l,edgeBevelMm:Math.min(.45,l*.2),draftAngleDeg:Math.max(3.5,a)});return fe.translate(0,.5*(Y+ie),u),h(fe)}const M=Math.max(1.3,n*.5),E=Math.max(1.6,n*.48),y=M+E,R=Math.tan(wr(Math.max(4,a),2,14)*Math.PI/180),T=48,D=[];if(p){const G=l*.5,z=Math.min(G*R,E*.3),k=Math.min(.35,E*.22);D.push([y-z-k*.5,-G]),D.push([y,0]),D.push([y-z-k*.5,G]),D.push([M+z+k*.4,G]),D.push([M,0]),D.push([M+z+k*.4,-G])}else{const G=Math.min(l*R,E*.34),z=Math.min(.35,E*.22);D.push([y,0]),D.push([y-G,l-z]),D.push([y-G-z*.6,l]),D.push([M+G+z*.5,l]),D.push([M+G,l-z]),D.push([M,0])}const S=D.length,A=new Float32Array(T*S*3),W=[];for(let G=0;G<T;G++){const z=G/T*Math.PI*2,k=Math.cos(z),Y=Math.sin(z);for(let ie=0;ie<S;ie++){const re=(G*S+ie)*3,[fe,Ee]=D[ie];A[re]=fe*k,A[re+1]=fe*Y,A[re+2]=Ee+(p?l*.5:0)}}for(let G=0;G<T;G++){const z=(G+1)%T;for(let k=0;k<S;k++){const Y=(k+1)%S,ie=G*S+k,re=z*S+k,fe=z*S+Y,Ee=G*S+Y;W.push(ie,re,fe),W.push(ie,fe,Ee)}}const F=new jt;F.setAttribute("position",new cn(A,3)),F.setIndex(W);const I=d>.6?Math.max(m+M+E*.45,c+M*.25):m+M+E*.25;if(F.translate(0,I,u),F.computeVertexNormals(),I-y>m-1){const G=m-2.2,z=I-M-E*.2,k=Math.max(2.5,z-G),Y=Math.max(3.6,E*2.15),ie=jl({shape:"dogtag",profile:p?"double_sided":"flat_bevel",widthMm:Y,heightMm:k,thicknessMm:l,edgeBevelMm:Math.min(.4,l*.18),draftAngleDeg:Math.max(3.5,a)});ie.translate(0,.5*(G+z),u);const re=cr([F,ie]);return F.dispose(),ie.dispose(),h(re)}return h(F)}function vx(i){const{shrinkagePct:e=0,includeSprue:t=!1,includeVents:n=!1,sprueStyle:r="cylinder",sprueDiameterMm:s=2,sprueLengthMm:a=14,printOrientation:o="flat"}=i,c=ta(e),l=1/(c*c*c),f={...i,widthMm:i.widthMm*c,heightMm:i.heightMm*c,thicknessMm:i.thicknessMm*c,edgeBevelMm:(i.edgeBevelMm??.65)*c,bailHoleDiamMm:(i.bailHoleDiamMm??3.6)*c},p=jl(f),u=_x(f,p),g=[p];u&&g.push(u);let _=g.length===1?p:cr(g);g.length>1&&g.forEach(y=>y.dispose());const m=cs(_);let d=0;if(t){const y=sh(_,1,{attachSide:"-y",sprueStyle:r,sprueDiameterMm:s,sprueLengthMm:a,embedMm:1.2,includeVents:n});d=cs(y);const R=cr([_,y]);_.dispose(),y.dispose(),_=R}t&&o==="upright"&&_.applyQuaternion(Ac("-y")),_.computeBoundingBox();const h=.5*(_.boundingBox.min.x+_.boundingBox.max.x),M=.5*(_.boundingBox.min.y+_.boundingBox.max.y),E=_.boundingBox.min.z;return _.translate(-h,-M,-E),_.computeBoundingBox(),_.computeBoundingSphere(),_.userData.pieceVolumeCm3=m*l,_.userData.sprueVolumeCm3=d*l,_}function ts(i,e,t){return Math.max(e,Math.min(t,i))}function Ko(i,e,t){const n=ts((t-i)/(e-i),0,1);return n*n*(3-2*n)}function gd(i="z"){return i==="y"?{boreName:"y",boreIdx:1,uIdx:0,vIdx:2,boreVec:new O(0,1,0),uVec:new O(1,0,0),vVec:new O(0,0,1)}:i==="x"?{boreName:"x",boreIdx:0,uIdx:1,vIdx:2,boreVec:new O(1,0,0),uVec:new O(0,1,0),vVec:new O(0,0,1)}:{boreName:"z",boreIdx:2,uIdx:0,vIdx:1,boreVec:new O(0,0,1),uVec:new O(1,0,0),vVec:new O(0,1,0)}}function xx(i,e,t,n,r,s){const a=Math.max(1,Math.ceil(Math.hypot(r-t,s-n)*2));for(let o=0;o<=a;o++){const c=o/a,l=Math.round(t+(r-t)*c),f=Math.round(n+(s-n)*c);for(let p=-1;p<=1;p++){const u=f+p;if(!(u<0||u>=e))for(let g=-1;g<=1;g++){const _=l+g;_>=0&&_<e&&(i[u*e+_]=1)}}}}function so(i,e="auto"){i.computeBoundingBox();const t=i.boundingBox,n=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z];let r;e==="x"||e==="y"||e==="z"?r=[e]:r=["x","y","z"].sort((h,M)=>{const E={x:0,y:1,z:2};return n[E[h]]-n[E[M]]});const s=i.getAttribute("position"),a=i.getIndex(),o=Math.floor(a?a.count/3:s.count/3),c=(d,h)=>h===0?s.getX(d):h===1?s.getY(d):s.getZ(d);function l(d){const h=gd(d),M=[t.min.x,t.min.y,t.min.z][h.boreIdx],E=[t.max.x,t.max.y,t.max.z][h.boreIdx],y=[t.min.x,t.min.y,t.min.z][h.uIdx],R=[t.max.x,t.max.y,t.max.z][h.uIdx],T=[t.min.x,t.min.y,t.min.z][h.vIdx],D=[t.max.x,t.max.y,t.max.z][h.vIdx],S=E-M,A=R-y,W=D-T,F=.5*(M+E);if(S<.5||A<5||W<5)return null;const I=96,V=2,G=I-V*2-1,z=Math.max(A,W),k=z/G,Y=y-.5*(z-A)-V*k,ie=T-.5*(z-W)-V*k,re=Ne=>(Ne-Y)/k,fe=Ne=>(Ne-ie)/k,Ee=new Uint8Array(I*I),Ae=[F-S*.12,F-S*.06,F,F+S*.06,F+S*.12],ze=Ae[0],pt=Ae[Ae.length-1],ht=[0,0,0],ae=[0,0,0],me=[0,0,0];for(let Ne=0;Ne<o;Ne++){const lt=a?a.getX(Ne*3):Ne*3,Rt=a?a.getX(Ne*3+1):Ne*3+1,nn=a?a.getX(Ne*3+2):Ne*3+2;me[0]=c(lt,h.boreIdx),me[1]=c(Rt,h.boreIdx),me[2]=c(nn,h.boreIdx);const un=Math.min(me[0],me[1],me[2]),_n=Math.max(me[0],me[1],me[2]);if(!(_n<ze||un>pt)){ht[0]=c(lt,h.uIdx),ht[1]=c(Rt,h.uIdx),ht[2]=c(nn,h.uIdx),ae[0]=c(lt,h.vIdx),ae[1]=c(Rt,h.vIdx),ae[2]=c(nn,h.vIdx);for(const en of Ae){if(un>en||_n<en)continue;const tn=[],On=[];for(let Hn=0;Hn<3;Hn++){const Pn=Hn,En=(Hn+1)%3,Ci=me[Pn]-en,pi=me[En]-en;if(Ci<=0&&pi>=0||Ci>=0&&pi<=0){const mi=pi-Ci;if(Math.abs(mi)>1e-8){const Ri=-Ci/mi;Ri>=0&&Ri<=1&&(tn.push(ht[Pn]+(ht[En]-ht[Pn])*Ri),On.push(ae[Pn]+(ae[En]-ae[Pn])*Ri))}}}tn.length>=2&&xx(Ee,I,re(tn[0]),fe(On[0]),re(tn[1]),fe(On[1]))}}}const Me=new Uint8Array(I*I),Je=new Int32Array(I*I);let He=0,tt=0;const Tt=(Ne,lt)=>{const Rt=lt*I+Ne;!Me[Rt]&&!Ee[Rt]&&(Me[Rt]=1,Je[tt++]=Rt)};for(let Ne=0;Ne<I;Ne++)Tt(Ne,0),Tt(Ne,I-1),Tt(0,Ne),Tt(I-1,Ne);for(;He<tt;){const Ne=Je[He++],lt=Ne%I,Rt=(Ne-lt)/I;lt>0&&Tt(lt-1,Rt),lt<I-1&&Tt(lt+1,Rt),Rt>0&&Tt(lt,Rt-1),Rt<I-1&&Tt(lt,Rt+1)}const Ye=new Int32Array(I*I);let ut=[],xt=0;for(let Ne=1;Ne<I-1;Ne++)for(let lt=1;lt<I-1;lt++){const Rt=Ne*I+lt;if(Me[Rt]||Ee[Rt]||Ye[Rt])continue;xt++;const nn=[];let un=0,_n=0;for(Ye[Rt]=xt,Je[_n++]=Rt;un<_n;){const en=Je[un++];nn.push(en);const tn=en%I,On=(en-tn)/I;for(const[Hn,Pn]of[[tn-1,On],[tn+1,On],[tn,On-1],[tn,On+1]]){if(Hn<=0||Hn>=I-1||Pn<=0||Pn>=I-1)continue;const En=Pn*I+Hn;!Me[En]&&!Ee[En]&&!Ye[En]&&(Ye[En]=xt,Je[_n++]=En)}}nn.length>ut.length&&(ut=nn)}if(ut.length<25)return null;const it=[];for(let Ne=0;Ne<I;Ne++)for(let lt=0;lt<I;lt++)Ee[Ne*I+lt]&&it.push([lt,Ne]);let It=-1,$=0,Nt=0;for(const Ne of ut){const lt=Ne%I,Rt=(Ne-lt)/I;let nn=1/0;for(let un=0;un<it.length;un++){const _n=lt-it[un][0],en=Rt-it[un][1],tn=_n*_n+en*en;tn<nn&&(nn=tn)}nn>It&&(It=nn,$=lt,Nt=Rt)}const Mt=Math.sqrt(It)*k;if(Mt<3.5)return null;let mt=Y+$*k,De=ie+Nt*k;const N=new O,w=[0,0,0];w[h.uIdx]=mt,w[h.vIdx]=De,w[h.boreIdx]=M-5,N.set(w[0],w[1],w[2]);const Z=new hi({side:Qt}),ue=new Ht(i,Z);ue.updateMatrixWorld(!0);const ce=new Qs(N,h.boreVec.clone()).intersectObject(ue,!1);if(Z.dispose(),ce.length>0)return null;const ye=36,Se=new Float64Array(ye).fill(1/0),we=new Float64Array(ye),nt=new Float64Array(ye),pe=Math.max(.4,S*.28);for(let Ne=0;Ne<s.count;Ne++){const lt=c(Ne,h.boreIdx);if(Math.abs(lt-F)>pe)continue;const Rt=c(Ne,h.uIdx),nn=c(Ne,h.vIdx),un=Math.hypot(Rt-mt,nn-De);if(un<Mt*.55||un>Mt*1.45)continue;const _n=Math.atan2(nn-De,Rt-mt),en=Math.floor((_n+Math.PI)/(2*Math.PI)*ye)%ye;un<Se[en]&&(Se[en]=un,we[en]=Rt,nt[en]=nn)}const Te=[];let We=0,$e=0,Ie=0;for(let Ne=0;Ne<ye;Ne++)if(Number.isFinite(Se[Ne])){Te.push(Se[Ne]);const lt=(Ne+ye/2)%ye;Number.isFinite(Se[lt])&&(We+=.5*(we[Ne]+we[lt]),$e+=.5*(nt[Ne]+nt[lt]),Ie++)}Ie>=8&&(mt=We/Ie,De=$e/Ie);const st=[];for(let Ne=0;Ne<ye;Ne++)Number.isFinite(Se[Ne])&&st.push(Math.hypot(we[Ne]-mt,nt[Ne]-De));st.sort((Ne,lt)=>Ne-lt);const j=st.length>=8?st[Math.floor(st.length*.5)]:Mt,Re=ut.length*k*k,Ce=Math.PI*j*j,Be=Math.min(Re,Ce)/Math.max(Re,Ce,1e-4),_e=new O,oe=[0,0,0];oe[h.uIdx]=mt,oe[h.vIdx]=De,oe[h.boreIdx]=F,_e.set(oe[0],oe[1],oe[2]);const ke=j*2,rt=ke>=10&&ke<=28?1.25:.7,Ft=S<=Math.min(A,W)*1.05?1.2:.75,At=Be*rt*Ft*Math.min(1,Te.length/24);return{detected:!0,boreAxis:d,basis:h,center:_e,centerU:mt,centerV:De,midW:F,spanW:S,innerRadiusMm:j,innerDiameterMm:ke,circularity:Be,score:At}}let f=null;for(const d of r){const h=l(d);h&&(!f||h.score>f.score)&&(f=h)}if(f)return f;const p=r[0],u=gd(p),g=t.getCenter(new O),_=n[u.boreIdx],m=Math.max(5,Math.min(n[u.uIdx],n[u.vIdx])*.36);return{detected:!1,boreAxis:p,basis:u,center:g,centerU:[g.x,g.y,g.z][u.uIdx],centerV:[g.x,g.y,g.z][u.vIdx],midW:[g.x,g.y,g.z][u.boreIdx],spanW:_,innerRadiusMm:m,innerDiameterMm:m*2,circularity:0,score:0}}function Mx(i,e,t={}){const{targetInnerDiamMm:n=e.innerDiameterMm,widthScalePct:r=100,wallDeltaMm:s=0,bottomTaperPct:a=0,comfortFitMm:o=0,draftDeg:c=0,flipTopBottom:l=!1}=t,f=i.clone(),p=f.getAttribute("position"),{basis:u,centerU:g,centerV:_,midW:m,spanW:d,innerRadiusMm:h}=e,M=Math.max(4,n*.5),E=M-h,y=ts(r/100,.4,2.5),R=ts(a/100,0,.55),T=Math.tan(ts(c,0,12)*Math.PI/180),D=Math.max(.5,d*.5),S=l?-1:1;if(Math.abs(E)<1e-4&&Math.abs(y-1)<1e-4&&Math.abs(s)<1e-4&&R<1e-4&&o<1e-4&&T<1e-5)return f.userData.boreCenter=e.center.clone(),f.userData.boreRadius=e.innerRadiusMm,f;const W=[0,0,0];for(let z=0;z<p.count;z++){W[0]=p.getX(z),W[1]=p.getY(z),W[2]=p.getZ(z);const k=W[u.uIdx]-g,Y=W[u.vIdx]-_,ie=W[u.boreIdx]-m,re=Math.hypot(k,Y),fe=re>1e-6?1/re:0,Ee=k*fe,Ae=Y*fe;let ze=re+E;if(Math.abs(s)>1e-4){const ae=Ko(h+.15,h+1.35,re);ze+=s*ae}let pt=ie*y;if(R>1e-4){const ae=.5*(1+Ae*S),me=1-R+R*Math.pow(ae,1.25);pt*=me}const ht=ts(Math.abs(ie)/D,0,1);if(o>1e-4){const ae=Ko(h+1.15,h+.12,re);ze+=o*Math.pow(ht,2)*ae}if(T>1e-5){const ae=Math.abs(pt),me=Math.min(ae*T,.85),Me=Ko(h+.35,h+1.4,re),Je=1-Me;ze+=me*(.55*Je-.9*Me)}ze=Math.max(.5,ze),W[u.uIdx]=g+ze*Ee,W[u.vIdx]=_+ze*Ae,W[u.boreIdx]=m+pt,p.setXYZ(z,W[0],W[1],W[2])}p.needsUpdate=!0,f.computeBoundingBox();const F=f.boundingBox,I=.5*(F.min.x+F.max.x),V=.5*(F.min.y+F.max.y),G=F.min.z;return f.translate(-I,-V,-G),f.computeBoundingBox(),f.computeBoundingSphere(),f.computeVertexNormals(),f.userData.boreCenter=new O(e.center.x-I,e.center.y-V,e.center.z-G),f.userData.boreRadius=M,f}function ao(i,e){i.computeBoundingBox();const t=i.boundingBox,n=i.getAttribute("position"),r=p=>{const u=Math.abs(p.x),g=Math.abs(p.y),_=Math.abs(p.z);return _>=u&&_>=g?p.z>=0?"+Z":"-Z":g>=u&&g>=_?p.y>=0?"+Y":"-Y":p.x>=0?"+X":"-X"};if(e&&e.detected){const{basis:p,centerU:u,centerV:g}=e,_=36,m=new Float64Array(_).fill(0),d=[0,0,0];for(let y=0;y<n.count;y++){d[0]=n.getX(y),d[1]=n.getY(y),d[2]=n.getZ(y);const R=d[p.uIdx]-u,T=d[p.vIdx]-g,D=Math.hypot(R,T),S=Math.atan2(T,R),A=Math.floor((S+Math.PI)/(2*Math.PI)*_)%_;D>m[A]&&(m[A]=D)}const h=[];let M=0,E=0;for(let y=0;y<_;y++)m[y]>0&&(h.push(m[y]),m[y]>E&&(E=m[y],M=y));if(h.length>=12){h.sort((T,D)=>T-D);const y=h[Math.floor(h.length*.4)],R=E-y;if(R>=6.8){const T=(M+.5)/_*2*Math.PI-Math.PI,D=Math.cos(T),S=Math.sin(T),A=y+Math.max(2,R*.25),W=y+R*.72;let F=1/0,I=-1/0,V=0;for(let z=0;z<n.count;z++){d[0]=n.getX(z),d[1]=n.getY(z),d[2]=n.getZ(z);const k=d[p.uIdx]-u,Y=d[p.vIdx]-g,ie=k*D+Y*S;if(ie>=A&&ie<=W){const re=-k*S+Y*D;re<F&&(F=re),re>I&&(I=re),V++}}const G=V>=6?I-F:1/0;if(V>=6&&G<y*1.55){const z=new O().addScaledVector(p.uVec,D).addScaledVector(p.vVec,S).normalize();return{detected:!0,lengthMm:R,side:r(z),reason:`Stalk extending ~${R.toFixed(1)} mm on ${r(z)}`}}}}return{detected:!1,lengthMm:0,side:null,reason:null}}const s=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z],a=[0,1,2].sort((p,u)=>s[u]-s[p]),o=a[0],c=a[1],l=s[o],f=s[c];if(l>=26&&f>=10){const u=[t.min.x,t.min.y,t.min.z][o],g=new Float64Array(24).fill(1/0),_=new Float64Array(24).fill(-1/0),m=[0,0,0];for(let R=0;R<n.count;R++){m[0]=n.getX(R),m[1]=n.getY(R),m[2]=n.getZ(R);const T=ts(Math.floor((m[o]-u)/l*24),0,23),D=m[c];D<g[T]&&(g[T]=D),D>_[T]&&(_[T]=D)}const d=Array.from({length:24},(R,T)=>Number.isFinite(g[T])?_[T]-g[T]:0),h=l/24,M=R=>{const T=Math.floor(12),D=[];for(let k=0;k<T;k++){const Y=R?k:23-k;D.push(d[Y])}const S=D[0],A=D[1];let W=-1,F=1/0;for(let k=2;k<Math.min(D.length,10);k++){const Y=D[k];Y>.5&&Y<F&&(F=Y,W=k)}let I=0,V=0;for(let k=0;k<D.length;k++){const Y=D[k];if(Y<f*.45&&Y>.5)V++,I=k+1;else if(k<=4&&Y<f*.72)I=k+1;else break}const G=I*h;if(W>=2&&F<f*.44&&S>=A*.92&&S>F*1.18&&G>=8.5&&V>=2||G>=11.5&&V>=5){const k=new O;return k.setComponent(o,R?-1:1),{detected:!0,lengthMm:G,side:r(k),reason:`Stalk extending ~${G.toFixed(1)} mm on ${r(k)}`}}return null},E=M(!0);if(E)return E;const y=M(!1);if(y)return y}return{detected:!1,lengthMm:0,side:null,reason:null}}class Sx extends Mc{constructor(e){super(e)}load(e,t,n,r){const s=this,a=new Gp(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(s.parse(o))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},n,r)}parse(e){function t(l){const f=new DataView(l),p=32/8*3+32/8*3*3+16/8,u=f.getUint32(80,!0);if(80+32/8+u*p===f.byteLength)return!0;const _=[115,111,108,105,100];for(let m=0;m<5;m++)if(n(_,f,m))return!1;return!0}function n(l,f,p){for(let u=0,g=l.length;u<g;u++)if(l[u]!==f.getUint8(p+u))return!1;return!0}function r(l){const f=new DataView(l),p=f.getUint32(80,!0);let u,g,_,m=!1,d,h,M,E,y;for(let F=0;F<70;F++)f.getUint32(F,!1)==1129270351&&f.getUint8(F+4)==82&&f.getUint8(F+5)==61&&(m=!0,d=new Float32Array(p*3*3),h=f.getUint8(F+6)/255,M=f.getUint8(F+7)/255,E=f.getUint8(F+8)/255,y=f.getUint8(F+9)/255);const R=84,T=50,D=new jt,S=new Float32Array(p*3*3),A=new Float32Array(p*3*3),W=new bt;for(let F=0;F<p;F++){const I=R+F*T,V=f.getFloat32(I,!0),G=f.getFloat32(I+4,!0),z=f.getFloat32(I+8,!0);if(m){const k=f.getUint16(I+48,!0);(k&32768)===0?(u=(k&31)/31,g=(k>>5&31)/31,_=(k>>10&31)/31):(u=h,g=M,_=E)}for(let k=1;k<=3;k++){const Y=I+k*12,ie=F*3*3+(k-1)*3;S[ie]=f.getFloat32(Y,!0),S[ie+1]=f.getFloat32(Y+4,!0),S[ie+2]=f.getFloat32(Y+8,!0),A[ie]=V,A[ie+1]=G,A[ie+2]=z,m&&(W.setRGB(u,g,_,jn),d[ie]=W.r,d[ie+1]=W.g,d[ie+2]=W.b)}}return D.setAttribute("position",new cn(S,3)),D.setAttribute("normal",new cn(A,3)),m&&(D.setAttribute("color",new cn(d,3)),D.hasColors=!0,D.alpha=y),D}function s(l){const f=new jt,p=/solid([\s\S]*?)endsolid/g,u=/facet([\s\S]*?)endfacet/g,g=/solid\s(.+)/;let _=0;const m=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,d=new RegExp("vertex"+m+m+m,"g"),h=new RegExp("normal"+m+m+m,"g"),M=[],E=[],y=[],R=new O;let T,D=0,S=0,A=0;for(;(T=p.exec(l))!==null;){S=A;const W=T[0],F=(T=g.exec(W))!==null?T[1]:"";for(y.push(F);(T=u.exec(W))!==null;){let G=0,z=0;const k=T[0];for(;(T=h.exec(k))!==null;)R.x=parseFloat(T[1]),R.y=parseFloat(T[2]),R.z=parseFloat(T[3]),z++;for(;(T=d.exec(k))!==null;)M.push(parseFloat(T[1]),parseFloat(T[2]),parseFloat(T[3])),E.push(R.x,R.y,R.z),G++,A++;z!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+_),G!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+_),_++}const I=S,V=A-S;f.userData.groupNames=y,f.addGroup(I,V,D),D++}return f.setAttribute("position",new Yt(M,3)),f.setAttribute("normal",new Yt(E,3)),f}function a(l){return typeof l!="string"?new TextDecoder().decode(l):l}function o(l){if(typeof l=="string"){const f=new Uint8Array(l.length);for(let p=0;p<l.length;p++)f[p]=l.charCodeAt(p)&255;return f.buffer||f}else return l}const c=o(e);return t(c)?r(c):s(a(e))}}const yx=new Sx;function bx(i){const e=yx.parse(i);e.computeBoundingBox();const t=e.boundingBox,n=.5*(t.min.x+t.max.x),r=.5*(t.min.y+t.max.y),s=t.min.z;return e.translate(-n,-r,-s),e.computeBoundingBox(),e.computeBoundingSphere(),e.getAttribute("normal")||e.computeVertexNormals(),e}function Ex(i,e=1){const t=i.getAttribute("position"),n=i.getIndex(),r=n?n.count/3:t.count/3,s=new O,a=new O,o=new O,c=new O,l=new O;let f=0,p=0;for(let M=0;M<r;M++){const E=n?n.getX(M*3):M*3,y=n?n.getX(M*3+1):M*3+1,R=n?n.getX(M*3+2):M*3+2;s.fromBufferAttribute(t,E).multiplyScalar(e),a.fromBufferAttribute(t,y).multiplyScalar(e),o.fromBufferAttribute(t,R).multiplyScalar(e),c.crossVectors(a,o),f+=s.dot(c)/6,l.subVectors(a,s),c.subVectors(o,s),p+=.5*l.cross(c).length()}i.computeBoundingBox();const u=i.boundingBox,g=(u.max.x-u.min.x)*e,_=(u.max.y-u.min.y)*e,m=(u.max.z-u.min.z)*e,d=Math.abs(f),h=d/1e3;return{triangleCount:Math.round(r),signedVolumeMm3:f,volumeMm3:d,volumeCm3:h,surfaceAreaMm2:p,sizeX:g,sizeY:_,sizeZ:m,invertedNormals:f<0}}function Zl(i,e={}){const{pullAxis:t="z",partingCoord:n=null,singleSided:r=!1,toleranceDeg:s=1.2}=e;i.computeBoundingBox();const a=i.boundingBox,o=t==="x"?0:t==="y"?1:2,c=[a.min.x,a.min.y,a.min.z][o],l=[a.max.x,a.max.y,a.max.z][o],f=n!==null?n:r?c:.5*(c+l),p=i.getAttribute("position"),u=i.getIndex(),g=Math.floor(u?u.count/3:p.count/3),_=new O,m=new O,d=new O,h=new O,M=new O,E=new O,y=-Math.sin(s*Math.PI/180),R=Math.sin(s*Math.PI/180);let T=0,D=0,S=0;for(let A=0;A<g;A++){const W=u?u.getX(A*3):A*3,F=u?u.getX(A*3+1):A*3+1,I=u?u.getX(A*3+2):A*3+2;_.fromBufferAttribute(p,W),m.fromBufferAttribute(p,F),d.fromBufferAttribute(p,I),h.subVectors(m,_),M.subVectors(d,_),E.crossVectors(h,M);const V=.5*E.length();if(V<1e-8)continue;E.normalize();const G=o===0?(_.x+m.x+d.x)/3:o===1?(_.y+m.y+d.y)/3:(_.z+m.z+d.z)/3;if(Math.abs(G-f)<.08)continue;const z=r||G>=f?1:-1,Y=(o===0?E.x:o===1?E.y:E.z)*z;T+=V,Y<y?D+=V:Y<R&&(S+=V)}return{undercutPct:T>0?D/T*100:0,verticalPct:T>0?S/T*100:0,cleanRelease:T>0?D/T<.005:!0}}function wx(i,e={}){const{scale:t=1,headerText:n="Ring Foundry Studio - Sand Casting Pattern (mm)"}=e,r=i.getAttribute("position"),s=i.getIndex(),a=Math.floor(s?s.count/3:r.count/3);i.computeBoundingBox();const o=-i.boundingBox.min.z*t,c=84+a*50,l=new ArrayBuffer(c),f=new DataView(l),u=new TextEncoder().encode(n.slice(0,79));for(let y=0;y<80;y++)f.setUint8(y,y<u.length?u[y]:32);f.setUint32(80,a,!0);const g=new O,_=new O,m=new O,d=new O,h=new O,M=new O;let E=84;for(let y=0;y<a;y++){const R=s?s.getX(y*3):y*3,T=s?s.getX(y*3+1):y*3+1,D=s?s.getX(y*3+2):y*3+2;g.fromBufferAttribute(r,R).multiplyScalar(t),_.fromBufferAttribute(r,T).multiplyScalar(t),m.fromBufferAttribute(r,D).multiplyScalar(t),g.z+=o,_.z+=o,m.z+=o,d.subVectors(_,g),h.subVectors(m,g),M.crossVectors(d,h),M.lengthSq()>1e-18?M.normalize():M.set(0,0,1),f.setFloat32(E,M.x,!0),E+=4,f.setFloat32(E,M.y,!0),E+=4,f.setFloat32(E,M.z,!0),E+=4,f.setFloat32(E,g.x,!0),E+=4,f.setFloat32(E,g.y,!0),E+=4,f.setFloat32(E,g.z,!0),E+=4,f.setFloat32(E,_.x,!0),E+=4,f.setFloat32(E,_.y,!0),E+=4,f.setFloat32(E,_.z,!0),E+=4,f.setFloat32(E,m.x,!0),E+=4,f.setFloat32(E,m.y,!0),E+=4,f.setFloat32(E,m.z,!0),E+=4,f.setUint16(E,0,!0),E+=2}return l}function Da(i,e){const t=new Blob([i],{type:"application/octet-stream"}),n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1500)}function Tx({pullAxis:i=new O(0,0,1),partingPlaneCoord:e=0,minDraftDeg:t=1.5,clippingPlanes:n=[]}={}){return new fi({clipping:!0,clippingPlanes:n,side:Qt,uniforms:{uPullAxis:{value:i.clone().normalize()},uPartingCoord:{value:e},uMinSin:{value:Math.sin(t*Math.PI/180)},uLightDir1:{value:new O(.55,.75,.35).normalize()},uLightDir2:{value:new O(-.6,-.3,.7).normalize()}},vertexShader:`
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
    `})}const Ax=""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href,Cx="modulepreload",Rx=function(i,e){return new URL(i,e).href},_d={},Px=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let a=function(f){return Promise.all(f.map(p=>Promise.resolve(p).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=a(t.map(f=>{if(f=Rx(f,n),f in _d)return;_d[f]=!0;const p=f.endsWith(".css"),u=p?'[rel="stylesheet"]':"";if(!!n)for(let m=o.length-1;m>=0;m--){const d=o[m];if(d.href===f&&(!p||d.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${u}`))return;const _=document.createElement("link");if(_.rel=p?"stylesheet":Cx,p||(_.as="script"),_.crossOrigin="",_.href=f,l&&_.setAttribute("nonce",l),document.head.appendChild(_),p)return new Promise((m,d)=>{_.addEventListener("load",m),_.addEventListener("error",()=>d(new Error(`Unable to preload CSS for ${f}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};async function Dx(i={}){var qc,Yc,jc;var e,t=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=((Yc=(qc=globalThis.process)==null?void 0:qc.versions)==null?void 0:Yc.node)&&((jc=globalThis.process)==null?void 0:jc.type)!="renderer";if(s){const{createRequire:v}=await Px(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url);var a=v(import.meta.url)}var o=!1;t.setup=function(){if(o)return;o=!0,t.initTBB();function v(B,X,le=(ve=>ve)){if(X)for(let ve of X)B.push_back(le(ve));return B}function x(B=0){return typeof B!="object"&&(B={segments:B}),{...t._DefaultCircularQuality(),...B}}t.segmentsFor=function(B,X){return t._SegmentsFor(x(X),B)},t.forDivisions=function(B,X){return t._ForDivisions(B,X)};function L(B,X=(le=>le)){const le=[],ve=B.size();for(let Pe=0;Pe<ve;Pe++)le.push(X(B.get(Pe)));return le}function U(B,X,le){const ve={failed:!1,failure:void 0},Pe=Wc(B(ve),X);let Xe;try{Xe=le(Pe)}finally{Xc(Pe)}if(ve.failed)throw Xe.delete(),ve.failure;return Xe}function H(B){return B._IsEmpty()?B.status():"NoError"}function J(B){const X=H(B);if(X!=="NoError")throw new t.ManifoldError(X)}function ee(B){for(const X of B){const le=H(X);if(le!=="NoError"){for(const ve of B)ve.delete();throw new t.ManifoldError(le)}}return B}function Q(B){return ee([B])[0]}function de(B){return typeof(B==null?void 0:B[0])=="number"||typeof(B==null?void 0:B.x)=="number"}function ge(B){let X=Array.isArray(B)?B:[...B];if(X.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};de(X[0])&&(X=[X]);const le=X.length;let ve=0,Pe=X!==B;for(let rn=0;rn<le;rn++){let $n=X[rn];Array.isArray($n)||(Pe||(X=X.slice(),Pe=!0),$n=[...$n],X[rn]=$n),ve+=$n.length}const Xe=new Float64Array(ve*2),Ut=new Uint32Array(le+1);let _t=0,$t=0;for(let rn=0;rn<le;rn++){const $n=X[rn],Kt=$n.length;for(let ys=0;ys<Kt;ys++){const bs=$n[ys];Array.isArray(bs)?(Xe[_t++]=bs[0],Xe[_t++]=bs[1]):(Xe[_t++]=bs.x,Xe[_t++]=bs.y)}$t+=Kt,Ut[rn+1]=$t}return{points:Xe,offsets:Ut}}function xe(B){return B[0]instanceof Array?{x:B[0][0],y:B[0][1]}:typeof B[0]=="number"?{x:B[0],y:B[1]??0}:B[0]}function be(B){return B[0]instanceof Array?{x:B[0][0],y:B[0][1],z:B[0][2]}:typeof B[0]=="number"?{x:B[0],y:B[1]??0,z:B[2]??0}:B[0]}function Oe(B){if(B==="Square")return 0;if(B==="Round")return 1;if(B==="Miter")return 2;if(B==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ge(B,X){if(B.length!==X)throw new TypeError(`Expected matrix with ${X} elements`)}const qe=t.CrossSection;function et(B,X){if(B instanceof qe)return X(B);const le=new t.CrossSection(B);try{return X(le)}finally{le.delete()}}t.CrossSection.prototype.translate=function(...B){return this._Translate(xe(B))},t.CrossSection.prototype.scale=function(B){return typeof B=="number"?this._Scale({x:B,y:B}):this._Scale(xe([B]))},t.CrossSection.prototype.transform=function(B){return Ge(B,9),this._Transform(B)},t.CrossSection.prototype.mirror=function(B){return this._Mirror(xe([B]))},t.CrossSection.prototype.warp=function(B){return U(X=>function(le){if(!X.failed)try{const ve=Ye(le,"double"),Pe=Ye(le+8,"double"),Xe=[ve,Pe];B(Xe),ut(le,Xe[0],"double"),ut(le+8,Xe[1],"double")}catch(ve){X.failed=!0,X.failure=ve}},"vi",X=>this._Warp(X))},t.CrossSection.prototype.warpBatch=function(B){return U(X=>function(le,ve){if(!X.failed)try{const Pe=t.HEAPF64??F;if(!Pe)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Xe=new Float64Array(Pe.buffer,le,ve*2).slice();B(Xe,ve);const Ut=t.HEAPF64??F;new Float64Array(Ut.buffer,le,ve*2).set(Xe)}catch(Pe){X.failed=!0,X.failure=Pe}},"vii",X=>this._WarpBatch(X))},t.CrossSection.prototype.decompose=function(){const B=this._Decompose(),X=L(B);return B.delete(),X},t.CrossSection.prototype.bounds=function(){const B=this._Bounds();return{min:["x","y"].map(X=>B.min[X]),max:["x","y"].map(X=>B.max[X])}},t.CrossSection.prototype.windingNumber=function(B){const X=new t.Vector_vec2;for(const Pe of B)X.push_back(xe([Pe]));const le=this._WindingNumber(X);X.delete();const ve=L(le);return le.delete(),ve},t.CrossSection.prototype.offset=function(B,X="Round",le=2,ve=0){return this._Offset(B,Oe(X),le,x(ve))},t.CrossSection.prototype.simplify=function(B=0){return this._Simplify(B)},t.CrossSection.prototype.extrude=function(B,X=0,le=0,ve=[1,1],Pe=!1){typeof ve=="number"&&(ve=[ve,ve]),ve=xe([ve]);const Xe=this._ToPolygons(),Ut=t._Extrude(Xe,B,X,le,ve);Xe.delete();const _t=Q(Ut);if(!Pe)return _t;const $t=_t._Translate({x:0,y:0,z:-B/2});return _t.delete(),$t},t.CrossSection.prototype.revolve=function(B=0,X=360){const le=this._ToPolygons(),ve=t._Revolve(le,x(B),X);return le.delete(),Q(ve)},t.CrossSection.prototype.add=function(B){return et(B,X=>this._add(X))},t.CrossSection.prototype.subtract=function(B){return et(B,X=>this._subtract(X))},t.CrossSection.prototype.intersect=function(B){return et(B,X=>this._intersect(X))},t.CrossSection.prototype.toPolygons=function(){const{points:B,offsets:X}=this._ToPolygonsPacked(),le=X.length-1,ve=new Array(le);for(let Pe=0;Pe<le;Pe++){const Xe=X[Pe],Ut=X[Pe+1],_t=new Array(Ut-Xe);for(let $t=Xe,rn=0;$t<Ut;$t++,rn++)_t[rn]=[B[$t*2],B[$t*2+1]];ve[Pe]=_t}return ve},t.Manifold.prototype.warp=function(B){const X=U(le=>function(ve){if(!le.failed)try{const Pe=Ye(ve,"double"),Xe=Ye(ve+8,"double"),Ut=Ye(ve+16,"double"),_t=[Pe,Xe,Ut];B(_t),ut(ve,_t[0],"double"),ut(ve+8,_t[1],"double"),ut(ve+16,_t[2],"double")}catch(Pe){le.failed=!0,le.failure=Pe}},"vi",le=>this._Warp(le));return Q(X)},t.Manifold.prototype.warpBatch=function(B){const X=U(le=>function(ve,Pe){if(!le.failed)try{const Xe=t.HEAPF64??F;if(!Xe)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Ut=new Float64Array(Xe.buffer,ve,Pe*3).slice();B(Ut,Pe);const _t=t.HEAPF64??F;new Float64Array(_t.buffer,ve,Pe*3).set(Ut)}catch(Xe){le.failed=!0,le.failure=Xe}},"vii",le=>this._WarpBatch(le));return Q(X)};for(const B of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){const X=t.Manifold.prototype["_"+B[0].toUpperCase()+B.slice(1)];t.Manifold.prototype[B]=function(...le){return Q(X.apply(this,le))}}t.Manifold.prototype.asOriginal=function(B=-1){return Q(this._AsOriginal(B))};for(const B of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){const X=t.Manifold.prototype["_"+B[0].toUpperCase()+B.slice(1)];t.Manifold.prototype[B]=function(...le){return J(this),X.apply(this,le)}}t.Manifold.prototype.getPrecision=function(){const B=this._GetPrecision();return J(this),B},t.Manifold.prototype.minGap=function(B,X){return J(this),J(B),this._MinGap(B,X)},t.Manifold.prototype.calculateNormals=function(B=52.5){return Q(this._CalculateNormals(B))},t.Manifold.prototype.smoothByNormals=function(){return Q(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(B,X){const le=this._NumProp(),ve=U(Pe=>function(Xe,Ut,_t){if(!Pe.failed)try{const $t=[];for(let Kt=0;Kt<B;++Kt)$t[Kt]=Ye(Xe+8*Kt,"double");const rn=[];for(let Kt=0;Kt<3;++Kt)rn[Kt]=Ye(Ut+8*Kt,"double");const $n=[];for(let Kt=0;Kt<le;++Kt)$n[Kt]=Ye(_t+8*Kt,"double");X($t,rn,$n);for(let Kt=0;Kt<B;++Kt)ut(Xe+8*Kt,$t[Kt],"double")}catch($t){Pe.failed=!0,Pe.failure=$t}},"viii",Pe=>this._SetProperties(B,Pe));return Q(ve)},t.Manifold.prototype.translate=function(...B){return this._Translate(be(B))},t.Manifold.prototype.rotate=function(B,X,le){return Array.isArray(B)?this._Rotate(...B):this._Rotate(B,X??0,le??0)},t.Manifold.prototype.scale=function(B){return typeof B=="number"?this._Scale({x:B,y:B,z:B}):this._Scale(be([B]))},t.Manifold.prototype.transform=function(B){return Ge(B,16),this._Transform(B)},t.Manifold.prototype.mirror=function(B){return this._Mirror(be([B]))},t.Manifold.prototype.trimByPlane=function(B,X=0){return this._TrimByPlane(be([B]),X)},t.Manifold.prototype.slice=function(B=0){J(this);const X=this._Slice(B),le=new qe(X);return X.delete(),le},t.Manifold.prototype.project=function(){J(this);const B=this._Project(),X=new qe(B);return B.delete(),X},t.Manifold.prototype.windingNumber=function(B){J(this);const X=new t.Vector_vec3;for(const Pe of B)X.push_back(be([Pe]));const le=this._WindingNumber(X);X.delete();const ve=L(le);return le.delete(),ve},t.Manifold.prototype.rayCast=function(B,X){J(this);const le=this._RayCast(be([B]),be([X])),ve=L(le,Pe=>({originalID:Pe.originalID,faceID:Pe.faceID,distance:Pe.distance,position:["x","y","z"].map(Xe=>Pe.position[Xe]),normal:["x","y","z"].map(Xe=>Pe.normal[Xe]),crossing:Pe.crossing}));return le.delete(),ve},t.Manifold.prototype.split=function(B){const X=this._Split(B),le=L(X);return X.delete(),ee(le)},t.Manifold.prototype.splitByPlane=function(B,X=0){const le=this._SplitByPlane(be([B]),X),ve=L(le);return le.delete(),ee(ve)},t.Manifold.prototype.decompose=function(){const B=this._Decompose(),X=L(B);return B.delete(),ee(X)},t.Manifold.prototype.boundingBox=function(){J(this);const B=this._boundingBox();return{min:["x","y","z"].map(X=>B.min[X]),max:["x","y","z"].map(X=>B.max[X])}},t.Manifold.prototype.simplify=function(B=0){return Q(this._Simplify(B))};class at{constructor(X,{numProp:le=3,triVerts:ve=new Uint32Array,vertProperties:Pe=new X,mergeFromVert:Xe=new Uint32Array,mergeToVert:Ut=new Uint32Array,runIndex:_t=new Uint32Array,runOriginalID:$t=new Uint32Array,faceID:rn=new Uint32Array,halfedgeTangent:$n=new X,runTransform:Kt=new X,runFlags:ys=new Uint8Array}={}){this.numProp=le,this.triVerts=ve,this.vertProperties=Pe,this.mergeFromVert=Xe,this.mergeToVert=Ut,this.runIndex=_t,this.runOriginalID=$t,this.faceID=rn,this.halfedgeTangent=$n,this.runTransform=Kt,this.runFlags=ys}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(X){return this.triVerts.subarray(3*X,3*(X+1))}position(X){return this.vertProperties.subarray(this.numProp*X,this.numProp*X+3)}extras(X){return this.vertProperties.subarray(this.numProp*X+3,this.numProp*(X+1))}tangent(X){return this.halfedgeTangent.subarray(4*X,4*(X+1))}transform(X){var ve;const le=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(X>=0&&12*(X+1)<=(((ve=this.runTransform)==null?void 0:ve.length)??0)))return le;for(const Pe of[0,1,2,3])for(const Xe of[0,1,2])le[4*Pe+Xe]=this.runTransform[12*X+3*Pe+Xe];return le}backside(X){return this.runFlags!=null&&X<this.runFlags.length&&(this.runFlags[X]&1)!==0}hasNormals(X){return this.runFlags!=null&&X<this.runFlags.length&&(this.runFlags[X]&2)!==0}}class ft extends at{constructor(X){super(Float32Array,X)}merge(X=0){return new ft(t._Merge(this,X))}}class kt extends at{constructor(X){super(Float64Array,X)}merge(X=0){return new kt(t._Merge64(this,X))}}const zt=Symbol.for("manifold-3d.Mesh64");kt.prototype[zt]=!0,t.Mesh=ft,t.Mesh64=kt,t.Manifold.prototype.getMesh=function(){return J(this),new ft(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return J(this),new kt(this._GetMesh64JS())},t.ManifoldError=function(X,...le){var Xe;const ve=t._ErrorMessage(((Xe=t.status[X])==null?void 0:Xe.value)??-1),Pe=Error.apply(this,[ve,...le]);Pe.name=this.name="ManifoldError",this.message=Pe.message,this.stack=Pe.stack,this.code=X},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(B){const{points:X,offsets:le}=ge(B);return t._OfPolygonsPacked(X,le)},t.CrossSection.evenOdd=function(B){const{points:X,offsets:le}=ge(B);return t._EvenOdd(X,le)},t.CrossSection.nonZero=function(B){const{points:X,offsets:le}=ge(B);return t._NonZero(X,le)},t.CrossSection.square=function(...B){let X;B.length==0?X={x:1,y:1}:typeof B[0]=="number"?X={x:B[0],y:B[0]}:X=xe(B);const le=B[1]||!1;return t._Square(X,le)},t.CrossSection.circle=function(B,X=0){return t._Circle(B,x(X))};function vn(B){return function(...X){X.length==1&&(X=X[0]);const le=new t.Vector_crossSection;for(const Pe of X)et(Pe,Xe=>le.push_back(Xe));const ve=t["_crossSection"+B](le);return le.delete(),ve}}t.CrossSection.union=vn("UnionN"),t.CrossSection.difference=vn("DifferenceN"),t.CrossSection.intersection=vn("IntersectionN");function hn(B,X){v(B,X,le=>le instanceof Array?{x:le[0],y:le[1]}:le)}t.CrossSection.hull=function(...B){B.length==1&&(B=B[0]);let X=new t.Vector_vec2;for(const ve of B)if(ve instanceof qe)t._crossSectionCollectVertices(X,ve);else if(de(ve))hn(X,[ve]);else{const Pe=de(ve[0])?[ve]:ve;for(const Xe of Pe)hn(X,Xe)}const le=t._crossSectionHullPoints(X);return X.delete(),le},t.CrossSection.prototype=Object.create(qe.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>B=>B instanceof qe});const Sn=t.Manifold;t.Manifold=function(B){return Q(B!=null&&B[zt]?t._FromMesh64(B):t._FromMesh(B))},t.Manifold.tetrahedron=function(){return Q(t._Tetrahedron())},t.Manifold.cube=function(...B){let X;B.length==0?X={x:1,y:1,z:1}:typeof B[0]=="number"?X={x:B[0],y:B[0],z:B[0]}:X=be(B);const le=B[1]||!1;return Q(t._Cube(X,le))},t.Manifold.cylinder=function(B,X,le=-1,ve=0,Pe=!1){return Q(t._Cylinder(B,X,le,x(ve),Pe))},t.Manifold.sphere=function(B,X=0){return Q(t._Sphere(B,x(X)))},t.Manifold.extrude=function(B,X,le=0,ve=0,Pe=[1,1],Xe=!1){return et(B,Ut=>Ut.extrude(X,le,ve,Pe,Xe))},t.Manifold.revolve=function(B,X=0,le=360){return et(B,ve=>ve.revolve(X,le))},t.Manifold.reserveIDs=function(B){return t._ReserveIDs(B)};function yn(B){return function(...X){X.length==1&&(X=X[0]);const le=new t.Vector_manifold;for(const Pe of X)le.push_back(Pe);const ve=t["_manifold"+B+"N"](le);return le.delete(),ve}}t.Manifold.union=yn("Union"),t.Manifold.difference=yn("Difference"),t.Manifold.intersection=yn("Intersection");function Bn(B,X,le){return U(ve=>function(Pe){if(ve.failed)return X-1;try{const Xe=Ye(Pe,"double"),Ut=Ye(Pe+8,"double"),_t=Ye(Pe+16,"double");return B([Xe,Ut,_t])}catch(Xe){return ve.failed=!0,ve.failure=Xe,X-1}},"di",le)}t.Manifold.levelSet=function(B,X,le,ve=0,Pe=-1){const Xe={min:{x:X.min[0],y:X.min[1],z:X.min[2]},max:{x:X.max[0],y:X.max[1],z:X.max[2]}};return Q(Bn(B,ve,Ut=>t._LevelSet(Ut,Xe,le,ve,Pe)))},t.ExecutionContext.prototype.fromMesh=function(B){return Q(B!=null&&B[zt]?this._FromMesh64(B):this._FromMesh(B))},t.ExecutionContext.prototype.levelSet=function(B,X,le,ve=0,Pe=-1){const Xe={min:{x:X.min[0],y:X.min[1],z:X.min[2]},max:{x:X.max[0],y:X.max[1],z:X.max[2]}};return Q(Bn(B,ve,Ut=>this._LevelSet(Ut,Xe,le,ve,Pe)))};function Xn(B,X){v(B,X,le=>le instanceof Array?{x:le[0],y:le[1],z:le[2]}:le)}t.Manifold.hull=function(...B){B.length==1&&(B=B[0]);const X=[],le=new t.Vector_vec3;for(const _t of B)_t instanceof Sn?X.push(_t):de(_t)?Xn(le,[_t]):Xn(le,_t);if(le.size()==0){const _t=new t.Vector_manifold;v(_t,X),le.delete();const $t=t._manifoldHull(_t);return _t.delete(),Q($t)}let ve=1/0;for(const _t of X){const $t=H(_t);if($t!=="NoError")throw le.delete(),new t.ManifoldError($t);t._manifoldCollectVertices(le,_t),_t._IsEmpty()||(ve=Math.min(ve,_t._GetPrecision()))}const Pe=t._manifoldHullPoints(le);if(le.delete(),!isFinite(ve)||ve==Pe._GetPrecision())return Q(Pe);const Xe=Pe._WithPrecision(ve);Pe.delete();const Ut=Xe._Hull();return Xe.delete(),Q(Ut)},t.Manifold.prototype=Object.create(Sn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>B=>B instanceof Sn}),t.triangulate=function(B,X=-1,le=!0){const{points:ve,offsets:Pe}=ge(B),Xe=t._Triangulate(ve,Pe,X,le),Ut=Xe.length/3,_t=new Array(Ut);for(let $t=0,rn=0;$t<Ut;$t++,rn+=3)_t[$t]=[Xe[rn],Xe[rn+1],Xe[rn+2]];return _t},t.version=function(){const B=t._Version();return[B[0],B[1],B[2]]}};var c=import.meta.url,l="";function f(v){return t.locateFile?t.locateFile(v,l):l+v}var p,u;if(s){var g=a("node:fs");c.startsWith("file:")&&(l=a("node:path").dirname(a("node:url").fileURLToPath(c))+"/"),u=v=>{v=h(v)?new URL(v):v;var x=g.readFileSync(v);return x},p=async(v,x=!0)=>{v=h(v)?new URL(v):v;var L=g.readFileSync(v,x?void 0:"utf8");return L},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else if(n||r){try{l=new URL(".",c).href}catch{}r&&(u=v=>{var x=new XMLHttpRequest;return x.open("GET",v,!1),x.responseType="arraybuffer",x.send(null),new Uint8Array(x.response)}),p=async v=>{if(h(v))return new Promise((L,U)=>{var H=new XMLHttpRequest;H.open("GET",v,!0),H.responseType="arraybuffer",H.onload=()=>{if(H.status==200||H.status==0&&H.response){L(H.response);return}U(H.status)},H.onerror=U,H.send(null)});var x=await fetch(v,{credentials:"same-origin"});if(x.ok)return x.arrayBuffer();throw new Error(x.status+" : "+x.url)}}console.log.bind(console);var _=console.error.bind(console),m,d=!1,h=v=>v.startsWith("file://"),M,E,y,R,T,D,S,A,W,F,I,V,G=!1;function z(){var v=ra.buffer;y=new Int8Array(v),T=new Int16Array(v),R=new Uint8Array(v),D=new Uint16Array(v),S=new Int32Array(v),A=new Uint32Array(v),W=new Float32Array(v),F=new Float64Array(v),I=new BigInt64Array(v),V=new BigUint64Array(v)}function k(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Tt(t.preRun.shift());Me(tt)}function Y(){G=!0,dr.K()}function ie(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)He(t.postRun.shift());Me(Je)}function re(v){var L;(L=t.onAbort)==null||L.call(t,v),v="Aborted("+v+")",_(v),d=!0,v+=". Build with -sASSERTIONS for more info.";var x=new WebAssembly.RuntimeError(v);throw E==null||E(x),x}var fe;function Ee(){return t.locateFile?f("manifold.wasm"):new URL(""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href,import.meta.url).href}function Ae(v){if(v==fe&&m)return new Uint8Array(m);if(u)return u(v);throw"both async and sync fetching of the wasm failed"}async function ze(v){if(!m)try{var x=await p(v);return new Uint8Array(x)}catch{}return Ae(v)}async function pt(v,x){try{var L=await ze(v),U=await WebAssembly.instantiate(L,x);return U}catch(H){_(`failed to asynchronously prepare wasm: ${H}`),re(H)}}async function ht(v,x,L){if(!v&&!h(x)&&!s)try{var U=fetch(x,{credentials:"same-origin"}),H=await WebAssembly.instantiateStreaming(U,L);return H}catch(J){_(`wasm streaming compile failed: ${J}`),_("falling back to ArrayBuffer instantiation")}return pt(x,L)}function ae(){var v={a:rf};return v}async function me(){function v(J,ee){return dr=J.exports,dr=sf(dr),nf(dr),z(),dr}function x(J){return v(J.instance)}var L=ae();if(t.instantiateWasm)return new Promise((J,ee)=>{t.instantiateWasm(L,(Q,de)=>{J(v(Q))})});fe??(fe=Ee());var U=await ht(m,fe,L),H=x(U);return H}var Me=v=>{for(;v.length>0;)v.shift()(t)},Je=[],He=v=>Je.push(v),tt=[],Tt=v=>tt.push(v);function Ye(v,x="i8"){switch(x.endsWith("*")&&(x="*"),x){case"i1":return y[v>>>0];case"i8":return y[v>>>0];case"i16":return T[v>>>1>>>0];case"i32":return S[v>>>2>>>0];case"i64":return I[v>>>3>>>0];case"float":return W[v>>>2>>>0];case"double":return F[v>>>3>>>0];case"*":return A[v>>>2>>>0];default:re(`invalid type for getValue: ${x}`)}}function ut(v,x,L="i8"){switch(L.endsWith("*")&&(L="*"),L){case"i1":y[v>>>0]=x;break;case"i8":y[v>>>0]=x;break;case"i16":T[v>>>1>>>0]=x;break;case"i32":S[v>>>2>>>0]=x;break;case"i64":I[v>>>3>>>0]=BigInt(x);break;case"float":W[v>>>2>>>0]=x;break;case"double":F[v>>>3>>>0]=x;break;case"*":A[v>>>2>>>0]=x;break;default:re(`invalid type for setValue: ${L}`)}}class xt{constructor(x){this.excPtr=x,this.ptr=x-24}set_type(x){A[this.ptr+4>>>2>>>0]=x}get_type(){return A[this.ptr+4>>>2>>>0]}set_destructor(x){A[this.ptr+8>>>2>>>0]=x}get_destructor(){return A[this.ptr+8>>>2>>>0]}set_caught(x){x=x?1:0,y[this.ptr+12>>>0]=x}get_caught(){return y[this.ptr+12>>>0]!=0}set_rethrown(x){x=x?1:0,y[this.ptr+13>>>0]=x}get_rethrown(){return y[this.ptr+13>>>0]!=0}init(x,L){this.set_adjusted_ptr(0),this.set_type(x),this.set_destructor(L)}set_adjusted_ptr(x){A[this.ptr+16>>>2>>>0]=x}get_adjusted_ptr(){return A[this.ptr+16>>>2>>>0]}}var it=0;function It(v,x,L){v>>>=0,x>>>=0,L>>>=0;var U=new xt(v);throw U.init(x,L),it=v,it}var $=()=>re(""),Nt={},Mt=v=>{for(;v.length;){var x=v.pop(),L=v.pop();L(x)}};function mt(v){return this.fromWireType(A[v>>>2>>>0])}var De={},N={},w={},Z=class extends Error{constructor(x){super(x),this.name="InternalError"}},ue=v=>{throw new Z(v)},he=(v,x,L)=>{v.forEach(Q=>w[Q]=x);function U(Q){var de=L(Q);de.length!==v.length&&ue("Mismatched type converter count");for(var ge=0;ge<v.length;++ge)pe(v[ge],de[ge])}var H=new Array(x.length),J=[],ee=0;for(let[Q,de]of x.entries())N.hasOwnProperty(de)?H[Q]=N[de]:(J.push(de),De.hasOwnProperty(de)||(De[de]=[]),De[de].push(()=>{H[Q]=N[de],++ee,ee===J.length&&U(H)}));J.length===0&&U(H)},ce=function(v){v>>>=0;var x=Nt[v];delete Nt[v];var L=x.rawConstructor,U=x.rawDestructor,H=x.fields,J=H.map(ee=>ee.getterReturnType).concat(H.map(ee=>ee.setterArgumentType));he([v],J,ee=>{var Q={};for(var[de,ge]of H.entries()){const xe=ee[de],be=ge.getter,Oe=ge.getterContext,Ge=ee[de+H.length],qe=ge.setter,et=ge.setterContext;Q[ge.fieldName]={read:at=>xe.fromWireType(be(Oe,at)),write:(at,ft)=>{var kt=[];qe(et,at,Ge.toWireType(kt,ft)),Mt(kt)},optional:xe.optional}}return[{name:x.name,fromWireType:xe=>{var be={};for(var Oe in Q)be[Oe]=Q[Oe].read(xe);return U(xe),be},toWireType:(xe,be)=>{for(var Oe in Q)if(!(Oe in be)&&!Q[Oe].optional)throw new TypeError(`Missing field: "${Oe}"`);var Ge=L();for(Oe in Q)Q[Oe].write(Ge,be[Oe]);return xe!==null&&xe.push(U,Ge),Ge},readValueFromPointer:mt,destructorFunction:U}]})},ye=v=>{v>>>=0;for(var x="";;){var L=R[v++>>>0];if(!L)return x;x+=String.fromCharCode(L)}},Se=class extends Error{constructor(x){super(x),this.name="BindingError"}},we=v=>{throw new Se(v)};function nt(v,x,L={}){var U=x.name;if(v||we(`type "${U}" must have a positive integer typeid pointer`),N.hasOwnProperty(v)){if(L.ignoreDuplicateRegistrations)return;we(`Cannot register type '${U}' twice`)}if(N[v]=x,delete w[v],De.hasOwnProperty(v)){var H=De[v];delete De[v],H.forEach(J=>J())}}function pe(v,x,L={}){return nt(v,x,L)}var Te=(v,x,L)=>{switch(x){case 1:return L?U=>y[U>>>0]:U=>R[U>>>0];case 2:return L?U=>T[U>>>1>>>0]:U=>D[U>>>1>>>0];case 4:return L?U=>S[U>>>2>>>0]:U=>A[U>>>2>>>0];case 8:return L?U=>I[U>>>3>>>0]:U=>V[U>>>3>>>0];default:throw new TypeError(`invalid integer width (${x}): ${v}`)}},We=function(v,x,L,U,H){v>>>=0,x>>>=0,L>>>=0,x=ye(x);const J=U===0n;let ee=Q=>Q;if(J){const Q=L*8;ee=de=>BigInt.asUintN(Q,de),H=ee(H)}pe(v,{name:x,fromWireType:ee,toWireType:(Q,de)=>(typeof de=="number"&&(de=BigInt(de)),de),readValueFromPointer:Te(x,L,!J),destructorFunction:null})};function $e(v,x,L,U){v>>>=0,x>>>=0,x=ye(x),pe(v,{name:x,fromWireType:function(H){return!!H},toWireType:function(H,J){return J?L:U},readValueFromPointer:function(H){return this.fromWireType(R[H>>>0])},destructorFunction:null})}var Ie=v=>({count:v.count,deleteScheduled:v.deleteScheduled,preservePointerOnDelete:v.preservePointerOnDelete,ptr:v.ptr,ptrType:v.ptrType,smartPtr:v.smartPtr,smartPtrType:v.smartPtrType}),st=v=>{function x(L){return L.$$.ptrType.registeredClass.name}we(x(v)+" instance already deleted")},j=!1,Re=v=>{},Ce=v=>{v.smartPtr?v.smartPtrType.rawDestructor(v.smartPtr):v.ptrType.registeredClass.rawDestructor(v.ptr)},Be=v=>{v.count.value-=1;var x=v.count.value===0;x&&Ce(v)},_e=v=>globalThis.FinalizationRegistry?(j=new FinalizationRegistry(x=>{Be(x.$$)}),_e=x=>{var L=x.$$,U=!!L.smartPtr;if(U){var H={$$:L};j.register(x,H,x)}return x},Re=x=>j.unregister(x),_e(v)):(_e=x=>x,v),oe=()=>{let v=ke.prototype;Object.assign(v,{isAliasOf(L){if(!(this instanceof ke)||!(L instanceof ke))return!1;var U=this.$$.ptrType.registeredClass,H=this.$$.ptr;L.$$=L.$$;for(var J=L.$$.ptrType.registeredClass,ee=L.$$.ptr;U.baseClass;)H=U.upcast(H),U=U.baseClass;for(;J.baseClass;)ee=J.upcast(ee),J=J.baseClass;return U===J&&H===ee},clone(){if(this.$$.ptr||st(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var L=_e(Object.create(Object.getPrototypeOf(this),{$$:{value:Ie(this.$$)}}));return L.$$.count.value+=1,L.$$.deleteScheduled=!1,L},delete(){this.$$.ptr||st(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&we("Object already scheduled for deletion"),Re(this),Be(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||st(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&we("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const x=Symbol.dispose;x&&(v[x]=v.delete)};function ke(){}var rt=(v,x)=>Object.defineProperty(x,"name",{value:v}),Ft={},At=(v,x,L)=>{if(v[x].overloadTable===void 0){var U=v[x];v[x]=function(...H){return v[x].overloadTable.hasOwnProperty(H.length)||we(`Function '${L}' called with an invalid number of arguments (${H.length}) - expects one of (${v[x].overloadTable})!`),v[x].overloadTable[H.length].apply(this,H)},v[x].overloadTable=[],v[x].overloadTable[U.argCount]=U}},Ne=(v,x,L)=>{t.hasOwnProperty(v)?((L===void 0||t[v].overloadTable!==void 0&&t[v].overloadTable[L]!==void 0)&&we(`Cannot register public name '${v}' twice`),At(t,v,v),t[v].overloadTable.hasOwnProperty(L)&&we(`Cannot register multiple overloads of a function with the same number of arguments (${L})!`),t[v].overloadTable[L]=x):(t[v]=x,t[v].argCount=L)},lt=48,Rt=57,nn=v=>{v=v.replace(/[^a-zA-Z0-9_]/g,"$");var x=v.charCodeAt(0);return x>=lt&&x<=Rt?`_${v}`:v};function un(v,x,L,U,H,J,ee,Q){this.name=v,this.constructor=x,this.instancePrototype=L,this.rawDestructor=U,this.baseClass=H,this.getActualType=J,this.upcast=ee,this.downcast=Q,this.pureVirtualFunctions=[]}var _n=(v,x,L)=>{for(;x!==L;)x.upcast||we(`Expected null or instance of ${L.name}, got an instance of ${x.name}`),v=x.upcast(v),x=x.baseClass;return v},en=v=>{if(v===null)return"null";var x=typeof v;return x==="object"||x==="array"||x==="function"?v.toString():""+v};function tn(v,x){if(x===null)return this.isReference&&we(`null is not a valid ${this.name}`),0;x.$$||we(`Cannot pass "${en(x)}" as a ${this.name}`),x.$$.ptr||we(`Cannot pass deleted object as a pointer of type ${this.name}`);var L=x.$$.ptrType.registeredClass,U=_n(x.$$.ptr,L,this.registeredClass);return U}function On(v,x){var L;if(x===null)return this.isReference&&we(`null is not a valid ${this.name}`),this.isSmartPointer?(L=this.rawConstructor(),v!==null&&v.push(this.rawDestructor,L),L):0;(!x||!x.$$)&&we(`Cannot pass "${en(x)}" as a ${this.name}`),x.$$.ptr||we(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&x.$$.ptrType.isConst&&we(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);var U=x.$$.ptrType.registeredClass;if(L=_n(x.$$.ptr,U,this.registeredClass),this.isSmartPointer)switch(x.$$.smartPtr===void 0&&we("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:x.$$.smartPtrType===this?L=x.$$.smartPtr:we(`Cannot convert argument of type ${x.$$.smartPtrType?x.$$.smartPtrType.name:x.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:L=x.$$.smartPtr;break;case 2:if(x.$$.smartPtrType===this)L=x.$$.smartPtr;else{var H=x.clone();L=this.rawShare(L,Et.toHandle(()=>H.delete())),v!==null&&v.push(this.rawDestructor,L)}break;default:we("Unsupported sharing policy")}return L}function Hn(v,x){if(x===null)return this.isReference&&we(`null is not a valid ${this.name}`),0;x.$$||we(`Cannot pass "${en(x)}" as a ${this.name}`),x.$$.ptr||we(`Cannot pass deleted object as a pointer of type ${this.name}`),x.$$.ptrType.isConst&&we(`Cannot convert argument of type ${x.$$.ptrType.name} to parameter type ${this.name}`);var L=x.$$.ptrType.registeredClass,U=_n(x.$$.ptr,L,this.registeredClass);return U}var Pn=(v,x,L)=>{if(x===L)return v;if(L.baseClass===void 0)return null;var U=Pn(v,x,L.baseClass);return U===null?null:L.downcast(U)},En={},Ci=(v,x)=>{for(x===void 0&&we("ptr should not be undefined");v.baseClass;)x=v.upcast(x),v=v.baseClass;return x},pi=(v,x)=>(x=Ci(v,x),En[x]),mi=(v,x)=>{(!x.ptrType||!x.ptr)&&ue("makeClassHandle requires ptr and ptrType");var L=!!x.smartPtrType,U=!!x.smartPtr;return L!==U&&ue("Both smartPtrType and smartPtr must be specified"),x.count={value:1},_e(Object.create(v,{$$:{value:x,writable:!0}}))};function Ri(v){var x=this.getPointee(v);if(!x)return this.destructor(v),null;var L=pi(this.registeredClass,x);if(L!==void 0){if(L.$$.count.value===0)return L.$$.ptr=x,L.$$.smartPtr=v,L.clone();var U=L.clone();return this.destructor(v),U}function H(){return this.isSmartPointer?mi(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:x,smartPtrType:this,smartPtr:v}):mi(this.registeredClass.instancePrototype,{ptrType:this,ptr:v})}var J=this.registeredClass.getActualType(x),ee=Ft[J];if(!ee)return H.call(this);var Q;this.isConst?Q=ee.constPointerType:Q=ee.pointerType;var de=Pn(x,this.registeredClass,Q.registeredClass);return de===null?H.call(this):this.isSmartPointer?mi(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:de,smartPtrType:this,smartPtr:v}):mi(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:de})}var lo=()=>{Object.assign(Lr.prototype,{getPointee(v){return this.rawGetPointee&&(v=this.rawGetPointee(v)),v},destructor(v){var x;(x=this.rawDestructor)==null||x.call(this,v)},readValueFromPointer:mt,fromWireType:Ri})};function Lr(v,x,L,U,H,J,ee,Q,de,ge,xe){this.name=v,this.registeredClass=x,this.isReference=L,this.isConst=U,this.isSmartPointer=H,this.pointeeType=J,this.sharingPolicy=ee,this.rawGetPointee=Q,this.rawConstructor=de,this.rawShare=ge,this.rawDestructor=xe,!H&&x.baseClass===void 0?U?(this.toWireType=tn,this.destructorFunction=null):(this.toWireType=Hn,this.destructorFunction=null):this.toWireType=On}var na=(v,x,L)=>{t.hasOwnProperty(v)||ue("Replacing nonexistent public symbol"),t[v].overloadTable!==void 0&&L!==void 0?t[v].overloadTable[L]=x:(t[v]=x,t[v].argCount=L)},Ir=v=>Ss.get(v),co=(v,x,L=[],U=!1)=>{var H=Ir(x),J=H(...L);function ee(Q){return v[0]=="p"?Q>>>0:Q}return ee(J)},uo=(v,x,L=!1)=>(...U)=>co(v,x,U,L),P=(v,x,L=!1)=>{v=ye(v);function U(){if(v.includes("p"))return uo(v,x,L);var J=Ir(x);return J}var H=U();return typeof H!="function"&&we(`unknown function pointer with signature ${v}: ${x}`),H};class K extends Error{}var se=v=>{var x=$c(v),L=ye(x);return Yi(x),L},te=(v,x)=>{var L=[],U={};function H(J){if(!U[J]&&!N[J]){if(w[J]){w[J].forEach(H);return}L.push(J),U[J]=!0}}throw x.forEach(H),new K(`${v}: `+L.map(se).join([", "]))};function ne(v,x,L,U,H,J,ee,Q,de,ge,xe,be,Oe){v>>>=0,x>>>=0,L>>>=0,U>>>=0,H>>>=0,J>>>=0,ee>>>=0,Q>>>=0,de>>>=0,ge>>>=0,xe>>>=0,be>>>=0,Oe>>>=0,xe=ye(xe),J=P(H,J),Q&&(Q=P(ee,Q)),ge&&(ge=P(de,ge)),Oe=P(be,Oe);var Ge=nn(xe);Ne(Ge,function(){te(`Cannot construct ${xe} due to unbound types`,[U])}),he([v,x,L],U?[U]:[],qe=>{var yn;qe=qe[0];var et,at;U?(et=qe.registeredClass,at=et.instancePrototype):at=ke.prototype;var ft=rt(xe,function(...Bn){if(Object.getPrototypeOf(this)!==kt)throw new Se(`Use 'new' to construct ${xe}`);if(zt.constructor_body===void 0)throw new Se(`${xe} has no accessible constructor`);var Xn=zt.constructor_body[Bn.length];if(Xn===void 0)throw new Se(`Tried to invoke ctor of ${xe} with invalid number of parameters (${Bn.length}) - expected (${Object.keys(zt.constructor_body).toString()}) parameters instead!`);return Xn.apply(this,Bn)}),kt=Object.create(at,{constructor:{value:ft}});ft.prototype=kt;var zt=new un(xe,ft,kt,Oe,et,J,Q,ge);zt.baseClass&&((yn=zt.baseClass).__derivedClasses??(yn.__derivedClasses=[]),zt.baseClass.__derivedClasses.push(zt));var vn=new Lr(xe,zt,!0,!1,!1),hn=new Lr(xe+"*",zt,!1,!1,!1),Sn=new Lr(xe+" const*",zt,!1,!0,!1);return Ft[v]={pointerType:hn,constPointerType:Sn},na(Ge,ft),[vn,hn,Sn]})}var Le=(v,x)=>{for(var L=[],U=0;U<v;U++)L.push(A[x+U*4>>>2>>>0]);return L};function Ve(v){for(var x=1;x<v.length;++x)if(v[x]!==null&&v[x].destructorFunction===void 0)return!0;return!1}var Fe={ftfn:function(x,L,U,H,J,ee,Q,de){return function(ge){var xe=de(null,ge),be=U(H,xe),Oe=ee(be);return Oe}},ftf:function(x,L,U,H,J,ee,Q){return function(){var de=U(H),ge=ee(de);return ge}},tffn:function(x,L,U,H,J,ee,Q){return function(){var de=Q(null,this);U(H,de)}},ttfn:function(x,L,U,H,J,ee,Q){return function(){var de=Q(null,this),ge=U(H,de),xe=ee(ge);return xe}},ttfnn:function(x,L,U,H,J,ee,Q,de){return function(ge){var xe=Q(null,this),be=de(null,ge),Oe=U(H,xe,be),Ge=ee(Oe);return Ge}},ttfnntnnn:function(x,L,U,H,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=Q(null,this),vn=de(null,qe),hn=ge(null,et),Sn=xe(null,at),yn=be(null,ft),Bn=Oe(null,kt),Xn=U(H,zt,vn,hn,Sn,yn,Bn);Ge(hn);var B=ee(Xn);return B}},tffnt:function(x,L,U,H,J,ee,Q,de,ge){return function(xe){var be=Q(null,this),Oe=de(null,xe);U(H,be,Oe),ge(Oe)}},tffnnt:function(x,L,U,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=Q(null,this),qe=de(null,be),et=ge(null,Oe);U(H,Ge,qe,et),xe(et)}},ttfnnt:function(x,L,U,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=Q(null,this),qe=de(null,be),et=ge(null,Oe),at=U(H,Ge,qe,et);xe(et);var ft=ee(at);return ft}},tffnn:function(x,L,U,H,J,ee,Q,de){return function(ge){var xe=Q(null,this),be=de(null,ge);U(H,xe,be)}},tffnnn:function(x,L,U,H,J,ee,Q,de,ge){return function(xe,be){var Oe=Q(null,this),Ge=de(null,xe),qe=ge(null,be);U(H,Oe,Ge,qe)}},ttfnnn:function(x,L,U,H,J,ee,Q,de,ge){return function(xe,be){var Oe=Q(null,this),Ge=de(null,xe),qe=ge(null,be),et=U(H,Oe,Ge,qe),at=ee(et);return at}},ttfnt:function(x,L,U,H,J,ee,Q,de,ge){return function(xe){var be=Q(null,this),Oe=de(null,xe),Ge=U(H,be,Oe);ge(Oe);var qe=ee(Ge);return qe}},ttfnnnnt:function(x,L,U,H,J,ee,Q,de,ge,xe,be,Oe){return function(Ge,qe,et,at){var ft=Q(null,this),kt=de(null,Ge),zt=ge(null,qe),vn=xe(null,et),hn=be(null,at),Sn=U(H,ft,kt,zt,vn,hn);Oe(hn);var yn=ee(Sn);return yn}},ftfnn:function(x,L,U,H,J,ee,Q,de,ge){return function(xe,be){var Oe=de(null,xe),Ge=ge(null,be),qe=U(H,Oe,Ge),et=ee(qe);return et}},ftftn:function(x,L,U,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=de(null,be),qe=ge(null,Oe),et=U(H,Ge,qe);xe(Ge);var at=ee(et);return at}},ftfnt:function(x,L,U,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=de(null,be),qe=ge(null,Oe),et=U(H,Ge,qe);xe(qe);var at=ee(et);return at}},fffnn:function(x,L,U,H,J,ee,Q,de,ge){return function(xe,be){var Oe=de(null,xe),Ge=ge(null,be);U(H,Oe,Ge)}},ttfntn:function(x,L,U,H,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=Q(null,this),qe=de(null,be),et=ge(null,Oe),at=U(H,Ge,qe,et);xe(qe);var ft=ee(at);return ft}},ttfnnnn:function(x,L,U,H,J,ee,Q,de,ge,xe){return function(be,Oe,Ge){var qe=Q(null,this),et=de(null,be),at=ge(null,Oe),ft=xe(null,Ge),kt=U(H,qe,et,at,ft),zt=ee(kt);return zt}},ttfntt:function(x,L,U,H,J,ee,Q,de,ge,xe,be){return function(Oe,Ge){var qe=Q(null,this),et=de(null,Oe),at=ge(null,Ge),ft=U(H,qe,et,at);xe(et),be(at);var kt=ee(ft);return kt}},ftfnnntn:function(x,L,U,H,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=de(null,qe),vn=ge(null,et),hn=xe(null,at),Sn=be(null,ft),yn=Oe(null,kt),Bn=U(H,zt,vn,hn,Sn,yn);Ge(Sn);var Xn=ee(Bn);return Xn}},ftfnnnnt:function(x,L,U,H,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=de(null,qe),vn=ge(null,et),hn=xe(null,at),Sn=be(null,ft),yn=Oe(null,kt),Bn=U(H,zt,vn,hn,Sn,yn);Ge(yn);var Xn=ee(Bn);return Xn}},ftfnnnn:function(x,L,U,H,J,ee,Q,de,ge,xe,be){return function(Oe,Ge,qe,et){var at=de(null,Oe),ft=ge(null,Ge),kt=xe(null,qe),zt=be(null,et),vn=U(H,at,ft,kt,zt),hn=ee(vn);return hn}},ftfntn:function(x,L,U,H,J,ee,Q,de,ge,xe,be){return function(Oe,Ge,qe){var et=de(null,Oe),at=ge(null,Ge),ft=xe(null,qe),kt=U(H,et,at,ft);be(at);var zt=ee(kt);return zt}},ftfntnnn:function(x,L,U,H,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=de(null,qe),vn=ge(null,et),hn=xe(null,at),Sn=be(null,ft),yn=Oe(null,kt),Bn=U(H,zt,vn,hn,Sn,yn);Ge(vn);var Xn=ee(Bn);return Xn}},fff:function(x,L,U,H,J,ee,Q){return function(){U(H)}}};function je(v,x,L,U){const H=[x?"t":"f",L?"t":"f",U?"t":"f"];for(let J=x?1:2;J<v.length;++J){const ee=v[J];let Q="";ee.destructorFunction===void 0?Q="u":ee.destructorFunction===null?Q="n":Q="t",H.push(Q)}return H.join("")}function Ke(v,x,L,U,H,J){var ee=x.length;ee<2&&we("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var Q=x[1]!==null&&L!==null,de=Ve(x),ge=!x[0].isVoid,xe=x[0],be=x[1],Oe=[v,we,U,H,Mt,xe.fromWireType.bind(xe),be==null?void 0:be.toWireType.bind(be)],Ge=2;Ge<ee;++Ge){var qe=x[Ge];Oe.push(qe.toWireType.bind(qe))}if(!de)for(var Ge=Q?1:2;Ge<x.length;++Ge)x[Ge].destructorFunction!==null&&Oe.push(x[Ge].destructorFunction);var et=je(x,Q,ge,J),at=Fe[et](...Oe);return rt(v,at)}var dt=function(v,x,L,U,H,J){v>>>=0,L>>>=0,U>>>=0,H>>>=0,J>>>=0;var ee=Le(x,L);H=P(U,H),he([],[v],Q=>{Q=Q[0];var de=`constructor ${Q.name}`;if(Q.registeredClass.constructor_body===void 0&&(Q.registeredClass.constructor_body=[]),Q.registeredClass.constructor_body[x-1]!==void 0)throw new Se(`Cannot register multiple constructors with identical number of parameters (${x-1}) for class '${Q.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return Q.registeredClass.constructor_body[x-1]=()=>{te(`Cannot construct ${Q.name} due to unbound types`,ee)},he([],ee,ge=>(ge.splice(1,0,null),Q.registeredClass.constructor_body[x-1]=Ke(de,ge,null,H,J),[])),[]})},gt=v=>{v=v.trim();const x=v.indexOf("(");return x===-1?v:v.slice(0,x)},Qe=function(v,x,L,U,H,J,ee,Q,de,ge){v>>>=0,x>>>=0,U>>>=0,H>>>=0,J>>>=0,ee>>>=0;var xe=Le(L,U);x=ye(x),x=gt(x),J=P(H,J,de),he([],[v],be=>{be=be[0];var Oe=`${be.name}.${x}`;x.startsWith("@@")&&(x=Symbol[x.substring(2)]),Q&&be.registeredClass.pureVirtualFunctions.push(x);function Ge(){te(`Cannot call ${Oe} due to unbound types`,xe)}var qe=be.registeredClass.instancePrototype,et=qe[x];return et===void 0||et.overloadTable===void 0&&et.className!==be.name&&et.argCount===L-2?(Ge.argCount=L-2,Ge.className=be.name,qe[x]=Ge):(At(qe,x,Oe),qe[x].overloadTable[L-2]=Ge),he([],xe,at=>{var ft=Ke(Oe,at,be,J,ee,de);return qe[x].overloadTable===void 0?(ft.argCount=L-2,qe[x]=ft):qe[x].overloadTable[L-2]=ft,[]}),[]})},Ot=function(v,x,L){v>>>=0,x>>>=0,v=ye(v),he([],[x],U=>(U=U[0],t[v]=U.fromWireType(L),[]))},Zt=[],Bt=[0,1,,1,null,1,!0,1,!1,1];function Lt(v){v>>>=0,v>9&&--Bt[v+1]===0&&(Bt[v]=void 0,Zt.push(v))}var Et={toValue:v=>(v||we(`Cannot use deleted val. handle = ${v}`),Bt[v]),toHandle:v=>{switch(v){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const x=Zt.pop()||Bt.length;return Bt[x]=v,Bt[x+1]=1,x}}}},Ze={name:"emscripten::val",fromWireType:v=>{var x=Et.toValue(v);return Lt(v),x},toWireType:(v,x)=>Et.toHandle(x),readValueFromPointer:mt,destructorFunction:null};function Dn(v){return v>>>=0,pe(v,Ze)}var wt=(v,x,L)=>{switch(x){case 1:return L?function(U){return this.fromWireType(y[U>>>0])}:function(U){return this.fromWireType(R[U>>>0])};case 2:return L?function(U){return this.fromWireType(T[U>>>1>>>0])}:function(U){return this.fromWireType(D[U>>>1>>>0])};case 4:return L?function(U){return this.fromWireType(S[U>>>2>>>0])}:function(U){return this.fromWireType(A[U>>>2>>>0])};default:throw new TypeError(`invalid integer width (${x}): ${v}`)}};function Wn(v){return v===0?"object":v===1?"number":"string"}function Jn(v,x,L,U,H){v>>>=0,x>>>=0,L>>>=0,x=ye(x);const J=Wn(H);switch(J){case"object":{let ge=function(){};ge.values={},pe(v,{name:x,constructor:ge,valueType:J,fromWireType:function(xe){return this.constructor.values[xe]},toWireType:(xe,be)=>be.value,readValueFromPointer:wt(x,L,U),destructorFunction:null}),Ne(x,ge);break}case"number":{var ee={};pe(v,{name:x,keysMap:ee,valueType:J,fromWireType:ge=>ge,toWireType:(ge,xe)=>xe,readValueFromPointer:wt(x,L,U),destructorFunction:null}),Ne(x,ee),delete t[x].argCount;break}case"string":{var Q={},de={},ee={};pe(v,{name:x,valuesMap:Q,reverseMap:de,keysMap:ee,valueType:J,fromWireType:function(xe){return this.reverseMap[xe]},toWireType:function(xe,be){return this.valuesMap[be]},readValueFromPointer:wt(x,L,U),destructorFunction:null}),Ne(x,ee),delete t[x].argCount;break}}}var gi=(v,x)=>{var L=N[v];return L===void 0&&we(`${x} has unknown type ${se(v)}`),L};function $i(v,x,L){v>>>=0,x>>>=0;var U=gi(v,"enum");switch(x=ye(x),U.valueType){case"object":{var H=U.constructor,J=Object.create(U.constructor.prototype,{value:{value:L},constructor:{value:rt(`${U.name}_${x}`,function(){})}});H.values[L]=J,H[x]=J;break}case"number":{U.keysMap[x]=L;break}case"string":{U.valuesMap[x]=L,U.reverseMap[L]=x,U.keysMap[x]=x;break}}}var Vt=(v,x)=>{switch(x){case 4:return function(L){return this.fromWireType(W[L>>>2>>>0])};case 8:return function(L){return this.fromWireType(F[L>>>3>>>0])};default:throw new TypeError(`invalid float width (${x}): ${v}`)}},dn=function(v,x,L){v>>>=0,x>>>=0,L>>>=0,x=ye(x),pe(v,{name:x,fromWireType:U=>U,toWireType:(U,H)=>H,readValueFromPointer:Vt(x,L),destructorFunction:null})};function _i(v,x,L,U,H,J,ee,Q){v>>>=0,L>>>=0,U>>>=0,H>>>=0,J>>>=0;var de=Le(x,L);v=ye(v),v=gt(v),H=P(U,H,ee),Ne(v,function(){te(`Cannot call ${v} due to unbound types`,de)},x-1),he([],de,ge=>{var xe=[ge[0],null].concat(ge.slice(1));return na(v,Ke(v,xe,null,H,J,ee),x-1),[]})}var on=function(v,x,L,U,H){v>>>=0,x>>>=0,L>>>=0,x=ye(x);const J=U===0;let ee=de=>de;if(J){var Q=32-8*L;ee=de=>de<<Q>>>Q,H=ee(H)}pe(v,{name:x,fromWireType:ee,toWireType:(de,ge)=>ge,readValueFromPointer:Te(x,L,U!==0),destructorFunction:null})},vi=(v,x,L)=>{const U=(H,J)=>{let ee=0;return{next(){if(ee>=H)return{done:!0};const Q=ee;return ee++,{value:J(Q),done:!1}},[Symbol.iterator](){return this}}};v[Symbol.iterator]||(v[Symbol.iterator]=function(){const H=this[x]();return U(H,J=>this[L](J))})},qi=function(v,x,L,U){v>>>=0,x>>>=0,L>>>=0,U>>>=0,L=ye(L),U=ye(U),he([],[v,x],H=>{const J=H[0];return vi(J.registeredClass.instancePrototype,L,U),[]})};function ia(v,x,L){v>>>=0,L>>>=0;var U=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],H=U[x];function J(ee){var Q=A[ee>>>2>>>0],de=A[ee+4>>>2>>>0];return new H(y.buffer,de,Q)}L=ye(L),pe(v,{name:L,fromWireType:J,readValueFromPointer:J},{ignoreDuplicateRegistrations:!0})}var mh=Object.assign({optional:!0},Ze);function gh(v,x){v>>>=0,pe(v,mh)}var _h=(v,x,L,U)=>{if(L>>>=0,!(U>0))return 0;for(var H=L,J=L+U-1,ee=0;ee<v.length;++ee){var Q=v.codePointAt(ee);if(Q<=127){if(L>=J)break;x[L++>>>0]=Q}else if(Q<=2047){if(L+1>=J)break;x[L++>>>0]=192|Q>>6,x[L++>>>0]=128|Q&63}else if(Q<=65535){if(L+2>=J)break;x[L++>>>0]=224|Q>>12,x[L++>>>0]=128|Q>>6&63,x[L++>>>0]=128|Q&63}else{if(L+3>=J)break;x[L++>>>0]=240|Q>>18,x[L++>>>0]=128|Q>>12&63,x[L++>>>0]=128|Q>>6&63,x[L++>>>0]=128|Q&63,ee++}}return x[L>>>0]=0,L-H},vh=(v,x,L)=>_h(v,R,x,L),xh=v=>{for(var x=0,L=0;L<v.length;++L){var U=v.charCodeAt(L);U<=127?x++:U<=2047?x+=2:U>=55296&&U<=57343?(x+=4,++L):x+=3}return x},Bc=globalThis.TextDecoder&&new TextDecoder,kc=(v,x,L,U)=>{var H=x+L;if(U)return H;for(;v[x]&&!(x>=H);)++x;return x},Mh=(v,x=0,L,U)=>{x>>>=0;var H=kc(v,x,L,U);if(H-x>16&&v.buffer&&Bc)return Bc.decode(v.subarray(x,H));for(var J="";x<H;){var ee=v[x++];if(!(ee&128)){J+=String.fromCharCode(ee);continue}var Q=v[x++]&63;if((ee&224)==192){J+=String.fromCharCode((ee&31)<<6|Q);continue}var de=v[x++]&63;if((ee&240)==224?ee=(ee&15)<<12|Q<<6|de:ee=(ee&7)<<18|Q<<12|de<<6|v[x++]&63,ee<65536)J+=String.fromCharCode(ee);else{var ge=ee-65536;J+=String.fromCharCode(55296|ge>>10,56320|ge&1023)}}return J},Sh=(v,x,L)=>(v>>>=0,v?Mh(R,v,x,L):"");function yh(v,x){v>>>=0,x>>>=0,x=ye(x),pe(v,{name:x,fromWireType(L){var U=A[L>>>2>>>0],H=L+4,J;return J=Sh(H,U,!0),Yi(L),J},toWireType(L,U){U instanceof ArrayBuffer&&(U=new Uint8Array(U));var H,J=typeof U=="string";J||ArrayBuffer.isView(U)&&U.BYTES_PER_ELEMENT==1||we("Cannot pass non-string to std::string"),J?H=xh(U):H=U.length;var ee=mo(4+H+1),Q=ee+4;return A[ee>>>2>>>0]=H,J?vh(U,Q,H+1):R.set(U,Q>>>0),L!==null&&L.push(Yi,ee),ee},readValueFromPointer:mt,destructorFunction(L){Yi(L)}})}var zc=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,bh=(v,x,L)=>{var U=v>>>1,H=kc(D,U,x/2,L);if(H-U>16&&zc)return zc.decode(D.subarray(U>>>0,H>>>0));for(var J="",ee=U;ee<H;++ee){var Q=D[ee>>>0];J+=String.fromCharCode(Q)}return J},Eh=(v,x,L)=>{if(L??(L=2147483647),L<2)return 0;L-=2;for(var U=x,H=L<v.length*2?L/2:v.length,J=0;J<H;++J){var ee=v.charCodeAt(J);T[x>>>1>>>0]=ee,x+=2}return T[x>>>1>>>0]=0,x-U},wh=v=>v.length*2,Th=(v,x,L)=>{for(var U="",H=v>>>2,J=0;!(J>=x/4);J++){var ee=A[H+J>>>0];if(!ee&&!L)break;U+=String.fromCodePoint(ee)}return U},Ah=(v,x,L)=>{if(x>>>=0,L??(L=2147483647),L<4)return 0;for(var U=x,H=U+L-4,J=0;J<v.length;++J){var ee=v.codePointAt(J);if(ee>65535&&J++,S[x>>>2>>>0]=ee,x+=4,x+4>H)break}return S[x>>>2>>>0]=0,x-U},Ch=v=>{for(var x=0,L=0;L<v.length;++L){var U=v.codePointAt(L);U>65535&&L++,x+=4}return x};function Rh(v,x,L){v>>>=0,x>>>=0,L>>>=0,L=ye(L);var U,H,J;x===2?(U=bh,H=Eh,J=wh):(U=Th,H=Ah,J=Ch),pe(v,{name:L,fromWireType:ee=>{var Q=A[ee>>>2>>>0],de=U(ee+4,Q*x,!0);return Yi(ee),de},toWireType:(ee,Q)=>{typeof Q!="string"&&we(`Cannot pass non-string to C++ string type ${L}`);var de=J(Q),ge=mo(4+de+x);return A[ge>>>2>>>0]=de/x,H(Q,ge+4,de+x),ee!==null&&ee.push(Yi,ge),ge},readValueFromPointer:mt,destructorFunction(ee){Yi(ee)}})}function Ph(v,x,L,U,H,J){v>>>=0,x>>>=0,L>>>=0,U>>>=0,H>>>=0,J>>>=0,Nt[v]={name:ye(x),rawConstructor:P(L,U),rawDestructor:P(H,J),fields:[]}}function Dh(v,x,L,U,H,J,ee,Q,de,ge){v>>>=0,x>>>=0,L>>>=0,U>>>=0,H>>>=0,J>>>=0,ee>>>=0,Q>>>=0,de>>>=0,ge>>>=0,Nt[v].fields.push({fieldName:ye(x),getterReturnType:L,getter:P(U,H),getterContext:J,setterArgumentType:ee,setter:P(Q,de),setterContext:ge})}var Lh=function(v,x){v>>>=0,x>>>=0,x=ye(x),pe(v,{isVoid:!0,name:x,fromWireType:()=>{},toWireType:(L,U)=>{}})};function Ih(v,x){v>>>=0,x>>>=0,v=Et.toValue(v),x=Et.toValue(x),v.set(x)}var ho=[],Fh=v=>{var x=ho.length;return ho.push(v),x},Uh=(v,x)=>{for(var L=new Array(v),U=0;U<v;++U)L[U]=gi(A[x+U*4>>>2>>>0],`parameter ${U}`);return L},Nh=(v,x,L)=>{var U=[],H=v(U,L);return U.length&&(A[x>>>2>>>0]=Et.toHandle(U)),H},Oh={},Vc=v=>{var x=Oh[v];return x===void 0?ye(v):x},Bh=function(v,x,L){x>>>=0;var U=8,[H,...J]=Uh(v,x),ee=H.toWireType.bind(H),Q=J.map(be=>be.readValueFromPointer.bind(be));v--;var de=new Array(v),ge=(be,Oe,Ge,qe)=>{for(var et=0,at=0;at<v;++at)de[at]=Q[at](qe+et),et+=U;var ft;switch(L){case 0:ft=Et.toValue(be).apply(null,de);break;case 2:ft=Reflect.construct(Et.toValue(be),de);break;case 3:ft=de[0];break;case 1:ft=Et.toValue(be)[Vc(Oe)](...de);break}return Nh(ee,Ge,ft)},xe=`methodCaller<(${J.map(be=>be.name)}) => ${H.name}>`;return Fh(rt(xe,ge))};function kh(v,x){return v>>>=0,x>>>=0,v=Et.toValue(v),x=Et.toValue(x),v==x}function zh(v,x){return v>>>=0,x>>>=0,v=Et.toValue(v),x=Et.toValue(x),Et.toHandle(v[x])}function Vh(v){v>>>=0,v>9&&(Bt[v+1]+=1)}function Gh(v,x,L,U,H){return v>>>=0,x>>>=0,L>>>=0,U>>>=0,H>>>=0,ho[v](x,L,U,H)}function Hh(v){return v>>>=0,Et.toHandle(Vc(v))}function Wh(){return Et.toHandle({})}function Xh(v){v>>>=0;var x=Et.toValue(v);Mt(x),Lt(v)}function $h(v,x,L){v>>>=0,x>>>=0,L>>>=0,v=Et.toValue(v),x=Et.toValue(x),L=Et.toValue(L),v[x]=L}var qh=()=>4294901760,Yh=(v,x)=>Math.ceil(v/x)*x,jh=v=>{var x=ra.buffer.byteLength,L=(v-x+65535)/65536|0;try{return ra.grow(L),z(),1}catch{}};function Zh(v){v>>>=0;var x=R.length,L=qh();if(v>L)return!1;for(var U=1;U<=4;U*=2){var H=x*(1+.2/U);H=Math.min(H,v+100663296);var J=Math.min(L,Yh(Math.max(v,H),65536)),ee=jh(J);if(ee)return!0}return!1}var Kh=(v,x)=>{if(ur)for(var L=v;L<v+x;L++){var U=Ir(L);U&&ur.set(U,L)}},ur,Jh=v=>(ur||(ur=new WeakMap,Kh(0,Ss.length)),ur.get(v)||0),fo=[],Qh=()=>fo.length?fo.pop():Ss.grow(1),po=(v,x)=>Ss.set(v,x),Gc=v=>{const x=v.length;return[x%128|128,x>>7,...v]},ef={i:127,p:127,j:126,f:125,d:124,e:111},Hc=v=>Gc(Array.from(v,x=>{var L=ef[x];return L})),tf=(v,x)=>{var L=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Gc([1,96,...Hc(x.slice(1)),...Hc(x[0]==="v"?"":x[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),U=new WebAssembly.Module(L),H=new WebAssembly.Instance(U,{e:{f:v}}),J=H.exports.f;return J},Wc=(v,x)=>{var L=Jh(v);if(L)return L;var U=Qh();try{po(U,v)}catch(J){if(!(J instanceof TypeError))throw J;var H=tf(v,x);po(U,H)}return ur.set(v,U),U},Xc=v=>{ur.delete(Ir(v)),po(v,null),fo.push(v)};if(oe(),lo(),t.noExitRuntime&&t.noExitRuntime,t.print&&t.print,t.printErr&&(_=t.printErr),t.wasmBinary&&(m=t.wasmBinary),t.arguments&&t.arguments,t.thisProgram&&t.thisProgram,t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Wc,t.removeFunction=Xc;var $c,mo,Yi,ra,Ss;function nf(v){$c=v.L,mo=v.N,Yi=v.O,ra=v.J,Ss=v.M}var rf={q:It,C:$,l:ce,x:We,F:$e,i:ne,k:dt,a:Qe,I:Ot,D:Dn,A:Jn,z:$i,w:dn,c:_i,j:on,n:qi,d:ia,o:gh,E:yh,s:Rh,m:Ph,h:Dh,G:Lh,r:Ih,g:Bh,b:Lt,p:kh,H:zh,y:Vh,f:Gh,t:Hh,u:Wh,e:Xh,v:$h,B:Zh};function sf(v){v=Object.assign({},v);var x=U=>H=>U(H)>>>0,L=U=>()=>U()>>>0;return v.L=x(v.L),v.N=x(v.N),v._emscripten_stack_alloc=x(v._emscripten_stack_alloc),v.emscripten_stack_get_current=L(v.emscripten_stack_get_current),v}function af(){k();function v(){var x;t.calledRun=!0,!d&&(Y(),M==null||M(t),(x=t.onRuntimeInitialized)==null||x.call(t),ie())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),v()},1)):v()}var dr;return dr=await me(),af(),G?e=t:e=new Promise((v,x)=>{M=v,E=x}),e}let Kl=null,Jo=null;function Lx(i){Kl=i}async function ah(){return Jo||(Jo=(async()=>{const e=await Dx(Kl?{locateFile:()=>Kl}:void 0);return e.setup(),e})()),Jo}function Ix(i,e,t,n,r=1,s=1e4){const a=new Map,o=[],c=[];let l=0;const f=p=>{const u=i.getX(p)*r,g=i.getY(p)*r,_=i.getZ(p)*r,m=`${Math.round(u*s)},${Math.round(g*s)},${Math.round(_*s)}`;let d=a.get(m);return d===void 0&&(d=o.length/3,a.set(m,d),o.push(u,g,_)),d};for(let p=0;p<n;p++){const u=t+p,g=e?e.getX(u*3):u*3,_=e?e.getX(u*3+1):u*3+1,m=e?e.getX(u*3+2):u*3+2,d=f(g),h=f(_),M=f(m);if(d===h||h===M||M===d)continue;const E=o[d*3],y=o[d*3+1],R=o[d*3+2],T=o[h*3],D=o[h*3+1],S=o[h*3+2],A=o[M*3],W=o[M*3+1],F=o[M*3+2],I=T-E,V=D-y,G=S-R,z=A-E,k=W-y,Y=F-R,ie=V*Y-G*k,re=G*z-I*Y,fe=I*k-V*z;ie*ie+re*re+fe*fe<1e-16||(l+=E*(D*F-S*W)-y*(T*F-S*A)+R*(T*W-D*A),c.push(d,h,M))}if(l<0)for(let p=0;p<c.length;p+=3){const u=c[p+1];c[p+1]=c[p+2],c[p+2]=u}return{vertProperties:new Float32Array(o),triVerts:new Uint32Array(c)}}function Fx(i,e,t,n=1){const r=new Map,s=[],a=new Int32Array(t*3),o=[],c=u=>{const g=i.getX(u)*n,_=i.getY(u)*n,m=i.getZ(u)*n,d=`${Math.round(g*1e4)},${Math.round(_*1e4)},${Math.round(m*1e4)}`;let h=r.get(d);return h===void 0&&(h=s.length/3,r.set(d,h),s.push(g,_,m),o.push([])),h};let l=0;for(let u=0;u<t;u++){const g=e?e.getX(u*3):u*3,_=e?e.getX(u*3+1):u*3+1,m=e?e.getX(u*3+2):u*3+2,d=c(g),h=c(_),M=c(m);d===h||h===M||M===d||(a[l*3]=d,a[l*3+1]=h,a[l*3+2]=M,o[d].push(l),o[h].push(l),o[M].push(l),l++)}const f=new Uint8Array(l),p=[];for(let u=0;u<l;u++){if(f[u])continue;const g=[],_=[u];for(f[u]=1;_.length>0;){const E=_.pop();g.push(E);for(let y=0;y<3;y++){const R=o[a[E*3+y]];for(let T=0;T<R.length;T++){const D=R[T];f[D]||(f[D]=1,_.push(D))}}}const m=new Map,d=[],h=[];let M=0;for(let E=0;E<g.length;E++){const y=g[E],R=[0,0,0];for(let ie=0;ie<3;ie++){const re=a[y*3+ie];let fe=m.get(re);fe===void 0&&(fe=d.length/3,m.set(re,fe),d.push(s[re*3],s[re*3+1],s[re*3+2])),R[ie]=fe}const[T,D,S]=R,A=d[T*3],W=d[T*3+1],F=d[T*3+2],I=d[D*3],V=d[D*3+1],G=d[D*3+2],z=d[S*3],k=d[S*3+1],Y=d[S*3+2];M+=A*(V*Y-G*k)-W*(I*Y-G*z)+F*(I*k-V*z),h.push(T,D,S)}if(M<0)for(let E=0;E<h.length;E+=3){const y=h[E+1];h[E+1]=h[E+2],h[E+2]=y}p.push({vertProperties:new Float32Array(d),triVerts:new Uint32Array(h)})}return p}async function Ux(i,e={}){var h;const{scale:t=1}=e,n=i.getAttribute("position");if(!n)return{geometry:i,fused:!1,reason:"missing-position"};const r=i.getIndex(),s=Math.floor(r?r.count/3:n.count/3);if(s===0)return{geometry:i,fused:!1,reason:"empty"};let a=null;const o=(h=i.userData)==null?void 0:h.partRanges;if(Array.isArray(o)&&o.length>0&&o.reduce((E,y)=>E+y.triCount,0)===s){if(o.length===1)return{geometry:i,fused:!1,reason:"single-part"};a=o.map(E=>({type:"range",startTri:E.startTri,triCount:E.triCount}))}let c=null;if(!a){if(c=Fx(n,r,s,t),c.length<=1)return{geometry:i,fused:!1,reason:"single-component"};a=c.map(M=>({type:"data",data:M}))}const l=performance.now(),f=await ah(),{Manifold:p,Mesh:u}=f,g=M=>{const E=M.type==="range"?[1e4,1e5]:[null];let y=null;for(const R of E){const T=M.type==="range"?Ix(n,r,M.startTri,M.triCount,t,R):M.data;if(y=T,T.triVerts.length===0)return{manifold:null,data:T};try{const D=new u({numProp:3,vertProperties:T.vertProperties,triVerts:T.triVerts});D.merge();const S=new p(D);if(S.status()==="NoError"&&S.numTri()>0)return{manifold:S,data:T};S.delete()}catch{}}return{manifold:null,data:y}},_=[],m=[];let d=null;try{for(const S of a){const{manifold:A,data:W}=g(S);A?_.push(A):W&&W.triVerts.length>0&&m.push(W)}if(_.length<=1)return{geometry:i,fused:!1,reason:"insufficient-manifold-parts"};if(d=p.union(_),d.status()!=="NoError"||d.numTri()===0)throw new Error(`Boolean union failed (${d.status()})`);const M=d.getMesh(),E=new Float32Array(M.vertProperties.length);E.set(M.vertProperties);const y=new Uint32Array(M.triVerts.length);y.set(M.triVerts);let R=E,T=y;if(m.length>0){let S=E.length/3,A=y.length;for(const I of m)S+=I.vertProperties.length/3,A+=I.triVerts.length;R=new Float32Array(S*3),T=new Uint32Array(A),R.set(E,0),T.set(y,0);let W=E.length/3,F=y.length;for(const I of m){R.set(I.vertProperties,W*3);for(let V=0;V<I.triVerts.length;V++)T[F+V]=I.triVerts[V]+W;W+=I.vertProperties.length/3,F+=I.triVerts.length}}const D=new jt;return D.setAttribute("position",new cn(R,3)),D.setIndex(new cn(T,1)),D.computeVertexNormals(),D.computeBoundingBox(),D.computeBoundingSphere(),{geometry:D,fused:!0,partial:m.length>0,inputParts:_.length,fallbackParts:m.length,outputTriCount:T.length/3,outputGenus:m.length===0?d.genus():null,elapsedMs:performance.now()-l}}catch(M){return console.warn("[Ring Foundry] Manifold boolean union skipped, exporting original mesh:",M),{geometry:i,fused:!1,reason:(M==null?void 0:M.message)||"union-error"}}finally{for(const M of _)try{M.delete()}catch{}if(d)try{d.delete()}catch{}}}Lx(Ax);const Nx="2.1.3",oh="1222ca5",Ox="2026-12-24",Jl=`v${Nx}`,La=`${Jl} (${oh})`,Ni={bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5},Kr={widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4},lh={bell:"Flared trumpet pouring cup, waisted neck, and curved oval gate hugging the shank (matches jeweler casting sprues).",cone:"Classic straight conical taper from pouring cup to ring shank — fast and simple to pack.",fan:"Thin wide fishtail ribbon gate — feeds wide bands evenly and files off cleanly.",ybranch:"Shared pouring cup splitting into two angled feeder arms — great for heavy signet rings.",cylinder:"Non-tapered solid straight cylinder sprue — uniform diameter end-to-end for custom gating or resin/wax treeing."},C={mode:"creator",creator:{useCustomDiameter:!1,usSize:9,customDiameterMm:18.95,alloyId:"silver925",shrinkagePct:1.8,profile:"comfort",bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5,signetShape:"oval",signetFaceWidthMm:12,signetTopThicknessMm:4.4,patternMode:"full",printOrientation:"flat",includeSprue:!1,includeVents:!1,sprueStyle:"cylinder",autoSprueDiameter:!0,sprueDiameterMm:Tc(Ni.bandWidthMm,Ni.bottomTaperPct),sprueLengthMm:14},pendant:{shape:"coin",profile:"flat_bevel",bailStyle:"solid_tab",bailHoleDiamMm:3.6,bailRotate90:!1,widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4,alloyId:"silver925",shrinkagePct:1.8,includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueDiameterMm:2,sprueLengthMm:14,printOrientation:"flat",includeVents:!1},flask:{shape:"rect",lengthIn:4.25,widthIn:2.75,diameterIn:2.5,rotated:!1,safeMarginMm:12,showFlask:!0},viewer:{files:[],activeFileId:null,scaleMode:"deform",scaleFactor:1,deform:{forcedBoreAxis:"auto",showBoreGuide:!0,sizeTouched:!1,targetUsSize:9,shrinkPct:0,widthScalePct:100,wallDeltaMm:0,bottomTaperPct:0,flipTopBottom:!1,comfortFitMm:0,draftDeg:0},includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueSide:"-y",sprueDiameterMm:2,sprueLengthMm:14,sprueEmbedMm:1.2,standOnSprueBase:!0,includeVents:!1,clipAxis:"off",clipFraction:.5,caliperActive:!1,caliperPoints:[],lastCaliperMm:null},viewport:{materialPreset:"flat",pullAxis:"z",wireframe:!1,showPartingPlane:!1,showGrid:!0}},q=i=>document.getElementById(i),b={workspace:q("workspace"),mobileExpand3dBtn:q("mobile-expand-3d-btn"),mobileDrawerTabs:q("mobile-drawer-tabs"),tabCreator:q("tab-creator"),tabPendant:q("tab-pendant"),tabViewer:q("tab-viewer"),loadedCountBadge:q("loaded-count-badge"),panelCreator:q("panel-creator"),panelPendant:q("panel-pendant"),panelViewer:q("panel-viewer"),globalStlInput:q("global-stl-input"),viewerStlInput:q("viewer-stl-input"),emptyStlInput:q("empty-stl-input"),headerExportBtn:q("header-export-btn"),noSprueModal:q("nosprue-modal"),noSprueAddBtn:q("nosprue-add-btn"),noSprueExportAnywayBtn:q("nosprue-export-anyway-btn"),noSprueCancelBtn:q("nosprue-cancel-btn"),channelSwitchModal:q("channel-switch-modal"),channelCancelBtn:q("channel-cancel-btn"),customDiamToggle:q("custom-diam-toggle"),usSizeControls:q("us-size-controls"),customDiamControls:q("custom-diam-controls"),usSizeSlider:q("us-size-slider"),usSizeReadout:q("us-size-readout"),customDiamInput:q("custom-diam-input"),convDiam:q("conv-diam"),convEu:q("conv-eu"),convUk:q("conv-uk"),printedDiamBadge:q("printed-diam-badge"),alloyPreset:q("alloy-preset"),shrinkageSlider:q("shrinkage-slider"),shrinkageReadout:q("shrinkage-readout"),alloyNote:q("alloy-note"),profileGrid:q("profile-grid"),profileDesc:q("profile-desc"),signetOptions:q("signet-options"),signetShapeGrid:q("signet-shape-grid"),signetShapeDesc:q("signet-shape-desc"),signetFaceWidth:q("signet-face-width"),signetFaceWidthVal:q("signet-face-width-val"),signetTopThick:q("signet-top-thick"),signetTopThickVal:q("signet-top-thick-val"),bandWidth:q("band-width"),bandWidthVal:q("band-width-val"),bottomTaper:q("bottom-taper"),bottomTaperVal:q("bottom-taper-val"),wallThick:q("wall-thick"),wallThickVal:q("wall-thick-val"),thinWallWarn:q("thin-wall-warn"),comfortFit:q("comfort-fit"),comfortFitVal:q("comfort-fit-val"),edgeRound:q("edge-round"),edgeRoundVal:q("edge-round-val"),draftAngle:q("draft-angle"),draftAngleVal:q("draft-angle-val"),resetDimsBtn:q("reset-dims-btn"),patternModeGroup:q("pattern-mode-group"),splitModeHint:q("split-mode-hint"),orientationGroup:q("orientation-group"),orientationHint:q("orientation-hint"),includeSprue:q("include-sprue"),includeVents:q("include-vents"),sprueOptions:q("sprue-options"),creatorSprueStyle:q("creator-sprue-style"),creatorSprueDesc:q("creator-sprue-desc"),sprueAutoDiam:q("sprue-auto-diam"),sprueDiam:q("sprue-diam"),sprueDiamVal:q("sprue-diam-val"),sprueLen:q("sprue-len"),sprueLenVal:q("sprue-len-val"),creatorExportBtn:q("creator-export-btn"),sendToViewerBtn:q("send-to-viewer-btn"),exportFilenamePreview:q("export-filename-preview"),pendantShapeGrid:q("pendant-shape-grid"),pendantShapeDesc:q("pendant-shape-desc"),pendantProfileGrid:q("pendant-profile-grid"),pendantProfileDesc:q("pendant-profile-desc"),pendantBailGroup:q("pendant-bail-group"),pendantBailDesc:q("pendant-bail-desc"),pendantBailSizeWrap:q("pendant-bail-size-wrap"),pendantBailHole:q("pendant-bail-hole"),pendantBailHoleVal:q("pendant-bail-hole-val"),pendantBailRotate90:q("pendant-bail-rotate90"),pendantResetDimsBtn:q("pendant-reset-dims-btn"),pendantWidth:q("pendant-width"),pendantWidthVal:q("pendant-width-val"),pendantHeight:q("pendant-height"),pendantHeightVal:q("pendant-height-val"),pendantThick:q("pendant-thick"),pendantThickVal:q("pendant-thick-val"),pendantThinWarn:q("pendant-thin-warn"),pendantBevel:q("pendant-bevel"),pendantBevelVal:q("pendant-bevel-val"),pendantDraft:q("pendant-draft"),pendantDraftVal:q("pendant-draft-val"),pendantAlloyPreset:q("pendant-alloy-preset"),pendantShrinkSlider:q("pendant-shrink-slider"),pendantShrinkVal:q("pendant-shrink-val"),pendantIncludeSprue:q("pendant-include-sprue"),pendantSprueOptions:q("pendant-sprue-options"),pendantSprueStyle:q("pendant-sprue-style"),pendantSprueDiam:q("pendant-sprue-diam"),pendantSprueDiamVal:q("pendant-sprue-diam-val"),pendantSprueLen:q("pendant-sprue-len"),pendantSprueLenVal:q("pendant-sprue-len-val"),pendantSprueUpright:q("pendant-sprue-upright"),pendantIncludeVents:q("pendant-include-vents"),pendantExportBtn:q("pendant-export-btn"),pendantToViewerBtn:q("pendant-to-viewer-btn"),pendantFilenamePreview:q("pendant-filename-preview"),stlDropBox:q("stl-drop-box"),stlFileList:q("stl-file-list"),caliperToggleBtn:q("caliper-toggle-btn"),caliperResult:q("caliper-result"),caliperDistMm:q("caliper-dist-mm"),caliperUsSize:q("caliper-us-size"),caliperClearBtn:q("caliper-clear-btn"),caliperBanner:q("caliper-banner"),clipAxisGroup:q("clip-axis-group"),clipSliderWrap:q("clip-slider-wrap"),clipSlider:q("clip-slider"),clipVal:q("clip-val"),viewerRotateGroup:q("viewer-rotate-group"),viewerLayFlatBtn:q("viewer-lay-flat-btn"),viewerStandUpBtn:q("viewer-stand-up-btn"),viewerResetAdjBtn:q("viewer-reset-adj-btn"),scaleModeGroup:q("scale-mode-group"),scaleDeformPanel:q("scale-deform-panel"),scalePercentPanel:q("scale-percent-panel"),boreDetectedVal:q("bore-detected-val"),boreAxisGroup:q("bore-axis-group"),showBoreGuide:q("show-bore-guide"),deformUsSize:q("deform-us-size"),deformUsVal:q("deform-us-val"),deformShrinkPct:q("deform-shrink-pct"),deformShrinkVal:q("deform-shrink-val"),deformWidthPct:q("deform-width-pct"),deformWidthVal:q("deform-width-val"),deformWallMm:q("deform-wall-mm"),deformWallVal:q("deform-wall-val"),deformTaperPct:q("deform-taper-pct"),deformTaperVal:q("deform-taper-val"),deformFlipTop:q("deform-flip-top"),deformComfortMm:q("deform-comfort-mm"),deformComfortVal:q("deform-comfort-val"),deformDraftDeg:q("deform-draft-deg"),deformDraftVal:q("deform-draft-val"),viewerScaleSlider:q("viewer-scale-slider"),viewerScaleVal:q("viewer-scale-val"),viewerSprueDetectedBanner:q("viewer-sprue-detected-banner"),viewerSprueDetectedMsg:q("viewer-sprue-detected-msg"),viewerSprueOverride:q("viewer-sprue-override"),viewerSprueToggleRow:q("viewer-sprue-toggle-row"),viewerIncludeSprue:q("viewer-include-sprue"),viewerSprueOptions:q("viewer-sprue-options"),viewerSprueStyle:q("viewer-sprue-style"),viewerSprueDesc:q("viewer-sprue-desc"),viewerSprueSideGroup:q("viewer-sprue-side-group"),viewerSprueDiam:q("viewer-sprue-diam"),viewerSprueDiamVal:q("viewer-sprue-diam-val"),viewerSprueLen:q("viewer-sprue-len"),viewerSprueLenVal:q("viewer-sprue-len-val"),viewerSprueEmbed:q("viewer-sprue-embed"),viewerSprueEmbedVal:q("viewer-sprue-embed-val"),viewerStandOnSprue:q("viewer-stand-on-sprue"),viewerIncludeVents:q("viewer-include-vents"),viewerExportBtn:q("viewer-export-btn"),viewportWrap:q("viewport-wrap"),viewport:q("viewport"),navLegend:q("nav-legend"),navLegendText:q("nav-legend-text"),navLegendClose:q("nav-legend-close"),qnavZoomIn:q("qnav-zoom-in"),qnavZoomOut:q("qnav-zoom-out"),qnavCenter:q("qnav-center"),qnavSpin:q("qnav-spin"),qnavHelp:q("qnav-help"),dragOverlay:q("drag-overlay"),draftLegend:q("draft-legend"),pullAxisGroup:q("pull-axis-group"),viewerEmptyState:q("viewer-empty-state"),loadPatternIntoViewer:q("load-pattern-into-viewer"),materialGroup:q("material-group"),toggleWireframe:q("toggle-wireframe"),toggleParting:q("toggle-parting"),toggleFlask:q("toggle-flask"),toggleGrid:q("toggle-grid"),cameraGroup:q("camera-group"),flaskFitBadge:q("flask-fit-badge"),flaskShapeGroup:q("flask-shape-group"),flaskRectInputs:q("flask-rect-inputs"),flaskRoundInputs:q("flask-round-inputs"),flaskLenIn:q("flask-len-in"),flaskWidIn:q("flask-wid-in"),flaskDiamIn:q("flask-diam-in"),flaskDiamMmVal:q("flask-diam-mm-val"),flaskMmReadout:q("flask-mm-readout"),flaskRotateBtn:q("flask-rotate-btn"),activeSourceBadge:q("active-source-badge"),statX:q("stat-x"),statY:q("stat-y"),statZ:q("stat-z"),statVol:q("stat-vol"),statTris:q("stat-tris"),statNormals:q("stat-normals"),weightNote:q("weight-note"),weightPieceCol:q("weight-piece-col"),weightTbody:q("weight-tbody"),foundryChecklist:q("foundry-checklist")},ei=new kd,Mn=new Zn(40,1,.1,2e3);Mn.position.set(34,30,38);const Nn=new Hv({antialias:!0,alpha:!0});Nn.setPixelRatio(Math.min(window.devicePixelRatio,2));Nn.toneMapping=nc;Nn.toneMappingExposure=1.15;Nn.localClippingEnabled=!0;b.viewport.appendChild(Nn.domElement);const Bx=new $l(Nn),vd=Bx.fromScene(new rx,.04).texture;ei.environment=null;const za=new Hp(14477045,2501690,.45);ei.add(za);const Gs=new bc(16774890,1.85);Gs.position.set(45,70,50);ei.add(Gs);const Hs=new bc(12177653,.85);Hs.position.set(-55,25,-40);ei.add(Hs);const Ws=new bc(16172924,.65);Ws.position.set(0,-35,-50);ei.add(Ws);const Cc=()=>window.matchMedia("(max-width: 900px)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0,Ct=new Xv(Mn,Nn.domElement);Ct.enableDamping=!0;Ct.dampingFactor=.08;Ct.rotateSpeed=Cc()?.72:.9;Ct.zoomSpeed=.95;Ct.panSpeed=.85;Ct.enablePan=!Cc();Ct.zoomToCursor=!1;Ct.minDistance=8;Ct.maxDistance=400;Ct.autoRotate=!1;Ct.autoRotateSpeed=2;Ct.touches={ONE:rr.ROTATE,TWO:rr.DOLLY_PAN};Ct.target.set(0,3,0);let ja=!1;function ks(){const i=C.viewport.materialPreset==="draft",e=!ja&&!i,t=Cc();Ct.enablePan=!t,Ct.rotateSpeed=t?.72:.9,b.navLegend.classList.toggle("hidden",!e),b.qnavHelp.classList.toggle("hidden",!ja||i),b.navLegendText.textContent=t?"1-finger: Rotate · 2-finger pinch: Zoom · Double-tap: Center":"Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Double-click: Center"}const Rc=new Vi,kx=new Yd(140,14,4937064,2633533),ch=new Yd(140,140,2106931,1843242);ch.position.y=-.02;Rc.add(kx,ch);ei.add(Rc);const Ms=new Vi;Ms.rotation.x=-Math.PI/2;ei.add(Ms);const ri=new Vi;Ms.add(ri);function Va(){var f,p;for(;ri.children.length;){const u=ri.children.pop();(f=u.geometry)==null||f.dispose(),(p=u.material)==null||p.dispose()}ri.visible=C.flask.showFlask;const i=C.flask.safeMarginMm,e=C.flask.shape==="round";if(b.flaskRectInputs.classList.toggle("hidden",e),b.flaskRoundInputs.classList.toggle("hidden",!e),b.flaskRotateBtn.classList.toggle("hidden",e),e){const u=Math.max(25,(Number(C.flask.diameterIn)||2.5)*25.4),g=u*.5,_=Math.max(4,g-i),m=(h,M,E,y=!1)=>{const T=[];for(let W=0;W<=96;W++){const F=W/96*Math.PI*2;T.push(new O(Math.cos(F)*h,Math.sin(F)*h,M))}const D=new jt().setFromPoints(T),S=y?new Au({color:E,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Ar({color:E,transparent:!0,opacity:.92}),A=new js(D,S);return y&&A.computeLineDistances(),A};ri.add(m(g,.12,15051084,!1)),ri.add(m(_,.14,3458939,!0));const d=new Ht(new _c(_,72),new hi({color:3458939,transparent:!0,opacity:.04,side:Qt,depthWrite:!1}));d.position.z=.06,ri.add(d),b.flaskDiamMmVal.textContent=`${u.toFixed(1)} mm`,b.flaskMmReadout.textContent=`Ø ${u.toFixed(1)} mm (safe Ø ${(_*2).toFixed(1)} mm)`;return}const t=Math.max(25,(Number(C.flask.lengthIn)||4.25)*25.4),n=Math.max(25,(Number(C.flask.widthIn)||2.75)*25.4),r=C.flask.rotated?t:n,s=C.flask.rotated?n:t,a=(u,g,_,m,d=!1)=>{const h=u*.5,M=g*.5,E=[new O(-h,-M,_),new O(h,-M,_),new O(h,M,_),new O(-h,M,_),new O(-h,-M,_)],y=new jt().setFromPoints(E),R=d?new Au({color:m,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Ar({color:m,transparent:!0,opacity:.92}),T=new js(y,R);return d&&T.computeLineDistances(),T};ri.add(a(r,s,.12,15051084,!1));const o=Math.max(4,r-i*2),c=Math.max(4,s-i*2);ri.add(a(o,c,.14,3458939,!0));const l=new Ht(new vs(o,c),new hi({color:3458939,transparent:!0,opacity:.04,side:Qt,depthWrite:!1}));l.position.z=.06,ri.add(l),b.flaskMmReadout.textContent=`${r.toFixed(1)} × ${s.toFixed(1)} mm (${i} mm safe wall)`}const zn=new Vi;Ms.add(zn);const Ia=new Oi(new O(0,-1,0),1e3),ir=[],zx=new vs(60,60),Vx=new hi({color:15051084,transparent:!0,opacity:.16,side:Qt,depthWrite:!1}),si=new Ht(zx,Vx);si.visible=!1;Ms.add(si);const Ks=new Vi;ei.add(Ks);const xd={flat:new Bi({color:13358046,metalness:.08,roughness:.62,flatShading:!0,side:Qt}),satin:new Bi({color:15002095,metalness:.82,roughness:.36,envMapIntensity:.38,side:Qt}),silver:new Bi({color:15265008,metalness:.94,roughness:.17,side:Qt}),gold:new Bi({color:15713115,metalness:.95,roughness:.16,side:Qt}),bronze:new Bi({color:13207630,metalness:.91,roughness:.23,side:Qt}),pla:new Bi({color:5215689,metalness:.06,roughness:.52,side:Qt})},Za=Tx({pullAxis:new O(0,0,1),partingPlaneCoord:0,minDraftDeg:1.5});let us=null,ar=null,ns=null,ki=null,An=null,oi=null,tr=null,ai=null;const Qr=new Bi({color:15047500,metalness:.72,roughness:.28,side:Qt});function Gx(i){i==="flat"||i==="pla"?(ei.environment=null,za.intensity=.45,Gs.intensity=1.85,Hs.intensity=.85,Ws.intensity=.65):i==="satin"?(ei.environment=vd,za.intensity=.25,Gs.intensity=1.35,Hs.intensity=.55,Ws.intensity=.45):(ei.environment=vd,za.intensity=0,Gs.intensity=1.35,Hs.intensity=.55,Ws.intensity=.45);const e=i==="flat";Qr.flatShading!==e&&(Qr.flatShading=e,Qr.metalness=e?.12:.72,Qr.roughness=e?.58:.28,Qr.needsUpdate=!0)}function Hx(){const i=C.viewport.materialPreset;Gx(i);const e=i==="draft"?Za:xd[i]||xd.flat;return e.clippingPlanes=ir,e.needsUpdate=!0,e}function Gn(){return C.viewer.files.find(i=>i.id===C.viewer.activeFileId)||null}function uh(i){const e=C.viewer.deform;return!e.sizeTouched&&e.shrinkPct===0?i.innerDiameterMm:(e.sizeTouched?ro(e.targetUsSize):i.innerDiameterMm)*ta(e.shrinkPct)}function Js(){ns&&(ns.dispose(),ns=null);const i=Gn();if(!i||C.viewer.scaleMode!=="deform")return;const e=C.viewer.deform,t=uh(i.boreInfo);ns=Mx(i.geometry,i.boreInfo,{targetInnerDiamMm:t,widthScalePct:e.widthScalePct,wallDeltaMm:e.wallDeltaMm,bottomTaperPct:e.bottomTaperPct,comfortFitMm:e.comfortFitMm,draftDeg:e.draftDeg,flipTopBottom:e.flipTopBottom})}function is(){if(C.mode==="creator")return{geometry:us,scale:1};if(C.mode==="pendant")return{geometry:ar,scale:1};const i=Gn();return i?C.viewer.scaleMode==="deform"?(ns||Js(),{geometry:ns||i.geometry,scale:1}):{geometry:i.geometry,scale:C.viewer.scaleFactor}:{geometry:null,scale:1}}function Jt(i=!1){An&&(zn.remove(An),An=null),oi&&(zn.remove(oi),oi=null),ki&&(ki.dispose(),ki=null),ai&&(zn.remove(ai),ai.geometry.dispose(),ai.material.dispose(),ai=null),tr&&(zn.remove(tr),tr.geometry.dispose(),tr.material.dispose(),tr=null),zn.position.set(0,0,0),zn.quaternion.identity();const{geometry:e,scale:t}=is();if(b.viewerEmptyState.classList.toggle("hidden",!(C.mode==="viewer"&&!e)),!e){rs(null,1);return}const n=Hx();if(An=new Ht(e,n),An.scale.setScalar(t),zn.add(An),C.mode==="viewer"&&C.viewer.includeSprue){ki=sh(e,t,{attachSide:C.viewer.sprueSide,sprueStyle:C.viewer.sprueStyle,sprueDiameterMm:C.viewer.sprueDiameterMm,sprueLengthMm:C.viewer.sprueLengthMm,embedMm:C.viewer.sprueEmbedMm,includeVents:C.viewer.includeVents});const r=C.viewport.materialPreset==="draft"?Za:Qr;r.clippingPlanes=ir,r.needsUpdate=!0,oi=new Ht(ki,r),zn.add(oi),C.viewer.standOnSprueBase&&zn.quaternion.copy(Ac(C.viewer.sprueSide)),zn.updateMatrixWorld(!0);const s=new Wt().copy(Ms.matrixWorld).invert(),a=new Ai;for(const l of[An,oi]){l.geometry.computeBoundingBox();const f=l.geometry.boundingBox.clone(),p=new Wt().multiplyMatrices(s,l.matrixWorld);f.applyMatrix4(p),a.union(f)}const o=.5*(a.min.x+a.max.x),c=.5*(a.min.y+a.max.y);zn.position.set(-o,-c,-a.min.z)}if(C.viewport.wireframe){const r=new hi({color:724242,wireframe:!0,transparent:!0,opacity:.35,clippingPlanes:ir});ai=new Ht(e.clone(),r),ai.scale.setScalar(t*1.001),zn.add(ai)}if(C.mode==="viewer"&&C.viewer.scaleMode==="deform"&&C.viewer.deform.showBoreGuide){const r=Gn();if(r!=null&&r.boreInfo){const s=e.userData.boreCenter||r.boreInfo.center,a=e.userData.boreRadius||r.boreInfo.innerRadiusMm,{uVec:o,vVec:c}=r.boreInfo.basis,l=[],f=72;for(let g=0;g<f;g++){const _=g/f*Math.PI*2;l.push(s.clone().addScaledVector(o,Math.cos(_)*a).addScaledVector(c,Math.sin(_)*a))}const p=new jt().setFromPoints(l),u=new Ar({color:r.boreInfo.detected?3458939:15772984,transparent:!0,opacity:.85,depthTest:!1});tr=new Rp(p,u),tr.renderOrder=950,zn.add(tr)}}dh(e,t),Ql(),rs(e,t),i?es():hh()}function dh(i,e){i.computeBoundingBox();const t=i.boundingBox,n=(t.max.x-t.min.x)*e,r=(t.max.y-t.min.y)*e,s=(t.max.z-t.min.z)*e,a=Math.max(n,r,s,24),o=C.viewport.pullAxis;let c=new O(0,0,1),l=0;o==="z"?(c.set(0,0,1),l=C.mode==="creator"&&C.creator.patternMode!=="full"||C.mode==="pendant"&&C.pendant.profile!=="double_sided"?t.min.z:.5*(t.min.z+t.max.z),si.rotation.set(0,0,0),si.position.set(.5*(t.min.x+t.max.x)*e,.5*(t.min.y+t.max.y)*e,l*e)):o==="y"?(c.set(0,1,0),l=.5*(t.min.y+t.max.y),si.rotation.set(Math.PI/2,0,0),si.position.set(.5*(t.min.x+t.max.x)*e,l*e,.5*(t.min.z+t.max.z)*e)):(c.set(1,0,0),l=.5*(t.min.x+t.max.x),si.rotation.set(0,Math.PI/2,0),si.position.set(l*e,.5*(t.min.y+t.max.y)*e,.5*(t.min.z+t.max.z)*e)),si.scale.setScalar(a*1.45/60),si.visible=C.viewport.showPartingPlane,Za.uniforms.uPullAxis.value.copy(c),Za.uniforms.uPartingCoord.value=l}function Ql(){if(ir.length=0,C.mode==="viewer"&&C.viewer.clipAxis!=="off"&&An){const i=new Ai().setFromObject(An),e=C.viewer.clipFraction;if(C.viewer.clipAxis==="z"){const t=Er.lerp(i.min.y,i.max.y,e);Ia.set(new O(0,-1,0),t)}else if(C.viewer.clipAxis==="x"){const t=Er.lerp(i.min.x,i.max.x,e);Ia.set(new O(-1,0,0),t)}else if(C.viewer.clipAxis==="y"){const t=Er.lerp(i.max.z,i.min.z,e);Ia.set(new O(0,0,1),-t)}ir.push(Ia)}An&&(An.material.clippingPlanes=ir,An.material.needsUpdate=!0),oi&&(oi.material.clippingPlanes=ir,oi.material.needsUpdate=!0),ai&&(ai.material.clippingPlanes=ir,ai.material.needsUpdate=!0)}function Pc(){if(!An)return null;const i=new Ai().setFromObject(An);oi&&i.expandByObject(oi);const e=i.getBoundingSphere(new Rr),t=i.getSize(new O),n=i.getCenter(new O);return{worldBox:i,sphere:e,size:t,center:n}}function Ka(){const i=Ct.enableDamping;Ct.enableDamping=!1,Ct.update(),Ct.enableDamping=i}function hh(){const i=Pc();if(!i)return;const e=i.center.clone(),t=Mn.position.clone().sub(Ct.target);Ct.target.copy(e),Mn.position.copy(e).add(t),Ka()}function es(i="iso"){const e=Pc();if(!e)return;const{sphere:t,size:n,center:r}=e,s=window.matchMedia("(max-width: 900px)").matches,a=Math.max(t.radius,8),o=Er.degToRad(Mn.fov),c=2*Math.atan(Math.tan(o*.5)*Math.max(.4,Mn.aspect)),l=Math.min(o,c)*.5,f=s?2.45:1.75,p=Math.max(24,a/Math.sin(l)*f),u=r.clone();if(Ct.target.copy(u),i==="top")Mn.position.set(u.x,u.y+p,u.z+.01);else if(i==="front")Mn.position.set(u.x,u.y+Math.max(n.y,8)*.12,u.z+p);else if(i==="side")Mn.position.set(u.x+p,u.y+Math.max(n.y,8)*.12,u.z);else{const g=new O(-.23,.56,.8).normalize();Mn.position.copy(u).addScaledVector(g,p)}Ka()}function Md(i){const e=Pc();if(e){const r=Mn.position.clone().sub(Ct.target),s=Er.clamp(r.length()*i,Ct.minDistance,Ct.maxDistance);r.setLength(s),Ct.target.copy(e.center),Mn.position.copy(e.center).add(r),Ka();return}const t=Mn.position.clone().sub(Ct.target),n=Er.clamp(t.length()*i,Ct.minDistance,Ct.maxDistance);t.setLength(n),Mn.position.copy(Ct.target).add(t),Ka()}function Dc(){return C.creator.useCustomDiameter?Math.max(10,Math.min(32,Number(C.creator.customDiameterMm)||18.95)):ro(C.creator.usSize)}function Wx(){return Dc()*ta(C.creator.shrinkagePct)}function Lc(){const i=C.creator,e=Dc(),t=i.useCustomDiameter?`${e.toFixed(2)}mm`:`US${i.usSize}`,n=i.patternMode==="split_half"?"-half":i.patternMode==="split_pair"?"-splitpair":"",r=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"",s=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",a=i.profile==="signet"?`-${i.signetShape}`:"";return`ring-${i.profile}${a}-${t}${s}${n}${r}.stl`}function qt(i=!1){const e=C.creator,t=Dc(),n=Wx(),r=e.useCustomDiameter?ea(t):e.usSize;b.usSizeReadout.textContent=`US ${Ya(e.usSize)}`,b.convDiam.textContent=`${t.toFixed(2)} mm`,b.convEu.textContent=`${sx(t).toFixed(1)}`,b.convUk.textContent=ox(r),b.printedDiamBadge.textContent=`Print Ø ${n.toFixed(2)} mm`,b.shrinkageReadout.textContent=`${e.shrinkagePct.toFixed(1)}%`,b.bandWidthVal.textContent=`${e.bandWidthMm.toFixed(2)} mm`;const s=wc(e.bandWidthMm,e.bottomTaperPct);b.bottomTaperVal.textContent=e.bottomTaperPct>0?`${e.bottomTaperPct.toFixed(0)}% (${s.toFixed(2)} mm)`:`0% (${e.bandWidthMm.toFixed(2)} mm)`,b.wallThickVal.textContent=`${e.wallThicknessMm.toFixed(1)} mm`,b.thinWallWarn.classList.toggle("hidden",e.wallThicknessMm>=1.5),b.comfortFitVal.textContent=`${e.comfortFitMm.toFixed(2)} mm`,b.edgeRoundVal.textContent=`${e.edgeRoundingMm.toFixed(2)} mm`,b.draftAngleVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,b.signetFaceWidthVal.textContent=`${e.signetFaceWidthMm.toFixed(1)} mm`,b.signetTopThickVal.textContent=`${e.signetTopThicknessMm.toFixed(1)} mm`;const a=Math.round(e.sprueDiameterMm/s*100);b.sprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm (${a}%)`,b.sprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,b.signetOptions.classList.toggle("hidden",e.profile!=="signet"),b.sprueOptions.classList.toggle("hidden",!e.includeSprue),b.creatorSprueDesc.textContent=lh[e.sprueStyle]||"",b.exportFilenamePreview.textContent=Lc();const o={full:"1-piece pattern pressed halfway into drag sand, then cope packed on top.",split_half:"Flat-backed half ring (Z = 0) — prints support-free on FDM. Print 2 copies to press cope & drag.",split_pair:"Both flat-backed halves side-by-side on Z = 0 — ready to slice & print with zero supports."};b.splitModeHint.textContent=o[e.patternMode];const c=e.patternMode!=="full",l=c?"flat":e.printOrientation;for(const f of b.orientationGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f.dataset.orient===l),f.dataset.orient==="upright"&&(f.disabled=c);b.orientationHint.textContent=c?"Split halves always lie flat on their Z = 0 parting plane for support-free printing.":l==="upright"?e.includeSprue?"Flat pouring cup end of the sprue sits squarely on the build plate (Z = 0).":"Ring stands upright on the bottom shank (Z = 0).":"Ring lies flat on the build plate (Z = 0).",us&&us.dispose(),us=fx({profile:e.profile,innerDiameterMm:t,shrinkagePct:e.shrinkagePct,bandWidthMm:e.bandWidthMm,bottomTaperPct:e.bottomTaperPct,wallThicknessMm:e.wallThicknessMm,comfortFitMm:e.comfortFitMm,edgeRoundingMm:e.edgeRoundingMm,draftAngleDeg:e.draftAngleDeg,signetFaceWidthMm:Math.max(e.signetFaceWidthMm,e.bandWidthMm+1),signetTopThicknessMm:Math.max(e.signetTopThicknessMm,e.wallThicknessMm+.8),signetShape:e.signetShape,patternMode:e.patternMode,printOrientation:l,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm}),C.mode==="creator"&&(or(!c&&l==="upright"?"y":"z"),Jt(i))}function Ic(){const i=C.pendant,e=i.bailStyle==="none"?"":`-${i.bailStyle}${i.bailRotate90?"-rot90":""}`,t=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",n=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"";return`pendant-${i.shape}-${i.profile}-${i.widthMm.toFixed(0)}x${i.heightMm.toFixed(0)}mm${e}${t}${n}.stl`}function sn(i=!1){const e=C.pendant;b.pendantWidthVal.textContent=`${e.widthMm.toFixed(1)} mm`,b.pendantHeightVal.textContent=`${e.heightMm.toFixed(1)} mm`,b.pendantThickVal.textContent=`${e.thicknessMm.toFixed(1)} mm`,b.pendantThinWarn.classList.toggle("hidden",e.thicknessMm>=2),b.pendantBevelVal.textContent=`${e.edgeBevelMm.toFixed(2)} mm`,b.pendantDraftVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,b.pendantBailHoleVal.textContent=`${e.bailHoleDiamMm.toFixed(1)} mm`,b.pendantBailSizeWrap.classList.toggle("hidden",e.bailStyle==="none"),b.pendantBailRotate90.checked=!!e.bailRotate90,b.pendantShrinkVal.textContent=`${e.shrinkagePct.toFixed(1)}%`,b.pendantSprueOptions.classList.toggle("hidden",!e.includeSprue),b.pendantSprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,b.pendantSprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,b.pendantFilenamePreview.textContent=Ic(),ar&&ar.dispose(),ar=vx({shape:e.shape,profile:e.profile,bailStyle:e.bailStyle,bailHoleDiamMm:e.bailHoleDiamMm,bailRotate90:e.bailRotate90,widthMm:e.widthMm,heightMm:e.heightMm,thicknessMm:e.thicknessMm,edgeBevelMm:e.edgeBevelMm,draftAngleDeg:e.draftAngleDeg,shrinkagePct:e.shrinkagePct,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm,printOrientation:e.printOrientation}),C.mode==="pendant"&&(or(e.includeSprue&&e.printOrientation==="upright"?"y":"z"),Jt(i))}let Xx=1;async function Sd(i){const e=Array.from(i).filter(t=>t.name.toLowerCase().endsWith(".stl"));if(e.length){for(const t of e)try{const n=await t.arrayBuffer();Ja(t.name,n,t.size)}catch(n){console.error("Failed to parse STL:",t.name,n),alert(`Could not read "${t.name}": ${n.message}`)}Mr("viewer")}}function Ja(i,e,t=e.byteLength){const n=bx(e),r=so(n,"auto"),s=ao(n,r),a=`stl-${Xx++}`;C.viewer.files.push({id:a,name:i,geometry:n,sizeBytes:t,boreInfo:r,existingSprue:s}),C.viewer.activeFileId=a,oo(),Dr(),Fc()}function $x(i){C.viewer.activeFileId=i,oo(),Dr(),Fc(),C.mode==="viewer"&&Jt(!0)}function qx(i){var t;const e=C.viewer.files.findIndex(n=>n.id===i);e!==-1&&(C.viewer.files[e].geometry.dispose(),C.viewer.files.splice(e,1),C.viewer.activeFileId===i&&(C.viewer.activeFileId=((t=C.viewer.files[0])==null?void 0:t.id)||null,oo(),Dr()),Fc(),C.mode==="viewer"&&Jt(!0))}function Fc(){const i=C.viewer.files.length;b.loadedCountBadge.textContent=String(i),b.loadedCountBadge.classList.toggle("hidden",i===0),b.viewerExportBtn.disabled=!C.viewer.activeFileId,b.stlFileList.innerHTML="";for(const e of C.viewer.files){const t=document.createElement("li");t.className=`file-item${e.id===C.viewer.activeFileId?" active":""}`;const n=document.createElement("div");n.style.minWidth="0";const r=document.createElement("div");r.className="file-item-name",r.textContent=e.name,r.title=e.name;const s=Math.max(1,Math.round(e.sizeBytes/1024)),a=document.createElement("div");a.className="file-item-meta",a.textContent=`${s.toLocaleString()} KB`,n.append(r,a);const o=document.createElement("button");o.type="button",o.className="file-remove-btn",o.title="Remove from list",o.textContent="×",o.addEventListener("click",c=>{c.stopPropagation(),qx(e.id)}),t.append(n,o),t.addEventListener("click",()=>$x(e.id)),b.stlFileList.appendChild(t)}}function or(i){C.viewport.pullAxis=i;for(const e of b.pullAxisGroup.querySelectorAll(".seg-btn"))e.classList.toggle("active",e.dataset.pull===i)}function Uc(i){var n;if(!i)return"z";if((n=i.boreInfo)!=null&&n.detected)return i.boreInfo.boreAxis;let e="z",t=1/0;for(const r of["z","y","x"]){const s=Zl(i.geometry,{pullAxis:r,singleSided:!1});s.undercutPct<t&&(t=s.undercutPct,e=r)}return e}function Qo(i){const e=Gn();if(!e)return;i(e.geometry),e.geometry.computeBoundingBox();const t=e.geometry.boundingBox,n=.5*(t.min.x+t.max.x),r=.5*(t.min.y+t.max.y);e.geometry.translate(-n,-r,-t.min.z),e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere(),e.geometry.computeVertexNormals(),e.boreInfo=so(e.geometry,"auto"),e.existingSprue=ao(e.geometry,e.boreInfo),C.viewer.deform.forcedBoreAxis="auto";for(const s of b.boreAxisGroup.querySelectorAll(".seg-btn"))s.classList.toggle("active",s.dataset.baxis==="auto");or(Uc(e)),Qa(),Dr(),Js(),br(),Jt(!1)}function oo(){C.viewer.scaleFactor=1,b.viewerScaleSlider.value="100";const i=Gn(),e=C.viewer.deform;if(C.viewer.overrideSprueLock=!1,b.viewerSprueOverride.checked=!1,e.forcedBoreAxis="auto",e.sizeTouched=!1,e.shrinkPct=0,e.widthScalePct=100,e.wallDeltaMm=0,e.bottomTaperPct=0,e.flipTopBottom=!1,e.comfortFitMm=0,e.draftDeg=0,i){i.boreInfo=so(i.geometry,"auto"),i.existingSprue=ao(i.geometry,i.boreInfo),or(Uc(i));const t=fh(ea(i.boreInfo.innerDiameterMm));e.targetUsSize=t,b.deformUsSize.value=String(t)}for(const t of b.boreAxisGroup.querySelectorAll(".seg-btn"))t.classList.toggle("active",t.dataset.baxis==="auto");b.deformShrinkPct.value="0",b.deformWidthPct.value="100",b.deformWallMm.value="0",b.deformTaperPct.value="0",b.deformFlipTop.checked=!1,b.deformComfortMm.value="0",b.deformDraftDeg.value="0",Qa(),Js(),br()}function Qa(){const i=Gn(),e=i==null?void 0:i.existingSprue,t=!!(e!=null&&e.detected),n=t&&!C.viewer.overrideSprueLock;b.viewerSprueDetectedBanner.classList.toggle("hidden",!t),t&&(b.viewerSprueDetectedMsg.textContent=C.viewer.overrideSprueLock?`${e.reason} (manual override enabled).`:`${e.reason} — adding an extra sprue is disabled.`),b.viewerIncludeSprue.disabled=n,b.viewerSprueToggleRow.classList.toggle("disabled",n),n&&(C.viewer.includeSprue=!1,b.viewerIncludeSprue.checked=!1,b.viewerSprueOptions.classList.add("hidden"))}function fh(i){const e=Math.round(i*4)/4;return Math.max(3,Math.min(15,e))}function br(){const i=C.viewer.scaleFactor*100;b.viewerScaleVal.textContent=`${i.toFixed(1)}%`;const e=Gn(),t=C.viewer.deform;if(!e)b.boreDetectedVal.textContent="—",b.deformUsVal.textContent="—";else{const r=e.boreInfo,s=ea(r.innerDiameterMm),a=r.boreAxis.toUpperCase();b.boreDetectedVal.textContent=r.detected?`Ø ${r.innerDiameterMm.toFixed(2)} mm · US ${Ya(s)} (${a})`:`No bore found (${a} fallback)`,b.boreDetectedVal.style.color=r.detected?"var(--good)":"var(--warn)";const o=uh(r);!t.sizeTouched&&t.shrinkPct===0?b.deformUsVal.textContent=`Original (${r.innerDiameterMm.toFixed(2)} mm)`:t.sizeTouched?b.deformUsVal.textContent=`US ${Ya(t.targetUsSize)} → Ø ${o.toFixed(2)} mm`:b.deformUsVal.textContent=`Ø ${o.toFixed(2)} mm (+${t.shrinkPct.toFixed(1)}%)`}b.deformShrinkVal.textContent=`${t.shrinkPct.toFixed(1)}%`,b.deformWidthVal.textContent=`${t.widthScalePct.toFixed(0)}%`;const n=t.wallDeltaMm>0?"+":"";b.deformWallVal.textContent=`${n}${t.wallDeltaMm.toFixed(2)} mm`,b.deformTaperVal.textContent=`${t.bottomTaperPct.toFixed(0)}%`,b.deformComfortVal.textContent=`${t.comfortFitMm.toFixed(2)} mm`,b.deformDraftVal.textContent=`${t.draftDeg.toFixed(1)}°`}const yd=new Qs,el=new ct;let Ga=null;function Nc(i){C.viewer.caliperActive=i,b.caliperToggleBtn.textContent=i?"Disable Caliper":"Enable Caliper",b.caliperToggleBtn.classList.toggle("btn-primary",i),b.caliperToggleBtn.classList.toggle("btn-secondary",!i),b.caliperBanner.classList.toggle("hidden",!i),b.viewport.style.cursor=i?"crosshair":"default"}function Dr(){var i,e;for(C.viewer.caliperPoints=[],C.viewer.lastCaliperMm=null;Ks.children.length;){const t=Ks.children.pop();(i=t.geometry)==null||i.dispose(),(e=t.material)==null||e.dispose()}b.caliperResult.classList.add("hidden")}function Yx(i){C.viewer.caliperPoints.length>=2&&Dr(),C.viewer.caliperPoints.push(i.clone());const e=new xc(.45,16,16),t=new hi({color:16762967,depthTest:!1}),n=new Ht(e,t);if(n.position.copy(i),n.renderOrder=999,Ks.add(n),C.viewer.caliperPoints.length===2){const[r,s]=C.viewer.caliperPoints,a=new jt().setFromPoints([r,s]),o=new Ar({color:16762967,depthTest:!1}),c=new js(a,o);c.renderOrder=998,Ks.add(c);const l=r.distanceTo(s);if(C.viewer.lastCaliperMm=l,b.caliperDistMm.textContent=`${l.toFixed(2)} mm`,l>=12.5&&l<=26){const f=ea(l);b.caliperUsSize.textContent=`US ${Ya(f)}`}else b.caliperUsSize.textContent="n/a";b.caliperResult.classList.remove("hidden")}}Nn.domElement.addEventListener("pointerdown",i=>{Ga={x:i.clientX,y:i.clientY}});Nn.domElement.addEventListener("pointerup",i=>{if(!C.viewer.caliperActive||!An||!Ga||Math.hypot(i.clientX-Ga.x,i.clientY-Ga.y)>4)return;const t=Nn.domElement.getBoundingClientRect();el.x=(i.clientX-t.left)/t.width*2-1,el.y=-((i.clientY-t.top)/t.height)*2+1,yd.setFromCamera(el,Mn);const n=yd.intersectObject(An,!1);n.length>0&&Yx(n[0].point)});window.addEventListener("keydown",i=>{i.key==="Escape"&&C.viewer.caliperActive&&Nc(!1)});function rs(i,e){var S,A,W,F;if(!i){b.activeSourceBadge.textContent="Empty",b.statX.textContent="—",b.statY.textContent="—",b.statZ.textContent="—",b.statVol.textContent="—",b.statTris.textContent="—",b.statNormals.textContent="—",b.weightTbody.innerHTML="",b.foundryChecklist.innerHTML='<li class="tip">Load an STL file or switch to Ring Pattern Creator to analyze geometry and metal weight.</li>';return}const t=Ex(i,e),n=C.mode==="creator"?"Ring Creator":C.mode==="pendant"?"Pendant Creator":((S=C.viewer.files.find(I=>I.id===C.viewer.activeFileId))==null?void 0:S.name)||"STL";b.activeSourceBadge.textContent=n,b.activeSourceBadge.title=n,b.statX.textContent=`${t.sizeX.toFixed(2)} mm`,b.statY.textContent=`${t.sizeY.toFixed(2)} mm`,b.statZ.textContent=`${t.sizeZ.toFixed(2)} mm`,b.statVol.textContent=`${t.volumeCm3.toFixed(3)} cm³`,b.statTris.textContent=t.triangleCount.toLocaleString(),b.statNormals.textContent=t.invertedNormals?"Check normals":"Outward ✓",b.statNormals.style.color=t.invertedNormals?"var(--warn)":"var(--good)";const r=C.flask.safeMarginMm,s=C.flask.shape==="round",a=Math.max(25,(Number(C.flask.lengthIn)||4.25)*25.4),o=Math.max(25,(Number(C.flask.widthIn)||2.75)*25.4),c=Math.max(25,(Number(C.flask.diameterIn)||2.5)*25.4),l=Math.max(a,o),f=Math.min(a,o),p=[t.sizeX,t.sizeY,t.sizeZ].sort((I,V)=>V-I),u=p[0],g=p[1];let _=u;if(s){i.computeBoundingBox();const I=i.boundingBox,V=[{idx:0,span:I.max.x-I.min.x,mid:.5*(I.min.x+I.max.x)},{idx:1,span:I.max.y-I.min.y,mid:.5*(I.min.y+I.max.y)},{idx:2,span:I.max.z-I.min.z,mid:.5*(I.min.z+I.max.z)}].sort((ie,re)=>re.span-ie.span),G=V[0],z=V[1],k=i.getAttribute("position");let Y=0;for(let ie=0;ie<k.count;ie++){const re=(k.array[ie*3+G.idx]-G.mid)*e,fe=(k.array[ie*3+z.idx]-z.mid)*e,Ee=re*re+fe*fe;Ee>Y&&(Y=Ee)}_=2*Math.sqrt(Y)}const m=s?_<=c:u<=l&&g<=f,d=s?_<=Math.max(0,c-r*2):u<=l-r*2&&g<=f-r*2;b.flaskFitBadge.classList.remove("good-pill","warn-pill","bad-pill"),d?(b.flaskFitBadge.textContent="Safe Fit ✓",b.flaskFitBadge.classList.add("good-pill")):m?(b.flaskFitBadge.textContent="Tight Wall",b.flaskFitBadge.classList.add("warn-pill")):(b.flaskFitBadge.textContent="Too Large!",b.flaskFitBadge.classList.add("bad-pill"));let h,M=0;if(typeof((A=i.userData)==null?void 0:A.pieceVolumeCm3)=="number")h=i.userData.pieceVolumeCm3,M=i.userData.sprueVolumeCm3||0;else{if(h=t.volumeCm3,C.mode==="viewer"&&C.viewer.scaleMode==="deform"&&C.viewer.deform.shrinkPct>0){const I=ta(C.viewer.deform.shrinkPct);h=t.volumeCm3/I}C.mode==="viewer"&&ki&&(M=cs(ki))}b.weightPieceCol&&(b.weightPieceCol.textContent=C.mode==="pendant"?"Pendant (g)":C.mode==="creator"?"Ring (g)":"Piece (g)"),b.weightNote&&(M>0?b.weightNote.innerHTML="Piece weight excludes sprue &amp; shrinkage. Melt includes your attached sprue + <strong>20%</strong> button head.":b.weightNote.innerHTML="Finished cast piece weight (excludes shrinkage). Melt adds <strong>+40%</strong> for sprue &amp; button head.");const E=C.mode==="pendant"?C.pendant.alloyId:C.mode==="creator"?C.creator.alloyId:null;b.weightTbody.innerHTML="";for(const I of lx){const V=h*I.densityGcm3,G=M>0?(h+M)*I.densityGcm3+V*.2:V*1.4,z=document.createElement("tr");E&&E===I.id&&(z.className="highlight"),z.innerHTML=`
      <td>${I.shortName}</td>
      <td class="num">${V.toFixed(1)} g</td>
      <td class="num">${G.toFixed(1)} g</td>
    `,b.weightTbody.appendChild(z)}const y=[];let R=C.viewport.pullAxis,T=!1;C.mode==="creator"?(R=C.creator.patternMode==="full"&&C.creator.printOrientation==="upright"?"y":"z",T=C.creator.patternMode!=="full"):C.mode==="pendant"&&(R=C.pendant.includeSprue&&C.pendant.printOrientation==="upright"?"y":"z",T=C.pendant.profile!=="double_sided"&&R==="z");const D=Zl(i,{pullAxis:R,singleSided:T});if(D.cleanRelease)y.push({cls:"ok",text:`Undercut audit: ${D.undercutPct.toFixed(1)}% along ${R.toUpperCase()} — clean sand pull ✓`});else{let I="";if(C.mode==="viewer"){let V=R,G=D.undercutPct;for(const z of["z","y","x"]){if(z===R)continue;const k=Zl(i,{pullAxis:z,singleSided:!1});k.undercutPct<G-1&&(G=k.undercutPct,V=z)}V!==R&&(I=` (${V.toUpperCase()} axis is cleaner at ${G.toFixed(1)}%)`)}y.push({cls:"warn",text:`Undercut audit: ${D.undercutPct.toFixed(1)}% overhang along ${R.toUpperCase()}${I} — inspect with “Draft Check” or rotate pull axis.`})}if(s?m?d?y.push({cls:"ok",text:`Fits inside your ${C.flask.diameterIn}" round flask (Ø ${c.toFixed(1)} mm) with ≥ ${r} mm safe sand wall clearance.`}):y.push({cls:"warn",text:`Fits inside your ${C.flask.diameterIn}" round flask (Ø ${c.toFixed(1)} mm), but leaves < ${r} mm of packed sand clearance near the wall.`}):y.push({cls:"warn",text:`Pattern span (Ø ${_.toFixed(1)} mm) exceeds your ${C.flask.diameterIn}" round flask interior (Ø ${c.toFixed(1)} mm).`}):m?d?y.push({cls:"ok",text:`Fits inside your ${C.flask.lengthIn}" × ${C.flask.widthIn}" flask with ≥ ${r} mm safe sand wall clearance.`}):y.push({cls:"warn",text:`Fits inside ${C.flask.lengthIn}" × ${C.flask.widthIn}" flask, but leaves < ${r} mm of packed sand clearance near the wall.`}):y.push({cls:"warn",text:`Pattern footprint (${u.toFixed(1)} × ${g.toFixed(1)} mm) exceeds your ${C.flask.lengthIn}" × ${C.flask.widthIn}" flask interior (${l.toFixed(1)} × ${f.toFixed(1)} mm).`}),C.mode==="creator"){const I=C.creator;I.wallThicknessMm<1.5?y.push({cls:"warn",text:`Wall thickness (${I.wallThicknessMm.toFixed(1)} mm) is thin for gravity sand casting. Aim for ≥ 1.8 mm so molten metal fills cleanly.`}):y.push({cls:"ok",text:`Wall thickness (${I.wallThicknessMm.toFixed(1)} mm) is solid for Delft clay / Petrobond flow.`}),I.draftAngleDeg>=1.5?y.push({cls:"ok",text:`Draft taper (${I.draftAngleDeg.toFixed(1)}°) helps pull the pattern out without tearing the central sand core.`}):y.push({cls:"warn",text:`Draft taper is ${I.draftAngleDeg.toFixed(1)}°. Adding 2–3° draft prevents vertical walls from dragging sand.`}),I.patternMode==="full"?y.push({cls:"tip",text:"Using an FDM printer? Try “Split Pair ×2” to print flat-backed halves with zero supports, then sand lightly before pressing."}):y.push({cls:"ok",text:"Flat-backed split pattern sits flush on Z = 0 — prints support-free and aligns cleanly on the flask parting line."}),I.shrinkagePct>0?y.push({cls:"ok",text:`Oversized +${I.shrinkagePct.toFixed(1)}% so the cooled metal ring finishes close to target size.`}):y.push({cls:"tip",text:"Shrinkage is 0%. Silver/gold/bronze typically shrink 1.5–2.0% when cooling."})}else if(C.mode==="pendant"){const I=C.pendant;I.thicknessMm<2?y.push({cls:"warn",text:`Thickness (${I.thicknessMm.toFixed(1)} mm) is thin for wide sand-cast pendants — aim for ≥ 2.4 mm to prevent cold shuts.`}):y.push({cls:"ok",text:`Thickness (${I.thicknessMm.toFixed(1)} mm) & ${I.draftAngleDeg.toFixed(1)}° draft are well suited for clean Delft clay impressions.`}),I.profile==="double_sided"?y.push({cls:"tip",text:"Double-Sided Pillow parts along the mid-plane — press halfway into drag sand, dust parting powder, then ram the cope."}):y.push({cls:"ok",text:"Flat-back pendant rests flush on Z = 0 — prints support-free and forms a clean 1-sided drag impression."}),I.bailStyle==="solid_tab"?y.push({cls:"ok",text:I.bailRotate90?"90° Rotated Solid Bail Tab avoids fragile horizontal sand cores — drill sideways for a direct chain pass-through after casting.":"Solid Bail Tab avoids fragile sand cores — simply drill your jump-ring hole after casting."}):I.bailStyle==="drilled_tab"&&I.bailRotate90&&y.push({cls:"warn",text:"90° Rotated Open Bail Hole runs horizontally (chain-through-side): great for lost-wax/resin casting, but creates an undercut hole in 2-part sand — switch to Solid Bail Tab and drill after casting for Delft clay."})}else{const I=Gn();if((W=I==null?void 0:I.existingSprue)!=null&&W.detected&&y.push({cls:"ok",text:`Existing pouring sprue detected (${I.existingSprue.reason}) — extra sprue disabled to prevent double-spruing.`}),C.viewer.includeSprue){const V=((F=b.viewerSprueStyle.selectedOptions[0])==null?void 0:F.textContent)||C.viewer.sprueStyle;y.push({cls:"ok",text:`${V} (${C.viewer.sprueDiameterMm.toFixed(2)} mm neck Ø, ${C.viewer.sprueLengthMm.toFixed(0)} mm long${C.viewer.includeVents?" + 2 air vents":""}) attached on ${C.viewer.sprueSide.toUpperCase()} side and included in STL export.`})}y.push({cls:"tip",text:"Click “Draft Check” in the bottom toolbar and switch Pull Axis (Z/Y/X) to spot red undercuts before pressing into sand."}),y.push({cls:"tip",text:"Tip: Use Cross-Section Slicer (Inspection Tools → Z/Y/X) to slice the STL open and confirm it is solid inside — some jeweler files have hollowed-out backs or thin walls (< 1.5 mm) made for lost-wax casting."}),Math.max(t.sizeX,t.sizeY,t.sizeZ)>90?y.push({cls:"warn",text:"Model exceeds 90 mm — check if it was exported in inches/meters or verify scale before slicing."}):Math.max(t.sizeX,t.sizeY,t.sizeZ)<5?y.push({cls:"warn",text:"Model is smaller than 5 mm — it may have been exported in cm or inches (try 2540% for inches → mm)."}):y.push({cls:"ok",text:`Dimensions (${t.sizeX.toFixed(1)} × ${t.sizeY.toFixed(1)} × ${t.sizeZ.toFixed(1)} mm) look right for millimeter-scale jewelry.`})}b.foundryChecklist.innerHTML=y.map(I=>`<li class="${I.cls}">${I.text}</li>`).join("")}function Mr(i){C.mode=i;const e=i==="creator",t=i==="pendant",n=i==="viewer";if(b.tabCreator.classList.toggle("active",e),b.tabPendant.classList.toggle("active",t),b.tabViewer.classList.toggle("active",n),b.tabCreator.setAttribute("aria-selected",String(e)),b.tabPendant.setAttribute("aria-selected",String(t)),b.tabViewer.setAttribute("aria-selected",String(n)),b.panelCreator.classList.toggle("hidden",!e),b.panelPendant.classList.toggle("hidden",!t),b.panelViewer.classList.toggle("hidden",!n),!n&&C.viewer.caliperActive&&Nc(!1),Dr(),t&&!ar&&sn(!1),b.headerExportBtn.textContent=e?"Export Ring STL":t?"Export Pendant STL":"Export STL",b.headerExportBtn.disabled=n&&!C.viewer.activeFileId,n){const r=Gn();r&&or(Uc(r))}else e?or(C.creator.patternMode==="full"&&C.creator.printOrientation==="upright"?"y":"z"):t&&or(C.pendant.includeSprue&&C.pendant.printOrientation==="upright"?"y":"z");Jt(!1)}function jx(){var e;if(C.mode==="creator")return!!C.creator.includeSprue;if(C.mode==="pendant")return!!C.pendant.includeSprue;const i=Gn();return!!(C.viewer.includeSprue||(e=i==null?void 0:i.existingSprue)!=null&&e.detected)}function Fs(){b.noSprueModal.classList.add("hidden")}let tl=!1;async function ss(i,{scale:e=1,headerText:t}={}){const n=await Ux(i,{scale:e});try{const r=n.fused?1:e;return wx(n.geometry,{scale:r,headerText:t})}finally{n.fused&&n.geometry&&n.geometry!==i&&n.geometry.dispose()}}async function Us(i=!1){if(tl)return;const{geometry:e,scale:t}=is();if(e){if(!i&&!jx()){b.noSprueModal.classList.remove("hidden");return}tl=!0;try{if(C.mode==="creator"){const n=Lc(),r=await ss(e,{scale:1,headerText:`Ring Foundry Studio ${La} | ${n}`});Da(r,n)}else if(C.mode==="pendant"){const n=Ic(),r=await ss(e,{scale:1,headerText:`Ring Foundry Studio ${La} | ${n}`});Da(r,n)}else{const n=Gn(),r=((n==null?void 0:n.name)||"model.stl").replace(/\.stl$/i,"");let s="";if(C.viewer.scaleMode==="percent")Math.abs(t-1)>5e-4&&(s+=`-scale${(t*100).toFixed(1)}pct`);else{const c=C.viewer.deform;c.sizeTouched&&(s+=`-US${c.targetUsSize}`),c.shrinkPct>0&&(s+=`-shrink${c.shrinkPct.toFixed(1)}pct`),c.widthScalePct!==100&&(s+=`-w${c.widthScalePct}pct`),Math.abs(c.wallDeltaMm)>.01&&(s+=`-wall${c.wallDeltaMm>0?"+":""}${c.wallDeltaMm.toFixed(2)}`),c.bottomTaperPct>0&&(s+=`-taper${c.bottomTaperPct}pct`),c.draftDeg>0&&(s+=`-draft${c.draftDeg}deg`)}const a=C.viewer.includeSprue?`-sprue-${C.viewer.sprueStyle}${C.viewer.includeVents?"-vents":""}`:"",o=`${r}${s}${a}.stl`;if(C.viewer.includeSprue&&ki){const c=e.clone();c.scale(t,t,t);const l=cr([c,ki]);C.viewer.standOnSprueBase&&l.applyQuaternion(Ac(C.viewer.sprueSide)),l.computeBoundingBox();const f=.5*(l.boundingBox.min.x+l.boundingBox.max.x),p=.5*(l.boundingBox.min.y+l.boundingBox.max.y);l.translate(-f,-p,-l.boundingBox.min.z);const u=await ss(l,{scale:1,headerText:`Ring Foundry Studio ${La} | ${o}`});c.dispose(),l.dispose(),Da(u,o)}else{const c=await ss(e,{scale:t,headerText:`Ring Foundry Studio ${La} | ${o}`});Da(c,o)}}}finally{tl=!1}}}function Zx(){const i=q("app-version-badge"),e=[Jl];e.push(`commit ${oh}`),e.push(`built ${Ox}`);const t=`Ring Foundry Studio ${e.join(" • ")}`;i&&(i.textContent=Jl,i.title=t)}function Kx(){var g,_;Zx(),b.customDiamToggle.checked=C.creator.useCustomDiameter,b.usSizeSlider.value=String(C.creator.usSize),b.shrinkageSlider.value=String(C.creator.shrinkagePct),b.bandWidth.value=String(C.creator.bandWidthMm),b.bottomTaper.value=String(C.creator.bottomTaperPct),b.wallThick.value=String(C.creator.wallThicknessMm),b.comfortFit.value=String(C.creator.comfortFitMm),b.edgeRound.value=String(C.creator.edgeRoundingMm),b.draftAngle.value=String(C.creator.draftAngleDeg),b.signetFaceWidth.value=String(C.creator.signetFaceWidthMm),b.signetTopThick.value=String(C.creator.signetTopThicknessMm),b.includeSprue.checked=C.creator.includeSprue,b.includeVents.checked=C.creator.includeVents,b.creatorSprueStyle.value=C.creator.sprueStyle,b.sprueAutoDiam&&(b.sprueAutoDiam.checked=C.creator.autoSprueDiameter),b.sprueDiam.value=String(C.creator.sprueDiameterMm),b.sprueLen.value=String(C.creator.sprueLengthMm);const i=()=>{if(!C.creator.autoSprueDiameter)return;const m=Tc(C.creator.bandWidthMm,C.creator.bottomTaperPct);C.creator.sprueDiameterMm=m,b.sprueDiam.value=String(m)};b.pendantWidth.value=String(C.pendant.widthMm),b.pendantHeight.value=String(C.pendant.heightMm),b.pendantThick.value=String(C.pendant.thicknessMm),b.pendantBevel.value=String(C.pendant.edgeBevelMm),b.pendantDraft.value=String(C.pendant.draftAngleDeg),b.pendantBailHole.value=String(C.pendant.bailHoleDiamMm),b.pendantBailRotate90.checked=C.pendant.bailRotate90,b.pendantShrinkSlider.value=String(C.pendant.shrinkagePct),b.pendantIncludeSprue.checked=C.pendant.includeSprue,b.pendantSprueStyle.value=C.pendant.sprueStyle,b.pendantSprueDiam.value=String(C.pendant.sprueDiameterMm),b.pendantSprueLen.value=String(C.pendant.sprueLengthMm),b.pendantSprueUpright.checked=C.pendant.printOrientation==="upright",b.pendantIncludeVents.checked=C.pendant.includeVents,b.showBoreGuide.checked=C.viewer.deform.showBoreGuide,b.viewerIncludeSprue.checked=C.viewer.includeSprue,b.viewerSprueOverride.checked=C.viewer.overrideSprueLock,b.viewerSprueStyle.value=C.viewer.sprueStyle,b.viewerSprueDiam.value=String(C.viewer.sprueDiameterMm),b.viewerSprueLen.value=String(C.viewer.sprueLengthMm),b.viewerSprueEmbed.value=String(C.viewer.sprueEmbedMm),b.viewerStandOnSprue.checked=C.viewer.standOnSprueBase,b.viewerIncludeVents.checked=C.viewer.includeVents,b.flaskLenIn.value=String(C.flask.lengthIn),b.flaskWidIn.value=String(C.flask.widthIn),b.flaskDiamIn.value=C.flask.diameterIn.toFixed(2);for(const m of b.flaskShapeGroup.querySelectorAll(".seg-btn"))m.classList.toggle("active",m.dataset.fshape===C.flask.shape);for(const m of Bs){const d=document.createElement("option");d.value=m.id,d.textContent=`${m.name} (${m.shrinkagePct.toFixed(1)}%)`,b.alloyPreset.appendChild(d),b.pendantAlloyPreset.appendChild(d.cloneNode(!0))}b.alloyPreset.value=C.creator.alloyId,b.pendantAlloyPreset.value=C.pendant.alloyId,b.alloyNote.textContent=((g=Bs.find(m=>m.id===C.creator.alloyId))==null?void 0:g.notes)||"";let e=35,t=C.creator.bottomTaperPct,n=null;for(const m of cd){const d=document.createElement("button");d.type="button",d.className=`profile-btn${m.id===C.creator.profile?" active":""}`,d.dataset.profile=m.id,d.textContent=m.name,d.addEventListener("click",()=>{const h=C.creator.profile;C.creator.profile=m.id;for(const M of b.profileGrid.querySelectorAll(".profile-btn"))M.classList.toggle("active",M.dataset.profile===m.id);b.profileDesc.textContent=m.description,m.id==="tapered"&&h!=="tapered"?(t=C.creator.bottomTaperPct,C.creator.bottomTaperPct=e,b.bottomTaper.value=String(e),i()):m.id!=="tapered"&&h==="tapered"&&(e=C.creator.bottomTaperPct,C.creator.bottomTaperPct=t,b.bottomTaper.value=String(t),i()),m.id==="comfort"?n===null&&C.creator.comfortFitMm<.25&&(n=C.creator.comfortFitMm,C.creator.comfortFitMm=.45,b.comfortFit.value="0.45"):n!==null&&(C.creator.comfortFitMm=n,b.comfortFit.value=String(n),n=null),qt(!1)}),b.profileGrid.appendChild(d)}b.profileDesc.textContent=cd[0].description;for(const m of ud){const d=document.createElement("button");d.type="button",d.className=`shape-btn${m.id===C.creator.signetShape?" active":""}`,d.dataset.shape=m.id,d.textContent=m.name,d.addEventListener("click",()=>{C.creator.signetShape=m.id;for(const h of b.signetShapeGrid.querySelectorAll(".shape-btn"))h.classList.toggle("active",h.dataset.shape===m.id);b.signetShapeDesc.textContent=m.description,qt(!1)}),b.signetShapeGrid.appendChild(d)}b.signetShapeDesc.textContent=ud[0].description;for(const m of hd){const d=document.createElement("button");d.type="button",d.className=`profile-btn${m.id===C.pendant.shape?" active":""}`,d.dataset.pshape=m.id,d.textContent=m.name,d.addEventListener("click",()=>{C.pendant.shape=m.id;for(const h of b.pendantShapeGrid.querySelectorAll(".profile-btn"))h.classList.toggle("active",h.dataset.pshape===m.id);if(b.pendantShapeDesc.textContent=m.description,m.id==="coin"&&Math.abs(C.pendant.widthMm-C.pendant.heightMm)>.5){const h=Math.round(.5*(C.pendant.widthMm+C.pendant.heightMm));C.pendant.widthMm=h,C.pendant.heightMm=h,b.pendantWidth.value=String(h),b.pendantHeight.value=String(h)}sn(!1)}),b.pendantShapeGrid.appendChild(d)}b.pendantShapeDesc.textContent=hd[0].description;for(const m of fd){const d=document.createElement("button");d.type="button",d.className=`profile-btn${m.id===C.pendant.profile?" active":""}`,d.dataset.pprof=m.id,d.textContent=m.name,d.addEventListener("click",()=>{C.pendant.profile=m.id;for(const h of b.pendantProfileGrid.querySelectorAll(".profile-btn"))h.classList.toggle("active",h.dataset.pprof===m.id);b.pendantProfileDesc.textContent=m.description,sn(!1)}),b.pendantProfileGrid.appendChild(d)}b.pendantProfileDesc.textContent=fd[0].description;for(const m of pd){const d=document.createElement("button");d.type="button",d.className=`seg-btn${m.id===C.pendant.bailStyle?" active":""}`,d.dataset.pbail=m.id,d.textContent=m.id==="solid_tab"?"Solid Tab":m.id==="drilled_tab"?"Drafted Hole":"None",d.addEventListener("click",()=>{C.pendant.bailStyle=m.id;for(const h of b.pendantBailGroup.querySelectorAll(".seg-btn"))h.classList.toggle("active",h.dataset.pbail===m.id);b.pendantBailDesc.textContent=m.description,sn(!1)}),b.pendantBailGroup.appendChild(d)}b.pendantBailDesc.textContent=pd[0].description,b.mobileDrawerTabs.addEventListener("click",m=>{const d=m.target.closest("[data-mpanel]");if(!d)return;const h=d.dataset.mpanel==="specs";b.workspace.classList.toggle("mobile-show-specs",h);for(const M of b.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab")){const E=M===d;M.classList.toggle("active",E),M.setAttribute("aria-selected",String(E))}}),b.mobileExpand3dBtn.addEventListener("click",()=>{const m=b.workspace.classList.toggle("mobile-3d-expanded");b.mobileExpand3dBtn.textContent=m?"⤡ Controls":"⤢ Full 3D",requestAnimationFrame(()=>{Oc(),hh()})}),ks(),b.navLegendClose.addEventListener("click",()=>{ja=!0,ks()}),b.qnavHelp.addEventListener("click",()=>{ja=!1,ks()}),b.qnavZoomIn.addEventListener("click",()=>Md(.8)),b.qnavZoomOut.addEventListener("click",()=>Md(1.25)),b.qnavCenter.addEventListener("click",()=>es("iso")),b.qnavSpin.addEventListener("click",()=>{Ct.autoRotate=!Ct.autoRotate,b.qnavSpin.classList.toggle("active",Ct.autoRotate)});let r=0,s=null,a=null;Nn.domElement.addEventListener("dblclick",()=>{C.viewer.caliperActive||es("iso")}),Nn.domElement.addEventListener("touchstart",m=>{m.touches.length===1?a={x:m.touches[0].clientX,y:m.touches[0].clientY}:a=null},{passive:!0}),Nn.domElement.addEventListener("touchend",m=>{if(C.viewer.caliperActive||m.touches.length>0||m.changedTouches.length!==1||!a)return;const d=m.changedTouches[0];if(Math.hypot(d.clientX-a.x,d.clientY-a.y)>16)return;const M=Date.now(),E=s?Math.hypot(d.clientX-s.x,d.clientY-s.y):0;M-r<340&&E<44?(m.preventDefault(),es("iso"),requestAnimationFrame(()=>es("iso")),r=0,s=null):(r=M,s={x:d.clientX,y:d.clientY})},{passive:!1}),b.tabCreator.addEventListener("click",()=>Mr("creator")),b.tabPendant.addEventListener("click",()=>Mr("pendant")),b.tabViewer.addEventListener("click",()=>Mr("viewer"));const o=m=>{var d;(d=m.target.files)!=null&&d.length&&(Sd(m.target.files),m.target.value="")};b.globalStlInput.addEventListener("change",o),b.viewerStlInput.addEventListener("change",o),b.emptyStlInput.addEventListener("change",o);let c=0;if(window.addEventListener("dragenter",m=>{m.preventDefault(),c++,b.dragOverlay.classList.remove("hidden"),b.stlDropBox.classList.add("drag-active")}),window.addEventListener("dragover",m=>{m.preventDefault()}),window.addEventListener("dragleave",m=>{m.preventDefault(),c=Math.max(0,c-1),c===0&&(b.dragOverlay.classList.add("hidden"),b.stlDropBox.classList.remove("drag-active"))}),window.addEventListener("drop",m=>{var d,h;m.preventDefault(),c=0,b.dragOverlay.classList.add("hidden"),b.stlDropBox.classList.remove("drag-active"),(h=(d=m.dataTransfer)==null?void 0:d.files)!=null&&h.length&&Sd(m.dataTransfer.files)}),b.customDiamToggle.addEventListener("change",()=>{if(C.creator.useCustomDiameter=b.customDiamToggle.checked,b.usSizeControls.classList.toggle("hidden",C.creator.useCustomDiameter),b.customDiamControls.classList.toggle("hidden",!C.creator.useCustomDiameter),C.creator.useCustomDiameter){const m=ro(C.creator.usSize);C.creator.customDiameterMm=Number(m.toFixed(2)),b.customDiamInput.value=m.toFixed(2)}qt(!1)}),b.usSizeSlider.addEventListener("input",()=>{C.creator.usSize=parseFloat(b.usSizeSlider.value),qt(!1)}),b.customDiamInput.addEventListener("input",()=>{C.creator.customDiameterMm=parseFloat(b.customDiamInput.value)||18.95,qt(!1)}),b.alloyPreset.addEventListener("change",()=>{const m=Bs.find(d=>d.id===b.alloyPreset.value);m&&(C.creator.alloyId=m.id,C.creator.shrinkagePct=m.shrinkagePct,b.shrinkageSlider.value=String(m.shrinkagePct),b.alloyNote.textContent=m.notes,qt(!1))}),b.shrinkageSlider.addEventListener("input",()=>{C.creator.shrinkagePct=parseFloat(b.shrinkageSlider.value),qt(!1)}),b.signetFaceWidth.addEventListener("input",()=>{C.creator.signetFaceWidthMm=parseFloat(b.signetFaceWidth.value),qt(!1)}),b.signetTopThick.addEventListener("input",()=>{C.creator.signetTopThicknessMm=parseFloat(b.signetTopThick.value),qt(!1)}),b.bandWidth.addEventListener("input",()=>{C.creator.bandWidthMm=parseFloat(b.bandWidth.value),i(),qt(!1)}),b.bottomTaper.addEventListener("input",()=>{const m=parseFloat(b.bottomTaper.value);C.creator.bottomTaperPct=m,C.creator.profile==="tapered"?e=m:t=m,i(),qt(!1)}),b.wallThick.addEventListener("input",()=>{C.creator.wallThicknessMm=parseFloat(b.wallThick.value),qt(!1)}),b.comfortFit.addEventListener("input",()=>{n=null,C.creator.comfortFitMm=parseFloat(b.comfortFit.value),qt(!1)}),b.edgeRound.addEventListener("input",()=>{C.creator.edgeRoundingMm=parseFloat(b.edgeRound.value),qt(!1)}),b.draftAngle.addEventListener("input",()=>{C.creator.draftAngleDeg=parseFloat(b.draftAngle.value),qt(!1)}),b.resetDimsBtn.addEventListener("click",()=>{e=35,t=Ni.bottomTaperPct,n=null,Object.assign(C.creator,Ni),C.creator.profile==="tapered"&&(C.creator.bottomTaperPct=e),b.bandWidth.value=String(Ni.bandWidthMm),b.bottomTaper.value=String(C.creator.bottomTaperPct),b.wallThick.value=String(Ni.wallThicknessMm),b.comfortFit.value=String(Ni.comfortFitMm),b.edgeRound.value=String(Ni.edgeRoundingMm),b.draftAngle.value=String(Ni.draftAngleDeg),C.creator.autoSprueDiameter=!0,b.sprueAutoDiam&&(b.sprueAutoDiam.checked=!0),i(),qt(!1)}),b.patternModeGroup.addEventListener("click",m=>{const d=m.target.closest("[data-mode]");if(d){C.creator.patternMode=d.dataset.mode;for(const h of b.patternModeGroup.querySelectorAll(".seg-btn"))h.classList.toggle("active",h===d);qt(!0)}}),b.orientationGroup.addEventListener("click",m=>{const d=m.target.closest("[data-orient]");!d||d.disabled||(C.creator.printOrientation=d.dataset.orient,qt(!0))}),b.includeSprue.addEventListener("change",()=>{C.creator.includeSprue=b.includeSprue.checked,C.creator.patternMode==="full"&&(C.creator.printOrientation=C.creator.includeSprue?"upright":"flat"),qt(!0)}),b.creatorSprueStyle.addEventListener("change",()=>{C.creator.sprueStyle=b.creatorSprueStyle.value,qt(!1)}),b.includeVents.addEventListener("change",()=>{C.creator.includeVents=b.includeVents.checked,qt(!1)}),b.sprueAutoDiam&&b.sprueAutoDiam.addEventListener("change",()=>{C.creator.autoSprueDiameter=b.sprueAutoDiam.checked,i(),qt(!1)}),b.sprueDiam.addEventListener("input",()=>{C.creator.sprueDiameterMm=parseFloat(b.sprueDiam.value),C.creator.autoSprueDiameter&&(C.creator.autoSprueDiameter=!1,b.sprueAutoDiam&&(b.sprueAutoDiam.checked=!1)),qt(!1)}),b.sprueLen.addEventListener("input",()=>{C.creator.sprueLengthMm=parseFloat(b.sprueLen.value),qt(!1)}),b.headerExportBtn.addEventListener("click",()=>Us(!1)),b.creatorExportBtn.addEventListener("click",()=>Us(!1)),b.pendantExportBtn.addEventListener("click",()=>Us(!1)),b.viewerExportBtn.addEventListener("click",()=>Us(!1)),b.noSprueExportAnywayBtn.addEventListener("click",()=>{Fs(),Us(!0)}),b.noSprueCancelBtn.addEventListener("click",Fs),b.noSprueModal.addEventListener("click",m=>{m.target===b.noSprueModal&&Fs()}),window.addEventListener("keydown",m=>{m.key==="Escape"&&(b.noSprueModal.classList.contains("hidden")||Fs(),b.channelSwitchModal&&!b.channelSwitchModal.classList.contains("hidden")&&b.channelSwitchModal.classList.add("hidden"))}),b.channelSwitchModal){const m=()=>b.channelSwitchModal.classList.add("hidden");for(const d of document.querySelectorAll("a.channel-toggle"))d.addEventListener("click",h=>{h.preventDefault(),b.channelSwitchModal.classList.remove("hidden")});(_=b.channelCancelBtn)==null||_.addEventListener("click",m),b.channelSwitchModal.addEventListener("click",d=>{d.target===b.channelSwitchModal&&m()})}b.noSprueAddBtn.addEventListener("click",()=>{Fs(),b.workspace.classList.remove("mobile-show-specs");for(const m of b.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab"))m.classList.toggle("active",m.dataset.mpanel==="controls");C.mode==="creator"?(C.creator.includeSprue=!0,b.includeSprue.checked=!0,C.creator.patternMode==="full"&&(C.creator.printOrientation="upright"),qt(!1),b.includeSprue.scrollIntoView({behavior:"smooth",block:"center"})):C.mode==="pendant"?(C.pendant.includeSprue=!0,b.pendantIncludeSprue.checked=!0,sn(!1),b.pendantIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"})):C.mode==="viewer"&&!b.viewerIncludeSprue.disabled&&(C.viewer.includeSprue=!0,b.viewerIncludeSprue.checked=!0,b.viewerSprueOptions.classList.remove("hidden"),Jt(!1),b.viewerIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"}))});const l=async()=>{if(!us)return;const m=Lc(),d=await ss(us,{scale:1});Ja(m,d,d.byteLength),Mr("viewer")};b.sendToViewerBtn.addEventListener("click",l),b.loadPatternIntoViewer.addEventListener("click",l),b.pendantToViewerBtn.addEventListener("click",async()=>{if(ar||sn(!1),!ar)return;const m=Ic(),d=await ss(ar,{scale:1});Ja(m,d,d.byteLength),Mr("viewer")}),b.pendantBailHole.addEventListener("input",()=>{C.pendant.bailHoleDiamMm=parseFloat(b.pendantBailHole.value),sn(!1)}),b.pendantBailRotate90.addEventListener("change",()=>{C.pendant.bailRotate90=b.pendantBailRotate90.checked,sn(!1)}),b.pendantWidth.addEventListener("input",()=>{C.pendant.widthMm=parseFloat(b.pendantWidth.value),C.pendant.shape==="coin"&&(C.pendant.heightMm=C.pendant.widthMm,b.pendantHeight.value=String(C.pendant.heightMm)),sn(!1)}),b.pendantHeight.addEventListener("input",()=>{C.pendant.heightMm=parseFloat(b.pendantHeight.value),C.pendant.shape==="coin"&&(C.pendant.widthMm=C.pendant.heightMm,b.pendantWidth.value=String(C.pendant.widthMm)),sn(!1)}),b.pendantThick.addEventListener("input",()=>{C.pendant.thicknessMm=parseFloat(b.pendantThick.value),sn(!1)}),b.pendantBevel.addEventListener("input",()=>{C.pendant.edgeBevelMm=parseFloat(b.pendantBevel.value),sn(!1)}),b.pendantDraft.addEventListener("input",()=>{C.pendant.draftAngleDeg=parseFloat(b.pendantDraft.value),sn(!1)}),b.pendantResetDimsBtn.addEventListener("click",()=>{Object.assign(C.pendant,Kr),b.pendantWidth.value=String(Kr.widthMm),b.pendantHeight.value=String(Kr.heightMm),b.pendantThick.value=String(Kr.thicknessMm),b.pendantBevel.value=String(Kr.edgeBevelMm),b.pendantDraft.value=String(Kr.draftAngleDeg),sn(!1)}),b.pendantAlloyPreset.addEventListener("change",()=>{const m=Bs.find(d=>d.id===b.pendantAlloyPreset.value);m&&(C.pendant.alloyId=m.id,C.pendant.shrinkagePct=m.shrinkagePct,b.pendantShrinkSlider.value=String(m.shrinkagePct),sn(!1))}),b.pendantShrinkSlider.addEventListener("input",()=>{C.pendant.shrinkagePct=parseFloat(b.pendantShrinkSlider.value),sn(!1)}),b.pendantIncludeSprue.addEventListener("change",()=>{C.pendant.includeSprue=b.pendantIncludeSprue.checked,sn(!0)}),b.pendantSprueStyle.addEventListener("change",()=>{C.pendant.sprueStyle=b.pendantSprueStyle.value,sn(!1)}),b.pendantSprueDiam.addEventListener("input",()=>{C.pendant.sprueDiameterMm=parseFloat(b.pendantSprueDiam.value),sn(!1)}),b.pendantSprueLen.addEventListener("input",()=>{C.pendant.sprueLengthMm=parseFloat(b.pendantSprueLen.value),sn(!1)}),b.pendantSprueUpright.addEventListener("change",()=>{C.pendant.printOrientation=b.pendantSprueUpright.checked?"upright":"flat",sn(!0)}),b.pendantIncludeVents.addEventListener("change",()=>{C.pendant.includeVents=b.pendantIncludeVents.checked,sn(!1)});const f=()=>{C.flask.lengthIn=Math.max(1.5,parseFloat(b.flaskLenIn.value)||4.25),C.flask.widthIn=Math.max(1.5,parseFloat(b.flaskWidIn.value)||2.75),C.flask.diameterIn=Math.max(1.25,parseFloat(b.flaskDiamIn.value)||2.5),Va();const{geometry:m,scale:d}=is();m&&rs(m,d)};b.flaskShapeGroup.addEventListener("click",m=>{const d=m.target.closest("[data-fshape]");if(!d)return;C.flask.shape=d.dataset.fshape;for(const E of b.flaskShapeGroup.querySelectorAll(".seg-btn"))E.classList.toggle("active",E===d);Va();const{geometry:h,scale:M}=is();h&&rs(h,M)}),b.flaskLenIn.addEventListener("input",f),b.flaskWidIn.addEventListener("input",f),b.flaskDiamIn.addEventListener("input",f),b.flaskRotateBtn.addEventListener("click",()=>{C.flask.rotated=!C.flask.rotated,Va();const{geometry:m,scale:d}=is();m&&rs(m,d)}),b.caliperToggleBtn.addEventListener("click",()=>{Nc(!C.viewer.caliperActive)}),b.caliperClearBtn.addEventListener("click",Dr),b.clipAxisGroup.addEventListener("click",m=>{const d=m.target.closest("[data-axis]");if(d){C.viewer.clipAxis=d.dataset.axis;for(const h of b.clipAxisGroup.querySelectorAll(".seg-btn"))h.classList.toggle("active",h===d);b.clipSliderWrap.classList.toggle("hidden",C.viewer.clipAxis==="off"),Ql()}}),b.clipSlider.addEventListener("input",()=>{const m=parseFloat(b.clipSlider.value);C.viewer.clipFraction=m/100,b.clipVal.textContent=`${m.toFixed(0)}%`,Ql()}),b.viewerRotateGroup.addEventListener("click",m=>{const d=m.target.closest("[data-rot]");if(!d)return;const h=d.dataset.rot;Qo(M=>{h==="x"?M.rotateX(Math.PI/2):h==="y"?M.rotateY(Math.PI/2):M.rotateZ(Math.PI/2)})}),b.viewerLayFlatBtn.addEventListener("click",()=>{var h;const m=Gn();if(!m)return;const d=((h=m.boreInfo)==null?void 0:h.boreAxis)||"z";d!=="z"&&Qo(M=>{d==="y"?M.rotateX(-Math.PI/2):d==="x"&&M.rotateY(Math.PI/2)})}),b.viewerStandUpBtn.addEventListener("click",()=>{var h;const m=Gn();if(!m)return;const d=((h=m.boreInfo)==null?void 0:h.boreAxis)||"z";d!=="y"&&Qo(M=>{d==="z"?M.rotateX(Math.PI/2):d==="x"&&M.rotateZ(Math.PI/2)})});const p=()=>{Js(),br(),C.mode==="viewer"&&Jt(!1)};b.viewerResetAdjBtn.addEventListener("click",()=>{oo(),C.mode==="viewer"&&Jt(!1)}),b.scaleModeGroup.addEventListener("click",m=>{const d=m.target.closest("[data-smode]");if(!d)return;C.viewer.scaleMode=d.dataset.smode;for(const M of b.scaleModeGroup.querySelectorAll(".seg-btn"))M.classList.toggle("active",M===d);const h=C.viewer.scaleMode==="deform";b.scaleDeformPanel.classList.toggle("hidden",!h),b.scalePercentPanel.classList.toggle("hidden",h),h&&Js(),br(),C.mode==="viewer"&&Jt(!1)}),b.boreAxisGroup.addEventListener("click",m=>{const d=m.target.closest("[data-baxis]");if(!d)return;C.viewer.deform.forcedBoreAxis=d.dataset.baxis;for(const M of b.boreAxisGroup.querySelectorAll(".seg-btn"))M.classList.toggle("active",M===d);const h=Gn();if(h){if(h.boreInfo=so(h.geometry,C.viewer.deform.forcedBoreAxis),h.existingSprue=ao(h.geometry,h.boreInfo),Qa(),!C.viewer.deform.sizeTouched){const M=fh(ea(h.boreInfo.innerDiameterMm));C.viewer.deform.targetUsSize=M,b.deformUsSize.value=String(M)}p()}}),b.showBoreGuide.addEventListener("change",()=>{C.viewer.deform.showBoreGuide=b.showBoreGuide.checked,C.mode==="viewer"&&Jt(!1)}),b.deformUsSize.addEventListener("input",()=>{C.viewer.deform.sizeTouched=!0,C.viewer.deform.targetUsSize=parseFloat(b.deformUsSize.value),p()}),b.deformShrinkPct.addEventListener("input",()=>{C.viewer.deform.shrinkPct=parseFloat(b.deformShrinkPct.value),p()}),document.querySelectorAll("[data-deform-shrink]").forEach(m=>{m.addEventListener("click",()=>{const d=parseFloat(m.dataset.deformShrink);b.deformShrinkPct.value=String(d),C.viewer.deform.shrinkPct=d,p()})}),b.deformWidthPct.addEventListener("input",()=>{C.viewer.deform.widthScalePct=parseFloat(b.deformWidthPct.value),p()}),b.deformWallMm.addEventListener("input",()=>{C.viewer.deform.wallDeltaMm=parseFloat(b.deformWallMm.value),p()}),b.deformTaperPct.addEventListener("input",()=>{C.viewer.deform.bottomTaperPct=parseFloat(b.deformTaperPct.value),p()}),b.deformFlipTop.addEventListener("change",()=>{C.viewer.deform.flipTopBottom=b.deformFlipTop.checked,p()}),b.deformComfortMm.addEventListener("input",()=>{C.viewer.deform.comfortFitMm=parseFloat(b.deformComfortMm.value),p()}),b.deformDraftDeg.addEventListener("input",()=>{C.viewer.deform.draftDeg=parseFloat(b.deformDraftDeg.value),p()}),b.viewerScaleSlider.addEventListener("input",()=>{C.viewer.scaleFactor=parseFloat(b.viewerScaleSlider.value)/100,br(),C.mode==="viewer"&&Jt(!1)}),document.querySelectorAll("[data-quick-scale]").forEach(m=>{m.addEventListener("click",()=>{const d=parseFloat(m.dataset.quickScale);b.viewerScaleSlider.value=String(d),C.viewer.scaleFactor=d/100,br(),C.mode==="viewer"&&Jt(!1)})});const u=()=>{b.viewerSprueOptions.classList.toggle("hidden",!C.viewer.includeSprue),b.viewerSprueDesc.textContent=lh[C.viewer.sprueStyle]||"",b.viewerSprueDiamVal.textContent=`${C.viewer.sprueDiameterMm.toFixed(2)} mm`,b.viewerSprueLenVal.textContent=`${C.viewer.sprueLengthMm.toFixed(0)} mm`,b.viewerSprueEmbedVal.textContent=`${C.viewer.sprueEmbedMm.toFixed(1)} mm`};u(),b.viewerSprueOverride.addEventListener("change",()=>{C.viewer.overrideSprueLock=b.viewerSprueOverride.checked,Qa(),C.mode==="viewer"&&Jt(!1)}),b.viewerIncludeSprue.addEventListener("change",()=>{b.viewerIncludeSprue.disabled||(C.viewer.includeSprue=b.viewerIncludeSprue.checked,u(),C.mode==="viewer"&&Jt(!1))}),b.viewerSprueStyle.addEventListener("change",()=>{C.viewer.sprueStyle=b.viewerSprueStyle.value,u(),C.mode==="viewer"&&Jt(!1)}),b.viewerSprueSideGroup.addEventListener("click",m=>{const d=m.target.closest("[data-side]");if(d){C.viewer.sprueSide=d.dataset.side;for(const h of b.viewerSprueSideGroup.querySelectorAll(".seg-btn"))h.classList.toggle("active",h===d);C.mode==="viewer"&&Jt(!0)}}),b.viewerSprueDiam.addEventListener("input",()=>{C.viewer.sprueDiameterMm=parseFloat(b.viewerSprueDiam.value),u(),C.mode==="viewer"&&Jt(!1)}),b.viewerSprueLen.addEventListener("input",()=>{C.viewer.sprueLengthMm=parseFloat(b.viewerSprueLen.value),u(),C.mode==="viewer"&&Jt(!1)}),b.viewerSprueEmbed.addEventListener("input",()=>{C.viewer.sprueEmbedMm=parseFloat(b.viewerSprueEmbed.value),u(),C.mode==="viewer"&&Jt(!1)}),b.viewerStandOnSprue.addEventListener("change",()=>{C.viewer.standOnSprueBase=b.viewerStandOnSprue.checked,C.mode==="viewer"&&Jt(!0)}),b.viewerIncludeVents.addEventListener("change",()=>{C.viewer.includeVents=b.viewerIncludeVents.checked,C.mode==="viewer"&&Jt(!1)}),b.materialGroup.addEventListener("click",m=>{const d=m.target.closest("[data-mat]");if(!d)return;C.viewport.materialPreset=d.dataset.mat;for(const M of b.materialGroup.querySelectorAll(".tb-btn"))M.classList.toggle("active",M===d);const h=C.viewport.materialPreset==="draft";b.draftLegend.classList.toggle("hidden",!h),ks(),Jt(!1)}),b.pullAxisGroup.addEventListener("click",m=>{const d=m.target.closest("[data-pull]");if(!d)return;or(d.dataset.pull);const{geometry:h,scale:M}=is();h&&(dh(h,M),rs(h,M))}),b.toggleWireframe.addEventListener("click",()=>{C.viewport.wireframe=!C.viewport.wireframe,b.toggleWireframe.classList.toggle("active",C.viewport.wireframe),Jt(!1)}),b.toggleParting.addEventListener("click",()=>{C.viewport.showPartingPlane=!C.viewport.showPartingPlane,b.toggleParting.classList.toggle("active",C.viewport.showPartingPlane),si.visible=C.viewport.showPartingPlane}),b.toggleFlask.addEventListener("click",()=>{C.flask.showFlask=!C.flask.showFlask,b.toggleFlask.classList.toggle("active",C.flask.showFlask),ri.visible=C.flask.showFlask}),b.toggleGrid.addEventListener("click",()=>{C.viewport.showGrid=!C.viewport.showGrid,b.toggleGrid.classList.toggle("active",C.viewport.showGrid),Rc.visible=C.viewport.showGrid}),b.cameraGroup.addEventListener("click",m=>{const d=m.target.closest("[data-cam]");d&&es(d.dataset.cam)})}async function Jx(){const i=window.location.hostname;if(!(i!=="127.0.0.1"&&i!=="localhost"))try{const e=await fetch("/api/preloaded");if(!e.ok)return;const t=await e.json();if(!Array.isArray(t)||t.length===0)return;for(const n of t){const r=await fetch(`/api/preloaded/${n.index}`);if(!r.ok)continue;const s=await r.arrayBuffer();Ja(n.name,s,s.byteLength)}C.viewer.files.length>0&&Mr("viewer")}catch{}}function Oc(){const i=b.viewport.clientWidth,e=b.viewport.clientHeight;i===0||e===0||(Mn.aspect=i/e,Mn.updateProjectionMatrix(),Nn.setSize(i,e,!0),ks())}const Qx=new ResizeObserver(Oc);Qx.observe(b.viewport);function ph(){requestAnimationFrame(ph),Ct.update(),Nn.render(ei,Mn)}Kx();Va();br();Oc();qt(!0);ph();Jx();setTimeout(()=>ah().catch(()=>{}),800);
