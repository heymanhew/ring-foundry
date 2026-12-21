(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ec="183",as={ROTATE:0,DOLLY:1,PAN:2},ir={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rf=0,Yc=1,sf=2,Fa=1,af=2,Ns=3,or=0,In=1,Qt=2,Vi=0,os=1,jc=2,Zc=3,Kc=4,of=5,vr=100,lf=101,cf=102,uf=103,df=104,hf=200,ff=201,pf=202,mf=203,nl=204,il=205,gf=206,_f=207,vf=208,xf=209,Mf=210,Sf=211,yf=212,bf=213,Ef=214,rl=0,sl=1,al=2,ds=3,ol=4,ll=5,cl=6,ul=7,tc=0,wf=1,Tf=2,bi=0,Sd=1,yd=2,bd=3,nc=4,Ed=5,wd=6,Td=7,Ad=300,Tr=301,hs=302,go=303,_o=304,eo=306,dl=1e3,ki=1001,hl=1002,bn=1003,Af=1004,sa=1005,Cn=1006,vo=1007,Sr=1008,Zn=1009,Cd=1010,Rd=1011,Xs=1012,ic=1013,wi=1014,ci=1015,Hi=1016,rc=1017,sc=1018,$s=1020,Pd=35902,Dd=35899,Ld=1021,Id=1022,ui=1023,Wi=1026,yr=1027,ac=1028,oc=1029,fs=1030,lc=1031,cc=1033,Ua=33776,Na=33777,Oa=33778,Ba=33779,fl=35840,pl=35841,ml=35842,gl=35843,_l=36196,vl=37492,xl=37496,Ml=37488,Sl=37489,yl=37490,bl=37491,El=37808,wl=37809,Tl=37810,Al=37811,Cl=37812,Rl=37813,Pl=37814,Dl=37815,Ll=37816,Il=37817,Fl=37818,Ul=37819,Nl=37820,Ol=37821,Bl=36492,kl=36494,zl=36495,Vl=36283,Gl=36284,Hl=36285,Wl=36286,Cf=3200,uc=0,Rf=1,tr="",Yn="srgb",ps="srgb-linear",Ha="linear",Gt="srgb",Fr=7680,Jc=519,Pf=512,Df=513,Lf=514,dc=515,If=516,Ff=517,hc=518,Uf=519,Qc=35044,eu="300 es",yi=2e3,qs=2001;function Nf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){const i=Wa("canvas");return i.style.display="block",i}const tu={};function nu(...i){const e="THREE."+i.shift();console.log(e,...i)}function Fd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Fd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pt(...i){i=Fd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xa(...i){const e=i.join(" ");e in tu||(tu[e]=!0,ot(...i))}function Bf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const kf={[rl]:sl,[al]:cl,[ol]:ul,[ds]:ll,[sl]:rl,[cl]:al,[ul]:ol,[ll]:ds};class Cr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let iu=1234567;const zs=Math.PI/180,Ys=180/Math.PI;function gs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function fc(i,e){return(i%e+e)%e}function zf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Vf(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function Gf(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function Hf(i,e=1){return e-Math.abs(fc(i,e*2)-e)}function Wf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function $f(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qf(i,e){return i+Math.random()*(e-i)}function Yf(i){return i*(.5-Math.random())}function jf(i){i!==void 0&&(iu=i);let e=iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zf(i){return i*zs}function Kf(i){return i*Ys}function Jf(i){return(i&i-1)===0&&i!==0}function Qf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ep(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tp(i,e,t,n,r){const s=Math.cos,a=Math.sin,l=s(t/2),d=a(t/2),u=s((e+n)/2),h=a((e+n)/2),c=s((e-n)/2),o=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(r){case"XYX":i.set(l*h,d*c,d*o,l*u);break;case"YZY":i.set(d*o,l*h,d*c,l*u);break;case"ZXZ":i.set(d*c,d*o,l*h,l*u);break;case"XZX":i.set(l*h,d*p,d*f,l*u);break;case"YXY":i.set(d*f,l*h,d*p,l*u);break;case"ZYZ":i.set(d*p,d*f,l*h,l*u);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Er={DEG2RAD:zs,RAD2DEG:Ys,generateUUID:gs,clamp:yt,euclideanModulo:fc,mapLinear:zf,inverseLerp:Vf,lerp:Vs,damp:Gf,pingpong:Hf,smoothstep:Wf,smootherstep:Xf,randInt:$f,randFloat:qf,randFloatSpread:Yf,seededRandom:jf,degToRad:Zf,radToDeg:Kf,isPowerOfTwo:Jf,ceilPowerOfTwo:Qf,floorPowerOfTwo:ep,setQuaternionFromProperEuler:tp,normalize:Dn,denormalize:Jr};class ct{constructor(e=0,t=0){ct.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ti{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,l){let d=n[r+0],u=n[r+1],h=n[r+2],c=n[r+3],o=s[a+0],f=s[a+1],p=s[a+2],x=s[a+3];if(c!==x||d!==o||u!==f||h!==p){let g=d*o+u*f+h*p+c*x;g<0&&(o=-o,f=-f,p=-p,x=-x,g=-g);let m=1-l;if(g<.9995){const y=Math.acos(g),E=Math.sin(y);m=Math.sin(m*y)/E,l=Math.sin(l*y)/E,d=d*m+o*l,u=u*m+f*l,h=h*m+p*l,c=c*m+x*l}else{d=d*m+o*l,u=u*m+f*l,h=h*m+p*l,c=c*m+x*l;const y=1/Math.sqrt(d*d+u*u+h*h+c*c);d*=y,u*=y,h*=y,c*=y}}e[t]=d,e[t+1]=u,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,r,s,a){const l=n[r],d=n[r+1],u=n[r+2],h=n[r+3],c=s[a],o=s[a+1],f=s[a+2],p=s[a+3];return e[t]=l*p+h*c+d*f-u*o,e[t+1]=d*p+h*o+u*c-l*f,e[t+2]=u*p+h*f+l*o-d*c,e[t+3]=h*p-l*c-d*o-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,d=Math.sin,u=l(n/2),h=l(r/2),c=l(s/2),o=d(n/2),f=d(r/2),p=d(s/2);switch(a){case"XYZ":this._x=o*h*c+u*f*p,this._y=u*f*c-o*h*p,this._z=u*h*p+o*f*c,this._w=u*h*c-o*f*p;break;case"YXZ":this._x=o*h*c+u*f*p,this._y=u*f*c-o*h*p,this._z=u*h*p-o*f*c,this._w=u*h*c+o*f*p;break;case"ZXY":this._x=o*h*c-u*f*p,this._y=u*f*c+o*h*p,this._z=u*h*p+o*f*c,this._w=u*h*c-o*f*p;break;case"ZYX":this._x=o*h*c-u*f*p,this._y=u*f*c+o*h*p,this._z=u*h*p-o*f*c,this._w=u*h*c+o*f*p;break;case"YZX":this._x=o*h*c+u*f*p,this._y=u*f*c+o*h*p,this._z=u*h*p-o*f*c,this._w=u*h*c-o*f*p;break;case"XZY":this._x=o*h*c-u*f*p,this._y=u*f*c-o*h*p,this._z=u*h*p+o*f*c,this._w=u*h*c+o*f*p;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],l=t[5],d=t[9],u=t[2],h=t[6],c=t[10],o=n+l+c;if(o>0){const f=.5/Math.sqrt(o+1);this._w=.25/f,this._x=(h-d)*f,this._y=(s-u)*f,this._z=(a-r)*f}else if(n>l&&n>c){const f=2*Math.sqrt(1+n-l-c);this._w=(h-d)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+u)/f}else if(l>c){const f=2*Math.sqrt(1+l-n-c);this._w=(s-u)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(d+h)/f}else{const f=2*Math.sqrt(1+c-n-l);this._w=(a-r)/f,this._x=(s+u)/f,this._y=(d+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,l=t._x,d=t._y,u=t._z,h=t._w;return this._x=n*h+a*l+r*u-s*d,this._y=r*h+a*d+s*l-n*u,this._z=s*h+a*u+n*d-r*l,this._w=a*h-n*l-r*d-s*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,s=-s,a=-a,l=-l);let d=1-t;if(l<.9995){const u=Math.acos(l),h=Math.sin(u);d=Math.sin(d*u)/h,t=Math.sin(t*u)/h,this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+s*t,this._w=this._w*d+a*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+s*t,this._w=this._w*d+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ru.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,l=e.z,d=e.w,u=2*(a*r-l*n),h=2*(l*t-s*r),c=2*(s*n-a*t);return this.x=t+d*u+a*c-l*h,this.y=n+d*h+l*u-s*c,this.z=r+d*c+s*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,l=t.y,d=t.z;return this.x=r*d-s*l,this.y=s*a-n*d,this.z=n*l-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xo.copy(this).projectOnVector(e),this.sub(xo)}reflect(e){return this.sub(xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xo=new O,ru=new Ti;class vt{constructor(e,t,n,r,s,a,l,d,u){vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,d,u)}set(e,t,n,r,s,a,l,d,u){const h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=t,h[4]=s,h[5]=d,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[3],d=n[6],u=n[1],h=n[4],c=n[7],o=n[2],f=n[5],p=n[8],x=r[0],g=r[3],m=r[6],y=r[1],E=r[4],S=r[7],C=r[2],A=r[5],D=r[8];return s[0]=a*x+l*y+d*C,s[3]=a*g+l*E+d*A,s[6]=a*m+l*S+d*D,s[1]=u*x+h*y+c*C,s[4]=u*g+h*E+c*A,s[7]=u*m+h*S+c*D,s[2]=o*x+f*y+p*C,s[5]=o*g+f*E+p*A,s[8]=o*m+f*S+p*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],d=e[6],u=e[7],h=e[8];return t*a*h-t*l*u-n*s*h+n*l*d+r*s*u-r*a*d}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],d=e[6],u=e[7],h=e[8],c=h*a-l*u,o=l*d-h*s,f=u*s-a*d,p=t*c+n*o+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=c*x,e[1]=(r*u-h*n)*x,e[2]=(l*n-r*a)*x,e[3]=o*x,e[4]=(h*t-r*d)*x,e[5]=(r*s-l*t)*x,e[6]=f*x,e[7]=(n*d-u*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,l){const d=Math.cos(s),u=Math.sin(s);return this.set(n*d,n*u,-n*(d*a+u*l)+a+e,-r*u,r*d,-r*(-u*a+d*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Mo=new vt,su=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){const i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Gt&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(r.r=ls(r.r),r.g=ls(r.g),r.b=ls(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===tr?Ha:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Xa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Xa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:e,whitePoint:n,transfer:Ha,toXYZ:su,fromXYZ:au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:n,transfer:Gt,toXYZ:su,fromXYZ:au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),i}const Dt=np();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ur;class ip{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ur===void 0&&(Ur=Wa("canvas")),Ur.width=e.width,Ur.height=e.height;const r=Ur.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Gi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rp=0;class pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(So(r[a].image)):s.push(So(r[a]))}else s=So(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ip.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}let sp=0;const yo=new O;class Fn extends Cr{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,n=ki,r=ki,s=Cn,a=Sr,l=ui,d=Zn,u=Fn.DEFAULT_ANISOTROPY,h=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=gs(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=d,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yo).x}get height(){return this.source.getSize(yo).y}get depth(){return this.source.getSize(yo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dl:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dl:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Ad;Fn.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,t=0,n=0,r=1){an.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const d=e.elements,u=d[0],h=d[4],c=d[8],o=d[1],f=d[5],p=d[9],x=d[2],g=d[6],m=d[10];if(Math.abs(h-o)<.01&&Math.abs(c-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+o)<.1&&Math.abs(c+x)<.1&&Math.abs(p+g)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(u+1)/2,S=(f+1)/2,C=(m+1)/2,A=(h+o)/4,D=(c+x)/4,M=(p+g)/4;return E>S&&E>C?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=A/n,s=D/n):S>C?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=A/r,s=M/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=D/s,r=M/s),this.set(n,r,s,t),this}let y=Math.sqrt((g-p)*(g-p)+(c-x)*(c-x)+(o-h)*(o-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(c-x)/y,this.z=(o-h)/y,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ap extends Cr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new Fn(r),a=n.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new pc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends ap{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ud extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class op extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wt{constructor(e,t,n,r,s,a,l,d,u,h,c,o,f,p,x,g){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,l,d,u,h,c,o,f,p,x,g)}set(e,t,n,r,s,a,l,d,u,h,c,o,f,p,x,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=l,m[13]=d,m[2]=u,m[6]=h,m[10]=c,m[14]=o,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Nr.setFromMatrixColumn(e,0).length(),s=1/Nr.setFromMatrixColumn(e,1).length(),a=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),d=Math.cos(r),u=Math.sin(r),h=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){const o=a*h,f=a*c,p=l*h,x=l*c;t[0]=d*h,t[4]=-d*c,t[8]=u,t[1]=f+p*u,t[5]=o-x*u,t[9]=-l*d,t[2]=x-o*u,t[6]=p+f*u,t[10]=a*d}else if(e.order==="YXZ"){const o=d*h,f=d*c,p=u*h,x=u*c;t[0]=o+x*l,t[4]=p*l-f,t[8]=a*u,t[1]=a*c,t[5]=a*h,t[9]=-l,t[2]=f*l-p,t[6]=x+o*l,t[10]=a*d}else if(e.order==="ZXY"){const o=d*h,f=d*c,p=u*h,x=u*c;t[0]=o-x*l,t[4]=-a*c,t[8]=p+f*l,t[1]=f+p*l,t[5]=a*h,t[9]=x-o*l,t[2]=-a*u,t[6]=l,t[10]=a*d}else if(e.order==="ZYX"){const o=a*h,f=a*c,p=l*h,x=l*c;t[0]=d*h,t[4]=p*u-f,t[8]=o*u+x,t[1]=d*c,t[5]=x*u+o,t[9]=f*u-p,t[2]=-u,t[6]=l*d,t[10]=a*d}else if(e.order==="YZX"){const o=a*d,f=a*u,p=l*d,x=l*u;t[0]=d*h,t[4]=x-o*c,t[8]=p*c+f,t[1]=c,t[5]=a*h,t[9]=-l*h,t[2]=-u*h,t[6]=f*c+p,t[10]=o-x*c}else if(e.order==="XZY"){const o=a*d,f=a*u,p=l*d,x=l*u;t[0]=d*h,t[4]=-c,t[8]=u*h,t[1]=o*c+x,t[5]=a*h,t[9]=f*c-p,t[2]=p*c-f,t[6]=l*h,t[10]=x*c+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lp,e,cp)}lookAt(e,t,n){const r=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Yi.crossVectors(n,$n),Yi.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Yi.crossVectors(n,$n)),Yi.normalize(),aa.crossVectors($n,Yi),r[0]=Yi.x,r[4]=aa.x,r[8]=$n.x,r[1]=Yi.y,r[5]=aa.y,r[9]=$n.y,r[2]=Yi.z,r[6]=aa.z,r[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],l=n[4],d=n[8],u=n[12],h=n[1],c=n[5],o=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],E=n[7],S=n[11],C=n[15],A=r[0],D=r[4],M=r[8],T=r[12],G=r[1],F=r[5],I=r[9],V=r[13],H=r[2],z=r[6],k=r[10],Y=r[14],ie=r[3],re=r[7],fe=r[11],Ee=r[15];return s[0]=a*A+l*G+d*H+u*ie,s[4]=a*D+l*F+d*z+u*re,s[8]=a*M+l*I+d*k+u*fe,s[12]=a*T+l*V+d*Y+u*Ee,s[1]=h*A+c*G+o*H+f*ie,s[5]=h*D+c*F+o*z+f*re,s[9]=h*M+c*I+o*k+f*fe,s[13]=h*T+c*V+o*Y+f*Ee,s[2]=p*A+x*G+g*H+m*ie,s[6]=p*D+x*F+g*z+m*re,s[10]=p*M+x*I+g*k+m*fe,s[14]=p*T+x*V+g*Y+m*Ee,s[3]=y*A+E*G+S*H+C*ie,s[7]=y*D+E*F+S*z+C*re,s[11]=y*M+E*I+S*k+C*fe,s[15]=y*T+E*V+S*Y+C*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],l=e[5],d=e[9],u=e[13],h=e[2],c=e[6],o=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],y=d*f-u*o,E=l*f-u*c,S=l*o-d*c,C=a*f-u*h,A=a*o-d*h,D=a*c-l*h;return t*(x*y-g*E+m*S)-n*(p*y-g*C+m*A)+r*(p*E-x*C+m*D)-s*(p*S-x*A+g*D)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],l=e[5],d=e[6],u=e[7],h=e[8],c=e[9],o=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=t*l-n*a,E=t*d-r*a,S=t*u-s*a,C=n*d-r*l,A=n*u-s*l,D=r*u-s*d,M=h*x-c*p,T=h*g-o*p,G=h*m-f*p,F=c*g-o*x,I=c*m-f*x,V=o*m-f*g,H=y*V-E*I+S*F+C*G-A*T+D*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/H;return e[0]=(l*V-d*I+u*F)*z,e[1]=(r*I-n*V-s*F)*z,e[2]=(x*D-g*A+m*C)*z,e[3]=(o*A-c*D-f*C)*z,e[4]=(d*G-a*V-u*T)*z,e[5]=(t*V-r*G+s*T)*z,e[6]=(g*S-p*D-m*E)*z,e[7]=(h*D-o*S+f*E)*z,e[8]=(a*I-l*G+u*M)*z,e[9]=(n*G-t*I-s*M)*z,e[10]=(p*A-x*S+m*y)*z,e[11]=(c*S-h*A-f*y)*z,e[12]=(l*T-a*F-d*M)*z,e[13]=(t*F-n*T+r*M)*z,e[14]=(x*E-p*C-g*y)*z,e[15]=(h*C-c*E+o*y)*z,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,l=e.y,d=e.z,u=s*a,h=s*l;return this.set(u*a+n,u*l-r*d,u*d+r*l,0,u*l+r*d,h*l+n,h*d-r*a,0,u*d-r*l,h*d+r*a,s*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,l=t._z,d=t._w,u=s+s,h=a+a,c=l+l,o=s*u,f=s*h,p=s*c,x=a*h,g=a*c,m=l*c,y=d*u,E=d*h,S=d*c,C=n.x,A=n.y,D=n.z;return r[0]=(1-(x+m))*C,r[1]=(f+S)*C,r[2]=(p-E)*C,r[3]=0,r[4]=(f-S)*A,r[5]=(1-(o+m))*A,r[6]=(g+y)*A,r[7]=0,r[8]=(p+E)*D,r[9]=(g-y)*D,r[10]=(1-(o+x))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Nr.set(r[0],r[1],r[2]).length();const l=Nr.set(r[4],r[5],r[6]).length(),d=Nr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ti.copy(this);const u=1/a,h=1/l,c=1/d;return ti.elements[0]*=u,ti.elements[1]*=u,ti.elements[2]*=u,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=c,ti.elements[9]*=c,ti.elements[10]*=c,t.setFromRotationMatrix(ti),n.x=a,n.y=l,n.z=d,this}makePerspective(e,t,n,r,s,a,l=yi,d=!1){const u=this.elements,h=2*s/(t-e),c=2*s/(n-r),o=(t+e)/(t-e),f=(n+r)/(n-r);let p,x;if(d)p=s/(a-s),x=a*s/(a-s);else if(l===yi)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(l===qs)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=o,u[12]=0,u[1]=0,u[5]=c,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,r,s,a,l=yi,d=!1){const u=this.elements,h=2/(t-e),c=2/(n-r),o=-(t+e)/(t-e),f=-(n+r)/(n-r);let p,x;if(d)p=1/(a-s),x=a/(a-s);else if(l===yi)p=-2/(a-s),x=-(a+s)/(a-s);else if(l===qs)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=o,u[1]=0,u[5]=c,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=p,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Nr=new O,ti=new Wt,lp=new O(0,0,0),cp=new O(1,1,1),Yi=new O,aa=new O,$n=new O,ou=new Wt,lu=new Ti;class di{constructor(e=0,t=0,n=0,r=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],l=r[8],d=r[1],u=r[5],h=r[9],c=r[2],o=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(o,u),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(d,u)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(o,f),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class mc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let up=0;const cu=new O,Or=new Ti,Pi=new Wt,oa=new O,Es=new O,dp=new O,hp=new Ti,uu=new O(1,0,0),du=new O(0,1,0),hu=new O(0,0,1),fu={type:"added"},fp={type:"removed"},Br={type:"childadded",child:null},bo={type:"childremoved",child:null};class pn extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new O,t=new di,n=new Ti,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Wt},normalMatrix:{value:new vt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(du,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(du,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Es,oa,this.up):Pi.lookAt(oa,Es,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(Pi),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fu),Br.child=e,this.dispatchEvent(Br),Br.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fu),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,d){return l[d.uuid]===void 0&&(l[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const d=l.shapes;if(Array.isArray(d))for(let u=0,h=d.length;u<h;u++){const c=d[u];s(e.shapes,c)}else s(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let d=0,u=this.material.length;d<u;d++)l.push(s(e.materials,this.material[d]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const d=this.animations[l];r.animations.push(s(e.animations,d))}}if(t){const l=a(e.geometries),d=a(e.materials),u=a(e.textures),h=a(e.images),c=a(e.shapes),o=a(e.skeletons),f=a(e.animations),p=a(e.nodes);l.length>0&&(n.geometries=l),d.length>0&&(n.materials=d),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),c.length>0&&(n.shapes=c),o.length>0&&(n.skeletons=o),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(l){const d=[];for(const u in l){const h=l[u];delete h.metadata,d.push(h)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}pn.DEFAULT_UP=new O(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class zi extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pp={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const l=this._targetRay,d=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),m=this._getHandJoint(u,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],o=h.position.distanceTo(c.position),f=.02,p=.005;u.inputState.pinching&&o>f+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&o<=f-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(d.matrix.fromArray(s.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,s.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(s.linearVelocity)):d.hasLinearVelocity=!1,s.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(s.angularVelocity)):d.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return l!==null&&(l.visible=r!==null),d!==null&&(d.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new zi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},la={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class bt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=fc(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=wo(a,s,e+1/3),this.g=wo(a,s,e),this.b=wo(a,s,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Yn){function n(s){s!==void 0&&parseFloat(s)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){const n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return Dt.workingToColorSpace(Tn.copy(this),e),Math.round(yt(Tn.r*255,0,255))*65536+Math.round(yt(Tn.g*255,0,255))*256+Math.round(yt(Tn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Tn.copy(this),t);const n=Tn.r,r=Tn.g,s=Tn.b,a=Math.max(n,r,s),l=Math.min(n,r,s);let d,u;const h=(l+a)/2;if(l===a)d=0,u=0;else{const c=a-l;switch(u=h<=.5?c/(a+l):c/(2-a-l),a){case n:d=(r-s)/c+(r<s?6:0);break;case r:d=(s-n)/c+2;break;case s:d=(n-r)/c+4;break}d/=6}return e.h=d,e.s=u,e.l=h,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Yn){Dt.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,n=Tn.g,r=Tn.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(la);const n=Vs(ji.h,la.h,t),r=Vs(ji.s,la.s,t),s=Vs(ji.l,la.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new bt;bt.NAMES=Nd;class Od extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ni=new O,Di=new O,To=new O,Li=new O,kr=new O,zr=new O,pu=new O,Ao=new O,Co=new O,Ro=new O,Po=new an,Do=new an,Lo=new an;class li{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ni.subVectors(e,t),r.cross(ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ni.subVectors(r,t),Di.subVectors(n,t),To.subVectors(e,t);const a=ni.dot(ni),l=ni.dot(Di),d=ni.dot(To),u=Di.dot(Di),h=Di.dot(To),c=a*u-l*l;if(c===0)return s.set(0,0,0),null;const o=1/c,f=(u*d-l*h)*o,p=(a*h-l*d)*o;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,r,s,a,l,d){return this.getBarycoord(e,t,n,r,Li)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,Li.x),d.addScaledVector(a,Li.y),d.addScaledVector(l,Li.z),d)}static getInterpolatedAttribute(e,t,n,r,s,a){return Po.setScalar(0),Do.setScalar(0),Lo.setScalar(0),Po.fromBufferAttribute(e,t),Do.fromBufferAttribute(e,n),Lo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Po,s.x),a.addScaledVector(Do,s.y),a.addScaledVector(Lo,s.z),a}static isFrontFacing(e,t,n,r){return ni.subVectors(n,t),Di.subVectors(e,t),ni.cross(Di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ni.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return li.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,l;kr.subVectors(r,n),zr.subVectors(s,n),Ao.subVectors(e,n);const d=kr.dot(Ao),u=zr.dot(Ao);if(d<=0&&u<=0)return t.copy(n);Co.subVectors(e,r);const h=kr.dot(Co),c=zr.dot(Co);if(h>=0&&c<=h)return t.copy(r);const o=d*c-h*u;if(o<=0&&d>=0&&h<=0)return a=d/(d-h),t.copy(n).addScaledVector(kr,a);Ro.subVectors(e,s);const f=kr.dot(Ro),p=zr.dot(Ro);if(p>=0&&f<=p)return t.copy(s);const x=f*u-d*p;if(x<=0&&u>=0&&p<=0)return l=u/(u-p),t.copy(n).addScaledVector(zr,l);const g=h*p-f*c;if(g<=0&&c-h>=0&&f-p>=0)return pu.subVectors(s,r),l=(c-h)/(c-h+(f-p)),t.copy(r).addScaledVector(pu,l);const m=1/(g+x+o);return a=x*m,l=o*m,t.copy(n).addScaledVector(kr,a).addScaledVector(zr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ai{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(s,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),ua.subVectors(this.max,ws),Vr.subVectors(e.a,ws),Gr.subVectors(e.b,ws),Hr.subVectors(e.c,ws),Zi.subVectors(Gr,Vr),Ki.subVectors(Hr,Gr),dr.subVectors(Vr,Hr);let t=[0,-Zi.z,Zi.y,0,-Ki.z,Ki.y,0,-dr.z,dr.y,Zi.z,0,-Zi.x,Ki.z,0,-Ki.x,dr.z,0,-dr.x,-Zi.y,Zi.x,0,-Ki.y,Ki.x,0,-dr.y,dr.x,0];return!Io(t,Vr,Gr,Hr,ua)||(t=[1,0,0,0,1,0,0,0,1],!Io(t,Vr,Gr,Hr,ua))?!1:(da.crossVectors(Zi,Ki),t=[da.x,da.y,da.z],Io(t,Vr,Gr,Hr,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ii=[new O,new O,new O,new O,new O,new O,new O,new O],ii=new O,ca=new Ai,Vr=new O,Gr=new O,Hr=new O,Zi=new O,Ki=new O,dr=new O,ws=new O,ua=new O,da=new O,hr=new O;function Io(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){hr.fromArray(i,s);const l=r.x*Math.abs(hr.x)+r.y*Math.abs(hr.y)+r.z*Math.abs(hr.z),d=e.dot(hr),u=t.dot(hr),h=n.dot(hr);if(Math.max(-Math.max(d,u,h),Math.min(d,u,h))>l)return!1}return!0}const ln=new O,ha=new ct;let mp=0;class cn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),r=Dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Dn(t,this.array),n=Dn(n,this.array),r=Dn(r,this.array),s=Dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}}class Bd extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class kd extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qt extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const gp=new Ai,Ts=new O,Fo=new O;class Rr{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);const t=Ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ts,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(Fo)),this.expandByPoint(Ts.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _p=0;const Qn=new Wt,Uo=new pn,Wr=new O,qn=new Ai,As=new Ai,xn=new O;class Yt extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nf(e)?kd:Bd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return Uo.lookAt(e),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];As.setFromBufferAttribute(l),this.morphTargetsRelative?(xn.addVectors(qn.min,As.min),qn.expandByPoint(xn),xn.addVectors(qn.max,As.max),qn.expandByPoint(xn)):(qn.expandByPoint(As.min),qn.expandByPoint(As.max))}qn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(xn));if(t)for(let s=0,a=t.length;s<a;s++){const l=t[s],d=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)xn.fromBufferAttribute(l,u),d&&(Wr.fromBufferAttribute(e,u),xn.add(Wr)),r=Math.max(r,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),l=[],d=[];for(let M=0;M<n.count;M++)l[M]=new O,d[M]=new O;const u=new O,h=new O,c=new O,o=new ct,f=new ct,p=new ct,x=new O,g=new O;function m(M,T,G){u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,T),c.fromBufferAttribute(n,G),o.fromBufferAttribute(s,M),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,G),h.sub(u),c.sub(u),f.sub(o),p.sub(o);const F=1/(f.x*p.y-p.x*f.y);isFinite(F)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(c,-f.y).multiplyScalar(F),g.copy(c).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(F),l[M].add(x),l[T].add(x),l[G].add(x),d[M].add(g),d[T].add(g),d[G].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let M=0,T=y.length;M<T;++M){const G=y[M],F=G.start,I=G.count;for(let V=F,H=F+I;V<H;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const E=new O,S=new O,C=new O,A=new O;function D(M){C.fromBufferAttribute(r,M),A.copy(C);const T=l[M];E.copy(T),E.sub(C.multiplyScalar(C.dot(T))).normalize(),S.crossVectors(A,T);const F=S.dot(d[M])<0?-1:1;a.setXYZW(M,E.x,E.y,E.z,F)}for(let M=0,T=y.length;M<T;++M){const G=y[M],F=G.start,I=G.count;for(let V=F,H=F+I;V<H;V+=3)D(e.getX(V+0)),D(e.getX(V+1)),D(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,f=n.count;o<f;o++)n.setXYZ(o,0,0,0);const r=new O,s=new O,a=new O,l=new O,d=new O,u=new O,h=new O,c=new O;if(e)for(let o=0,f=e.count;o<f;o+=3){const p=e.getX(o+0),x=e.getX(o+1),g=e.getX(o+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,s),c.subVectors(r,s),h.cross(c),l.fromBufferAttribute(n,p),d.fromBufferAttribute(n,x),u.fromBufferAttribute(n,g),l.add(h),d.add(h),u.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,d.x,d.y,d.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let o=0,f=t.count;o<f;o+=3)r.fromBufferAttribute(t,o+0),s.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),h.subVectors(a,s),c.subVectors(r,s),h.cross(c),n.setXYZ(o+0,h.x,h.y,h.z),n.setXYZ(o+1,h.x,h.y,h.z),n.setXYZ(o+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(l,d){const u=l.array,h=l.itemSize,c=l.normalized,o=new u.constructor(d.length*h);let f=0,p=0;for(let x=0,g=d.length;x<g;x++){l.isInterleavedBufferAttribute?f=d[x]*l.data.stride+l.offset:f=d[x]*h;for(let m=0;m<h;m++)o[p++]=u[f++]}return new cn(o,h,c)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,n=this.index.array,r=this.attributes;for(const l in r){const d=r[l],u=e(d,n);t.setAttribute(l,u)}const s=this.morphAttributes;for(const l in s){const d=[],u=s[l];for(let h=0,c=u.length;h<c;h++){const o=u[h],f=e(o,n);d.push(f)}t.morphAttributes[l]=d}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,d=a.length;l<d;l++){const u=a[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const u in d)d[u]!==void 0&&(e[u]=d[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const d in n){const u=n[d];e.data.attributes[d]=u.toJSON(e.data)}const r={};let s=!1;for(const d in this.morphAttributes){const u=this.morphAttributes[d],h=[];for(let c=0,o=u.length;c<o;c++){const f=u[c];h.push(f.toJSON(e.data))}h.length>0&&(r[d]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const u in r){const h=r[u];this.setAttribute(u,h.clone(t))}const s=e.morphAttributes;for(const u in s){const h=[],c=s[u];for(let o=0,f=c.length;o<f;o++)h.push(c[o].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,h=a.length;u<h;u++){const c=a[u];this.addGroup(c.start,c.count,c.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let vp=0;class Pr extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=os,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==or&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==vr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const l in s){const d=s[l];delete d.metadata,a.push(d)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Fi=new O,No=new O,fa=new O,Ji=new O,Oo=new O,pa=new O,Bo=new O;class to{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){No.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(No);const s=e.distanceTo(t)*.5,a=-this.direction.dot(fa),l=Ji.dot(this.direction),d=-Ji.dot(fa),u=Ji.lengthSq(),h=Math.abs(1-a*a);let c,o,f,p;if(h>0)if(c=a*d-l,o=a*l-d,p=s*h,c>=0)if(o>=-p)if(o<=p){const x=1/h;c*=x,o*=x,f=c*(c+a*o+2*l)+o*(a*c+o+2*d)+u}else o=s,c=Math.max(0,-(a*o+l)),f=-c*c+o*(o+2*d)+u;else o=-s,c=Math.max(0,-(a*o+l)),f=-c*c+o*(o+2*d)+u;else o<=-p?(c=Math.max(0,-(-a*s+l)),o=c>0?-s:Math.min(Math.max(-s,-d),s),f=-c*c+o*(o+2*d)+u):o<=p?(c=0,o=Math.min(Math.max(-s,-d),s),f=o*(o+2*d)+u):(c=Math.max(0,-(a*s+l)),o=c>0?s:Math.min(Math.max(-s,-d),s),f=-c*c+o*(o+2*d)+u);else o=a>0?-s:s,c=Math.max(0,-(a*o+l)),f=-c*c+o*(o+2*d)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(No).addScaledVector(fa,o),f}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);const n=Fi.dot(this.direction),r=Fi.dot(Fi)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),l=n-a,d=n+a;return d<0?null:l<0?this.at(d,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,l,d;const u=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,o=this.origin;return u>=0?(n=(e.min.x-o.x)*u,r=(e.max.x-o.x)*u):(n=(e.max.x-o.x)*u,r=(e.min.x-o.x)*u),h>=0?(s=(e.min.y-o.y)*h,a=(e.max.y-o.y)*h):(s=(e.max.y-o.y)*h,a=(e.min.y-o.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),c>=0?(l=(e.min.z-o.z)*c,d=(e.max.z-o.z)*c):(l=(e.max.z-o.z)*c,d=(e.min.z-o.z)*c),n>d||l>r)||((l>n||n!==n)&&(n=l),(d<r||r!==r)&&(r=d),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,r,s){Oo.subVectors(t,e),pa.subVectors(n,e),Bo.crossVectors(Oo,pa);let a=this.direction.dot(Bo),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Ji.subVectors(this.origin,e);const d=l*this.direction.dot(pa.crossVectors(Ji,pa));if(d<0)return null;const u=l*this.direction.dot(Oo.cross(Ji));if(u<0||d+u>a)return null;const h=-l*Ji.dot(Bo);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hi extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mu=new Wt,fr=new to,ma=new Rr,gu=new O,ga=new O,_a=new O,va=new O,ko=new O,xa=new O,_u=new O,Ma=new O;class Ht extends pn{constructor(e=new Yt,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){xa.set(0,0,0);for(let d=0,u=s.length;d<u;d++){const h=l[d],c=s[d];h!==0&&(ko.fromBufferAttribute(c,e),a?xa.addScaledVector(ko,h):xa.addScaledVector(ko.sub(t),h))}t.add(xa)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),fr.copy(e.ray).recast(e.near),!(ma.containsPoint(fr.origin)===!1&&(fr.intersectSphere(ma,gu)===null||fr.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(mu.copy(s).invert(),fr.copy(e.ray).applyMatrix4(mu),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,l=s.index,d=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,c=s.attributes.normal,o=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,x=o.length;p<x;p++){const g=o[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,C=E;S<C;S+=3){const A=l.getX(S),D=l.getX(S+1),M=l.getX(S+2);r=Sa(this,m,e,n,u,h,c,A,D,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=l.getX(g),E=l.getX(g+1),S=l.getX(g+2);r=Sa(this,a,e,n,u,h,c,y,E,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(d!==void 0)if(Array.isArray(a))for(let p=0,x=o.length;p<x;p++){const g=o[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(d.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,C=E;S<C;S+=3){const A=S,D=S+1,M=S+2;r=Sa(this,m,e,n,u,h,c,A,D,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const p=Math.max(0,f.start),x=Math.min(d.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=g,E=g+1,S=g+2;r=Sa(this,a,e,n,u,h,c,y,E,S),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function xp(i,e,t,n,r,s,a,l){let d;if(e.side===In?d=n.intersectTriangle(a,s,r,!0,l):d=n.intersectTriangle(r,s,a,e.side===or,l),d===null)return null;Ma.copy(l),Ma.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Ma);return u<t.near||u>t.far?null:{distance:u,point:Ma.clone(),object:i}}function Sa(i,e,t,n,r,s,a,l,d,u){i.getVertexPosition(l,ga),i.getVertexPosition(d,_a),i.getVertexPosition(u,va);const h=xp(i,e,t,n,ga,_a,va,_u);if(h){const c=new O;li.getBarycoord(_u,ga,_a,va,c),r&&(h.uv=li.getInterpolatedAttribute(r,l,d,u,c,new ct)),s&&(h.uv1=li.getInterpolatedAttribute(s,l,d,u,c,new ct)),a&&(h.normal=li.getInterpolatedAttribute(a,l,d,u,c,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const o={a:l,b:d,c:u,normal:new O,materialIndex:0};li.getNormal(ga,_a,va,o.normal),h.face=o,h.barycoord=c}return h}class zd extends Fn{constructor(e=null,t=1,n=1,r,s,a,l,d,u=bn,h=bn,c,o){super(null,a,l,d,u,h,r,s,c,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vu extends cn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xr=new Wt,xu=new Wt,ya=[],Mu=new Ai,Mp=new Wt,Cs=new Ht,Rs=new Rr;class Sp extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vu(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Mp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Mu.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(Mu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),Rs.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let l=0;l<n.length;l++)n[l]=r[a+l]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xr),xu.multiplyMatrices(n,Xr),Cs.matrixWorld=xu,Cs.raycast(e,ya);for(let a=0,l=ya.length;a<l;a++){const d=ya[a];d.instanceId=s,d.object=this,t.push(d)}ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zd(new Float32Array(r*this.count),r,this.count,ac,ci));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<n.length;u++)a+=n[u];const l=this.geometry.morphTargetsRelative?1:1-a,d=r*e;s[d]=l,s.set(n,d+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zo=new O,yp=new O,bp=new vt;class Ni{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=zo.subVectors(n,t).cross(yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(zo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||bp.getNormalMatrix(e),r=this.coplanarPoint(zo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pr=new Rr,Ep=new ct(.5,.5),ba=new O;class gc{constructor(e=new Ni,t=new Ni,n=new Ni,r=new Ni,s=new Ni,a=new Ni){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){const r=this.planes,s=e.elements,a=s[0],l=s[1],d=s[2],u=s[3],h=s[4],c=s[5],o=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],y=s[12],E=s[13],S=s[14],C=s[15];if(r[0].setComponents(u-a,f-h,m-p,C-y).normalize(),r[1].setComponents(u+a,f+h,m+p,C+y).normalize(),r[2].setComponents(u+l,f+c,m+x,C+E).normalize(),r[3].setComponents(u-l,f-c,m-x,C-E).normalize(),n)r[4].setComponents(d,o,g,S).normalize(),r[5].setComponents(u-d,f-o,m-g,C-S).normalize();else if(r[4].setComponents(u-d,f-o,m-g,C-S).normalize(),t===yi)r[5].setComponents(u+d,f+o,m+g,C+S).normalize();else if(t===qs)r[5].setComponents(d,o,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);const t=Ep.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ba.x=r.normal.x>0?e.max.x:e.min.x,ba.y=r.normal.y>0?e.max.y:e.min.y,ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ar extends Pr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $a=new O,qa=new O,Su=new Wt,Ps=new to,Ea=new Rr,Vo=new O,yu=new O;class js extends pn{constructor(e=new Yt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)$a.fromBufferAttribute(t,r-1),qa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=$a.distanceTo(qa);e.setAttribute("lineDistance",new qt(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ea.radius+=s,e.ray.intersectsSphere(Ea)===!1)return;Su.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Su);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),d=l*l,u=this.isLineSegments?2:1,h=n.index,o=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=u){const m=h.getX(x),y=h.getX(x+1),E=wa(this,e,Ps,d,m,y,x);E&&t.push(E)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(f),m=wa(this,e,Ps,d,x,g,p-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(o.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=u){const m=wa(this,e,Ps,d,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=wa(this,e,Ps,d,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function wa(i,e,t,n,r,s,a){const l=i.geometry.attributes.position;if($a.fromBufferAttribute(l,r),qa.fromBufferAttribute(l,s),t.distanceSqToSegment($a,qa,Vo,yu)>n)return;Vo.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(Vo);if(!(u<e.near||u>e.far))return{distance:u,point:yu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const bu=new O,Eu=new O;class wp extends js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)bu.fromBufferAttribute(t,r),Eu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+bu.distanceTo(Eu);e.setAttribute("lineDistance",new qt(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tp extends js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Vd extends Fn{constructor(e=[],t=Tr,n,r,s,a,l,d,u,h){super(e,t,n,r,s,a,l,d,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zs extends Fn{constructor(e,t,n=wi,r,s,a,l=bn,d=bn,u,h=Wi,c=1){if(h!==Wi&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const o={width:e,height:t,depth:c};super(o,r,s,a,l,d,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ap extends Zs{constructor(e,t=wi,n=Tr,r,s,a=bn,l=bn,d,u=Wi){const h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,l,d,u),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gd extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class _s extends Yt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const d=[],u=[],h=[],c=[];let o=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(d),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(c,2));function p(x,g,m,y,E,S,C,A,D,M,T){const G=S/D,F=C/M,I=S/2,V=C/2,H=A/2,z=D+1,k=M+1;let Y=0,ie=0;const re=new O;for(let fe=0;fe<k;fe++){const Ee=fe*F-V;for(let Ae=0;Ae<z;Ae++){const ze=Ae*G-I;re[x]=ze*y,re[g]=Ee*E,re[m]=H,u.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[m]=A>0?1:-1,h.push(re.x,re.y,re.z),c.push(Ae/D),c.push(1-fe/M),Y+=1}}for(let fe=0;fe<M;fe++)for(let Ee=0;Ee<D;Ee++){const Ae=o+Ee+z*fe,ze=o+Ee+z*(fe+1),pt=o+(Ee+1)+z*(fe+1),ht=o+(Ee+1)+z*fe;d.push(Ae,ze,ht),d.push(ze,pt,ht),ie+=6}l.addGroup(f,ie,T),f+=ie,o+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _c extends Yt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],l=[],d=[],u=new O,h=new ct;a.push(0,0,0),l.push(0,0,1),d.push(.5,.5);for(let c=0,o=3;c<=t;c++,o+=3){const f=n+c/t*r;u.x=e*Math.cos(f),u.y=e*Math.sin(f),a.push(u.x,u.y,u.z),l.push(0,0,1),h.x=(a[o]/e+1)/2,h.y=(a[o+1]/e+1)/2,d.push(h.x,h.y)}for(let c=1;c<=t;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vc extends Yt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,l=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:d};const u=this;r=Math.floor(r),s=Math.floor(s);const h=[],c=[],o=[],f=[];let p=0;const x=[],g=n/2;let m=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(f,2));function y(){const S=new O,C=new O;let A=0;const D=(t-e)/n;for(let M=0;M<=s;M++){const T=[],G=M/s,F=G*(t-e)+e;for(let I=0;I<=r;I++){const V=I/r,H=V*d+l,z=Math.sin(H),k=Math.cos(H);C.x=F*z,C.y=-G*n+g,C.z=F*k,c.push(C.x,C.y,C.z),S.set(z,D,k).normalize(),o.push(S.x,S.y,S.z),f.push(V,1-G),T.push(p++)}x.push(T)}for(let M=0;M<r;M++)for(let T=0;T<s;T++){const G=x[T][M],F=x[T+1][M],I=x[T+1][M+1],V=x[T][M+1];(e>0||T!==0)&&(h.push(G,F,V),A+=3),(t>0||T!==s-1)&&(h.push(F,I,V),A+=3)}u.addGroup(m,A,0),m+=A}function E(S){const C=p,A=new ct,D=new O;let M=0;const T=S===!0?e:t,G=S===!0?1:-1;for(let I=1;I<=r;I++)c.push(0,g*G,0),o.push(0,G,0),f.push(.5,.5),p++;const F=p;for(let I=0;I<=r;I++){const H=I/r*d+l,z=Math.cos(H),k=Math.sin(H);D.x=T*k,D.y=g*G,D.z=T*z,c.push(D.x,D.y,D.z),o.push(0,G,0),A.x=z*.5+.5,A.y=k*.5*G+.5,f.push(A.x,A.y),p++}for(let I=0;I<r;I++){const V=C+I,H=F+I;S===!0?h.push(H,H+1,V):h.push(H+1,H,V),M+=3}u.addGroup(m,M,S===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vs extends Yt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,l=Math.floor(n),d=Math.floor(r),u=l+1,h=d+1,c=e/l,o=t/d,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const y=m*o-a;for(let E=0;E<u;E++){const S=E*c-s;p.push(S,-y,0),x.push(0,0,1),g.push(E/l),g.push(1-m/d)}}for(let m=0;m<d;m++)for(let y=0;y<l;y++){const E=y+u*m,S=y+u*(m+1),C=y+1+u*(m+1),A=y+1+u*m;f.push(E,S,A),f.push(S,C,A)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.widthSegments,e.heightSegments)}}class xc extends Yt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const d=Math.min(a+l,Math.PI);let u=0;const h=[],c=new O,o=new O,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const y=[],E=m/n;let S=0;m===0&&a===0?S=.5/t:m===n&&d===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){const A=C/t;c.x=-e*Math.cos(r+A*s)*Math.sin(a+E*l),c.y=e*Math.cos(a+E*l),c.z=e*Math.sin(r+A*s)*Math.sin(a+E*l),p.push(c.x,c.y,c.z),o.copy(c).normalize(),x.push(o.x,o.y,o.z),g.push(A+S,1-E),y.push(u++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const E=h[m][y+1],S=h[m][y],C=h[m+1][y],A=h[m+1][y+1];(m!==0||a>0)&&f.push(E,S,A),(m!==n-1||d<Math.PI)&&f.push(S,C,A)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ms(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ln(i){const e={};for(let t=0;t<i.length;t++){const n=ms(i[t]);for(const r in n)e[r]=n[r]}return e}function Cp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}const Rp={clone:ms,merge:Ln};var Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Lp extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Oi extends Pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ip extends Pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fp extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Up extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class wu extends Ar{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Tu={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Au(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Au(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Au(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Np{constructor(e,t,n){const r=this;let s=!1,a=0,l=0,d;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,l),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return d?d(h):h},this.setURLModifier=function(h){return d=h,this},this.addHandler=function(h,c){return u.push(h,c),this},this.removeHandler=function(h){const c=u.indexOf(h);return c!==-1&&u.splice(c,2),this},this.getHandler=function(h){for(let c=0,o=u.length;c<o;c+=2){const f=u[c],p=u[c+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Op=new Np;class Mc{constructor(e){this.manager=e!==void 0?e:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class Bp extends Error{constructor(e,t){super(e),this.response=t}}class kp extends Mc{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Tu.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:r});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,d=this.responseType;fetch(a).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&ot("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;const h=Ui[e],c=u.body.getReader(),o=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),f=o?parseInt(o):0,p=f!==0;let x=0;const g=new ReadableStream({start(m){y();function y(){c.read().then(({done:E,value:S})=>{if(E)m.close();else{x+=S.byteLength;const C=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let A=0,D=h.length;A<D;A++){const M=h[A];M.onProgress&&M.onProgress(C)}m.enqueue(S),y()}},E=>{m.error(E)})}}});return new Response(g)}else throw new Bp(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(d){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return u.json();default:if(l==="")return u.text();{const c=/charset="?([^;"\s]*)"?/i.exec(l),o=c&&c[1]?c[1].toLowerCase():void 0,f=new TextDecoder(o);return u.arrayBuffer().then(p=>f.decode(p))}}}).then(u=>{Tu.add(`file:${e}`,u);const h=Ui[e];delete Ui[e];for(let c=0,o=h.length;c<o;c++){const f=h[c];f.onLoad&&f.onLoad(u)}}).catch(u=>{const h=Ui[e];if(h===void 0)throw this.manager.itemError(e),u;delete Ui[e];for(let c=0,o=h.length;c<o;c++){const f=h[c];f.onError&&f.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Sc extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class zp extends Sc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Go=new Wt,Cu=new O,Ru=new O;class Wd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gc,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cu),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===qs||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ta=new O,Aa=new Ti,xi=new O;class Xd extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Aa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ta,Aa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new O,Pu=new ct,Du=new ct;class jn extends Xd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Du),t.subVectors(Du,Pu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const d=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/d,t-=a.offsetY*n/u,r*=a.width/d,n*=a.height/u}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Vp extends Wd{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class Gp extends Sc{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Vp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class yc extends Xd{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,l=r+t,d=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,l-=h*this.view.offsetY,d=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hp extends Wd{constructor(){super(new yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bc extends Sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Hp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const $r=-90,qr=1;class Wp extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jn($r,qr,e,t);r.layers=this.layers,this.add(r);const s=new jn($r,qr,e,t);s.layers=this.layers,this.add(s);const a=new jn($r,qr,e,t);a.layers=this.layers,this.add(a);const l=new jn($r,qr,e,t);l.layers=this.layers,this.add(l);const d=new jn($r,qr,e,t);d.layers=this.layers,this.add(d);const u=new jn($r,qr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,l,d]=t;for(const u of t)this.remove(u);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,d,u,h]=this.children,c=e.getRenderTarget(),o=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,o,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Xp extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Lu=new Wt;class Qs{constructor(e,t,n=0,r=1/0){this.ray=new to(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lu),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(Iu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Xl(e[r],this,n,t);return n.sort(Iu),n}}function Iu(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,l=s.length;a<l;a++)Xl(s[a],e,t,!0)}}class Fu{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(yt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class $d extends wp{constructor(e=10,t=10,n=4473924,r=8947848){n=new bt(n),r=new bt(r);const s=t/2,a=e/t,l=e/2,d=[],u=[];for(let o=0,f=0,p=-l;o<=t;o++,p+=a){d.push(-l,0,p,l,0,p),d.push(p,0,-l,p,0,l);const x=o===s?n:r;x.toArray(u,f),f+=3,x.toArray(u,f),f+=3,x.toArray(u,f),f+=3,x.toArray(u,f),f+=3}const h=new Yt;h.setAttribute("position",new qt(d,3)),h.setAttribute("color",new qt(u,3));const c=new Ar({vertexColors:!0,toneMapped:!1});super(h,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class $p extends Cr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){ot("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Uu(i,e,t,n){const r=qp(n);switch(t){case Ld:return i*e;case ac:return i*e/r.components*r.byteLength;case oc:return i*e/r.components*r.byteLength;case fs:return i*e*2/r.components*r.byteLength;case lc:return i*e*2/r.components*r.byteLength;case Id:return i*e*3/r.components*r.byteLength;case ui:return i*e*4/r.components*r.byteLength;case cc:return i*e*4/r.components*r.byteLength;case Ua:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case _l:case vl:case Ml:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xl:case yl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case kl:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qp(i){switch(i){case Zn:case Cd:return{byteLength:1,components:1};case Xs:case Rd:case Hi:return{byteLength:2,components:1};case rc:case sc:return{byteLength:2,components:4};case wi:case ic:case ci:return{byteLength:4,components:1};case Pd:case Dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ec}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ec);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Yp(i){const e=new WeakMap;function t(l,d){const u=l.array,h=l.usage,c=u.byteLength,o=i.createBuffer();i.bindBuffer(d,o),i.bufferData(d,u,h),l.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=i.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:o,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,d,u){const h=d.array,c=d.updateRanges;if(i.bindBuffer(u,l),c.length===0)i.bufferSubData(u,0,h);else{c.sort((f,p)=>f.start-p.start);let o=0;for(let f=1;f<c.length;f++){const p=c[o],x=c[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++o,c[o]=x)}c.length=o+1;for(let f=0,p=c.length;f<p;f++){const x=c[f];i.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const d=e.get(l);d&&(i.deleteBuffer(d.buffer),e.delete(l))}function a(l,d){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,d));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,d),u.version=l.version}}return{get:r,remove:s,update:a}}var jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tm=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vm=`#define PI 3.141592653589793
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
} // validated`,xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,qm=`uniform sampler2D dfgLUT;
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
}`,Ym=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,t0=`#if DEPTH_PACKING == 3200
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
}`,n0=`#define DISTANCE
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
}`,i0=`#define DISTANCE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define LAMBERT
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
}`,h0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,p0=`#define NORMAL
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
}`,m0=`#define NORMAL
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
}`,g0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,x0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,S0=`#define TOON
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
}`,y0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,T0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:jp,alphahash_pars_fragment:Zp,alphamap_fragment:Kp,alphamap_pars_fragment:Jp,alphatest_fragment:Qp,alphatest_pars_fragment:em,aomap_fragment:tm,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:rm,begin_vertex:sm,beginnormal_vertex:am,bsdfs:om,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:um,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:_m,common:vm,cube_uv_reflection_fragment:xm,defaultnormal_vertex:Mm,displacementmap_pars_vertex:Sm,displacementmap_vertex:ym,emissivemap_fragment:bm,emissivemap_pars_fragment:Em,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Rm,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Vm,envmap_vertex:Dm,fog_vertex:Lm,fog_pars_vertex:Im,fog_fragment:Fm,fog_pars_fragment:Um,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Om,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:km,lights_pars_begin:zm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:$m,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:jm,lights_fragment_end:Zm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:eg,map_fragment:tg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:rg,metalnessmap_fragment:sg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:ug,morphtarget_vertex:dg,normal_fragment_begin:hg,normal_fragment_maps:fg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:xg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:Sg,opaque_fragment:yg,packing:bg,premultiplied_alpha_fragment:Eg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Dg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Ig,skinbase_vertex:Fg,skinning_pars_vertex:Ug,skinning_vertex:Ng,skinnormal_vertex:Og,specularmap_fragment:Bg,specularmap_pars_fragment:kg,tonemapping_fragment:zg,tonemapping_pars_fragment:Vg,transmission_fragment:Gg,transmission_pars_fragment:Hg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:$g,worldpos_vertex:qg,background_vert:Yg,background_frag:jg,backgroundCube_vert:Zg,backgroundCube_frag:Kg,cube_vert:Jg,cube_frag:Qg,depth_vert:e0,depth_frag:t0,distance_vert:n0,distance_frag:i0,equirect_vert:r0,equirect_frag:s0,linedashed_vert:a0,linedashed_frag:o0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:u0,meshlambert_frag:d0,meshmatcap_vert:h0,meshmatcap_frag:f0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:_0,meshphysical_vert:v0,meshphysical_frag:x0,meshtoon_vert:M0,meshtoon_frag:S0,points_vert:y0,points_frag:b0,shadow_vert:E0,shadow_frag:w0,sprite_vert:T0,sprite_frag:A0},Ue={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Si={basic:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Ln([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Ln([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new bt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Ln([Ue.points,Ue.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Ln([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Ln([Ue.common,Ue.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Ln([Ue.sprite,Ue.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:Ln([Ue.common,Ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:Ln([Ue.lights,Ue.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Si.physical={uniforms:Ln([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const Ca={r:0,b:0,g:0},mr=new di,C0=new Wt;function R0(i,e,t,n,r,s){const a=new bt(0);let l=r===!0?0:1,d,u,h=null,c=0,o=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){const S=y.backgroundBlurriness>0;E=e.get(E,S)}return E}function p(y){let E=!1;const S=f(y);S===null?g(a,l):S&&S.isColor&&(g(S,1),E=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,E){const S=f(E);S&&(S.isCubeTexture||S.mapping===eo)?(u===void 0&&(u=new Ht(new _s(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ms(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),mr.copy(E.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(C0.makeRotationFromEuler(mr)),u.material.toneMapped=Dt.getTransfer(S.colorSpace)!==Gt,(h!==S||c!==S.version||o!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,c=S.version,o=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(d===void 0&&(d=new Ht(new vs(2,2),new fi({name:"BackgroundMaterial",uniforms:ms(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=S,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.toneMapped=Dt.getTransfer(S.colorSpace)!==Gt,S.matrixAutoUpdate===!0&&S.updateMatrix(),d.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||c!==S.version||o!==i.toneMapping)&&(d.material.needsUpdate=!0,h=S,c=S.version,o=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function g(y,E){y.getRGB(Ca,Hd(i)),t.buffers.color.setClear(Ca.r,Ca.g,Ca.b,E,s)}function m(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),l=E,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(a,l)},render:p,addToRenderList:x,dispose:m}}function P0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=o(null);let s=r,a=!1;function l(F,I,V,H,z){let k=!1;const Y=c(F,H,V,I);s!==Y&&(s=Y,u(s.object)),k=f(F,H,V,z),k&&p(F,H,V,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,S(F,I,V,H),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function d(){return i.createVertexArray()}function u(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function c(F,I,V,H){const z=H.wireframe===!0;let k=n[I.id];k===void 0&&(k={},n[I.id]=k);const Y=F.isInstancedMesh===!0?F.id:0;let ie=k[Y];ie===void 0&&(ie={},k[Y]=ie);let re=ie[V.id];re===void 0&&(re={},ie[V.id]=re);let fe=re[z];return fe===void 0&&(fe=o(d()),re[z]=fe),fe}function o(F){const I=[],V=[],H=[];for(let z=0;z<t;z++)I[z]=0,V[z]=0,H[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:H,object:F,attributes:{},index:null}}function f(F,I,V,H){const z=s.attributes,k=I.attributes;let Y=0;const ie=V.getAttributes();for(const re in ie)if(ie[re].location>=0){const Ee=z[re];let Ae=k[re];if(Ae===void 0&&(re==="instanceMatrix"&&F.instanceMatrix&&(Ae=F.instanceMatrix),re==="instanceColor"&&F.instanceColor&&(Ae=F.instanceColor)),Ee===void 0||Ee.attribute!==Ae||Ae&&Ee.data!==Ae.data)return!0;Y++}return s.attributesNum!==Y||s.index!==H}function p(F,I,V,H){const z={},k=I.attributes;let Y=0;const ie=V.getAttributes();for(const re in ie)if(ie[re].location>=0){let Ee=k[re];Ee===void 0&&(re==="instanceMatrix"&&F.instanceMatrix&&(Ee=F.instanceMatrix),re==="instanceColor"&&F.instanceColor&&(Ee=F.instanceColor));const Ae={};Ae.attribute=Ee,Ee&&Ee.data&&(Ae.data=Ee.data),z[re]=Ae,Y++}s.attributes=z,s.attributesNum=Y,s.index=H}function x(){const F=s.newAttributes;for(let I=0,V=F.length;I<V;I++)F[I]=0}function g(F){m(F,0)}function m(F,I){const V=s.newAttributes,H=s.enabledAttributes,z=s.attributeDivisors;V[F]=1,H[F]===0&&(i.enableVertexAttribArray(F),H[F]=1),z[F]!==I&&(i.vertexAttribDivisor(F,I),z[F]=I)}function y(){const F=s.newAttributes,I=s.enabledAttributes;for(let V=0,H=I.length;V<H;V++)I[V]!==F[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function E(F,I,V,H,z,k,Y){Y===!0?i.vertexAttribIPointer(F,I,V,z,k):i.vertexAttribPointer(F,I,V,H,z,k)}function S(F,I,V,H){x();const z=H.attributes,k=V.getAttributes(),Y=I.defaultAttributeValues;for(const ie in k){const re=k[ie];if(re.location>=0){let fe=z[ie];if(fe===void 0&&(ie==="instanceMatrix"&&F.instanceMatrix&&(fe=F.instanceMatrix),ie==="instanceColor"&&F.instanceColor&&(fe=F.instanceColor)),fe!==void 0){const Ee=fe.normalized,Ae=fe.itemSize,ze=e.get(fe);if(ze===void 0)continue;const pt=ze.buffer,ht=ze.type,ae=ze.bytesPerElement,me=ht===i.INT||ht===i.UNSIGNED_INT||fe.gpuType===ic;if(fe.isInterleavedBufferAttribute){const Me=fe.data,Je=Me.stride,He=fe.offset;if(Me.isInstancedInterleavedBuffer){for(let tt=0;tt<re.locationSize;tt++)m(re.location+tt,Me.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let tt=0;tt<re.locationSize;tt++)g(re.location+tt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let tt=0;tt<re.locationSize;tt++)E(re.location+tt,Ae/re.locationSize,ht,Ee,Je*ae,(He+Ae/re.locationSize*tt)*ae,me)}else{if(fe.isInstancedBufferAttribute){for(let Me=0;Me<re.locationSize;Me++)m(re.location+Me,fe.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Me=0;Me<re.locationSize;Me++)g(re.location+Me);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Me=0;Me<re.locationSize;Me++)E(re.location+Me,Ae/re.locationSize,ht,Ee,Ae*ae,Ae/re.locationSize*Me*ae,me)}}else if(Y!==void 0){const Ee=Y[ie];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv(re.location,Ee);break;case 3:i.vertexAttrib3fv(re.location,Ee);break;case 4:i.vertexAttrib4fv(re.location,Ee);break;default:i.vertexAttrib1fv(re.location,Ee)}}}}y()}function C(){T();for(const F in n){const I=n[F];for(const V in I){const H=I[V];for(const z in H){const k=H[z];for(const Y in k)h(k[Y].object),delete k[Y];delete H[z]}}delete n[F]}}function A(F){if(n[F.id]===void 0)return;const I=n[F.id];for(const V in I){const H=I[V];for(const z in H){const k=H[z];for(const Y in k)h(k[Y].object),delete k[Y];delete H[z]}}delete n[F.id]}function D(F){for(const I in n){const V=n[I];for(const H in V){const z=V[H];if(z[F.id]===void 0)continue;const k=z[F.id];for(const Y in k)h(k[Y].object),delete k[Y];delete z[F.id]}}}function M(F){for(const I in n){const V=n[I],H=F.isInstancedMesh===!0?F.id:0,z=V[H];if(z!==void 0){for(const k in z){const Y=z[k];for(const ie in Y)h(Y[ie].object),delete Y[ie];delete z[k]}delete V[H],Object.keys(V).length===0&&delete n[I]}}}function T(){G(),a=!0,s!==r&&(s=r,u(s.object))}function G(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:T,resetDefaultState:G,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function D0(i,e,t){let n;function r(u){n=u}function s(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,c){c!==0&&(i.drawArraysInstanced(n,u,h,c),t.update(h,n,c))}function l(u,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,c);let f=0;for(let p=0;p<c;p++)f+=h[p];t.update(f,n,1)}function d(u,h,c,o){if(c===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<u.length;p++)a(u[p],h[p],o[p]);else{f.multiDrawArraysInstancedWEBGL(n,u,0,h,0,o,0,c);let p=0;for(let x=0;x<c;x++)p+=h[x]*o[x];t.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function L0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(D){return!(D!==ui&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(D){const M=D===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Zn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ci&&!M)}function d(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const h=d(u);h!==u&&(ot("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const c=t.logarithmicDepthBuffer===!0,o=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:d,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:S,maxSamples:C,samples:A}}function I0(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Ni,l=new vt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(c,o){const f=c.length!==0||o||n!==0||r;return r=o,n=c.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,o){t=h(c,o,0)},this.setState=function(c,o,f){const p=c.clippingPlanes,x=c.clipIntersection,g=c.clipShadows,m=i.get(c);if(!r||p===null||p.length===0||s&&!g)s?h(null):u();else{const y=s?0:n,E=y*4;let S=m.clippingState||null;d.value=S,S=h(p,o,E,f);for(let C=0;C!==E;++C)S[C]=t[C];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function u(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(c,o,f,p){const x=c!==null?c.length:0;let g=null;if(x!==0){if(g=d.value,p!==!0||g===null){const m=f+x*4,y=o.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,S=f;E!==x;++E,S+=4)a.copy(c[E]).applyMatrix4(y,l),a.normal.toArray(g,S),g[S+3]=a.constant}d.value=g,d.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}const rr=4,Nu=[.125,.215,.35,.446,.526,.582],xr=20,F0=256,Ds=new yc,Ou=new bt;let Ho=null,Wo=0,Xo=0,$o=!1;const U0=new O;class $l{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:l=U0}=s;Ho=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,n,r,d,l),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ho,Wo,Xo),this._renderer.xr.enabled=$o,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Tr||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ho=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Hi,format:ui,colorSpace:ps,depthBuffer:!1},r=Bu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=N0(s)),this._blurMaterial=B0(s,e,t),this._ggxMaterial=O0(s,e,t)}return r}_compileMaterial(e){const t=new Ht(new Yt,e);this._renderer.compile(t,Ds)}_sceneToCubeUV(e,t,n,r,s){const d=new jn(90,1,t,n),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,o=c.autoClear,f=c.toneMapping;c.getClearColor(Ou),c.toneMapping=bi,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new _s,new hi({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,g=x.material;let m=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,m=!0):(g.color.copy(Ou),m=!0);for(let E=0;E<6;E++){const S=E%3;S===0?(d.up.set(0,u[E],0),d.position.set(s.x,s.y,s.z),d.lookAt(s.x+h[E],s.y,s.z)):S===1?(d.up.set(0,0,u[E]),d.position.set(s.x,s.y,s.z),d.lookAt(s.x,s.y+h[E],s.z)):(d.up.set(0,u[E],0),d.position.set(s.x,s.y,s.z),d.lookAt(s.x,s.y,s.z+h[E]));const C=this._cubeSize;Yr(r,S*C,E>2?C:0,C,C),c.setRenderTarget(r),m&&c.render(x,d),c.render(e,d)}c.toneMapping=f,c.autoClear=o,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Tr||e.mapping===hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const l=s.uniforms;l.envMap.value=e;const d=this._cubeSize;Yr(t,0,0,3*d,2*d),n.setRenderTarget(t),n.render(a,Ds)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[n];l.material=a;const d=a.uniforms,u=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),c=Math.sqrt(u*u-h*h),o=0+u*1.25,f=c*o,{_lodMax:p}=this,x=this._sizeLods[n],g=3*x*(n>p-rr?n-p+rr:0),m=4*(this._cubeSize-x);d.envMap.value=e.texture,d.roughness.value=f,d.mipInt.value=p-t,Yr(s,g,m,3*x,2*x),r.setRenderTarget(s),r.render(l,Ds),d.envMap.value=s.texture,d.roughness.value=0,d.mipInt.value=p-n,Yr(e,g,m,3*x,2*x),r.setRenderTarget(e),r.render(l,Ds)}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,l){const d=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Pt("blur direction must be either latitudinal or longitudinal!");const h=3,c=this._lodMeshes[r];c.material=u;const o=u.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*xr-1),x=s/p,g=isFinite(s)?1+Math.floor(h*x):xr;g>xr&&ot(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xr}`);const m=[];let y=0;for(let D=0;D<xr;++D){const M=D/x,T=Math.exp(-M*M/2);m.push(T),D===0?y+=T:D<g&&(y+=2*T)}for(let D=0;D<m.length;D++)m[D]=m[D]/y;o.envMap.value=e.texture,o.samples.value=g,o.weights.value=m,o.latitudinal.value=a==="latitudinal",l&&(o.poleAxis.value=l);const{_lodMax:E}=this;o.dTheta.value=p,o.mipInt.value=E-n;const S=this._sizeLods[r],C=3*S*(r>E-rr?r-E+rr:0),A=4*(this._cubeSize-S);Yr(t,C,A,3*S,2*S),d.setRenderTarget(t),d.render(c,Ds)}}function N0(i){const e=[],t=[],n=[];let r=i;const s=i-rr+1+Nu.length;for(let a=0;a<s;a++){const l=Math.pow(2,r);e.push(l);let d=1/l;a>i-rr?d=Nu[a-i+rr-1]:a===0&&(d=0),t.push(d);const u=1/(l-2),h=-u,c=1+u,o=[h,h,c,h,c,c,h,h,c,c,h,c],f=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*f),E=new Float32Array(g*p*f),S=new Float32Array(m*p*f);for(let A=0;A<f;A++){const D=A%3*2/3-1,M=A>2?0:-1,T=[D,M,0,D+2/3,M,0,D+2/3,M+1,0,D,M,0,D+2/3,M+1,0,D,M+1,0];y.set(T,x*p*A),E.set(o,g*p*A);const G=[A,A,A,A,A,A];S.set(G,m*p*A)}const C=new Yt;C.setAttribute("position",new cn(y,x)),C.setAttribute("uv",new cn(E,g)),C.setAttribute("faceIndex",new cn(S,m)),n.push(new Ht(C,null)),r>rr&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Bu(i,e,t){const n=new Ei(i,e,t);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function O0(i,e,t){return new fi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:F0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:no(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function B0(i,e,t){const n=new Float32Array(xr),r=new O(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:no(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function ku(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:no(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function zu(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:no(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function no(){return`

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
	`}class Yd extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Vd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _s(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:Vi});s.uniforms.tEquirect.value=t;const a=new Ht(r,s),l=t.minFilter;return t.minFilter===Sr&&(t.minFilter=Cn),new Wp(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function k0(i){let e=new WeakMap,t=new WeakMap,n=null;function r(o,f=!1){return o==null?null:f?a(o):s(o)}function s(o){if(o&&o.isTexture){const f=o.mapping;if(f===go||f===_o)if(e.has(o)){const p=e.get(o).texture;return l(p,o.mapping)}else{const p=o.image;if(p&&p.height>0){const x=new Yd(p.height);return x.fromEquirectangularTexture(i,o),e.set(o,x),o.addEventListener("dispose",u),l(x.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture){const f=o.mapping,p=f===go||f===_o,x=f===Tr||f===hs;if(p||x){let g=t.get(o);const m=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return n===null&&(n=new $l(i)),g=p?n.fromEquirectangular(o,g):n.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,t.set(o,g),g.texture;if(g!==void 0)return g.texture;{const y=o.image;return p&&y&&y.height>0||x&&y&&d(y)?(n===null&&(n=new $l(i)),g=p?n.fromEquirectangular(o):n.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,t.set(o,g),o.addEventListener("dispose",h),g.texture):null}}}return o}function l(o,f){return f===go?o.mapping=Tr:f===_o&&(o.mapping=hs),o}function d(o){let f=0;const p=6;for(let x=0;x<p;x++)o[x]!==void 0&&f++;return f===p}function u(o){const f=o.target;f.removeEventListener("dispose",u);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(o){const f=o.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:c}}function z0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Xa("WebGLRenderer: "+n+" extension not supported."),r}}}function V0(i,e,t,n){const r={},s=new WeakMap;function a(c){const o=c.target;o.index!==null&&e.remove(o.index);for(const p in o.attributes)e.remove(o.attributes[p]);o.removeEventListener("dispose",a),delete r[o.id];const f=s.get(o);f&&(e.remove(f),s.delete(o)),n.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,t.memory.geometries--}function l(c,o){return r[o.id]===!0||(o.addEventListener("dispose",a),r[o.id]=!0,t.memory.geometries++),o}function d(c){const o=c.attributes;for(const f in o)e.update(o[f],i.ARRAY_BUFFER)}function u(c){const o=[],f=c.index,p=c.attributes.position;let x=0;if(p===void 0)return;if(f!==null){const y=f.array;x=f.version;for(let E=0,S=y.length;E<S;E+=3){const C=y[E+0],A=y[E+1],D=y[E+2];o.push(C,A,A,D,D,C)}}else{const y=p.array;x=p.version;for(let E=0,S=y.length/3-1;E<S;E+=3){const C=E+0,A=E+1,D=E+2;o.push(C,A,A,D,D,C)}}const g=new(p.count>=65535?kd:Bd)(o,1);g.version=x;const m=s.get(c);m&&e.remove(m),s.set(c,g)}function h(c){const o=s.get(c);if(o){const f=c.index;f!==null&&o.version<f.version&&u(c)}else u(c);return s.get(c)}return{get:l,update:d,getWireframeAttribute:h}}function G0(i,e,t){let n;function r(o){n=o}let s,a;function l(o){s=o.type,a=o.bytesPerElement}function d(o,f){i.drawElements(n,f,s,o*a),t.update(f,n,1)}function u(o,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,o*a,p),t.update(f,n,p))}function h(o,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,o,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function c(o,f,p,x){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<o.length;m++)u(o[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,o,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*x[y];t.update(m,n,1)}}this.setMode=r,this.setIndex=l,this.render=d,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=c}function H0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function W0(i,e,t){const n=new WeakMap,r=new an;function s(a,l,d){const u=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,c=h!==void 0?h.length:0;let o=n.get(l);if(o===void 0||o.count!==c){let T=function(){D.dispose(),n.delete(l),l.removeEventListener("dispose",T)};o!==void 0&&o.texture.dispose();const f=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],y=l.morphAttributes.color||[];let E=0;f===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let S=l.attributes.position.count*E,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const A=new Float32Array(S*C*4*c),D=new Ud(A,S,C,c);D.type=ci,D.needsUpdate=!0;const M=E*4;for(let G=0;G<c;G++){const F=g[G],I=m[G],V=y[G],H=S*C*4*G;for(let z=0;z<F.count;z++){const k=z*M;f===!0&&(r.fromBufferAttribute(F,z),A[H+k+0]=r.x,A[H+k+1]=r.y,A[H+k+2]=r.z,A[H+k+3]=0),p===!0&&(r.fromBufferAttribute(I,z),A[H+k+4]=r.x,A[H+k+5]=r.y,A[H+k+6]=r.z,A[H+k+7]=0),x===!0&&(r.fromBufferAttribute(V,z),A[H+k+8]=r.x,A[H+k+9]=r.y,A[H+k+10]=r.z,A[H+k+11]=V.itemSize===4?r.w:1)}}o={count:c,texture:D,size:new ct(S,C)},n.set(l,o),l.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<u.length;x++)f+=u[x];const p=l.morphTargetsRelative?1:1-f;d.getUniforms().setValue(i,"morphTargetBaseInfluence",p),d.getUniforms().setValue(i,"morphTargetInfluences",u)}d.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:s}}function X0(i,e,t,n,r){let s=new WeakMap;function a(u){const h=r.render.frame,c=u.geometry,o=e.get(u,c);if(s.get(o)!==h&&(e.update(o),s.set(o,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",d)===!1&&u.addEventListener("dispose",d),s.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const f=u.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return o}function l(){s=new WeakMap}function d(u){const h=u.target;h.removeEventListener("dispose",d),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}const $0={[Sd]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[bd]:"CINEON_TONE_MAPPING",[nc]:"ACES_FILMIC_TONE_MAPPING",[wd]:"AGX_TONE_MAPPING",[Td]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};function q0(i,e,t,n,r){const s=new Ei(e,t,{type:i,depthBuffer:n,stencilBuffer:r}),a=new Ei(e,t,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new Yt;l.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new qt([0,2,0,0,2,0],2));const d=new Lp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(l,d),h=new yc(-1,1,1,-1,0,1);let c=null,o=null,f=!1,p,x=null,g=[],m=!1;this.setSize=function(y,E){s.setSize(y,E),a.setSize(y,E);for(let S=0;S<g.length;S++){const C=g[S];C.setSize&&C.setSize(y,E)}},this.setEffects=function(y){g=y,m=g.length>0&&g[0].isRenderPass===!0;const E=s.width,S=s.height;for(let C=0;C<g.length;C++){const A=g[C];A.setSize&&A.setSize(E,S)}},this.begin=function(y,E){if(f||y.toneMapping===bi&&g.length===0)return!1;if(x=E,E!==null){const S=E.width,C=E.height;(s.width!==S||s.height!==C)&&this.setSize(S,C)}return m===!1&&y.setRenderTarget(s),p=y.toneMapping,y.toneMapping=bi,!0},this.hasRenderPass=function(){return m},this.end=function(y,E){y.toneMapping=p,f=!0;let S=s,C=a;for(let A=0;A<g.length;A++){const D=g[A];if(D.enabled!==!1&&(D.render(y,C,S,E),D.needsSwap!==!1)){const M=S;S=C,C=M}}if(c!==y.outputColorSpace||o!==y.toneMapping){c=y.outputColorSpace,o=y.toneMapping,d.defines={},Dt.getTransfer(c)===Gt&&(d.defines.SRGB_TRANSFER="");const A=$0[o];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(x),y.render(u,h),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),a.dispose(),l.dispose(),d.dispose()}}const jd=new Fn,ql=new Zs(1,1),Zd=new Ud,Kd=new op,Jd=new Vd,Vu=[],Gu=[],Hu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Vu[r];if(s===void 0&&(s=new Float32Array(r),Vu[r]=s),e!==0){n.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(s,l)}return s}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function io(i,e){let t=Gu[e];t===void 0&&(t=new Int32Array(e),Gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Y0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function Z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function K0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function J0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),gn(t,n)}}function Q0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),gn(t,n)}}function e_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),gn(t,n)}}function t_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function r_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function s_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function l_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function c_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ql.compareFunction=t.isReversedDepthBuffer()?hc:dc,s=ql):s=jd,t.setTexture2D(e||s,r)}function u_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Kd,r)}function d_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Jd,r)}function h_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Zd,r)}function f_(i){switch(i){case 5126:return Y0;case 35664:return j0;case 35665:return Z0;case 35666:return K0;case 35674:return J0;case 35675:return Q0;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return r_;case 5125:return s_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return h_}}function p_(i,e){i.uniform1fv(this.addr,e)}function m_(i,e){const t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function g_(i,e){const t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function __(i,e){const t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function v_(i,e){const t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x_(i,e){const t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M_(i,e){const t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S_(i,e){i.uniform1iv(this.addr,e)}function y_(i,e){i.uniform2iv(this.addr,e)}function b_(i,e){i.uniform3iv(this.addr,e)}function E_(i,e){i.uniform4iv(this.addr,e)}function w_(i,e){i.uniform1uiv(this.addr,e)}function T_(i,e){i.uniform2uiv(this.addr,e)}function A_(i,e){i.uniform3uiv(this.addr,e)}function C_(i,e){i.uniform4uiv(this.addr,e)}function R_(i,e,t){const n=this.cache,r=e.length,s=io(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql:a=jd;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||a,s[l])}function P_(i,e,t){const n=this.cache,r=e.length,s=io(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Kd,s[a])}function D_(i,e,t){const n=this.cache,r=e.length,s=io(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Jd,s[a])}function L_(i,e,t){const n=this.cache,r=e.length,s=io(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Zd,s[a])}function I_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return __;case 35674:return v_;case 35675:return x_;case 35676:return M_;case 5124:case 35670:return S_;case 35667:case 35671:return y_;case 35668:case 35672:return b_;case 35669:case 35673:return E_;case 5125:return w_;case 36294:return T_;case 36295:return A_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return L_}}class F_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f_(t.type)}}class U_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}}class N_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const l=r[s];l.setValue(e,t[l.id],n)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function O_(i,e,t){const n=i.name,r=n.length;for(qo.lastIndex=0;;){const s=qo.exec(n),a=qo.lastIndex;let l=s[1];const d=s[2]==="]",u=s[3];if(d&&(l=l|0),u===void 0||u==="["&&a+2===r){$u(t,u===void 0?new F_(l,i,e):new U_(l,i,e));break}else{let c=t.map[l];c===void 0&&(c=new N_(l),$u(t,c)),t=c}}}class ka{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const l=e.getActiveUniform(t,a),d=e.getUniformLocation(t,l.name);O_(l,d,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const l=t[s],d=n[l.id];d.needsUpdate!==!1&&l.setValue(e,d.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function qu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const B_=37297;let k_=0;function z_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}const Yu=new vt;function V_(i){Dt._getMatrix(Yu,Dt.workingColorSpace,i);const e=`mat3( ${Yu.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Ha:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+z_(i.getShaderSource(e),l)}else return s}function G_(i,e){const t=V_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const H_={[Sd]:"Linear",[yd]:"Reinhard",[bd]:"Cineon",[nc]:"ACESFilmic",[wd]:"AgX",[Td]:"Neutral",[Ed]:"Custom"};function W_(i,e){const t=H_[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ra=new O;function X_(){Dt.getLuminanceCoefficients(Ra);const i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function q_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Os(i){return i!==""}function Zu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(j_,K_)}const Z_=new Map;function K_(i,e){let t=St[e];if(t===void 0){const n=Z_.get(e);if(n!==void 0)t=St[n],ot('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yl(t)}const J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(i){return i.replace(J_,Q_)}function Q_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Qu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const ev={[Fa]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function tv(i){return ev[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const nv={[Tr]:"ENVMAP_TYPE_CUBE",[hs]:"ENVMAP_TYPE_CUBE",[eo]:"ENVMAP_TYPE_CUBE_UV"};function iv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":nv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const rv={[hs]:"ENVMAP_MODE_REFRACTION"};function sv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const av={[tc]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":av[i.combine]||"ENVMAP_BLENDING_NONE"}function lv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cv(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,l=t.fragmentShader;const d=tv(t),u=iv(t),h=sv(t),c=ov(t),o=lv(t),f=$_(t),p=q_(s),x=r.createProgram();let g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Os).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Os).join(`
`),m.length>0&&(m+=`
`)):(g=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),m=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",o?"#define CUBEUV_TEXEL_WIDTH "+o.texelWidth:"",o?"#define CUBEUV_TEXEL_HEIGHT "+o.texelHeight:"",o?"#define CUBEUV_MAX_MIP "+o.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?St.tonemapping_pars_fragment:"",t.toneMapping!==bi?W_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,G_("linearToOutputTexel",t.outputColorSpace),X_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=Yl(a),a=Zu(a,t),a=Ku(a,t),l=Yl(l),l=Zu(l,t),l=Ku(l,t),a=Ju(a),l=Ju(l),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=y+g+a,S=y+m+l,C=qu(r,r.VERTEX_SHADER,E),A=qu(r,r.FRAGMENT_SHADER,S);r.attachShader(x,C),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function D(F){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(x)||"",V=r.getShaderInfoLog(C)||"",H=r.getShaderInfoLog(A)||"",z=I.trim(),k=V.trim(),Y=H.trim();let ie=!0,re=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,C,A);else{const fe=ju(r,C,"vertex"),Ee=ju(r,A,"fragment");Pt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+z+`
`+fe+`
`+Ee)}else z!==""?ot("WebGLProgram: Program Info Log:",z):(k===""||Y==="")&&(re=!1);re&&(F.diagnostics={runnable:ie,programLog:z,vertexShader:{log:k,prefix:g},fragmentShader:{log:Y,prefix:m}})}r.deleteShader(C),r.deleteShader(A),M=new ka(r,x),T=Y_(r,x)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(x,B_)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}let uv=0;class dv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new hv(e),t.set(e,n)),n}}class hv{constructor(e){this.id=uv++,this.code=e,this.usedTimes=0}}function fv(i,e,t,n,r,s){const a=new mc,l=new dv,d=new Set,u=[],h=new Map,c=n.logarithmicDepthBuffer;let o=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return d.add(M),M===0?"uv":`uv${M}`}function x(M,T,G,F,I){const V=F.fog,H=I.geometry,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Y=e.get(M.envMap||z,k),ie=Y&&Y.mapping===eo?Y.image.height:null,re=f[M.type];M.precision!==null&&(o=n.getMaxPrecision(M.precision),o!==M.precision&&ot("WebGLProgram.getParameters:",M.precision,"not supported, using",o,"instead."));const fe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ee=fe!==void 0?fe.length:0;let Ae=0;H.morphAttributes.position!==void 0&&(Ae=1),H.morphAttributes.normal!==void 0&&(Ae=2),H.morphAttributes.color!==void 0&&(Ae=3);let ze,pt,ht,ae;if(re){const At=Si[re];ze=At.vertexShader,pt=At.fragmentShader}else ze=M.vertexShader,pt=M.fragmentShader,l.update(M),ht=l.getVertexShaderID(M),ae=l.getFragmentShaderID(M);const me=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Je=I.isInstancedMesh===!0,He=I.isBatchedMesh===!0,tt=!!M.map,Tt=!!M.matcap,Ye=!!Y,ut=!!M.aoMap,xt=!!M.lightMap,it=!!M.bumpMap,It=!!M.normalMap,$=!!M.displacementMap,Nt=!!M.emissiveMap,Mt=!!M.metalnessMap,mt=!!M.roughnessMap,De=M.anisotropy>0,N=M.clearcoat>0,w=M.dispersion>0,Z=M.iridescence>0,ue=M.sheen>0,he=M.transmission>0,ce=De&&!!M.anisotropyMap,ye=N&&!!M.clearcoatMap,Se=N&&!!M.clearcoatNormalMap,we=N&&!!M.clearcoatRoughnessMap,nt=Z&&!!M.iridescenceMap,pe=Z&&!!M.iridescenceThicknessMap,Te=ue&&!!M.sheenColorMap,We=ue&&!!M.sheenRoughnessMap,$e=!!M.specularMap,Ie=!!M.specularColorMap,st=!!M.specularIntensityMap,j=he&&!!M.transmissionMap,Re=he&&!!M.thicknessMap,Ce=!!M.gradientMap,Be=!!M.alphaMap,_e=M.alphaTest>0,oe=!!M.alphaHash,ke=!!M.extensions;let rt=bi;M.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(rt=i.toneMapping);const Ft={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:ze,fragmentShader:pt,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:o,batching:He,batchingColor:He&&I._colorsTexture!==null,instancing:Je,instancingColor:Je&&I.instanceColor!==null,instancingMorph:Je&&I.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ps,alphaToCoverage:!!M.alphaToCoverage,map:tt,matcap:Tt,envMap:Ye,envMapMode:Ye&&Y.mapping,envMapCubeUVHeight:ie,aoMap:ut,lightMap:xt,bumpMap:it,normalMap:It,displacementMap:$,emissiveMap:Nt,normalMapObjectSpace:It&&M.normalMapType===Rf,normalMapTangentSpace:It&&M.normalMapType===uc,metalnessMap:Mt,roughnessMap:mt,anisotropy:De,anisotropyMap:ce,clearcoat:N,clearcoatMap:ye,clearcoatNormalMap:Se,clearcoatRoughnessMap:we,dispersion:w,iridescence:Z,iridescenceMap:nt,iridescenceThicknessMap:pe,sheen:ue,sheenColorMap:Te,sheenRoughnessMap:We,specularMap:$e,specularColorMap:Ie,specularIntensityMap:st,transmission:he,transmissionMap:j,thicknessMap:Re,gradientMap:Ce,opaque:M.transparent===!1&&M.blending===os&&M.alphaToCoverage===!1,alphaMap:Be,alphaTest:_e,alphaHash:oe,combine:M.combine,mapUv:tt&&p(M.map.channel),aoMapUv:ut&&p(M.aoMap.channel),lightMapUv:xt&&p(M.lightMap.channel),bumpMapUv:it&&p(M.bumpMap.channel),normalMapUv:It&&p(M.normalMap.channel),displacementMapUv:$&&p(M.displacementMap.channel),emissiveMapUv:Nt&&p(M.emissiveMap.channel),metalnessMapUv:Mt&&p(M.metalnessMap.channel),roughnessMapUv:mt&&p(M.roughnessMap.channel),anisotropyMapUv:ce&&p(M.anisotropyMap.channel),clearcoatMapUv:ye&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:We&&p(M.sheenRoughnessMap.channel),specularMapUv:$e&&p(M.specularMap.channel),specularColorMapUv:Ie&&p(M.specularColorMap.channel),specularIntensityMapUv:st&&p(M.specularIntensityMap.channel),transmissionMapUv:j&&p(M.transmissionMap.channel),thicknessMapUv:Re&&p(M.thicknessMap.channel),alphaMapUv:Be&&p(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(It||De),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(tt||Be),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||H.attributes.normal===void 0&&It===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Me,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ae,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:tt&&M.map.isVideoTexture===!0&&Dt.getTransfer(M.map.colorSpace)===Gt,decodeVideoTextureEmissive:Nt&&M.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(M.emissiveMap.colorSpace)===Gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Qt,flipSided:M.side===In,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ft.vertexUv1s=d.has(1),Ft.vertexUv2s=d.has(2),Ft.vertexUv3s=d.has(3),d.clear(),Ft}function g(M){const T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(const G in M.defines)T.push(G),T.push(M.defines[G]);return M.isRawShaderMaterial===!1&&(m(T,M),y(T,M),T.push(i.outputColorSpace)),T.push(M.customProgramCacheKey),T.join()}function m(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapCubeUVHeight),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.morphAttributeCount),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbes),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function y(M,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),M.push(a.mask)}function E(M){const T=f[M.type];let G;if(T){const F=Si[T];G=Rp.clone(F.uniforms)}else G=M.uniforms;return G}function S(M,T){let G=h.get(T);return G!==void 0?++G.usedTimes:(G=new cv(i,T,M,r),u.push(G),h.set(T,G)),G}function C(M){if(--M.usedTimes===0){const T=u.indexOf(M);u[T]=u[u.length-1],u.pop(),h.delete(M.cacheKey),M.destroy()}}function A(M){l.remove(M)}function D(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:E,acquireProgram:S,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:D}}function pv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,d){i.get(a)[l]=d}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function mv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ed(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function td(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(o){let f=0;return o.isInstancedMesh&&(f+=2),o.isSkinnedMesh&&(f+=1),f}function l(o,f,p,x,g,m){let y=i[e];return y===void 0?(y={id:o.id,object:o,geometry:f,material:p,materialVariant:a(o),groupOrder:x,renderOrder:o.renderOrder,z:g,group:m},i[e]=y):(y.id=o.id,y.object=o,y.geometry=f,y.material=p,y.materialVariant=a(o),y.groupOrder=x,y.renderOrder=o.renderOrder,y.z=g,y.group=m),e++,y}function d(o,f,p,x,g,m){const y=l(o,f,p,x,g,m);p.transmission>0?n.push(y):p.transparent===!0?r.push(y):t.push(y)}function u(o,f,p,x,g,m){const y=l(o,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?r.unshift(y):t.unshift(y)}function h(o,f){t.length>1&&t.sort(o||mv),n.length>1&&n.sort(f||ed),r.length>1&&r.sort(f||ed)}function c(){for(let o=e,f=i.length;o<f;o++){const p=i[o];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:d,unshift:u,finish:c,sort:h}}function gv(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new td,i.set(n,[a])):r>=s.length?(a=new td,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function _v(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new bt};break;case"SpotLight":t={position:new O,direction:new O,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function vv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let xv=0;function Mv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Sv(i){const e=new _v,t=vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new O);const r=new O,s=new Wt,a=new Wt;function l(u){let h=0,c=0,o=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,E=0,S=0,C=0,A=0,D=0;u.sort(Mv);for(let T=0,G=u.length;T<G;T++){const F=u[T],I=F.color,V=F.intensity,H=F.distance;let z=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===fs?z=F.shadow.map.texture:z=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=I.r*V,c+=I.g*V,o+=I.b*V;else if(F.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(F.sh.coefficients[k],V);D++}else if(F.isDirectionalLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const Y=F.shadow,ie=t.get(F);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,n.directionalShadow[f]=ie,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=F.shadow.matrix,y++}n.directional[f]=k,f++}else if(F.isSpotLight){const k=e.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(I).multiplyScalar(V),k.distance=H,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,n.spot[x]=k;const Y=F.shadow;if(F.map&&(n.spotLightMap[C]=F.map,C++,Y.updateMatrices(F),F.castShadow&&A++),n.spotLightMatrix[x]=Y.matrix,F.castShadow){const ie=t.get(F);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,n.spotShadow[x]=ie,n.spotShadowMap[x]=z,S++}x++}else if(F.isRectAreaLight){const k=e.get(F);k.color.copy(I).multiplyScalar(V),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=k,g++}else if(F.isPointLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){const Y=F.shadow,ie=t.get(F);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,ie.shadowCameraNear=Y.camera.near,ie.shadowCameraFar=Y.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=F.shadow.matrix,E++}n.point[p]=k,p++}else if(F.isHemisphereLight){const k=e.get(F);k.skyColor.copy(F.color).multiplyScalar(V),k.groundColor.copy(F.groundColor).multiplyScalar(V),n.hemi[m]=k,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=c,n.ambient[2]=o;const M=n.hash;(M.directionalLength!==f||M.pointLength!==p||M.spotLength!==x||M.rectAreaLength!==g||M.hemiLength!==m||M.numDirectionalShadows!==y||M.numPointShadows!==E||M.numSpotShadows!==S||M.numSpotMaps!==C||M.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=S+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=D,M.directionalLength=f,M.pointLength=p,M.spotLength=x,M.rectAreaLength=g,M.hemiLength=m,M.numDirectionalShadows=y,M.numPointShadows=E,M.numSpotShadows=S,M.numSpotMaps=C,M.numLightProbes=D,n.version=xv++)}function d(u,h){let c=0,o=0,f=0,p=0,x=0;const g=h.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const E=u[m];if(E.isDirectionalLight){const S=n.directional[c];S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),c++}else if(E.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),f++}else if(E.isRectAreaLight){const S=n.rectArea[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),a.identity(),s.copy(E.matrixWorld),s.premultiply(g),a.extractRotation(s),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),p++}else if(E.isPointLight){const S=n.point[o];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),o++}else if(E.isHemisphereLight){const S=n.hemi[x];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:l,setupView:d,state:n}}function nd(i){const e=new Sv(i),t=[],n=[];function r(h){u.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function l(){e.setup(t)}function d(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:l,setupLightsView:d,pushLight:s,pushShadow:a}}function yv(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let l;return a===void 0?(l=new nd(i),e.set(r,[l])):s>=a.length?(l=new nd(i),a.push(l)):l=a[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`,wv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Tv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],id=new Wt,Ls=new O,Yo=new O;function Av(i,e,t){let n=new gc;const r=new ct,s=new ct,a=new an,l=new Fp,d=new Up,u={},h=t.maxTextureSize,c={[or]:In,[In]:or,[Qt]:Qt},o=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:bv,fragmentShader:Ev}),f=o.clone();f.defines.HORIZONTAL_PASS=1;const p=new Yt;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ht(p,o),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let m=this.type;this.render=function(A,D,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===af&&(ot("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Fa);const T=i.getRenderTarget(),G=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Vi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const V=m!==this.type;V&&D.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(z=>z.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,z=A.length;H<z;H++){const k=A[H],Y=k.shadow;if(Y===void 0){ot("WebGLShadowMap:",k,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const ie=Y.getFrameExtents();r.multiply(ie),s.copy(Y.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ie.x),r.x=s.x*ie.x,Y.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ie.y),r.y=s.y*ie.y,Y.mapSize.y=s.y));const re=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=re,Y.map===null||V===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ns){if(k.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Ei(r.x,r.y,{format:fs,type:Hi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),Y.map.texture.name=k.name+".shadowMap",Y.map.depthTexture=new Zs(r.x,r.y,ci),Y.map.depthTexture.name=k.name+".shadowMapDepth",Y.map.depthTexture.format=Wi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=bn,Y.map.depthTexture.magFilter=bn}else k.isPointLight?(Y.map=new Yd(r.x),Y.map.depthTexture=new Ap(r.x,wi)):(Y.map=new Ei(r.x,r.y),Y.map.depthTexture=new Zs(r.x,r.y,wi)),Y.map.depthTexture.name=k.name+".shadowMap",Y.map.depthTexture.format=Wi,this.type===Fa?(Y.map.depthTexture.compareFunction=re?hc:dc,Y.map.depthTexture.minFilter=Cn,Y.map.depthTexture.magFilter=Cn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=bn,Y.map.depthTexture.magFilter=bn);Y.camera.updateProjectionMatrix()}const fe=Y.map.isWebGLCubeRenderTarget?6:1;for(let Ee=0;Ee<fe;Ee++){if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(Y.map),i.clear());const Ae=Y.getViewport(Ee);a.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),I.viewport(a)}if(k.isPointLight){const Ae=Y.camera,ze=Y.matrix,pt=k.distance||Ae.far;pt!==Ae.far&&(Ae.far=pt,Ae.updateProjectionMatrix()),Ls.setFromMatrixPosition(k.matrixWorld),Ae.position.copy(Ls),Yo.copy(Ae.position),Yo.add(wv[Ee]),Ae.up.copy(Tv[Ee]),Ae.lookAt(Yo),Ae.updateMatrixWorld(),ze.makeTranslation(-Ls.x,-Ls.y,-Ls.z),id.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(id,Ae.coordinateSystem,Ae.reversedDepth)}else Y.updateMatrices(k);n=Y.getFrustum(),S(D,M,Y.camera,k,this.type)}Y.isPointLightShadow!==!0&&this.type===Ns&&y(Y,M),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,G,F)};function y(A,D){const M=e.update(x);o.defines.VSM_SAMPLES!==A.blurSamples&&(o.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,o.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ei(r.x,r.y,{format:fs,type:Hi})),o.uniforms.shadow_pass.value=A.map.depthTexture,o.uniforms.resolution.value=A.mapSize,o.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(D,null,M,o,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(D,null,M,f,x,null)}function E(A,D,M,T){let G=null;const F=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(F!==void 0)G=F;else if(G=M.isPointLight===!0?d:l,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const I=G.uuid,V=D.uuid;let H=u[I];H===void 0&&(H={},u[I]=H);let z=H[V];z===void 0&&(z=G.clone(),H[V]=z,D.addEventListener("dispose",C)),G=z}if(G.visible=D.visible,G.wireframe=D.wireframe,T===Ns?G.side=D.shadowSide!==null?D.shadowSide:D.side:G.side=D.shadowSide!==null?D.shadowSide:c[D.side],G.alphaMap=D.alphaMap,G.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,G.map=D.map,G.clipShadows=D.clipShadows,G.clippingPlanes=D.clippingPlanes,G.clipIntersection=D.clipIntersection,G.displacementMap=D.displacementMap,G.displacementScale=D.displacementScale,G.displacementBias=D.displacementBias,G.wireframeLinewidth=D.wireframeLinewidth,G.linewidth=D.linewidth,M.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const I=i.properties.get(G);I.light=M}return G}function S(A,D,M,T,G){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===Ns)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);const V=e.update(A),H=A.material;if(Array.isArray(H)){const z=V.groups;for(let k=0,Y=z.length;k<Y;k++){const ie=z[k],re=H[ie.materialIndex];if(re&&re.visible){const fe=E(A,re,T,G);A.onBeforeShadow(i,A,D,M,V,fe,ie),i.renderBufferDirect(M,null,V,fe,A,ie),A.onAfterShadow(i,A,D,M,V,fe,ie)}}}else if(H.visible){const z=E(A,H,T,G);A.onBeforeShadow(i,A,D,M,V,z,null),i.renderBufferDirect(M,null,V,z,A,null),A.onAfterShadow(i,A,D,M,V,z,null)}}const I=A.children;for(let V=0,H=I.length;V<H;V++)S(I[V],D,M,T,G)}function C(A){A.target.removeEventListener("dispose",C);for(const M in u){const T=u[M],G=A.target.uuid;G in T&&(T[G].dispose(),delete T[G])}}}function Cv(i,e){function t(){let j=!1;const Re=new an;let Ce=null;const Be=new an(0,0,0,0);return{setMask:function(_e){Ce!==_e&&!j&&(i.colorMask(_e,_e,_e,_e),Ce=_e)},setLocked:function(_e){j=_e},setClear:function(_e,oe,ke,rt,Ft){Ft===!0&&(_e*=rt,oe*=rt,ke*=rt),Re.set(_e,oe,ke,rt),Be.equals(Re)===!1&&(i.clearColor(_e,oe,ke,rt),Be.copy(Re))},reset:function(){j=!1,Ce=null,Be.set(-1,0,0,0)}}}function n(){let j=!1,Re=!1,Ce=null,Be=null,_e=null;return{setReversed:function(oe){if(Re!==oe){const ke=e.get("EXT_clip_control");oe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Re=oe;const rt=_e;_e=null,this.setClear(rt)}},getReversed:function(){return Re},setTest:function(oe){oe?me(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(oe){Ce!==oe&&!j&&(i.depthMask(oe),Ce=oe)},setFunc:function(oe){if(Re&&(oe=kf[oe]),Be!==oe){switch(oe){case rl:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case al:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ol:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=oe}},setLocked:function(oe){j=oe},setClear:function(oe){_e!==oe&&(_e=oe,Re&&(oe=1-oe),i.clearDepth(oe))},reset:function(){j=!1,Ce=null,Be=null,_e=null,Re=!1}}}function r(){let j=!1,Re=null,Ce=null,Be=null,_e=null,oe=null,ke=null,rt=null,Ft=null;return{setTest:function(At){j||(At?me(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(At){Re!==At&&!j&&(i.stencilMask(At),Re=At)},setFunc:function(At,Ne,lt){(Ce!==At||Be!==Ne||_e!==lt)&&(i.stencilFunc(At,Ne,lt),Ce=At,Be=Ne,_e=lt)},setOp:function(At,Ne,lt){(oe!==At||ke!==Ne||rt!==lt)&&(i.stencilOp(At,Ne,lt),oe=At,ke=Ne,rt=lt)},setLocked:function(At){j=At},setClear:function(At){Ft!==At&&(i.clearStencil(At),Ft=At)},reset:function(){j=!1,Re=null,Ce=null,Be=null,_e=null,oe=null,ke=null,rt=null,Ft=null}}}const s=new t,a=new n,l=new r,d=new WeakMap,u=new WeakMap;let h={},c={},o=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,E=null,S=null,C=null,A=null,D=new bt(0,0,0),M=0,T=!1,G=null,F=null,I=null,V=null,H=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Y=0;const ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(ie)[1]),k=Y>=1):ie.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),k=Y>=2);let re=null,fe={};const Ee=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),ze=new an().fromArray(Ee),pt=new an().fromArray(Ae);function ht(j,Re,Ce,Be){const _e=new Uint8Array(4),oe=i.createTexture();i.bindTexture(j,oe),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Ce;ke++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Re+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return oe}const ae={};ae[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),me(i.DEPTH_TEST),a.setFunc(ds),it(!1),It(Yc),me(i.CULL_FACE),ut(Vi);function me(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function Me(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function Je(j,Re){return c[j]!==Re?(i.bindFramebuffer(j,Re),c[j]=Re,j===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Re),j===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function He(j,Re){let Ce=f,Be=!1;if(j){Ce=o.get(Re),Ce===void 0&&(Ce=[],o.set(Re,Ce));const _e=j.textures;if(Ce.length!==_e.length||Ce[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,ke=_e.length;oe<ke;oe++)Ce[oe]=i.COLOR_ATTACHMENT0+oe;Ce.length=_e.length,Be=!0}}else Ce[0]!==i.BACK&&(Ce[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Ce)}function tt(j){return p!==j?(i.useProgram(j),p=j,!0):!1}const Tt={[vr]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};Tt[uf]=i.MIN,Tt[df]=i.MAX;const Ye={[hf]:i.ZERO,[ff]:i.ONE,[pf]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(j,Re,Ce,Be,_e,oe,ke,rt,Ft,At){if(j===Vi){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(me(i.BLEND),x=!0),j!==of){if(j!==g||At!==T){if((m!==vr||S!==vr)&&(i.blendEquation(i.FUNC_ADD),m=vr,S=vr),At)switch(j){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",j);break}else switch(j){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",j);break}y=null,E=null,C=null,A=null,D.set(0,0,0),M=0,g=j,T=At}return}_e=_e||Re,oe=oe||Ce,ke=ke||Be,(Re!==m||_e!==S)&&(i.blendEquationSeparate(Tt[Re],Tt[_e]),m=Re,S=_e),(Ce!==y||Be!==E||oe!==C||ke!==A)&&(i.blendFuncSeparate(Ye[Ce],Ye[Be],Ye[oe],Ye[ke]),y=Ce,E=Be,C=oe,A=ke),(rt.equals(D)===!1||Ft!==M)&&(i.blendColor(rt.r,rt.g,rt.b,Ft),D.copy(rt),M=Ft),g=j,T=!1}function xt(j,Re){j.side===Qt?Me(i.CULL_FACE):me(i.CULL_FACE);let Ce=j.side===In;Re&&(Ce=!Ce),it(Ce),j.blending===os&&j.transparent===!1?ut(Vi):ut(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),s.setMask(j.colorWrite);const Be=j.stencilWrite;l.setTest(Be),Be&&(l.setMask(j.stencilWriteMask),l.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),l.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Nt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(j){G!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),G=j)}function It(j){j!==rf?(me(i.CULL_FACE),j!==F&&(j===Yc?i.cullFace(i.BACK):j===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),F=j}function $(j){j!==I&&(k&&i.lineWidth(j),I=j)}function Nt(j,Re,Ce){j?(me(i.POLYGON_OFFSET_FILL),(V!==Re||H!==Ce)&&(V=Re,H=Ce,a.getReversed()&&(Re=-Re),i.polygonOffset(Re,Ce))):Me(i.POLYGON_OFFSET_FILL)}function Mt(j){j?me(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function mt(j){j===void 0&&(j=i.TEXTURE0+z-1),re!==j&&(i.activeTexture(j),re=j)}function De(j,Re,Ce){Ce===void 0&&(re===null?Ce=i.TEXTURE0+z-1:Ce=re);let Be=fe[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},fe[Ce]=Be),(Be.type!==j||Be.texture!==Re)&&(re!==Ce&&(i.activeTexture(Ce),re=Ce),i.bindTexture(j,Re||ae[j]),Be.type=j,Be.texture=Re)}function N(){const j=fe[re];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function ue(){try{i.texSubImage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function he(){try{i.texSubImage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function Se(){try{i.texStorage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function we(){try{i.texStorage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function nt(){try{i.texImage2D(...arguments)}catch(j){Pt("WebGLState:",j)}}function pe(){try{i.texImage3D(...arguments)}catch(j){Pt("WebGLState:",j)}}function Te(j){ze.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),ze.copy(j))}function We(j){pt.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),pt.copy(j))}function $e(j,Re){let Ce=u.get(Re);Ce===void 0&&(Ce=new WeakMap,u.set(Re,Ce));let Be=Ce.get(j);Be===void 0&&(Be=i.getUniformBlockIndex(Re,j.name),Ce.set(j,Be))}function Ie(j,Re){const Be=u.get(Re).get(j);d.get(Re)!==Be&&(i.uniformBlockBinding(Re,Be,j.__bindingPointIndex),d.set(Re,Be))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,fe={},c={},o=new WeakMap,f=[],p=null,x=!1,g=null,m=null,y=null,E=null,S=null,C=null,A=null,D=new bt(0,0,0),M=0,T=!1,G=null,F=null,I=null,V=null,H=null,ze.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:me,disable:Me,bindFramebuffer:Je,drawBuffers:He,useProgram:tt,setBlending:ut,setMaterial:xt,setFlipSided:it,setCullFace:It,setLineWidth:$,setPolygonOffset:Nt,setScissorTest:Mt,activeTexture:mt,bindTexture:De,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:Z,texImage2D:nt,texImage3D:pe,updateUBOMapping:$e,uniformBlockBinding:Ie,texStorage2D:Se,texStorage3D:we,texSubImage2D:ue,texSubImage3D:he,compressedTexSubImage2D:ce,compressedTexSubImage3D:ye,scissor:Te,viewport:We,reset:st}}function Rv(i,e,t,n,r,s,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ct,h=new WeakMap;let c;const o=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,w){return f?new OffscreenCanvas(N,w):Wa("canvas")}function x(N,w,Z){let ue=1;const he=De(N);if((he.width>Z||he.height>Z)&&(ue=Z/Math.max(he.width,he.height)),ue<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ce=Math.floor(ue*he.width),ye=Math.floor(ue*he.height);c===void 0&&(c=p(ce,ye));const Se=w?p(ce,ye):c;return Se.width=ce,Se.height=ye,Se.getContext("2d").drawImage(N,0,0,ce,ye),ot("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ce+"x"+ye+")."),Se}else return"data"in N&&ot("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(N,w,Z,ue,he=!1){if(N!==null){if(i[N]!==void 0)return i[N];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ce=w;if(w===i.RED&&(Z===i.FLOAT&&(ce=i.R32F),Z===i.HALF_FLOAT&&(ce=i.R16F),Z===i.UNSIGNED_BYTE&&(ce=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.R8UI),Z===i.UNSIGNED_SHORT&&(ce=i.R16UI),Z===i.UNSIGNED_INT&&(ce=i.R32UI),Z===i.BYTE&&(ce=i.R8I),Z===i.SHORT&&(ce=i.R16I),Z===i.INT&&(ce=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(ce=i.RG32F),Z===i.HALF_FLOAT&&(ce=i.RG16F),Z===i.UNSIGNED_BYTE&&(ce=i.RG8)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Z===i.UNSIGNED_INT&&(ce=i.RG32UI),Z===i.BYTE&&(ce=i.RG8I),Z===i.SHORT&&(ce=i.RG16I),Z===i.INT&&(ce=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Z===i.UNSIGNED_INT&&(ce=i.RGB32UI),Z===i.BYTE&&(ce=i.RGB8I),Z===i.SHORT&&(ce=i.RGB16I),Z===i.INT&&(ce=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Z===i.BYTE&&(ce=i.RGBA8I),Z===i.SHORT&&(ce=i.RGBA16I),Z===i.INT&&(ce=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),w===i.RGBA){const ye=he?Ha:Dt.getTransfer(ue);Z===i.FLOAT&&(ce=i.RGBA32F),Z===i.HALF_FLOAT&&(ce=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ce=ye===Gt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function S(N,w){let Z;return N?w===null||w===wi||w===$s?Z=i.DEPTH24_STENCIL8:w===ci?Z=i.DEPTH32F_STENCIL8:w===Xs&&(Z=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===wi||w===$s?Z=i.DEPTH_COMPONENT24:w===ci?Z=i.DEPTH_COMPONENT32F:w===Xs&&(Z=i.DEPTH_COMPONENT16),Z}function C(N,w){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==bn&&N.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function A(N){const w=N.target;w.removeEventListener("dispose",A),M(w),w.isVideoTexture&&h.delete(w)}function D(N){const w=N.target;w.removeEventListener("dispose",D),G(w)}function M(N){const w=n.get(N);if(w.__webglInit===void 0)return;const Z=N.source,ue=o.get(Z);if(ue){const he=ue[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&T(N),Object.keys(ue).length===0&&o.delete(Z)}n.remove(N)}function T(N){const w=n.get(N);i.deleteTexture(w.__webglTexture);const Z=N.source,ue=o.get(Z);delete ue[w.__cacheKey],a.memory.textures--}function G(N){const w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let he=0;he<w.__webglFramebuffer[ue].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[ue][he]);else i.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[ue]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Z=N.textures;for(let ue=0,he=Z.length;ue<he;ue++){const ce=n.get(Z[ue]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(Z[ue])}n.remove(N)}let F=0;function I(){F=0}function V(){const N=F;return N>=r.maxTextures&&ot("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),F+=1,N}function H(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function z(N,w){const Z=n.get(N);if(N.isVideoTexture&&Mt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){const ue=N.image;if(ue===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(Z,N,w);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function k(N,w){const Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){ae(Z,N,w);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function Y(N,w){const Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){ae(Z,N,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function ie(N,w){const Z=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&Z.__version!==N.version){me(Z,N,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}const re={[dl]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},fe={[bn]:i.NEAREST,[Af]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[Sr]:i.LINEAR_MIPMAP_LINEAR},Ee={[Pf]:i.NEVER,[Uf]:i.ALWAYS,[Df]:i.LESS,[dc]:i.LEQUAL,[Lf]:i.EQUAL,[hc]:i.GEQUAL,[If]:i.GREATER,[Ff]:i.NOTEQUAL};function Ae(N,w){if(w.type===ci&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===vo||w.magFilter===sa||w.magFilter===Sr||w.minFilter===Cn||w.minFilter===vo||w.minFilter===sa||w.minFilter===Sr)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,re[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,re[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,re[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,fe[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,fe[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==sa&&w.minFilter!==Sr||w.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ze(N,w){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",A));const ue=w.source;let he=o.get(ue);he===void 0&&(he={},o.set(ue,he));const ce=H(w);if(ce!==N.__cacheKey){he[ce]===void 0&&(he[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),he[ce].usedTimes++;const ye=he[N.__cacheKey];ye!==void 0&&(he[N.__cacheKey].usedTimes--,ye.usedTimes===0&&T(w)),N.__cacheKey=ce,N.__webglTexture=he[ce].texture}return Z}function pt(N,w,Z){return Math.floor(Math.floor(N/Z)/w)}function ht(N,w,Z,ue){const ce=N.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,ue,w.data);else{ce.sort((pe,Te)=>pe.start-Te.start);let ye=0;for(let pe=1;pe<ce.length;pe++){const Te=ce[ye],We=ce[pe],$e=Te.start+Te.count,Ie=pt(We.start,w.width,4),st=pt(Te.start,w.width,4);We.start<=$e+1&&Ie===st&&pt(We.start+We.count-1,w.width,4)===Ie?Te.count=Math.max(Te.count,We.start+We.count-Te.start):(++ye,ce[ye]=We)}ce.length=ye+1;const Se=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let pe=0,Te=ce.length;pe<Te;pe++){const We=ce[pe],$e=Math.floor(We.start/4),Ie=Math.ceil(We.count/4),st=$e%w.width,j=Math.floor($e/w.width),Re=Ie,Ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,j),t.texSubImage2D(i.TEXTURE_2D,0,st,j,Re,Ce,Z,ue,w.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}}function ae(N,w,Z){let ue=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=i.TEXTURE_3D);const he=ze(N,w),ce=w.source;t.bindTexture(ue,N.__webglTexture,i.TEXTURE0+Z);const ye=n.get(ce);if(ce.version!==ye.__version||he===!0){t.activeTexture(i.TEXTURE0+Z);const Se=Dt.getPrimaries(Dt.workingColorSpace),we=w.colorSpace===tr?null:Dt.getPrimaries(w.colorSpace),nt=w.colorSpace===tr||Se===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pe=x(w.image,!1,r.maxTextureSize);pe=mt(w,pe);const Te=s.convert(w.format,w.colorSpace),We=s.convert(w.type);let $e=E(w.internalFormat,Te,We,w.colorSpace,w.isVideoTexture);Ae(ue,w);let Ie;const st=w.mipmaps,j=w.isVideoTexture!==!0,Re=ye.__version===void 0||he===!0,Ce=ce.dataReady,Be=C(w,pe);if(w.isDepthTexture)$e=S(w.format===yr,w.type),Re&&(j?t.texStorage2D(i.TEXTURE_2D,1,$e,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,$e,pe.width,pe.height,0,Te,We,null));else if(w.isDataTexture)if(st.length>0){j&&Re&&t.texStorage2D(i.TEXTURE_2D,Be,$e,st[0].width,st[0].height);for(let _e=0,oe=st.length;_e<oe;_e++)Ie=st[_e],j?Ce&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,Te,We,Ie.data):t.texImage2D(i.TEXTURE_2D,_e,$e,Ie.width,Ie.height,0,Te,We,Ie.data);w.generateMipmaps=!1}else j?(Re&&t.texStorage2D(i.TEXTURE_2D,Be,$e,pe.width,pe.height),Ce&&ht(w,pe,Te,We)):t.texImage2D(i.TEXTURE_2D,0,$e,pe.width,pe.height,0,Te,We,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){j&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,$e,st[0].width,st[0].height,pe.depth);for(let _e=0,oe=st.length;_e<oe;_e++)if(Ie=st[_e],w.format!==ui)if(Te!==null)if(j){if(Ce)if(w.layerUpdates.size>0){const ke=Uu(Ie.width,Ie.height,w.format,w.type);for(const rt of w.layerUpdates){const Ft=Ie.data.subarray(rt*ke/Ie.data.BYTES_PER_ELEMENT,(rt+1)*ke/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,rt,Ie.width,Ie.height,1,Te,Ft)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ie.width,Ie.height,pe.depth,Te,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,$e,Ie.width,Ie.height,pe.depth,0,Ie.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ie.width,Ie.height,pe.depth,Te,We,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,$e,Ie.width,Ie.height,pe.depth,0,Te,We,Ie.data)}else{j&&Re&&t.texStorage2D(i.TEXTURE_2D,Be,$e,st[0].width,st[0].height);for(let _e=0,oe=st.length;_e<oe;_e++)Ie=st[_e],w.format!==ui?Te!==null?j?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,Te,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,$e,Ie.width,Ie.height,0,Ie.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ce&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ie.width,Ie.height,Te,We,Ie.data):t.texImage2D(i.TEXTURE_2D,_e,$e,Ie.width,Ie.height,0,Te,We,Ie.data)}else if(w.isDataArrayTexture)if(j){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,$e,pe.width,pe.height,pe.depth),Ce)if(w.layerUpdates.size>0){const _e=Uu(pe.width,pe.height,w.format,w.type);for(const oe of w.layerUpdates){const ke=pe.data.subarray(oe*_e/pe.data.BYTES_PER_ELEMENT,(oe+1)*_e/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,pe.width,pe.height,1,Te,We,ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,We,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,pe.width,pe.height,pe.depth,0,Te,We,pe.data);else if(w.isData3DTexture)j?(Re&&t.texStorage3D(i.TEXTURE_3D,Be,$e,pe.width,pe.height,pe.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,We,pe.data)):t.texImage3D(i.TEXTURE_3D,0,$e,pe.width,pe.height,pe.depth,0,Te,We,pe.data);else if(w.isFramebufferTexture){if(Re)if(j)t.texStorage2D(i.TEXTURE_2D,Be,$e,pe.width,pe.height);else{let _e=pe.width,oe=pe.height;for(let ke=0;ke<Be;ke++)t.texImage2D(i.TEXTURE_2D,ke,$e,_e,oe,0,Te,We,null),_e>>=1,oe>>=1}}else if(st.length>0){if(j&&Re){const _e=De(st[0]);t.texStorage2D(i.TEXTURE_2D,Be,$e,_e.width,_e.height)}for(let _e=0,oe=st.length;_e<oe;_e++)Ie=st[_e],j?Ce&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Te,We,Ie):t.texImage2D(i.TEXTURE_2D,_e,$e,Te,We,Ie);w.generateMipmaps=!1}else if(j){if(Re){const _e=De(pe);t.texStorage2D(i.TEXTURE_2D,Be,$e,_e.width,_e.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,We,pe)}else t.texImage2D(i.TEXTURE_2D,0,$e,Te,We,pe);g(w)&&m(ue),ye.__version=ce.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function me(N,w,Z){if(w.image.length!==6)return;const ue=ze(N,w),he=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Z);const ce=n.get(he);if(he.version!==ce.__version||ue===!0){t.activeTexture(i.TEXTURE0+Z);const ye=Dt.getPrimaries(Dt.workingColorSpace),Se=w.colorSpace===tr?null:Dt.getPrimaries(w.colorSpace),we=w.colorSpace===tr||ye===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const nt=w.isCompressedTexture||w.image[0].isCompressedTexture,pe=w.image[0]&&w.image[0].isDataTexture,Te=[];for(let oe=0;oe<6;oe++)!nt&&!pe?Te[oe]=x(w.image[oe],!0,r.maxCubemapSize):Te[oe]=pe?w.image[oe].image:w.image[oe],Te[oe]=mt(w,Te[oe]);const We=Te[0],$e=s.convert(w.format,w.colorSpace),Ie=s.convert(w.type),st=E(w.internalFormat,$e,Ie,w.colorSpace),j=w.isVideoTexture!==!0,Re=ce.__version===void 0||ue===!0,Ce=he.dataReady;let Be=C(w,We);Ae(i.TEXTURE_CUBE_MAP,w);let _e;if(nt){j&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,st,We.width,We.height);for(let oe=0;oe<6;oe++){_e=Te[oe].mipmaps;for(let ke=0;ke<_e.length;ke++){const rt=_e[ke];w.format!==ui?$e!==null?j?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,rt.width,rt.height,$e,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,st,rt.width,rt.height,0,rt.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,rt.width,rt.height,$e,Ie,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,st,rt.width,rt.height,0,$e,Ie,rt.data)}}}else{if(_e=w.mipmaps,j&&Re){_e.length>0&&Be++;const oe=De(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,st,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(pe){j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Te[oe].width,Te[oe].height,$e,Ie,Te[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,Te[oe].width,Te[oe].height,0,$e,Ie,Te[oe].data);for(let ke=0;ke<_e.length;ke++){const Ft=_e[ke].image[oe].image;j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,Ft.width,Ft.height,$e,Ie,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,st,Ft.width,Ft.height,0,$e,Ie,Ft.data)}}else{j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,$e,Ie,Te[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,$e,Ie,Te[oe]);for(let ke=0;ke<_e.length;ke++){const rt=_e[ke];j?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,$e,Ie,rt.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,st,$e,Ie,rt.image[oe])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),ce.__version=he.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Me(N,w,Z,ue,he,ce){const ye=s.convert(Z.format,Z.colorSpace),Se=s.convert(Z.type),we=E(Z.internalFormat,ye,Se,Z.colorSpace),nt=n.get(w),pe=n.get(Z);if(pe.__renderTarget=w,!nt.__hasExternalTextures){const Te=Math.max(1,w.width>>ce),We=Math.max(1,w.height>>ce);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ce,we,Te,We,w.depth,0,ye,Se,null):t.texImage2D(he,ce,we,Te,We,0,ye,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Nt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,he,pe.__webglTexture,0,$(w)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,he,pe.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(N,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){const ue=w.depthTexture,he=ue&&ue.isDepthTexture?ue.type:null,ce=S(w.stencilBuffer,he),ye=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(w),ce,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(w),ce,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,N)}else{const ue=w.textures;for(let he=0;he<ue.length;he++){const ce=ue[he],ye=s.convert(ce.format,ce.colorSpace),Se=s.convert(ce.type),we=E(ce.internalFormat,ye,Se,ce.colorSpace);Nt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(w),we,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(w),we,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,we,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(N,w,Z){const ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=n.get(w.depthTexture);if(he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ue){if(he.__webglInit===void 0&&(he.__webglInit=!0,w.depthTexture.addEventListener("dispose",A)),he.__webglTexture===void 0){he.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,w.depthTexture);const nt=s.convert(w.depthTexture.format),pe=s.convert(w.depthTexture.type);let Te;w.depthTexture.format===Wi?Te=i.DEPTH_COMPONENT24:w.depthTexture.format===yr&&(Te=i.DEPTH24_STENCIL8);for(let We=0;We<6;We++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Te,w.width,w.height,0,nt,pe,null)}}else z(w.depthTexture,0);const ce=he.__webglTexture,ye=$(w),Se=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,we=w.depthTexture.format===yr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Wi)Nt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Se,ce,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,we,Se,ce,0);else if(w.depthTexture.format===yr)Nt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Se,ce,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,we,Se,ce,0);else throw new Error("Unknown depthTexture format")}function tt(N){const w=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const ue=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",he)};ue.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=ue}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let ue=0;ue<6;ue++)He(w.__webglFramebuffer[ue],N,ue);else{const ue=N.texture.mipmaps;ue&&ue.length>0?He(w.__webglFramebuffer[0],N,0):He(w.__webglFramebuffer,N,0)}else if(Z){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=i.createRenderbuffer(),Je(w.__webglDepthbuffer[ue],N,!1);else{const he=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ce)}}else{const ue=N.texture.mipmaps;if(ue&&ue.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Je(w.__webglDepthbuffer,N,!1);else{const he=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ce)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(N,w,Z){const ue=n.get(N);w!==void 0&&Me(ue.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&tt(N)}function Ye(N){const w=N.texture,Z=n.get(N),ue=n.get(w);N.addEventListener("dispose",D);const he=N.textures,ce=N.isWebGLCubeRenderTarget===!0,ye=he.length>1;if(ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=w.version,a.memory.textures++),ce){Z.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[Se]=[];for(let we=0;we<w.mipmaps.length;we++)Z.__webglFramebuffer[Se][we]=i.createFramebuffer()}else Z.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Se=0;Se<w.mipmaps.length;Se++)Z.__webglFramebuffer[Se]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Se=0,we=he.length;Se<we;Se++){const nt=n.get(he[Se]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Nt(N)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Se=0;Se<he.length;Se++){const we=he[Se];Z.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Se]);const nt=s.convert(we.format,we.colorSpace),pe=s.convert(we.type),Te=E(we.internalFormat,nt,pe,we.colorSpace,N.isXRRenderTarget===!0),We=$(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Te,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,w);for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)Me(Z.__webglFramebuffer[Se][we],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,we);else Me(Z.__webglFramebuffer[Se],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(w)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let Se=0,we=he.length;Se<we;Se++){const nt=he[Se],pe=n.get(nt);let Te=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Te=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,pe.__webglTexture),Ae(Te,nt),Me(Z.__webglFramebuffer,N,nt,i.COLOR_ATTACHMENT0+Se,Te,0),g(nt)&&m(Te)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Se=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ue.__webglTexture),Ae(Se,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)Me(Z.__webglFramebuffer[we],N,w,i.COLOR_ATTACHMENT0,Se,we);else Me(Z.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,Se,0);g(w)&&m(Se),t.unbindTexture()}N.depthBuffer&&tt(N)}function ut(N){const w=N.textures;for(let Z=0,ue=w.length;Z<ue;Z++){const he=w[Z];if(g(he)){const ce=y(N),ye=n.get(he).__webglTexture;t.bindTexture(ce,ye),m(ce),t.unbindTexture()}}}const xt=[],it=[];function It(N){if(N.samples>0){if(Nt(N)===!1){const w=N.textures,Z=N.width,ue=N.height;let he=i.COLOR_BUFFER_BIT;const ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(N),Se=w.length>1;if(Se)for(let nt=0;nt<w.length;nt++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);const we=N.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let nt=0;nt<w.length;nt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[nt]);const pe=n.get(w[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,he,i.NEAREST),d===!0&&(xt.length=0,it.length=0,xt.push(i.COLOR_ATTACHMENT0+nt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(xt.push(ce),it.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let nt=0;nt<w.length;nt++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,ye.__webglColorRenderbuffer[nt]);const pe=n.get(w[nt]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&d){const w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function $(N){return Math.min(r.maxSamples,N.samples)}function Nt(N){const w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Mt(N){const w=a.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function mt(N,w){const Z=N.colorSpace,ue=N.format,he=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==ps&&Z!==tr&&(Dt.getTransfer(Z)===Gt?(ue!==ui||he!==Zn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",Z)),w}function De(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=V,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=ie,this.rebindTextures=Tt,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Pv(i,e){function t(n,r=tr){let s;const a=Dt.getTransfer(r);if(n===Zn)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cd)return i.BYTE;if(n===Rd)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===Ld)return i.ALPHA;if(n===Id)return i.RGB;if(n===ui)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===yr)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===Ua||n===Na||n===Oa||n===Ba)if(a===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ua)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ua)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===xl||n===Ml||n===Sl||n===yl||n===bl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_l||n===vl)return a===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ml)return s.COMPRESSED_R11_EAC;if(n===Sl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===yl)return s.COMPRESSED_RG11_EAC;if(n===bl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===wl||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Dl||n===Ll||n===Il||n===Fl||n===Ul||n===Nl||n===Ol)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===El)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===kl||n===zl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Bl)return a===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Gl||n===Hl||n===Wl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`;class Iv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Gd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:Dv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fv extends Cr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,l="local-floor",d=1,u=null,h=null,c=null,o=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new Iv,m={},y=t.getContextAttributes();let E=null,S=null;const C=[],A=[],D=new ct;let M=null;const T=new jn;T.viewport=new an;const G=new jn;G.viewport=new an;const F=[T,G],I=new Xp;let V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let me=C[ae];return me===void 0&&(me=new Eo,C[ae]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ae){let me=C[ae];return me===void 0&&(me=new Eo,C[ae]=me),me.getGripSpace()},this.getHand=function(ae){let me=C[ae];return me===void 0&&(me=new Eo,C[ae]=me),me.getHandSpace()};function z(ae){const me=A.indexOf(ae.inputSource);if(me===-1)return;const Me=C[me];Me!==void 0&&(Me.update(ae.inputSource,ae.frame,u||a),Me.dispatchEvent({type:ae.type,data:ae.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Y);for(let ae=0;ae<C.length;ae++){const me=A[ae];me!==null&&(A[ae]=null,C[ae].disconnect(me))}V=null,H=null,g.reset();for(const ae in m)delete m[ae];e.setRenderTarget(E),f=null,o=null,c=null,r=null,S=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){l=ae,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ae){u=ae},this.getBaseLayer=function(){return o!==null?o:f},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Je=null,He=null;y.depth&&(He=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=y.stencil?yr:Wi,Je=y.stencil?$s:wi);const tt={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:s};c=this.getBinding(),o=c.createProjectionLayer(tt),r.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),S=new Ei(o.textureWidth,o.textureHeight,{format:ui,type:Zn,depthTexture:new Zs(o.textureWidth,o.textureHeight,Je,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1})}else{const Me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ei(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(d),u=null,a=await r.requestReferenceSpace(l),ht.setContext(r),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(ae){for(let me=0;me<ae.removed.length;me++){const Me=ae.removed[me],Je=A.indexOf(Me);Je>=0&&(A[Je]=null,C[Je].disconnect(Me))}for(let me=0;me<ae.added.length;me++){const Me=ae.added[me];let Je=A.indexOf(Me);if(Je===-1){for(let tt=0;tt<C.length;tt++)if(tt>=A.length){A.push(Me),Je=tt;break}else if(A[tt]===null){A[tt]=Me,Je=tt;break}if(Je===-1)break}const He=C[Je];He&&He.connect(Me)}}const ie=new O,re=new O;function fe(ae,me,Me){ie.setFromMatrixPosition(me.matrixWorld),re.setFromMatrixPosition(Me.matrixWorld);const Je=ie.distanceTo(re),He=me.projectionMatrix.elements,tt=Me.projectionMatrix.elements,Tt=He[14]/(He[10]-1),Ye=He[14]/(He[10]+1),ut=(He[9]+1)/He[5],xt=(He[9]-1)/He[5],it=(He[8]-1)/He[0],It=(tt[8]+1)/tt[0],$=Tt*it,Nt=Tt*It,Mt=Je/(-it+It),mt=Mt*-it;if(me.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(mt),ae.translateZ(Mt),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),He[10]===-1)ae.projectionMatrix.copy(me.projectionMatrix),ae.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const De=Tt+Mt,N=Ye+Mt,w=$-mt,Z=Nt+(Je-mt),ue=ut*Ye/N*De,he=xt*Ye/N*De;ae.projectionMatrix.makePerspective(w,Z,ue,he,De,N),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function Ee(ae,me){me===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(me.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let me=ae.near,Me=ae.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),I.near=G.near=T.near=me,I.far=G.far=T.far=Me,(V!==I.near||H!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,H=I.far),I.layers.mask=ae.layers.mask|6,T.layers.mask=I.layers.mask&-5,G.layers.mask=I.layers.mask&-3;const Je=ae.parent,He=I.cameras;Ee(I,Je);for(let tt=0;tt<He.length;tt++)Ee(He[tt],Je);He.length===2?fe(I,T,G):I.projectionMatrix.copy(T.projectionMatrix),Ae(ae,I,Je)};function Ae(ae,me,Me){Me===null?ae.matrix.copy(me.matrixWorld):(ae.matrix.copy(Me.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(me.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(me.projectionMatrix),ae.projectionMatrixInverse.copy(me.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Ys*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(o===null&&f===null))return d},this.setFoveation=function(ae){d=ae,o!==null&&(o.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(ae){return m[ae]};let ze=null;function pt(ae,me){if(h=me.getViewerPose(u||a),p=me,h!==null){const Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Je=!1;Me.length!==I.cameras.length&&(I.cameras.length=0,Je=!0);for(let Ye=0;Ye<Me.length;Ye++){const ut=Me[Ye];let xt=null;if(f!==null)xt=f.getViewport(ut);else{const It=c.getViewSubImage(o,ut);xt=It.viewport,Ye===0&&(e.setRenderTargetTextures(S,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(S))}let it=F[Ye];it===void 0&&(it=new jn,it.layers.enable(Ye),it.viewport=new an,F[Ye]=it),it.matrix.fromArray(ut.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ut.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(xt.x,xt.y,xt.width,xt.height),Ye===0&&(I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Je===!0&&I.cameras.push(it)}const He=r.enabledFeatures;if(He&&He.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){c=n.getBinding();const Ye=c.getDepthInformation(Me[0]);Ye&&Ye.isValid&&Ye.texture&&g.init(Ye,r.renderState)}if(He&&He.includes("camera-access")&&x){e.state.unbindTexture(),c=n.getBinding();for(let Ye=0;Ye<Me.length;Ye++){const ut=Me[Ye].camera;if(ut){let xt=m[ut];xt||(xt=new Gd,m[ut]=xt);const it=c.getCameraImage(ut);xt.sourceTexture=it}}}}for(let Me=0;Me<C.length;Me++){const Je=A[Me],He=C[Me];Je!==null&&He!==void 0&&He.update(Je,me,u||a)}ze&&ze(ae,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}const ht=new qd;ht.setAnimationLoop(pt),this.setAnimationLoop=function(ae){ze=ae},this.dispose=function(){}}}const gr=new di,Uv=new Wt;function Nv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Hd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,y,E,S){m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),c(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),o(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?d(g,m,y,E):m.isSpriteMaterial?u(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===In&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===In&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=e.get(m),E=y.envMap,S=y.envMapRotation;E&&(g.envMap.value=E,gr.copy(S),gr.x*=-1,gr.y*=-1,gr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),g.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(gr)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function d(g,m,y,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function c(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function o(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===In&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ov(i,e,t,n){let r={},s={},a=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function d(y,E){const S=E.program;n.uniformBlockBinding(y,S)}function u(y,E){let S=r[y.id];S===void 0&&(p(y),S=h(y),r[y.id]=S,y.addEventListener("dispose",g));const C=E.program;n.updateUBOMapping(y,C);const A=e.render.frame;s[y.id]!==A&&(o(y),s[y.id]=A)}function h(y){const E=c();y.__bindingPointIndex=E;const S=i.createBuffer(),C=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,S),S}function c(){for(let y=0;y<l;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function o(y){const E=r[y.id],S=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,D=S.length;A<D;A++){const M=Array.isArray(S[A])?S[A]:[S[A]];for(let T=0,G=M.length;T<G;T++){const F=M[T];if(f(F,A,T,C)===!0){const I=F.__offset,V=Array.isArray(F.value)?F.value:[F.value];let H=0;for(let z=0;z<V.length;z++){const k=V[z],Y=x(k);typeof k=="number"||typeof k=="boolean"?(F.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+H,F.__data)):k.isMatrix3?(F.__data[0]=k.elements[0],F.__data[1]=k.elements[1],F.__data[2]=k.elements[2],F.__data[3]=0,F.__data[4]=k.elements[3],F.__data[5]=k.elements[4],F.__data[6]=k.elements[5],F.__data[7]=0,F.__data[8]=k.elements[6],F.__data[9]=k.elements[7],F.__data[10]=k.elements[8],F.__data[11]=0):(k.toArray(F.__data,H),H+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,E,S,C){const A=y.value,D=E+"_"+S;if(C[D]===void 0)return typeof A=="number"||typeof A=="boolean"?C[D]=A:C[D]=A.clone(),!0;{const M=C[D];if(typeof A=="number"||typeof A=="boolean"){if(M!==A)return C[D]=A,!0}else if(M.equals(A)===!1)return M.copy(A),!0}return!1}function p(y){const E=y.uniforms;let S=0;const C=16;for(let D=0,M=E.length;D<M;D++){const T=Array.isArray(E[D])?E[D]:[E[D]];for(let G=0,F=T.length;G<F;G++){const I=T[G],V=Array.isArray(I.value)?I.value:[I.value];for(let H=0,z=V.length;H<z;H++){const k=V[H],Y=x(k),ie=S%C,re=ie%Y.boundary,fe=ie+re;S+=re,fe!==0&&C-fe<Y.storage&&(S+=C-fe),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=S,S+=Y.storage}}}const A=S%C;return A>0&&(S+=C-A),y.__size=S,y.__cache={},this}function x(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ot("WebGLRenderer: Unsupported uniform value type.",y),E}function g(y){const E=y.target;E.removeEventListener("dispose",g);const S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function m(){for(const y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:d,update:u,dispose:m}}const Bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function kv(){return Mi===null&&(Mi=new zd(Bv,16,16,fs,Hi),Mi.name="DFG_LUT",Mi.minFilter=Cn,Mi.magFilter=Cn,Mi.wrapS=ki,Mi.wrapT=ki,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class zv{constructor(e={}){const{canvas:t=Of(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:o=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=f,g=new Set([cc,lc,oc]),m=new Set([Zn,wi,Xs,$s,rc,sc]),y=new Uint32Array(4),E=new Int32Array(4);let S=null,C=null;const A=[],D=[];let M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let G=!1;this._outputColorSpace=Yn;let F=0,I=0,V=null,H=-1,z=null;const k=new an,Y=new an;let ie=null;const re=new bt(0);let fe=0,Ee=t.width,Ae=t.height,ze=1,pt=null,ht=null;const ae=new an(0,0,Ee,Ae),me=new an(0,0,Ee,Ae);let Me=!1;const Je=new gc;let He=!1,tt=!1;const Tt=new Wt,Ye=new O,ut=new an,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function It(){return V===null?ze:1}let $=n;function Nt(P,K){return t.getContext(P,K)}try{const P={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:d,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ec}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Ft,!1),$===null){const K="webgl2";if($=Nt(K,P),$===null)throw Nt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw Pt("WebGLRenderer: "+P.message),P}let Mt,mt,De,N,w,Z,ue,he,ce,ye,Se,we,nt,pe,Te,We,$e,Ie,st,j,Re,Ce,Be;function _e(){Mt=new z0($),Mt.init(),Re=new Pv($,Mt),mt=new L0($,Mt,e,Re),De=new Cv($,Mt),mt.reversedDepthBuffer&&o&&De.buffers.depth.setReversed(!0),N=new H0($),w=new pv,Z=new Rv($,Mt,De,w,mt,Re,N),ue=new k0(T),he=new Yp($),Ce=new P0($,he),ce=new V0($,he,N,Ce),ye=new X0($,ce,he,Ce,N),Ie=new W0($,mt,Z),Te=new I0(w),Se=new fv(T,ue,Mt,mt,Ce,Te),we=new Nv(T,w),nt=new gv,pe=new yv(Mt),$e=new R0(T,ue,De,ye,p,d),We=new Av(T,ye,mt),Be=new Ov($,N,mt,De),st=new D0($,Mt,N),j=new G0($,Mt,N),N.programs=Se.programs,T.capabilities=mt,T.extensions=Mt,T.properties=w,T.renderLists=nt,T.shadowMap=We,T.state=De,T.info=N}_e(),x!==Zn&&(M=new q0(x,t.width,t.height,r,s));const oe=new Fv(T,$);this.xr=oe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const P=Mt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Mt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ze},this.setPixelRatio=function(P){P!==void 0&&(ze=P,this.setSize(Ee,Ae,!1))},this.getSize=function(P){return P.set(Ee,Ae)},this.setSize=function(P,K,se=!0){if(oe.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=P,Ae=K,t.width=Math.floor(P*ze),t.height=Math.floor(K*ze),se===!0&&(t.style.width=P+"px",t.style.height=K+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(Ee*ze,Ae*ze).floor()},this.setDrawingBufferSize=function(P,K,se){Ee=P,Ae=K,ze=se,t.width=Math.floor(P*se),t.height=Math.floor(K*se),this.setViewport(0,0,P,K)},this.setEffects=function(P){if(x===Zn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let K=0;K<P.length;K++)if(P[K].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(ae)},this.setViewport=function(P,K,se,te){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,K,se,te),De.viewport(k.copy(ae).multiplyScalar(ze).round())},this.getScissor=function(P){return P.copy(me)},this.setScissor=function(P,K,se,te){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,K,se,te),De.scissor(Y.copy(me).multiplyScalar(ze).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(P){De.setScissorTest(Me=P)},this.setOpaqueSort=function(P){pt=P},this.setTransparentSort=function(P){ht=P},this.getClearColor=function(P){return P.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(P=!0,K=!0,se=!0){let te=0;if(P){let ne=!1;if(V!==null){const Le=V.texture.format;ne=g.has(Le)}if(ne){const Le=V.texture.type,Ve=m.has(Le),Fe=$e.getClearColor(),je=$e.getClearAlpha(),Ke=Fe.r,dt=Fe.g,gt=Fe.b;Ve?(y[0]=Ke,y[1]=dt,y[2]=gt,y[3]=je,$.clearBufferuiv($.COLOR,0,y)):(E[0]=Ke,E[1]=dt,E[2]=gt,E[3]=je,$.clearBufferiv($.COLOR,0,E))}else te|=$.COLOR_BUFFER_BIT}K&&(te|=$.DEPTH_BUFFER_BIT),se&&(te|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&$.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Ft,!1),$e.dispose(),nt.dispose(),pe.dispose(),w.dispose(),ue.dispose(),ye.dispose(),Ce.dispose(),Be.dispose(),Se.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",_n),oe.removeEventListener("sessionend",en),tn.stop()};function ke(P){P.preventDefault(),nu("WebGLRenderer: Context Lost."),G=!0}function rt(){nu("WebGLRenderer: Context Restored."),G=!1;const P=N.autoReset,K=We.enabled,se=We.autoUpdate,te=We.needsUpdate,ne=We.type;_e(),N.autoReset=P,We.enabled=K,We.autoUpdate=se,We.needsUpdate=te,We.type=ne}function Ft(P){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function At(P){const K=P.target;K.removeEventListener("dispose",At),Ne(K)}function Ne(P){lt(P),w.remove(P)}function lt(P){const K=w.get(P).programs;K!==void 0&&(K.forEach(function(se){Se.releaseProgram(se)}),P.isShaderMaterial&&Se.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,se,te,ne,Le){K===null&&(K=xt);const Ve=ne.isMesh&&ne.matrixWorld.determinant()<0,Fe=lo(P,K,se,te,ne);De.setMaterial(te,Ve);let je=se.index,Ke=1;if(te.wireframe===!0){if(je=ce.getWireframeAttribute(se),je===void 0)return;Ke=2}const dt=se.drawRange,gt=se.attributes.position;let Qe=dt.start*Ke,Ot=(dt.start+dt.count)*Ke;Le!==null&&(Qe=Math.max(Qe,Le.start*Ke),Ot=Math.min(Ot,(Le.start+Le.count)*Ke)),je!==null?(Qe=Math.max(Qe,0),Ot=Math.min(Ot,je.count)):gt!=null&&(Qe=Math.max(Qe,0),Ot=Math.min(Ot,gt.count));const Zt=Ot-Qe;if(Zt<0||Zt===1/0)return;Ce.setup(ne,te,Fe,se,je);let Bt,Lt=st;if(je!==null&&(Bt=he.get(je),Lt=j,Lt.setIndex(Bt)),ne.isMesh)te.wireframe===!0?(De.setLineWidth(te.wireframeLinewidth*It()),Lt.setMode($.LINES)):Lt.setMode($.TRIANGLES);else if(ne.isLine){let Et=te.linewidth;Et===void 0&&(Et=1),De.setLineWidth(Et*It()),ne.isLineSegments?Lt.setMode($.LINES):ne.isLineLoop?Lt.setMode($.LINE_LOOP):Lt.setMode($.LINE_STRIP)}else ne.isPoints?Lt.setMode($.POINTS):ne.isSprite&&Lt.setMode($.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Xa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Et=ne._multiDrawStarts,Ze=ne._multiDrawCounts,Pn=ne._multiDrawCount,wt=je?he.get(je).bytesPerElement:1,Hn=w.get(te).currentProgram.getUniforms();for(let Jn=0;Jn<Pn;Jn++)Hn.setValue($,"_gl_DrawID",Jn),Lt.render(Et[Jn]/wt,Ze[Jn])}else if(ne.isInstancedMesh)Lt.renderInstances(Qe,Zt,ne.count);else if(se.isInstancedBufferGeometry){const Et=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ze=Math.min(se.instanceCount,Et);Lt.renderInstances(Qe,Zt,Ze)}else Lt.render(Qe,Zt)};function Rt(P,K,se){P.transparent===!0&&P.side===Qt&&P.forceSinglePass===!1?(P.side=In,P.needsUpdate=!0,pi(P,K,se),P.side=or,P.needsUpdate=!0,pi(P,K,se),P.side=Qt):pi(P,K,se)}this.compile=function(P,K,se=null){se===null&&(se=P),C=pe.get(se),C.init(K),D.push(C),se.traverseVisible(function(ne){ne.isLight&&ne.layers.test(K.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),P!==se&&P.traverseVisible(function(ne){ne.isLight&&ne.layers.test(K.layers)&&(C.pushLight(ne),ne.castShadow&&C.pushShadow(ne))}),C.setupLights();const te=new Set;return P.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Le=ne.material;if(Le)if(Array.isArray(Le))for(let Ve=0;Ve<Le.length;Ve++){const Fe=Le[Ve];Rt(Fe,se,ne),te.add(Fe)}else Rt(Le,se,ne),te.add(Le)}),C=D.pop(),te},this.compileAsync=function(P,K,se=null){const te=this.compile(P,K,se);return new Promise(ne=>{function Le(){if(te.forEach(function(Ve){w.get(Ve).currentProgram.isReady()&&te.delete(Ve)}),te.size===0){ne(P);return}setTimeout(Le,10)}Mt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let nn=null;function un(P){nn&&nn(P)}function _n(){tn.stop()}function en(){tn.start()}const tn=new qd;tn.setAnimationLoop(un),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(P){nn=P,oe.setAnimationLoop(P),P===null?tn.stop():tn.start()},oe.addEventListener("sessionstart",_n),oe.addEventListener("sessionend",en),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;const se=oe.enabled===!0&&oe.isPresenting===!0,te=M!==null&&(V===null||se)&&M.begin(T,V);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(K),K=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,K,V),C=pe.get(P,D.length),C.init(K),D.push(C),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Je.setFromProjectionMatrix(Tt,yi,K.reversedDepth),tt=this.localClippingEnabled,He=Te.init(this.clippingPlanes,tt),S=nt.get(P,A.length),S.init(),A.push(S),oe.enabled===!0&&oe.isPresenting===!0){const Ve=T.xr.getDepthSensingMesh();Ve!==null&&Nn(Ve,K,-1/0,T.sortObjects)}Nn(P,K,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(pt,ht),it=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,it&&$e.addToRenderList(S,P),this.info.render.frame++,He===!0&&Te.beginShadows();const ne=C.state.shadowsArray;if(We.render(ne,P,K),He===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(te&&M.hasRenderPass())===!1){const Ve=S.opaque,Fe=S.transmissive;if(C.setupLights(),K.isArrayCamera){const je=K.cameras;if(Fe.length>0)for(let Ke=0,dt=je.length;Ke<dt;Ke++){const gt=je[Ke];Rn(Ve,Fe,P,gt)}it&&$e.render(P);for(let Ke=0,dt=je.length;Ke<dt;Ke++){const gt=je[Ke];Gn(S,P,gt,gt.viewport)}}else Fe.length>0&&Rn(Ve,Fe,P,K),it&&$e.render(P),Gn(S,P,K)}V!==null&&I===0&&(Z.updateMultisampleRenderTarget(V),Z.updateRenderTargetMipmap(V)),te&&M.end(T),P.isScene===!0&&P.onAfterRender(T,P,K),Ce.resetDefaultState(),H=-1,z=null,D.pop(),D.length>0?(C=D[D.length-1],He===!0&&Te.setGlobalState(T.clippingPlanes,C.state.camera)):C=null,A.pop(),A.length>0?S=A[A.length-1]:S=null};function Nn(P,K,se,te){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)C.pushLight(P),P.castShadow&&C.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Je.intersectsSprite(P)){te&&ut.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Tt);const Ve=ye.update(P),Fe=P.material;Fe.visible&&S.push(P,Ve,Fe,se,ut.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Je.intersectsObject(P))){const Ve=ye.update(P),Fe=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ut.copy(P.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ut.copy(Ve.boundingSphere.center)),ut.applyMatrix4(P.matrixWorld).applyMatrix4(Tt)),Array.isArray(Fe)){const je=Ve.groups;for(let Ke=0,dt=je.length;Ke<dt;Ke++){const gt=je[Ke],Qe=Fe[gt.materialIndex];Qe&&Qe.visible&&S.push(P,Ve,Qe,se,ut.z,gt)}}else Fe.visible&&S.push(P,Ve,Fe,se,ut.z,null)}}const Le=P.children;for(let Ve=0,Fe=Le.length;Ve<Fe;Ve++)Nn(Le[Ve],K,se,te)}function Gn(P,K,se,te){const{opaque:ne,transmissive:Le,transparent:Ve}=P;C.setupLightsView(se),He===!0&&Te.setGlobalState(T.clippingPlanes,se),te&&De.viewport(k.copy(te)),ne.length>0&&En(ne,K,se),Le.length>0&&En(Le,K,se),Ve.length>0&&En(Ve,K,se),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Rn(P,K,se,te){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[te.id]===void 0){const Qe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[te.id]=new Ei(1,1,{generateMipmaps:!0,type:Qe?Hi:Zn,minFilter:Sr,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}const Le=C.state.transmissionRenderTarget[te.id],Ve=te.viewport||k;Le.setSize(Ve.z*T.transmissionResolutionScale,Ve.w*T.transmissionResolutionScale);const Fe=T.getRenderTarget(),je=T.getActiveCubeFace(),Ke=T.getActiveMipmapLevel();T.setRenderTarget(Le),T.getClearColor(re),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),it&&$e.render(se);const dt=T.toneMapping;T.toneMapping=bi;const gt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),C.setupLightsView(te),He===!0&&Te.setGlobalState(T.clippingPlanes,te),En(P,se,te),Z.updateMultisampleRenderTarget(Le),Z.updateRenderTargetMipmap(Le),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ot=0,Zt=K.length;Ot<Zt;Ot++){const Bt=K[Ot],{object:Lt,geometry:Et,material:Ze,group:Pn}=Bt;if(Ze.side===Qt&&Lt.layers.test(te.layers)){const wt=Ze.side;Ze.side=In,Ze.needsUpdate=!0,Ci(Lt,se,te,Et,Ze,Pn),Ze.side=wt,Ze.needsUpdate=!0,Qe=!0}}Qe===!0&&(Z.updateMultisampleRenderTarget(Le),Z.updateRenderTargetMipmap(Le))}T.setRenderTarget(Fe,je,Ke),T.setClearColor(re,fe),gt!==void 0&&(te.viewport=gt),T.toneMapping=dt}function En(P,K,se){const te=K.isScene===!0?K.overrideMaterial:null;for(let ne=0,Le=P.length;ne<Le;ne++){const Ve=P[ne],{object:Fe,geometry:je,group:Ke}=Ve;let dt=Ve.material;dt.allowOverride===!0&&te!==null&&(dt=te),Fe.layers.test(se.layers)&&Ci(Fe,K,se,je,dt,Ke)}}function Ci(P,K,se,te,ne,Le){P.onBeforeRender(T,K,se,te,ne,Le),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ne.onBeforeRender(T,K,se,te,P,Le),ne.transparent===!0&&ne.side===Qt&&ne.forceSinglePass===!1?(ne.side=In,ne.needsUpdate=!0,T.renderBufferDirect(se,K,te,ne,P,Le),ne.side=or,ne.needsUpdate=!0,T.renderBufferDirect(se,K,te,ne,P,Le),ne.side=Qt):T.renderBufferDirect(se,K,te,ne,P,Le),P.onAfterRender(T,K,se,te,ne,Le)}function pi(P,K,se){K.isScene!==!0&&(K=xt);const te=w.get(P),ne=C.state.lights,Le=C.state.shadowsArray,Ve=ne.state.version,Fe=Se.getParameters(P,ne.state,Le,K,se),je=Se.getProgramCacheKey(Fe);let Ke=te.programs;te.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?K.environment:null,te.fog=K.fog;const dt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;te.envMap=ue.get(P.envMap||te.environment,dt),te.envMapRotation=te.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",At),Ke=new Map,te.programs=Ke);let gt=Ke.get(je);if(gt!==void 0){if(te.currentProgram===gt&&te.lightsStateVersion===Ve)return Ri(P,Fe),gt}else Fe.uniforms=Se.getUniforms(P),P.onBeforeCompile(Fe,T),gt=Se.acquireProgram(Fe,je),Ke.set(je,gt),te.uniforms=Fe.uniforms;const Qe=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Qe.clippingPlanes=Te.uniform),Ri(P,Fe),te.needsLights=na(P),te.lightsStateVersion=Ve,te.needsLights&&(Qe.ambientLightColor.value=ne.state.ambient,Qe.lightProbe.value=ne.state.probe,Qe.directionalLights.value=ne.state.directional,Qe.directionalLightShadows.value=ne.state.directionalShadow,Qe.spotLights.value=ne.state.spot,Qe.spotLightShadows.value=ne.state.spotShadow,Qe.rectAreaLights.value=ne.state.rectArea,Qe.ltc_1.value=ne.state.rectAreaLTC1,Qe.ltc_2.value=ne.state.rectAreaLTC2,Qe.pointLights.value=ne.state.point,Qe.pointLightShadows.value=ne.state.pointShadow,Qe.hemisphereLights.value=ne.state.hemi,Qe.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ne.state.spotLightMatrix,Qe.spotLightMap.value=ne.state.spotLightMap,Qe.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.currentProgram=gt,te.uniformsList=null,gt}function mi(P){if(P.uniformsList===null){const K=P.currentProgram.getUniforms();P.uniformsList=ka.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function Ri(P,K){const se=w.get(P);se.outputColorSpace=K.outputColorSpace,se.batching=K.batching,se.batchingColor=K.batchingColor,se.instancing=K.instancing,se.instancingColor=K.instancingColor,se.instancingMorph=K.instancingMorph,se.skinning=K.skinning,se.morphTargets=K.morphTargets,se.morphNormals=K.morphNormals,se.morphColors=K.morphColors,se.morphTargetsCount=K.morphTargetsCount,se.numClippingPlanes=K.numClippingPlanes,se.numIntersection=K.numClipIntersection,se.vertexAlphas=K.vertexAlphas,se.vertexTangents=K.vertexTangents,se.toneMapping=K.toneMapping}function lo(P,K,se,te,ne){K.isScene!==!0&&(K=xt),Z.resetTextureUnits();const Le=K.fog,Ve=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?K.environment:null,Fe=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ps,je=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ke=ue.get(te.envMap||Ve,je),dt=te.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,gt=!!se.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Qe=!!se.morphAttributes.position,Ot=!!se.morphAttributes.normal,Zt=!!se.morphAttributes.color;let Bt=bi;te.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Bt=T.toneMapping);const Lt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Et=Lt!==void 0?Lt.length:0,Ze=w.get(te),Pn=C.state.lights;if(He===!0&&(tt===!0||P!==z)){const on=P===z&&te.id===H;Te.setState(te,P,on)}let wt=!1;te.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Pn.state.version||Ze.outputColorSpace!==Fe||ne.isBatchedMesh&&Ze.batching===!1||!ne.isBatchedMesh&&Ze.batching===!0||ne.isBatchedMesh&&Ze.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Ze.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Ze.instancing===!1||!ne.isInstancedMesh&&Ze.instancing===!0||ne.isSkinnedMesh&&Ze.skinning===!1||!ne.isSkinnedMesh&&Ze.skinning===!0||ne.isInstancedMesh&&Ze.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ze.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ze.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ze.instancingMorph===!1&&ne.morphTexture!==null||Ze.envMap!==Ke||te.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Te.numPlanes||Ze.numIntersection!==Te.numIntersection)||Ze.vertexAlphas!==dt||Ze.vertexTangents!==gt||Ze.morphTargets!==Qe||Ze.morphNormals!==Ot||Ze.morphColors!==Zt||Ze.toneMapping!==Bt||Ze.morphTargetsCount!==Et)&&(wt=!0):(wt=!0,Ze.__version=te.version);let Hn=Ze.currentProgram;wt===!0&&(Hn=pi(te,K,ne));let Jn=!1,gi=!1,Xi=!1;const Vt=Hn.getUniforms(),dn=Ze.uniforms;if(De.useProgram(Hn.program)&&(Jn=!0,gi=!0,Xi=!0),te.id!==H&&(H=te.id,gi=!0),Jn||z!==P){De.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Vt.setValue($,"projectionMatrix",P.projectionMatrix),Vt.setValue($,"viewMatrix",P.matrixWorldInverse);const vi=Vt.map.cameraPosition;vi!==void 0&&vi.setValue($,Ye.setFromMatrixPosition(P.matrixWorld)),mt.logarithmicDepthBuffer&&Vt.setValue($,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Vt.setValue($,"isOrthographic",P.isOrthographicCamera===!0),z!==P&&(z=P,gi=!0,Xi=!0)}if(Ze.needsLights&&(Pn.state.directionalShadowMap.length>0&&Vt.setValue($,"directionalShadowMap",Pn.state.directionalShadowMap,Z),Pn.state.spotShadowMap.length>0&&Vt.setValue($,"spotShadowMap",Pn.state.spotShadowMap,Z),Pn.state.pointShadowMap.length>0&&Vt.setValue($,"pointShadowMap",Pn.state.pointShadowMap,Z)),ne.isSkinnedMesh){Vt.setOptional($,ne,"bindMatrix"),Vt.setOptional($,ne,"bindMatrixInverse");const on=ne.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Vt.setValue($,"boneTexture",on.boneTexture,Z))}ne.isBatchedMesh&&(Vt.setOptional($,ne,"batchingTexture"),Vt.setValue($,"batchingTexture",ne._matricesTexture,Z),Vt.setOptional($,ne,"batchingIdTexture"),Vt.setValue($,"batchingIdTexture",ne._indirectTexture,Z),Vt.setOptional($,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Vt.setValue($,"batchingColorTexture",ne._colorsTexture,Z));const _i=se.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&Ie.update(ne,se,Hn),(gi||Ze.receiveShadow!==ne.receiveShadow)&&(Ze.receiveShadow=ne.receiveShadow,Vt.setValue($,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&K.environment!==null&&(dn.envMapIntensity.value=K.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=kv()),gi&&(Vt.setValue($,"toneMappingExposure",T.toneMappingExposure),Ze.needsLights&&Lr(dn,Xi),Le&&te.fog===!0&&we.refreshFogUniforms(dn,Le),we.refreshMaterialUniforms(dn,te,ze,Ae,C.state.transmissionRenderTarget[P.id]),ka.upload($,mi(Ze),dn,Z)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ka.upload($,mi(Ze),dn,Z),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Vt.setValue($,"center",ne.center),Vt.setValue($,"modelViewMatrix",ne.modelViewMatrix),Vt.setValue($,"normalMatrix",ne.normalMatrix),Vt.setValue($,"modelMatrix",ne.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const on=te.uniformsGroups;for(let vi=0,$i=on.length;vi<$i;vi++){const ia=on[vi];Be.update(ia,Hn),Be.bind(ia,Hn)}}return Hn}function Lr(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function na(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(P,K,se){const te=w.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),w.get(P.texture).__webglTexture=K,w.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:se,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,K){const se=w.get(P);se.__webglFramebuffer=K,se.__useDefaultFramebuffer=K===void 0};const Ir=$.createFramebuffer();this.setRenderTarget=function(P,K=0,se=0){V=P,F=K,I=se;let te=null,ne=!1,Le=!1;if(P){const Fe=w.get(P);if(Fe.__useDefaultFramebuffer!==void 0){De.bindFramebuffer($.FRAMEBUFFER,Fe.__webglFramebuffer),k.copy(P.viewport),Y.copy(P.scissor),ie=P.scissorTest,De.viewport(k),De.scissor(Y),De.setScissorTest(ie),H=-1;return}else if(Fe.__webglFramebuffer===void 0)Z.setupRenderTarget(P);else if(Fe.__hasExternalTextures)Z.rebindTextures(P,w.get(P.texture).__webglTexture,w.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const dt=P.depthTexture;if(Fe.__boundDepthTexture!==dt){if(dt!==null&&w.has(dt)&&(P.width!==dt.image.width||P.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(P)}}const je=P.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Le=!0);const Ke=w.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ke[K])?te=Ke[K][se]:te=Ke[K],ne=!0):P.samples>0&&Z.useMultisampledRTT(P)===!1?te=w.get(P).__webglMultisampledFramebuffer:Array.isArray(Ke)?te=Ke[se]:te=Ke,k.copy(P.viewport),Y.copy(P.scissor),ie=P.scissorTest}else k.copy(ae).multiplyScalar(ze).floor(),Y.copy(me).multiplyScalar(ze).floor(),ie=Me;if(se!==0&&(te=Ir),De.bindFramebuffer($.FRAMEBUFFER,te)&&De.drawBuffers(P,te),De.viewport(k),De.scissor(Y),De.setScissorTest(ie),ne){const Fe=w.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+K,Fe.__webglTexture,se)}else if(Le){const Fe=K;for(let je=0;je<P.textures.length;je++){const Ke=w.get(P.textures[je]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+je,Ke.__webglTexture,se,Fe)}}else if(P!==null&&se!==0){const Fe=w.get(P.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Fe.__webglTexture,se)}H=-1},this.readRenderTargetPixels=function(P,K,se,te,ne,Le,Ve,Fe=0){if(!(P&&P.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=w.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je){De.bindFramebuffer($.FRAMEBUFFER,je);try{const Ke=P.textures[Fe],dt=Ke.format,gt=Ke.type;if(P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Fe),!mt.textureFormatReadable(dt)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable(gt)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-te&&se>=0&&se<=P.height-ne&&$.readPixels(K,se,te,ne,Re.convert(dt),Re.convert(gt),Le)}finally{const Ke=V!==null?w.get(V).__webglFramebuffer:null;De.bindFramebuffer($.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,K,se,te,ne,Le,Ve,Fe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=w.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ve!==void 0&&(je=je[Ve]),je)if(K>=0&&K<=P.width-te&&se>=0&&se<=P.height-ne){De.bindFramebuffer($.FRAMEBUFFER,je);const Ke=P.textures[Fe],dt=Ke.format,gt=Ke.type;if(P.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Fe),!mt.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Qe),$.bufferData($.PIXEL_PACK_BUFFER,Le.byteLength,$.STREAM_READ),$.readPixels(K,se,te,ne,Re.convert(dt),Re.convert(gt),0);const Ot=V!==null?w.get(V).__webglFramebuffer:null;De.bindFramebuffer($.FRAMEBUFFER,Ot);const Zt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Bf($,Zt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Qe),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Le),$.deleteBuffer(Qe),$.deleteSync(Zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,K=null,se=0){const te=Math.pow(2,-se),ne=Math.floor(P.image.width*te),Le=Math.floor(P.image.height*te),Ve=K!==null?K.x:0,Fe=K!==null?K.y:0;Z.setTexture2D(P,0),$.copyTexSubImage2D($.TEXTURE_2D,se,0,0,Ve,Fe,ne,Le),De.unbindTexture()};const co=$.createFramebuffer(),uo=$.createFramebuffer();this.copyTextureToTexture=function(P,K,se=null,te=null,ne=0,Le=0){let Ve,Fe,je,Ke,dt,gt,Qe,Ot,Zt;const Bt=P.isCompressedTexture?P.mipmaps[Le]:P.image;if(se!==null)Ve=se.max.x-se.min.x,Fe=se.max.y-se.min.y,je=se.isBox3?se.max.z-se.min.z:1,Ke=se.min.x,dt=se.min.y,gt=se.isBox3?se.min.z:0;else{const dn=Math.pow(2,-ne);Ve=Math.floor(Bt.width*dn),Fe=Math.floor(Bt.height*dn),P.isDataArrayTexture?je=Bt.depth:P.isData3DTexture?je=Math.floor(Bt.depth*dn):je=1,Ke=0,dt=0,gt=0}te!==null?(Qe=te.x,Ot=te.y,Zt=te.z):(Qe=0,Ot=0,Zt=0);const Lt=Re.convert(K.format),Et=Re.convert(K.type);let Ze;K.isData3DTexture?(Z.setTexture3D(K,0),Ze=$.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Z.setTexture2DArray(K,0),Ze=$.TEXTURE_2D_ARRAY):(Z.setTexture2D(K,0),Ze=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,K.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,K.unpackAlignment);const Pn=$.getParameter($.UNPACK_ROW_LENGTH),wt=$.getParameter($.UNPACK_IMAGE_HEIGHT),Hn=$.getParameter($.UNPACK_SKIP_PIXELS),Jn=$.getParameter($.UNPACK_SKIP_ROWS),gi=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Bt.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Bt.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ke),$.pixelStorei($.UNPACK_SKIP_ROWS,dt),$.pixelStorei($.UNPACK_SKIP_IMAGES,gt);const Xi=P.isDataArrayTexture||P.isData3DTexture,Vt=K.isDataArrayTexture||K.isData3DTexture;if(P.isDepthTexture){const dn=w.get(P),_i=w.get(K),on=w.get(dn.__renderTarget),vi=w.get(_i.__renderTarget);De.bindFramebuffer($.READ_FRAMEBUFFER,on.__webglFramebuffer),De.bindFramebuffer($.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let $i=0;$i<je;$i++)Xi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,w.get(P).__webglTexture,ne,gt+$i),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,w.get(K).__webglTexture,Le,Zt+$i)),$.blitFramebuffer(Ke,dt,Ve,Fe,Qe,Ot,Ve,Fe,$.DEPTH_BUFFER_BIT,$.NEAREST);De.bindFramebuffer($.READ_FRAMEBUFFER,null),De.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ne!==0||P.isRenderTargetTexture||w.has(P)){const dn=w.get(P),_i=w.get(K);De.bindFramebuffer($.READ_FRAMEBUFFER,co),De.bindFramebuffer($.DRAW_FRAMEBUFFER,uo);for(let on=0;on<je;on++)Xi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dn.__webglTexture,ne,gt+on):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,dn.__webglTexture,ne),Vt?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,_i.__webglTexture,Le,Zt+on):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,_i.__webglTexture,Le),ne!==0?$.blitFramebuffer(Ke,dt,Ve,Fe,Qe,Ot,Ve,Fe,$.COLOR_BUFFER_BIT,$.NEAREST):Vt?$.copyTexSubImage3D(Ze,Le,Qe,Ot,Zt+on,Ke,dt,Ve,Fe):$.copyTexSubImage2D(Ze,Le,Qe,Ot,Ke,dt,Ve,Fe);De.bindFramebuffer($.READ_FRAMEBUFFER,null),De.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Vt?P.isDataTexture||P.isData3DTexture?$.texSubImage3D(Ze,Le,Qe,Ot,Zt,Ve,Fe,je,Lt,Et,Bt.data):K.isCompressedArrayTexture?$.compressedTexSubImage3D(Ze,Le,Qe,Ot,Zt,Ve,Fe,je,Lt,Bt.data):$.texSubImage3D(Ze,Le,Qe,Ot,Zt,Ve,Fe,je,Lt,Et,Bt):P.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Le,Qe,Ot,Ve,Fe,Lt,Et,Bt.data):P.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Le,Qe,Ot,Bt.width,Bt.height,Lt,Bt.data):$.texSubImage2D($.TEXTURE_2D,Le,Qe,Ot,Ve,Fe,Lt,Et,Bt);$.pixelStorei($.UNPACK_ROW_LENGTH,Pn),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,wt),$.pixelStorei($.UNPACK_SKIP_PIXELS,Hn),$.pixelStorei($.UNPACK_SKIP_ROWS,Jn),$.pixelStorei($.UNPACK_SKIP_IMAGES,gi),Le===0&&K.generateMipmaps&&$.generateMipmap(Ze),De.unbindTexture()},this.initRenderTarget=function(P){w.get(P).__webglFramebuffer===void 0&&Z.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Z.setTextureCube(P,0):P.isData3DTexture?Z.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Z.setTexture2DArray(P,0):Z.setTexture2D(P,0),De.unbindTexture()},this.resetState=function(){F=0,I=0,V=null,De.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}}const rd={type:"change"},Ec={type:"start"},Qd={type:"end"},Pa=new to,sd=new Ni,Vv=Math.cos(70*Er.DEG2RAD),fn=new O,Bn=2*Math.PI,Xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jo=1e-6;class Gv extends $p{constructor(e,t=null){super(e,t),this.state=Xt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:as.ROTATE,MIDDLE:as.DOLLY,RIGHT:as.PAN},this.touches={ONE:ir.ROTATE,TWO:ir.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Ti,this._lastTargetPosition=new O,this._quat=new Ti().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fu,this._sphericalDelta=new Fu,this._scale=1,this._panOffset=new O,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new O,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wv.bind(this),this._onPointerDown=Hv.bind(this),this._onPointerUp=Xv.bind(this),this._onContextMenu=Jv.bind(this),this._onMouseWheel=Yv.bind(this),this._onKeyDown=jv.bind(this),this._onTouchStart=Zv.bind(this),this._onTouchMove=Kv.bind(this),this._onMouseDown=$v.bind(this),this._onMouseMove=qv.bind(this),this._interceptControlDown=Qv.bind(this),this._interceptControlUp=ex.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rd),this.update(),this.state=Xt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;fn.copy(t).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===Xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Bn:n>Math.PI&&(n-=Bn),r<-Math.PI?r+=Bn:r>Math.PI&&(r-=Bn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),t.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const l=fn.length();a=this._clampDistance(l*this._scale);const d=l-a;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),s=!!d}else if(this.object.isOrthographicCamera){const l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object);const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=d!==this.object.zoom;const u=new O(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Pa.origin.copy(this.object.position),Pa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pa.direction))<Vv?this.object.lookAt(this.target):(sd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pa.intersectPlane(sd,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>jo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jo||this._lastTargetPosition.distanceToSquared(this.target)>jo?(this.dispatchEvent(rd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bn/60*this.autoRotateSpeed*e:Bn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){fn.setFromMatrixColumn(t,0),fn.multiplyScalar(-e),this._panOffset.add(fn)}_panUp(e,t){this.screenSpacePanning===!0?fn.setFromMatrixColumn(t,1):(fn.setFromMatrixColumn(t,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(e),this._panOffset.add(fn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;fn.copy(r).sub(this.target);let s=fn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,l=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ct,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Hv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Wv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Xv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qd),this.state=Xt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $v(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case as.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Xt.DOLLY;break;case as.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xt.ROTATE}break;case as.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Xt.PAN}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Ec)}function qv(i){switch(this.state){case Xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Yv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Xt.NONE||(i.preventDefault(),this.dispatchEvent(Ec),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qd))}function jv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Zv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ir.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Xt.TOUCH_ROTATE;break;case ir.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Xt.TOUCH_PAN;break;default:this.state=Xt.NONE}break;case 2:switch(this.touches.TWO){case ir.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Xt.TOUCH_DOLLY_PAN;break;case ir.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Xt.TOUCH_DOLLY_ROTATE;break;default:this.state=Xt.NONE}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(Ec)}function Kv(i){switch(this._trackPointer(i),this.state){case Xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Xt.NONE}}function Jv(i){this.enabled!==!1&&i.preventDefault()}function Qv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ex(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class tx extends Od{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new _s;e.deleteAttribute("uv");const t=new Oi({side:In}),n=new Oi,r=new Gp(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Ht(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Sp(e,n,6),l=new pn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);const d=new Ht(e,jr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const u=new Ht(e,jr(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const h=new Ht(e,jr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const c=new Ht(e,jr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const o=new Ht(e,jr(20));o.position.set(3.235,11.486,-12.541),o.scale.set(2.5,2,.1),this.add(o);const f=new Ht(e,jr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function jr(i){return new Ip({color:0,emissive:16777215,emissiveIntensity:i})}function ro(i){return 11.63+.8128*i}function ea(i){return(i-11.63)/.8128}function nx(i){return Math.PI*i}const ad=["A","A½","B","B½","C","C½","D","D½","E","E½","F","F½","G","G½","H","H½","I","I½","J","J½","K","K½","L","L½","M","M½","N","N½","O","O½","P","P½","Q","Q½","R","R½","S","S½","T","T½","U","U½","V","V½","W","W½","X","X½","Y","Y½","Z","Z½","Z+1","Z+1½","Z+2","Z+2½","Z+3","Z+3½","Z+4","Z+4½","Z+5","Z+5½","Z+6"];function ix(i){const e=Math.PI*i,t=Math.round((e-37.5)/.625);return t<0?"< A":t>=ad.length?"> Z+6":ad[t]}function rx(i){return ix(ro(i))}function Ya(i){const e=Math.round(i*4)/4,t=Math.floor(e),n=e-t;return n===0?`${t}`:n===.25?`${t}¼`:n===.5?`${t}½`:n===.75?`${t}¾`:e.toFixed(2)}const Bs=[{id:"none",name:"No Compensation (Exact)",shortName:"Exact",shrinkagePct:0,densityGcm3:10.36,color:14212320,metalness:.9,roughness:.2,notes:"Exports exact target diameter (use if testing fit or compensating in slicer)."},{id:"silver925",name:"Sterling Silver (925)",shortName:"Silver 925",shrinkagePct:1.8,densityGcm3:10.36,color:15132908,metalness:.95,roughness:.16,notes:"Classic jewelry sand-casting alloy. ~1.5–2.0% solidification shrinkage."},{id:"silver999",name:"Fine Silver (.999)",shortName:"Silver 999",shrinkagePct:1.9,densityGcm3:10.49,color:15922424,metalness:.97,roughness:.13,notes:"Pure silver (99.9% Ag, 10.49 g/cm³). Freezes rapidly at 961.8°C (~1.5–2.0% shrinkage); use good vents & flux. Very soft — easy to size on a mandrel."},{id:"gold14k",name:"14k Yellow Gold",shortName:"14k Gold",shrinkagePct:1.6,densityGcm3:13.07,color:15057260,metalness:.95,roughness:.17,notes:"Flows cleanly in Delft clay. ~1.5–1.8% shrinkage."},{id:"gold18k",name:"18k Yellow Gold",shortName:"18k Gold",shrinkagePct:1.5,densityGcm3:15.58,color:15778896,metalness:.96,roughness:.15,notes:"High density helps fill fine details cleanly."},{id:"bronze",name:"Silicon / Jewelers Bronze",shortName:"Bronze",shrinkagePct:2,densityGcm3:8.8,color:13208146,metalness:.92,roughness:.22,notes:"Great affordable practice alloy with crisp detail in Delft clay."},{id:"brass",name:"Yellow Brass",shortName:"Brass",shrinkagePct:2,densityGcm3:8.5,color:14268508,metalness:.92,roughness:.22,notes:"Affordable warm-gold look; use good ventilation when melting zinc alloys."},{id:"pewter",name:"Pewter (Lead-Free)",shortName:"Pewter",shrinkagePct:.5,densityGcm3:7.28,color:11383996,metalness:.85,roughness:.28,notes:"Low melting point (~230°C) — ideal for first test pours in a new kit."},{id:"aluminum",name:"Aluminum",shortName:"Aluminum",shrinkagePct:1.5,densityGcm3:2.7,color:13686492,metalness:.88,roughness:.24,notes:"Lightweight practice metal; low hydrostatic pressure needs generous sprues."}],sx=Bs.filter(i=>i.id!=="none"),od=[{id:"comfort",name:"Comfort Fit (Court)",description:"Rounded inside & outside — releases effortlessly from casting sand."},{id:"halfround",name:"Half-Round (D-Shape)",description:"Domed outer band with adjustable inner Comfort Fit — classic wedding band."},{id:"flat",name:"Flat / Pipe Cut",description:"Clean architectural flat band with edge bevels & sand draft."},{id:"beveled",name:"Beveled Edge",description:"Flat center ridge with crisp 45° chamfered shoulders."},{id:"knife",name:"Knife Edge",description:"Peaked central ridge — natural draft angle for sand release."},{id:"tapered",name:"Tapered Band",description:"Refined band wider on top that tapers gracefully down to the palm shank."},{id:"cathedral",name:"Cathedral",description:"Graceful rising arch shoulders sweeping up to an elevated top crown."},{id:"signet",name:"Signet Ring",description:"Tapered shank flaring to a flat bezel face — 7 classic & geometric shapes."}],ld=[{id:"oval",name:"Oval",description:"Classic elliptical signet table."},{id:"cushion",name:"Cushion",description:"Softly rounded pillow-square face."},{id:"octagon",name:"Octagon",description:"Crisp 8-sided chamfered geometric table."},{id:"square",name:"Square",description:"Architectural square bezel with eased corners."},{id:"rectangle",name:"Rectangle",description:"Sleek elongated rectangular signet face."},{id:"flattop",name:"Flat Top Plane",description:"Clean edge-to-edge flat plane cut across the top."},{id:"round",name:"Round",description:"Classic circular bezel table."}];function Kn(i,e,t){return Math.max(e,Math.min(t,i))}function ta(i=0){return 1/(1-Kn((Number(i)||0)/100,0,.25))}function cs(i){if(!i)return 0;const e=i.getAttribute("position");if(!e)return 0;const t=i.getIndex(),n=Math.floor(t?t.count/3:e.count/3);let r=0;const s=new O,a=new O,l=new O,d=new O;for(let u=0;u<n;u++){const h=t?t.getX(u*3):u*3,c=t?t.getX(u*3+1):u*3+1,o=t?t.getX(u*3+2):u*3+2;s.fromBufferAttribute(e,h),a.fromBufferAttribute(e,c),l.fromBufferAttribute(e,o),d.crossVectors(a,l),r+=s.dot(d)}return Math.abs(r/6)/1e3}function zn(i,e,t){const n=Kn((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Zo(i,e,t){if(t<=1e-6)return Math.min(i,e);const n=Kn(.5+.5*(e-i)/t,0,1);return e*(1-n)+i*n-t*n*(1-n)}function ax({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:r,comfortFitMm:s=.35,draftAngleDeg:a,halfOnly:l,profileSamples:d}){const u=n/2,h=Math.max(0,(t-.55)*.45),c=Math.tan(a*Math.PI/180),o=Math.min(u*c,h),f=Kn(r,.05,Math.min(u*.48,t*.48)),p=Kn(s,0,Math.min(t*.42,1.15));function x(y){const E=Kn(Math.abs(y),0,1),S=E*u,C=E*o,A=.05*zn(.86,1,E),D=p*Math.pow(E,1.9);let M=e+D+A+C*.48,T=e+t-C;if(i==="comfort"){const G=Math.sqrt(Math.max(0,1-E*E*.94)),F=e+t*.38,I=t*.62;T=F+I*G-C*.45}else if(i==="halfround"){const G=Math.sqrt(Math.max(0,1-E*E*.96));T=e+t*.26+t*.74*G-C*.35}else if(i==="tapered"){const G=Math.sqrt(Math.max(0,1-E*E*.88));T=e+t*.44+t*.56*G-C*.4}else if(i==="beveled"){const G=1-Kn(Math.max(f*1.8,t*.42)/u,.12,.45),F=Math.min(t*.36,(1-G)*u*.9);if(E>G){const I=(E-G)/Math.max(1e-5,1-G);T=e+t-F*I-C*.7}else T=e+t-C*.7}else if(i==="knife"){const F=(Math.sqrt(E*E+.015)-Math.sqrt(.015))/(Math.sqrt(1.015)-Math.sqrt(.015)),I=t*.34,V=t*.66;T=e+I+V*(1-F)-C*.25}else if(i==="cathedral"){const G=Math.sqrt(Math.max(0,1-E*E*.92)),F=1-Math.pow(E,1.45),I=.55*G+.45*F;T=e+t*.32+t*.68*I-C*.35}else{const G=Kn(f/u,.02,.42),F=zn(1-G,1,E),I=f*.65*(1-Math.sqrt(Math.max(0,1-F*F)));T=e+t-I-C}if(T<M+.35){const G=.5*(M+T);M=G-.175,T=G+.175}return{rIn:M,rOut:T,zAbs:S}}const g=[],m=Math.max(8,Math.floor(d/2));if(l){for(let A=0;A<=m;A++){const D=A/m,{rOut:M,zAbs:T}=x(D);g.push([M,T])}const y=x(1),E=4;for(let A=1;A<E;A++){const D=A/E,M=y.rOut*(1-D)+y.rIn*D,T=Math.sin(D*Math.PI)*Math.min(f*.35,.25);g.push([M,u+T])}for(let A=m;A>=0;A--){const D=A/m,{rIn:M,zAbs:T}=x(D);g.push([M,T])}const S=x(0),C=3;for(let A=1;A<C;A++){const D=A/C,M=S.rIn*(1-D)+S.rOut*D;g.push([M,0])}}else{for(let S=-m;S<=m;S++){const C=S/m,{rOut:A,zAbs:D}=x(C);g.push([A,Math.sign(C)*D])}const y=x(1),E=4;for(let S=1;S<E;S++){const C=S/E,A=y.rOut*(1-C)+y.rIn*C,D=Math.sin(C*Math.PI)*Math.min(f*.35,.25);g.push([A,u+D])}for(let S=m;S>=-m;S--){const C=S/m,{rIn:A,zAbs:D}=x(C);g.push([A,Math.sign(C)*D])}for(let S=1;S<E;S++){const C=S/E,A=y.rIn*(1-C)+y.rOut*C,D=Math.sin(C*Math.PI)*Math.min(f*.35,.25);g.push([A,-(u+D)])}}return g}function ox(i,e,t,n){const r=Math.abs(e),s=Math.abs(t);if(i==="round"){const d=Math.max(1e-4,n*.94);return Math.hypot(r/d,s/d)}if(i==="cushion"){const d=Math.max(1e-4,n*.96),u=Math.max(1e-4,n*.94);return Math.pow(Math.pow(r/d,3.6)+Math.pow(s/u,3.6),1/3.6)}if(i==="square"){const d=Math.max(1e-4,n*.94),u=Math.max(1e-4,n*.94);return Math.pow(Math.pow(r/d,10)+Math.pow(s/u,10),.1)}if(i==="rectangle"){const d=Math.max(1e-4,n*1.28),u=Math.max(1e-4,n*.78);return Math.pow(Math.pow(r/d,10)+Math.pow(s/u,10),.1)}if(i==="octagon"){const d=Math.max(1e-4,n*1.02),u=Math.max(1e-4,n*.95),h=r/d,c=s/u,o=(h+c)/Math.SQRT2,f=14;return Math.pow(Math.pow(h,f)+Math.pow(c,f)+Math.pow(o,f),1/f)}const a=Math.max(1e-4,n*1.15),l=Math.max(1e-4,n*.94);return Math.hypot(r/a,s/l)}function lx(i,e){const{profile:t="comfort",innerDiameterMm:n=18.14,bandWidthMm:r=5,wallThicknessMm:s=2.2,edgeRoundingMm:a=.5,comfortFitMm:l=.35,bottomTaperPct:d=0,draftAngleDeg:u=2.5,signetFaceWidthMm:h=12,signetTopThicknessMm:c=4.2,signetShape:o="oval",radialSegments:f=128,profileSamples:p=24}=i,x=n/2,g=t==="signet",m=t==="cathedral",y=t==="tapered",E=g?o==="flattop"?"flat":"comfort":t,S=[],C=g?Math.max(f,192):m?Math.max(f,160):f,A=g?Math.max(p,32):p,D=Kn(d/100,0,.6),M=Math.max(1.8,r*(1-D)),T=Math.max(.8,c-s),G=x+s+T,F=o==="flattop"?Math.min(T*.42+.75,c*.38):Math.min(T*.32+.55,c*.34),I=G-F,V=Math.max(2.2,s*1.15),H=x+s+V-.55;for(let fe=0;fe<C;fe++){const Ee=fe/C*Math.PI*2,Ae=Math.cos(Ee),ze=Math.sin(Ee),pt=.5*(1+ze);let ht=M+(r-M)*Math.pow(pt,1.15),ae=s;if(y)ae=s*(.94+.22*Math.pow(pt,1.4));else if(m){const Je=Math.pow(zn(.32,1,pt),1.85);ae=s+V*Je;const He=zn(.55,1,pt)*.22;ht=Math.max(1.9,ht*(1-He))}else if(g){const He=Math.pow(pt,o==="square"||o==="cushion"||o==="octagon"?1.32:o==="rectangle"||o==="flattop"?1.25:o==="round"?1.75:1.5),tt=Math.pow(pt,1.9),Tt=Math.max(r,h);ht=M+(Tt-M)*He,ae=s+T*tt}const me=ax({profile:E,innerRadius:x,wallThickness:ae,bandWidth:ht,edgeRounding:a,comfortFitMm:l,draftAngleDeg:u,halfOnly:e,profileSamples:A}),Me=[];for(let Je=0;Je<me.length;Je++){let[He,tt]=me[Je],Tt=He*Ae,Ye=He*ze;if(m&&ze>.72){if(He>x+s*.45){const xt=Zo(Ye,H,.35);xt<Ye&&(Ye=Math.max(x*ze+1,xt))}}else if(g&&ze>.12&&He>x+s*.42)if(o==="flattop"){const xt=Kn(a*.55,.12,.48),it=Zo(Ye,I,xt);if(it<Ye){const It=x*ze+.9;Ye=Math.max(It,it)}}else{const xt=Math.max(r*.52,h*.5),it=ox(o,Tt,tt,xt),It=zn(.3,.88,ze),$=o==="octagon"||o==="square"||o==="rectangle",Nt=$?zn(1.16,.92,it):zn(1.18,.78,it);He+=Nt*($?1.45:1.05)*It,Tt=He*Ae,Ye=He*ze;const mt=$?Kn(a*.5,.12,.45):Kn(a*.8,.18,.75),De=Zo(Ye,I,mt);if(De<Ye){const N=x*ze+.9;Ye=Math.max(N,De)}}Me.push([Tt,Ye,tt])}S.push(Me)}const z=S[0].length,k=new Float32Array(C*z*3),Y=[];for(let fe=0;fe<C;fe++)for(let Ee=0;Ee<z;Ee++){const Ae=(fe*z+Ee)*3,ze=S[fe][Ee];k[Ae]=ze[0],k[Ae+1]=ze[1],k[Ae+2]=ze[2]}for(let fe=0;fe<C;fe++){const Ee=(fe+1)%C;for(let Ae=0;Ae<z;Ae++){const ze=(Ae+1)%z,pt=fe*z+Ae,ht=Ee*z+Ae,ae=Ee*z+ze,me=fe*z+ze;Y.push(pt,ht,ae),Y.push(pt,ae,me)}}const ie=new Yt;ie.setAttribute("position",new cn(k,3)),ie.setIndex(Y),ie.computeBoundingBox();const re=ie.boundingBox.min.z;return Math.abs(re)>1e-6&&ie.translate(0,0,-re),ie.computeVertexNormals(),ie}function Zr({baseCenter:i,uAxis:e,dirIn:t,wAxis:n,totalLength:r,evalCrossSection:s,evalTopArch:a=null,halfOnly:l=!1,lengthSteps:d=28,radialSteps:u=36}){const h=[],c=[],o=l?Math.max(16,Math.floor(u/2)):u,f=new O,p=[];for(let y=0;y<=d;y++){const E=y/d,{rx:S,rz:C,uOffset:A=0}=s(E),D=h.length/3;p.push(D);const M=E*E*E,T=E*r,G=l?o+1:o;for(let F=0;F<G;F++){const I=l?F/o*Math.PI:F/o*Math.PI*2,V=A+S*Math.cos(I),H=C*Math.sin(I),z=a?M*a(V):0,k=T+z;f.copy(i).addScaledVector(e,V).addScaledVector(n,H).addScaledVector(t,k),h.push(f.x,f.y,f.z)}}for(let y=0;y<d;y++){const E=p[y],S=p[y+1];if(l){for(let T=0;T<o;T++){const G=E+T,F=S+T,I=S+T+1,V=E+T+1;c.push(G,F,I),c.push(G,I,V)}const C=E,A=E+o,D=S,M=S+o;c.push(C,A,M),c.push(C,M,D)}else for(let C=0;C<o;C++){const A=(C+1)%o,D=E+C,M=S+C,T=S+A,G=E+A;c.push(D,M,T),c.push(D,T,G)}}const x=p[0];if(l)for(let y=1;y<o;y++)c.push(x,x+y,x+y+1);else{const y=s(0),E=h.length/3;f.copy(i).addScaledVector(e,y.uOffset||0),h.push(f.x,f.y,f.z);for(let S=0;S<o;S++){const C=(S+1)%o;c.push(E,x+S,x+C)}}const g=p[d];if(l)for(let y=1;y<o;y++)c.push(g,g+y+1,g+y);else{const y=s(1),E=a?a(y.uOffset||0):0,S=h.length/3;f.copy(i).addScaledVector(e,y.uOffset||0).addScaledVector(t,r+E),h.push(f.x,f.y,f.z);for(let C=0;C<o;C++){const A=(C+1)%o;c.push(S,g+A,g+C)}}const m=new Yt;return m.setAttribute("position",new qt(h,3)),m.setIndex(c),m.computeVertexNormals(),m}function eh({style:i="bell",contactPoint:e,outDir:t,uAxis:n,wAxis:r,sprueDiameterMm:s=2,sprueLengthMm:a=14,embedMm:l=1,ringOuterRadiusMm:d=11.5,maxBandHalfWidthMm:u=4,halfOnly:h=!1}){const c=t.clone().normalize().negate(),o=n.clone().normalize(),f=new O().crossVectors(o,c).normalize();o.crossVectors(c,f).normalize(),f.dot(r)<0&&(o.negate(),f.negate());const p=s*.5,x=a+l,g=e.clone().addScaledVector(c,-a),m=Math.max(6,d),y=A=>{const D=Math.min(Math.abs(A),m*.72);return m-Math.sqrt(Math.max(.01,m*m-D*D))};if(i==="cylinder")return Zr({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:x,evalCrossSection:()=>({rx:p,rz:p,uOffset:0}),evalTopArch:A=>y(A)*.92,halfOnly:h,lengthSteps:12,radialSteps:36});if(i==="cone"){const A=p*1.7,D=p;return Zr({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:x,evalCrossSection:M=>{const T=A*(1-M)+D*M;return{rx:T,rz:T,uOffset:0}},evalTopArch:M=>y(M)*.92,halfOnly:h,lengthSteps:14,radialSteps:36})}if(i==="fan"){const A=p*1.95,D=p*2.35,M=Math.min(p*.62,u*.72);return Zr({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:x,evalCrossSection:T=>{const G=Math.pow(1-zn(0,.36,T),2.1),F=zn(.45,.96,T),I=p+(A-p)*G+(D-p)*F,V=p+(A-p)*G+(M-p)*F;return{rx:I,rz:V,uOffset:0}},evalTopArch:T=>y(T)*.92,halfOnly:h,lengthSteps:28,radialSteps:40})}if(i==="ybranch"){const A=p*2.15,D=.44,M=x*(D+.06),T=Zr({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:M,evalCrossSection:Y=>{const ie=Math.pow(1-zn(0,.72,Y),2.1),re=p*1.05+(A-p*1.05)*ie;return{rx:re,rz:re,uOffset:0}},evalTopArch:null,halfOnly:h,lengthSteps:16,radialSteps:36}),G=g.clone().addScaledVector(c,x*(D-.04)),F=x*(1-D+.04)-l*.15,I=Math.min(m*.56,Math.max(p*2.8,5.5)),V=Math.max(.95,p*.78),H=Math.min(V,u*.88),z=[T];for(const Y of[-1,1]){const ie=Zr({baseCenter:G,uAxis:o,dirIn:c,wAxis:f,totalLength:F,evalCrossSection:re=>{const fe=zn(0,1,re),Ee=zn(.75,1,re)*.25;return{rx:V*(1.05-.1*re+Ee),rz:H*(1-.05*re),uOffset:Y*I*fe}},evalTopArch:re=>y(re),halfOnly:h,lengthSteps:22,radialSteps:28});z.push(ie)}const k=lr(z);return z.forEach(Y=>Y.dispose()),k}const E=p*2.35,S=Math.min(p*2.2,m*.68),C=Math.min(p*1.12,u*.94);return Zr({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:x,evalCrossSection:A=>{const D=Math.pow(1-zn(0,.44,A),2.35),M=zn(.5,.96,A),T=Math.pow(M,1.15),G=p+(E-p)*D+(S-p)*T,F=p+(E-p)*D+(C-p)*T;return{rx:G,rz:F,uOffset:0}},evalTopArch:A=>y(A)*.95,halfOnly:h,lengthSteps:34,radialSteps:44})}function cx(i,e){const{profile:t="comfort",innerDiameterMm:n=18.14,wallThicknessMm:r=2.2,bandWidthMm:s=5.5,bottomTaperPct:a=0,sprueStyle:l="cylinder",sprueDiameterMm:d=2,sprueLengthMm:u=14,patternMode:h="full"}=i;e.computeBoundingBox();const c=h!=="full",o=c?0:.5*(e.boundingBox.min.z+e.boundingBox.max.z),f=t==="tapered"?r*.94:r,p=n/2+f,x=Math.max(1.8,s*(1-Kn(a/100,0,.6)));return eh({style:l,contactPoint:new O(0,-p,o),outDir:new O(0,-1,0),uAxis:new O(1,0,0),wAxis:new O(0,0,1),sprueDiameterMm:d,sprueLengthMm:u,embedMm:Math.min(1.1,f*.56),ringOuterRadiusMm:p,maxBandHalfWidthMm:x*.5,halfOnly:c})}function lr(i){let e=0,t=0;const n=i.map(h=>{var x;const c=h.getAttribute("position"),o=h.getIndex(),f=c.count,p=o?o.count:f;return e+=f,t+=p,{pos:c,idx:o,vCount:f,iCount:p,partRanges:(x=h.userData)==null?void 0:x.partRanges}}),r=new Float32Array(e*3),s=new Uint32Array(t),a=[];let l=0,d=0;for(const h of n){const c=d/3,o=h.iCount/3;if(Array.isArray(h.partRanges)&&h.partRanges.length>0)if(h.partRanges.reduce((p,x)=>p+x.triCount,0)===o)for(const p of h.partRanges)a.push({startTri:c+p.startTri,triCount:p.triCount});else a.push({startTri:c,triCount:o});else a.push({startTri:c,triCount:o});if(r.set(h.pos.array,l*3),h.idx){const f=h.idx.array;for(let p=0;p<f.length;p++)s[d+p]=f[p]+l}else for(let f=0;f<h.vCount;f++)s[d+f]=f+l;l+=h.vCount,d+=h.iCount}const u=new Yt;return u.setAttribute("position",new cn(r,3)),u.setIndex(new cn(s,1)),u.userData.partRanges=a,u.computeVertexNormals(),u}function th(i,e,t,n,r,s,a=32){const l=r+s,d=new vc(t,n,l,a,1,!1),u=e.clone().normalize(),h=new Ti().setFromUnitVectors(new O(0,-1,0),u);d.applyQuaternion(h);const c=i.clone().addScaledVector(u,(r-s)*.5);return d.translate(c.x,c.y,c.z),d}function nh(i,e=1,t={}){const{attachSide:n="-y",sprueStyle:r="cylinder",sprueDiameterMm:s=2,sprueLengthMm:a=14,embedMm:l=1.2,includeVents:d=!1}=t;i.computeBoundingBox();const u=i.boundingBox.clone();u.min.multiplyScalar(e),u.max.multiplyScalar(e);const h=u.getCenter(new O),c=u.getSize(new O),o=Math.max(c.x,c.y,c.z,10),f={"-y":new O(0,-1,0),"+y":new O(0,1,0),"-x":new O(-1,0,0),"+x":new O(1,0,0),"-z":new O(0,0,-1)},p=(f[n]||f["-y"]).clone();let x,g,m,y,E;n==="-y"||n==="+y"?(E=c.y,c.x>=c.z?(x=new O(1,0,0),g=new O(0,0,1),m=c.x,y=c.z):(x=new O(0,0,1),g=new O(1,0,0),m=c.z,y=c.x)):n==="-x"||n==="+x"?(E=c.x,c.y>=c.z?(x=new O(0,1,0),g=new O(0,0,1),m=c.y,y=c.z):(x=new O(0,0,1),g=new O(0,1,0),m=c.z,y=c.y)):(E=c.z,c.x>=c.y?(x=new O(1,0,0),g=new O(0,1,0),m=c.x,y=c.y):(x=new O(0,1,0),g=new O(1,0,0),m=c.y,y=c.x));const S=new hi({side:Qt}),C=new Ht(i,S);C.scale.setScalar(e),C.updateMatrixWorld(!0);const A=new Qs,D=I=>{const V=I.clone().normalize(),H=h.clone().addScaledVector(V,o+10);A.set(H,V.clone().negate());const z=A.intersectObject(C,!1);return z.length>0?z[0].point.clone():new O(h.x+V.x*c.x*.5,h.y+V.y*c.y*.5,h.z+V.z*c.z*.5)},M=[],T=D(p),G=Math.max(7,.5*Math.min(m,E));if(M.push(eh({style:r,contactPoint:T,outDir:p,uAxis:x,wAxis:g,sprueDiameterMm:s,sprueLengthMm:a,embedMm:l,ringOuterRadiusMm:G,maxBandHalfWidthMm:Math.max(1.2,y*.5),halfOnly:!1})),d){const I=p.clone().negate(),V=42*Math.PI/180;for(const H of[-1,1]){const z=I.clone().applyAxisAngle(g,H*V).normalize(),k=D(z);M.push(th(k,z,.65,.9,12,.9,20))}}if(S.dispose(),M.length===1)return M[0];const F=lr(M);return M.forEach(I=>I.dispose()),F}function wc(i="-y"){const e={"-y":new O(0,-1,0),"+y":new O(0,1,0),"-x":new O(-1,0,0),"+x":new O(1,0,0),"-z":new O(0,0,-1)},t=e[i]||e["-y"],n=new O(0,0,-1);return new Ti().setFromUnitVectors(t,n)}function ux(i){const{patternMode:e="full",includeSprue:t=!1,includeVents:n=!1,printOrientation:r="flat",shrinkagePct:s=0}=i,a=ta(s),l=1/(a*a*a),d=a===1?i:{...i,innerDiameterMm:(i.innerDiameterMm??18.14)*a,bandWidthMm:(i.bandWidthMm??5)*a,wallThicknessMm:(i.wallThicknessMm??2.2)*a,comfortFitMm:(i.comfortFitMm??.35)*a,edgeRoundingMm:(i.edgeRoundingMm??.5)*a,signetFaceWidthMm:(i.signetFaceWidthMm??12)*a,signetTopThicknessMm:(i.signetTopThicknessMm??4.2)*a},u=e!=="full",h=lx(d,u),c=[h],o=cs(h);let f=0;if(t){const C=cx(d,h);f+=cs(C),c.push(C)}if(t&&n){h.computeBoundingBox();const C=u?0:.5*(h.boundingBox.min.z+h.boundingBox.max.z),A=new hi({side:Qt}),D=new Ht(h,A);D.updateMatrixWorld(!0);const M=new Qs;for(const T of[52,128]){const G=T*Math.PI/180,F=new O(Math.cos(G),Math.sin(G),0),I=new O(F.x*60,F.y*60,Math.max(.5,C));M.set(I,F.clone().negate());const V=M.intersectObject(D,!1),H=V.length?new O(V[0].point.x,V[0].point.y,u?.65:C):new O(F.x*(d.innerDiameterMm/2+d.wallThicknessMm),F.y*(d.innerDiameterMm/2+d.wallThicknessMm),u?.65:C),z=th(H,F,.65,.9,11,.9,18);f+=cs(z),c.push(z)}A.dispose()}let p=c.length===1?h:lr(c);c.length>1&&c.forEach(C=>C.dispose()),!u&&r==="upright"&&p.rotateX(Math.PI/2),p.computeBoundingBox();const x=.5*(p.boundingBox.min.x+p.boundingBox.max.x),g=.5*(p.boundingBox.min.y+p.boundingBox.max.y),m=p.boundingBox.min.z;p.translate(-x,-g,-m),p.computeBoundingBox();const y=u?2:1,E=o*y*l,S=f*y*l;if(e==="split_pair"){const A=(p.boundingBox.max.x-p.boundingBox.min.x)*.5+3,D=p.clone();D.translate(-A,0,0);const M=p.clone();M.translate(A,0,0);const T=lr([D,M]);return p.dispose(),D.dispose(),M.dispose(),T.userData.pieceVolumeCm3=E,T.userData.sprueVolumeCm3=S,T}return p.userData.pieceVolumeCm3=E,p.userData.sprueVolumeCm3=S,p}function wr(i,e,t){return Math.max(e,Math.min(t,i))}function cd(i,e,t){const n=wr((t-i)/(e-i),0,1);return n*n*(3-2*n)}const ud=[{id:"coin",name:"Coin / Medallion",description:"Classic circular medallion — timeless for sand textures or stamping."},{id:"oval",name:"Oval Medallion",description:"Elegant vertical oval silhouette with smooth uniform draft."},{id:"teardrop",name:"Teardrop / Pear",description:"Organic tapered teardrop with a sand-friendly rounded tip."},{id:"dogtag",name:"Dog Tag / Bar",description:"Clean rounded rectangle / vertical bar pendant."},{id:"shield",name:"Shield / Crest",description:"Bold heraldic crest silhouette — great for statement castings."},{id:"hexagon",name:"Hexagon",description:"6-sided geometric medallion with softened corners."},{id:"octagon",name:"Octagon",description:"8-sided chamfered geometric medallion."},{id:"diamond",name:"Diamond / Kite",description:"Sharp faceted kite/diamond silhouette with eased points."},{id:"heart",name:"Heart",description:"Softly sculpted heart with castable top cleft and full draft."}],dd=[{id:"flat_bevel",name:"Flat-Back Beveled",description:"Flat back on Z = 0, drafted sides & beveled top — 1-sided mold, prints support-free."},{id:"flat_dome",name:"Flat-Back Domed",description:"Flat back on Z = 0 with smooth cabochon dome — releases effortlessly from sand."},{id:"coin_rim",name:"Raised Coin Rim",description:"Flat back with drafted outer border rim and gently recessed center field (0% undercuts)."},{id:"double_sided",name:"Double-Sided Pillow",description:"Symmetrical across mid-plane for 2-part cope & drag molds with full draft both ways."}],hd=[{id:"solid_tab",name:"Solid Tab (Drill Later)",description:"Tapered top bail tab with no fragile sand hole — drill cleanly after casting."},{id:"drilled_tab",name:"Tab w/ Drafted Hole",description:"Integrated bail eyelet with a generous drafted through-hole."},{id:"none",name:"No Bail (Plain)",description:"Clean silhouette — drill into top edge or solder a jump ring after casting."}];function fd(i,e,t=0,n=.04){const r=2*Math.PI/e,s=((i-t)%r+r)%r-r*.5,a=Math.cos(r*.5)/Math.max(.1,Math.cos(s));return 1/Math.pow(Math.pow(1/a,1/(1-n*8))+n*.15,1-n*8)}function dx(i,e,t,n=96){const r=e*.5,s=t*.5,a=[];if(i==="coin"){const l=Math.min(r,s);for(let d=0;d<n;d++){const u=d/n*Math.PI*2;a.push([l*Math.cos(u),l*Math.sin(u)])}return a}if(i==="oval"){for(let l=0;l<n;l++){const d=l/n*Math.PI*2;a.push([r*Math.cos(d),s*Math.sin(d)])}return a}if(i==="dogtag"){const l=Math.min(r,s)*.34,d=Math.max(.5,r-l),u=Math.max(.5,s-l),h=Math.max(6,Math.floor(n/8)),c=Math.max(4,Math.floor(n/8)),o=[{cx:d,cy:u,a0:0,a1:Math.PI*.5},{cx:-d,cy:u,a0:Math.PI*.5,a1:Math.PI},{cx:-d,cy:-u,a0:Math.PI,a1:Math.PI*1.5},{cx:d,cy:-u,a0:Math.PI*1.5,a1:Math.PI*2}];for(let f=0;f<4;f++){const p=o[f],x=o[(f+1)%4];for(let S=0;S<h;S++){const C=p.a0+S/h*(p.a1-p.a0);a.push([p.cx+l*Math.cos(C),p.cy+l*Math.sin(C)])}const g=p.cx+l*Math.cos(p.a1),m=p.cy+l*Math.sin(p.a1),y=x.cx+l*Math.cos(x.a0),E=x.cy+l*Math.sin(x.a0);for(let S=0;S<c;S++){const C=S/c;a.push([g+(y-g)*C,m+(E-m)*C])}}return a}if(i==="teardrop"){for(let d=0;d<n;d++){const u=d/n*Math.PI*2,h=Math.sin(u),c=Math.cos(u),o=.5*(1+h),f=Math.pow(1-.72*Math.pow(o,1.35),.75),p=r*c*(.28+.88*f),x=s*h;a.push([p,x])}let l=0;for(const d of a)l=Math.max(l,Math.abs(d[0]));if(l>1e-4){const d=r/l;for(const u of a)u[0]*=d}return a}if(i==="shield"){for(let d=0;d<n;d++){const u=d/n*Math.PI*2,h=Math.cos(u),c=Math.sin(u);let o,f;if(c>=.42)Math.min(1,Math.abs(h)/Math.max(.01,c*1.12))<.92?(o=r*(h/Math.max(.42,c))*.92,o=wr(o,-r,r),f=s*(.94+.06*Math.cos(o/r*Math.PI*.5))):(o=Math.sign(h)*r,f=s*.94);else{const p=wr((.42-c)/1.42,0,1),x=Math.pow(1-Math.pow(p,1.85),.72);o=Math.sign(h)*r*Math.max(0,x)*Math.min(1,Math.abs(h)*1.35+.15*(1-p)),f=s*(.94-1.94*Math.pow(p,.95))}a.push([o,f])}const l=[];for(let d=0;d<n;d++){const u=a[(d-1+n)%n],h=a[d],c=a[(d+1)%n];l.push([.22*u[0]+.56*h[0]+.22*c[0],.22*u[1]+.56*h[1]+.22*c[1]])}return Is(l,r,s)}if(i==="hexagon"){for(let l=0;l<n;l++){const d=l/n*Math.PI*2,u=fd(d,6,Math.PI/6,.04);a.push([r*u*Math.cos(d),s*u*Math.sin(d)])}return Is(a,r,s)}if(i==="octagon"){for(let l=0;l<n;l++){const d=l/n*Math.PI*2,u=fd(d,8,Math.PI/8,.035);a.push([r*u*Math.cos(d),s*u*Math.sin(d)])}return Is(a,r,s)}if(i==="diamond"){const l=[[0,s],[-r,s*.14],[0,-s],[r,s*.14]],d=Math.max(8,Math.floor(n/4)),u=[];for(let c=0;c<4;c++){const o=l[c],f=l[(c+1)%4];for(let p=0;p<d;p++){const x=p/d;u.push([o[0]+(f[0]-o[0])*x,o[1]+(f[1]-o[1])*x])}}let h=u;for(let c=0;c<3;c++){const o=[],f=h.length;for(let p=0;p<f;p++){const x=h[(p-1+f)%f],g=h[p],m=h[(p+1)%f];o.push([.25*x[0]+.5*g[0]+.25*m[0],.25*x[1]+.5*g[1]+.25*m[1]])}h=o}return Is(h,r,s)}if(i==="heart"){for(let l=0;l<n;l++){const d=(1-l/n)*Math.PI*2,u=16*Math.pow(Math.sin(d),3),h=13*Math.cos(d)-4.6*Math.cos(2*d)-1.6*Math.cos(3*d)-.45*Math.cos(4*d);a.push([u,h])}return Is(a,r,s)}for(let l=0;l<n;l++){const d=l/n*Math.PI*2;a.push([r*Math.cos(d),s*Math.sin(d)])}return a}function Is(i,e,t){let n=1/0,r=-1/0,s=1/0,a=-1/0;for(const f of i)f[0]<n&&(n=f[0]),f[0]>r&&(r=f[0]),f[1]<s&&(s=f[1]),f[1]>a&&(a=f[1]);const l=.5*(n+r),d=.5*(s+a),u=2*e/Math.max(1e-4,r-n),h=2*t/Math.max(1e-4,a-s),c=i.map(([f,p])=>[(f-l)*u,(p-d)*h]);let o=0;for(let f=0;f<c.length;f++){const p=c[f],x=c[(f+1)%c.length];o+=p[0]*x[1]-x[0]*p[1]}return o<0&&c.reverse(),c}function hx(i,e,t,n){const r=i.length,s=e.length,a=[],l=[];for(let o=0;o<s;o++){const{scale:f,z:p}=e[o];for(let x=0;x<r;x++)a.push(i[x][0]*f,i[x][1]*f,p)}for(let o=0;o<s-1;o++){const f=o*r,p=(o+1)*r;for(let x=0;x<r;x++){const g=(x+1)%r,m=f+x,y=f+g,E=p+g,S=p+x;l.push(m,y,E),l.push(m,E,S)}}const d=a.length/3;a.push(0,0,t);for(let o=0;o<r;o++){const f=(o+1)%r;l.push(d,f,o)}const u=a.length/3;a.push(0,0,n);const h=(s-1)*r;for(let o=0;o<r;o++){const f=(o+1)%r;l.push(u,h+o,h+f)}const c=new Yt;return c.setAttribute("position",new qt(a,3)),c.setIndex(l),c.computeVertexNormals(),c}function jl(i){const{shape:e="coin",profile:t="flat_bevel",widthMm:n=22,heightMm:r=28,thicknessMm:s=3.2,edgeBevelMm:a=.65,draftAngleDeg:l=4}=i,d=dx(e,n,r,96),u=.25*(n+r),h=Math.tan(wr(l,1,14)*Math.PI/180),c=wr(a,.12,Math.min(s*.45,u*.35)),o=[];let f=0,p=s;if(t==="flat_dome"){const g=Math.min(.18,s*h/Math.max(2,u));for(let m=0;m<=16;m++){const E=m/16*Math.PI*.5,S=Math.cos(E),C=Math.max(.03,S*(1-g*Math.sin(E)*.45)),A=s*Math.sin(E);m<16&&o.push({scale:C,z:A})}f=0,p=s}else if(t==="double_sided"){const x=s*.5,g=Math.min(.22,x*h/Math.max(2,u)),m=Math.min(.22,c/Math.max(2,u)),y=Math.max(.15,x-c*.7),E=6;for(let S=E;S>=1;S--){const C=S/E,A=cd(.5,1,C),D=1-g*C-m*(1-Math.sqrt(Math.max(0,1-A*A))),M=x-(y*Math.min(1,C*1.25)+(x-y)*A);o.push({scale:Math.max(.15,D),z:Math.max(0,M)})}o.push({scale:1,z:x});for(let S=1;S<=E;S++){const C=S/E,A=cd(.5,1,C),D=1-g*C-m*(1-Math.sqrt(Math.max(0,1-A*A))),M=x+(y*Math.min(1,C*1.25)+(x-y)*A);o.push({scale:Math.max(.15,D),z:Math.min(s,M)})}f=0,p=s}else if(t==="coin_rim"){const x=Math.min(.22,s*h/Math.max(2,u)),g=Math.max(.75,1-x-.04),m=wr(1.8/Math.max(4,u),.1,.22),y=Math.max(.45,g-m),E=Math.min(s*.36,1.15),S=Math.max(1.1,s-E),C=Math.max(.06,E*.75/Math.max(3,u)),A=Math.max(.25,y-C);o.push({scale:1,z:0}),o.push({scale:1-x*.55,z:s*.55}),o.push({scale:1-x*.9,z:s-c*.45}),o.push({scale:g,z:s}),o.push({scale:y,z:s}),o.push({scale:.5*(y+A),z:.5*(s+S)}),o.push({scale:A,z:S}),f=0,p=S}else{const x=Math.max(.3,s-c),g=Math.min(.24,x*h/Math.max(2,u)),m=Math.min(.24,c/Math.max(2,u));o.push({scale:1,z:0}),o.push({scale:1-g*.5,z:x*.5}),o.push({scale:1-g,z:x});const y=5;for(let E=1;E<=y;E++){const C=E/y*Math.PI*.5,A=1-g-m*(1-Math.cos(C)),D=x+c*Math.sin(C);o.push({scale:Math.max(.15,A),z:D})}f=0,p=s}return hx(d,o,f,p)}function fx(i,e){i.computeBoundingBox();const t=i.boundingBox.max.y,n=new hi({side:Qt}),r=new Ht(i,n);r.updateMatrixWorld(!0);const a=new Qs(new O(0,t+10,e),new O(0,-1,0)).intersectObject(r,!1);return n.dispose(),a.length>0?a[0].point.y:t}function px(i,e){const{bailStyle:t="solid_tab",bailHoleDiamMm:n=3.6,bailRotate90:r=!1,thicknessMm:s=3.2,draftAngleDeg:a=4,profile:l="flat_bevel"}=i;if(t==="none")return null;e.computeBoundingBox();const d=e.boundingBox.max.y,u=Math.min(s,Math.max(2,s*.85)),h=l==="double_sided",c=h||r,o=c?.5*(s-u):0,f=s*.5,p=h?s*.5:Math.min(.35,u*.25),x=fx(e,p),g=Math.max(0,d-x),m=H=>(r&&(H.translate(0,0,-f),H.rotateY(Math.PI/2),H.translate(0,0,f),H.computeVertexNormals()),H);if(t==="solid_tab"){const H=Math.max(5.5,n+3.2),z=Math.max(6.2,n+3.8),Y=x-2.2,ie=Math.max(x+z*.72,d+z*.52),re=ie-Y,fe=jl({shape:"oval",profile:c?"double_sided":"flat_bevel",widthMm:H,heightMm:re,thicknessMm:u,edgeBevelMm:Math.min(.45,u*.2),draftAngleDeg:Math.max(3.5,a)});return fe.translate(0,.5*(Y+ie),o),m(fe)}const y=Math.max(1.3,n*.5),E=Math.max(1.6,n*.48),S=y+E,C=Math.tan(wr(Math.max(4,a),2,14)*Math.PI/180),A=48,D=[];if(c){const H=u*.5,z=Math.min(H*C,E*.3),k=Math.min(.35,E*.22);D.push([S-z-k*.5,-H]),D.push([S,0]),D.push([S-z-k*.5,H]),D.push([y+z+k*.4,H]),D.push([y,0]),D.push([y+z+k*.4,-H])}else{const H=Math.min(u*C,E*.34),z=Math.min(.35,E*.22);D.push([S,0]),D.push([S-H,u-z]),D.push([S-H-z*.6,u]),D.push([y+H+z*.5,u]),D.push([y+H,u-z]),D.push([y,0])}const M=D.length,T=new Float32Array(A*M*3),G=[];for(let H=0;H<A;H++){const z=H/A*Math.PI*2,k=Math.cos(z),Y=Math.sin(z);for(let ie=0;ie<M;ie++){const re=(H*M+ie)*3,[fe,Ee]=D[ie];T[re]=fe*k,T[re+1]=fe*Y,T[re+2]=Ee+(c?u*.5:0)}}for(let H=0;H<A;H++){const z=(H+1)%A;for(let k=0;k<M;k++){const Y=(k+1)%M,ie=H*M+k,re=z*M+k,fe=z*M+Y,Ee=H*M+Y;G.push(ie,re,fe),G.push(ie,fe,Ee)}}const F=new Yt;F.setAttribute("position",new cn(T,3)),F.setIndex(G);const I=g>.6?Math.max(x+y+E*.45,d+y*.25):x+y+E*.25;if(F.translate(0,I,o),F.computeVertexNormals(),I-S>x-1){const H=x-2.2,z=I-y-E*.2,k=Math.max(2.5,z-H),Y=Math.max(3.6,E*2.15),ie=jl({shape:"dogtag",profile:c?"double_sided":"flat_bevel",widthMm:Y,heightMm:k,thicknessMm:u,edgeBevelMm:Math.min(.4,u*.18),draftAngleDeg:Math.max(3.5,a)});ie.translate(0,.5*(H+z),o);const re=lr([F,ie]);return F.dispose(),ie.dispose(),m(re)}return m(F)}function mx(i){const{shrinkagePct:e=0,includeSprue:t=!1,includeVents:n=!1,sprueStyle:r="cylinder",sprueDiameterMm:s=2,sprueLengthMm:a=14,printOrientation:l="flat"}=i,d=ta(e),u=1/(d*d*d),h={...i,widthMm:i.widthMm*d,heightMm:i.heightMm*d,thicknessMm:i.thicknessMm*d,edgeBevelMm:(i.edgeBevelMm??.65)*d,bailHoleDiamMm:(i.bailHoleDiamMm??3.6)*d},c=jl(h),o=px(h,c),f=[c];o&&f.push(o);let p=f.length===1?c:lr(f);f.length>1&&f.forEach(S=>S.dispose());const x=cs(p);let g=0;if(t){const S=nh(p,1,{attachSide:"-y",sprueStyle:r,sprueDiameterMm:s,sprueLengthMm:a,embedMm:1.2,includeVents:n});g=cs(S);const C=lr([p,S]);p.dispose(),S.dispose(),p=C}t&&l==="upright"&&p.applyQuaternion(wc("-y")),p.computeBoundingBox();const m=.5*(p.boundingBox.min.x+p.boundingBox.max.x),y=.5*(p.boundingBox.min.y+p.boundingBox.max.y),E=p.boundingBox.min.z;return p.translate(-m,-y,-E),p.computeBoundingBox(),p.computeBoundingSphere(),p.userData.pieceVolumeCm3=x*u,p.userData.sprueVolumeCm3=g*u,p}function ts(i,e,t){return Math.max(e,Math.min(t,i))}function Ko(i,e,t){const n=ts((t-i)/(e-i),0,1);return n*n*(3-2*n)}function pd(i="z"){return i==="y"?{boreName:"y",boreIdx:1,uIdx:0,vIdx:2,boreVec:new O(0,1,0),uVec:new O(1,0,0),vVec:new O(0,0,1)}:i==="x"?{boreName:"x",boreIdx:0,uIdx:1,vIdx:2,boreVec:new O(1,0,0),uVec:new O(0,1,0),vVec:new O(0,0,1)}:{boreName:"z",boreIdx:2,uIdx:0,vIdx:1,boreVec:new O(0,0,1),uVec:new O(1,0,0),vVec:new O(0,1,0)}}function gx(i,e,t,n,r,s){const a=Math.max(1,Math.ceil(Math.hypot(r-t,s-n)*2));for(let l=0;l<=a;l++){const d=l/a,u=Math.round(t+(r-t)*d),h=Math.round(n+(s-n)*d);for(let c=-1;c<=1;c++){const o=h+c;if(!(o<0||o>=e))for(let f=-1;f<=1;f++){const p=u+f;p>=0&&p<e&&(i[o*e+p]=1)}}}}function so(i,e="auto"){i.computeBoundingBox();const t=i.boundingBox,n=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z];let r;e==="x"||e==="y"||e==="z"?r=[e]:r=["x","y","z"].sort((m,y)=>{const E={x:0,y:1,z:2};return n[E[m]]-n[E[y]]});const s=i.getAttribute("position"),a=i.getIndex(),l=Math.floor(a?a.count/3:s.count/3),d=(g,m)=>m===0?s.getX(g):m===1?s.getY(g):s.getZ(g);function u(g){const m=pd(g),y=[t.min.x,t.min.y,t.min.z][m.boreIdx],E=[t.max.x,t.max.y,t.max.z][m.boreIdx],S=[t.min.x,t.min.y,t.min.z][m.uIdx],C=[t.max.x,t.max.y,t.max.z][m.uIdx],A=[t.min.x,t.min.y,t.min.z][m.vIdx],D=[t.max.x,t.max.y,t.max.z][m.vIdx],M=E-y,T=C-S,G=D-A,F=.5*(y+E);if(M<.5||T<5||G<5)return null;const I=96,V=2,H=I-V*2-1,z=Math.max(T,G),k=z/H,Y=S-.5*(z-T)-V*k,ie=A-.5*(z-G)-V*k,re=Ne=>(Ne-Y)/k,fe=Ne=>(Ne-ie)/k,Ee=new Uint8Array(I*I),Ae=[F-M*.12,F-M*.06,F,F+M*.06,F+M*.12],ze=Ae[0],pt=Ae[Ae.length-1],ht=[0,0,0],ae=[0,0,0],me=[0,0,0];for(let Ne=0;Ne<l;Ne++){const lt=a?a.getX(Ne*3):Ne*3,Rt=a?a.getX(Ne*3+1):Ne*3+1,nn=a?a.getX(Ne*3+2):Ne*3+2;me[0]=d(lt,m.boreIdx),me[1]=d(Rt,m.boreIdx),me[2]=d(nn,m.boreIdx);const un=Math.min(me[0],me[1],me[2]),_n=Math.max(me[0],me[1],me[2]);if(!(_n<ze||un>pt)){ht[0]=d(lt,m.uIdx),ht[1]=d(Rt,m.uIdx),ht[2]=d(nn,m.uIdx),ae[0]=d(lt,m.vIdx),ae[1]=d(Rt,m.vIdx),ae[2]=d(nn,m.vIdx);for(const en of Ae){if(un>en||_n<en)continue;const tn=[],Nn=[];for(let Gn=0;Gn<3;Gn++){const Rn=Gn,En=(Gn+1)%3,Ci=me[Rn]-en,pi=me[En]-en;if(Ci<=0&&pi>=0||Ci>=0&&pi<=0){const mi=pi-Ci;if(Math.abs(mi)>1e-8){const Ri=-Ci/mi;Ri>=0&&Ri<=1&&(tn.push(ht[Rn]+(ht[En]-ht[Rn])*Ri),Nn.push(ae[Rn]+(ae[En]-ae[Rn])*Ri))}}}tn.length>=2&&gx(Ee,I,re(tn[0]),fe(Nn[0]),re(tn[1]),fe(Nn[1]))}}}const Me=new Uint8Array(I*I),Je=new Int32Array(I*I);let He=0,tt=0;const Tt=(Ne,lt)=>{const Rt=lt*I+Ne;!Me[Rt]&&!Ee[Rt]&&(Me[Rt]=1,Je[tt++]=Rt)};for(let Ne=0;Ne<I;Ne++)Tt(Ne,0),Tt(Ne,I-1),Tt(0,Ne),Tt(I-1,Ne);for(;He<tt;){const Ne=Je[He++],lt=Ne%I,Rt=(Ne-lt)/I;lt>0&&Tt(lt-1,Rt),lt<I-1&&Tt(lt+1,Rt),Rt>0&&Tt(lt,Rt-1),Rt<I-1&&Tt(lt,Rt+1)}const Ye=new Int32Array(I*I);let ut=[],xt=0;for(let Ne=1;Ne<I-1;Ne++)for(let lt=1;lt<I-1;lt++){const Rt=Ne*I+lt;if(Me[Rt]||Ee[Rt]||Ye[Rt])continue;xt++;const nn=[];let un=0,_n=0;for(Ye[Rt]=xt,Je[_n++]=Rt;un<_n;){const en=Je[un++];nn.push(en);const tn=en%I,Nn=(en-tn)/I;for(const[Gn,Rn]of[[tn-1,Nn],[tn+1,Nn],[tn,Nn-1],[tn,Nn+1]]){if(Gn<=0||Gn>=I-1||Rn<=0||Rn>=I-1)continue;const En=Rn*I+Gn;!Me[En]&&!Ee[En]&&!Ye[En]&&(Ye[En]=xt,Je[_n++]=En)}}nn.length>ut.length&&(ut=nn)}if(ut.length<25)return null;const it=[];for(let Ne=0;Ne<I;Ne++)for(let lt=0;lt<I;lt++)Ee[Ne*I+lt]&&it.push([lt,Ne]);let It=-1,$=0,Nt=0;for(const Ne of ut){const lt=Ne%I,Rt=(Ne-lt)/I;let nn=1/0;for(let un=0;un<it.length;un++){const _n=lt-it[un][0],en=Rt-it[un][1],tn=_n*_n+en*en;tn<nn&&(nn=tn)}nn>It&&(It=nn,$=lt,Nt=Rt)}const Mt=Math.sqrt(It)*k;if(Mt<3.5)return null;let mt=Y+$*k,De=ie+Nt*k;const N=new O,w=[0,0,0];w[m.uIdx]=mt,w[m.vIdx]=De,w[m.boreIdx]=y-5,N.set(w[0],w[1],w[2]);const Z=new hi({side:Qt}),ue=new Ht(i,Z);ue.updateMatrixWorld(!0);const ce=new Qs(N,m.boreVec.clone()).intersectObject(ue,!1);if(Z.dispose(),ce.length>0)return null;const ye=36,Se=new Float64Array(ye).fill(1/0),we=new Float64Array(ye),nt=new Float64Array(ye),pe=Math.max(.4,M*.28);for(let Ne=0;Ne<s.count;Ne++){const lt=d(Ne,m.boreIdx);if(Math.abs(lt-F)>pe)continue;const Rt=d(Ne,m.uIdx),nn=d(Ne,m.vIdx),un=Math.hypot(Rt-mt,nn-De);if(un<Mt*.55||un>Mt*1.45)continue;const _n=Math.atan2(nn-De,Rt-mt),en=Math.floor((_n+Math.PI)/(2*Math.PI)*ye)%ye;un<Se[en]&&(Se[en]=un,we[en]=Rt,nt[en]=nn)}const Te=[];let We=0,$e=0,Ie=0;for(let Ne=0;Ne<ye;Ne++)if(Number.isFinite(Se[Ne])){Te.push(Se[Ne]);const lt=(Ne+ye/2)%ye;Number.isFinite(Se[lt])&&(We+=.5*(we[Ne]+we[lt]),$e+=.5*(nt[Ne]+nt[lt]),Ie++)}Ie>=8&&(mt=We/Ie,De=$e/Ie);const st=[];for(let Ne=0;Ne<ye;Ne++)Number.isFinite(Se[Ne])&&st.push(Math.hypot(we[Ne]-mt,nt[Ne]-De));st.sort((Ne,lt)=>Ne-lt);const j=st.length>=8?st[Math.floor(st.length*.5)]:Mt,Re=ut.length*k*k,Ce=Math.PI*j*j,Be=Math.min(Re,Ce)/Math.max(Re,Ce,1e-4),_e=new O,oe=[0,0,0];oe[m.uIdx]=mt,oe[m.vIdx]=De,oe[m.boreIdx]=F,_e.set(oe[0],oe[1],oe[2]);const ke=j*2,rt=ke>=10&&ke<=28?1.25:.7,Ft=M<=Math.min(T,G)*1.05?1.2:.75,At=Be*rt*Ft*Math.min(1,Te.length/24);return{detected:!0,boreAxis:g,basis:m,center:_e,centerU:mt,centerV:De,midW:F,spanW:M,innerRadiusMm:j,innerDiameterMm:ke,circularity:Be,score:At}}let h=null;for(const g of r){const m=u(g);m&&(!h||m.score>h.score)&&(h=m)}if(h)return h;const c=r[0],o=pd(c),f=t.getCenter(new O),p=n[o.boreIdx],x=Math.max(5,Math.min(n[o.uIdx],n[o.vIdx])*.36);return{detected:!1,boreAxis:c,basis:o,center:f,centerU:[f.x,f.y,f.z][o.uIdx],centerV:[f.x,f.y,f.z][o.vIdx],midW:[f.x,f.y,f.z][o.boreIdx],spanW:p,innerRadiusMm:x,innerDiameterMm:x*2,circularity:0,score:0}}function _x(i,e,t={}){const{targetInnerDiamMm:n=e.innerDiameterMm,widthScalePct:r=100,wallDeltaMm:s=0,bottomTaperPct:a=0,comfortFitMm:l=0,draftDeg:d=0,flipTopBottom:u=!1}=t,h=i.clone(),c=h.getAttribute("position"),{basis:o,centerU:f,centerV:p,midW:x,spanW:g,innerRadiusMm:m}=e,y=Math.max(4,n*.5),E=y-m,S=ts(r/100,.4,2.5),C=ts(a/100,0,.55),A=Math.tan(ts(d,0,12)*Math.PI/180),D=Math.max(.5,g*.5),M=u?-1:1;if(Math.abs(E)<1e-4&&Math.abs(S-1)<1e-4&&Math.abs(s)<1e-4&&C<1e-4&&l<1e-4&&A<1e-5)return h.userData.boreCenter=e.center.clone(),h.userData.boreRadius=e.innerRadiusMm,h;const G=[0,0,0];for(let z=0;z<c.count;z++){G[0]=c.getX(z),G[1]=c.getY(z),G[2]=c.getZ(z);const k=G[o.uIdx]-f,Y=G[o.vIdx]-p,ie=G[o.boreIdx]-x,re=Math.hypot(k,Y),fe=re>1e-6?1/re:0,Ee=k*fe,Ae=Y*fe;let ze=re+E;if(Math.abs(s)>1e-4){const ae=Ko(m+.15,m+1.35,re);ze+=s*ae}let pt=ie*S;if(C>1e-4){const ae=.5*(1+Ae*M),me=1-C+C*Math.pow(ae,1.25);pt*=me}const ht=ts(Math.abs(ie)/D,0,1);if(l>1e-4){const ae=Ko(m+1.15,m+.12,re);ze+=l*Math.pow(ht,2)*ae}if(A>1e-5){const ae=Math.abs(pt),me=Math.min(ae*A,.85),Me=Ko(m+.35,m+1.4,re),Je=1-Me;ze+=me*(.55*Je-.9*Me)}ze=Math.max(.5,ze),G[o.uIdx]=f+ze*Ee,G[o.vIdx]=p+ze*Ae,G[o.boreIdx]=x+pt,c.setXYZ(z,G[0],G[1],G[2])}c.needsUpdate=!0,h.computeBoundingBox();const F=h.boundingBox,I=.5*(F.min.x+F.max.x),V=.5*(F.min.y+F.max.y),H=F.min.z;return h.translate(-I,-V,-H),h.computeBoundingBox(),h.computeBoundingSphere(),h.computeVertexNormals(),h.userData.boreCenter=new O(e.center.x-I,e.center.y-V,e.center.z-H),h.userData.boreRadius=y,h}function ao(i,e){i.computeBoundingBox();const t=i.boundingBox,n=i.getAttribute("position"),r=c=>{const o=Math.abs(c.x),f=Math.abs(c.y),p=Math.abs(c.z);return p>=o&&p>=f?c.z>=0?"+Z":"-Z":f>=o&&f>=p?c.y>=0?"+Y":"-Y":c.x>=0?"+X":"-X"};if(e&&e.detected){const{basis:c,centerU:o,centerV:f}=e,p=36,x=new Float64Array(p).fill(0),g=[0,0,0];for(let S=0;S<n.count;S++){g[0]=n.getX(S),g[1]=n.getY(S),g[2]=n.getZ(S);const C=g[c.uIdx]-o,A=g[c.vIdx]-f,D=Math.hypot(C,A),M=Math.atan2(A,C),T=Math.floor((M+Math.PI)/(2*Math.PI)*p)%p;D>x[T]&&(x[T]=D)}const m=[];let y=0,E=0;for(let S=0;S<p;S++)x[S]>0&&(m.push(x[S]),x[S]>E&&(E=x[S],y=S));if(m.length>=12){m.sort((A,D)=>A-D);const S=m[Math.floor(m.length*.4)],C=E-S;if(C>=6.8){const A=(y+.5)/p*2*Math.PI-Math.PI,D=Math.cos(A),M=Math.sin(A),T=S+Math.max(2,C*.25),G=S+C*.72;let F=1/0,I=-1/0,V=0;for(let z=0;z<n.count;z++){g[0]=n.getX(z),g[1]=n.getY(z),g[2]=n.getZ(z);const k=g[c.uIdx]-o,Y=g[c.vIdx]-f,ie=k*D+Y*M;if(ie>=T&&ie<=G){const re=-k*M+Y*D;re<F&&(F=re),re>I&&(I=re),V++}}const H=V>=6?I-F:1/0;if(V>=6&&H<S*1.55){const z=new O().addScaledVector(c.uVec,D).addScaledVector(c.vVec,M).normalize();return{detected:!0,lengthMm:C,side:r(z),reason:`Stalk extending ~${C.toFixed(1)} mm on ${r(z)}`}}}}return{detected:!1,lengthMm:0,side:null,reason:null}}const s=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z],a=[0,1,2].sort((c,o)=>s[o]-s[c]),l=a[0],d=a[1],u=s[l],h=s[d];if(u>=26&&h>=10){const o=[t.min.x,t.min.y,t.min.z][l],f=new Float64Array(24).fill(1/0),p=new Float64Array(24).fill(-1/0),x=[0,0,0];for(let C=0;C<n.count;C++){x[0]=n.getX(C),x[1]=n.getY(C),x[2]=n.getZ(C);const A=ts(Math.floor((x[l]-o)/u*24),0,23),D=x[d];D<f[A]&&(f[A]=D),D>p[A]&&(p[A]=D)}const g=Array.from({length:24},(C,A)=>Number.isFinite(f[A])?p[A]-f[A]:0),m=u/24,y=C=>{const A=Math.floor(12),D=[];for(let k=0;k<A;k++){const Y=C?k:23-k;D.push(g[Y])}const M=D[0],T=D[1];let G=-1,F=1/0;for(let k=2;k<Math.min(D.length,10);k++){const Y=D[k];Y>.5&&Y<F&&(F=Y,G=k)}let I=0,V=0;for(let k=0;k<D.length;k++){const Y=D[k];if(Y<h*.45&&Y>.5)V++,I=k+1;else if(k<=4&&Y<h*.72)I=k+1;else break}const H=I*m;if(G>=2&&F<h*.44&&M>=T*.92&&M>F*1.18&&H>=8.5&&V>=2||H>=11.5&&V>=5){const k=new O;return k.setComponent(l,C?-1:1),{detected:!0,lengthMm:H,side:r(k),reason:`Stalk extending ~${H.toFixed(1)} mm on ${r(k)}`}}return null},E=y(!0);if(E)return E;const S=y(!1);if(S)return S}return{detected:!1,lengthMm:0,side:null,reason:null}}class vx extends Mc{constructor(e){super(e)}load(e,t,n,r){const s=this,a=new kp(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{t(s.parse(l))}catch(d){r?r(d):console.error(d),s.manager.itemError(e)}},n,r)}parse(e){function t(u){const h=new DataView(u),c=32/8*3+32/8*3*3+16/8,o=h.getUint32(80,!0);if(80+32/8+o*c===h.byteLength)return!0;const p=[115,111,108,105,100];for(let x=0;x<5;x++)if(n(p,h,x))return!1;return!0}function n(u,h,c){for(let o=0,f=u.length;o<f;o++)if(u[o]!==h.getUint8(c+o))return!1;return!0}function r(u){const h=new DataView(u),c=h.getUint32(80,!0);let o,f,p,x=!1,g,m,y,E,S;for(let F=0;F<70;F++)h.getUint32(F,!1)==1129270351&&h.getUint8(F+4)==82&&h.getUint8(F+5)==61&&(x=!0,g=new Float32Array(c*3*3),m=h.getUint8(F+6)/255,y=h.getUint8(F+7)/255,E=h.getUint8(F+8)/255,S=h.getUint8(F+9)/255);const C=84,A=50,D=new Yt,M=new Float32Array(c*3*3),T=new Float32Array(c*3*3),G=new bt;for(let F=0;F<c;F++){const I=C+F*A,V=h.getFloat32(I,!0),H=h.getFloat32(I+4,!0),z=h.getFloat32(I+8,!0);if(x){const k=h.getUint16(I+48,!0);(k&32768)===0?(o=(k&31)/31,f=(k>>5&31)/31,p=(k>>10&31)/31):(o=m,f=y,p=E)}for(let k=1;k<=3;k++){const Y=I+k*12,ie=F*3*3+(k-1)*3;M[ie]=h.getFloat32(Y,!0),M[ie+1]=h.getFloat32(Y+4,!0),M[ie+2]=h.getFloat32(Y+8,!0),T[ie]=V,T[ie+1]=H,T[ie+2]=z,x&&(G.setRGB(o,f,p,Yn),g[ie]=G.r,g[ie+1]=G.g,g[ie+2]=G.b)}}return D.setAttribute("position",new cn(M,3)),D.setAttribute("normal",new cn(T,3)),x&&(D.setAttribute("color",new cn(g,3)),D.hasColors=!0,D.alpha=S),D}function s(u){const h=new Yt,c=/solid([\s\S]*?)endsolid/g,o=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/;let p=0;const x=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+x+x+x,"g"),m=new RegExp("normal"+x+x+x,"g"),y=[],E=[],S=[],C=new O;let A,D=0,M=0,T=0;for(;(A=c.exec(u))!==null;){M=T;const G=A[0],F=(A=f.exec(G))!==null?A[1]:"";for(S.push(F);(A=o.exec(G))!==null;){let H=0,z=0;const k=A[0];for(;(A=m.exec(k))!==null;)C.x=parseFloat(A[1]),C.y=parseFloat(A[2]),C.z=parseFloat(A[3]),z++;for(;(A=g.exec(k))!==null;)y.push(parseFloat(A[1]),parseFloat(A[2]),parseFloat(A[3])),E.push(C.x,C.y,C.z),H++,T++;z!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+p),H!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+p),p++}const I=M,V=T-M;h.userData.groupNames=S,h.addGroup(I,V,D),D++}return h.setAttribute("position",new qt(y,3)),h.setAttribute("normal",new qt(E,3)),h}function a(u){return typeof u!="string"?new TextDecoder().decode(u):u}function l(u){if(typeof u=="string"){const h=new Uint8Array(u.length);for(let c=0;c<u.length;c++)h[c]=u.charCodeAt(c)&255;return h.buffer||h}else return u}const d=l(e);return t(d)?r(d):s(a(e))}}const xx=new vx;function Mx(i){const e=xx.parse(i);e.computeBoundingBox();const t=e.boundingBox,n=.5*(t.min.x+t.max.x),r=.5*(t.min.y+t.max.y),s=t.min.z;return e.translate(-n,-r,-s),e.computeBoundingBox(),e.computeBoundingSphere(),e.getAttribute("normal")||e.computeVertexNormals(),e}function Sx(i,e=1){const t=i.getAttribute("position"),n=i.getIndex(),r=n?n.count/3:t.count/3,s=new O,a=new O,l=new O,d=new O,u=new O;let h=0,c=0;for(let y=0;y<r;y++){const E=n?n.getX(y*3):y*3,S=n?n.getX(y*3+1):y*3+1,C=n?n.getX(y*3+2):y*3+2;s.fromBufferAttribute(t,E).multiplyScalar(e),a.fromBufferAttribute(t,S).multiplyScalar(e),l.fromBufferAttribute(t,C).multiplyScalar(e),d.crossVectors(a,l),h+=s.dot(d)/6,u.subVectors(a,s),d.subVectors(l,s),c+=.5*u.cross(d).length()}i.computeBoundingBox();const o=i.boundingBox,f=(o.max.x-o.min.x)*e,p=(o.max.y-o.min.y)*e,x=(o.max.z-o.min.z)*e,g=Math.abs(h),m=g/1e3;return{triangleCount:Math.round(r),signedVolumeMm3:h,volumeMm3:g,volumeCm3:m,surfaceAreaMm2:c,sizeX:f,sizeY:p,sizeZ:x,invertedNormals:h<0}}function Zl(i,e={}){const{pullAxis:t="z",partingCoord:n=null,singleSided:r=!1,toleranceDeg:s=1.2}=e;i.computeBoundingBox();const a=i.boundingBox,l=t==="x"?0:t==="y"?1:2,d=[a.min.x,a.min.y,a.min.z][l],u=[a.max.x,a.max.y,a.max.z][l],h=n!==null?n:r?d:.5*(d+u),c=i.getAttribute("position"),o=i.getIndex(),f=Math.floor(o?o.count/3:c.count/3),p=new O,x=new O,g=new O,m=new O,y=new O,E=new O,S=-Math.sin(s*Math.PI/180),C=Math.sin(s*Math.PI/180);let A=0,D=0,M=0;for(let T=0;T<f;T++){const G=o?o.getX(T*3):T*3,F=o?o.getX(T*3+1):T*3+1,I=o?o.getX(T*3+2):T*3+2;p.fromBufferAttribute(c,G),x.fromBufferAttribute(c,F),g.fromBufferAttribute(c,I),m.subVectors(x,p),y.subVectors(g,p),E.crossVectors(m,y);const V=.5*E.length();if(V<1e-8)continue;E.normalize();const H=l===0?(p.x+x.x+g.x)/3:l===1?(p.y+x.y+g.y)/3:(p.z+x.z+g.z)/3;if(Math.abs(H-h)<.08)continue;const z=r||H>=h?1:-1,Y=(l===0?E.x:l===1?E.y:E.z)*z;A+=V,Y<S?D+=V:Y<C&&(M+=V)}return{undercutPct:A>0?D/A*100:0,verticalPct:A>0?M/A*100:0,cleanRelease:A>0?D/A<.005:!0}}function yx(i,e={}){const{scale:t=1,headerText:n="Ring Foundry Studio - Sand Casting Pattern (mm)"}=e,r=i.getAttribute("position"),s=i.getIndex(),a=Math.floor(s?s.count/3:r.count/3);i.computeBoundingBox();const l=-i.boundingBox.min.z*t,d=84+a*50,u=new ArrayBuffer(d),h=new DataView(u),o=new TextEncoder().encode(n.slice(0,79));for(let S=0;S<80;S++)h.setUint8(S,S<o.length?o[S]:32);h.setUint32(80,a,!0);const f=new O,p=new O,x=new O,g=new O,m=new O,y=new O;let E=84;for(let S=0;S<a;S++){const C=s?s.getX(S*3):S*3,A=s?s.getX(S*3+1):S*3+1,D=s?s.getX(S*3+2):S*3+2;f.fromBufferAttribute(r,C).multiplyScalar(t),p.fromBufferAttribute(r,A).multiplyScalar(t),x.fromBufferAttribute(r,D).multiplyScalar(t),f.z+=l,p.z+=l,x.z+=l,g.subVectors(p,f),m.subVectors(x,f),y.crossVectors(g,m),y.lengthSq()>1e-18?y.normalize():y.set(0,0,1),h.setFloat32(E,y.x,!0),E+=4,h.setFloat32(E,y.y,!0),E+=4,h.setFloat32(E,y.z,!0),E+=4,h.setFloat32(E,f.x,!0),E+=4,h.setFloat32(E,f.y,!0),E+=4,h.setFloat32(E,f.z,!0),E+=4,h.setFloat32(E,p.x,!0),E+=4,h.setFloat32(E,p.y,!0),E+=4,h.setFloat32(E,p.z,!0),E+=4,h.setFloat32(E,x.x,!0),E+=4,h.setFloat32(E,x.y,!0),E+=4,h.setFloat32(E,x.z,!0),E+=4,h.setUint16(E,0,!0),E+=2}return u}function Da(i,e){const t=new Blob([i],{type:"application/octet-stream"}),n=URL.createObjectURL(t),r=document.createElement("a");r.href=n,r.download=e,document.body.appendChild(r),r.click(),document.body.removeChild(r),setTimeout(()=>URL.revokeObjectURL(n),1500)}function bx({pullAxis:i=new O(0,0,1),partingPlaneCoord:e=0,minDraftDeg:t=1.5,clippingPlanes:n=[]}={}){return new fi({clipping:!0,clippingPlanes:n,side:Qt,uniforms:{uPullAxis:{value:i.clone().normalize()},uPartingCoord:{value:e},uMinSin:{value:Math.sin(t*Math.PI/180)},uLightDir1:{value:new O(.55,.75,.35).normalize()},uLightDir2:{value:new O(-.6,-.3,.7).normalize()}},vertexShader:`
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
    `})}const Ex=""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href,wx="modulepreload",Tx=function(i,e){return new URL(i,e).href},md={},Ax=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let a=function(h){return Promise.all(h.map(c=>Promise.resolve(c).then(o=>({status:"fulfilled",value:o}),o=>({status:"rejected",reason:o}))))};const l=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),u=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));r=a(t.map(h=>{if(h=Tx(h,n),h in md)return;md[h]=!0;const c=h.endsWith(".css"),o=c?'[rel="stylesheet"]':"";if(!!n)for(let x=l.length-1;x>=0;x--){const g=l[x];if(g.href===h&&(!c||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${o}`))return;const p=document.createElement("link");if(p.rel=c?"stylesheet":wx,c||(p.as="script"),p.crossOrigin="",p.href=h,u&&p.setAttribute("nonce",u),document.head.appendChild(p),c)return new Promise((x,g)=>{p.addEventListener("load",x),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return r.then(a=>{for(const l of a||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};async function Cx(i={}){var Xc,$c,qc;var e,t=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=(($c=(Xc=globalThis.process)==null?void 0:Xc.versions)==null?void 0:$c.node)&&((qc=globalThis.process)==null?void 0:qc.type)!="renderer";if(s){const{createRequire:_}=await Ax(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url);var a=_(import.meta.url)}var l=!1;t.setup=function(){if(l)return;l=!0,t.initTBB();function _(B,X,le=(ve=>ve)){if(X)for(let ve of X)B.push_back(le(ve));return B}function v(B=0){return typeof B!="object"&&(B={segments:B}),{...t._DefaultCircularQuality(),...B}}t.segmentsFor=function(B,X){return t._SegmentsFor(v(X),B)},t.forDivisions=function(B,X){return t._ForDivisions(B,X)};function L(B,X=(le=>le)){const le=[],ve=B.size();for(let Pe=0;Pe<ve;Pe++)le.push(X(B.get(Pe)));return le}function U(B,X,le){const ve={failed:!1,failure:void 0},Pe=Gc(B(ve),X);let Xe;try{Xe=le(Pe)}finally{Hc(Pe)}if(ve.failed)throw Xe.delete(),ve.failure;return Xe}function W(B){return B._IsEmpty()?B.status():"NoError"}function J(B){const X=W(B);if(X!=="NoError")throw new t.ManifoldError(X)}function ee(B){for(const X of B){const le=W(X);if(le!=="NoError"){for(const ve of B)ve.delete();throw new t.ManifoldError(le)}}return B}function Q(B){return ee([B])[0]}function de(B){return typeof(B==null?void 0:B[0])=="number"||typeof(B==null?void 0:B.x)=="number"}function ge(B){let X=Array.isArray(B)?B:[...B];if(X.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};de(X[0])&&(X=[X]);const le=X.length;let ve=0,Pe=X!==B;for(let rn=0;rn<le;rn++){let Xn=X[rn];Array.isArray(Xn)||(Pe||(X=X.slice(),Pe=!0),Xn=[...Xn],X[rn]=Xn),ve+=Xn.length}const Xe=new Float64Array(ve*2),Ut=new Uint32Array(le+1);let _t=0,$t=0;for(let rn=0;rn<le;rn++){const Xn=X[rn],Kt=Xn.length;for(let ys=0;ys<Kt;ys++){const bs=Xn[ys];Array.isArray(bs)?(Xe[_t++]=bs[0],Xe[_t++]=bs[1]):(Xe[_t++]=bs.x,Xe[_t++]=bs.y)}$t+=Kt,Ut[rn+1]=$t}return{points:Xe,offsets:Ut}}function xe(B){return B[0]instanceof Array?{x:B[0][0],y:B[0][1]}:typeof B[0]=="number"?{x:B[0],y:B[1]??0}:B[0]}function be(B){return B[0]instanceof Array?{x:B[0][0],y:B[0][1],z:B[0][2]}:typeof B[0]=="number"?{x:B[0],y:B[1]??0,z:B[2]??0}:B[0]}function Oe(B){if(B==="Square")return 0;if(B==="Round")return 1;if(B==="Miter")return 2;if(B==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ge(B,X){if(B.length!==X)throw new TypeError(`Expected matrix with ${X} elements`)}const qe=t.CrossSection;function et(B,X){if(B instanceof qe)return X(B);const le=new t.CrossSection(B);try{return X(le)}finally{le.delete()}}t.CrossSection.prototype.translate=function(...B){return this._Translate(xe(B))},t.CrossSection.prototype.scale=function(B){return typeof B=="number"?this._Scale({x:B,y:B}):this._Scale(xe([B]))},t.CrossSection.prototype.transform=function(B){return Ge(B,9),this._Transform(B)},t.CrossSection.prototype.mirror=function(B){return this._Mirror(xe([B]))},t.CrossSection.prototype.warp=function(B){return U(X=>function(le){if(!X.failed)try{const ve=Ye(le,"double"),Pe=Ye(le+8,"double"),Xe=[ve,Pe];B(Xe),ut(le,Xe[0],"double"),ut(le+8,Xe[1],"double")}catch(ve){X.failed=!0,X.failure=ve}},"vi",X=>this._Warp(X))},t.CrossSection.prototype.warpBatch=function(B){return U(X=>function(le,ve){if(!X.failed)try{const Pe=t.HEAPF64??F;if(!Pe)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Xe=new Float64Array(Pe.buffer,le,ve*2).slice();B(Xe,ve);const Ut=t.HEAPF64??F;new Float64Array(Ut.buffer,le,ve*2).set(Xe)}catch(Pe){X.failed=!0,X.failure=Pe}},"vii",X=>this._WarpBatch(X))},t.CrossSection.prototype.decompose=function(){const B=this._Decompose(),X=L(B);return B.delete(),X},t.CrossSection.prototype.bounds=function(){const B=this._Bounds();return{min:["x","y"].map(X=>B.min[X]),max:["x","y"].map(X=>B.max[X])}},t.CrossSection.prototype.windingNumber=function(B){const X=new t.Vector_vec2;for(const Pe of B)X.push_back(xe([Pe]));const le=this._WindingNumber(X);X.delete();const ve=L(le);return le.delete(),ve},t.CrossSection.prototype.offset=function(B,X="Round",le=2,ve=0){return this._Offset(B,Oe(X),le,v(ve))},t.CrossSection.prototype.simplify=function(B=0){return this._Simplify(B)},t.CrossSection.prototype.extrude=function(B,X=0,le=0,ve=[1,1],Pe=!1){typeof ve=="number"&&(ve=[ve,ve]),ve=xe([ve]);const Xe=this._ToPolygons(),Ut=t._Extrude(Xe,B,X,le,ve);Xe.delete();const _t=Q(Ut);if(!Pe)return _t;const $t=_t._Translate({x:0,y:0,z:-B/2});return _t.delete(),$t},t.CrossSection.prototype.revolve=function(B=0,X=360){const le=this._ToPolygons(),ve=t._Revolve(le,v(B),X);return le.delete(),Q(ve)},t.CrossSection.prototype.add=function(B){return et(B,X=>this._add(X))},t.CrossSection.prototype.subtract=function(B){return et(B,X=>this._subtract(X))},t.CrossSection.prototype.intersect=function(B){return et(B,X=>this._intersect(X))},t.CrossSection.prototype.toPolygons=function(){const{points:B,offsets:X}=this._ToPolygonsPacked(),le=X.length-1,ve=new Array(le);for(let Pe=0;Pe<le;Pe++){const Xe=X[Pe],Ut=X[Pe+1],_t=new Array(Ut-Xe);for(let $t=Xe,rn=0;$t<Ut;$t++,rn++)_t[rn]=[B[$t*2],B[$t*2+1]];ve[Pe]=_t}return ve},t.Manifold.prototype.warp=function(B){const X=U(le=>function(ve){if(!le.failed)try{const Pe=Ye(ve,"double"),Xe=Ye(ve+8,"double"),Ut=Ye(ve+16,"double"),_t=[Pe,Xe,Ut];B(_t),ut(ve,_t[0],"double"),ut(ve+8,_t[1],"double"),ut(ve+16,_t[2],"double")}catch(Pe){le.failed=!0,le.failure=Pe}},"vi",le=>this._Warp(le));return Q(X)},t.Manifold.prototype.warpBatch=function(B){const X=U(le=>function(ve,Pe){if(!le.failed)try{const Xe=t.HEAPF64??F;if(!Xe)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");const Ut=new Float64Array(Xe.buffer,ve,Pe*3).slice();B(Ut,Pe);const _t=t.HEAPF64??F;new Float64Array(_t.buffer,ve,Pe*3).set(Ut)}catch(Xe){le.failed=!0,le.failure=Xe}},"vii",le=>this._WarpBatch(le));return Q(X)};for(const B of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){const X=t.Manifold.prototype["_"+B[0].toUpperCase()+B.slice(1)];t.Manifold.prototype[B]=function(...le){return Q(X.apply(this,le))}}t.Manifold.prototype.asOriginal=function(B=-1){return Q(this._AsOriginal(B))};for(const B of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){const X=t.Manifold.prototype["_"+B[0].toUpperCase()+B.slice(1)];t.Manifold.prototype[B]=function(...le){return J(this),X.apply(this,le)}}t.Manifold.prototype.getPrecision=function(){const B=this._GetPrecision();return J(this),B},t.Manifold.prototype.minGap=function(B,X){return J(this),J(B),this._MinGap(B,X)},t.Manifold.prototype.calculateNormals=function(B=52.5){return Q(this._CalculateNormals(B))},t.Manifold.prototype.smoothByNormals=function(){return Q(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(B,X){const le=this._NumProp(),ve=U(Pe=>function(Xe,Ut,_t){if(!Pe.failed)try{const $t=[];for(let Kt=0;Kt<B;++Kt)$t[Kt]=Ye(Xe+8*Kt,"double");const rn=[];for(let Kt=0;Kt<3;++Kt)rn[Kt]=Ye(Ut+8*Kt,"double");const Xn=[];for(let Kt=0;Kt<le;++Kt)Xn[Kt]=Ye(_t+8*Kt,"double");X($t,rn,Xn);for(let Kt=0;Kt<B;++Kt)ut(Xe+8*Kt,$t[Kt],"double")}catch($t){Pe.failed=!0,Pe.failure=$t}},"viii",Pe=>this._SetProperties(B,Pe));return Q(ve)},t.Manifold.prototype.translate=function(...B){return this._Translate(be(B))},t.Manifold.prototype.rotate=function(B,X,le){return Array.isArray(B)?this._Rotate(...B):this._Rotate(B,X??0,le??0)},t.Manifold.prototype.scale=function(B){return typeof B=="number"?this._Scale({x:B,y:B,z:B}):this._Scale(be([B]))},t.Manifold.prototype.transform=function(B){return Ge(B,16),this._Transform(B)},t.Manifold.prototype.mirror=function(B){return this._Mirror(be([B]))},t.Manifold.prototype.trimByPlane=function(B,X=0){return this._TrimByPlane(be([B]),X)},t.Manifold.prototype.slice=function(B=0){J(this);const X=this._Slice(B),le=new qe(X);return X.delete(),le},t.Manifold.prototype.project=function(){J(this);const B=this._Project(),X=new qe(B);return B.delete(),X},t.Manifold.prototype.windingNumber=function(B){J(this);const X=new t.Vector_vec3;for(const Pe of B)X.push_back(be([Pe]));const le=this._WindingNumber(X);X.delete();const ve=L(le);return le.delete(),ve},t.Manifold.prototype.rayCast=function(B,X){J(this);const le=this._RayCast(be([B]),be([X])),ve=L(le,Pe=>({originalID:Pe.originalID,faceID:Pe.faceID,distance:Pe.distance,position:["x","y","z"].map(Xe=>Pe.position[Xe]),normal:["x","y","z"].map(Xe=>Pe.normal[Xe]),crossing:Pe.crossing}));return le.delete(),ve},t.Manifold.prototype.split=function(B){const X=this._Split(B),le=L(X);return X.delete(),ee(le)},t.Manifold.prototype.splitByPlane=function(B,X=0){const le=this._SplitByPlane(be([B]),X),ve=L(le);return le.delete(),ee(ve)},t.Manifold.prototype.decompose=function(){const B=this._Decompose(),X=L(B);return B.delete(),ee(X)},t.Manifold.prototype.boundingBox=function(){J(this);const B=this._boundingBox();return{min:["x","y","z"].map(X=>B.min[X]),max:["x","y","z"].map(X=>B.max[X])}},t.Manifold.prototype.simplify=function(B=0){return Q(this._Simplify(B))};class at{constructor(X,{numProp:le=3,triVerts:ve=new Uint32Array,vertProperties:Pe=new X,mergeFromVert:Xe=new Uint32Array,mergeToVert:Ut=new Uint32Array,runIndex:_t=new Uint32Array,runOriginalID:$t=new Uint32Array,faceID:rn=new Uint32Array,halfedgeTangent:Xn=new X,runTransform:Kt=new X,runFlags:ys=new Uint8Array}={}){this.numProp=le,this.triVerts=ve,this.vertProperties=Pe,this.mergeFromVert=Xe,this.mergeToVert=Ut,this.runIndex=_t,this.runOriginalID=$t,this.faceID=rn,this.halfedgeTangent=Xn,this.runTransform=Kt,this.runFlags=ys}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(X){return this.triVerts.subarray(3*X,3*(X+1))}position(X){return this.vertProperties.subarray(this.numProp*X,this.numProp*X+3)}extras(X){return this.vertProperties.subarray(this.numProp*X+3,this.numProp*(X+1))}tangent(X){return this.halfedgeTangent.subarray(4*X,4*(X+1))}transform(X){var ve;const le=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(X>=0&&12*(X+1)<=(((ve=this.runTransform)==null?void 0:ve.length)??0)))return le;for(const Pe of[0,1,2,3])for(const Xe of[0,1,2])le[4*Pe+Xe]=this.runTransform[12*X+3*Pe+Xe];return le}backside(X){return this.runFlags!=null&&X<this.runFlags.length&&(this.runFlags[X]&1)!==0}hasNormals(X){return this.runFlags!=null&&X<this.runFlags.length&&(this.runFlags[X]&2)!==0}}class ft extends at{constructor(X){super(Float32Array,X)}merge(X=0){return new ft(t._Merge(this,X))}}class kt extends at{constructor(X){super(Float64Array,X)}merge(X=0){return new kt(t._Merge64(this,X))}}const zt=Symbol.for("manifold-3d.Mesh64");kt.prototype[zt]=!0,t.Mesh=ft,t.Mesh64=kt,t.Manifold.prototype.getMesh=function(){return J(this),new ft(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return J(this),new kt(this._GetMesh64JS())},t.ManifoldError=function(X,...le){var Xe;const ve=t._ErrorMessage(((Xe=t.status[X])==null?void 0:Xe.value)??-1),Pe=Error.apply(this,[ve,...le]);Pe.name=this.name="ManifoldError",this.message=Pe.message,this.stack=Pe.stack,this.code=X},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(B){const{points:X,offsets:le}=ge(B);return t._OfPolygonsPacked(X,le)},t.CrossSection.evenOdd=function(B){const{points:X,offsets:le}=ge(B);return t._EvenOdd(X,le)},t.CrossSection.nonZero=function(B){const{points:X,offsets:le}=ge(B);return t._NonZero(X,le)},t.CrossSection.square=function(...B){let X;B.length==0?X={x:1,y:1}:typeof B[0]=="number"?X={x:B[0],y:B[0]}:X=xe(B);const le=B[1]||!1;return t._Square(X,le)},t.CrossSection.circle=function(B,X=0){return t._Circle(B,v(X))};function vn(B){return function(...X){X.length==1&&(X=X[0]);const le=new t.Vector_crossSection;for(const Pe of X)et(Pe,Xe=>le.push_back(Xe));const ve=t["_crossSection"+B](le);return le.delete(),ve}}t.CrossSection.union=vn("UnionN"),t.CrossSection.difference=vn("DifferenceN"),t.CrossSection.intersection=vn("IntersectionN");function hn(B,X){_(B,X,le=>le instanceof Array?{x:le[0],y:le[1]}:le)}t.CrossSection.hull=function(...B){B.length==1&&(B=B[0]);let X=new t.Vector_vec2;for(const ve of B)if(ve instanceof qe)t._crossSectionCollectVertices(X,ve);else if(de(ve))hn(X,[ve]);else{const Pe=de(ve[0])?[ve]:ve;for(const Xe of Pe)hn(X,Xe)}const le=t._crossSectionHullPoints(X);return X.delete(),le},t.CrossSection.prototype=Object.create(qe.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>B=>B instanceof qe});const Sn=t.Manifold;t.Manifold=function(B){return Q(B!=null&&B[zt]?t._FromMesh64(B):t._FromMesh(B))},t.Manifold.tetrahedron=function(){return Q(t._Tetrahedron())},t.Manifold.cube=function(...B){let X;B.length==0?X={x:1,y:1,z:1}:typeof B[0]=="number"?X={x:B[0],y:B[0],z:B[0]}:X=be(B);const le=B[1]||!1;return Q(t._Cube(X,le))},t.Manifold.cylinder=function(B,X,le=-1,ve=0,Pe=!1){return Q(t._Cylinder(B,X,le,v(ve),Pe))},t.Manifold.sphere=function(B,X=0){return Q(t._Sphere(B,v(X)))},t.Manifold.extrude=function(B,X,le=0,ve=0,Pe=[1,1],Xe=!1){return et(B,Ut=>Ut.extrude(X,le,ve,Pe,Xe))},t.Manifold.revolve=function(B,X=0,le=360){return et(B,ve=>ve.revolve(X,le))},t.Manifold.reserveIDs=function(B){return t._ReserveIDs(B)};function yn(B){return function(...X){X.length==1&&(X=X[0]);const le=new t.Vector_manifold;for(const Pe of X)le.push_back(Pe);const ve=t["_manifold"+B+"N"](le);return le.delete(),ve}}t.Manifold.union=yn("Union"),t.Manifold.difference=yn("Difference"),t.Manifold.intersection=yn("Intersection");function On(B,X,le){return U(ve=>function(Pe){if(ve.failed)return X-1;try{const Xe=Ye(Pe,"double"),Ut=Ye(Pe+8,"double"),_t=Ye(Pe+16,"double");return B([Xe,Ut,_t])}catch(Xe){return ve.failed=!0,ve.failure=Xe,X-1}},"di",le)}t.Manifold.levelSet=function(B,X,le,ve=0,Pe=-1){const Xe={min:{x:X.min[0],y:X.min[1],z:X.min[2]},max:{x:X.max[0],y:X.max[1],z:X.max[2]}};return Q(On(B,ve,Ut=>t._LevelSet(Ut,Xe,le,ve,Pe)))},t.ExecutionContext.prototype.fromMesh=function(B){return Q(B!=null&&B[zt]?this._FromMesh64(B):this._FromMesh(B))},t.ExecutionContext.prototype.levelSet=function(B,X,le,ve=0,Pe=-1){const Xe={min:{x:X.min[0],y:X.min[1],z:X.min[2]},max:{x:X.max[0],y:X.max[1],z:X.max[2]}};return Q(On(B,ve,Ut=>this._LevelSet(Ut,Xe,le,ve,Pe)))};function Wn(B,X){_(B,X,le=>le instanceof Array?{x:le[0],y:le[1],z:le[2]}:le)}t.Manifold.hull=function(...B){B.length==1&&(B=B[0]);const X=[],le=new t.Vector_vec3;for(const _t of B)_t instanceof Sn?X.push(_t):de(_t)?Wn(le,[_t]):Wn(le,_t);if(le.size()==0){const _t=new t.Vector_manifold;_(_t,X),le.delete();const $t=t._manifoldHull(_t);return _t.delete(),Q($t)}let ve=1/0;for(const _t of X){const $t=W(_t);if($t!=="NoError")throw le.delete(),new t.ManifoldError($t);t._manifoldCollectVertices(le,_t),_t._IsEmpty()||(ve=Math.min(ve,_t._GetPrecision()))}const Pe=t._manifoldHullPoints(le);if(le.delete(),!isFinite(ve)||ve==Pe._GetPrecision())return Q(Pe);const Xe=Pe._WithPrecision(ve);Pe.delete();const Ut=Xe._Hull();return Xe.delete(),Q(Ut)},t.Manifold.prototype=Object.create(Sn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>B=>B instanceof Sn}),t.triangulate=function(B,X=-1,le=!0){const{points:ve,offsets:Pe}=ge(B),Xe=t._Triangulate(ve,Pe,X,le),Ut=Xe.length/3,_t=new Array(Ut);for(let $t=0,rn=0;$t<Ut;$t++,rn+=3)_t[$t]=[Xe[rn],Xe[rn+1],Xe[rn+2]];return _t},t.version=function(){const B=t._Version();return[B[0],B[1],B[2]]}};var d=import.meta.url,u="";function h(_){return t.locateFile?t.locateFile(_,u):u+_}var c,o;if(s){var f=a("node:fs");d.startsWith("file:")&&(u=a("node:path").dirname(a("node:url").fileURLToPath(d))+"/"),o=_=>{_=m(_)?new URL(_):_;var v=f.readFileSync(_);return v},c=async(_,v=!0)=>{_=m(_)?new URL(_):_;var L=f.readFileSync(_,v?void 0:"utf8");return L},process.argv.length>1&&process.argv[1].replace(/\\/g,"/"),process.argv.slice(2)}else if(n||r){try{u=new URL(".",d).href}catch{}r&&(o=_=>{var v=new XMLHttpRequest;return v.open("GET",_,!1),v.responseType="arraybuffer",v.send(null),new Uint8Array(v.response)}),c=async _=>{if(m(_))return new Promise((L,U)=>{var W=new XMLHttpRequest;W.open("GET",_,!0),W.responseType="arraybuffer",W.onload=()=>{if(W.status==200||W.status==0&&W.response){L(W.response);return}U(W.status)},W.onerror=U,W.send(null)});var v=await fetch(_,{credentials:"same-origin"});if(v.ok)return v.arrayBuffer();throw new Error(v.status+" : "+v.url)}}console.log.bind(console);var p=console.error.bind(console),x,g=!1,m=_=>_.startsWith("file://"),y,E,S,C,A,D,M,T,G,F,I,V,H=!1;function z(){var _=ra.buffer;S=new Int8Array(_),A=new Int16Array(_),C=new Uint8Array(_),D=new Uint16Array(_),M=new Int32Array(_),T=new Uint32Array(_),G=new Float32Array(_),F=new Float64Array(_),I=new BigInt64Array(_),V=new BigUint64Array(_)}function k(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Tt(t.preRun.shift());Me(tt)}function Y(){H=!0,ur.K()}function ie(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)He(t.postRun.shift());Me(Je)}function re(_){var L;(L=t.onAbort)==null||L.call(t,_),_="Aborted("+_+")",p(_),g=!0,_+=". Build with -sASSERTIONS for more info.";var v=new WebAssembly.RuntimeError(_);throw E==null||E(v),v}var fe;function Ee(){return t.locateFile?h("manifold.wasm"):new URL(""+new URL("manifold-BjgfFrW-.wasm",import.meta.url).href,import.meta.url).href}function Ae(_){if(_==fe&&x)return new Uint8Array(x);if(o)return o(_);throw"both async and sync fetching of the wasm failed"}async function ze(_){if(!x)try{var v=await c(_);return new Uint8Array(v)}catch{}return Ae(_)}async function pt(_,v){try{var L=await ze(_),U=await WebAssembly.instantiate(L,v);return U}catch(W){p(`failed to asynchronously prepare wasm: ${W}`),re(W)}}async function ht(_,v,L){if(!_&&!m(v)&&!s)try{var U=fetch(v,{credentials:"same-origin"}),W=await WebAssembly.instantiateStreaming(U,L);return W}catch(J){p(`wasm streaming compile failed: ${J}`),p("falling back to ArrayBuffer instantiation")}return pt(v,L)}function ae(){var _={a:ef};return _}async function me(){function _(J,ee){return ur=J.exports,ur=tf(ur),Qh(ur),z(),ur}function v(J){return _(J.instance)}var L=ae();if(t.instantiateWasm)return new Promise((J,ee)=>{t.instantiateWasm(L,(Q,de)=>{J(_(Q))})});fe??(fe=Ee());var U=await ht(x,fe,L),W=v(U);return W}var Me=_=>{for(;_.length>0;)_.shift()(t)},Je=[],He=_=>Je.push(_),tt=[],Tt=_=>tt.push(_);function Ye(_,v="i8"){switch(v.endsWith("*")&&(v="*"),v){case"i1":return S[_>>>0];case"i8":return S[_>>>0];case"i16":return A[_>>>1>>>0];case"i32":return M[_>>>2>>>0];case"i64":return I[_>>>3>>>0];case"float":return G[_>>>2>>>0];case"double":return F[_>>>3>>>0];case"*":return T[_>>>2>>>0];default:re(`invalid type for getValue: ${v}`)}}function ut(_,v,L="i8"){switch(L.endsWith("*")&&(L="*"),L){case"i1":S[_>>>0]=v;break;case"i8":S[_>>>0]=v;break;case"i16":A[_>>>1>>>0]=v;break;case"i32":M[_>>>2>>>0]=v;break;case"i64":I[_>>>3>>>0]=BigInt(v);break;case"float":G[_>>>2>>>0]=v;break;case"double":F[_>>>3>>>0]=v;break;case"*":T[_>>>2>>>0]=v;break;default:re(`invalid type for setValue: ${L}`)}}class xt{constructor(v){this.excPtr=v,this.ptr=v-24}set_type(v){T[this.ptr+4>>>2>>>0]=v}get_type(){return T[this.ptr+4>>>2>>>0]}set_destructor(v){T[this.ptr+8>>>2>>>0]=v}get_destructor(){return T[this.ptr+8>>>2>>>0]}set_caught(v){v=v?1:0,S[this.ptr+12>>>0]=v}get_caught(){return S[this.ptr+12>>>0]!=0}set_rethrown(v){v=v?1:0,S[this.ptr+13>>>0]=v}get_rethrown(){return S[this.ptr+13>>>0]!=0}init(v,L){this.set_adjusted_ptr(0),this.set_type(v),this.set_destructor(L)}set_adjusted_ptr(v){T[this.ptr+16>>>2>>>0]=v}get_adjusted_ptr(){return T[this.ptr+16>>>2>>>0]}}var it=0;function It(_,v,L){_>>>=0,v>>>=0,L>>>=0;var U=new xt(_);throw U.init(v,L),it=_,it}var $=()=>re(""),Nt={},Mt=_=>{for(;_.length;){var v=_.pop(),L=_.pop();L(v)}};function mt(_){return this.fromWireType(T[_>>>2>>>0])}var De={},N={},w={},Z=class extends Error{constructor(v){super(v),this.name="InternalError"}},ue=_=>{throw new Z(_)},he=(_,v,L)=>{_.forEach(Q=>w[Q]=v);function U(Q){var de=L(Q);de.length!==_.length&&ue("Mismatched type converter count");for(var ge=0;ge<_.length;++ge)pe(_[ge],de[ge])}var W=new Array(v.length),J=[],ee=0;for(let[Q,de]of v.entries())N.hasOwnProperty(de)?W[Q]=N[de]:(J.push(de),De.hasOwnProperty(de)||(De[de]=[]),De[de].push(()=>{W[Q]=N[de],++ee,ee===J.length&&U(W)}));J.length===0&&U(W)},ce=function(_){_>>>=0;var v=Nt[_];delete Nt[_];var L=v.rawConstructor,U=v.rawDestructor,W=v.fields,J=W.map(ee=>ee.getterReturnType).concat(W.map(ee=>ee.setterArgumentType));he([_],J,ee=>{var Q={};for(var[de,ge]of W.entries()){const xe=ee[de],be=ge.getter,Oe=ge.getterContext,Ge=ee[de+W.length],qe=ge.setter,et=ge.setterContext;Q[ge.fieldName]={read:at=>xe.fromWireType(be(Oe,at)),write:(at,ft)=>{var kt=[];qe(et,at,Ge.toWireType(kt,ft)),Mt(kt)},optional:xe.optional}}return[{name:v.name,fromWireType:xe=>{var be={};for(var Oe in Q)be[Oe]=Q[Oe].read(xe);return U(xe),be},toWireType:(xe,be)=>{for(var Oe in Q)if(!(Oe in be)&&!Q[Oe].optional)throw new TypeError(`Missing field: "${Oe}"`);var Ge=L();for(Oe in Q)Q[Oe].write(Ge,be[Oe]);return xe!==null&&xe.push(U,Ge),Ge},readValueFromPointer:mt,destructorFunction:U}]})},ye=_=>{_>>>=0;for(var v="";;){var L=C[_++>>>0];if(!L)return v;v+=String.fromCharCode(L)}},Se=class extends Error{constructor(v){super(v),this.name="BindingError"}},we=_=>{throw new Se(_)};function nt(_,v,L={}){var U=v.name;if(_||we(`type "${U}" must have a positive integer typeid pointer`),N.hasOwnProperty(_)){if(L.ignoreDuplicateRegistrations)return;we(`Cannot register type '${U}' twice`)}if(N[_]=v,delete w[_],De.hasOwnProperty(_)){var W=De[_];delete De[_],W.forEach(J=>J())}}function pe(_,v,L={}){return nt(_,v,L)}var Te=(_,v,L)=>{switch(v){case 1:return L?U=>S[U>>>0]:U=>C[U>>>0];case 2:return L?U=>A[U>>>1>>>0]:U=>D[U>>>1>>>0];case 4:return L?U=>M[U>>>2>>>0]:U=>T[U>>>2>>>0];case 8:return L?U=>I[U>>>3>>>0]:U=>V[U>>>3>>>0];default:throw new TypeError(`invalid integer width (${v}): ${_}`)}},We=function(_,v,L,U,W){_>>>=0,v>>>=0,L>>>=0,v=ye(v);const J=U===0n;let ee=Q=>Q;if(J){const Q=L*8;ee=de=>BigInt.asUintN(Q,de),W=ee(W)}pe(_,{name:v,fromWireType:ee,toWireType:(Q,de)=>(typeof de=="number"&&(de=BigInt(de)),de),readValueFromPointer:Te(v,L,!J),destructorFunction:null})};function $e(_,v,L,U){_>>>=0,v>>>=0,v=ye(v),pe(_,{name:v,fromWireType:function(W){return!!W},toWireType:function(W,J){return J?L:U},readValueFromPointer:function(W){return this.fromWireType(C[W>>>0])},destructorFunction:null})}var Ie=_=>({count:_.count,deleteScheduled:_.deleteScheduled,preservePointerOnDelete:_.preservePointerOnDelete,ptr:_.ptr,ptrType:_.ptrType,smartPtr:_.smartPtr,smartPtrType:_.smartPtrType}),st=_=>{function v(L){return L.$$.ptrType.registeredClass.name}we(v(_)+" instance already deleted")},j=!1,Re=_=>{},Ce=_=>{_.smartPtr?_.smartPtrType.rawDestructor(_.smartPtr):_.ptrType.registeredClass.rawDestructor(_.ptr)},Be=_=>{_.count.value-=1;var v=_.count.value===0;v&&Ce(_)},_e=_=>globalThis.FinalizationRegistry?(j=new FinalizationRegistry(v=>{Be(v.$$)}),_e=v=>{var L=v.$$,U=!!L.smartPtr;if(U){var W={$$:L};j.register(v,W,v)}return v},Re=v=>j.unregister(v),_e(_)):(_e=v=>v,_),oe=()=>{let _=ke.prototype;Object.assign(_,{isAliasOf(L){if(!(this instanceof ke)||!(L instanceof ke))return!1;var U=this.$$.ptrType.registeredClass,W=this.$$.ptr;L.$$=L.$$;for(var J=L.$$.ptrType.registeredClass,ee=L.$$.ptr;U.baseClass;)W=U.upcast(W),U=U.baseClass;for(;J.baseClass;)ee=J.upcast(ee),J=J.baseClass;return U===J&&W===ee},clone(){if(this.$$.ptr||st(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var L=_e(Object.create(Object.getPrototypeOf(this),{$$:{value:Ie(this.$$)}}));return L.$$.count.value+=1,L.$$.deleteScheduled=!1,L},delete(){this.$$.ptr||st(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&we("Object already scheduled for deletion"),Re(this),Be(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||st(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&we("Object already scheduled for deletion"),this.$$.deleteScheduled=!0,this}});const v=Symbol.dispose;v&&(_[v]=_.delete)};function ke(){}var rt=(_,v)=>Object.defineProperty(v,"name",{value:_}),Ft={},At=(_,v,L)=>{if(_[v].overloadTable===void 0){var U=_[v];_[v]=function(...W){return _[v].overloadTable.hasOwnProperty(W.length)||we(`Function '${L}' called with an invalid number of arguments (${W.length}) - expects one of (${_[v].overloadTable})!`),_[v].overloadTable[W.length].apply(this,W)},_[v].overloadTable=[],_[v].overloadTable[U.argCount]=U}},Ne=(_,v,L)=>{t.hasOwnProperty(_)?((L===void 0||t[_].overloadTable!==void 0&&t[_].overloadTable[L]!==void 0)&&we(`Cannot register public name '${_}' twice`),At(t,_,_),t[_].overloadTable.hasOwnProperty(L)&&we(`Cannot register multiple overloads of a function with the same number of arguments (${L})!`),t[_].overloadTable[L]=v):(t[_]=v,t[_].argCount=L)},lt=48,Rt=57,nn=_=>{_=_.replace(/[^a-zA-Z0-9_]/g,"$");var v=_.charCodeAt(0);return v>=lt&&v<=Rt?`_${_}`:_};function un(_,v,L,U,W,J,ee,Q){this.name=_,this.constructor=v,this.instancePrototype=L,this.rawDestructor=U,this.baseClass=W,this.getActualType=J,this.upcast=ee,this.downcast=Q,this.pureVirtualFunctions=[]}var _n=(_,v,L)=>{for(;v!==L;)v.upcast||we(`Expected null or instance of ${L.name}, got an instance of ${v.name}`),_=v.upcast(_),v=v.baseClass;return _},en=_=>{if(_===null)return"null";var v=typeof _;return v==="object"||v==="array"||v==="function"?_.toString():""+_};function tn(_,v){if(v===null)return this.isReference&&we(`null is not a valid ${this.name}`),0;v.$$||we(`Cannot pass "${en(v)}" as a ${this.name}`),v.$$.ptr||we(`Cannot pass deleted object as a pointer of type ${this.name}`);var L=v.$$.ptrType.registeredClass,U=_n(v.$$.ptr,L,this.registeredClass);return U}function Nn(_,v){var L;if(v===null)return this.isReference&&we(`null is not a valid ${this.name}`),this.isSmartPointer?(L=this.rawConstructor(),_!==null&&_.push(this.rawDestructor,L),L):0;(!v||!v.$$)&&we(`Cannot pass "${en(v)}" as a ${this.name}`),v.$$.ptr||we(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&v.$$.ptrType.isConst&&we(`Cannot convert argument of type ${v.$$.smartPtrType?v.$$.smartPtrType.name:v.$$.ptrType.name} to parameter type ${this.name}`);var U=v.$$.ptrType.registeredClass;if(L=_n(v.$$.ptr,U,this.registeredClass),this.isSmartPointer)switch(v.$$.smartPtr===void 0&&we("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:v.$$.smartPtrType===this?L=v.$$.smartPtr:we(`Cannot convert argument of type ${v.$$.smartPtrType?v.$$.smartPtrType.name:v.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:L=v.$$.smartPtr;break;case 2:if(v.$$.smartPtrType===this)L=v.$$.smartPtr;else{var W=v.clone();L=this.rawShare(L,Et.toHandle(()=>W.delete())),_!==null&&_.push(this.rawDestructor,L)}break;default:we("Unsupported sharing policy")}return L}function Gn(_,v){if(v===null)return this.isReference&&we(`null is not a valid ${this.name}`),0;v.$$||we(`Cannot pass "${en(v)}" as a ${this.name}`),v.$$.ptr||we(`Cannot pass deleted object as a pointer of type ${this.name}`),v.$$.ptrType.isConst&&we(`Cannot convert argument of type ${v.$$.ptrType.name} to parameter type ${this.name}`);var L=v.$$.ptrType.registeredClass,U=_n(v.$$.ptr,L,this.registeredClass);return U}var Rn=(_,v,L)=>{if(v===L)return _;if(L.baseClass===void 0)return null;var U=Rn(_,v,L.baseClass);return U===null?null:L.downcast(U)},En={},Ci=(_,v)=>{for(v===void 0&&we("ptr should not be undefined");_.baseClass;)v=_.upcast(v),_=_.baseClass;return v},pi=(_,v)=>(v=Ci(_,v),En[v]),mi=(_,v)=>{(!v.ptrType||!v.ptr)&&ue("makeClassHandle requires ptr and ptrType");var L=!!v.smartPtrType,U=!!v.smartPtr;return L!==U&&ue("Both smartPtrType and smartPtr must be specified"),v.count={value:1},_e(Object.create(_,{$$:{value:v,writable:!0}}))};function Ri(_){var v=this.getPointee(_);if(!v)return this.destructor(_),null;var L=pi(this.registeredClass,v);if(L!==void 0){if(L.$$.count.value===0)return L.$$.ptr=v,L.$$.smartPtr=_,L.clone();var U=L.clone();return this.destructor(_),U}function W(){return this.isSmartPointer?mi(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:v,smartPtrType:this,smartPtr:_}):mi(this.registeredClass.instancePrototype,{ptrType:this,ptr:_})}var J=this.registeredClass.getActualType(v),ee=Ft[J];if(!ee)return W.call(this);var Q;this.isConst?Q=ee.constPointerType:Q=ee.pointerType;var de=Rn(v,this.registeredClass,Q.registeredClass);return de===null?W.call(this):this.isSmartPointer?mi(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:de,smartPtrType:this,smartPtr:_}):mi(Q.registeredClass.instancePrototype,{ptrType:Q,ptr:de})}var lo=()=>{Object.assign(Lr.prototype,{getPointee(_){return this.rawGetPointee&&(_=this.rawGetPointee(_)),_},destructor(_){var v;(v=this.rawDestructor)==null||v.call(this,_)},readValueFromPointer:mt,fromWireType:Ri})};function Lr(_,v,L,U,W,J,ee,Q,de,ge,xe){this.name=_,this.registeredClass=v,this.isReference=L,this.isConst=U,this.isSmartPointer=W,this.pointeeType=J,this.sharingPolicy=ee,this.rawGetPointee=Q,this.rawConstructor=de,this.rawShare=ge,this.rawDestructor=xe,!W&&v.baseClass===void 0?U?(this.toWireType=tn,this.destructorFunction=null):(this.toWireType=Gn,this.destructorFunction=null):this.toWireType=Nn}var na=(_,v,L)=>{t.hasOwnProperty(_)||ue("Replacing nonexistent public symbol"),t[_].overloadTable!==void 0&&L!==void 0?t[_].overloadTable[L]=v:(t[_]=v,t[_].argCount=L)},Ir=_=>Ss.get(_),co=(_,v,L=[],U=!1)=>{var W=Ir(v),J=W(...L);function ee(Q){return _[0]=="p"?Q>>>0:Q}return ee(J)},uo=(_,v,L=!1)=>(...U)=>co(_,v,U,L),P=(_,v,L=!1)=>{_=ye(_);function U(){if(_.includes("p"))return uo(_,v,L);var J=Ir(v);return J}var W=U();return typeof W!="function"&&we(`unknown function pointer with signature ${_}: ${v}`),W};class K extends Error{}var se=_=>{var v=Wc(_),L=ye(v);return qi(v),L},te=(_,v)=>{var L=[],U={};function W(J){if(!U[J]&&!N[J]){if(w[J]){w[J].forEach(W);return}L.push(J),U[J]=!0}}throw v.forEach(W),new K(`${_}: `+L.map(se).join([", "]))};function ne(_,v,L,U,W,J,ee,Q,de,ge,xe,be,Oe){_>>>=0,v>>>=0,L>>>=0,U>>>=0,W>>>=0,J>>>=0,ee>>>=0,Q>>>=0,de>>>=0,ge>>>=0,xe>>>=0,be>>>=0,Oe>>>=0,xe=ye(xe),J=P(W,J),Q&&(Q=P(ee,Q)),ge&&(ge=P(de,ge)),Oe=P(be,Oe);var Ge=nn(xe);Ne(Ge,function(){te(`Cannot construct ${xe} due to unbound types`,[U])}),he([_,v,L],U?[U]:[],qe=>{var yn;qe=qe[0];var et,at;U?(et=qe.registeredClass,at=et.instancePrototype):at=ke.prototype;var ft=rt(xe,function(...On){if(Object.getPrototypeOf(this)!==kt)throw new Se(`Use 'new' to construct ${xe}`);if(zt.constructor_body===void 0)throw new Se(`${xe} has no accessible constructor`);var Wn=zt.constructor_body[On.length];if(Wn===void 0)throw new Se(`Tried to invoke ctor of ${xe} with invalid number of parameters (${On.length}) - expected (${Object.keys(zt.constructor_body).toString()}) parameters instead!`);return Wn.apply(this,On)}),kt=Object.create(at,{constructor:{value:ft}});ft.prototype=kt;var zt=new un(xe,ft,kt,Oe,et,J,Q,ge);zt.baseClass&&((yn=zt.baseClass).__derivedClasses??(yn.__derivedClasses=[]),zt.baseClass.__derivedClasses.push(zt));var vn=new Lr(xe,zt,!0,!1,!1),hn=new Lr(xe+"*",zt,!1,!1,!1),Sn=new Lr(xe+" const*",zt,!1,!0,!1);return Ft[_]={pointerType:hn,constPointerType:Sn},na(Ge,ft),[vn,hn,Sn]})}var Le=(_,v)=>{for(var L=[],U=0;U<_;U++)L.push(T[v+U*4>>>2>>>0]);return L};function Ve(_){for(var v=1;v<_.length;++v)if(_[v]!==null&&_[v].destructorFunction===void 0)return!0;return!1}var Fe={ftfn:function(v,L,U,W,J,ee,Q,de){return function(ge){var xe=de(null,ge),be=U(W,xe),Oe=ee(be);return Oe}},ftf:function(v,L,U,W,J,ee,Q){return function(){var de=U(W),ge=ee(de);return ge}},tffn:function(v,L,U,W,J,ee,Q){return function(){var de=Q(null,this);U(W,de)}},ttfn:function(v,L,U,W,J,ee,Q){return function(){var de=Q(null,this),ge=U(W,de),xe=ee(ge);return xe}},ttfnn:function(v,L,U,W,J,ee,Q,de){return function(ge){var xe=Q(null,this),be=de(null,ge),Oe=U(W,xe,be),Ge=ee(Oe);return Ge}},ttfnntnnn:function(v,L,U,W,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=Q(null,this),vn=de(null,qe),hn=ge(null,et),Sn=xe(null,at),yn=be(null,ft),On=Oe(null,kt),Wn=U(W,zt,vn,hn,Sn,yn,On);Ge(hn);var B=ee(Wn);return B}},tffnt:function(v,L,U,W,J,ee,Q,de,ge){return function(xe){var be=Q(null,this),Oe=de(null,xe);U(W,be,Oe),ge(Oe)}},tffnnt:function(v,L,U,W,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=Q(null,this),qe=de(null,be),et=ge(null,Oe);U(W,Ge,qe,et),xe(et)}},ttfnnt:function(v,L,U,W,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=Q(null,this),qe=de(null,be),et=ge(null,Oe),at=U(W,Ge,qe,et);xe(et);var ft=ee(at);return ft}},tffnn:function(v,L,U,W,J,ee,Q,de){return function(ge){var xe=Q(null,this),be=de(null,ge);U(W,xe,be)}},tffnnn:function(v,L,U,W,J,ee,Q,de,ge){return function(xe,be){var Oe=Q(null,this),Ge=de(null,xe),qe=ge(null,be);U(W,Oe,Ge,qe)}},ttfnnn:function(v,L,U,W,J,ee,Q,de,ge){return function(xe,be){var Oe=Q(null,this),Ge=de(null,xe),qe=ge(null,be),et=U(W,Oe,Ge,qe),at=ee(et);return at}},ttfnt:function(v,L,U,W,J,ee,Q,de,ge){return function(xe){var be=Q(null,this),Oe=de(null,xe),Ge=U(W,be,Oe);ge(Oe);var qe=ee(Ge);return qe}},ttfnnnnt:function(v,L,U,W,J,ee,Q,de,ge,xe,be,Oe){return function(Ge,qe,et,at){var ft=Q(null,this),kt=de(null,Ge),zt=ge(null,qe),vn=xe(null,et),hn=be(null,at),Sn=U(W,ft,kt,zt,vn,hn);Oe(hn);var yn=ee(Sn);return yn}},ftfnn:function(v,L,U,W,J,ee,Q,de,ge){return function(xe,be){var Oe=de(null,xe),Ge=ge(null,be),qe=U(W,Oe,Ge),et=ee(qe);return et}},ftftn:function(v,L,U,W,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=de(null,be),qe=ge(null,Oe),et=U(W,Ge,qe);xe(Ge);var at=ee(et);return at}},ftfnt:function(v,L,U,W,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=de(null,be),qe=ge(null,Oe),et=U(W,Ge,qe);xe(qe);var at=ee(et);return at}},fffnn:function(v,L,U,W,J,ee,Q,de,ge){return function(xe,be){var Oe=de(null,xe),Ge=ge(null,be);U(W,Oe,Ge)}},ttfntn:function(v,L,U,W,J,ee,Q,de,ge,xe){return function(be,Oe){var Ge=Q(null,this),qe=de(null,be),et=ge(null,Oe),at=U(W,Ge,qe,et);xe(qe);var ft=ee(at);return ft}},ttfnnnn:function(v,L,U,W,J,ee,Q,de,ge,xe){return function(be,Oe,Ge){var qe=Q(null,this),et=de(null,be),at=ge(null,Oe),ft=xe(null,Ge),kt=U(W,qe,et,at,ft),zt=ee(kt);return zt}},ttfntt:function(v,L,U,W,J,ee,Q,de,ge,xe,be){return function(Oe,Ge){var qe=Q(null,this),et=de(null,Oe),at=ge(null,Ge),ft=U(W,qe,et,at);xe(et),be(at);var kt=ee(ft);return kt}},ftfnnntn:function(v,L,U,W,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=de(null,qe),vn=ge(null,et),hn=xe(null,at),Sn=be(null,ft),yn=Oe(null,kt),On=U(W,zt,vn,hn,Sn,yn);Ge(Sn);var Wn=ee(On);return Wn}},ftfnnnnt:function(v,L,U,W,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=de(null,qe),vn=ge(null,et),hn=xe(null,at),Sn=be(null,ft),yn=Oe(null,kt),On=U(W,zt,vn,hn,Sn,yn);Ge(yn);var Wn=ee(On);return Wn}},ftfnnnn:function(v,L,U,W,J,ee,Q,de,ge,xe,be){return function(Oe,Ge,qe,et){var at=de(null,Oe),ft=ge(null,Ge),kt=xe(null,qe),zt=be(null,et),vn=U(W,at,ft,kt,zt),hn=ee(vn);return hn}},ftfntn:function(v,L,U,W,J,ee,Q,de,ge,xe,be){return function(Oe,Ge,qe){var et=de(null,Oe),at=ge(null,Ge),ft=xe(null,qe),kt=U(W,et,at,ft);be(at);var zt=ee(kt);return zt}},ftfntnnn:function(v,L,U,W,J,ee,Q,de,ge,xe,be,Oe,Ge){return function(qe,et,at,ft,kt){var zt=de(null,qe),vn=ge(null,et),hn=xe(null,at),Sn=be(null,ft),yn=Oe(null,kt),On=U(W,zt,vn,hn,Sn,yn);Ge(vn);var Wn=ee(On);return Wn}},fff:function(v,L,U,W,J,ee,Q){return function(){U(W)}}};function je(_,v,L,U){const W=[v?"t":"f",L?"t":"f",U?"t":"f"];for(let J=v?1:2;J<_.length;++J){const ee=_[J];let Q="";ee.destructorFunction===void 0?Q="u":ee.destructorFunction===null?Q="n":Q="t",W.push(Q)}return W.join("")}function Ke(_,v,L,U,W,J){var ee=v.length;ee<2&&we("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var Q=v[1]!==null&&L!==null,de=Ve(v),ge=!v[0].isVoid,xe=v[0],be=v[1],Oe=[_,we,U,W,Mt,xe.fromWireType.bind(xe),be==null?void 0:be.toWireType.bind(be)],Ge=2;Ge<ee;++Ge){var qe=v[Ge];Oe.push(qe.toWireType.bind(qe))}if(!de)for(var Ge=Q?1:2;Ge<v.length;++Ge)v[Ge].destructorFunction!==null&&Oe.push(v[Ge].destructorFunction);var et=je(v,Q,ge,J),at=Fe[et](...Oe);return rt(_,at)}var dt=function(_,v,L,U,W,J){_>>>=0,L>>>=0,U>>>=0,W>>>=0,J>>>=0;var ee=Le(v,L);W=P(U,W),he([],[_],Q=>{Q=Q[0];var de=`constructor ${Q.name}`;if(Q.registeredClass.constructor_body===void 0&&(Q.registeredClass.constructor_body=[]),Q.registeredClass.constructor_body[v-1]!==void 0)throw new Se(`Cannot register multiple constructors with identical number of parameters (${v-1}) for class '${Q.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return Q.registeredClass.constructor_body[v-1]=()=>{te(`Cannot construct ${Q.name} due to unbound types`,ee)},he([],ee,ge=>(ge.splice(1,0,null),Q.registeredClass.constructor_body[v-1]=Ke(de,ge,null,W,J),[])),[]})},gt=_=>{_=_.trim();const v=_.indexOf("(");return v===-1?_:_.slice(0,v)},Qe=function(_,v,L,U,W,J,ee,Q,de,ge){_>>>=0,v>>>=0,U>>>=0,W>>>=0,J>>>=0,ee>>>=0;var xe=Le(L,U);v=ye(v),v=gt(v),J=P(W,J,de),he([],[_],be=>{be=be[0];var Oe=`${be.name}.${v}`;v.startsWith("@@")&&(v=Symbol[v.substring(2)]),Q&&be.registeredClass.pureVirtualFunctions.push(v);function Ge(){te(`Cannot call ${Oe} due to unbound types`,xe)}var qe=be.registeredClass.instancePrototype,et=qe[v];return et===void 0||et.overloadTable===void 0&&et.className!==be.name&&et.argCount===L-2?(Ge.argCount=L-2,Ge.className=be.name,qe[v]=Ge):(At(qe,v,Oe),qe[v].overloadTable[L-2]=Ge),he([],xe,at=>{var ft=Ke(Oe,at,be,J,ee,de);return qe[v].overloadTable===void 0?(ft.argCount=L-2,qe[v]=ft):qe[v].overloadTable[L-2]=ft,[]}),[]})},Ot=function(_,v,L){_>>>=0,v>>>=0,_=ye(_),he([],[v],U=>(U=U[0],t[_]=U.fromWireType(L),[]))},Zt=[],Bt=[0,1,,1,null,1,!0,1,!1,1];function Lt(_){_>>>=0,_>9&&--Bt[_+1]===0&&(Bt[_]=void 0,Zt.push(_))}var Et={toValue:_=>(_||we(`Cannot use deleted val. handle = ${_}`),Bt[_]),toHandle:_=>{switch(_){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{const v=Zt.pop()||Bt.length;return Bt[v]=_,Bt[v+1]=1,v}}}},Ze={name:"emscripten::val",fromWireType:_=>{var v=Et.toValue(_);return Lt(_),v},toWireType:(_,v)=>Et.toHandle(v),readValueFromPointer:mt,destructorFunction:null};function Pn(_){return _>>>=0,pe(_,Ze)}var wt=(_,v,L)=>{switch(v){case 1:return L?function(U){return this.fromWireType(S[U>>>0])}:function(U){return this.fromWireType(C[U>>>0])};case 2:return L?function(U){return this.fromWireType(A[U>>>1>>>0])}:function(U){return this.fromWireType(D[U>>>1>>>0])};case 4:return L?function(U){return this.fromWireType(M[U>>>2>>>0])}:function(U){return this.fromWireType(T[U>>>2>>>0])};default:throw new TypeError(`invalid integer width (${v}): ${_}`)}};function Hn(_){return _===0?"object":_===1?"number":"string"}function Jn(_,v,L,U,W){_>>>=0,v>>>=0,L>>>=0,v=ye(v);const J=Hn(W);switch(J){case"object":{let ge=function(){};ge.values={},pe(_,{name:v,constructor:ge,valueType:J,fromWireType:function(xe){return this.constructor.values[xe]},toWireType:(xe,be)=>be.value,readValueFromPointer:wt(v,L,U),destructorFunction:null}),Ne(v,ge);break}case"number":{var ee={};pe(_,{name:v,keysMap:ee,valueType:J,fromWireType:ge=>ge,toWireType:(ge,xe)=>xe,readValueFromPointer:wt(v,L,U),destructorFunction:null}),Ne(v,ee),delete t[v].argCount;break}case"string":{var Q={},de={},ee={};pe(_,{name:v,valuesMap:Q,reverseMap:de,keysMap:ee,valueType:J,fromWireType:function(xe){return this.reverseMap[xe]},toWireType:function(xe,be){return this.valuesMap[be]},readValueFromPointer:wt(v,L,U),destructorFunction:null}),Ne(v,ee),delete t[v].argCount;break}}}var gi=(_,v)=>{var L=N[_];return L===void 0&&we(`${v} has unknown type ${se(_)}`),L};function Xi(_,v,L){_>>>=0,v>>>=0;var U=gi(_,"enum");switch(v=ye(v),U.valueType){case"object":{var W=U.constructor,J=Object.create(U.constructor.prototype,{value:{value:L},constructor:{value:rt(`${U.name}_${v}`,function(){})}});W.values[L]=J,W[v]=J;break}case"number":{U.keysMap[v]=L;break}case"string":{U.valuesMap[v]=L,U.reverseMap[L]=v,U.keysMap[v]=v;break}}}var Vt=(_,v)=>{switch(v){case 4:return function(L){return this.fromWireType(G[L>>>2>>>0])};case 8:return function(L){return this.fromWireType(F[L>>>3>>>0])};default:throw new TypeError(`invalid float width (${v}): ${_}`)}},dn=function(_,v,L){_>>>=0,v>>>=0,L>>>=0,v=ye(v),pe(_,{name:v,fromWireType:U=>U,toWireType:(U,W)=>W,readValueFromPointer:Vt(v,L),destructorFunction:null})};function _i(_,v,L,U,W,J,ee,Q){_>>>=0,L>>>=0,U>>>=0,W>>>=0,J>>>=0;var de=Le(v,L);_=ye(_),_=gt(_),W=P(U,W,ee),Ne(_,function(){te(`Cannot call ${_} due to unbound types`,de)},v-1),he([],de,ge=>{var xe=[ge[0],null].concat(ge.slice(1));return na(_,Ke(_,xe,null,W,J,ee),v-1),[]})}var on=function(_,v,L,U,W){_>>>=0,v>>>=0,L>>>=0,v=ye(v);const J=U===0;let ee=de=>de;if(J){var Q=32-8*L;ee=de=>de<<Q>>>Q,W=ee(W)}pe(_,{name:v,fromWireType:ee,toWireType:(de,ge)=>ge,readValueFromPointer:Te(v,L,U!==0),destructorFunction:null})},vi=(_,v,L)=>{const U=(W,J)=>{let ee=0;return{next(){if(ee>=W)return{done:!0};const Q=ee;return ee++,{value:J(Q),done:!1}},[Symbol.iterator](){return this}}};_[Symbol.iterator]||(_[Symbol.iterator]=function(){const W=this[v]();return U(W,J=>this[L](J))})},$i=function(_,v,L,U){_>>>=0,v>>>=0,L>>>=0,U>>>=0,L=ye(L),U=ye(U),he([],[_,v],W=>{const J=W[0];return vi(J.registeredClass.instancePrototype,L,U),[]})};function ia(_,v,L){_>>>=0,L>>>=0;var U=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],W=U[v];function J(ee){var Q=T[ee>>>2>>>0],de=T[ee+4>>>2>>>0];return new W(S.buffer,de,Q)}L=ye(L),pe(_,{name:L,fromWireType:J,readValueFromPointer:J},{ignoreDuplicateRegistrations:!0})}var hh=Object.assign({optional:!0},Ze);function fh(_,v){_>>>=0,pe(_,hh)}var ph=(_,v,L,U)=>{if(L>>>=0,!(U>0))return 0;for(var W=L,J=L+U-1,ee=0;ee<_.length;++ee){var Q=_.codePointAt(ee);if(Q<=127){if(L>=J)break;v[L++>>>0]=Q}else if(Q<=2047){if(L+1>=J)break;v[L++>>>0]=192|Q>>6,v[L++>>>0]=128|Q&63}else if(Q<=65535){if(L+2>=J)break;v[L++>>>0]=224|Q>>12,v[L++>>>0]=128|Q>>6&63,v[L++>>>0]=128|Q&63}else{if(L+3>=J)break;v[L++>>>0]=240|Q>>18,v[L++>>>0]=128|Q>>12&63,v[L++>>>0]=128|Q>>6&63,v[L++>>>0]=128|Q&63,ee++}}return v[L>>>0]=0,L-W},mh=(_,v,L)=>ph(_,C,v,L),gh=_=>{for(var v=0,L=0;L<_.length;++L){var U=_.charCodeAt(L);U<=127?v++:U<=2047?v+=2:U>=55296&&U<=57343?(v+=4,++L):v+=3}return v},Nc=globalThis.TextDecoder&&new TextDecoder,Oc=(_,v,L,U)=>{var W=v+L;if(U)return W;for(;_[v]&&!(v>=W);)++v;return v},_h=(_,v=0,L,U)=>{v>>>=0;var W=Oc(_,v,L,U);if(W-v>16&&_.buffer&&Nc)return Nc.decode(_.subarray(v,W));for(var J="";v<W;){var ee=_[v++];if(!(ee&128)){J+=String.fromCharCode(ee);continue}var Q=_[v++]&63;if((ee&224)==192){J+=String.fromCharCode((ee&31)<<6|Q);continue}var de=_[v++]&63;if((ee&240)==224?ee=(ee&15)<<12|Q<<6|de:ee=(ee&7)<<18|Q<<12|de<<6|_[v++]&63,ee<65536)J+=String.fromCharCode(ee);else{var ge=ee-65536;J+=String.fromCharCode(55296|ge>>10,56320|ge&1023)}}return J},vh=(_,v,L)=>(_>>>=0,_?_h(C,_,v,L):"");function xh(_,v){_>>>=0,v>>>=0,v=ye(v),pe(_,{name:v,fromWireType(L){var U=T[L>>>2>>>0],W=L+4,J;return J=vh(W,U,!0),qi(L),J},toWireType(L,U){U instanceof ArrayBuffer&&(U=new Uint8Array(U));var W,J=typeof U=="string";J||ArrayBuffer.isView(U)&&U.BYTES_PER_ELEMENT==1||we("Cannot pass non-string to std::string"),J?W=gh(U):W=U.length;var ee=mo(4+W+1),Q=ee+4;return T[ee>>>2>>>0]=W,J?mh(U,Q,W+1):C.set(U,Q>>>0),L!==null&&L.push(qi,ee),ee},readValueFromPointer:mt,destructorFunction(L){qi(L)}})}var Bc=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Mh=(_,v,L)=>{var U=_>>>1,W=Oc(D,U,v/2,L);if(W-U>16&&Bc)return Bc.decode(D.subarray(U>>>0,W>>>0));for(var J="",ee=U;ee<W;++ee){var Q=D[ee>>>0];J+=String.fromCharCode(Q)}return J},Sh=(_,v,L)=>{if(L??(L=2147483647),L<2)return 0;L-=2;for(var U=v,W=L<_.length*2?L/2:_.length,J=0;J<W;++J){var ee=_.charCodeAt(J);A[v>>>1>>>0]=ee,v+=2}return A[v>>>1>>>0]=0,v-U},yh=_=>_.length*2,bh=(_,v,L)=>{for(var U="",W=_>>>2,J=0;!(J>=v/4);J++){var ee=T[W+J>>>0];if(!ee&&!L)break;U+=String.fromCodePoint(ee)}return U},Eh=(_,v,L)=>{if(v>>>=0,L??(L=2147483647),L<4)return 0;for(var U=v,W=U+L-4,J=0;J<_.length;++J){var ee=_.codePointAt(J);if(ee>65535&&J++,M[v>>>2>>>0]=ee,v+=4,v+4>W)break}return M[v>>>2>>>0]=0,v-U},wh=_=>{for(var v=0,L=0;L<_.length;++L){var U=_.codePointAt(L);U>65535&&L++,v+=4}return v};function Th(_,v,L){_>>>=0,v>>>=0,L>>>=0,L=ye(L);var U,W,J;v===2?(U=Mh,W=Sh,J=yh):(U=bh,W=Eh,J=wh),pe(_,{name:L,fromWireType:ee=>{var Q=T[ee>>>2>>>0],de=U(ee+4,Q*v,!0);return qi(ee),de},toWireType:(ee,Q)=>{typeof Q!="string"&&we(`Cannot pass non-string to C++ string type ${L}`);var de=J(Q),ge=mo(4+de+v);return T[ge>>>2>>>0]=de/v,W(Q,ge+4,de+v),ee!==null&&ee.push(qi,ge),ge},readValueFromPointer:mt,destructorFunction(ee){qi(ee)}})}function Ah(_,v,L,U,W,J){_>>>=0,v>>>=0,L>>>=0,U>>>=0,W>>>=0,J>>>=0,Nt[_]={name:ye(v),rawConstructor:P(L,U),rawDestructor:P(W,J),fields:[]}}function Ch(_,v,L,U,W,J,ee,Q,de,ge){_>>>=0,v>>>=0,L>>>=0,U>>>=0,W>>>=0,J>>>=0,ee>>>=0,Q>>>=0,de>>>=0,ge>>>=0,Nt[_].fields.push({fieldName:ye(v),getterReturnType:L,getter:P(U,W),getterContext:J,setterArgumentType:ee,setter:P(Q,de),setterContext:ge})}var Rh=function(_,v){_>>>=0,v>>>=0,v=ye(v),pe(_,{isVoid:!0,name:v,fromWireType:()=>{},toWireType:(L,U)=>{}})};function Ph(_,v){_>>>=0,v>>>=0,_=Et.toValue(_),v=Et.toValue(v),_.set(v)}var ho=[],Dh=_=>{var v=ho.length;return ho.push(_),v},Lh=(_,v)=>{for(var L=new Array(_),U=0;U<_;++U)L[U]=gi(T[v+U*4>>>2>>>0],`parameter ${U}`);return L},Ih=(_,v,L)=>{var U=[],W=_(U,L);return U.length&&(T[v>>>2>>>0]=Et.toHandle(U)),W},Fh={},kc=_=>{var v=Fh[_];return v===void 0?ye(_):v},Uh=function(_,v,L){v>>>=0;var U=8,[W,...J]=Lh(_,v),ee=W.toWireType.bind(W),Q=J.map(be=>be.readValueFromPointer.bind(be));_--;var de=new Array(_),ge=(be,Oe,Ge,qe)=>{for(var et=0,at=0;at<_;++at)de[at]=Q[at](qe+et),et+=U;var ft;switch(L){case 0:ft=Et.toValue(be).apply(null,de);break;case 2:ft=Reflect.construct(Et.toValue(be),de);break;case 3:ft=de[0];break;case 1:ft=Et.toValue(be)[kc(Oe)](...de);break}return Ih(ee,Ge,ft)},xe=`methodCaller<(${J.map(be=>be.name)}) => ${W.name}>`;return Dh(rt(xe,ge))};function Nh(_,v){return _>>>=0,v>>>=0,_=Et.toValue(_),v=Et.toValue(v),_==v}function Oh(_,v){return _>>>=0,v>>>=0,_=Et.toValue(_),v=Et.toValue(v),Et.toHandle(_[v])}function Bh(_){_>>>=0,_>9&&(Bt[_+1]+=1)}function kh(_,v,L,U,W){return _>>>=0,v>>>=0,L>>>=0,U>>>=0,W>>>=0,ho[_](v,L,U,W)}function zh(_){return _>>>=0,Et.toHandle(kc(_))}function Vh(){return Et.toHandle({})}function Gh(_){_>>>=0;var v=Et.toValue(_);Mt(v),Lt(_)}function Hh(_,v,L){_>>>=0,v>>>=0,L>>>=0,_=Et.toValue(_),v=Et.toValue(v),L=Et.toValue(L),_[v]=L}var Wh=()=>4294901760,Xh=(_,v)=>Math.ceil(_/v)*v,$h=_=>{var v=ra.buffer.byteLength,L=(_-v+65535)/65536|0;try{return ra.grow(L),z(),1}catch{}};function qh(_){_>>>=0;var v=C.length,L=Wh();if(_>L)return!1;for(var U=1;U<=4;U*=2){var W=v*(1+.2/U);W=Math.min(W,_+100663296);var J=Math.min(L,Xh(Math.max(_,W),65536)),ee=$h(J);if(ee)return!0}return!1}var Yh=(_,v)=>{if(cr)for(var L=_;L<_+v;L++){var U=Ir(L);U&&cr.set(U,L)}},cr,jh=_=>(cr||(cr=new WeakMap,Yh(0,Ss.length)),cr.get(_)||0),fo=[],Zh=()=>fo.length?fo.pop():Ss.grow(1),po=(_,v)=>Ss.set(_,v),zc=_=>{const v=_.length;return[v%128|128,v>>7,..._]},Kh={i:127,p:127,j:126,f:125,d:124,e:111},Vc=_=>zc(Array.from(_,v=>{var L=Kh[v];return L})),Jh=(_,v)=>{var L=Uint8Array.of(0,97,115,109,1,0,0,0,1,...zc([1,96,...Vc(v.slice(1)),...Vc(v[0]==="v"?"":v[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),U=new WebAssembly.Module(L),W=new WebAssembly.Instance(U,{e:{f:_}}),J=W.exports.f;return J},Gc=(_,v)=>{var L=jh(_);if(L)return L;var U=Zh();try{po(U,_)}catch(J){if(!(J instanceof TypeError))throw J;var W=Jh(_,v);po(U,W)}return cr.set(_,U),U},Hc=_=>{cr.delete(Ir(_)),po(_,null),fo.push(_)};if(oe(),lo(),t.noExitRuntime&&t.noExitRuntime,t.print&&t.print,t.printErr&&(p=t.printErr),t.wasmBinary&&(x=t.wasmBinary),t.arguments&&t.arguments,t.thisProgram&&t.thisProgram,t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Gc,t.removeFunction=Hc;var Wc,mo,qi,ra,Ss;function Qh(_){Wc=_.L,mo=_.N,qi=_.O,ra=_.J,Ss=_.M}var ef={q:It,C:$,l:ce,x:We,F:$e,i:ne,k:dt,a:Qe,I:Ot,D:Pn,A:Jn,z:Xi,w:dn,c:_i,j:on,n:$i,d:ia,o:fh,E:xh,s:Th,m:Ah,h:Ch,G:Rh,r:Ph,g:Uh,b:Lt,p:Nh,H:Oh,y:Bh,f:kh,t:zh,u:Vh,e:Gh,v:Hh,B:qh};function tf(_){_=Object.assign({},_);var v=U=>W=>U(W)>>>0,L=U=>()=>U()>>>0;return _.L=v(_.L),_.N=v(_.N),_._emscripten_stack_alloc=v(_._emscripten_stack_alloc),_.emscripten_stack_get_current=L(_.emscripten_stack_get_current),_}function nf(){k();function _(){var v;t.calledRun=!0,!g&&(Y(),y==null||y(t),(v=t.onRuntimeInitialized)==null||v.call(t),ie())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),_()},1)):_()}var ur;return ur=await me(),nf(),H?e=t:e=new Promise((_,v)=>{y=_,E=v}),e}let Kl=null,Jo=null;function Rx(i){Kl=i}async function ih(){return Jo||(Jo=(async()=>{const e=await Cx(Kl?{locateFile:()=>Kl}:void 0);return e.setup(),e})()),Jo}function Px(i,e,t,n,r=1,s=1e4){const a=new Map,l=[],d=[];let u=0;const h=c=>{const o=i.getX(c)*r,f=i.getY(c)*r,p=i.getZ(c)*r,x=`${Math.round(o*s)},${Math.round(f*s)},${Math.round(p*s)}`;let g=a.get(x);return g===void 0&&(g=l.length/3,a.set(x,g),l.push(o,f,p)),g};for(let c=0;c<n;c++){const o=t+c,f=e?e.getX(o*3):o*3,p=e?e.getX(o*3+1):o*3+1,x=e?e.getX(o*3+2):o*3+2,g=h(f),m=h(p),y=h(x);if(g===m||m===y||y===g)continue;const E=l[g*3],S=l[g*3+1],C=l[g*3+2],A=l[m*3],D=l[m*3+1],M=l[m*3+2],T=l[y*3],G=l[y*3+1],F=l[y*3+2],I=A-E,V=D-S,H=M-C,z=T-E,k=G-S,Y=F-C,ie=V*Y-H*k,re=H*z-I*Y,fe=I*k-V*z;ie*ie+re*re+fe*fe<1e-16||(u+=E*(D*F-M*G)-S*(A*F-M*T)+C*(A*G-D*T),d.push(g,m,y))}if(u<0)for(let c=0;c<d.length;c+=3){const o=d[c+1];d[c+1]=d[c+2],d[c+2]=o}return{vertProperties:new Float32Array(l),triVerts:new Uint32Array(d)}}function Dx(i,e,t,n=1){const r=new Map,s=[],a=new Int32Array(t*3),l=[],d=o=>{const f=i.getX(o)*n,p=i.getY(o)*n,x=i.getZ(o)*n,g=`${Math.round(f*1e4)},${Math.round(p*1e4)},${Math.round(x*1e4)}`;let m=r.get(g);return m===void 0&&(m=s.length/3,r.set(g,m),s.push(f,p,x),l.push([])),m};let u=0;for(let o=0;o<t;o++){const f=e?e.getX(o*3):o*3,p=e?e.getX(o*3+1):o*3+1,x=e?e.getX(o*3+2):o*3+2,g=d(f),m=d(p),y=d(x);g===m||m===y||y===g||(a[u*3]=g,a[u*3+1]=m,a[u*3+2]=y,l[g].push(u),l[m].push(u),l[y].push(u),u++)}const h=new Uint8Array(u),c=[];for(let o=0;o<u;o++){if(h[o])continue;const f=[],p=[o];for(h[o]=1;p.length>0;){const E=p.pop();f.push(E);for(let S=0;S<3;S++){const C=l[a[E*3+S]];for(let A=0;A<C.length;A++){const D=C[A];h[D]||(h[D]=1,p.push(D))}}}const x=new Map,g=[],m=[];let y=0;for(let E=0;E<f.length;E++){const S=f[E],C=[0,0,0];for(let ie=0;ie<3;ie++){const re=a[S*3+ie];let fe=x.get(re);fe===void 0&&(fe=g.length/3,x.set(re,fe),g.push(s[re*3],s[re*3+1],s[re*3+2])),C[ie]=fe}const[A,D,M]=C,T=g[A*3],G=g[A*3+1],F=g[A*3+2],I=g[D*3],V=g[D*3+1],H=g[D*3+2],z=g[M*3],k=g[M*3+1],Y=g[M*3+2];y+=T*(V*Y-H*k)-G*(I*Y-H*z)+F*(I*k-V*z),m.push(A,D,M)}if(y<0)for(let E=0;E<m.length;E+=3){const S=m[E+1];m[E+1]=m[E+2],m[E+2]=S}c.push({vertProperties:new Float32Array(g),triVerts:new Uint32Array(m)})}return c}async function Lx(i,e={}){var m;const{scale:t=1}=e,n=i.getAttribute("position");if(!n)return{geometry:i,fused:!1,reason:"missing-position"};const r=i.getIndex(),s=Math.floor(r?r.count/3:n.count/3);if(s===0)return{geometry:i,fused:!1,reason:"empty"};let a=null;const l=(m=i.userData)==null?void 0:m.partRanges;if(Array.isArray(l)&&l.length>0&&l.reduce((E,S)=>E+S.triCount,0)===s){if(l.length===1)return{geometry:i,fused:!1,reason:"single-part"};a=l.map(E=>({type:"range",startTri:E.startTri,triCount:E.triCount}))}let d=null;if(!a){if(d=Dx(n,r,s,t),d.length<=1)return{geometry:i,fused:!1,reason:"single-component"};a=d.map(y=>({type:"data",data:y}))}const u=performance.now(),h=await ih(),{Manifold:c,Mesh:o}=h,f=y=>{const E=y.type==="range"?[1e4,1e5]:[null];let S=null;for(const C of E){const A=y.type==="range"?Px(n,r,y.startTri,y.triCount,t,C):y.data;if(S=A,A.triVerts.length===0)return{manifold:null,data:A};try{const D=new o({numProp:3,vertProperties:A.vertProperties,triVerts:A.triVerts});D.merge();const M=new c(D);if(M.status()==="NoError"&&M.numTri()>0)return{manifold:M,data:A};M.delete()}catch{}}return{manifold:null,data:S}},p=[],x=[];let g=null;try{for(const M of a){const{manifold:T,data:G}=f(M);T?p.push(T):G&&G.triVerts.length>0&&x.push(G)}if(p.length<=1)return{geometry:i,fused:!1,reason:"insufficient-manifold-parts"};if(g=c.union(p),g.status()!=="NoError"||g.numTri()===0)throw new Error(`Boolean union failed (${g.status()})`);const y=g.getMesh(),E=new Float32Array(y.vertProperties.length);E.set(y.vertProperties);const S=new Uint32Array(y.triVerts.length);S.set(y.triVerts);let C=E,A=S;if(x.length>0){let M=E.length/3,T=S.length;for(const I of x)M+=I.vertProperties.length/3,T+=I.triVerts.length;C=new Float32Array(M*3),A=new Uint32Array(T),C.set(E,0),A.set(S,0);let G=E.length/3,F=S.length;for(const I of x){C.set(I.vertProperties,G*3);for(let V=0;V<I.triVerts.length;V++)A[F+V]=I.triVerts[V]+G;G+=I.vertProperties.length/3,F+=I.triVerts.length}}const D=new Yt;return D.setAttribute("position",new cn(C,3)),D.setIndex(new cn(A,1)),D.computeVertexNormals(),D.computeBoundingBox(),D.computeBoundingSphere(),{geometry:D,fused:!0,partial:x.length>0,inputParts:p.length,fallbackParts:x.length,outputTriCount:A.length/3,outputGenus:x.length===0?g.genus():null,elapsedMs:performance.now()-u}}catch(y){return console.warn("[Ring Foundry] Manifold boolean union skipped, exporting original mesh:",y),{geometry:i,fused:!1,reason:(y==null?void 0:y.message)||"union-error"}}finally{for(const y of p)try{y.delete()}catch{}if(g)try{g.delete()}catch{}}}Rx(Ex);const Ix="2.1.0",rh="f27d052",Fx="2026-12-21",Jl=`v${Ix}`,La=`${Jl} (${rh})`,_r={bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5},Kr={widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4},sh={bell:"Flared trumpet pouring cup, waisted neck, and curved oval gate hugging the shank (matches jeweler casting sprues).",cone:"Classic straight conical taper from pouring cup to ring shank — fast and simple to pack.",fan:"Thin wide fishtail ribbon gate — feeds wide bands evenly and files off cleanly.",ybranch:"Shared pouring cup splitting into two angled feeder arms — great for heavy signet rings.",cylinder:"Non-tapered solid straight cylinder sprue — uniform diameter end-to-end for custom gating or resin/wax treeing."},R={mode:"creator",creator:{useCustomDiameter:!1,usSize:9,customDiameterMm:18.95,alloyId:"silver925",shrinkagePct:1.8,profile:"comfort",bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5,signetShape:"oval",signetFaceWidthMm:12,signetTopThicknessMm:4.4,patternMode:"full",printOrientation:"flat",includeSprue:!1,includeVents:!1,sprueStyle:"cylinder",sprueDiameterMm:2,sprueLengthMm:14},pendant:{shape:"coin",profile:"flat_bevel",bailStyle:"solid_tab",bailHoleDiamMm:3.6,bailRotate90:!1,widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4,alloyId:"silver925",shrinkagePct:1.8,includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueDiameterMm:2,sprueLengthMm:14,printOrientation:"flat",includeVents:!1},flask:{shape:"rect",lengthIn:4.25,widthIn:2.75,diameterIn:2.5,rotated:!1,safeMarginMm:12,showFlask:!0},viewer:{files:[],activeFileId:null,scaleMode:"deform",scaleFactor:1,deform:{forcedBoreAxis:"auto",showBoreGuide:!0,sizeTouched:!1,targetUsSize:9,shrinkPct:0,widthScalePct:100,wallDeltaMm:0,bottomTaperPct:0,flipTopBottom:!1,comfortFitMm:0,draftDeg:0},includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueSide:"-y",sprueDiameterMm:2,sprueLengthMm:14,sprueEmbedMm:1.2,standOnSprueBase:!0,includeVents:!1,clipAxis:"off",clipFraction:.5,caliperActive:!1,caliperPoints:[],lastCaliperMm:null},viewport:{materialPreset:"flat",pullAxis:"z",wireframe:!1,showPartingPlane:!1,showGrid:!0}},q=i=>document.getElementById(i),b={workspace:q("workspace"),mobileExpand3dBtn:q("mobile-expand-3d-btn"),mobileDrawerTabs:q("mobile-drawer-tabs"),tabCreator:q("tab-creator"),tabPendant:q("tab-pendant"),tabViewer:q("tab-viewer"),loadedCountBadge:q("loaded-count-badge"),panelCreator:q("panel-creator"),panelPendant:q("panel-pendant"),panelViewer:q("panel-viewer"),globalStlInput:q("global-stl-input"),viewerStlInput:q("viewer-stl-input"),emptyStlInput:q("empty-stl-input"),headerExportBtn:q("header-export-btn"),noSprueModal:q("nosprue-modal"),noSprueAddBtn:q("nosprue-add-btn"),noSprueExportAnywayBtn:q("nosprue-export-anyway-btn"),noSprueCancelBtn:q("nosprue-cancel-btn"),channelSwitchModal:q("channel-switch-modal"),channelCancelBtn:q("channel-cancel-btn"),customDiamToggle:q("custom-diam-toggle"),usSizeControls:q("us-size-controls"),customDiamControls:q("custom-diam-controls"),usSizeSlider:q("us-size-slider"),usSizeReadout:q("us-size-readout"),customDiamInput:q("custom-diam-input"),convDiam:q("conv-diam"),convEu:q("conv-eu"),convUk:q("conv-uk"),printedDiamBadge:q("printed-diam-badge"),alloyPreset:q("alloy-preset"),shrinkageSlider:q("shrinkage-slider"),shrinkageReadout:q("shrinkage-readout"),alloyNote:q("alloy-note"),profileGrid:q("profile-grid"),profileDesc:q("profile-desc"),signetOptions:q("signet-options"),signetShapeGrid:q("signet-shape-grid"),signetShapeDesc:q("signet-shape-desc"),signetFaceWidth:q("signet-face-width"),signetFaceWidthVal:q("signet-face-width-val"),signetTopThick:q("signet-top-thick"),signetTopThickVal:q("signet-top-thick-val"),bandWidth:q("band-width"),bandWidthVal:q("band-width-val"),bottomTaper:q("bottom-taper"),bottomTaperVal:q("bottom-taper-val"),wallThick:q("wall-thick"),wallThickVal:q("wall-thick-val"),thinWallWarn:q("thin-wall-warn"),comfortFit:q("comfort-fit"),comfortFitVal:q("comfort-fit-val"),edgeRound:q("edge-round"),edgeRoundVal:q("edge-round-val"),draftAngle:q("draft-angle"),draftAngleVal:q("draft-angle-val"),resetDimsBtn:q("reset-dims-btn"),patternModeGroup:q("pattern-mode-group"),splitModeHint:q("split-mode-hint"),orientationGroup:q("orientation-group"),orientationHint:q("orientation-hint"),includeSprue:q("include-sprue"),includeVents:q("include-vents"),sprueOptions:q("sprue-options"),creatorSprueStyle:q("creator-sprue-style"),creatorSprueDesc:q("creator-sprue-desc"),sprueDiam:q("sprue-diam"),sprueDiamVal:q("sprue-diam-val"),sprueLen:q("sprue-len"),sprueLenVal:q("sprue-len-val"),creatorExportBtn:q("creator-export-btn"),sendToViewerBtn:q("send-to-viewer-btn"),exportFilenamePreview:q("export-filename-preview"),pendantShapeGrid:q("pendant-shape-grid"),pendantShapeDesc:q("pendant-shape-desc"),pendantProfileGrid:q("pendant-profile-grid"),pendantProfileDesc:q("pendant-profile-desc"),pendantBailGroup:q("pendant-bail-group"),pendantBailDesc:q("pendant-bail-desc"),pendantBailSizeWrap:q("pendant-bail-size-wrap"),pendantBailHole:q("pendant-bail-hole"),pendantBailHoleVal:q("pendant-bail-hole-val"),pendantBailRotate90:q("pendant-bail-rotate90"),pendantResetDimsBtn:q("pendant-reset-dims-btn"),pendantWidth:q("pendant-width"),pendantWidthVal:q("pendant-width-val"),pendantHeight:q("pendant-height"),pendantHeightVal:q("pendant-height-val"),pendantThick:q("pendant-thick"),pendantThickVal:q("pendant-thick-val"),pendantThinWarn:q("pendant-thin-warn"),pendantBevel:q("pendant-bevel"),pendantBevelVal:q("pendant-bevel-val"),pendantDraft:q("pendant-draft"),pendantDraftVal:q("pendant-draft-val"),pendantAlloyPreset:q("pendant-alloy-preset"),pendantShrinkSlider:q("pendant-shrink-slider"),pendantShrinkVal:q("pendant-shrink-val"),pendantIncludeSprue:q("pendant-include-sprue"),pendantSprueOptions:q("pendant-sprue-options"),pendantSprueStyle:q("pendant-sprue-style"),pendantSprueDiam:q("pendant-sprue-diam"),pendantSprueDiamVal:q("pendant-sprue-diam-val"),pendantSprueLen:q("pendant-sprue-len"),pendantSprueLenVal:q("pendant-sprue-len-val"),pendantSprueUpright:q("pendant-sprue-upright"),pendantIncludeVents:q("pendant-include-vents"),pendantExportBtn:q("pendant-export-btn"),pendantToViewerBtn:q("pendant-to-viewer-btn"),pendantFilenamePreview:q("pendant-filename-preview"),stlDropBox:q("stl-drop-box"),stlFileList:q("stl-file-list"),caliperToggleBtn:q("caliper-toggle-btn"),caliperResult:q("caliper-result"),caliperDistMm:q("caliper-dist-mm"),caliperUsSize:q("caliper-us-size"),caliperClearBtn:q("caliper-clear-btn"),caliperBanner:q("caliper-banner"),clipAxisGroup:q("clip-axis-group"),clipSliderWrap:q("clip-slider-wrap"),clipSlider:q("clip-slider"),clipVal:q("clip-val"),viewerRotateGroup:q("viewer-rotate-group"),viewerLayFlatBtn:q("viewer-lay-flat-btn"),viewerStandUpBtn:q("viewer-stand-up-btn"),viewerResetAdjBtn:q("viewer-reset-adj-btn"),scaleModeGroup:q("scale-mode-group"),scaleDeformPanel:q("scale-deform-panel"),scalePercentPanel:q("scale-percent-panel"),boreDetectedVal:q("bore-detected-val"),boreAxisGroup:q("bore-axis-group"),showBoreGuide:q("show-bore-guide"),deformUsSize:q("deform-us-size"),deformUsVal:q("deform-us-val"),deformShrinkPct:q("deform-shrink-pct"),deformShrinkVal:q("deform-shrink-val"),deformWidthPct:q("deform-width-pct"),deformWidthVal:q("deform-width-val"),deformWallMm:q("deform-wall-mm"),deformWallVal:q("deform-wall-val"),deformTaperPct:q("deform-taper-pct"),deformTaperVal:q("deform-taper-val"),deformFlipTop:q("deform-flip-top"),deformComfortMm:q("deform-comfort-mm"),deformComfortVal:q("deform-comfort-val"),deformDraftDeg:q("deform-draft-deg"),deformDraftVal:q("deform-draft-val"),viewerScaleSlider:q("viewer-scale-slider"),viewerScaleVal:q("viewer-scale-val"),viewerSprueDetectedBanner:q("viewer-sprue-detected-banner"),viewerSprueDetectedMsg:q("viewer-sprue-detected-msg"),viewerSprueOverride:q("viewer-sprue-override"),viewerSprueToggleRow:q("viewer-sprue-toggle-row"),viewerIncludeSprue:q("viewer-include-sprue"),viewerSprueOptions:q("viewer-sprue-options"),viewerSprueStyle:q("viewer-sprue-style"),viewerSprueDesc:q("viewer-sprue-desc"),viewerSprueSideGroup:q("viewer-sprue-side-group"),viewerSprueDiam:q("viewer-sprue-diam"),viewerSprueDiamVal:q("viewer-sprue-diam-val"),viewerSprueLen:q("viewer-sprue-len"),viewerSprueLenVal:q("viewer-sprue-len-val"),viewerSprueEmbed:q("viewer-sprue-embed"),viewerSprueEmbedVal:q("viewer-sprue-embed-val"),viewerStandOnSprue:q("viewer-stand-on-sprue"),viewerIncludeVents:q("viewer-include-vents"),viewerExportBtn:q("viewer-export-btn"),viewportWrap:q("viewport-wrap"),viewport:q("viewport"),navLegend:q("nav-legend"),navLegendText:q("nav-legend-text"),navLegendClose:q("nav-legend-close"),qnavZoomIn:q("qnav-zoom-in"),qnavZoomOut:q("qnav-zoom-out"),qnavCenter:q("qnav-center"),qnavSpin:q("qnav-spin"),qnavHelp:q("qnav-help"),dragOverlay:q("drag-overlay"),draftLegend:q("draft-legend"),pullAxisGroup:q("pull-axis-group"),viewerEmptyState:q("viewer-empty-state"),loadPatternIntoViewer:q("load-pattern-into-viewer"),materialGroup:q("material-group"),toggleWireframe:q("toggle-wireframe"),toggleParting:q("toggle-parting"),toggleFlask:q("toggle-flask"),toggleGrid:q("toggle-grid"),cameraGroup:q("camera-group"),flaskFitBadge:q("flask-fit-badge"),flaskShapeGroup:q("flask-shape-group"),flaskRectInputs:q("flask-rect-inputs"),flaskRoundInputs:q("flask-round-inputs"),flaskLenIn:q("flask-len-in"),flaskWidIn:q("flask-wid-in"),flaskDiamIn:q("flask-diam-in"),flaskDiamMmVal:q("flask-diam-mm-val"),flaskMmReadout:q("flask-mm-readout"),flaskRotateBtn:q("flask-rotate-btn"),activeSourceBadge:q("active-source-badge"),statX:q("stat-x"),statY:q("stat-y"),statZ:q("stat-z"),statVol:q("stat-vol"),statTris:q("stat-tris"),statNormals:q("stat-normals"),weightNote:q("weight-note"),weightPieceCol:q("weight-piece-col"),weightTbody:q("weight-tbody"),foundryChecklist:q("foundry-checklist")},ei=new Od,Mn=new jn(40,1,.1,2e3);Mn.position.set(34,30,38);const Un=new zv({antialias:!0,alpha:!0});Un.setPixelRatio(Math.min(window.devicePixelRatio,2));Un.toneMapping=nc;Un.toneMappingExposure=1.15;Un.localClippingEnabled=!0;b.viewport.appendChild(Un.domElement);const Ux=new $l(Un),gd=Ux.fromScene(new tx,.04).texture;ei.environment=null;const za=new zp(14477045,2501690,.45);ei.add(za);const Gs=new bc(16774890,1.85);Gs.position.set(45,70,50);ei.add(Gs);const Hs=new bc(12177653,.85);Hs.position.set(-55,25,-40);ei.add(Hs);const Ws=new bc(16172924,.65);Ws.position.set(0,-35,-50);ei.add(Ws);const Tc=()=>window.matchMedia("(max-width: 900px)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0,Ct=new Gv(Mn,Un.domElement);Ct.enableDamping=!0;Ct.dampingFactor=.08;Ct.rotateSpeed=Tc()?.72:.9;Ct.zoomSpeed=.95;Ct.panSpeed=.85;Ct.enablePan=!Tc();Ct.zoomToCursor=!1;Ct.minDistance=8;Ct.maxDistance=400;Ct.autoRotate=!1;Ct.autoRotateSpeed=2;Ct.touches={ONE:ir.ROTATE,TWO:ir.DOLLY_PAN};Ct.target.set(0,3,0);let ja=!1;function ks(){const i=R.viewport.materialPreset==="draft",e=!ja&&!i,t=Tc();Ct.enablePan=!t,Ct.rotateSpeed=t?.72:.9,b.navLegend.classList.toggle("hidden",!e),b.qnavHelp.classList.toggle("hidden",!ja||i),b.navLegendText.textContent=t?"1-finger: Rotate · 2-finger pinch: Zoom · Double-tap: Center":"Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Double-click: Center"}const Ac=new zi,Nx=new $d(140,14,4937064,2633533),ah=new $d(140,140,2106931,1843242);ah.position.y=-.02;Ac.add(Nx,ah);ei.add(Ac);const Ms=new zi;Ms.rotation.x=-Math.PI/2;ei.add(Ms);const ri=new zi;Ms.add(ri);function Va(){var h,c;for(;ri.children.length;){const o=ri.children.pop();(h=o.geometry)==null||h.dispose(),(c=o.material)==null||c.dispose()}ri.visible=R.flask.showFlask;const i=R.flask.safeMarginMm,e=R.flask.shape==="round";if(b.flaskRectInputs.classList.toggle("hidden",e),b.flaskRoundInputs.classList.toggle("hidden",!e),b.flaskRotateBtn.classList.toggle("hidden",e),e){const o=Math.max(25,(Number(R.flask.diameterIn)||2.5)*25.4),f=o*.5,p=Math.max(4,f-i),x=(m,y,E,S=!1)=>{const A=[];for(let G=0;G<=96;G++){const F=G/96*Math.PI*2;A.push(new O(Math.cos(F)*m,Math.sin(F)*m,y))}const D=new Yt().setFromPoints(A),M=S?new wu({color:E,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Ar({color:E,transparent:!0,opacity:.92}),T=new js(D,M);return S&&T.computeLineDistances(),T};ri.add(x(f,.12,15051084,!1)),ri.add(x(p,.14,3458939,!0));const g=new Ht(new _c(p,72),new hi({color:3458939,transparent:!0,opacity:.04,side:Qt,depthWrite:!1}));g.position.z=.06,ri.add(g),b.flaskDiamMmVal.textContent=`${o.toFixed(1)} mm`,b.flaskMmReadout.textContent=`Ø ${o.toFixed(1)} mm (safe Ø ${(p*2).toFixed(1)} mm)`;return}const t=Math.max(25,(Number(R.flask.lengthIn)||4.25)*25.4),n=Math.max(25,(Number(R.flask.widthIn)||2.75)*25.4),r=R.flask.rotated?t:n,s=R.flask.rotated?n:t,a=(o,f,p,x,g=!1)=>{const m=o*.5,y=f*.5,E=[new O(-m,-y,p),new O(m,-y,p),new O(m,y,p),new O(-m,y,p),new O(-m,-y,p)],S=new Yt().setFromPoints(E),C=g?new wu({color:x,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Ar({color:x,transparent:!0,opacity:.92}),A=new js(S,C);return g&&A.computeLineDistances(),A};ri.add(a(r,s,.12,15051084,!1));const l=Math.max(4,r-i*2),d=Math.max(4,s-i*2);ri.add(a(l,d,.14,3458939,!0));const u=new Ht(new vs(l,d),new hi({color:3458939,transparent:!0,opacity:.04,side:Qt,depthWrite:!1}));u.position.z=.06,ri.add(u),b.flaskMmReadout.textContent=`${r.toFixed(1)} × ${s.toFixed(1)} mm (${i} mm safe wall)`}const kn=new zi;Ms.add(kn);const Ia=new Ni(new O(0,-1,0),1e3),nr=[],Ox=new vs(60,60),Bx=new hi({color:15051084,transparent:!0,opacity:.16,side:Qt,depthWrite:!1}),si=new Ht(Ox,Bx);si.visible=!1;Ms.add(si);const Ks=new zi;ei.add(Ks);const _d={flat:new Oi({color:13358046,metalness:.08,roughness:.62,flatShading:!0,side:Qt}),satin:new Oi({color:15002095,metalness:.82,roughness:.36,envMapIntensity:.38,side:Qt}),silver:new Oi({color:15265008,metalness:.94,roughness:.17,side:Qt}),gold:new Oi({color:15713115,metalness:.95,roughness:.16,side:Qt}),bronze:new Oi({color:13207630,metalness:.91,roughness:.23,side:Qt}),pla:new Oi({color:5215689,metalness:.06,roughness:.52,side:Qt})},Za=bx({pullAxis:new O(0,0,1),partingPlaneCoord:0,minDraftDeg:1.5});let us=null,sr=null,ns=null,Bi=null,An=null,oi=null,er=null,ai=null;const Qr=new Oi({color:15047500,metalness:.72,roughness:.28,side:Qt});function kx(i){i==="flat"||i==="pla"?(ei.environment=null,za.intensity=.45,Gs.intensity=1.85,Hs.intensity=.85,Ws.intensity=.65):i==="satin"?(ei.environment=gd,za.intensity=.25,Gs.intensity=1.35,Hs.intensity=.55,Ws.intensity=.45):(ei.environment=gd,za.intensity=0,Gs.intensity=1.35,Hs.intensity=.55,Ws.intensity=.45);const e=i==="flat";Qr.flatShading!==e&&(Qr.flatShading=e,Qr.metalness=e?.12:.72,Qr.roughness=e?.58:.28,Qr.needsUpdate=!0)}function zx(){const i=R.viewport.materialPreset;kx(i);const e=i==="draft"?Za:_d[i]||_d.flat;return e.clippingPlanes=nr,e.needsUpdate=!0,e}function Vn(){return R.viewer.files.find(i=>i.id===R.viewer.activeFileId)||null}function oh(i){const e=R.viewer.deform;return!e.sizeTouched&&e.shrinkPct===0?i.innerDiameterMm:(e.sizeTouched?ro(e.targetUsSize):i.innerDiameterMm)*ta(e.shrinkPct)}function Js(){ns&&(ns.dispose(),ns=null);const i=Vn();if(!i||R.viewer.scaleMode!=="deform")return;const e=R.viewer.deform,t=oh(i.boreInfo);ns=_x(i.geometry,i.boreInfo,{targetInnerDiamMm:t,widthScalePct:e.widthScalePct,wallDeltaMm:e.wallDeltaMm,bottomTaperPct:e.bottomTaperPct,comfortFitMm:e.comfortFitMm,draftDeg:e.draftDeg,flipTopBottom:e.flipTopBottom})}function is(){if(R.mode==="creator")return{geometry:us,scale:1};if(R.mode==="pendant")return{geometry:sr,scale:1};const i=Vn();return i?R.viewer.scaleMode==="deform"?(ns||Js(),{geometry:ns||i.geometry,scale:1}):{geometry:i.geometry,scale:R.viewer.scaleFactor}:{geometry:null,scale:1}}function Jt(i=!1){An&&(kn.remove(An),An=null),oi&&(kn.remove(oi),oi=null),Bi&&(Bi.dispose(),Bi=null),ai&&(kn.remove(ai),ai.geometry.dispose(),ai.material.dispose(),ai=null),er&&(kn.remove(er),er.geometry.dispose(),er.material.dispose(),er=null),kn.position.set(0,0,0),kn.quaternion.identity();const{geometry:e,scale:t}=is();if(b.viewerEmptyState.classList.toggle("hidden",!(R.mode==="viewer"&&!e)),!e){rs(null,1);return}const n=zx();if(An=new Ht(e,n),An.scale.setScalar(t),kn.add(An),R.mode==="viewer"&&R.viewer.includeSprue){Bi=nh(e,t,{attachSide:R.viewer.sprueSide,sprueStyle:R.viewer.sprueStyle,sprueDiameterMm:R.viewer.sprueDiameterMm,sprueLengthMm:R.viewer.sprueLengthMm,embedMm:R.viewer.sprueEmbedMm,includeVents:R.viewer.includeVents});const r=R.viewport.materialPreset==="draft"?Za:Qr;r.clippingPlanes=nr,r.needsUpdate=!0,oi=new Ht(Bi,r),kn.add(oi),R.viewer.standOnSprueBase&&kn.quaternion.copy(wc(R.viewer.sprueSide)),kn.updateMatrixWorld(!0);const s=new Wt().copy(Ms.matrixWorld).invert(),a=new Ai;for(const u of[An,oi]){u.geometry.computeBoundingBox();const h=u.geometry.boundingBox.clone(),c=new Wt().multiplyMatrices(s,u.matrixWorld);h.applyMatrix4(c),a.union(h)}const l=.5*(a.min.x+a.max.x),d=.5*(a.min.y+a.max.y);kn.position.set(-l,-d,-a.min.z)}if(R.viewport.wireframe){const r=new hi({color:724242,wireframe:!0,transparent:!0,opacity:.35,clippingPlanes:nr});ai=new Ht(e.clone(),r),ai.scale.setScalar(t*1.001),kn.add(ai)}if(R.mode==="viewer"&&R.viewer.scaleMode==="deform"&&R.viewer.deform.showBoreGuide){const r=Vn();if(r!=null&&r.boreInfo){const s=e.userData.boreCenter||r.boreInfo.center,a=e.userData.boreRadius||r.boreInfo.innerRadiusMm,{uVec:l,vVec:d}=r.boreInfo.basis,u=[],h=72;for(let f=0;f<h;f++){const p=f/h*Math.PI*2;u.push(s.clone().addScaledVector(l,Math.cos(p)*a).addScaledVector(d,Math.sin(p)*a))}const c=new Yt().setFromPoints(u),o=new Ar({color:r.boreInfo.detected?3458939:15772984,transparent:!0,opacity:.85,depthTest:!1});er=new Tp(c,o),er.renderOrder=950,kn.add(er)}}lh(e,t),Ql(),rs(e,t),i?es():ch()}function lh(i,e){i.computeBoundingBox();const t=i.boundingBox,n=(t.max.x-t.min.x)*e,r=(t.max.y-t.min.y)*e,s=(t.max.z-t.min.z)*e,a=Math.max(n,r,s,24),l=R.viewport.pullAxis;let d=new O(0,0,1),u=0;l==="z"?(d.set(0,0,1),u=R.mode==="creator"&&R.creator.patternMode!=="full"||R.mode==="pendant"&&R.pendant.profile!=="double_sided"?t.min.z:.5*(t.min.z+t.max.z),si.rotation.set(0,0,0),si.position.set(.5*(t.min.x+t.max.x)*e,.5*(t.min.y+t.max.y)*e,u*e)):l==="y"?(d.set(0,1,0),u=.5*(t.min.y+t.max.y),si.rotation.set(Math.PI/2,0,0),si.position.set(.5*(t.min.x+t.max.x)*e,u*e,.5*(t.min.z+t.max.z)*e)):(d.set(1,0,0),u=.5*(t.min.x+t.max.x),si.rotation.set(0,Math.PI/2,0),si.position.set(u*e,.5*(t.min.y+t.max.y)*e,.5*(t.min.z+t.max.z)*e)),si.scale.setScalar(a*1.45/60),si.visible=R.viewport.showPartingPlane,Za.uniforms.uPullAxis.value.copy(d),Za.uniforms.uPartingCoord.value=u}function Ql(){if(nr.length=0,R.mode==="viewer"&&R.viewer.clipAxis!=="off"&&An){const i=new Ai().setFromObject(An),e=R.viewer.clipFraction;if(R.viewer.clipAxis==="z"){const t=Er.lerp(i.min.y,i.max.y,e);Ia.set(new O(0,-1,0),t)}else if(R.viewer.clipAxis==="x"){const t=Er.lerp(i.min.x,i.max.x,e);Ia.set(new O(-1,0,0),t)}else if(R.viewer.clipAxis==="y"){const t=Er.lerp(i.max.z,i.min.z,e);Ia.set(new O(0,0,1),-t)}nr.push(Ia)}An&&(An.material.clippingPlanes=nr,An.material.needsUpdate=!0),oi&&(oi.material.clippingPlanes=nr,oi.material.needsUpdate=!0),ai&&(ai.material.clippingPlanes=nr,ai.material.needsUpdate=!0)}function Cc(){if(!An)return null;const i=new Ai().setFromObject(An);oi&&i.expandByObject(oi);const e=i.getBoundingSphere(new Rr),t=i.getSize(new O),n=i.getCenter(new O);return{worldBox:i,sphere:e,size:t,center:n}}function Ka(){const i=Ct.enableDamping;Ct.enableDamping=!1,Ct.update(),Ct.enableDamping=i}function ch(){const i=Cc();if(!i)return;const e=i.center.clone(),t=Mn.position.clone().sub(Ct.target);Ct.target.copy(e),Mn.position.copy(e).add(t),Ka()}function es(i="iso"){const e=Cc();if(!e)return;const{sphere:t,size:n,center:r}=e,s=window.matchMedia("(max-width: 900px)").matches,a=Math.max(t.radius,8),l=Er.degToRad(Mn.fov),d=2*Math.atan(Math.tan(l*.5)*Math.max(.4,Mn.aspect)),u=Math.min(l,d)*.5,h=s?2.45:1.75,c=Math.max(24,a/Math.sin(u)*h),o=r.clone();if(Ct.target.copy(o),i==="top")Mn.position.set(o.x,o.y+c,o.z+.01);else if(i==="front")Mn.position.set(o.x,o.y+Math.max(n.y,8)*.12,o.z+c);else if(i==="side")Mn.position.set(o.x+c,o.y+Math.max(n.y,8)*.12,o.z);else{const f=new O(-.23,.56,.8).normalize();Mn.position.copy(o).addScaledVector(f,c)}Ka()}function vd(i){const e=Cc();if(e){const r=Mn.position.clone().sub(Ct.target),s=Er.clamp(r.length()*i,Ct.minDistance,Ct.maxDistance);r.setLength(s),Ct.target.copy(e.center),Mn.position.copy(e.center).add(r),Ka();return}const t=Mn.position.clone().sub(Ct.target),n=Er.clamp(t.length()*i,Ct.minDistance,Ct.maxDistance);t.setLength(n),Mn.position.copy(Ct.target).add(t),Ka()}function Rc(){return R.creator.useCustomDiameter?Math.max(10,Math.min(32,Number(R.creator.customDiameterMm)||18.95)):ro(R.creator.usSize)}function Vx(){return Rc()*ta(R.creator.shrinkagePct)}function Pc(){const i=R.creator,e=Rc(),t=i.useCustomDiameter?`${e.toFixed(2)}mm`:`US${i.usSize}`,n=i.patternMode==="split_half"?"-half":i.patternMode==="split_pair"?"-splitpair":"",r=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"",s=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",a=i.profile==="signet"?`-${i.signetShape}`:"";return`ring-${i.profile}${a}-${t}${s}${n}${r}.stl`}function jt(i=!1){const e=R.creator,t=Rc(),n=Vx(),r=e.useCustomDiameter?ea(t):e.usSize;b.usSizeReadout.textContent=`US ${Ya(e.usSize)}`,b.convDiam.textContent=`${t.toFixed(2)} mm`,b.convEu.textContent=`${nx(t).toFixed(1)}`,b.convUk.textContent=rx(r),b.printedDiamBadge.textContent=`Print Ø ${n.toFixed(2)} mm`,b.shrinkageReadout.textContent=`${e.shrinkagePct.toFixed(1)}%`,b.bandWidthVal.textContent=`${e.bandWidthMm.toFixed(2)} mm`;const s=Math.max(1.8,e.bandWidthMm*(1-e.bottomTaperPct/100));b.bottomTaperVal.textContent=e.bottomTaperPct>0?`${e.bottomTaperPct.toFixed(0)}% (${s.toFixed(2)} mm)`:`0% (${e.bandWidthMm.toFixed(2)} mm)`,b.wallThickVal.textContent=`${e.wallThicknessMm.toFixed(1)} mm`,b.thinWallWarn.classList.toggle("hidden",e.wallThicknessMm>=1.5),b.comfortFitVal.textContent=`${e.comfortFitMm.toFixed(2)} mm`,b.edgeRoundVal.textContent=`${e.edgeRoundingMm.toFixed(2)} mm`,b.draftAngleVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,b.signetFaceWidthVal.textContent=`${e.signetFaceWidthMm.toFixed(1)} mm`,b.signetTopThickVal.textContent=`${e.signetTopThicknessMm.toFixed(1)} mm`,b.sprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,b.sprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,b.signetOptions.classList.toggle("hidden",e.profile!=="signet"),b.sprueOptions.classList.toggle("hidden",!e.includeSprue),b.creatorSprueDesc.textContent=sh[e.sprueStyle]||"",b.exportFilenamePreview.textContent=Pc();const a={full:"1-piece pattern pressed halfway into drag sand, then cope packed on top.",split_half:"Flat-backed half ring (Z = 0) — prints support-free on FDM. Print 2 copies to press cope & drag.",split_pair:"Both flat-backed halves side-by-side on Z = 0 — ready to slice & print with zero supports."};b.splitModeHint.textContent=a[e.patternMode];const l=e.patternMode!=="full",d=l?"flat":e.printOrientation;for(const u of b.orientationGroup.querySelectorAll(".seg-btn"))u.classList.toggle("active",u.dataset.orient===d),u.dataset.orient==="upright"&&(u.disabled=l);b.orientationHint.textContent=l?"Split halves always lie flat on their Z = 0 parting plane for support-free printing.":d==="upright"?e.includeSprue?"Flat pouring cup end of the sprue sits squarely on the build plate (Z = 0).":"Ring stands upright on the bottom shank (Z = 0).":"Ring lies flat on the build plate (Z = 0).",us&&us.dispose(),us=ux({profile:e.profile,innerDiameterMm:t,shrinkagePct:e.shrinkagePct,bandWidthMm:e.bandWidthMm,bottomTaperPct:e.bottomTaperPct,wallThicknessMm:e.wallThicknessMm,comfortFitMm:e.comfortFitMm,edgeRoundingMm:e.edgeRoundingMm,draftAngleDeg:e.draftAngleDeg,signetFaceWidthMm:Math.max(e.signetFaceWidthMm,e.bandWidthMm+1),signetTopThicknessMm:Math.max(e.signetTopThicknessMm,e.wallThicknessMm+.8),signetShape:e.signetShape,patternMode:e.patternMode,printOrientation:d,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm}),R.mode==="creator"&&(ar(!l&&d==="upright"?"y":"z"),Jt(i))}function Dc(){const i=R.pendant,e=i.bailStyle==="none"?"":`-${i.bailStyle}${i.bailRotate90?"-rot90":""}`,t=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",n=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"";return`pendant-${i.shape}-${i.profile}-${i.widthMm.toFixed(0)}x${i.heightMm.toFixed(0)}mm${e}${t}${n}.stl`}function sn(i=!1){const e=R.pendant;b.pendantWidthVal.textContent=`${e.widthMm.toFixed(1)} mm`,b.pendantHeightVal.textContent=`${e.heightMm.toFixed(1)} mm`,b.pendantThickVal.textContent=`${e.thicknessMm.toFixed(1)} mm`,b.pendantThinWarn.classList.toggle("hidden",e.thicknessMm>=2),b.pendantBevelVal.textContent=`${e.edgeBevelMm.toFixed(2)} mm`,b.pendantDraftVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,b.pendantBailHoleVal.textContent=`${e.bailHoleDiamMm.toFixed(1)} mm`,b.pendantBailSizeWrap.classList.toggle("hidden",e.bailStyle==="none"),b.pendantBailRotate90.checked=!!e.bailRotate90,b.pendantShrinkVal.textContent=`${e.shrinkagePct.toFixed(1)}%`,b.pendantSprueOptions.classList.toggle("hidden",!e.includeSprue),b.pendantSprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,b.pendantSprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,b.pendantFilenamePreview.textContent=Dc(),sr&&sr.dispose(),sr=mx({shape:e.shape,profile:e.profile,bailStyle:e.bailStyle,bailHoleDiamMm:e.bailHoleDiamMm,bailRotate90:e.bailRotate90,widthMm:e.widthMm,heightMm:e.heightMm,thicknessMm:e.thicknessMm,edgeBevelMm:e.edgeBevelMm,draftAngleDeg:e.draftAngleDeg,shrinkagePct:e.shrinkagePct,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm,printOrientation:e.printOrientation}),R.mode==="pendant"&&(ar(e.includeSprue&&e.printOrientation==="upright"?"y":"z"),Jt(i))}let Gx=1;async function xd(i){const e=Array.from(i).filter(t=>t.name.toLowerCase().endsWith(".stl"));if(e.length){for(const t of e)try{const n=await t.arrayBuffer();Ja(t.name,n,t.size)}catch(n){console.error("Failed to parse STL:",t.name,n),alert(`Could not read "${t.name}": ${n.message}`)}Mr("viewer")}}function Ja(i,e,t=e.byteLength){const n=Mx(e),r=so(n,"auto"),s=ao(n,r),a=`stl-${Gx++}`;R.viewer.files.push({id:a,name:i,geometry:n,sizeBytes:t,boreInfo:r,existingSprue:s}),R.viewer.activeFileId=a,oo(),Dr(),Lc()}function Hx(i){R.viewer.activeFileId=i,oo(),Dr(),Lc(),R.mode==="viewer"&&Jt(!0)}function Wx(i){var t;const e=R.viewer.files.findIndex(n=>n.id===i);e!==-1&&(R.viewer.files[e].geometry.dispose(),R.viewer.files.splice(e,1),R.viewer.activeFileId===i&&(R.viewer.activeFileId=((t=R.viewer.files[0])==null?void 0:t.id)||null,oo(),Dr()),Lc(),R.mode==="viewer"&&Jt(!0))}function Lc(){const i=R.viewer.files.length;b.loadedCountBadge.textContent=String(i),b.loadedCountBadge.classList.toggle("hidden",i===0),b.viewerExportBtn.disabled=!R.viewer.activeFileId,b.stlFileList.innerHTML="";for(const e of R.viewer.files){const t=document.createElement("li");t.className=`file-item${e.id===R.viewer.activeFileId?" active":""}`;const n=document.createElement("div");n.style.minWidth="0";const r=document.createElement("div");r.className="file-item-name",r.textContent=e.name,r.title=e.name;const s=Math.max(1,Math.round(e.sizeBytes/1024)),a=document.createElement("div");a.className="file-item-meta",a.textContent=`${s.toLocaleString()} KB`,n.append(r,a);const l=document.createElement("button");l.type="button",l.className="file-remove-btn",l.title="Remove from list",l.textContent="×",l.addEventListener("click",d=>{d.stopPropagation(),Wx(e.id)}),t.append(n,l),t.addEventListener("click",()=>Hx(e.id)),b.stlFileList.appendChild(t)}}function ar(i){R.viewport.pullAxis=i;for(const e of b.pullAxisGroup.querySelectorAll(".seg-btn"))e.classList.toggle("active",e.dataset.pull===i)}function Ic(i){var n;if(!i)return"z";if((n=i.boreInfo)!=null&&n.detected)return i.boreInfo.boreAxis;let e="z",t=1/0;for(const r of["z","y","x"]){const s=Zl(i.geometry,{pullAxis:r,singleSided:!1});s.undercutPct<t&&(t=s.undercutPct,e=r)}return e}function Qo(i){const e=Vn();if(!e)return;i(e.geometry),e.geometry.computeBoundingBox();const t=e.geometry.boundingBox,n=.5*(t.min.x+t.max.x),r=.5*(t.min.y+t.max.y);e.geometry.translate(-n,-r,-t.min.z),e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere(),e.geometry.computeVertexNormals(),e.boreInfo=so(e.geometry,"auto"),e.existingSprue=ao(e.geometry,e.boreInfo),R.viewer.deform.forcedBoreAxis="auto";for(const s of b.boreAxisGroup.querySelectorAll(".seg-btn"))s.classList.toggle("active",s.dataset.baxis==="auto");ar(Ic(e)),Qa(),Dr(),Js(),br(),Jt(!1)}function oo(){R.viewer.scaleFactor=1,b.viewerScaleSlider.value="100";const i=Vn(),e=R.viewer.deform;if(R.viewer.overrideSprueLock=!1,b.viewerSprueOverride.checked=!1,e.forcedBoreAxis="auto",e.sizeTouched=!1,e.shrinkPct=0,e.widthScalePct=100,e.wallDeltaMm=0,e.bottomTaperPct=0,e.flipTopBottom=!1,e.comfortFitMm=0,e.draftDeg=0,i){i.boreInfo=so(i.geometry,"auto"),i.existingSprue=ao(i.geometry,i.boreInfo),ar(Ic(i));const t=uh(ea(i.boreInfo.innerDiameterMm));e.targetUsSize=t,b.deformUsSize.value=String(t)}for(const t of b.boreAxisGroup.querySelectorAll(".seg-btn"))t.classList.toggle("active",t.dataset.baxis==="auto");b.deformShrinkPct.value="0",b.deformWidthPct.value="100",b.deformWallMm.value="0",b.deformTaperPct.value="0",b.deformFlipTop.checked=!1,b.deformComfortMm.value="0",b.deformDraftDeg.value="0",Qa(),Js(),br()}function Qa(){const i=Vn(),e=i==null?void 0:i.existingSprue,t=!!(e!=null&&e.detected),n=t&&!R.viewer.overrideSprueLock;b.viewerSprueDetectedBanner.classList.toggle("hidden",!t),t&&(b.viewerSprueDetectedMsg.textContent=R.viewer.overrideSprueLock?`${e.reason} (manual override enabled).`:`${e.reason} — adding an extra sprue is disabled.`),b.viewerIncludeSprue.disabled=n,b.viewerSprueToggleRow.classList.toggle("disabled",n),n&&(R.viewer.includeSprue=!1,b.viewerIncludeSprue.checked=!1,b.viewerSprueOptions.classList.add("hidden"))}function uh(i){const e=Math.round(i*4)/4;return Math.max(3,Math.min(15,e))}function br(){const i=R.viewer.scaleFactor*100;b.viewerScaleVal.textContent=`${i.toFixed(1)}%`;const e=Vn(),t=R.viewer.deform;if(!e)b.boreDetectedVal.textContent="—",b.deformUsVal.textContent="—";else{const r=e.boreInfo,s=ea(r.innerDiameterMm),a=r.boreAxis.toUpperCase();b.boreDetectedVal.textContent=r.detected?`Ø ${r.innerDiameterMm.toFixed(2)} mm · US ${Ya(s)} (${a})`:`No bore found (${a} fallback)`,b.boreDetectedVal.style.color=r.detected?"var(--good)":"var(--warn)";const l=oh(r);!t.sizeTouched&&t.shrinkPct===0?b.deformUsVal.textContent=`Original (${r.innerDiameterMm.toFixed(2)} mm)`:t.sizeTouched?b.deformUsVal.textContent=`US ${Ya(t.targetUsSize)} → Ø ${l.toFixed(2)} mm`:b.deformUsVal.textContent=`Ø ${l.toFixed(2)} mm (+${t.shrinkPct.toFixed(1)}%)`}b.deformShrinkVal.textContent=`${t.shrinkPct.toFixed(1)}%`,b.deformWidthVal.textContent=`${t.widthScalePct.toFixed(0)}%`;const n=t.wallDeltaMm>0?"+":"";b.deformWallVal.textContent=`${n}${t.wallDeltaMm.toFixed(2)} mm`,b.deformTaperVal.textContent=`${t.bottomTaperPct.toFixed(0)}%`,b.deformComfortVal.textContent=`${t.comfortFitMm.toFixed(2)} mm`,b.deformDraftVal.textContent=`${t.draftDeg.toFixed(1)}°`}const Md=new Qs,el=new ct;let Ga=null;function Fc(i){R.viewer.caliperActive=i,b.caliperToggleBtn.textContent=i?"Disable Caliper":"Enable Caliper",b.caliperToggleBtn.classList.toggle("btn-primary",i),b.caliperToggleBtn.classList.toggle("btn-secondary",!i),b.caliperBanner.classList.toggle("hidden",!i),b.viewport.style.cursor=i?"crosshair":"default"}function Dr(){var i,e;for(R.viewer.caliperPoints=[],R.viewer.lastCaliperMm=null;Ks.children.length;){const t=Ks.children.pop();(i=t.geometry)==null||i.dispose(),(e=t.material)==null||e.dispose()}b.caliperResult.classList.add("hidden")}function Xx(i){R.viewer.caliperPoints.length>=2&&Dr(),R.viewer.caliperPoints.push(i.clone());const e=new xc(.45,16,16),t=new hi({color:16762967,depthTest:!1}),n=new Ht(e,t);if(n.position.copy(i),n.renderOrder=999,Ks.add(n),R.viewer.caliperPoints.length===2){const[r,s]=R.viewer.caliperPoints,a=new Yt().setFromPoints([r,s]),l=new Ar({color:16762967,depthTest:!1}),d=new js(a,l);d.renderOrder=998,Ks.add(d);const u=r.distanceTo(s);if(R.viewer.lastCaliperMm=u,b.caliperDistMm.textContent=`${u.toFixed(2)} mm`,u>=12.5&&u<=26){const h=ea(u);b.caliperUsSize.textContent=`US ${Ya(h)}`}else b.caliperUsSize.textContent="n/a";b.caliperResult.classList.remove("hidden")}}Un.domElement.addEventListener("pointerdown",i=>{Ga={x:i.clientX,y:i.clientY}});Un.domElement.addEventListener("pointerup",i=>{if(!R.viewer.caliperActive||!An||!Ga||Math.hypot(i.clientX-Ga.x,i.clientY-Ga.y)>4)return;const t=Un.domElement.getBoundingClientRect();el.x=(i.clientX-t.left)/t.width*2-1,el.y=-((i.clientY-t.top)/t.height)*2+1,Md.setFromCamera(el,Mn);const n=Md.intersectObject(An,!1);n.length>0&&Xx(n[0].point)});window.addEventListener("keydown",i=>{i.key==="Escape"&&R.viewer.caliperActive&&Fc(!1)});function rs(i,e){var M,T,G,F;if(!i){b.activeSourceBadge.textContent="Empty",b.statX.textContent="—",b.statY.textContent="—",b.statZ.textContent="—",b.statVol.textContent="—",b.statTris.textContent="—",b.statNormals.textContent="—",b.weightTbody.innerHTML="",b.foundryChecklist.innerHTML='<li class="tip">Load an STL file or switch to Ring Pattern Creator to analyze geometry and metal weight.</li>';return}const t=Sx(i,e),n=R.mode==="creator"?"Ring Creator":R.mode==="pendant"?"Pendant Creator":((M=R.viewer.files.find(I=>I.id===R.viewer.activeFileId))==null?void 0:M.name)||"STL";b.activeSourceBadge.textContent=n,b.activeSourceBadge.title=n,b.statX.textContent=`${t.sizeX.toFixed(2)} mm`,b.statY.textContent=`${t.sizeY.toFixed(2)} mm`,b.statZ.textContent=`${t.sizeZ.toFixed(2)} mm`,b.statVol.textContent=`${t.volumeCm3.toFixed(3)} cm³`,b.statTris.textContent=t.triangleCount.toLocaleString(),b.statNormals.textContent=t.invertedNormals?"Check normals":"Outward ✓",b.statNormals.style.color=t.invertedNormals?"var(--warn)":"var(--good)";const r=R.flask.safeMarginMm,s=R.flask.shape==="round",a=Math.max(25,(Number(R.flask.lengthIn)||4.25)*25.4),l=Math.max(25,(Number(R.flask.widthIn)||2.75)*25.4),d=Math.max(25,(Number(R.flask.diameterIn)||2.5)*25.4),u=Math.max(a,l),h=Math.min(a,l),c=[t.sizeX,t.sizeY,t.sizeZ].sort((I,V)=>V-I),o=c[0],f=c[1];let p=o;if(s){i.computeBoundingBox();const I=i.boundingBox,V=[{idx:0,span:I.max.x-I.min.x,mid:.5*(I.min.x+I.max.x)},{idx:1,span:I.max.y-I.min.y,mid:.5*(I.min.y+I.max.y)},{idx:2,span:I.max.z-I.min.z,mid:.5*(I.min.z+I.max.z)}].sort((ie,re)=>re.span-ie.span),H=V[0],z=V[1],k=i.getAttribute("position");let Y=0;for(let ie=0;ie<k.count;ie++){const re=(k.array[ie*3+H.idx]-H.mid)*e,fe=(k.array[ie*3+z.idx]-z.mid)*e,Ee=re*re+fe*fe;Ee>Y&&(Y=Ee)}p=2*Math.sqrt(Y)}const x=s?p<=d:o<=u&&f<=h,g=s?p<=Math.max(0,d-r*2):o<=u-r*2&&f<=h-r*2;b.flaskFitBadge.classList.remove("good-pill","warn-pill","bad-pill"),g?(b.flaskFitBadge.textContent="Safe Fit ✓",b.flaskFitBadge.classList.add("good-pill")):x?(b.flaskFitBadge.textContent="Tight Wall",b.flaskFitBadge.classList.add("warn-pill")):(b.flaskFitBadge.textContent="Too Large!",b.flaskFitBadge.classList.add("bad-pill"));let m,y=0;if(typeof((T=i.userData)==null?void 0:T.pieceVolumeCm3)=="number")m=i.userData.pieceVolumeCm3,y=i.userData.sprueVolumeCm3||0;else{if(m=t.volumeCm3,R.mode==="viewer"&&R.viewer.scaleMode==="deform"&&R.viewer.deform.shrinkPct>0){const I=ta(R.viewer.deform.shrinkPct);m=t.volumeCm3/I}R.mode==="viewer"&&Bi&&(y=cs(Bi))}b.weightPieceCol&&(b.weightPieceCol.textContent=R.mode==="pendant"?"Pendant (g)":R.mode==="creator"?"Ring (g)":"Piece (g)"),b.weightNote&&(y>0?b.weightNote.innerHTML="Piece weight excludes sprue &amp; shrinkage. Melt includes your attached sprue + <strong>20%</strong> button head.":b.weightNote.innerHTML="Finished cast piece weight (excludes shrinkage). Melt adds <strong>+40%</strong> for sprue &amp; button head.");const E=R.mode==="pendant"?R.pendant.alloyId:R.mode==="creator"?R.creator.alloyId:null;b.weightTbody.innerHTML="";for(const I of sx){const V=m*I.densityGcm3,H=y>0?(m+y)*I.densityGcm3+V*.2:V*1.4,z=document.createElement("tr");E&&E===I.id&&(z.className="highlight"),z.innerHTML=`
      <td>${I.shortName}</td>
      <td class="num">${V.toFixed(1)} g</td>
      <td class="num">${H.toFixed(1)} g</td>
    `,b.weightTbody.appendChild(z)}const S=[];let C=R.viewport.pullAxis,A=!1;R.mode==="creator"?(C=R.creator.patternMode==="full"&&R.creator.printOrientation==="upright"?"y":"z",A=R.creator.patternMode!=="full"):R.mode==="pendant"&&(C=R.pendant.includeSprue&&R.pendant.printOrientation==="upright"?"y":"z",A=R.pendant.profile!=="double_sided"&&C==="z");const D=Zl(i,{pullAxis:C,singleSided:A});if(D.cleanRelease)S.push({cls:"ok",text:`Undercut audit: ${D.undercutPct.toFixed(1)}% along ${C.toUpperCase()} — clean sand pull ✓`});else{let I="";if(R.mode==="viewer"){let V=C,H=D.undercutPct;for(const z of["z","y","x"]){if(z===C)continue;const k=Zl(i,{pullAxis:z,singleSided:!1});k.undercutPct<H-1&&(H=k.undercutPct,V=z)}V!==C&&(I=` (${V.toUpperCase()} axis is cleaner at ${H.toFixed(1)}%)`)}S.push({cls:"warn",text:`Undercut audit: ${D.undercutPct.toFixed(1)}% overhang along ${C.toUpperCase()}${I} — inspect with “Draft Check” or rotate pull axis.`})}if(s?x?g?S.push({cls:"ok",text:`Fits inside your ${R.flask.diameterIn}" round flask (Ø ${d.toFixed(1)} mm) with ≥ ${r} mm safe sand wall clearance.`}):S.push({cls:"warn",text:`Fits inside your ${R.flask.diameterIn}" round flask (Ø ${d.toFixed(1)} mm), but leaves < ${r} mm of packed sand clearance near the wall.`}):S.push({cls:"warn",text:`Pattern span (Ø ${p.toFixed(1)} mm) exceeds your ${R.flask.diameterIn}" round flask interior (Ø ${d.toFixed(1)} mm).`}):x?g?S.push({cls:"ok",text:`Fits inside your ${R.flask.lengthIn}" × ${R.flask.widthIn}" flask with ≥ ${r} mm safe sand wall clearance.`}):S.push({cls:"warn",text:`Fits inside ${R.flask.lengthIn}" × ${R.flask.widthIn}" flask, but leaves < ${r} mm of packed sand clearance near the wall.`}):S.push({cls:"warn",text:`Pattern footprint (${o.toFixed(1)} × ${f.toFixed(1)} mm) exceeds your ${R.flask.lengthIn}" × ${R.flask.widthIn}" flask interior (${u.toFixed(1)} × ${h.toFixed(1)} mm).`}),R.mode==="creator"){const I=R.creator;I.wallThicknessMm<1.5?S.push({cls:"warn",text:`Wall thickness (${I.wallThicknessMm.toFixed(1)} mm) is thin for gravity sand casting. Aim for ≥ 1.8 mm so molten metal fills cleanly.`}):S.push({cls:"ok",text:`Wall thickness (${I.wallThicknessMm.toFixed(1)} mm) is solid for Delft clay / Petrobond flow.`}),I.draftAngleDeg>=1.5?S.push({cls:"ok",text:`Draft taper (${I.draftAngleDeg.toFixed(1)}°) helps pull the pattern out without tearing the central sand core.`}):S.push({cls:"warn",text:`Draft taper is ${I.draftAngleDeg.toFixed(1)}°. Adding 2–3° draft prevents vertical walls from dragging sand.`}),I.patternMode==="full"?S.push({cls:"tip",text:"Using an FDM printer? Try “Split Pair ×2” to print flat-backed halves with zero supports, then sand lightly before pressing."}):S.push({cls:"ok",text:"Flat-backed split pattern sits flush on Z = 0 — prints support-free and aligns cleanly on the flask parting line."}),I.shrinkagePct>0?S.push({cls:"ok",text:`Oversized +${I.shrinkagePct.toFixed(1)}% so the cooled metal ring finishes close to target size.`}):S.push({cls:"tip",text:"Shrinkage is 0%. Silver/gold/bronze typically shrink 1.5–2.0% when cooling."})}else if(R.mode==="pendant"){const I=R.pendant;I.thicknessMm<2?S.push({cls:"warn",text:`Thickness (${I.thicknessMm.toFixed(1)} mm) is thin for wide sand-cast pendants — aim for ≥ 2.4 mm to prevent cold shuts.`}):S.push({cls:"ok",text:`Thickness (${I.thicknessMm.toFixed(1)} mm) & ${I.draftAngleDeg.toFixed(1)}° draft are well suited for clean Delft clay impressions.`}),I.profile==="double_sided"?S.push({cls:"tip",text:"Double-Sided Pillow parts along the mid-plane — press halfway into drag sand, dust parting powder, then ram the cope."}):S.push({cls:"ok",text:"Flat-back pendant rests flush on Z = 0 — prints support-free and forms a clean 1-sided drag impression."}),I.bailStyle==="solid_tab"?S.push({cls:"ok",text:I.bailRotate90?"90° Rotated Solid Bail Tab avoids fragile horizontal sand cores — drill sideways for a direct chain pass-through after casting.":"Solid Bail Tab avoids fragile sand cores — simply drill your jump-ring hole after casting."}):I.bailStyle==="drilled_tab"&&I.bailRotate90&&S.push({cls:"warn",text:"90° Rotated Open Bail Hole runs horizontally (chain-through-side): great for lost-wax/resin casting, but creates an undercut hole in 2-part sand — switch to Solid Bail Tab and drill after casting for Delft clay."})}else{const I=Vn();if((G=I==null?void 0:I.existingSprue)!=null&&G.detected&&S.push({cls:"ok",text:`Existing pouring sprue detected (${I.existingSprue.reason}) — extra sprue disabled to prevent double-spruing.`}),R.viewer.includeSprue){const V=((F=b.viewerSprueStyle.selectedOptions[0])==null?void 0:F.textContent)||R.viewer.sprueStyle;S.push({cls:"ok",text:`${V} (${R.viewer.sprueDiameterMm.toFixed(2)} mm neck Ø, ${R.viewer.sprueLengthMm.toFixed(0)} mm long${R.viewer.includeVents?" + 2 air vents":""}) attached on ${R.viewer.sprueSide.toUpperCase()} side and included in STL export.`})}S.push({cls:"tip",text:"Click “Draft Check” in the bottom toolbar and switch Pull Axis (Z/Y/X) to spot red undercuts before pressing into sand."}),S.push({cls:"tip",text:"Tip: Use Cross-Section Slicer (Inspection Tools → Z/Y/X) to slice the STL open and confirm it is solid inside — some jeweler files have hollowed-out backs or thin walls (< 1.5 mm) made for lost-wax casting."}),Math.max(t.sizeX,t.sizeY,t.sizeZ)>90?S.push({cls:"warn",text:"Model exceeds 90 mm — check if it was exported in inches/meters or verify scale before slicing."}):Math.max(t.sizeX,t.sizeY,t.sizeZ)<5?S.push({cls:"warn",text:"Model is smaller than 5 mm — it may have been exported in cm or inches (try 2540% for inches → mm)."}):S.push({cls:"ok",text:`Dimensions (${t.sizeX.toFixed(1)} × ${t.sizeY.toFixed(1)} × ${t.sizeZ.toFixed(1)} mm) look right for millimeter-scale jewelry.`})}b.foundryChecklist.innerHTML=S.map(I=>`<li class="${I.cls}">${I.text}</li>`).join("")}function Mr(i){R.mode=i;const e=i==="creator",t=i==="pendant",n=i==="viewer";if(b.tabCreator.classList.toggle("active",e),b.tabPendant.classList.toggle("active",t),b.tabViewer.classList.toggle("active",n),b.tabCreator.setAttribute("aria-selected",String(e)),b.tabPendant.setAttribute("aria-selected",String(t)),b.tabViewer.setAttribute("aria-selected",String(n)),b.panelCreator.classList.toggle("hidden",!e),b.panelPendant.classList.toggle("hidden",!t),b.panelViewer.classList.toggle("hidden",!n),!n&&R.viewer.caliperActive&&Fc(!1),Dr(),t&&!sr&&sn(!1),b.headerExportBtn.textContent=e?"Export Ring STL":t?"Export Pendant STL":"Export STL",b.headerExportBtn.disabled=n&&!R.viewer.activeFileId,n){const r=Vn();r&&ar(Ic(r))}else e?ar(R.creator.patternMode==="full"&&R.creator.printOrientation==="upright"?"y":"z"):t&&ar(R.pendant.includeSprue&&R.pendant.printOrientation==="upright"?"y":"z");Jt(!1)}function $x(){var e;if(R.mode==="creator")return!!R.creator.includeSprue;if(R.mode==="pendant")return!!R.pendant.includeSprue;const i=Vn();return!!(R.viewer.includeSprue||(e=i==null?void 0:i.existingSprue)!=null&&e.detected)}function Fs(){b.noSprueModal.classList.add("hidden")}let tl=!1;async function ss(i,{scale:e=1,headerText:t}={}){const n=await Lx(i,{scale:e});try{const r=n.fused?1:e;return yx(n.geometry,{scale:r,headerText:t})}finally{n.fused&&n.geometry&&n.geometry!==i&&n.geometry.dispose()}}async function Us(i=!1){if(tl)return;const{geometry:e,scale:t}=is();if(e){if(!i&&!$x()){b.noSprueModal.classList.remove("hidden");return}tl=!0;try{if(R.mode==="creator"){const n=Pc(),r=await ss(e,{scale:1,headerText:`Ring Foundry Studio ${La} | ${n}`});Da(r,n)}else if(R.mode==="pendant"){const n=Dc(),r=await ss(e,{scale:1,headerText:`Ring Foundry Studio ${La} | ${n}`});Da(r,n)}else{const n=Vn(),r=((n==null?void 0:n.name)||"model.stl").replace(/\.stl$/i,"");let s="";if(R.viewer.scaleMode==="percent")Math.abs(t-1)>5e-4&&(s+=`-scale${(t*100).toFixed(1)}pct`);else{const d=R.viewer.deform;d.sizeTouched&&(s+=`-US${d.targetUsSize}`),d.shrinkPct>0&&(s+=`-shrink${d.shrinkPct.toFixed(1)}pct`),d.widthScalePct!==100&&(s+=`-w${d.widthScalePct}pct`),Math.abs(d.wallDeltaMm)>.01&&(s+=`-wall${d.wallDeltaMm>0?"+":""}${d.wallDeltaMm.toFixed(2)}`),d.bottomTaperPct>0&&(s+=`-taper${d.bottomTaperPct}pct`),d.draftDeg>0&&(s+=`-draft${d.draftDeg}deg`)}const a=R.viewer.includeSprue?`-sprue-${R.viewer.sprueStyle}${R.viewer.includeVents?"-vents":""}`:"",l=`${r}${s}${a}.stl`;if(R.viewer.includeSprue&&Bi){const d=e.clone();d.scale(t,t,t);const u=lr([d,Bi]);R.viewer.standOnSprueBase&&u.applyQuaternion(wc(R.viewer.sprueSide)),u.computeBoundingBox();const h=.5*(u.boundingBox.min.x+u.boundingBox.max.x),c=.5*(u.boundingBox.min.y+u.boundingBox.max.y);u.translate(-h,-c,-u.boundingBox.min.z);const o=await ss(u,{scale:1,headerText:`Ring Foundry Studio ${La} | ${l}`});d.dispose(),u.dispose(),Da(o,l)}else{const d=await ss(e,{scale:t,headerText:`Ring Foundry Studio ${La} | ${l}`});Da(d,l)}}}finally{tl=!1}}}function qx(){const i=q("app-version-badge"),e=[Jl];e.push(`commit ${rh}`),e.push(`built ${Fx}`);const t=`Ring Foundry Studio ${e.join(" • ")}`;i&&(i.textContent=Jl,i.title=t)}function Yx(){var u,h;qx(),b.customDiamToggle.checked=R.creator.useCustomDiameter,b.usSizeSlider.value=String(R.creator.usSize),b.shrinkageSlider.value=String(R.creator.shrinkagePct),b.bandWidth.value=String(R.creator.bandWidthMm),b.bottomTaper.value=String(R.creator.bottomTaperPct),b.wallThick.value=String(R.creator.wallThicknessMm),b.comfortFit.value=String(R.creator.comfortFitMm),b.edgeRound.value=String(R.creator.edgeRoundingMm),b.draftAngle.value=String(R.creator.draftAngleDeg),b.signetFaceWidth.value=String(R.creator.signetFaceWidthMm),b.signetTopThick.value=String(R.creator.signetTopThicknessMm),b.includeSprue.checked=R.creator.includeSprue,b.includeVents.checked=R.creator.includeVents,b.creatorSprueStyle.value=R.creator.sprueStyle,b.sprueDiam.value=String(R.creator.sprueDiameterMm),b.sprueLen.value=String(R.creator.sprueLengthMm),b.pendantWidth.value=String(R.pendant.widthMm),b.pendantHeight.value=String(R.pendant.heightMm),b.pendantThick.value=String(R.pendant.thicknessMm),b.pendantBevel.value=String(R.pendant.edgeBevelMm),b.pendantDraft.value=String(R.pendant.draftAngleDeg),b.pendantBailHole.value=String(R.pendant.bailHoleDiamMm),b.pendantBailRotate90.checked=R.pendant.bailRotate90,b.pendantShrinkSlider.value=String(R.pendant.shrinkagePct),b.pendantIncludeSprue.checked=R.pendant.includeSprue,b.pendantSprueStyle.value=R.pendant.sprueStyle,b.pendantSprueDiam.value=String(R.pendant.sprueDiameterMm),b.pendantSprueLen.value=String(R.pendant.sprueLengthMm),b.pendantSprueUpright.checked=R.pendant.printOrientation==="upright",b.pendantIncludeVents.checked=R.pendant.includeVents,b.showBoreGuide.checked=R.viewer.deform.showBoreGuide,b.viewerIncludeSprue.checked=R.viewer.includeSprue,b.viewerSprueOverride.checked=R.viewer.overrideSprueLock,b.viewerSprueStyle.value=R.viewer.sprueStyle,b.viewerSprueDiam.value=String(R.viewer.sprueDiameterMm),b.viewerSprueLen.value=String(R.viewer.sprueLengthMm),b.viewerSprueEmbed.value=String(R.viewer.sprueEmbedMm),b.viewerStandOnSprue.checked=R.viewer.standOnSprueBase,b.viewerIncludeVents.checked=R.viewer.includeVents,b.flaskLenIn.value=String(R.flask.lengthIn),b.flaskWidIn.value=String(R.flask.widthIn),b.flaskDiamIn.value=R.flask.diameterIn.toFixed(2);for(const c of b.flaskShapeGroup.querySelectorAll(".seg-btn"))c.classList.toggle("active",c.dataset.fshape===R.flask.shape);for(const c of Bs){const o=document.createElement("option");o.value=c.id,o.textContent=`${c.name} (${c.shrinkagePct.toFixed(1)}%)`,b.alloyPreset.appendChild(o),b.pendantAlloyPreset.appendChild(o.cloneNode(!0))}b.alloyPreset.value=R.creator.alloyId,b.pendantAlloyPreset.value=R.pendant.alloyId,b.alloyNote.textContent=((u=Bs.find(c=>c.id===R.creator.alloyId))==null?void 0:u.notes)||"";for(const c of od){const o=document.createElement("button");o.type="button",o.className=`profile-btn${c.id===R.creator.profile?" active":""}`,o.dataset.profile=c.id,o.textContent=c.name,o.addEventListener("click",()=>{R.creator.profile=c.id;for(const f of b.profileGrid.querySelectorAll(".profile-btn"))f.classList.toggle("active",f.dataset.profile===c.id);b.profileDesc.textContent=c.description,c.id==="tapered"&&R.creator.bottomTaperPct<10?(R.creator.bottomTaperPct=35,b.bottomTaper.value="35"):c.id==="comfort"&&R.creator.comfortFitMm<.25&&(R.creator.comfortFitMm=.45,b.comfortFit.value="0.45"),jt(!1)}),b.profileGrid.appendChild(o)}b.profileDesc.textContent=od[0].description;for(const c of ld){const o=document.createElement("button");o.type="button",o.className=`shape-btn${c.id===R.creator.signetShape?" active":""}`,o.dataset.shape=c.id,o.textContent=c.name,o.addEventListener("click",()=>{R.creator.signetShape=c.id;for(const f of b.signetShapeGrid.querySelectorAll(".shape-btn"))f.classList.toggle("active",f.dataset.shape===c.id);b.signetShapeDesc.textContent=c.description,jt(!1)}),b.signetShapeGrid.appendChild(o)}b.signetShapeDesc.textContent=ld[0].description;for(const c of ud){const o=document.createElement("button");o.type="button",o.className=`profile-btn${c.id===R.pendant.shape?" active":""}`,o.dataset.pshape=c.id,o.textContent=c.name,o.addEventListener("click",()=>{R.pendant.shape=c.id;for(const f of b.pendantShapeGrid.querySelectorAll(".profile-btn"))f.classList.toggle("active",f.dataset.pshape===c.id);if(b.pendantShapeDesc.textContent=c.description,c.id==="coin"&&Math.abs(R.pendant.widthMm-R.pendant.heightMm)>.5){const f=Math.round(.5*(R.pendant.widthMm+R.pendant.heightMm));R.pendant.widthMm=f,R.pendant.heightMm=f,b.pendantWidth.value=String(f),b.pendantHeight.value=String(f)}sn(!1)}),b.pendantShapeGrid.appendChild(o)}b.pendantShapeDesc.textContent=ud[0].description;for(const c of dd){const o=document.createElement("button");o.type="button",o.className=`profile-btn${c.id===R.pendant.profile?" active":""}`,o.dataset.pprof=c.id,o.textContent=c.name,o.addEventListener("click",()=>{R.pendant.profile=c.id;for(const f of b.pendantProfileGrid.querySelectorAll(".profile-btn"))f.classList.toggle("active",f.dataset.pprof===c.id);b.pendantProfileDesc.textContent=c.description,sn(!1)}),b.pendantProfileGrid.appendChild(o)}b.pendantProfileDesc.textContent=dd[0].description;for(const c of hd){const o=document.createElement("button");o.type="button",o.className=`seg-btn${c.id===R.pendant.bailStyle?" active":""}`,o.dataset.pbail=c.id,o.textContent=c.id==="solid_tab"?"Solid Tab":c.id==="drilled_tab"?"Drafted Hole":"None",o.addEventListener("click",()=>{R.pendant.bailStyle=c.id;for(const f of b.pendantBailGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f.dataset.pbail===c.id);b.pendantBailDesc.textContent=c.description,sn(!1)}),b.pendantBailGroup.appendChild(o)}b.pendantBailDesc.textContent=hd[0].description,b.mobileDrawerTabs.addEventListener("click",c=>{const o=c.target.closest("[data-mpanel]");if(!o)return;const f=o.dataset.mpanel==="specs";b.workspace.classList.toggle("mobile-show-specs",f);for(const p of b.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab")){const x=p===o;p.classList.toggle("active",x),p.setAttribute("aria-selected",String(x))}}),b.mobileExpand3dBtn.addEventListener("click",()=>{const c=b.workspace.classList.toggle("mobile-3d-expanded");b.mobileExpand3dBtn.textContent=c?"⤡ Controls":"⤢ Full 3D",requestAnimationFrame(()=>{Uc(),ch()})}),ks(),b.navLegendClose.addEventListener("click",()=>{ja=!0,ks()}),b.qnavHelp.addEventListener("click",()=>{ja=!1,ks()}),b.qnavZoomIn.addEventListener("click",()=>vd(.8)),b.qnavZoomOut.addEventListener("click",()=>vd(1.25)),b.qnavCenter.addEventListener("click",()=>es("iso")),b.qnavSpin.addEventListener("click",()=>{Ct.autoRotate=!Ct.autoRotate,b.qnavSpin.classList.toggle("active",Ct.autoRotate)});let i=0,e=null,t=null;Un.domElement.addEventListener("dblclick",()=>{R.viewer.caliperActive||es("iso")}),Un.domElement.addEventListener("touchstart",c=>{c.touches.length===1?t={x:c.touches[0].clientX,y:c.touches[0].clientY}:t=null},{passive:!0}),Un.domElement.addEventListener("touchend",c=>{if(R.viewer.caliperActive||c.touches.length>0||c.changedTouches.length!==1||!t)return;const o=c.changedTouches[0];if(Math.hypot(o.clientX-t.x,o.clientY-t.y)>16)return;const p=Date.now(),x=e?Math.hypot(o.clientX-e.x,o.clientY-e.y):0;p-i<340&&x<44?(c.preventDefault(),es("iso"),requestAnimationFrame(()=>es("iso")),i=0,e=null):(i=p,e={x:o.clientX,y:o.clientY})},{passive:!1}),b.tabCreator.addEventListener("click",()=>Mr("creator")),b.tabPendant.addEventListener("click",()=>Mr("pendant")),b.tabViewer.addEventListener("click",()=>Mr("viewer"));const n=c=>{var o;(o=c.target.files)!=null&&o.length&&(xd(c.target.files),c.target.value="")};b.globalStlInput.addEventListener("change",n),b.viewerStlInput.addEventListener("change",n),b.emptyStlInput.addEventListener("change",n);let r=0;if(window.addEventListener("dragenter",c=>{c.preventDefault(),r++,b.dragOverlay.classList.remove("hidden"),b.stlDropBox.classList.add("drag-active")}),window.addEventListener("dragover",c=>{c.preventDefault()}),window.addEventListener("dragleave",c=>{c.preventDefault(),r=Math.max(0,r-1),r===0&&(b.dragOverlay.classList.add("hidden"),b.stlDropBox.classList.remove("drag-active"))}),window.addEventListener("drop",c=>{var o,f;c.preventDefault(),r=0,b.dragOverlay.classList.add("hidden"),b.stlDropBox.classList.remove("drag-active"),(f=(o=c.dataTransfer)==null?void 0:o.files)!=null&&f.length&&xd(c.dataTransfer.files)}),b.customDiamToggle.addEventListener("change",()=>{if(R.creator.useCustomDiameter=b.customDiamToggle.checked,b.usSizeControls.classList.toggle("hidden",R.creator.useCustomDiameter),b.customDiamControls.classList.toggle("hidden",!R.creator.useCustomDiameter),R.creator.useCustomDiameter){const c=ro(R.creator.usSize);R.creator.customDiameterMm=Number(c.toFixed(2)),b.customDiamInput.value=c.toFixed(2)}jt(!1)}),b.usSizeSlider.addEventListener("input",()=>{R.creator.usSize=parseFloat(b.usSizeSlider.value),jt(!1)}),b.customDiamInput.addEventListener("input",()=>{R.creator.customDiameterMm=parseFloat(b.customDiamInput.value)||18.95,jt(!1)}),b.alloyPreset.addEventListener("change",()=>{const c=Bs.find(o=>o.id===b.alloyPreset.value);c&&(R.creator.alloyId=c.id,R.creator.shrinkagePct=c.shrinkagePct,b.shrinkageSlider.value=String(c.shrinkagePct),b.alloyNote.textContent=c.notes,jt(!1))}),b.shrinkageSlider.addEventListener("input",()=>{R.creator.shrinkagePct=parseFloat(b.shrinkageSlider.value),jt(!1)}),b.signetFaceWidth.addEventListener("input",()=>{R.creator.signetFaceWidthMm=parseFloat(b.signetFaceWidth.value),jt(!1)}),b.signetTopThick.addEventListener("input",()=>{R.creator.signetTopThicknessMm=parseFloat(b.signetTopThick.value),jt(!1)}),b.bandWidth.addEventListener("input",()=>{R.creator.bandWidthMm=parseFloat(b.bandWidth.value),jt(!1)}),b.bottomTaper.addEventListener("input",()=>{R.creator.bottomTaperPct=parseFloat(b.bottomTaper.value),jt(!1)}),b.wallThick.addEventListener("input",()=>{R.creator.wallThicknessMm=parseFloat(b.wallThick.value),jt(!1)}),b.comfortFit.addEventListener("input",()=>{R.creator.comfortFitMm=parseFloat(b.comfortFit.value),jt(!1)}),b.edgeRound.addEventListener("input",()=>{R.creator.edgeRoundingMm=parseFloat(b.edgeRound.value),jt(!1)}),b.draftAngle.addEventListener("input",()=>{R.creator.draftAngleDeg=parseFloat(b.draftAngle.value),jt(!1)}),b.resetDimsBtn.addEventListener("click",()=>{Object.assign(R.creator,_r),b.bandWidth.value=String(_r.bandWidthMm),b.bottomTaper.value=String(_r.bottomTaperPct),b.wallThick.value=String(_r.wallThicknessMm),b.comfortFit.value=String(_r.comfortFitMm),b.edgeRound.value=String(_r.edgeRoundingMm),b.draftAngle.value=String(_r.draftAngleDeg),jt(!1)}),b.patternModeGroup.addEventListener("click",c=>{const o=c.target.closest("[data-mode]");if(o){R.creator.patternMode=o.dataset.mode;for(const f of b.patternModeGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===o);jt(!0)}}),b.orientationGroup.addEventListener("click",c=>{const o=c.target.closest("[data-orient]");!o||o.disabled||(R.creator.printOrientation=o.dataset.orient,jt(!0))}),b.includeSprue.addEventListener("change",()=>{R.creator.includeSprue=b.includeSprue.checked,R.creator.patternMode==="full"&&(R.creator.printOrientation=R.creator.includeSprue?"upright":"flat"),jt(!0)}),b.creatorSprueStyle.addEventListener("change",()=>{R.creator.sprueStyle=b.creatorSprueStyle.value,jt(!1)}),b.includeVents.addEventListener("change",()=>{R.creator.includeVents=b.includeVents.checked,jt(!1)}),b.sprueDiam.addEventListener("input",()=>{R.creator.sprueDiameterMm=parseFloat(b.sprueDiam.value),jt(!1)}),b.sprueLen.addEventListener("input",()=>{R.creator.sprueLengthMm=parseFloat(b.sprueLen.value),jt(!1)}),b.headerExportBtn.addEventListener("click",()=>Us(!1)),b.creatorExportBtn.addEventListener("click",()=>Us(!1)),b.pendantExportBtn.addEventListener("click",()=>Us(!1)),b.viewerExportBtn.addEventListener("click",()=>Us(!1)),b.noSprueExportAnywayBtn.addEventListener("click",()=>{Fs(),Us(!0)}),b.noSprueCancelBtn.addEventListener("click",Fs),b.noSprueModal.addEventListener("click",c=>{c.target===b.noSprueModal&&Fs()}),window.addEventListener("keydown",c=>{c.key==="Escape"&&(b.noSprueModal.classList.contains("hidden")||Fs(),b.channelSwitchModal&&!b.channelSwitchModal.classList.contains("hidden")&&b.channelSwitchModal.classList.add("hidden"))}),b.channelSwitchModal){const c=()=>b.channelSwitchModal.classList.add("hidden");for(const o of document.querySelectorAll("a.channel-toggle"))o.addEventListener("click",f=>{f.preventDefault(),b.channelSwitchModal.classList.remove("hidden")});(h=b.channelCancelBtn)==null||h.addEventListener("click",c),b.channelSwitchModal.addEventListener("click",o=>{o.target===b.channelSwitchModal&&c()})}b.noSprueAddBtn.addEventListener("click",()=>{Fs(),b.workspace.classList.remove("mobile-show-specs");for(const c of b.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab"))c.classList.toggle("active",c.dataset.mpanel==="controls");R.mode==="creator"?(R.creator.includeSprue=!0,b.includeSprue.checked=!0,R.creator.patternMode==="full"&&(R.creator.printOrientation="upright"),jt(!1),b.includeSprue.scrollIntoView({behavior:"smooth",block:"center"})):R.mode==="pendant"?(R.pendant.includeSprue=!0,b.pendantIncludeSprue.checked=!0,sn(!1),b.pendantIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"})):R.mode==="viewer"&&!b.viewerIncludeSprue.disabled&&(R.viewer.includeSprue=!0,b.viewerIncludeSprue.checked=!0,b.viewerSprueOptions.classList.remove("hidden"),Jt(!1),b.viewerIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"}))});const s=async()=>{if(!us)return;const c=Pc(),o=await ss(us,{scale:1});Ja(c,o,o.byteLength),Mr("viewer")};b.sendToViewerBtn.addEventListener("click",s),b.loadPatternIntoViewer.addEventListener("click",s),b.pendantToViewerBtn.addEventListener("click",async()=>{if(sr||sn(!1),!sr)return;const c=Dc(),o=await ss(sr,{scale:1});Ja(c,o,o.byteLength),Mr("viewer")}),b.pendantBailHole.addEventListener("input",()=>{R.pendant.bailHoleDiamMm=parseFloat(b.pendantBailHole.value),sn(!1)}),b.pendantBailRotate90.addEventListener("change",()=>{R.pendant.bailRotate90=b.pendantBailRotate90.checked,sn(!1)}),b.pendantWidth.addEventListener("input",()=>{R.pendant.widthMm=parseFloat(b.pendantWidth.value),R.pendant.shape==="coin"&&(R.pendant.heightMm=R.pendant.widthMm,b.pendantHeight.value=String(R.pendant.heightMm)),sn(!1)}),b.pendantHeight.addEventListener("input",()=>{R.pendant.heightMm=parseFloat(b.pendantHeight.value),R.pendant.shape==="coin"&&(R.pendant.widthMm=R.pendant.heightMm,b.pendantWidth.value=String(R.pendant.widthMm)),sn(!1)}),b.pendantThick.addEventListener("input",()=>{R.pendant.thicknessMm=parseFloat(b.pendantThick.value),sn(!1)}),b.pendantBevel.addEventListener("input",()=>{R.pendant.edgeBevelMm=parseFloat(b.pendantBevel.value),sn(!1)}),b.pendantDraft.addEventListener("input",()=>{R.pendant.draftAngleDeg=parseFloat(b.pendantDraft.value),sn(!1)}),b.pendantResetDimsBtn.addEventListener("click",()=>{Object.assign(R.pendant,Kr),b.pendantWidth.value=String(Kr.widthMm),b.pendantHeight.value=String(Kr.heightMm),b.pendantThick.value=String(Kr.thicknessMm),b.pendantBevel.value=String(Kr.edgeBevelMm),b.pendantDraft.value=String(Kr.draftAngleDeg),sn(!1)}),b.pendantAlloyPreset.addEventListener("change",()=>{const c=Bs.find(o=>o.id===b.pendantAlloyPreset.value);c&&(R.pendant.alloyId=c.id,R.pendant.shrinkagePct=c.shrinkagePct,b.pendantShrinkSlider.value=String(c.shrinkagePct),sn(!1))}),b.pendantShrinkSlider.addEventListener("input",()=>{R.pendant.shrinkagePct=parseFloat(b.pendantShrinkSlider.value),sn(!1)}),b.pendantIncludeSprue.addEventListener("change",()=>{R.pendant.includeSprue=b.pendantIncludeSprue.checked,sn(!0)}),b.pendantSprueStyle.addEventListener("change",()=>{R.pendant.sprueStyle=b.pendantSprueStyle.value,sn(!1)}),b.pendantSprueDiam.addEventListener("input",()=>{R.pendant.sprueDiameterMm=parseFloat(b.pendantSprueDiam.value),sn(!1)}),b.pendantSprueLen.addEventListener("input",()=>{R.pendant.sprueLengthMm=parseFloat(b.pendantSprueLen.value),sn(!1)}),b.pendantSprueUpright.addEventListener("change",()=>{R.pendant.printOrientation=b.pendantSprueUpright.checked?"upright":"flat",sn(!0)}),b.pendantIncludeVents.addEventListener("change",()=>{R.pendant.includeVents=b.pendantIncludeVents.checked,sn(!1)});const a=()=>{R.flask.lengthIn=Math.max(1.5,parseFloat(b.flaskLenIn.value)||4.25),R.flask.widthIn=Math.max(1.5,parseFloat(b.flaskWidIn.value)||2.75),R.flask.diameterIn=Math.max(1.25,parseFloat(b.flaskDiamIn.value)||2.5),Va();const{geometry:c,scale:o}=is();c&&rs(c,o)};b.flaskShapeGroup.addEventListener("click",c=>{const o=c.target.closest("[data-fshape]");if(!o)return;R.flask.shape=o.dataset.fshape;for(const x of b.flaskShapeGroup.querySelectorAll(".seg-btn"))x.classList.toggle("active",x===o);Va();const{geometry:f,scale:p}=is();f&&rs(f,p)}),b.flaskLenIn.addEventListener("input",a),b.flaskWidIn.addEventListener("input",a),b.flaskDiamIn.addEventListener("input",a),b.flaskRotateBtn.addEventListener("click",()=>{R.flask.rotated=!R.flask.rotated,Va();const{geometry:c,scale:o}=is();c&&rs(c,o)}),b.caliperToggleBtn.addEventListener("click",()=>{Fc(!R.viewer.caliperActive)}),b.caliperClearBtn.addEventListener("click",Dr),b.clipAxisGroup.addEventListener("click",c=>{const o=c.target.closest("[data-axis]");if(o){R.viewer.clipAxis=o.dataset.axis;for(const f of b.clipAxisGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===o);b.clipSliderWrap.classList.toggle("hidden",R.viewer.clipAxis==="off"),Ql()}}),b.clipSlider.addEventListener("input",()=>{const c=parseFloat(b.clipSlider.value);R.viewer.clipFraction=c/100,b.clipVal.textContent=`${c.toFixed(0)}%`,Ql()}),b.viewerRotateGroup.addEventListener("click",c=>{const o=c.target.closest("[data-rot]");if(!o)return;const f=o.dataset.rot;Qo(p=>{f==="x"?p.rotateX(Math.PI/2):f==="y"?p.rotateY(Math.PI/2):p.rotateZ(Math.PI/2)})}),b.viewerLayFlatBtn.addEventListener("click",()=>{var f;const c=Vn();if(!c)return;const o=((f=c.boreInfo)==null?void 0:f.boreAxis)||"z";o!=="z"&&Qo(p=>{o==="y"?p.rotateX(-Math.PI/2):o==="x"&&p.rotateY(Math.PI/2)})}),b.viewerStandUpBtn.addEventListener("click",()=>{var f;const c=Vn();if(!c)return;const o=((f=c.boreInfo)==null?void 0:f.boreAxis)||"z";o!=="y"&&Qo(p=>{o==="z"?p.rotateX(Math.PI/2):o==="x"&&p.rotateZ(Math.PI/2)})});const l=()=>{Js(),br(),R.mode==="viewer"&&Jt(!1)};b.viewerResetAdjBtn.addEventListener("click",()=>{oo(),R.mode==="viewer"&&Jt(!1)}),b.scaleModeGroup.addEventListener("click",c=>{const o=c.target.closest("[data-smode]");if(!o)return;R.viewer.scaleMode=o.dataset.smode;for(const p of b.scaleModeGroup.querySelectorAll(".seg-btn"))p.classList.toggle("active",p===o);const f=R.viewer.scaleMode==="deform";b.scaleDeformPanel.classList.toggle("hidden",!f),b.scalePercentPanel.classList.toggle("hidden",f),f&&Js(),br(),R.mode==="viewer"&&Jt(!1)}),b.boreAxisGroup.addEventListener("click",c=>{const o=c.target.closest("[data-baxis]");if(!o)return;R.viewer.deform.forcedBoreAxis=o.dataset.baxis;for(const p of b.boreAxisGroup.querySelectorAll(".seg-btn"))p.classList.toggle("active",p===o);const f=Vn();if(f){if(f.boreInfo=so(f.geometry,R.viewer.deform.forcedBoreAxis),f.existingSprue=ao(f.geometry,f.boreInfo),Qa(),!R.viewer.deform.sizeTouched){const p=uh(ea(f.boreInfo.innerDiameterMm));R.viewer.deform.targetUsSize=p,b.deformUsSize.value=String(p)}l()}}),b.showBoreGuide.addEventListener("change",()=>{R.viewer.deform.showBoreGuide=b.showBoreGuide.checked,R.mode==="viewer"&&Jt(!1)}),b.deformUsSize.addEventListener("input",()=>{R.viewer.deform.sizeTouched=!0,R.viewer.deform.targetUsSize=parseFloat(b.deformUsSize.value),l()}),b.deformShrinkPct.addEventListener("input",()=>{R.viewer.deform.shrinkPct=parseFloat(b.deformShrinkPct.value),l()}),document.querySelectorAll("[data-deform-shrink]").forEach(c=>{c.addEventListener("click",()=>{const o=parseFloat(c.dataset.deformShrink);b.deformShrinkPct.value=String(o),R.viewer.deform.shrinkPct=o,l()})}),b.deformWidthPct.addEventListener("input",()=>{R.viewer.deform.widthScalePct=parseFloat(b.deformWidthPct.value),l()}),b.deformWallMm.addEventListener("input",()=>{R.viewer.deform.wallDeltaMm=parseFloat(b.deformWallMm.value),l()}),b.deformTaperPct.addEventListener("input",()=>{R.viewer.deform.bottomTaperPct=parseFloat(b.deformTaperPct.value),l()}),b.deformFlipTop.addEventListener("change",()=>{R.viewer.deform.flipTopBottom=b.deformFlipTop.checked,l()}),b.deformComfortMm.addEventListener("input",()=>{R.viewer.deform.comfortFitMm=parseFloat(b.deformComfortMm.value),l()}),b.deformDraftDeg.addEventListener("input",()=>{R.viewer.deform.draftDeg=parseFloat(b.deformDraftDeg.value),l()}),b.viewerScaleSlider.addEventListener("input",()=>{R.viewer.scaleFactor=parseFloat(b.viewerScaleSlider.value)/100,br(),R.mode==="viewer"&&Jt(!1)}),document.querySelectorAll("[data-quick-scale]").forEach(c=>{c.addEventListener("click",()=>{const o=parseFloat(c.dataset.quickScale);b.viewerScaleSlider.value=String(o),R.viewer.scaleFactor=o/100,br(),R.mode==="viewer"&&Jt(!1)})});const d=()=>{b.viewerSprueOptions.classList.toggle("hidden",!R.viewer.includeSprue),b.viewerSprueDesc.textContent=sh[R.viewer.sprueStyle]||"",b.viewerSprueDiamVal.textContent=`${R.viewer.sprueDiameterMm.toFixed(2)} mm`,b.viewerSprueLenVal.textContent=`${R.viewer.sprueLengthMm.toFixed(0)} mm`,b.viewerSprueEmbedVal.textContent=`${R.viewer.sprueEmbedMm.toFixed(1)} mm`};d(),b.viewerSprueOverride.addEventListener("change",()=>{R.viewer.overrideSprueLock=b.viewerSprueOverride.checked,Qa(),R.mode==="viewer"&&Jt(!1)}),b.viewerIncludeSprue.addEventListener("change",()=>{b.viewerIncludeSprue.disabled||(R.viewer.includeSprue=b.viewerIncludeSprue.checked,d(),R.mode==="viewer"&&Jt(!1))}),b.viewerSprueStyle.addEventListener("change",()=>{R.viewer.sprueStyle=b.viewerSprueStyle.value,d(),R.mode==="viewer"&&Jt(!1)}),b.viewerSprueSideGroup.addEventListener("click",c=>{const o=c.target.closest("[data-side]");if(o){R.viewer.sprueSide=o.dataset.side;for(const f of b.viewerSprueSideGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===o);R.mode==="viewer"&&Jt(!0)}}),b.viewerSprueDiam.addEventListener("input",()=>{R.viewer.sprueDiameterMm=parseFloat(b.viewerSprueDiam.value),d(),R.mode==="viewer"&&Jt(!1)}),b.viewerSprueLen.addEventListener("input",()=>{R.viewer.sprueLengthMm=parseFloat(b.viewerSprueLen.value),d(),R.mode==="viewer"&&Jt(!1)}),b.viewerSprueEmbed.addEventListener("input",()=>{R.viewer.sprueEmbedMm=parseFloat(b.viewerSprueEmbed.value),d(),R.mode==="viewer"&&Jt(!1)}),b.viewerStandOnSprue.addEventListener("change",()=>{R.viewer.standOnSprueBase=b.viewerStandOnSprue.checked,R.mode==="viewer"&&Jt(!0)}),b.viewerIncludeVents.addEventListener("change",()=>{R.viewer.includeVents=b.viewerIncludeVents.checked,R.mode==="viewer"&&Jt(!1)}),b.materialGroup.addEventListener("click",c=>{const o=c.target.closest("[data-mat]");if(!o)return;R.viewport.materialPreset=o.dataset.mat;for(const p of b.materialGroup.querySelectorAll(".tb-btn"))p.classList.toggle("active",p===o);const f=R.viewport.materialPreset==="draft";b.draftLegend.classList.toggle("hidden",!f),ks(),Jt(!1)}),b.pullAxisGroup.addEventListener("click",c=>{const o=c.target.closest("[data-pull]");if(!o)return;ar(o.dataset.pull);const{geometry:f,scale:p}=is();f&&(lh(f,p),rs(f,p))}),b.toggleWireframe.addEventListener("click",()=>{R.viewport.wireframe=!R.viewport.wireframe,b.toggleWireframe.classList.toggle("active",R.viewport.wireframe),Jt(!1)}),b.toggleParting.addEventListener("click",()=>{R.viewport.showPartingPlane=!R.viewport.showPartingPlane,b.toggleParting.classList.toggle("active",R.viewport.showPartingPlane),si.visible=R.viewport.showPartingPlane}),b.toggleFlask.addEventListener("click",()=>{R.flask.showFlask=!R.flask.showFlask,b.toggleFlask.classList.toggle("active",R.flask.showFlask),ri.visible=R.flask.showFlask}),b.toggleGrid.addEventListener("click",()=>{R.viewport.showGrid=!R.viewport.showGrid,b.toggleGrid.classList.toggle("active",R.viewport.showGrid),Ac.visible=R.viewport.showGrid}),b.cameraGroup.addEventListener("click",c=>{const o=c.target.closest("[data-cam]");o&&es(o.dataset.cam)})}async function jx(){const i=window.location.hostname;if(!(i!=="127.0.0.1"&&i!=="localhost"))try{const e=await fetch("/api/preloaded");if(!e.ok)return;const t=await e.json();if(!Array.isArray(t)||t.length===0)return;for(const n of t){const r=await fetch(`/api/preloaded/${n.index}`);if(!r.ok)continue;const s=await r.arrayBuffer();Ja(n.name,s,s.byteLength)}R.viewer.files.length>0&&Mr("viewer")}catch{}}function Uc(){const i=b.viewport.clientWidth,e=b.viewport.clientHeight;i===0||e===0||(Mn.aspect=i/e,Mn.updateProjectionMatrix(),Un.setSize(i,e,!0),ks())}const Zx=new ResizeObserver(Uc);Zx.observe(b.viewport);function dh(){requestAnimationFrame(dh),Ct.update(),Un.render(ei,Mn)}Yx();Va();br();Uc();jt(!0);dh();jx();setTimeout(()=>ih().catch(()=>{}),800);
