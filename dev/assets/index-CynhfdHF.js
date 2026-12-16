(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ml="183",ys={ROTATE:0,DOLLY:1,PAN:2},bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wu=0,ac=1,Xu=2,ta=1,qu=2,Qs=3,Mi=0,jt=1,vt=2,ni=0,ws=1,oc=2,lc=3,cc=4,Yu=5,Di=100,$u=101,Zu=102,ju=103,Ku=104,Ju=200,Qu=201,ed=202,td=203,So=204,yo=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,hd=214,wo=0,Eo=1,To=2,As=3,Ao=4,Co=5,Ro=6,Po=7,Sl=0,ud=1,dd=2,Bn=0,zh=1,kh=2,Vh=3,yl=4,Gh=5,Hh=6,Wh=7,Xh=300,Vi=301,Cs=302,Da=303,Ia=304,ya=306,Lo=1e3,ei=1001,Do=1002,kt=1003,fd=1004,wr=1005,qt=1006,Fa=1007,Ui=1008,dn=1009,qh=1010,Yh=1011,ur=1012,wl=1013,Vn=1014,Rn=1015,si=1016,El=1017,Tl=1018,dr=1020,$h=35902,Zh=35899,jh=1021,Kh=1022,Pn=1023,ri=1026,Ni=1027,Al=1028,Cl=1029,Rs=1030,Rl=1031,Pl=1033,na=33776,ia=33777,sa=33778,ra=33779,Io=35840,Fo=35841,Uo=35842,No=35843,Oo=36196,Bo=37492,zo=37496,ko=37488,Vo=37489,Go=37490,Ho=37491,Wo=37808,Xo=37809,qo=37810,Yo=37811,$o=37812,Zo=37813,jo=37814,Ko=37815,Jo=37816,Qo=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,rl=36494,al=36495,ol=36283,ll=36284,cl=36285,hl=36286,pd=3200,Ll=0,md=1,gi="",hn="srgb",Ps="srgb-linear",ua="linear",ut="srgb",Ki=7680,hc=519,gd=512,xd=513,bd=514,Dl=515,_d=516,vd=517,Il=518,Md=519,uc=35044,dc="300 es",On=2e3,fr=2001;function Sd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){const i=da("canvas");return i.style.display="block",i}const fc={};function pc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Jh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fa(...i){const e=i.join(" ");e in fc||(fc[e]=!0,We(...i))}function wd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ed={[wo]:Eo,[To]:Ro,[Ao]:Po,[As]:Co,[Eo]:wo,[Ro]:To,[Po]:Ao,[Co]:As};class Wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mc=1234567;const sr=Math.PI/180,pr=180/Math.PI;function Xi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Fl(i,e){return(i%e+e)%e}function Td(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ad(i,e,t){return i!==e?(t-i)/(e-i):0}function rr(i,e,t){return(1-t)*i+t*e}function Cd(i,e,t,n){return rr(i,e,1-Math.exp(-t*n))}function Rd(i,e=1){return e-Math.abs(Fl(i,e*2)-e)}function Pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Id(i,e){return i+Math.random()*(e-i)}function Fd(i){return i*(.5-Math.random())}function Ud(i){i!==void 0&&(mc=i);let e=mc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nd(i){return i*sr}function Od(i){return i*pr}function Bd(i){return(i&i-1)===0&&i!==0}function zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),h=r((e+n)/2),f=a((e+n)/2),u=r((e-n)/2),l=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*f,c*u,c*l,o*h);break;case"YZY":i.set(c*l,o*f,c*u,o*h);break;case"ZXZ":i.set(c*u,c*l,o*f,o*h);break;case"XZX":i.set(o*f,c*m,c*d,o*h);break;case"YXY":i.set(c*d,o*f,c*m,o*h);break;case"ZYZ":i.set(c*m,c*d,o*f,o*h);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ms(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ki={DEG2RAD:sr,RAD2DEG:pr,generateUUID:Xi,clamp:Qe,euclideanModulo:Fl,mapLinear:Td,inverseLerp:Ad,lerp:rr,damp:Cd,pingpong:Rd,smoothstep:Pd,smootherstep:Ld,randInt:Dd,randFloat:Id,randFloatSpread:Fd,seededRandom:Ud,degToRad:Nd,radToDeg:Od,isPowerOfTwo:Bd,ceilPowerOfTwo:zd,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Vd,normalize:Yt,denormalize:ms};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],u=n[s+3],l=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||c!==l||h!==d||f!==m){let g=c*l+h*d+f*m+u*x;g<0&&(l=-l,d=-d,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){const M=Math.acos(g),S=Math.sin(M);p=Math.sin(p*M)/S,o=Math.sin(o*M)/S,c=c*p+l*o,h=h*p+d*o,f=f*p+m*o,u=u*p+x*o}else{c=c*p+l*o,h=h*p+d*o,f=f*p+m*o,u=u*p+x*o;const M=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=M,h*=M,f*=M,u*=M}}e[t]=c,e[t+1]=h,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a],l=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+f*u+c*d-h*l,e[t+1]=c*m+f*l+h*u-o*d,e[t+2]=h*m+f*d+o*l-c*u,e[t+3]=f*m-o*u-c*l-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),u=o(r/2),l=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=l*f*u+h*d*m,this._y=h*d*u-l*f*m,this._z=h*f*m+l*d*u,this._w=h*f*u-l*d*m;break;case"YXZ":this._x=l*f*u+h*d*m,this._y=h*d*u-l*f*m,this._z=h*f*m-l*d*u,this._w=h*f*u+l*d*m;break;case"ZXY":this._x=l*f*u-h*d*m,this._y=h*d*u+l*f*m,this._z=h*f*m+l*d*u,this._w=h*f*u-l*d*m;break;case"ZYX":this._x=l*f*u-h*d*m,this._y=h*d*u+l*f*m,this._z=h*f*m-l*d*u,this._w=h*f*u+l*d*m;break;case"YZX":this._x=l*f*u+h*d*m,this._y=h*d*u+l*f*m,this._z=h*f*m-l*d*u,this._w=h*f*u-l*d*m;break;case"XZY":this._x=l*f*u-h*d*m,this._y=h*d*u-l*f*m,this._z=h*f*m+l*d*u,this._w=h*f*u+l*d*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],f=t[6],u=t[10],l=n+o+u;if(l>0){const d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,f=t._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const h=Math.acos(o),f=Math.sin(h);c=Math.sin(c*h)/f,t=Math.sin(t*h)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*n),f=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*h+a*u-o*f,this.y=n+c*f+o*h-r*u,this.z=s+c*u+r*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ua.copy(this).projectOnVector(e),this.sub(Ua)}reflect(e){return this.sub(Ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new L,gc=new Gn;class Ke{constructor(e,t,n,s,r,a,o,c,h){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h)}set(e,t,n,s,r,a,o,c,h){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],u=n[7],l=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],S=s[4],b=s[7],T=s[2],y=s[5],C=s[8];return r[0]=a*x+o*M+c*T,r[3]=a*g+o*S+c*y,r[6]=a*p+o*b+c*C,r[1]=h*x+f*M+u*T,r[4]=h*g+f*S+u*y,r[7]=h*p+f*b+u*C,r[2]=l*x+d*M+m*T,r[5]=l*g+d*S+m*y,r[8]=l*p+d*b+m*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],u=f*a-o*h,l=o*c-f*r,d=h*r-a*c,m=t*u+n*l+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(s*h-f*n)*x,e[2]=(o*n-s*a)*x,e[3]=l*x,e[4]=(f*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-h*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Na.makeScale(e,t)),this}rotate(e){return this.premultiply(Na.makeRotation(-e)),this}translate(e,t){return this.premultiply(Na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Na=new Ke,xc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){const i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:xc,fromXYZ:bc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:xc,fromXYZ:bc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}const st=Gd();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ji;class Hd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=da("canvas")),Ji.width=e.width,Ji.height=e.height;const s=Ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=da("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wd=0;class Ul{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oa(s[a].image)):r.push(Oa(s[a]))}else r=Oa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Xd=0;const Ba=new L;class Kt extends Wi{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=ei,s=ei,r=qt,a=Ui,o=Pn,c=dn,h=Kt.DEFAULT_ANISOTROPY,f=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Xi(),this.name="",this.source=new Ul(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lo:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lo:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Xh;Kt.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,n=0,s=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,h=c[0],f=c[4],u=c[8],l=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(f-l)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+l)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(h+1)/2,b=(d+1)/2,T=(p+1)/2,y=(f+l)/4,C=(u+x)/4,v=(m+g)/4;return S>b&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=C/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(l-f)*(l-f));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(l-f)/M,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qd extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Kt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ul(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends qd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Qh extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ht{constructor(e,t,n,s,r,a,o,c,h,f,u,l,d,m,x,g){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h,f,u,l,d,m,x,g)}set(e,t,n,s,r,a,o,c,h,f,u,l,d,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=f,p[10]=u,p[14]=l,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),a=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const l=a*f,d=a*u,m=o*f,x=o*u;t[0]=c*f,t[4]=-c*u,t[8]=h,t[1]=d+m*h,t[5]=l-x*h,t[9]=-o*c,t[2]=x-l*h,t[6]=m+d*h,t[10]=a*c}else if(e.order==="YXZ"){const l=c*f,d=c*u,m=h*f,x=h*u;t[0]=l+x*o,t[4]=m*o-d,t[8]=a*h,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=d*o-m,t[6]=x+l*o,t[10]=a*c}else if(e.order==="ZXY"){const l=c*f,d=c*u,m=h*f,x=h*u;t[0]=l-x*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*f,t[9]=x-l*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const l=a*f,d=a*u,m=o*f,x=o*u;t[0]=c*f,t[4]=m*h-d,t[8]=l*h+x,t[1]=c*u,t[5]=x*h+l,t[9]=d*h-m,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const l=a*c,d=a*h,m=o*c,x=o*h;t[0]=c*f,t[4]=x-l*u,t[8]=m*u+d,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=d*u+m,t[10]=l-x*u}else if(e.order==="XZY"){const l=a*c,d=a*h,m=o*c,x=o*h;t[0]=c*f,t[4]=-u,t[8]=h*f,t[1]=l*u+x,t[5]=a*f,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*f,t[10]=x*u+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,Zd)}lookAt(e,t,n){const s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ci.crossVectors(n,on),ci.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ci.crossVectors(n,on)),ci.normalize(),Er.crossVectors(on,ci),s[0]=ci.x,s[4]=Er.x,s[8]=on.x,s[1]=ci.y,s[5]=Er.y,s[9]=on.y,s[2]=ci.z,s[6]=Er.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],u=n[5],l=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],S=n[7],b=n[11],T=n[15],y=s[0],C=s[4],v=s[8],E=s[12],U=s[1],R=s[5],B=s[9],k=s[13],I=s[2],F=s[6],O=s[10],z=s[14],X=s[3],Y=s[7],Z=s[11],K=s[15];return r[0]=a*y+o*U+c*I+h*X,r[4]=a*C+o*R+c*F+h*Y,r[8]=a*v+o*B+c*O+h*Z,r[12]=a*E+o*k+c*z+h*K,r[1]=f*y+u*U+l*I+d*X,r[5]=f*C+u*R+l*F+d*Y,r[9]=f*v+u*B+l*O+d*Z,r[13]=f*E+u*k+l*z+d*K,r[2]=m*y+x*U+g*I+p*X,r[6]=m*C+x*R+g*F+p*Y,r[10]=m*v+x*B+g*O+p*Z,r[14]=m*E+x*k+g*z+p*K,r[3]=M*y+S*U+b*I+T*X,r[7]=M*C+S*R+b*F+T*Y,r[11]=M*v+S*B+b*O+T*Z,r[15]=M*E+S*k+b*z+T*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],f=e[2],u=e[6],l=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15],M=c*d-h*l,S=o*d-h*u,b=o*l-c*u,T=a*d-h*f,y=a*l-c*f,C=a*u-o*f;return t*(x*M-g*S+p*b)-n*(m*M-g*T+p*y)+s*(m*S-x*T+p*C)-r*(m*b-x*y+g*C)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],u=e[9],l=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],M=t*o-n*a,S=t*c-s*a,b=t*h-r*a,T=n*c-s*o,y=n*h-r*o,C=s*h-r*c,v=f*x-u*m,E=f*g-l*m,U=f*p-d*m,R=u*g-l*x,B=u*p-d*x,k=l*p-d*g,I=M*k-S*B+b*R+T*U-y*E+C*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/I;return e[0]=(o*k-c*B+h*R)*F,e[1]=(s*B-n*k-r*R)*F,e[2]=(x*C-g*y+p*T)*F,e[3]=(l*y-u*C-d*T)*F,e[4]=(c*U-a*k-h*E)*F,e[5]=(t*k-s*U+r*E)*F,e[6]=(g*b-m*C-p*S)*F,e[7]=(f*C-l*b+d*S)*F,e[8]=(a*B-o*U+h*v)*F,e[9]=(n*U-t*B-r*v)*F,e[10]=(m*y-x*b+p*M)*F,e[11]=(u*b-f*y-d*M)*F,e[12]=(o*E-a*R-c*v)*F,e[13]=(t*R-n*E+s*v)*F,e[14]=(x*S-m*T-g*M)*F,e[15]=(f*T-u*S+l*M)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,f=a+a,u=o+o,l=r*h,d=r*f,m=r*u,x=a*f,g=a*u,p=o*u,M=c*h,S=c*f,b=c*u,T=n.x,y=n.y,C=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+b)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(d-b)*y,s[5]=(1-(l+p))*y,s[6]=(g+M)*y,s[7]=0,s[8]=(m+S)*C,s[9]=(g-M)*C,s[10]=(1-(l+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Qi.set(s[0],s[1],s[2]).length();const o=Qi.set(s[4],s[5],s[6]).length(),c=Qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);const h=1/a,f=1/o,u=1/c;return Mn.elements[0]*=h,Mn.elements[1]*=h,Mn.elements[2]*=h,Mn.elements[4]*=f,Mn.elements[5]*=f,Mn.elements[6]*=f,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=On,c=!1){const h=this.elements,f=2*r/(t-e),u=2*r/(n-s),l=(t+e)/(t-e),d=(n+s)/(n-s);let m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===On)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===fr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=l,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=On,c=!1){const h=this.elements,f=2/(t-e),u=2/(n-s),l=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===On)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===fr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=l,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=m,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Qi=new L,Mn=new ht,$d=new L(0,0,0),Zd=new L(1,1,1),ci=new L,Er=new L,on=new L,_c=new ht,vc=new Gn;class Ln{constructor(e=0,t=0,n=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],u=s[2],l=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _c.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vc.setFromEuler(this),this.setFromQuaternion(vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jd=0;const Mc=new L,es=new Gn,Xn=new ht,Tr=new L,ks=new L,Kd=new L,Jd=new Gn,Sc=new L(1,0,0),yc=new L(0,1,0),wc=new L(0,0,1),Ec={type:"added"},Qd={type:"removed"},ts={type:"childadded",child:null},za={type:"childremoved",child:null};class Lt extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new L,t=new Ln,n=new Gn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ke}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(wc,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(wc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(ks,Tr,this.up):Xn.lookAt(Tr,ks,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Xn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),ts.child=e,this.dispatchEvent(ts),ts.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qd),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){const u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),h=a(e.textures),f=a(e.images),u=a(e.shapes),l=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const h in o){const f=o[h];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Lt.DEFAULT_UP=new L(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ti extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ef={type:"move"};class ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),p=this._getHandJoint(h,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],l=f.position.distanceTo(u.position),d=.02,m=.005;h.inputState.pinching&&l>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&l<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function Va(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Fl(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Va(a,r,e+1/3),this.g=Va(a,r,e),this.b=Va(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const n=eu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return st.workingToColorSpace(Ht.copy(this),e),Math.round(Qe(Ht.r*255,0,255))*65536+Math.round(Qe(Ht.g*255,0,255))*256+Math.round(Qe(Ht.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Ht.copy(this),t);const n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,h;const f=(o+a)/2;if(o===a)c=0,h=0;else{const u=a-o;switch(h=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=f,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=hn){st.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,s=Ht.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Ar);const n=rr(hi.h,Ar.h,t),s=rr(hi.s,Ar.s,t),r=rr(hi.l,Ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new tt;tt.NAMES=eu;class tu extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Sn=new L,qn=new L,Ga=new L,Yn=new L,ns=new L,is=new L,Tc=new L,Ha=new L,Wa=new L,Xa=new L,qa=new wt,Ya=new wt,$a=new wt;class Cn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Sn.subVectors(e,t),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Sn.subVectors(s,t),qn.subVectors(n,t),Ga.subVectors(e,t);const a=Sn.dot(Sn),o=Sn.dot(qn),c=Sn.dot(Ga),h=qn.dot(qn),f=qn.dot(Ga),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const l=1/u,d=(h*c-o*f)*l,m=(a*f-o*c)*l;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yn.x),c.addScaledVector(a,Yn.y),c.addScaledVector(o,Yn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return qa.setScalar(0),Ya.setScalar(0),$a.setScalar(0),qa.fromBufferAttribute(e,t),Ya.fromBufferAttribute(e,n),$a.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(qa,r.x),a.addScaledVector(Ya,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(e,t,n,s){return Sn.subVectors(n,t),qn.subVectors(e,t),Sn.cross(qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Sn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ns.subVectors(s,n),is.subVectors(r,n),Ha.subVectors(e,n);const c=ns.dot(Ha),h=is.dot(Ha);if(c<=0&&h<=0)return t.copy(n);Wa.subVectors(e,s);const f=ns.dot(Wa),u=is.dot(Wa);if(f>=0&&u<=f)return t.copy(s);const l=c*u-f*h;if(l<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(ns,a);Xa.subVectors(e,r);const d=ns.dot(Xa),m=is.dot(Xa);if(m>=0&&d<=m)return t.copy(r);const x=d*h-c*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(n).addScaledVector(is,o);const g=f*m-d*u;if(g<=0&&u-f>=0&&d-m>=0)return Tc.subVectors(r,s),o=(u-f)/(u-f+(d-m)),t.copy(s).addScaledVector(Tc,o);const p=1/(g+x+l);return a=x*p,o=l*p,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Hn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vs),Rr.subVectors(this.max,Vs),ss.subVectors(e.a,Vs),rs.subVectors(e.b,Vs),as.subVectors(e.c,Vs),ui.subVectors(rs,ss),di.subVectors(as,rs),Ei.subVectors(ss,as);let t=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ei.z,Ei.y,ui.z,0,-ui.x,di.z,0,-di.x,Ei.z,0,-Ei.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ei.y,Ei.x,0];return!Za(t,ss,rs,as,Rr)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,ss,rs,as,Rr))?!1:(Pr.crossVectors(ui,di),t=[Pr.x,Pr.y,Pr.z],Za(t,ss,rs,as,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $n=[new L,new L,new L,new L,new L,new L,new L,new L],yn=new L,Cr=new Hn,ss=new L,rs=new L,as=new L,ui=new L,di=new L,Ei=new L,Vs=new L,Rr=new L,Pr=new L,Ti=new L;function Za(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);const o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=e.dot(Ti),h=t.dot(Ti),f=n.dot(Ti);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}const Ct=new L,Lr=new be;let tf=0;class Dt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ms(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}}class nu extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class iu extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const nf=new Hn,Gs=new L,ja=new L;class qi{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):nf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(ja)),this.expandByPoint(Gs.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sf=0;const gn=new ht,Ka=new Lt,os=new L,ln=new Hn,Hs=new Hn,Nt=new L;class bt extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?iu:nu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(ln.min,Hs.min),ln.expandByPoint(Nt),Nt.addVectors(ln.max,Hs.max),ln.expandByPoint(Nt)):(ln.expandByPoint(Hs.min),ln.expandByPoint(Hs.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Nt.fromBufferAttribute(o,h),c&&(os.fromBufferAttribute(e,h),Nt.add(os)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let v=0;v<n.count;v++)o[v]=new L,c[v]=new L;const h=new L,f=new L,u=new L,l=new be,d=new be,m=new be,x=new L,g=new L;function p(v,E,U){h.fromBufferAttribute(n,v),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,U),l.fromBufferAttribute(r,v),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,U),f.sub(h),u.sub(h),d.sub(l),m.sub(l);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(R),o[v].add(x),o[E].add(x),o[U].add(x),c[v].add(g),c[E].add(g),c[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let v=0,E=M.length;v<E;++v){const U=M[v],R=U.start,B=U.count;for(let k=R,I=R+B;k<I;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const S=new L,b=new L,T=new L,y=new L;function C(v){T.fromBufferAttribute(s,v),y.copy(T);const E=o[v];S.copy(E),S.sub(T.multiplyScalar(T.dot(E))).normalize(),b.crossVectors(y,E);const R=b.dot(c[v])<0?-1:1;a.setXYZW(v,S.x,S.y,S.z,R)}for(let v=0,E=M.length;v<E;++v){const U=M[v],R=U.start,B=U.count;for(let k=R,I=R+B;k<I;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);const s=new L,r=new L,a=new L,o=new L,c=new L,h=new L,f=new L,u=new L;if(e)for(let l=0,d=e.count;l<d;l+=3){const m=e.getX(l+0),x=e.getX(l+1),g=e.getX(l+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),o.add(f),c.add(f),h.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let l=0,d=t.count;l<d;l+=3)s.fromBufferAttribute(t,l+0),r.fromBufferAttribute(t,l+1),a.fromBufferAttribute(t,l+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(l+0,f.x,f.y,f.z),n.setXYZ(l+1,f.x,f.y,f.z),n.setXYZ(l+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,c){const h=o.array,f=o.itemSize,u=o.normalized,l=new h.constructor(c.length*f);let d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*f;for(let p=0;p<f;p++)l[m++]=h[d++]}return new Dt(l,f,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],h=e(c,n);t.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const c=[],h=r[o];for(let f=0,u=h.length;f<u;f++){const l=h[f],d=e(l,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const h=n[c];e.data.attributes[c]=h.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],f=[];for(let u=0,l=h.length;u<l;u++){const d=h[u];f.push(d.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const h in s){const f=s[h];this.setAttribute(h,f.clone(t))}const r=e.morphAttributes;for(const h in r){const f=[],u=r[h];for(let l=0,d=u.length;l<d;l++)f.push(u[l].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,f=a.length;h<f;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let rf=0;class Yi extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=ws,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=yo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==So&&(n.blendSrc=this.blendSrc),this.blendDst!==yo&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zn=new L,Ja=new L,Dr=new L,fi=new L,Qa=new L,Ir=new L,eo=new L;class wa{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ja.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(Ja);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Dr),o=fi.dot(this.direction),c=-fi.dot(Dr),h=fi.lengthSq(),f=Math.abs(1-a*a);let u,l,d,m;if(f>0)if(u=a*c-o,l=a*o-c,m=r*f,u>=0)if(l>=-m)if(l<=m){const x=1/f;u*=x,l*=x,d=u*(u+a*l+2*o)+l*(a*u+l+2*c)+h}else l=r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*c)+h;else l=-r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*c)+h;else l<=-m?(u=Math.max(0,-(-a*r+o)),l=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+l*(l+2*c)+h):l<=m?(u=0,l=Math.min(Math.max(-r,-c),r),d=l*(l+2*c)+h):(u=Math.max(0,-(a*r+o)),l=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+l*(l+2*c)+h);else l=a>0?-r:r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ja).addScaledVector(Dr,l),d}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,l=this.origin;return h>=0?(n=(e.min.x-l.x)*h,s=(e.max.x-l.x)*h):(n=(e.max.x-l.x)*h,s=(e.min.x-l.x)*h),f>=0?(r=(e.min.y-l.y)*f,a=(e.max.y-l.y)*f):(r=(e.max.y-l.y)*f,a=(e.min.y-l.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-l.z)*u,c=(e.max.z-l.z)*u):(o=(e.max.z-l.z)*u,c=(e.min.z-l.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){Qa.subVectors(t,e),Ir.subVectors(n,e),eo.crossVectors(Qa,Ir);let a=this.direction.dot(eo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,e);const c=o*this.direction.dot(Ir.crossVectors(fi,Ir));if(c<0)return null;const h=o*this.direction.dot(Qa.cross(fi));if(h<0||c+h>a)return null;const f=-o*fi.dot(eo);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bn extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ac=new ht,Ai=new wa,Fr=new qi,Cc=new L,Ur=new L,Nr=new L,Or=new L,to=new L,Br=new L,Rc=new L,zr=new L;class ct extends Lt{constructor(e=new bt,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const f=o[c],u=r[c];f!==0&&(to.fromBufferAttribute(u,e),a?Br.addScaledVector(to,f):Br.addScaledVector(to.sub(t),f))}t.add(Br)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Fr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Fr,Cc)===null||Ai.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Ac.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,l=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=l.length;m<x;m++){const g=l[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=M,T=S;b<T;b+=3){const y=o.getX(b),C=o.getX(b+1),v=o.getX(b+2);s=kr(this,p,e,n,h,f,u,y,C,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=o.getX(g),S=o.getX(g+1),b=o.getX(g+2);s=kr(this,a,e,n,h,f,u,M,S,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=l.length;m<x;m++){const g=l[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=M,T=S;b<T;b+=3){const y=b,C=b+1,v=b+2;s=kr(this,p,e,n,h,f,u,y,C,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=g,S=g+1,b=g+2;s=kr(this,a,e,n,h,f,u,M,S,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function af(i,e,t,n,s,r,a,o){let c;if(e.side===jt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Mi,o),c===null)return null;zr.copy(o),zr.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(zr);return h<t.near||h>t.far?null:{distance:h,point:zr.clone(),object:i}}function kr(i,e,t,n,s,r,a,o,c,h){i.getVertexPosition(o,Ur),i.getVertexPosition(c,Nr),i.getVertexPosition(h,Or);const f=af(i,e,t,n,Ur,Nr,Or,Rc);if(f){const u=new L;Cn.getBarycoord(Rc,Ur,Nr,Or,u),s&&(f.uv=Cn.getInterpolatedAttribute(s,o,c,h,u,new be)),r&&(f.uv1=Cn.getInterpolatedAttribute(r,o,c,h,u,new be)),a&&(f.normal=Cn.getInterpolatedAttribute(a,o,c,h,u,new L),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const l={a:o,b:c,c:h,normal:new L,materialIndex:0};Cn.getNormal(Ur,Nr,Or,l.normal),f.face=l,f.barycoord=u}return f}class su extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,c,h=kt,f=kt,u,l){super(null,a,o,c,h,f,s,r,u,l),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pc extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ls=new ht,Lc=new ht,Vr=[],Dc=new Hn,of=new ht,Ws=new ct,Xs=new qi;class lf extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pc(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,of)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Dc.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(Dc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ls),Xs.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),e.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),Lc.multiplyMatrices(n,ls),Ws.matrixWorld=Lc,Ws.raycast(e,Vr);for(let a=0,o=Vr.length;a<o;a++){const c=Vr[a];c.instanceId=r,c.object=this,t.push(c)}Vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new su(new Float32Array(s*this.count),s,this.count,Al,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const no=new L,cf=new L,hf=new Ke;class Kn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=no.subVectors(n,t).cross(cf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(no),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hf.getNormalMatrix(e),s=this.coplanarPoint(no).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new qi,uf=new be(.5,.5),Gr=new L;class Ol{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],h=r[3],f=r[4],u=r[5],l=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],S=r[13],b=r[14],T=r[15];if(s[0].setComponents(h-a,d-f,p-m,T-M).normalize(),s[1].setComponents(h+a,d+f,p+m,T+M).normalize(),s[2].setComponents(h+o,d+u,p+x,T+S).normalize(),s[3].setComponents(h-o,d-u,p-x,T-S).normalize(),n)s[4].setComponents(c,l,g,b).normalize(),s[5].setComponents(h-c,d-l,p-g,T-b).normalize();else if(s[4].setComponents(h-c,d-l,p-g,T-b).normalize(),t===On)s[5].setComponents(h+c,d+l,p+g,T+b).normalize();else if(t===fr)s[5].setComponents(c,l,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);const t=uf.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Gr.x=s.normal.x>0?e.max.x:e.min.x,Gr.y=s.normal.y>0?e.max.y:e.min.y,Gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gi extends Yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const pa=new L,ma=new L,Ic=new ht,qs=new wa,Hr=new qi,io=new L,Fc=new L;class mr extends Lt{constructor(e=new bt,t=new Gi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)pa.fromBufferAttribute(t,s-1),ma.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=pa.distanceTo(ma);e.setAttribute("lineDistance",new gt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(s),Hr.radius+=r,e.ray.intersectsSphere(Hr)===!1)return;Ic.copy(s).invert(),qs.copy(e.ray).applyMatrix4(Ic);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,f=n.index,l=n.attributes.position;if(f!==null){const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=h){const p=f.getX(x),M=f.getX(x+1),S=Wr(this,e,qs,c,p,M,x);S&&t.push(S)}if(this.isLineLoop){const x=f.getX(m-1),g=f.getX(d),p=Wr(this,e,qs,c,x,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=h){const p=Wr(this,e,qs,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Wr(this,e,qs,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(pa.fromBufferAttribute(o,s),ma.fromBufferAttribute(o,r),t.distanceSqToSegment(pa,ma,io,Fc)>n)return;io.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(io);if(!(h<e.near||h>e.far))return{distance:h,point:Fc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Uc=new L,Nc=new L;class df extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Uc.fromBufferAttribute(t,s),Nc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uc.distanceTo(Nc);e.setAttribute("lineDistance",new gt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ff extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ru extends Kt{constructor(e=[],t=Vi,n,s,r,a,o,c,h,f){super(e,t,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gr extends Kt{constructor(e,t,n=Vn,s,r,a,o=kt,c=kt,h,f=ri,u=1){if(f!==ri&&f!==Ni)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const l={width:e,height:t,depth:u};super(l,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ul(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class pf extends gr{constructor(e,t=Vn,n=Vi,s,r,a=kt,o=kt,c,h=ri){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,o,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class au extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fs extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],h=[],f=[],u=[];let l=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(u,2));function m(x,g,p,M,S,b,T,y,C,v,E){const U=b/C,R=T/v,B=b/2,k=T/2,I=y/2,F=C+1,O=v+1;let z=0,X=0;const Y=new L;for(let Z=0;Z<O;Z++){const K=Z*R-k;for(let ae=0;ae<F;ae++){const fe=ae*U-B;Y[x]=fe*M,Y[g]=K*S,Y[p]=I,h.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[p]=y>0?1:-1,f.push(Y.x,Y.y,Y.z),u.push(ae/C),u.push(1-Z/v),z+=1}}for(let Z=0;Z<v;Z++)for(let K=0;K<C;K++){const ae=l+K+F*Z,fe=l+K+F*(Z+1),ke=l+(K+1)+F*(Z+1),Xe=l+(K+1)+F*Z;c.push(ae,fe,Xe),c.push(fe,ke,Xe),X+=6}o.addGroup(d,X,E),d+=X,l+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Bl extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],h=new L,f=new be;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,l=3;u<=t;u++,l+=3){const d=n+u/t*s;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[l]/e+1)/2,f.y=(a[l+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zl extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const h=this;s=Math.floor(s),r=Math.floor(r);const f=[],u=[],l=[],d=[];let m=0;const x=[],g=n/2;let p=0;M(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(d,2));function M(){const b=new L,T=new L;let y=0;const C=(t-e)/n;for(let v=0;v<=r;v++){const E=[],U=v/r,R=U*(t-e)+e;for(let B=0;B<=s;B++){const k=B/s,I=k*c+o,F=Math.sin(I),O=Math.cos(I);T.x=R*F,T.y=-U*n+g,T.z=R*O,u.push(T.x,T.y,T.z),b.set(F,C,O).normalize(),l.push(b.x,b.y,b.z),d.push(k,1-U),E.push(m++)}x.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){const U=x[E][v],R=x[E+1][v],B=x[E+1][v+1],k=x[E][v+1];(e>0||E!==0)&&(f.push(U,R,k),y+=3),(t>0||E!==r-1)&&(f.push(R,B,k),y+=3)}h.addGroup(p,y,0),p+=y}function S(b){const T=m,y=new be,C=new L;let v=0;const E=b===!0?e:t,U=b===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*U,0),l.push(0,U,0),d.push(.5,.5),m++;const R=m;for(let B=0;B<=s;B++){const I=B/s*c+o,F=Math.cos(I),O=Math.sin(I);C.x=E*O,C.y=g*U,C.z=E*F,u.push(C.x,C.y,C.z),l.push(0,U,0),y.x=F*.5+.5,y.y=O*.5*U+.5,d.push(y.x,y.y),m++}for(let B=0;B<s;B++){const k=T+B,I=R+B;b===!0?f.push(I,I+1,k):f.push(I+1,I,k),v+=3}h.addGroup(p,v,b===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const f=n[s],l=n[s+1]-f,d=(a-f)/l;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new be:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,s=[],r=[],a=[],o=new L,c=new ht;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let h=Number.MAX_VALUE;const f=Math.abs(s[0].x),u=Math.abs(s[0].y),l=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),l<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class kl extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new be){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),l=c-this.aX,d=h-this.aY;c=l*f-d*u+this.aX,h=l*u+d*f+this.aY}return n.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mf extends kl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,u){let l=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;l*=f,d*=f,s(a,o,l,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Xr=new L,so=new Vl,ro=new Vl,ao=new Vl;class gf extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(Xr.subVectors(s[0],s[1]).add(s[0]),h=Xr);const u=s[o%r],l=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(l),d),g=Math.pow(l.distanceToSquared(f),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),so.initNonuniformCatmullRom(h.x,u.x,l.x,f.x,m,x,g),ro.initNonuniformCatmullRom(h.y,u.y,l.y,f.y,m,x,g),ao.initNonuniformCatmullRom(h.z,u.z,l.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(so.initCatmullRom(h.x,u.x,l.x,f.x,this.tension),ro.initCatmullRom(h.y,u.y,l.y,f.y,this.tension),ao.initCatmullRom(h.z,u.z,l.z,f.z,this.tension));return n.set(so.calc(c),ro.calc(c),ao.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Oc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function xf(i,e){const t=1-i;return t*t*e}function bf(i,e){return 2*(1-i)*i*e}function _f(i,e){return i*i*e}function ar(i,e,t,n){return xf(i,e)+bf(i,t)+_f(i,n)}function vf(i,e){const t=1-i;return t*t*t*e}function Mf(i,e){const t=1-i;return 3*t*t*i*e}function Sf(i,e){return 3*(1-i)*i*i*e}function yf(i,e){return i*i*i*e}function or(i,e,t,n,s){return vf(i,e)+Mf(i,t)+Sf(i,n)+yf(i,s)}class ou extends Wn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wf extends Wn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y),or(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lu extends Wn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ef extends Wn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cu extends Wn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tf extends Wn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y),ar(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Oc(o,c.x,h.x,f.x,u.x),Oc(o,c.y,h.y,f.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new be().fromArray(s))}return this}}var ul=Object.freeze({__proto__:null,ArcCurve:mf,CatmullRomCurve3:gf,CubicBezierCurve:ou,CubicBezierCurve3:wf,EllipseCurve:kl,LineCurve:lu,LineCurve3:Ef,QuadraticBezierCurve:cu,QuadraticBezierCurve3:Tf,SplineCurve:hu});class Af extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){const f=c[h];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ul[s.type]().fromJSON(s))}return this}}class dl extends Af{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new lu(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new cu(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new ou(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new hu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const h=new kl(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class aa extends dl{constructor(e){super(e),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new dl().fromJSON(s))}return this}}function Cf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=uu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=If(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let f=o,u=c;for(let l=t;l<s;l+=t){const d=i[l],m=i[l+1];d<o&&(o=d),m<c&&(c=m),d>f&&(f=d),m>u&&(u=m)}h=Math.max(f-o,u-c),h=h!==0?32767/h:0}return xr(r,a,t,o,c,h,0),a}function uu(i,e,t,n,s){let r;if(s===Wf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Bc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Bc(a/n|0,i[a],i[a+1],r);return r&&Ls(r,r.next)&&(_r(r),r=r.next),r}function Hi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ls(t,t.next)||St(t.prev,t,t.next)===0)){if(_r(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Bf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,h=i.next;if(r?Pf(i,n,s,r):Rf(i)){e.push(c.i,i.i,h.i),_r(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Lf(Hi(i),e),xr(i,e,t,n,s,r,2)):a===2&&Df(i,e,t,n,s,r):xr(Hi(i),e,t,n,s,r,1);break}}}function Rf(i){const e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,h=n.y,f=Math.min(s,r,a),u=Math.min(o,c,h),l=Math.max(s,r,a),d=Math.max(o,c,h);let m=n.next;for(;m!==e;){if(m.x>=f&&m.x<=l&&m.y>=u&&m.y<=d&&er(s,o,r,c,a,h,m.x,m.y)&&St(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(St(s,r,a)>=0)return!1;const o=s.x,c=r.x,h=a.x,f=s.y,u=r.y,l=a.y,d=Math.min(o,c,h),m=Math.min(f,u,l),x=Math.max(o,c,h),g=Math.max(f,u,l),p=fl(d,m,e,t,n),M=fl(x,g,e,t,n);let S=i.prevZ,b=i.nextZ;for(;S&&S.z>=p&&b&&b.z<=M;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&er(o,f,c,u,h,l,S.x,S.y)&&St(S.prev,S,S.next)>=0||(S=S.prevZ,b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&er(o,f,c,u,h,l,b.x,b.y)&&St(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&er(o,f,c,u,h,l,S.x,S.y)&&St(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&er(o,f,c,u,h,l,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Lf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ls(n,s)&&fu(n,t,t.next,s)&&br(n,s)&&br(s,n)&&(e.push(n.i,t.i,s.i),_r(t),_r(t.next),t=i=s),t=t.next}while(t!==i);return Hi(t)}function Df(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vf(a,o)){let c=pu(a,o);a=Hi(a,a.next),c=Hi(c,c.next),xr(a,e,t,n,s,r,0),xr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function If(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,h=uu(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(kf(h))}s.sort(Ff);for(let r=0;r<s.length;r++)t=Uf(s[r],t);return t}function Ff(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Uf(i,e){const t=Nf(i,e);if(!t)return e;const n=pu(t,i);return Hi(n,n.next),Hi(t,t.next)}function Nf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ls(i,t))return t;do{if(Ls(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,h=a.y;let f=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&du(s<h?n:r,s,c,h,s<h?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);br(t,i)&&(u<f||u===f&&(t.x>a.x||t.x===a.x&&Of(a,t)))&&(a=t,f=u)}t=t.next}while(t!==o);return a}function Of(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function Bf(i,e,t,n){let s=i;do s.z===0&&(s.z=fl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zf(s)}function zf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function fl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function du(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function er(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&du(i,e,t,n,s,r,a,o)}function Vf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gf(i,e)&&(br(i,e)&&br(e,i)&&Hf(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||Ls(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ls(i,e){return i.x===e.x&&i.y===e.y}function fu(i,e,t,n){const s=Yr(St(i,e,t)),r=Yr(St(i,e,n)),a=Yr(St(t,n,i)),o=Yr(St(t,n,e));return!!(s!==r&&a!==o||s===0&&qr(i,t,e)||r===0&&qr(i,n,e)||a===0&&qr(t,i,n)||o===0&&qr(t,e,n))}function qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yr(i){return i>0?1:i<0?-1:0}function Gf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function br(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function Hf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pu(i,e){const t=pl(i.i,i.x,i.y),n=pl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bc(i,e,t,n){const s=pl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function pl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Xf{static triangulate(e,t,n=2){return Cf(e,t,n)}}class Oi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Oi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];zc(e),kc(n,e);let a=e.length;t.forEach(zc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,kc(n,t[c]);const o=Xf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function zc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ea extends bt{constructor(e=new aa([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const h=e[o];a(h)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){const c=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let l=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:qf;let S,b=!1,T,y,C,v;if(p){S=p.getSpacedPoints(f),b=!0,l=!1;const se=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(f,se),y=new L,C=new L,v=new L}l||(g=0,d=0,m=0,x=0);const E=o.extractPoints(h);let U=E.shape;const R=E.holes;if(!Oi.isClockWise(U)){U=U.reverse();for(let se=0,le=R.length;se<le;se++){const Q=R[se];Oi.isClockWise(Q)&&(R[se]=Q.reverse())}}function k(se){const Q=10000000000000001e-36;let ue=se[0];for(let N=1;N<=se.length;N++){const Fe=N%se.length,xe=se[Fe],Ue=xe.x-ue.x,ce=xe.y-ue.y,D=Ue*Ue+ce*ce,w=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(ue.x),Math.abs(ue.y)),G=Q*w*w;if(D<=G){se.splice(Fe,1),N--;continue}ue=xe}}k(U),R.forEach(k);const I=R.length,F=U;for(let se=0;se<I;se++){const le=R[se];U=U.concat(le)}function O(se,le,Q){return le||nt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(le,Q)}const z=U.length;function X(se,le,Q){let ue,N,Fe;const xe=se.x-le.x,Ue=se.y-le.y,ce=Q.x-se.x,D=Q.y-se.y,w=xe*xe+Ue*Ue,G=xe*D-Ue*ce;if(Math.abs(G)>Number.EPSILON){const ee=Math.sqrt(w),re=Math.sqrt(ce*ce+D*D),ne=le.x-Ue/ee,Me=le.y+xe/ee,pe=Q.x-D/re,Ne=Q.y+ce/re,Ge=((pe-ne)*D-(Ne-Me)*ce)/(xe*D-Ue*ce);ue=ne+xe*Ge-se.x,N=Me+Ue*Ge-se.y;const he=ue*ue+N*N;if(he<=2)return new be(ue,N);Fe=Math.sqrt(he/2)}else{let ee=!1;xe>Number.EPSILON?ce>Number.EPSILON&&(ee=!0):xe<-Number.EPSILON?ce<-Number.EPSILON&&(ee=!0):Math.sign(Ue)===Math.sign(D)&&(ee=!0),ee?(ue=-Ue,N=xe,Fe=Math.sqrt(w)):(ue=xe,N=Ue,Fe=Math.sqrt(w/2))}return new be(ue/Fe,N/Fe)}const Y=[];for(let se=0,le=F.length,Q=le-1,ue=se+1;se<le;se++,Q++,ue++)Q===le&&(Q=0),ue===le&&(ue=0),Y[se]=X(F[se],F[Q],F[ue]);const Z=[];let K,ae=Y.concat();for(let se=0,le=I;se<le;se++){const Q=R[se];K=[];for(let ue=0,N=Q.length,Fe=N-1,xe=ue+1;ue<N;ue++,Fe++,xe++)Fe===N&&(Fe=0),xe===N&&(xe=0),K[ue]=X(Q[ue],Q[Fe],Q[xe]);Z.push(K),ae=ae.concat(K)}let fe;if(g===0)fe=Oi.triangulateShape(F,R);else{const se=[],le=[];for(let Q=0;Q<g;Q++){const ue=Q/g,N=d*Math.cos(ue*Math.PI/2),Fe=m*Math.sin(ue*Math.PI/2)+x;for(let xe=0,Ue=F.length;xe<Ue;xe++){const ce=O(F[xe],Y[xe],Fe);Se(ce.x,ce.y,-N),ue===0&&se.push(ce)}for(let xe=0,Ue=I;xe<Ue;xe++){const ce=R[xe];K=Z[xe];const D=[];for(let w=0,G=ce.length;w<G;w++){const ee=O(ce[w],K[w],Fe);Se(ee.x,ee.y,-N),ue===0&&D.push(ee)}ue===0&&le.push(D)}}fe=Oi.triangulateShape(se,le)}const ke=fe.length,Xe=m+x;for(let se=0;se<z;se++){const le=l?O(U[se],ae[se],Xe):U[se];b?(C.copy(T.normals[0]).multiplyScalar(le.x),y.copy(T.binormals[0]).multiplyScalar(le.y),v.copy(S[0]).add(C).add(y),Se(v.x,v.y,v.z)):Se(le.x,le.y,0)}for(let se=1;se<=f;se++)for(let le=0;le<z;le++){const Q=l?O(U[le],ae[le],Xe):U[le];b?(C.copy(T.normals[se]).multiplyScalar(Q.x),y.copy(T.binormals[se]).multiplyScalar(Q.y),v.copy(S[se]).add(C).add(y),Se(v.x,v.y,v.z)):Se(Q.x,Q.y,u/f*se)}for(let se=g-1;se>=0;se--){const le=se/g,Q=d*Math.cos(le*Math.PI/2),ue=m*Math.sin(le*Math.PI/2)+x;for(let N=0,Fe=F.length;N<Fe;N++){const xe=O(F[N],Y[N],ue);Se(xe.x,xe.y,u+Q)}for(let N=0,Fe=R.length;N<Fe;N++){const xe=R[N];K=Z[N];for(let Ue=0,ce=xe.length;Ue<ce;Ue++){const D=O(xe[Ue],K[Ue],ue);b?Se(D.x,D.y+S[f-1].y,S[f-1].x+Q):Se(D.x,D.y,u+Q)}}}j(),ie();function j(){const se=s.length/3;if(l){let le=0,Q=z*le;for(let ue=0;ue<ke;ue++){const N=fe[ue];ve(N[2]+Q,N[1]+Q,N[0]+Q)}le=f+g*2,Q=z*le;for(let ue=0;ue<ke;ue++){const N=fe[ue];ve(N[0]+Q,N[1]+Q,N[2]+Q)}}else{for(let le=0;le<ke;le++){const Q=fe[le];ve(Q[2],Q[1],Q[0])}for(let le=0;le<ke;le++){const Q=fe[le];ve(Q[0]+z*f,Q[1]+z*f,Q[2]+z*f)}}n.addGroup(se,s.length/3-se,0)}function ie(){const se=s.length/3;let le=0;oe(F,le),le+=F.length;for(let Q=0,ue=R.length;Q<ue;Q++){const N=R[Q];oe(N,le),le+=N.length}n.addGroup(se,s.length/3-se,1)}function oe(se,le){let Q=se.length;for(;--Q>=0;){const ue=Q;let N=Q-1;N<0&&(N=se.length-1);for(let Fe=0,xe=f+g*2;Fe<xe;Fe++){const Ue=z*Fe,ce=z*(Fe+1),D=le+ue+Ue,w=le+N+Ue,G=le+N+ce,ee=le+ue+ce;Pe(D,w,G,ee)}}}function Se(se,le,Q){c.push(se),c.push(le),c.push(Q)}function ve(se,le,Q){qe(se),qe(le),qe(Q);const ue=s.length/3,N=M.generateTopUV(n,s,ue-3,ue-2,ue-1);Be(N[0]),Be(N[1]),Be(N[2])}function Pe(se,le,Q,ue){qe(se),qe(le),qe(ue),qe(le),qe(Q),qe(ue);const N=s.length/3,Fe=M.generateSideWallUV(n,s,N-6,N-3,N-2,N-1);Be(Fe[0]),Be(Fe[1]),Be(Fe[3]),Be(Fe[1]),Be(Fe[2]),Be(Fe[3])}function qe(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function Be(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ul[s.type]().fromJSON(s)),new Ea(n,e.options)}}const qf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],h=e[s*3],f=e[s*3+1];return[new be(r,a),new be(o,c),new be(h,f)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],h=e[n*3],f=e[n*3+1],u=e[n*3+2],l=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new be(a,1-c),new be(h,1-u),new be(l,1-m),new be(x,1-p)]:[new be(o,1-c),new be(f,1-u),new be(d,1-m),new be(g,1-p)]}};function Yf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Us extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,u=e/o,l=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<f;p++){const M=p*l-a;for(let S=0;S<h;S++){const b=S*u-r;m.push(b,-M,0),x.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const S=M+h*p,b=M+h*(p+1),T=M+1+h*(p+1),y=M+1+h*p;d.push(S,b,y),d.push(b,T,y)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.width,e.height,e.widthSegments,e.heightSegments)}}class Gl extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let h=0;const f=[],u=new L,l=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const M=[],S=p/n;let b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){const y=T/t;u.x=-e*Math.cos(s+y*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+y*r)*Math.sin(a+S*o),m.push(u.x,u.y,u.z),l.copy(u).normalize(),x.push(l.x,l.y,l.z),g.push(y+b,1-S),M.push(h++)}f.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const S=f[p][M+1],b=f[p][M],T=f[p+1][M],y=f[p+1][M+1];(p!==0||a>0)&&d.push(S,b,y),(p!==n-1||c<Math.PI)&&d.push(b,T,y)}this.setIndex(d),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(x,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ds(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function $t(i){const e={};for(let t=0;t<i.length;t++){const n=Ds(i[t]);for(const s in n)e[s]=n[s]}return e}function $f(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Zf={clone:Ds,merge:$t};var jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=$f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Jf extends Dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jn extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qf extends Yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ep extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tp extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Vc extends Gi{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Gc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Hc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Hc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class np{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){const u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,l=h.length;u<l;u+=2){const d=h[u],m=h[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ip=new np;class Ta{constructor(e){this.manager=e!==void 0?e:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";const jn={};class sp extends Error{constructor(e,t){super(e),this.response=t}}class gu extends Ta{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Gc.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(jn[e]!==void 0){jn[e].push({onLoad:t,onProgress:n,onError:s});return}jn[e]=[],jn[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const f=jn[e],u=h.body.getReader(),l=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),d=l?parseInt(l):0,m=d!==0;let x=0;const g=new ReadableStream({start(p){M();function M(){u.read().then(({done:S,value:b})=>{if(S)p.close();else{x+=b.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let y=0,C=f.length;y<C;y++){const v=f[y];v.onProgress&&v.onProgress(T)}p.enqueue(b),M()}},S=>{p.error(S)})}}});return new Response(g)}else throw new sp(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return h.json();default:if(o==="")return h.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),l=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(l);return h.arrayBuffer().then(m=>d.decode(m))}}}).then(h=>{Gc.add(`file:${e}`,h);const f=jn[e];delete jn[e];for(let u=0,l=f.length;u<l;u++){const d=f[u];d.onLoad&&d.onLoad(h)}}).catch(h=>{const f=jn[e];if(f===void 0)throw this.manager.itemError(e),h;delete jn[e];for(let u=0,l=f.length;u<l;u++){const d=f[u];d.onError&&d.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Hl extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class rp extends Hl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const oo=new ht,Wc=new L,Xc=new L;class xu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oo,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===fr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const $r=new L,Zr=new Gn,Fn=new L;class bu extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($r,Zr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Zr,Fn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose($r,Zr,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Zr,Fn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const pi=new L,qc=new be,Yc=new be;class un extends bu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,qc,Yc),t.subVectors(Yc,qc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ap extends xu{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}}class op extends Hl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ap}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Wl extends bu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lp extends xu{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xl extends Hl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new lp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const cs=-90,hs=1;class cp extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(cs,hs,e,t);s.layers=this.layers,this.add(s);const r=new un(cs,hs,e,t);r.layers=this.layers,this.add(r);const a=new un(cs,hs,e,t);a.layers=this.layers,this.add(a);const o=new un(cs,hs,e,t);o.layers=this.layers,this.add(o);const c=new un(cs,hs,e,t);c.layers=this.layers,this.add(c);const h=new un(cs,hs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const h of t)this.remove(h);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,h,f]=this.children,u=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,l,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class hp extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const $c=new ht;class Ns{constructor(e,t,n=0,s=1/0){this.ray=new wa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $c.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($c),this}intersectObject(e,t=!0,n=[]){return ml(e,this,n,t),n.sort(Zc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ml(e[s],this,n,t);return n.sort(Zc),n}}function Zc(i,e){return i.distance-e.distance}function ml(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ml(r[a],e,t,!0)}}class jc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class _u extends df{constructor(e=10,t=10,n=4473924,s=8947848){n=new tt(n),s=new tt(s);const r=t/2,a=e/t,o=e/2,c=[],h=[];for(let l=0,d=0,m=-o;l<=t;l++,m+=a){c.push(-o,0,m,o,0,m),c.push(m,0,-o,m,0,o);const x=l===r?n:s;x.toArray(h,d),d+=3,x.toArray(h,d),d+=3,x.toArray(h,d),d+=3,x.toArray(h,d),d+=3}const f=new bt;f.setAttribute("position",new gt(c,3)),f.setAttribute("color",new gt(h,3));const u=new Gi({vertexColors:!0,toneMapped:!1});super(f,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class up{constructor(){this.type="ShapePath",this.color=new tt,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new dl,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){const M=[];for(let S=0,b=p.length;S<b;S++){const T=p[S],y=new aa;y.curves=T.curves,M.push(y)}return M}function n(p,M){const S=M.length;let b=!1;for(let T=S-1,y=0;y<S;T=y++){let C=M[T],v=M[y],E=v.x-C.x,U=v.y-C.y;if(Math.abs(U)>Number.EPSILON){if(U<0&&(C=M[y],E=-E,v=M[T],U=-U),p.y<C.y||p.y>v.y)continue;if(p.y===C.y){if(p.x===C.x)return!0}else{const R=U*(p.x-C.x)-E*(p.y-C.y);if(R===0)return!0;if(R<0)continue;b=!b}}else{if(p.y!==C.y)continue;if(v.x<=p.x&&p.x<=C.x||C.x<=p.x&&p.x<=v.x)return!0}}return b}const s=Oi.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,c;const h=[];if(r.length===1)return o=r[0],c=new aa,c.curves=o.curves,h.push(c),h;let f=!s(r[0].getPoints());f=e?!f:f;const u=[],l=[];let d=[],m=0,x;l[m]=void 0,d[m]=[];for(let p=0,M=r.length;p<M;p++)o=r[p],x=o.getPoints(),a=s(x),a=e?!a:a,a?(!f&&l[m]&&m++,l[m]={s:new aa,p:x},l[m].s.curves=o.curves,f&&m++,d[m]=[]):d[m].push({h:o,p:x[0]});if(!l[0])return t(r);if(l.length>1){let p=!1,M=0;for(let S=0,b=l.length;S<b;S++)u[S]=[];for(let S=0,b=l.length;S<b;S++){const T=d[S];for(let y=0;y<T.length;y++){const C=T[y];let v=!0;for(let E=0;E<l.length;E++)n(C.p,l[E].p)&&(S!==E&&M++,v?(v=!1,u[E].push(C)):p=!0);v&&u[S].push(C)}}M>0&&p===!1&&(d=u)}let g;for(let p=0,M=l.length;p<M;p++){c=l[p].s,h.push(c),g=d[p];for(let S=0,b=g.length;S<b;S++)c.holes.push(g[S].h)}return h}}class dp extends Wi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){We("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Kc(i,e,t,n){const s=fp(n);switch(t){case jh:return i*e;case Al:return i*e/s.components*s.byteLength;case Cl:return i*e/s.components*s.byteLength;case Rs:return i*e*2/s.components*s.byteLength;case Rl:return i*e*2/s.components*s.byteLength;case Kh:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Pl:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:case No:return Math.max(i,16)*Math.max(e,8)/4;case Io:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case Oo:case Bo:case ko:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sl:case rl:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ol:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fp(i){switch(i){case dn:case qh:return{byteLength:1,components:1};case ur:case Yh:case si:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case Vn:case wl:case Rn:return{byteLength:4,components:1};case $h:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ml}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ml);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pp(i){const e=new WeakMap;function t(o,c){const h=o.array,f=o.usage,u=h.byteLength,l=i.createBuffer();i.bindBuffer(c,l),i.bufferData(c,h,f),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:l,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){const f=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort((d,m)=>d.start-m.start);let l=0;for(let d=1;d<u.length;d++){const m=u[l],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++l,u[l]=x)}u.length=l+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,Sm=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Um=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Bm=`#define STANDARD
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
}`,zm=`#define STANDARD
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
}`,km=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 color;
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
}`,qm=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:xp,alphamap_pars_fragment:bp,alphatest_fragment:_p,alphatest_pars_fragment:vp,aomap_fragment:Mp,aomap_pars_fragment:Sp,batching_pars_vertex:yp,batching_vertex:wp,begin_vertex:Ep,beginnormal_vertex:Tp,bsdfs:Ap,iridescence_fragment:Cp,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Ip,color_fragment:Fp,color_pars_fragment:Up,color_pars_vertex:Np,color_vertex:Op,common:Bp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Zp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:o0,envmap_vertex:Kp,fog_vertex:Jp,fog_pars_vertex:Qp,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:v0,map_fragment:M0,map_pars_fragment:S0,map_particle_fragment:y0,map_particle_pars_fragment:w0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:C0,morphnormal_vertex:R0,morphtarget_pars_vertex:P0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:I0,normal_pars_fragment:F0,normal_pars_vertex:U0,normal_vertex:N0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:V0,opaque_fragment:G0,packing:H0,premultiplied_alpha_fragment:W0,project_vertex:X0,dithering_fragment:q0,dithering_pars_fragment:Y0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:K0,shadowmap_vertex:J0,shadowmask_pars_fragment:Q0,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:am,tonemapping_pars_fragment:om,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:hm,uv_pars_vertex:um,uv_vertex:dm,worldpos_vertex:fm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:xm,cube_vert:bm,cube_frag:_m,depth_vert:vm,depth_frag:Mm,distance_vert:Sm,distance_frag:ym,equirect_vert:wm,equirect_frag:Em,linedashed_vert:Tm,linedashed_frag:Am,meshbasic_vert:Cm,meshbasic_frag:Rm,meshlambert_vert:Pm,meshlambert_frag:Lm,meshmatcap_vert:Dm,meshmatcap_frag:Im,meshnormal_vert:Fm,meshnormal_frag:Um,meshphong_vert:Nm,meshphong_frag:Om,meshphysical_vert:Bm,meshphysical_frag:zm,meshtoon_vert:km,meshtoon_frag:Vm,points_vert:Gm,points_frag:Hm,shadow_vert:Wm,shadow_frag:Xm,sprite_vert:qm,sprite_frag:Ym},ye={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Nn={basic:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:$t([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:$t([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new tt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:$t([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:$t([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:$t([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:$t([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:$t([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:$t([ye.lights,ye.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Nn.physical={uniforms:$t([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const jr={r:0,b:0,g:0},Ri=new Ln,$m=new ht;function Zm(i,e,t,n,s,r){const a=new tt(0);let o=s===!0?0:1,c,h,f=null,u=0,l=null;function d(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){const b=M.backgroundBlurriness>0;S=e.get(S,b)}return S}function m(M){let S=!1;const b=d(M);b===null?g(a,o):b&&b.isColor&&(g(b,1),S=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,S){const b=d(S);b&&(b.isCubeTexture||b.mapping===ya)?(h===void 0&&(h=new ct(new Fs(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Ds(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,y,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Ri.copy(S.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(Ri)),h.material.toneMapped=st.getTransfer(b.colorSpace)!==ut,(f!==b||u!==b.version||l!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,u=b.version,l=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ct(new Us(2,2),new Dn({name:"BackgroundMaterial",uniforms:Ds(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=st.getTransfer(b.colorSpace)!==ut,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||l!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,l=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,S){M.getRGB(jr,mu(i)),t.buffers.color.setClear(jr.r,jr.g,jr.b,S,r)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:m,addToRenderList:x,dispose:p}}function jm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null);let r=s,a=!1;function o(R,B,k,I,F){let O=!1;const z=u(R,I,k,B);r!==z&&(r=z,h(r.object)),O=d(R,I,k,F),O&&m(R,I,k,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(R,B,k,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function h(R){return i.bindVertexArray(R)}function f(R){return i.deleteVertexArray(R)}function u(R,B,k,I){const F=I.wireframe===!0;let O=n[B.id];O===void 0&&(O={},n[B.id]=O);const z=R.isInstancedMesh===!0?R.id:0;let X=O[z];X===void 0&&(X={},O[z]=X);let Y=X[k.id];Y===void 0&&(Y={},X[k.id]=Y);let Z=Y[F];return Z===void 0&&(Z=l(c()),Y[F]=Z),Z}function l(R){const B=[],k=[],I=[];for(let F=0;F<t;F++)B[F]=0,k[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:I,object:R,attributes:{},index:null}}function d(R,B,k,I){const F=r.attributes,O=B.attributes;let z=0;const X=k.getAttributes();for(const Y in X)if(X[Y].location>=0){const K=F[Y];let ae=O[Y];if(ae===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor)),K===void 0||K.attribute!==ae||ae&&K.data!==ae.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function m(R,B,k,I){const F={},O=B.attributes;let z=0;const X=k.getAttributes();for(const Y in X)if(X[Y].location>=0){let K=O[Y];K===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));const ae={};ae.attribute=K,K&&K.data&&(ae.data=K.data),F[Y]=ae,z++}r.attributes=F,r.attributesNum=z,r.index=I}function x(){const R=r.newAttributes;for(let B=0,k=R.length;B<k;B++)R[B]=0}function g(R){p(R,0)}function p(R,B){const k=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;k[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),F[R]!==B&&(i.vertexAttribDivisor(R,B),F[R]=B)}function M(){const R=r.newAttributes,B=r.enabledAttributes;for(let k=0,I=B.length;k<I;k++)B[k]!==R[k]&&(i.disableVertexAttribArray(k),B[k]=0)}function S(R,B,k,I,F,O,z){z===!0?i.vertexAttribIPointer(R,B,k,F,O):i.vertexAttribPointer(R,B,k,I,F,O)}function b(R,B,k,I){x();const F=I.attributes,O=k.getAttributes(),z=B.defaultAttributeValues;for(const X in O){const Y=O[X];if(Y.location>=0){let Z=F[X];if(Z===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),Z!==void 0){const K=Z.normalized,ae=Z.itemSize,fe=e.get(Z);if(fe===void 0)continue;const ke=fe.buffer,Xe=fe.type,j=fe.bytesPerElement,ie=Xe===i.INT||Xe===i.UNSIGNED_INT||Z.gpuType===wl;if(Z.isInterleavedBufferAttribute){const oe=Z.data,Se=oe.stride,ve=Z.offset;if(oe.isInstancedInterleavedBuffer){for(let Pe=0;Pe<Y.locationSize;Pe++)p(Y.location+Pe,oe.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Pe=0;Pe<Y.locationSize;Pe++)g(Y.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let Pe=0;Pe<Y.locationSize;Pe++)S(Y.location+Pe,ae/Y.locationSize,Xe,K,Se*j,(ve+ae/Y.locationSize*Pe)*j,ie)}else{if(Z.isInstancedBufferAttribute){for(let oe=0;oe<Y.locationSize;oe++)p(Y.location+oe,Z.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let oe=0;oe<Y.locationSize;oe++)g(Y.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let oe=0;oe<Y.locationSize;oe++)S(Y.location+oe,ae/Y.locationSize,Xe,K,ae*j,ae/Y.locationSize*oe*j,ie)}}else if(z!==void 0){const K=z[X];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(Y.location,K);break;case 3:i.vertexAttrib3fv(Y.location,K);break;case 4:i.vertexAttrib4fv(Y.location,K);break;default:i.vertexAttrib1fv(Y.location,K)}}}}M()}function T(){E();for(const R in n){const B=n[R];for(const k in B){const I=B[k];for(const F in I){const O=I[F];for(const z in O)f(O[z].object),delete O[z];delete I[F]}}delete n[R]}}function y(R){if(n[R.id]===void 0)return;const B=n[R.id];for(const k in B){const I=B[k];for(const F in I){const O=I[F];for(const z in O)f(O[z].object),delete O[z];delete I[F]}}delete n[R.id]}function C(R){for(const B in n){const k=n[B];for(const I in k){const F=k[I];if(F[R.id]===void 0)continue;const O=F[R.id];for(const z in O)f(O[z].object),delete O[z];delete F[R.id]}}}function v(R){for(const B in n){const k=n[B],I=R.isInstancedMesh===!0?R.id:0,F=k[I];if(F!==void 0){for(const O in F){const z=F[O];for(const X in z)f(z[X].object),delete z[X];delete F[O]}delete k[I],Object.keys(k).length===0&&delete n[B]}}}function E(){U(),a=!0,r!==s&&(r=s,h(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:U,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Km(i,e,t){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),t.update(f,n,1)}function a(h,f,u){u!==0&&(i.drawArraysInstanced(n,h,f,u),t.update(f,n,u))}function o(h,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,u);let d=0;for(let m=0;m<u;m++)d+=f[m];t.update(d,n,1)}function c(h,f,u,l){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h.length;m++)a(h[m],f[m],l[m]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,f,0,l,0,u);let m=0;for(let x=0;x<u;x++)m+=f[x]*l[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const v=C===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==dn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!v)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const f=c(h);f!==h&&(We("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);const u=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:l,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:b,maxSamples:T,samples:y}}function Qm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Kn,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){const d=u.length!==0||l||n!==0||s;return s=l,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){t=f(u,l,0)},this.setState=function(u,l,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?f(null):h();else{const M=r?0:n,S=M*4;let b=p.clippingState||null;c.value=b,b=f(m,l,S,d);for(let T=0;T!==S;++T)b[T]=t[T];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,l,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=d+x*4,M=l.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,b=d;S!==x;++S,b+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}const _i=4,Jc=[.125,.215,.35,.446,.526,.582],Ii=20,e1=256,Ys=new Wl,Qc=new tt;let lo=null,co=0,ho=0,uo=!1;const t1=new L;class gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=t1}=r;lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(lo,co,ho),this._renderer.xr.enabled=uo,e.scissorTest=!1,us(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:si,format:Pn,colorSpace:Ps,depthBuffer:!1},s=eh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=n1(r)),this._blurMaterial=s1(r,e,t),this._ggxMaterial=i1(r,e,t)}return s}_compileMaterial(e){const t=new ct(new bt,e);this._renderer.compile(t,Ys)}_sceneToCubeUV(e,t,n,s,r){const c=new un(90,1,t,n),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,l=u.autoClear,d=u.toneMapping;u.getClearColor(Qc),u.toneMapping=Bn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ct(new Fs,new bn({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,g=x.material;let p=!1;const M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,p=!0):(g.color.copy(Qc),p=!0);for(let S=0;S<6;S++){const b=S%3;b===0?(c.up.set(0,h[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[S],r.y,r.z)):b===1?(c.up.set(0,0,h[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[S],r.z)):(c.up.set(0,h[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[S]));const T=this._cubeSize;us(s,b*T,S>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(x,c),u.render(e,c)}u.toneMapping=d,u.autoClear=l,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Vi||e.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;us(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Ys)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,h=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),u=Math.sqrt(h*h-f*f),l=0+h*1.25,d=u*l,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-_i?n-m+_i:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=m-t,us(r,g,p,3*x,2*x),s.setRenderTarget(r),s.render(o,Ys),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,us(e,g,p,3*x,2*x),s.setRenderTarget(e),s.render(o,Ys)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&nt("blur direction must be either latitudinal or longitudinal!");const f=3,u=this._lodMeshes[s];u.material=h;const l=h.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ii-1),x=r/m,g=isFinite(r)?1+Math.floor(f*x):Ii;g>Ii&&We(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ii}`);const p=[];let M=0;for(let C=0;C<Ii;++C){const v=C/x,E=Math.exp(-v*v/2);p.push(E),C===0?M+=E:C<g&&(M+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;l.envMap.value=e.texture,l.samples.value=g,l.weights.value=p,l.latitudinal.value=a==="latitudinal",o&&(l.poleAxis.value=o);const{_lodMax:S}=this;l.dTheta.value=m,l.mipInt.value=S-n;const b=this._sizeLods[s],T=3*b*(s>S-_i?s-S+_i:0),y=4*(this._cubeSize-b);us(t,T,y,3*b,2*b),c.setRenderTarget(t),c.render(u,Ys)}}function n1(i){const e=[],t=[],n=[];let s=i;const r=i-_i+1+Jc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-_i?c=Jc[a-i+_i-1]:a===0&&(c=0),t.push(c);const h=1/(o-2),f=-h,u=1+h,l=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),S=new Float32Array(g*m*d),b=new Float32Array(p*m*d);for(let y=0;y<d;y++){const C=y%3*2/3-1,v=y>2?0:-1,E=[C,v,0,C+2/3,v,0,C+2/3,v+1,0,C,v,0,C+2/3,v+1,0,C,v+1,0];M.set(E,x*m*y),S.set(l,g*m*y);const U=[y,y,y,y,y,y];b.set(U,p*m*y)}const T=new bt;T.setAttribute("position",new Dt(M,x)),T.setAttribute("uv",new Dt(S,g)),T.setAttribute("faceIndex",new Dt(b,p)),n.push(new ct(T,null)),s>_i&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function eh(i,e,t){const n=new zn(i,e,t);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function us(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function i1(i,e,t){return new Dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:e1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function s1(i,e,t){const n=new Float32Array(Ii),s=new L(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function th(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function nh(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Aa(){return`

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
	`}class Mu extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ru(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:ni});r.uniforms.tEquirect.value=t;const a=new ct(s,r),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=qt),new cp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function r1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(l,d=!1){return l==null?null:d?a(l):r(l)}function r(l){if(l&&l.isTexture){const d=l.mapping;if(d===Da||d===Ia)if(e.has(l)){const m=e.get(l).texture;return o(m,l.mapping)}else{const m=l.image;if(m&&m.height>0){const x=new Mu(m.height);return x.fromEquirectangularTexture(i,l),e.set(l,x),l.addEventListener("dispose",h),o(x.texture,l.mapping)}else return null}}return l}function a(l){if(l&&l.isTexture){const d=l.mapping,m=d===Da||d===Ia,x=d===Vi||d===Cs;if(m||x){let g=t.get(l);const p=g!==void 0?g.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==p)return n===null&&(n=new gl(i)),g=m?n.fromEquirectangular(l,g):n.fromCubemap(l,g),g.texture.pmremVersion=l.pmremVersion,t.set(l,g),g.texture;if(g!==void 0)return g.texture;{const M=l.image;return m&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new gl(i)),g=m?n.fromEquirectangular(l):n.fromCubemap(l),g.texture.pmremVersion=l.pmremVersion,t.set(l,g),l.addEventListener("dispose",f),g.texture):null}}}return l}function o(l,d){return d===Da?l.mapping=Vi:d===Ia&&(l.mapping=Cs),l}function c(l){let d=0;const m=6;for(let x=0;x<m;x++)l[x]!==void 0&&d++;return d===m}function h(l){const d=l.target;d.removeEventListener("dispose",h);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(l){const d=l.target;d.removeEventListener("dispose",f);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function a1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&fa("WebGLRenderer: "+n+" extension not supported."),s}}}function o1(i,e,t,n){const s={},r=new WeakMap;function a(u){const l=u.target;l.index!==null&&e.remove(l.index);for(const m in l.attributes)e.remove(l.attributes[m]);l.removeEventListener("dispose",a),delete s[l.id];const d=r.get(l);d&&(e.remove(d),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(u,l){return s[l.id]===!0||(l.addEventListener("dispose",a),s[l.id]=!0,t.memory.geometries++),l}function c(u){const l=u.attributes;for(const d in l)e.update(l[d],i.ARRAY_BUFFER)}function h(u){const l=[],d=u.index,m=u.attributes.position;let x=0;if(m===void 0)return;if(d!==null){const M=d.array;x=d.version;for(let S=0,b=M.length;S<b;S+=3){const T=M[S+0],y=M[S+1],C=M[S+2];l.push(T,y,y,C,C,T)}}else{const M=m.array;x=m.version;for(let S=0,b=M.length/3-1;S<b;S+=3){const T=S+0,y=S+1,C=S+2;l.push(T,y,y,C,C,T)}}const g=new(m.count>=65535?iu:nu)(l,1);g.version=x;const p=r.get(u);p&&e.remove(p),r.set(u,g)}function f(u){const l=r.get(u);if(l){const d=u.index;d!==null&&l.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function l1(i,e,t){let n;function s(l){n=l}let r,a;function o(l){r=l.type,a=l.bytesPerElement}function c(l,d){i.drawElements(n,d,r,l*a),t.update(d,n,1)}function h(l,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,l*a,m),t.update(d,n,m))}function f(l,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,l,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(l,d,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<l.length;p++)h(l[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,l,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function c1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function h1(i,e,t){const n=new WeakMap,s=new wt;function r(a,o,c){const h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let l=n.get(o);if(l===void 0||l.count!==u){let U=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",U)};var d=U;l!==void 0&&l.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),x===!0&&(b=2),g===!0&&(b=3);let T=o.attributes.position.count*b,y=1;T>e.maxTextureSize&&(y=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const C=new Float32Array(T*y*4*u),v=new Qh(C,T,y,u);v.type=Rn,v.needsUpdate=!0;const E=b*4;for(let R=0;R<u;R++){const B=p[R],k=M[R],I=S[R],F=T*y*4*R;for(let O=0;O<B.count;O++){const z=O*E;m===!0&&(s.fromBufferAttribute(B,O),C[F+z+0]=s.x,C[F+z+1]=s.y,C[F+z+2]=s.z,C[F+z+3]=0),x===!0&&(s.fromBufferAttribute(k,O),C[F+z+4]=s.x,C[F+z+5]=s.y,C[F+z+6]=s.z,C[F+z+7]=0),g===!0&&(s.fromBufferAttribute(I,O),C[F+z+8]=s.x,C[F+z+9]=s.y,C[F+z+10]=s.z,C[F+z+11]=I.itemSize===4?s.w:1)}}l={count:u,texture:v,size:new be(T,y)},n.set(o,l),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<h.length;g++)m+=h[g];const x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function u1(i,e,t,n,s){let r=new WeakMap;function a(h){const f=s.render.frame,u=h.geometry,l=e.get(h,u);if(r.get(l)!==f&&(e.update(l),r.set(l,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==f&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){const d=h.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return l}function o(){r=new WeakMap}function c(h){const f=h.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}const d1={[zh]:"LINEAR_TONE_MAPPING",[kh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[Hh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Gh]:"CUSTOM_TONE_MAPPING"};function f1(i,e,t,n,s){const r=new zn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new zn(e,t,{type:si,depthBuffer:!1,stencilBuffer:!1}),o=new bt;o.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new gt([0,2,0,0,2,0],2));const c=new Jf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ct(o,c),f=new Wl(-1,1,1,-1,0,1);let u=null,l=null,d=!1,m,x=null,g=[],p=!1;this.setSize=function(M,S){r.setSize(M,S),a.setSize(M,S);for(let b=0;b<g.length;b++){const T=g[b];T.setSize&&T.setSize(M,S)}},this.setEffects=function(M){g=M,p=g.length>0&&g[0].isRenderPass===!0;const S=r.width,b=r.height;for(let T=0;T<g.length;T++){const y=g[T];y.setSize&&y.setSize(S,b)}},this.begin=function(M,S){if(d||M.toneMapping===Bn&&g.length===0)return!1;if(x=S,S!==null){const b=S.width,T=S.height;(r.width!==b||r.height!==T)&&this.setSize(b,T)}return p===!1&&M.setRenderTarget(r),m=M.toneMapping,M.toneMapping=Bn,!0},this.hasRenderPass=function(){return p},this.end=function(M,S){M.toneMapping=m,d=!0;let b=r,T=a;for(let y=0;y<g.length;y++){const C=g[y];if(C.enabled!==!1&&(C.render(M,T,b,S),C.needsSwap!==!1)){const v=b;b=T,T=v}}if(u!==M.outputColorSpace||l!==M.toneMapping){u=M.outputColorSpace,l=M.toneMapping,c.defines={},st.getTransfer(u)===ut&&(c.defines.SRGB_TRANSFER="");const y=d1[l];y&&(c.defines[y]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(x),M.render(h,f),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),c.dispose()}}const Su=new Kt,xl=new gr(1,1),yu=new Qh,wu=new Yd,Eu=new ru,ih=[],sh=[],rh=new Float32Array(16),ah=new Float32Array(9),oh=new Float32Array(4);function Os(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ca(i,e){let t=sh[e];t===void 0&&(t=new Int32Array(e),sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function p1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function m1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function g1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function x1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function b1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(It(t,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),Ft(t,n)}}function _1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(It(t,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),Ft(t,n)}}function v1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(It(t,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),Ft(t,n)}}function M1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function S1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function y1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function w1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function E1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function T1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function A1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function C1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function R1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xl.compareFunction=t.isReversedDepthBuffer()?Il:Dl,r=xl):r=Su,t.setTexture2D(e||r,s)}function P1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wu,s)}function L1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Eu,s)}function D1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yu,s)}function I1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return b1;case 35675:return _1;case 35676:return v1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return y1;case 35669:case 35673:return w1;case 5125:return E1;case 36294:return T1;case 36295:return A1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}function F1(i,e){i.uniform1fv(this.addr,e)}function U1(i,e){const t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function N1(i,e){const t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function O1(i,e){const t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function B1(i,e){const t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function z1(i,e){const t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function k1(i,e){const t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function V1(i,e){i.uniform1iv(this.addr,e)}function G1(i,e){i.uniform2iv(this.addr,e)}function H1(i,e){i.uniform3iv(this.addr,e)}function W1(i,e){i.uniform4iv(this.addr,e)}function X1(i,e){i.uniform1uiv(this.addr,e)}function q1(i,e){i.uniform2uiv(this.addr,e)}function Y1(i,e){i.uniform3uiv(this.addr,e)}function $1(i,e){i.uniform4uiv(this.addr,e)}function Z1(i,e,t){const n=this.cache,s=e.length,r=Ca(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xl:a=Su;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function j1(i,e,t){const n=this.cache,s=e.length,r=Ca(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wu,r[a])}function K1(i,e,t){const n=this.cache,s=e.length,r=Ca(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Eu,r[a])}function J1(i,e,t){const n=this.cache,s=e.length,r=Ca(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yu,r[a])}function Q1(i){switch(i){case 5126:return F1;case 35664:return U1;case 35665:return N1;case 35666:return O1;case 35674:return B1;case 35675:return z1;case 35676:return k1;case 5124:case 35670:return V1;case 35667:case 35671:return G1;case 35668:case 35672:return H1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return J1}}class e2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I1(t.type)}}class t2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q1(t.type)}}class n2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function lh(i,e){i.seq.push(e),i.map[e.id]=e}function i2(i,e,t){const n=i.name,s=n.length;for(fo.lastIndex=0;;){const r=fo.exec(n),a=fo.lastIndex;let o=r[1];const c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){lh(t,h===void 0?new e2(o,i,e):new t2(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new n2(o),lh(t,u)),t=u}}}class oa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);i2(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function ch(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const s2=37297;let r2=0;function a2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const hh=new Ke;function o2(i){st._getMatrix(hh,st.workingColorSpace,i);const e=`mat3( ${hh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+a2(i.getShaderSource(e),o)}else return r}function l2(i,e){const t=o2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const c2={[zh]:"Linear",[kh]:"Reinhard",[Vh]:"Cineon",[yl]:"ACESFilmic",[Hh]:"AgX",[Wh]:"Neutral",[Gh]:"Custom"};function h2(i,e){const t=c2[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kr=new L;function u2(){st.getLuminanceCoefficients(Kr);const i=Kr.x.toFixed(4),e=Kr.y.toFixed(4),t=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function f2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function p2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function tr(i){return i!==""}function dh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const m2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(m2,x2)}const g2=new Map;function x2(i,e){let t=Je[e];if(t===void 0){const n=g2.get(e);if(n!==void 0)t=Je[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bl(t)}const b2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(b2,_2)}function _2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const v2={[ta]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function M2(i){return v2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const S2={[Vi]:"ENVMAP_TYPE_CUBE",[Cs]:"ENVMAP_TYPE_CUBE",[ya]:"ENVMAP_TYPE_CUBE_UV"};function y2(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":S2[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const w2={[Cs]:"ENVMAP_MODE_REFRACTION"};function E2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const T2={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function A2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T2[i.combine]||"ENVMAP_BLENDING_NONE"}function C2(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function R2(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=M2(t),h=y2(t),f=E2(t),u=A2(t),l=C2(t),d=d2(t),m=f2(r),x=s.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(tr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(tr).join(`
`),p.length>0&&(p+=`
`)):(g=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),p=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Bn?h2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,l2("linearToOutputTexel",t.outputColorSpace),u2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tr).join(`
`)),a=bl(a),a=dh(a,t),a=fh(a,t),o=bl(o),o=dh(o,t),o=fh(o,t),a=ph(a),o=ph(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+g+a,b=M+p+o,T=ch(s,s.VERTEX_SHADER,S),y=ch(s,s.FRAGMENT_SHADER,b);s.attachShader(x,T),s.attachShader(x,y),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(y)||"",F=B.trim(),O=k.trim(),z=I.trim();let X=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,y);else{const Z=uh(s,T,"vertex"),K=uh(s,y,"fragment");nt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+Z+`
`+K)}else F!==""?We("WebGLProgram: Program Info Log:",F):(O===""||z==="")&&(Y=!1);Y&&(R.diagnostics={runnable:X,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(T),s.deleteShader(y),v=new oa(s,x),E=p2(s,x)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(x,s2)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=y,this}let P2=0;class L2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new D2(e),t.set(e,n)),n}}class D2{constructor(e){this.id=P2++,this.code=e,this.usedTimes=0}}function I2(i,e,t,n,s,r){const a=new Nl,o=new L2,c=new Set,h=[],f=new Map,u=n.logarithmicDepthBuffer;let l=n.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,E,U,R,B){const k=R.fog,I=B.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||F,O),X=z&&z.mapping===ya?z.image.height:null,Y=d[v.type];v.precision!==null&&(l=n.getMaxPrecision(v.precision),l!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",l,"instead."));const Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=Z!==void 0?Z.length:0;let ae=0;I.morphAttributes.position!==void 0&&(ae=1),I.morphAttributes.normal!==void 0&&(ae=2),I.morphAttributes.color!==void 0&&(ae=3);let fe,ke,Xe,j;if(Y){const at=Nn[Y];fe=at.vertexShader,ke=at.fragmentShader}else fe=v.vertexShader,ke=v.fragmentShader,o.update(v),Xe=o.getVertexShaderID(v),j=o.getFragmentShaderID(v);const ie=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Se=B.isInstancedMesh===!0,ve=B.isBatchedMesh===!0,Pe=!!v.map,qe=!!v.matcap,Be=!!z,se=!!v.aoMap,le=!!v.lightMap,Q=!!v.bumpMap,ue=!!v.normalMap,N=!!v.displacementMap,Fe=!!v.emissiveMap,xe=!!v.metalnessMap,Ue=!!v.roughnessMap,ce=v.anisotropy>0,D=v.clearcoat>0,w=v.dispersion>0,G=v.iridescence>0,ee=v.sheen>0,re=v.transmission>0,ne=ce&&!!v.anisotropyMap,Me=D&&!!v.clearcoatMap,pe=D&&!!v.clearcoatNormalMap,Ne=D&&!!v.clearcoatRoughnessMap,Ge=G&&!!v.iridescenceMap,he=G&&!!v.iridescenceThicknessMap,me=ee&&!!v.sheenColorMap,De=ee&&!!v.sheenRoughnessMap,Ie=!!v.specularMap,we=!!v.specularColorMap,$e=!!v.specularIntensityMap,H=re&&!!v.transmissionMap,_e=re&&!!v.thicknessMap,ge=!!v.gradientMap,Ae=!!v.alphaMap,de=v.alphaTest>0,te=!!v.alphaHash,Le=!!v.extensions;let Ye=Bn;v.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ye=i.toneMapping);const dt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:fe,fragmentShader:ke,defines:v.defines,customVertexShaderID:Xe,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:l,batching:ve,batchingColor:ve&&B._colorsTexture!==null,instancing:Se,instancingColor:Se&&B.instanceColor!==null,instancingMorph:Se&&B.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ps,alphaToCoverage:!!v.alphaToCoverage,map:Pe,matcap:qe,envMap:Be,envMapMode:Be&&z.mapping,envMapCubeUVHeight:X,aoMap:se,lightMap:le,bumpMap:Q,normalMap:ue,displacementMap:N,emissiveMap:Fe,normalMapObjectSpace:ue&&v.normalMapType===md,normalMapTangentSpace:ue&&v.normalMapType===Ll,metalnessMap:xe,roughnessMap:Ue,anisotropy:ce,anisotropyMap:ne,clearcoat:D,clearcoatMap:Me,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ne,dispersion:w,iridescence:G,iridescenceMap:Ge,iridescenceThicknessMap:he,sheen:ee,sheenColorMap:me,sheenRoughnessMap:De,specularMap:Ie,specularColorMap:we,specularIntensityMap:$e,transmission:re,transmissionMap:H,thicknessMap:_e,gradientMap:ge,opaque:v.transparent===!1&&v.blending===ws&&v.alphaToCoverage===!1,alphaMap:Ae,alphaTest:de,alphaHash:te,combine:v.combine,mapUv:Pe&&m(v.map.channel),aoMapUv:se&&m(v.aoMap.channel),lightMapUv:le&&m(v.lightMap.channel),bumpMapUv:Q&&m(v.bumpMap.channel),normalMapUv:ue&&m(v.normalMap.channel),displacementMapUv:N&&m(v.displacementMap.channel),emissiveMapUv:Fe&&m(v.emissiveMap.channel),metalnessMapUv:xe&&m(v.metalnessMap.channel),roughnessMapUv:Ue&&m(v.roughnessMap.channel),anisotropyMapUv:ne&&m(v.anisotropyMap.channel),clearcoatMapUv:Me&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:pe&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:De&&m(v.sheenRoughnessMap.channel),specularMapUv:Ie&&m(v.specularMap.channel),specularColorMapUv:we&&m(v.specularColorMap.channel),specularIntensityMapUv:$e&&m(v.specularIntensityMap.channel),transmissionMapUv:H&&m(v.transmissionMap.channel),thicknessMapUv:_e&&m(v.thicknessMap.channel),alphaMapUv:Ae&&m(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ue||ce),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(Pe||Ae),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:B.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ae,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===ut,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vt,flipSided:v.side===jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function g(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const U in v.defines)E.push(U),E.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(p(E,v),M(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function p(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function M(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),v.push(a.mask)}function S(v){const E=d[v.type];let U;if(E){const R=Nn[E];U=Zf.clone(R.uniforms)}else U=v.uniforms;return U}function b(v,E){let U=f.get(E);return U!==void 0?++U.usedTimes:(U=new R2(i,E,v,s),h.push(U),f.set(E,U)),U}function T(v){if(--v.usedTimes===0){const E=h.indexOf(v);h[E]=h[h.length-1],h.pop(),f.delete(v.cacheKey),v.destroy()}}function y(v){o.remove(v)}function C(){o.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:S,acquireProgram:b,releaseProgram:T,releaseShaderCache:y,programs:h,dispose:C}}function F2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(l){let d=0;return l.isInstancedMesh&&(d+=2),l.isSkinnedMesh&&(d+=1),d}function o(l,d,m,x,g,p){let M=i[e];return M===void 0?(M={id:l.id,object:l,geometry:d,material:m,materialVariant:a(l),groupOrder:x,renderOrder:l.renderOrder,z:g,group:p},i[e]=M):(M.id=l.id,M.object=l,M.geometry=d,M.material=m,M.materialVariant=a(l),M.groupOrder=x,M.renderOrder=l.renderOrder,M.z=g,M.group=p),e++,M}function c(l,d,m,x,g,p){const M=o(l,d,m,x,g,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function h(l,d,m,x,g,p){const M=o(l,d,m,x,g,p);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function f(l,d){t.length>1&&t.sort(l||U2),n.length>1&&n.sort(d||gh),s.length>1&&s.sort(d||gh)}function u(){for(let l=e,d=i.length;l<d;l++){const m=i[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:u,sort:f}}function N2(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new xh,i.set(n,[a])):s>=r.length?(a=new xh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function O2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new tt};break;case"SpotLight":t={position:new L,direction:new L,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function B2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let z2=0;function k2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V2(i){const e=new O2,t=B2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);const s=new L,r=new ht,a=new ht;function o(h){let f=0,u=0,l=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,S=0,b=0,T=0,y=0,C=0;h.sort(k2);for(let E=0,U=h.length;E<U;E++){const R=h[E],B=R.color,k=R.intensity,I=R.distance;let F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Rs?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=B.r*k,u+=B.g*k,l+=B.b*k;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],k);C++}else if(R.isDirectionalLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const z=R.shadow,X=t.get(R);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=O,d++}else if(R.isSpotLight){const O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(B).multiplyScalar(k),O.distance=I,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[x]=O;const z=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,z.updateMatrices(R),R.castShadow&&y++),n.spotLightMatrix[x]=z.matrix,R.castShadow){const X=t.get(R);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=F,b++}x++}else if(R.isRectAreaLight){const O=e.get(R);O.color.copy(B).multiplyScalar(k),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=O,g++}else if(R.isPointLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const z=R.shadow,X=t.get(R);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=O,m++}else if(R.isHemisphereLight){const O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(k),O.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=l;const v=n.hash;(v.directionalLength!==d||v.pointLength!==m||v.spotLength!==x||v.rectAreaLength!==g||v.hemiLength!==p||v.numDirectionalShadows!==M||v.numPointShadows!==S||v.numSpotShadows!==b||v.numSpotMaps!==T||v.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+T-y,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=C,v.directionalLength=d,v.pointLength=m,v.spotLength=x,v.rectAreaLength=g,v.hemiLength=p,v.numDirectionalShadows=M,v.numPointShadows=S,v.numSpotShadows=b,v.numSpotMaps=T,v.numLightProbes=C,n.version=z2++)}function c(h,f){let u=0,l=0,d=0,m=0,x=0;const g=f.matrixWorldInverse;for(let p=0,M=h.length;p<M;p++){const S=h[p];if(S.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(S.isSpotLight){const b=n.spot[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const b=n.rectArea[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){const b=n.point[l];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),l++}else if(S.isHemisphereLight){const b=n.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function bh(i){const e=new V2(i),t=[],n=[];function s(f){h.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function G2(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new bh(i),e.set(s,[o])):r>=a.length?(o=new bh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const H2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W2=`uniform sampler2D shadow_pass;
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
}`,X2=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],q2=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],_h=new ht,$s=new L,po=new L;function Y2(i,e,t){let n=new Ol;const s=new be,r=new be,a=new wt,o=new ep,c=new tp,h={},f=t.maxTextureSize,u={[Mi]:jt,[jt]:Mi,[vt]:vt},l=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:H2,fragmentShader:W2}),d=l.clone();d.defines.HORIZONTAL_PASS=1;const m=new bt;m.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ct(m,l),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let p=this.type;this.render=function(y,C,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===qu&&(We("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ta);const E=i.getRenderTarget(),U=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ni),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=p!==this.type;k&&C.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=y.length;I<F;I++){const O=y[I],z=O.shadow;if(z===void 0){We("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const X=z.getFrameExtents();s.multiply(X),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,z.mapSize.y=r.y));const Y=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Qs){if(O.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new zn(s.x,s.y,{format:Rs,type:si,minFilter:qt,magFilter:qt,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new gr(s.x,s.y,Rn),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=ri,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=kt,z.map.depthTexture.magFilter=kt}else O.isPointLight?(z.map=new Mu(s.x),z.map.depthTexture=new pf(s.x,Vn)):(z.map=new zn(s.x,s.y),z.map.depthTexture=new gr(s.x,s.y,Vn)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=ri,this.type===ta?(z.map.depthTexture.compareFunction=Y?Il:Dl,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=kt,z.map.depthTexture.magFilter=kt);z.camera.updateProjectionMatrix()}const Z=z.map.isWebGLCubeRenderTarget?6:1;for(let K=0;K<Z;K++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,K),i.clear();else{K===0&&(i.setRenderTarget(z.map),i.clear());const ae=z.getViewport(K);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),B.viewport(a)}if(O.isPointLight){const ae=z.camera,fe=z.matrix,ke=O.distance||ae.far;ke!==ae.far&&(ae.far=ke,ae.updateProjectionMatrix()),$s.setFromMatrixPosition(O.matrixWorld),ae.position.copy($s),po.copy(ae.position),po.add(X2[K]),ae.up.copy(q2[K]),ae.lookAt(po),ae.updateMatrixWorld(),fe.makeTranslation(-$s.x,-$s.y,-$s.z),_h.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),z._frustum.setFromProjectionMatrix(_h,ae.coordinateSystem,ae.reversedDepth)}else z.updateMatrices(O);n=z.getFrustum(),b(C,v,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===Qs&&M(z,v),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,U,R)};function M(y,C){const v=e.update(x);l.defines.VSM_SAMPLES!==y.blurSamples&&(l.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new zn(s.x,s.y,{format:Rs,type:si})),l.uniforms.shadow_pass.value=y.map.depthTexture,l.uniforms.resolution.value=y.mapSize,l.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(C,null,v,l,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(C,null,v,d,x,null)}function S(y,C,v,E){let U=null;const R=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)U=R;else if(U=v.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const B=U.uuid,k=C.uuid;let I=h[B];I===void 0&&(I={},h[B]=I);let F=I[k];F===void 0&&(F=U.clone(),I[k]=F,C.addEventListener("dispose",T)),U=F}if(U.visible=C.visible,U.wireframe=C.wireframe,E===Qs?U.side=C.shadowSide!==null?C.shadowSide:C.side:U.side=C.shadowSide!==null?C.shadowSide:u[C.side],U.alphaMap=C.alphaMap,U.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,U.map=C.map,U.clipShadows=C.clipShadows,U.clippingPlanes=C.clippingPlanes,U.clipIntersection=C.clipIntersection,U.displacementMap=C.displacementMap,U.displacementScale=C.displacementScale,U.displacementBias=C.displacementBias,U.wireframeLinewidth=C.wireframeLinewidth,U.linewidth=C.linewidth,v.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const B=i.properties.get(U);B.light=v}return U}function b(y,C,v,E,U){if(y.visible===!1)return;if(y.layers.test(C.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===Qs)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);const k=e.update(y),I=y.material;if(Array.isArray(I)){const F=k.groups;for(let O=0,z=F.length;O<z;O++){const X=F[O],Y=I[X.materialIndex];if(Y&&Y.visible){const Z=S(y,Y,E,U);y.onBeforeShadow(i,y,C,v,k,Z,X),i.renderBufferDirect(v,null,k,Z,y,X),y.onAfterShadow(i,y,C,v,k,Z,X)}}}else if(I.visible){const F=S(y,I,E,U);y.onBeforeShadow(i,y,C,v,k,F,null),i.renderBufferDirect(v,null,k,F,y,null),y.onAfterShadow(i,y,C,v,k,F,null)}}const B=y.children;for(let k=0,I=B.length;k<I;k++)b(B[k],C,v,E,U)}function T(y){y.target.removeEventListener("dispose",T);for(const v in h){const E=h[v],U=y.target.uuid;U in E&&(E[U].dispose(),delete E[U])}}}function $2(i,e){function t(){let H=!1;const _e=new wt;let ge=null;const Ae=new wt(0,0,0,0);return{setMask:function(de){ge!==de&&!H&&(i.colorMask(de,de,de,de),ge=de)},setLocked:function(de){H=de},setClear:function(de,te,Le,Ye,dt){dt===!0&&(de*=Ye,te*=Ye,Le*=Ye),_e.set(de,te,Le,Ye),Ae.equals(_e)===!1&&(i.clearColor(de,te,Le,Ye),Ae.copy(_e))},reset:function(){H=!1,ge=null,Ae.set(-1,0,0,0)}}}function n(){let H=!1,_e=!1,ge=null,Ae=null,de=null;return{setReversed:function(te){if(_e!==te){const Le=e.get("EXT_clip_control");te?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),_e=te;const Ye=de;de=null,this.setClear(Ye)}},getReversed:function(){return _e},setTest:function(te){te?ie(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(te){ge!==te&&!H&&(i.depthMask(te),ge=te)},setFunc:function(te){if(_e&&(te=Ed[te]),Ae!==te){switch(te){case wo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=te}},setLocked:function(te){H=te},setClear:function(te){de!==te&&(de=te,_e&&(te=1-te),i.clearDepth(te))},reset:function(){H=!1,ge=null,Ae=null,de=null,_e=!1}}}function s(){let H=!1,_e=null,ge=null,Ae=null,de=null,te=null,Le=null,Ye=null,dt=null;return{setTest:function(at){H||(at?ie(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(at){_e!==at&&!H&&(i.stencilMask(at),_e=at)},setFunc:function(at,Ce,Ze){(ge!==at||Ae!==Ce||de!==Ze)&&(i.stencilFunc(at,Ce,Ze),ge=at,Ae=Ce,de=Ze)},setOp:function(at,Ce,Ze){(te!==at||Le!==Ce||Ye!==Ze)&&(i.stencilOp(at,Ce,Ze),te=at,Le=Ce,Ye=Ze)},setLocked:function(at){H=at},setClear:function(at){dt!==at&&(i.clearStencil(at),dt=at)},reset:function(){H=!1,_e=null,ge=null,Ae=null,de=null,te=null,Le=null,Ye=null,dt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,h=new WeakMap;let f={},u={},l=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,S=null,b=null,T=null,y=null,C=new tt(0,0,0),v=0,E=!1,U=null,R=null,B=null,k=null,I=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=z>=1):X.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=z>=2);let Y=null,Z={};const K=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),fe=new wt().fromArray(K),ke=new wt().fromArray(ae);function Xe(H,_e,ge,Ae){const de=new Uint8Array(4),te=i.createTexture();i.bindTexture(H,te),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ge;Le++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(_e+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return te}const j={};j[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(As),Q(!1),ue(ac),ie(i.CULL_FACE),se(ni);function ie(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function oe(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function Se(H,_e){return u[H]!==_e?(i.bindFramebuffer(H,_e),u[H]=_e,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function ve(H,_e){let ge=d,Ae=!1;if(H){ge=l.get(_e),ge===void 0&&(ge=[],l.set(_e,ge));const de=H.textures;if(ge.length!==de.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Le=de.length;te<Le;te++)ge[te]=i.COLOR_ATTACHMENT0+te;ge.length=de.length,Ae=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ge)}function Pe(H){return m!==H?(i.useProgram(H),m=H,!0):!1}const qe={[Di]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};qe[ju]=i.MIN,qe[Ku]=i.MAX;const Be={[Ju]:i.ZERO,[Qu]:i.ONE,[ed]:i.SRC_COLOR,[So]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[yo]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function se(H,_e,ge,Ae,de,te,Le,Ye,dt,at){if(H===ni){x===!0&&(oe(i.BLEND),x=!1);return}if(x===!1&&(ie(i.BLEND),x=!0),H!==Yu){if(H!==g||at!==E){if((p!==Di||b!==Di)&&(i.blendEquation(i.FUNC_ADD),p=Di,b=Di),at)switch(H){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",H);break}else switch(H){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",H);break}M=null,S=null,T=null,y=null,C.set(0,0,0),v=0,g=H,E=at}return}de=de||_e,te=te||ge,Le=Le||Ae,(_e!==p||de!==b)&&(i.blendEquationSeparate(qe[_e],qe[de]),p=_e,b=de),(ge!==M||Ae!==S||te!==T||Le!==y)&&(i.blendFuncSeparate(Be[ge],Be[Ae],Be[te],Be[Le]),M=ge,S=Ae,T=te,y=Le),(Ye.equals(C)===!1||dt!==v)&&(i.blendColor(Ye.r,Ye.g,Ye.b,dt),C.copy(Ye),v=dt),g=H,E=!1}function le(H,_e){H.side===vt?oe(i.CULL_FACE):ie(i.CULL_FACE);let ge=H.side===jt;_e&&(ge=!ge),Q(ge),H.blending===ws&&H.transparent===!1?se(ni):se(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ae=H.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(H){U!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),U=H)}function ue(H){H!==Wu?(ie(i.CULL_FACE),H!==R&&(H===ac?i.cullFace(i.BACK):H===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),R=H}function N(H){H!==B&&(O&&i.lineWidth(H),B=H)}function Fe(H,_e,ge){H?(ie(i.POLYGON_OFFSET_FILL),(k!==_e||I!==ge)&&(k=_e,I=ge,a.getReversed()&&(_e=-_e),i.polygonOffset(_e,ge))):oe(i.POLYGON_OFFSET_FILL)}function xe(H){H?ie(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function Ue(H){H===void 0&&(H=i.TEXTURE0+F-1),Y!==H&&(i.activeTexture(H),Y=H)}function ce(H,_e,ge){ge===void 0&&(Y===null?ge=i.TEXTURE0+F-1:ge=Y);let Ae=Z[ge];Ae===void 0&&(Ae={type:void 0,texture:void 0},Z[ge]=Ae),(Ae.type!==H||Ae.texture!==_e)&&(Y!==ge&&(i.activeTexture(ge),Y=ge),i.bindTexture(H,_e||j[H]),Ae.type=H,Ae.texture=_e)}function D(){const H=Z[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function ee(){try{i.texSubImage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function re(){try{i.texSubImage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function pe(){try{i.texStorage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function Ne(){try{i.texStorage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function Ge(){try{i.texImage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function he(){try{i.texImage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function me(H){fe.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),fe.copy(H))}function De(H){ke.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ke.copy(H))}function Ie(H,_e){let ge=h.get(_e);ge===void 0&&(ge=new WeakMap,h.set(_e,ge));let Ae=ge.get(H);Ae===void 0&&(Ae=i.getUniformBlockIndex(_e,H.name),ge.set(H,Ae))}function we(H,_e){const Ae=h.get(_e).get(H);c.get(_e)!==Ae&&(i.uniformBlockBinding(_e,Ae,H.__bindingPointIndex),c.set(_e,Ae))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Y=null,Z={},u={},l=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,S=null,b=null,T=null,y=null,C=new tt(0,0,0),v=0,E=!1,U=null,R=null,B=null,k=null,I=null,fe.set(0,0,i.canvas.width,i.canvas.height),ke.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:oe,bindFramebuffer:Se,drawBuffers:ve,useProgram:Pe,setBlending:se,setMaterial:le,setFlipSided:Q,setCullFace:ue,setLineWidth:N,setPolygonOffset:Fe,setScissorTest:xe,activeTexture:Ue,bindTexture:ce,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:G,texImage2D:Ge,texImage3D:he,updateUBOMapping:Ie,uniformBlockBinding:we,texStorage2D:pe,texStorage3D:Ne,texSubImage2D:ee,texSubImage3D:re,compressedTexSubImage2D:ne,compressedTexSubImage3D:Me,scissor:me,viewport:De,reset:$e}}function Z2(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new be,f=new WeakMap;let u;const l=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return d?new OffscreenCanvas(D,w):da("canvas")}function x(D,w,G){let ee=1;const re=ce(D);if((re.width>G||re.height>G)&&(ee=G/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ne=Math.floor(ee*re.width),Me=Math.floor(ee*re.height);u===void 0&&(u=m(ne,Me));const pe=w?m(ne,Me):u;return pe.width=ne,pe.height=Me,pe.getContext("2d").drawImage(D,0,0,ne,Me),We("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ne+"x"+Me+")."),pe}else return"data"in D&&We("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,w,G,ee,re=!1){if(D!==null){if(i[D]!==void 0)return i[D];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ne=w;if(w===i.RED&&(G===i.FLOAT&&(ne=i.R32F),G===i.HALF_FLOAT&&(ne=i.R16F),G===i.UNSIGNED_BYTE&&(ne=i.R8)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.R8UI),G===i.UNSIGNED_SHORT&&(ne=i.R16UI),G===i.UNSIGNED_INT&&(ne=i.R32UI),G===i.BYTE&&(ne=i.R8I),G===i.SHORT&&(ne=i.R16I),G===i.INT&&(ne=i.R32I)),w===i.RG&&(G===i.FLOAT&&(ne=i.RG32F),G===i.HALF_FLOAT&&(ne=i.RG16F),G===i.UNSIGNED_BYTE&&(ne=i.RG8)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RG8UI),G===i.UNSIGNED_SHORT&&(ne=i.RG16UI),G===i.UNSIGNED_INT&&(ne=i.RG32UI),G===i.BYTE&&(ne=i.RG8I),G===i.SHORT&&(ne=i.RG16I),G===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),G===i.UNSIGNED_INT&&(ne=i.RGB32UI),G===i.BYTE&&(ne=i.RGB8I),G===i.SHORT&&(ne=i.RGB16I),G===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),G===i.UNSIGNED_INT&&(ne=i.RGBA32UI),G===i.BYTE&&(ne=i.RGBA8I),G===i.SHORT&&(ne=i.RGBA16I),G===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){const Me=re?ua:st.getTransfer(ee);G===i.FLOAT&&(ne=i.RGBA32F),G===i.HALF_FLOAT&&(ne=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ne=Me===ut?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function b(D,w){let G;return D?w===null||w===Vn||w===dr?G=i.DEPTH24_STENCIL8:w===Rn?G=i.DEPTH32F_STENCIL8:w===ur&&(G=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vn||w===dr?G=i.DEPTH_COMPONENT24:w===Rn?G=i.DEPTH_COMPONENT32F:w===ur&&(G=i.DEPTH_COMPONENT16),G}function T(D,w){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==kt&&D.minFilter!==qt?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function y(D){const w=D.target;w.removeEventListener("dispose",y),v(w),w.isVideoTexture&&f.delete(w)}function C(D){const w=D.target;w.removeEventListener("dispose",C),U(w)}function v(D){const w=n.get(D);if(w.__webglInit===void 0)return;const G=D.source,ee=l.get(G);if(ee){const re=ee[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&E(D),Object.keys(ee).length===0&&l.delete(G)}n.remove(D)}function E(D){const w=n.get(D);i.deleteTexture(w.__webglTexture);const G=D.source,ee=l.get(G);delete ee[w.__cacheKey],a.memory.textures--}function U(D){const w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let re=0;re<w.__webglFramebuffer[ee].length;re++)i.deleteFramebuffer(w.__webglFramebuffer[ee][re]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=D.textures;for(let ee=0,re=G.length;ee<re;ee++){const ne=n.get(G[ee]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(G[ee])}n.remove(D)}let R=0;function B(){R=0}function k(){const D=R;return D>=s.maxTextures&&We("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),R+=1,D}function I(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function F(D,w){const G=n.get(D);if(D.isVideoTexture&&xe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const ee=D.image;if(ee===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,D,w);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function O(D,w){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){j(G,D,w);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function z(D,w){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){j(G,D,w);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function X(D,w){const G=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&G.__version!==D.version){ie(G,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}const Y={[Lo]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},Z={[kt]:i.NEAREST,[fd]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},K={[gd]:i.NEVER,[Md]:i.ALWAYS,[xd]:i.LESS,[Dl]:i.LEQUAL,[bd]:i.EQUAL,[Il]:i.GEQUAL,[_d]:i.GREATER,[vd]:i.NOTEQUAL};function ae(D,w){if(w.type===Rn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===qt||w.magFilter===Fa||w.magFilter===wr||w.magFilter===Ui||w.minFilter===qt||w.minFilter===Fa||w.minFilter===wr||w.minFilter===Ui)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Y[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Y[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Y[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Z[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Z[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,K[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kt||w.minFilter!==wr&&w.minFilter!==Ui||w.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function fe(D,w){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",y));const ee=w.source;let re=l.get(ee);re===void 0&&(re={},l.set(ee,re));const ne=I(w);if(ne!==D.__cacheKey){re[ne]===void 0&&(re[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),re[ne].usedTimes++;const Me=re[D.__cacheKey];Me!==void 0&&(re[D.__cacheKey].usedTimes--,Me.usedTimes===0&&E(w)),D.__cacheKey=ne,D.__webglTexture=re[ne].texture}return G}function ke(D,w,G){return Math.floor(Math.floor(D/G)/w)}function Xe(D,w,G,ee){const ne=D.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,ee,w.data);else{ne.sort((he,me)=>he.start-me.start);let Me=0;for(let he=1;he<ne.length;he++){const me=ne[Me],De=ne[he],Ie=me.start+me.count,we=ke(De.start,w.width,4),$e=ke(me.start,w.width,4);De.start<=Ie+1&&we===$e&&ke(De.start+De.count-1,w.width,4)===we?me.count=Math.max(me.count,De.start+De.count-me.start):(++Me,ne[Me]=De)}ne.length=Me+1;const pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Ge=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let he=0,me=ne.length;he<me;he++){const De=ne[he],Ie=Math.floor(De.start/4),we=Math.ceil(De.count/4),$e=Ie%w.width,H=Math.floor(Ie/w.width),_e=we,ge=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,$e,H,_e,ge,G,ee,w.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ge)}}function j(D,w,G){let ee=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=i.TEXTURE_3D);const re=fe(D,w),ne=w.source;t.bindTexture(ee,D.__webglTexture,i.TEXTURE0+G);const Me=n.get(ne);if(ne.version!==Me.__version||re===!0){t.activeTexture(i.TEXTURE0+G);const pe=st.getPrimaries(st.workingColorSpace),Ne=w.colorSpace===gi?null:st.getPrimaries(w.colorSpace),Ge=w.colorSpace===gi||pe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let he=x(w.image,!1,s.maxTextureSize);he=Ue(w,he);const me=r.convert(w.format,w.colorSpace),De=r.convert(w.type);let Ie=S(w.internalFormat,me,De,w.colorSpace,w.isVideoTexture);ae(ee,w);let we;const $e=w.mipmaps,H=w.isVideoTexture!==!0,_e=Me.__version===void 0||re===!0,ge=ne.dataReady,Ae=T(w,he);if(w.isDepthTexture)Ie=b(w.format===Ni,w.type),_e&&(H?t.texStorage2D(i.TEXTURE_2D,1,Ie,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ie,he.width,he.height,0,me,De,null));else if(w.isDataTexture)if($e.length>0){H&&_e&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,$e[0].width,$e[0].height);for(let de=0,te=$e.length;de<te;de++)we=$e[de],H?ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,me,De,we.data):t.texImage2D(i.TEXTURE_2D,de,Ie,we.width,we.height,0,me,De,we.data);w.generateMipmaps=!1}else H?(_e&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,he.width,he.height),ge&&Xe(w,he,me,De)):t.texImage2D(i.TEXTURE_2D,0,Ie,he.width,he.height,0,me,De,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){H&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ie,$e[0].width,$e[0].height,he.depth);for(let de=0,te=$e.length;de<te;de++)if(we=$e[de],w.format!==Pn)if(me!==null)if(H){if(ge)if(w.layerUpdates.size>0){const Le=Kc(we.width,we.height,w.format,w.type);for(const Ye of w.layerUpdates){const dt=we.data.subarray(Ye*Le/we.data.BYTES_PER_ELEMENT,(Ye+1)*Le/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ye,we.width,we.height,1,me,dt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,he.depth,me,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ie,we.width,we.height,he.depth,0,we.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,he.depth,me,De,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ie,we.width,we.height,he.depth,0,me,De,we.data)}else{H&&_e&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,$e[0].width,$e[0].height);for(let de=0,te=$e.length;de<te;de++)we=$e[de],w.format!==Pn?me!==null?H?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,me,we.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ie,we.width,we.height,0,we.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we.width,we.height,me,De,we.data):t.texImage2D(i.TEXTURE_2D,de,Ie,we.width,we.height,0,me,De,we.data)}else if(w.isDataArrayTexture)if(H){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ie,he.width,he.height,he.depth),ge)if(w.layerUpdates.size>0){const de=Kc(he.width,he.height,w.format,w.type);for(const te of w.layerUpdates){const Le=he.data.subarray(te*de/he.data.BYTES_PER_ELEMENT,(te+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,he.width,he.height,1,me,De,Le)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,me,De,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,he.width,he.height,he.depth,0,me,De,he.data);else if(w.isData3DTexture)H?(_e&&t.texStorage3D(i.TEXTURE_3D,Ae,Ie,he.width,he.height,he.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,me,De,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,he.width,he.height,he.depth,0,me,De,he.data);else if(w.isFramebufferTexture){if(_e)if(H)t.texStorage2D(i.TEXTURE_2D,Ae,Ie,he.width,he.height);else{let de=he.width,te=he.height;for(let Le=0;Le<Ae;Le++)t.texImage2D(i.TEXTURE_2D,Le,Ie,de,te,0,me,De,null),de>>=1,te>>=1}}else if($e.length>0){if(H&&_e){const de=ce($e[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Ie,de.width,de.height)}for(let de=0,te=$e.length;de<te;de++)we=$e[de],H?ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,me,De,we):t.texImage2D(i.TEXTURE_2D,de,Ie,me,De,we);w.generateMipmaps=!1}else if(H){if(_e){const de=ce(he);t.texStorage2D(i.TEXTURE_2D,Ae,Ie,de.width,de.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,De,he)}else t.texImage2D(i.TEXTURE_2D,0,Ie,me,De,he);g(w)&&p(ee),Me.__version=ne.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ie(D,w,G){if(w.image.length!==6)return;const ee=fe(D,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);const ne=n.get(re);if(re.version!==ne.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);const Me=st.getPrimaries(st.workingColorSpace),pe=w.colorSpace===gi?null:st.getPrimaries(w.colorSpace),Ne=w.colorSpace===gi||Me===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Ge=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,me=[];for(let te=0;te<6;te++)!Ge&&!he?me[te]=x(w.image[te],!0,s.maxCubemapSize):me[te]=he?w.image[te].image:w.image[te],me[te]=Ue(w,me[te]);const De=me[0],Ie=r.convert(w.format,w.colorSpace),we=r.convert(w.type),$e=S(w.internalFormat,Ie,we,w.colorSpace),H=w.isVideoTexture!==!0,_e=ne.__version===void 0||ee===!0,ge=re.dataReady;let Ae=T(w,De);ae(i.TEXTURE_CUBE_MAP,w);let de;if(Ge){H&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,$e,De.width,De.height);for(let te=0;te<6;te++){de=me[te].mipmaps;for(let Le=0;Le<de.length;Le++){const Ye=de[Le];w.format!==Pn?Ie!==null?H?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Ye.width,Ye.height,Ie,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,$e,Ye.width,Ye.height,0,Ye.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Ye.width,Ye.height,Ie,we,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,$e,Ye.width,Ye.height,0,Ie,we,Ye.data)}}}else{if(de=w.mipmaps,H&&_e){de.length>0&&Ae++;const te=ce(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,$e,te.width,te.height)}for(let te=0;te<6;te++)if(he){H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,me[te].width,me[te].height,Ie,we,me[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,$e,me[te].width,me[te].height,0,Ie,we,me[te].data);for(let Le=0;Le<de.length;Le++){const dt=de[Le].image[te].image;H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,dt.width,dt.height,Ie,we,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,$e,dt.width,dt.height,0,Ie,we,dt.data)}}else{H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ie,we,me[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,$e,Ie,we,me[te]);for(let Le=0;Le<de.length;Le++){const Ye=de[Le];H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,Ie,we,Ye.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,$e,Ie,we,Ye.image[te])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),ne.__version=re.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function oe(D,w,G,ee,re,ne){const Me=r.convert(G.format,G.colorSpace),pe=r.convert(G.type),Ne=S(G.internalFormat,Me,pe,G.colorSpace),Ge=n.get(w),he=n.get(G);if(he.__renderTarget=w,!Ge.__hasExternalTextures){const me=Math.max(1,w.width>>ne),De=Math.max(1,w.height>>ne);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ne,Ne,me,De,w.depth,0,Me,pe,null):t.texImage2D(re,ne,Ne,me,De,0,Me,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,re,he.__webglTexture,0,N(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,re,he.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(D,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){const ee=w.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,ne=b(w.stencilBuffer,re),Me=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(w),ne,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(w),ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,D)}else{const ee=w.textures;for(let re=0;re<ee.length;re++){const ne=ee[re],Me=r.convert(ne.format,ne.colorSpace),pe=r.convert(ne.type),Ne=S(ne.internalFormat,Me,pe,ne.colorSpace);Fe(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(w),Ne,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(w),Ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(D,w,G){const ee=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=n.get(w.depthTexture);if(re.__renderTarget=w,(!re.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ee){if(re.__webglInit===void 0&&(re.__webglInit=!0,w.depthTexture.addEventListener("dispose",y)),re.__webglTexture===void 0){re.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ae(i.TEXTURE_CUBE_MAP,w.depthTexture);const Ge=r.convert(w.depthTexture.format),he=r.convert(w.depthTexture.type);let me;w.depthTexture.format===ri?me=i.DEPTH_COMPONENT24:w.depthTexture.format===Ni&&(me=i.DEPTH24_STENCIL8);for(let De=0;De<6;De++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,me,w.width,w.height,0,Ge,he,null)}}else F(w.depthTexture,0);const ne=re.__webglTexture,Me=N(w),pe=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Ne=w.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ri)Fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,pe,ne,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,pe,ne,0);else if(w.depthTexture.format===Ni)Fe(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,pe,ne,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,pe,ne,0);else throw new Error("Unknown depthTexture format")}function Pe(D){const w=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const ee=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ee}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ee=0;ee<6;ee++)ve(w.__webglFramebuffer[ee],D,ee);else{const ee=D.texture.mipmaps;ee&&ee.length>0?ve(w.__webglFramebuffer[0],D,0):ve(w.__webglFramebuffer,D,0)}else if(G){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=i.createRenderbuffer(),Se(w.__webglDepthbuffer[ee],D,!1);else{const re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ne)}}else{const ee=D.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Se(w.__webglDepthbuffer,D,!1);else{const re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(D,w,G){const ee=n.get(D);w!==void 0&&oe(ee.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Pe(D)}function Be(D){const w=D.texture,G=n.get(D),ee=n.get(w);D.addEventListener("dispose",C);const re=D.textures,ne=D.isWebGLCubeRenderTarget===!0,Me=re.length>1;if(Me||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=w.version,a.memory.textures++),ne){G.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[pe]=[];for(let Ne=0;Ne<w.mipmaps.length;Ne++)G.__webglFramebuffer[pe][Ne]=i.createFramebuffer()}else G.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let pe=0;pe<w.mipmaps.length;pe++)G.__webglFramebuffer[pe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let pe=0,Ne=re.length;pe<Ne;pe++){const Ge=n.get(re[pe]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Fe(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pe=0;pe<re.length;pe++){const Ne=re[pe];G.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pe]);const Ge=r.convert(Ne.format,Ne.colorSpace),he=r.convert(Ne.type),me=S(Ne.internalFormat,Ge,he,Ne.colorSpace,D.isXRRenderTarget===!0),De=N(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,me,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,G.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),ae(i.TEXTURE_CUBE_MAP,w);for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ne=0;Ne<w.mipmaps.length;Ne++)oe(G.__webglFramebuffer[pe][Ne],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ne);else oe(G.__webglFramebuffer[pe],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let pe=0,Ne=re.length;pe<Ne;pe++){const Ge=re[pe],he=n.get(Ge);let me=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(me=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,he.__webglTexture),ae(me,Ge),oe(G.__webglFramebuffer,D,Ge,i.COLOR_ATTACHMENT0+pe,me,0),g(Ge)&&p(me)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ee.__webglTexture),ae(pe,w),w.mipmaps&&w.mipmaps.length>0)for(let Ne=0;Ne<w.mipmaps.length;Ne++)oe(G.__webglFramebuffer[Ne],D,w,i.COLOR_ATTACHMENT0,pe,Ne);else oe(G.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,pe,0);g(w)&&p(pe),t.unbindTexture()}D.depthBuffer&&Pe(D)}function se(D){const w=D.textures;for(let G=0,ee=w.length;G<ee;G++){const re=w[G];if(g(re)){const ne=M(D),Me=n.get(re).__webglTexture;t.bindTexture(ne,Me),p(ne),t.unbindTexture()}}}const le=[],Q=[];function ue(D){if(D.samples>0){if(Fe(D)===!1){const w=D.textures,G=D.width,ee=D.height;let re=i.COLOR_BUFFER_BIT;const ne=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(D),pe=w.length>1;if(pe)for(let Ge=0;Ge<w.length;Ge++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);const Ne=D.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ge=0;Ge<w.length;Ge++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ge]);const he=n.get(w[Ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,G,ee,0,0,G,ee,re,i.NEAREST),c===!0&&(le.length=0,Q.length=0,le.push(i.COLOR_ATTACHMENT0+Ge),D.depthBuffer&&D.resolveDepthBuffer===!1&&(le.push(ne),Q.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ge=0;Ge<w.length;Ge++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ge]);const he=n.get(w[Ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ge,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function N(D){return Math.min(s.maxSamples,D.samples)}function Fe(D){const w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xe(D){const w=a.render.frame;f.get(D)!==w&&(f.set(D,w),D.update())}function Ue(D,w){const G=D.colorSpace,ee=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Ps&&G!==gi&&(st.getTransfer(G)===ut?(ee!==Pn||re!==dn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",G)),w}function ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=z,this.setTextureCube=X,this.rebindTextures=qe,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Fe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function j2(i,e){function t(n,s=gi){let r;const a=st.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Kh)return i.RGB;if(n===Pn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===Rs)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Fo||n===Uo||n===No)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ko)return r.COMPRESSED_R11_EAC;if(n===Vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Go)return r.COMPRESSED_RG11_EAC;if(n===Ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===jo||n===Ko||n===Jo||n===Qo||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ko)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const K2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J2=`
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

}`;class Q2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Dn({vertexShader:K2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e3 extends Wi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,u=null,l=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",g=new Q2,p={},M=t.getContextAttributes();let S=null,b=null;const T=[],y=[],C=new be;let v=null;const E=new un;E.viewport=new wt;const U=new un;U.viewport=new wt;const R=[E,U],B=new hp;let k=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=T[j];return ie===void 0&&(ie=new ka,T[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=T[j];return ie===void 0&&(ie=new ka,T[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=T[j];return ie===void 0&&(ie=new ka,T[j]=ie),ie.getHandSpace()};function F(j){const ie=y.indexOf(j.inputSource);if(ie===-1)return;const oe=T[ie];oe!==void 0&&(oe.update(j.inputSource,j.frame,h||a),oe.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let j=0;j<T.length;j++){const ie=y[j];ie!==null&&(y[j]=null,T[j].disconnect(ie))}k=null,I=null,g.reset();for(const j in p)delete p[j];e.setRenderTarget(S),d=null,l=null,u=null,s=null,b=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Se=null,ve=null;M.depth&&(ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=M.stencil?Ni:ri,Se=M.stencil?dr:Vn);const Pe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),l=u.createProjectionLayer(Pe),s.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),b=new zn(l.textureWidth,l.textureHeight,{format:Pn,type:dn,depthTexture:new gr(l.textureWidth,l.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}else{const oe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new zn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(j){for(let ie=0;ie<j.removed.length;ie++){const oe=j.removed[ie],Se=y.indexOf(oe);Se>=0&&(y[Se]=null,T[Se].disconnect(oe))}for(let ie=0;ie<j.added.length;ie++){const oe=j.added[ie];let Se=y.indexOf(oe);if(Se===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=y.length){y.push(oe),Se=Pe;break}else if(y[Pe]===null){y[Pe]=oe,Se=Pe;break}if(Se===-1)break}const ve=T[Se];ve&&ve.connect(oe)}}const X=new L,Y=new L;function Z(j,ie,oe){X.setFromMatrixPosition(ie.matrixWorld),Y.setFromMatrixPosition(oe.matrixWorld);const Se=X.distanceTo(Y),ve=ie.projectionMatrix.elements,Pe=oe.projectionMatrix.elements,qe=ve[14]/(ve[10]-1),Be=ve[14]/(ve[10]+1),se=(ve[9]+1)/ve[5],le=(ve[9]-1)/ve[5],Q=(ve[8]-1)/ve[0],ue=(Pe[8]+1)/Pe[0],N=qe*Q,Fe=qe*ue,xe=Se/(-Q+ue),Ue=xe*-Q;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ue),j.translateZ(xe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ve[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const ce=qe+xe,D=Be+xe,w=N-Ue,G=Fe+(Se-Ue),ee=se*Be/D*ce,re=le*Be/D*ce;j.projectionMatrix.makePerspective(w,G,ee,re,ce,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function K(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ie=j.near,oe=j.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),B.near=U.near=E.near=ie,B.far=U.far=E.far=oe,(k!==B.near||I!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),k=B.near,I=B.far),B.layers.mask=j.layers.mask|6,E.layers.mask=B.layers.mask&-5,U.layers.mask=B.layers.mask&-3;const Se=j.parent,ve=B.cameras;K(B,Se);for(let Pe=0;Pe<ve.length;Pe++)K(ve[Pe],Se);ve.length===2?Z(B,E,U):B.projectionMatrix.copy(E.projectionMatrix),ae(j,B,Se)};function ae(j,ie,oe){oe===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(oe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=pr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(l===null&&d===null))return c},this.setFoveation=function(j){c=j,l!==null&&(l.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(j){return p[j]};let fe=null;function ke(j,ie){if(f=ie.getViewerPose(h||a),m=ie,f!==null){const oe=f.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Se=!1;oe.length!==B.cameras.length&&(B.cameras.length=0,Se=!0);for(let Be=0;Be<oe.length;Be++){const se=oe[Be];let le=null;if(d!==null)le=d.getViewport(se);else{const ue=u.getViewSubImage(l,se);le=ue.viewport,Be===0&&(e.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(b))}let Q=R[Be];Q===void 0&&(Q=new un,Q.layers.enable(Be),Q.viewport=new wt,R[Be]=Q),Q.matrix.fromArray(se.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(se.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(le.x,le.y,le.width,le.height),Be===0&&(B.matrix.copy(Q.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Se===!0&&B.cameras.push(Q)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Be=u.getDepthInformation(oe[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Be=0;Be<oe.length;Be++){const se=oe[Be].camera;if(se){let le=p[se];le||(le=new au,p[se]=le);const Q=u.getCameraImage(se);le.sourceTexture=Q}}}}for(let oe=0;oe<T.length;oe++){const Se=y[oe],ve=T[oe];Se!==null&&ve!==void 0&&ve.update(Se,ie,h||a)}fe&&fe(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null}const Xe=new vu;Xe.setAnimationLoop(ke),this.setAnimationLoop=function(j){fe=j},this.dispose=function(){}}}const Pi=new Ln,t3=new ht;function n3(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,mu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,S,b){p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),l(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,M,S):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===jt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===jt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),S=M.envMap,b=M.envMapRotation;S&&(g.envMap.value=S,Pi.copy(b),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(t3.makeRotationFromEuler(Pi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function l(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i3(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const b=S.program;n.uniformBlockBinding(M,b)}function h(M,S){let b=s[M.id];b===void 0&&(m(M),b=f(M),s[M.id]=b,M.addEventListener("dispose",g));const T=S.program;n.updateUBOMapping(M,T);const y=e.render.frame;r[M.id]!==y&&(l(M),r[M.id]=y)}function f(M){const S=u();M.__bindingPointIndex=S;const b=i.createBuffer(),T=M.__size,y=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(M){const S=s[M.id],b=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,C=b.length;y<C;y++){const v=Array.isArray(b[y])?b[y]:[b[y]];for(let E=0,U=v.length;E<U;E++){const R=v[E];if(d(R,y,E,T)===!0){const B=R.__offset,k=Array.isArray(R.value)?R.value:[R.value];let I=0;for(let F=0;F<k.length;F++){const O=k[F],z=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,B+I,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,S,b,T){const y=M.value,C=S+"_"+b;if(T[C]===void 0)return typeof y=="number"||typeof y=="boolean"?T[C]=y:T[C]=y.clone(),!0;{const v=T[C];if(typeof y=="number"||typeof y=="boolean"){if(v!==y)return T[C]=y,!0}else if(v.equals(y)===!1)return v.copy(y),!0}return!1}function m(M){const S=M.uniforms;let b=0;const T=16;for(let C=0,v=S.length;C<v;C++){const E=Array.isArray(S[C])?S[C]:[S[C]];for(let U=0,R=E.length;U<R;U++){const B=E[U],k=Array.isArray(B.value)?B.value:[B.value];for(let I=0,F=k.length;I<F;I++){const O=k[I],z=x(O),X=b%T,Y=X%z.boundary,Z=X+Y;b+=Y,Z!==0&&T-Z<z.storage&&(b+=T-Z),B.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=z.storage}}}const y=b%T;return y>0&&(b+=T-y),M.__size=b,M.__cache={},this}function x(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):We("WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){const S=M.target;S.removeEventListener("dispose",g);const b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:h,dispose:p}}const s3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Un=null;function r3(){return Un===null&&(Un=new su(s3,16,16,Rs,si),Un.name="DFG_LUT",Un.minFilter=qt,Un.magFilter=qt,Un.wrapS=ei,Un.wrapT=ei,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}class a3{constructor(e={}){const{canvas:t=yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:l=!1,outputBufferType:d=dn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=d,g=new Set([Pl,Rl,Cl]),p=new Set([dn,Vn,ur,dr,El,Tl]),M=new Uint32Array(4),S=new Int32Array(4);let b=null,T=null;const y=[],C=[];let v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let U=!1;this._outputColorSpace=hn;let R=0,B=0,k=null,I=-1,F=null;const O=new wt,z=new wt;let X=null;const Y=new tt(0);let Z=0,K=t.width,ae=t.height,fe=1,ke=null,Xe=null;const j=new wt(0,0,K,ae),ie=new wt(0,0,K,ae);let oe=!1;const Se=new Ol;let ve=!1,Pe=!1;const qe=new ht,Be=new L,se=new wt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Q=!1;function ue(){return k===null?fe:1}let N=n;function Fe(P,W){return t.getContext(P,W)}try{const P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ml}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",dt,!1),N===null){const W="webgl2";if(N=Fe(W,P),N===null)throw Fe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw nt("WebGLRenderer: "+P.message),P}let xe,Ue,ce,D,w,G,ee,re,ne,Me,pe,Ne,Ge,he,me,De,Ie,we,$e,H,_e,ge,Ae;function de(){xe=new a1(N),xe.init(),_e=new j2(N,xe),Ue=new Jm(N,xe,e,_e),ce=new $2(N,xe),Ue.reversedDepthBuffer&&l&&ce.buffers.depth.setReversed(!0),D=new c1(N),w=new F2,G=new Z2(N,xe,ce,w,Ue,_e,D),ee=new r1(E),re=new pp(N),ge=new jm(N,re),ne=new o1(N,re,D,ge),Me=new u1(N,ne,re,ge,D),we=new h1(N,Ue,G),me=new Qm(w),pe=new I2(E,ee,xe,Ue,ge,me),Ne=new n3(E,w),Ge=new N2,he=new G2(xe),Ie=new Zm(E,ee,ce,Me,m,c),De=new Y2(E,Me,Ue),Ae=new i3(N,D,Ue,ce),$e=new Km(N,xe,D),H=new l1(N,xe,D),D.programs=pe.programs,E.capabilities=Ue,E.extensions=xe,E.properties=w,E.renderLists=Ge,E.shadowMap=De,E.state=ce,E.info=D}de(),x!==dn&&(v=new f1(x,t.width,t.height,s,r));const te=new e3(E,N);this.xr=te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=xe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=xe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(P){P!==void 0&&(fe=P,this.setSize(K,ae,!1))},this.getSize=function(P){return P.set(K,ae)},this.setSize=function(P,W,J=!0){if(te.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}K=P,ae=W,t.width=Math.floor(P*fe),t.height=Math.floor(W*fe),J===!0&&(t.style.width=P+"px",t.style.height=W+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(K*fe,ae*fe).floor()},this.setDrawingBufferSize=function(P,W,J){K=P,ae=W,fe=J,t.width=Math.floor(P*J),t.height=Math.floor(W*J),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(x===dn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(O)},this.getViewport=function(P){return P.copy(j)},this.setViewport=function(P,W,J,$){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,W,J,$),ce.viewport(O.copy(j).multiplyScalar(fe).round())},this.getScissor=function(P){return P.copy(ie)},this.setScissor=function(P,W,J,$){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,W,J,$),ce.scissor(z.copy(ie).multiplyScalar(fe).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(P){ce.setScissorTest(oe=P)},this.setOpaqueSort=function(P){ke=P},this.setTransparentSort=function(P){Xe=P},this.getClearColor=function(P){return P.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,J=!0){let $=0;if(P){let q=!1;if(k!==null){const Ee=k.texture.format;q=g.has(Ee)}if(q){const Ee=k.texture.type,Re=p.has(Ee),Te=Ie.getClearColor(),Oe=Ie.getClearAlpha(),Ve=Te.r,je=Te.g,et=Te.b;Re?(M[0]=Ve,M[1]=je,M[2]=et,M[3]=Oe,N.clearBufferuiv(N.COLOR,0,M)):(S[0]=Ve,S[1]=je,S[2]=et,S[3]=Oe,N.clearBufferiv(N.COLOR,0,S))}else $|=N.COLOR_BUFFER_BIT}W&&($|=N.DEPTH_BUFFER_BIT),J&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),Ie.dispose(),Ge.dispose(),he.dispose(),w.dispose(),ee.dispose(),Me.dispose(),ge.dispose(),Ae.dispose(),pe.dispose(),te.dispose(),te.removeEventListener("sessionstart",Qt),te.removeEventListener("sessionend",Rt),Et.stop()};function Le(P){P.preventDefault(),pc("WebGLRenderer: Context Lost."),U=!0}function Ye(){pc("WebGLRenderer: Context Restored."),U=!1;const P=D.autoReset,W=De.enabled,J=De.autoUpdate,$=De.needsUpdate,q=De.type;de(),D.autoReset=P,De.enabled=W,De.autoUpdate=J,De.needsUpdate=$,De.type=q}function dt(P){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function at(P){const W=P.target;W.removeEventListener("dispose",at),Ce(W)}function Ce(P){Ze(P),w.remove(P)}function Ze(P){const W=w.get(P).programs;W!==void 0&&(W.forEach(function(J){pe.releaseProgram(J)}),P.isShaderMaterial&&pe.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,J,$,q,Ee){W===null&&(W=le);const Re=q.isMesh&&q.matrixWorld.determinant()<0,Te=Bu(P,W,J,$,q);ce.setMaterial($,Re);let Oe=J.index,Ve=1;if($.wireframe===!0){if(Oe=ne.getWireframeAttribute(J),Oe===void 0)return;Ve=2}const je=J.drawRange,et=J.attributes.position;let He=je.start*Ve,ft=(je.start+je.count)*Ve;Ee!==null&&(He=Math.max(He,Ee.start*Ve),ft=Math.min(ft,(Ee.start+Ee.count)*Ve)),Oe!==null?(He=Math.max(He,0),ft=Math.min(ft,Oe.count)):et!=null&&(He=Math.max(He,0),ft=Math.min(ft,et.count));const Tt=ft-He;if(Tt<0||Tt===1/0)return;ge.setup(q,$,Te,J,Oe);let yt,pt=$e;if(Oe!==null&&(yt=re.get(Oe),pt=H,pt.setIndex(yt)),q.isMesh)$.wireframe===!0?(ce.setLineWidth($.wireframeLinewidth*ue()),pt.setMode(N.LINES)):pt.setMode(N.TRIANGLES);else if(q.isLine){let Vt=$.linewidth;Vt===void 0&&(Vt=1),ce.setLineWidth(Vt*ue()),q.isLineSegments?pt.setMode(N.LINES):q.isLineLoop?pt.setMode(N.LINE_LOOP):pt.setMode(N.LINE_STRIP)}else q.isPoints?pt.setMode(N.POINTS):q.isSprite&&pt.setMode(N.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)fa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))pt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Vt=q._multiDrawStarts,ze=q._multiDrawCounts,an=q._multiDrawCount,rt=Oe?re.get(Oe).bytesPerElement:1,vn=w.get($).currentProgram.getUniforms();for(let In=0;In<an;In++)vn.setValue(N,"_gl_DrawID",In),pt.render(Vt[In]/rt,ze[In])}else if(q.isInstancedMesh)pt.renderInstances(He,Tt,q.count);else if(J.isInstancedBufferGeometry){const Vt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ze=Math.min(J.instanceCount,Vt);pt.renderInstances(He,Tt,ze)}else pt.render(He,Tt)};function ot(P,W,J){P.transparent===!0&&P.side===vt&&P.forceSinglePass===!1?(P.side=jt,P.needsUpdate=!0,ai(P,W,J),P.side=Mi,P.needsUpdate=!0,ai(P,W,J),P.side=vt):ai(P,W,J)}this.compile=function(P,W,J=null){J===null&&(J=P),T=he.get(J),T.init(W),C.push(T),J.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),P!==J&&P.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights();const $=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Re=0;Re<Ee.length;Re++){const Te=Ee[Re];ot(Te,J,q),$.add(Te)}else ot(Ee,J,q),$.add(Ee)}),T=C.pop(),$},this.compileAsync=function(P,W,J=null){const $=this.compile(P,W,J);return new Promise(q=>{function Ee(){if($.forEach(function(Re){w.get(Re).currentProgram.isReady()&&$.delete(Re)}),$.size===0){q(P);return}setTimeout(Ee,10)}xe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let At=null;function Bt(P){At&&At(P)}function Qt(){Et.stop()}function Rt(){Et.start()}const Et=new vu;Et.setAnimationLoop(Bt),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(P){At=P,te.setAnimationLoop(P),P===null?Et.stop():Et.start()},te.addEventListener("sessionstart",Qt),te.addEventListener("sessionend",Rt),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;const J=te.enabled===!0&&te.isPresenting===!0,$=v!==null&&(k===null||J)&&v.begin(E,k);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(W),W=te.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,W,k),T=he.get(P,C.length),T.init(W),C.push(T),qe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Se.setFromProjectionMatrix(qe,On,W.reversedDepth),Pe=this.localClippingEnabled,ve=me.init(this.clippingPlanes,Pe),b=Ge.get(P,y.length),b.init(),y.push(b),te.enabled===!0&&te.isPresenting===!0){const Re=E.xr.getDepthSensingMesh();Re!==null&&pn(Re,W,-1/0,E.sortObjects)}pn(P,W,0,E.sortObjects),b.finish(),E.sortObjects===!0&&b.sort(ke,Xe),Q=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Q&&Ie.addToRenderList(b,P),this.info.render.frame++,ve===!0&&me.beginShadows();const q=T.state.shadowsArray;if(De.render(q,P,W),ve===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset(),($&&v.hasRenderPass())===!1){const Re=b.opaque,Te=b.transmissive;if(T.setupLights(),W.isArrayCamera){const Oe=W.cameras;if(Te.length>0)for(let Ve=0,je=Oe.length;Ve<je;Ve++){const et=Oe[Ve];mn(Re,Te,P,et)}Q&&Ie.render(P);for(let Ve=0,je=Oe.length;Ve<je;Ve++){const et=Oe[Ve];_n(b,P,et,et.viewport)}}else Te.length>0&&mn(Re,Te,P,W),Q&&Ie.render(P),_n(b,P,W)}k!==null&&B===0&&(G.updateMultisampleRenderTarget(k),G.updateRenderTargetMipmap(k)),$&&v.end(E),P.isScene===!0&&P.onAfterRender(E,P,W),ge.resetDefaultState(),I=-1,F=null,C.pop(),C.length>0?(T=C[C.length-1],ve===!0&&me.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?b=y[y.length-1]:b=null};function pn(P,W,J,$){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Se.intersectsSprite(P)){$&&se.setFromMatrixPosition(P.matrixWorld).applyMatrix4(qe);const Re=Me.update(P),Te=P.material;Te.visible&&b.push(P,Re,Te,J,se.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Se.intersectsObject(P))){const Re=Me.update(P),Te=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),se.copy(P.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),se.copy(Re.boundingSphere.center)),se.applyMatrix4(P.matrixWorld).applyMatrix4(qe)),Array.isArray(Te)){const Oe=Re.groups;for(let Ve=0,je=Oe.length;Ve<je;Ve++){const et=Oe[Ve],He=Te[et.materialIndex];He&&He.visible&&b.push(P,Re,He,J,se.z,et)}}else Te.visible&&b.push(P,Re,Te,J,se.z,null)}}const Ee=P.children;for(let Re=0,Te=Ee.length;Re<Te;Re++)pn(Ee[Re],W,J,$)}function _n(P,W,J,$){const{opaque:q,transmissive:Ee,transparent:Re}=P;T.setupLightsView(J),ve===!0&&me.setGlobalState(E.clippingPlanes,J),$&&ce.viewport(O.copy($)),q.length>0&&en(q,W,J),Ee.length>0&&en(Ee,W,J),Re.length>0&&en(Re,W,J),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function mn(P,W,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){const He=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new zn(1,1,{generateMipmaps:!0,type:He?si:dn,minFilter:Ui,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace})}const Ee=T.state.transmissionRenderTarget[$.id],Re=$.viewport||O;Ee.setSize(Re.z*E.transmissionResolutionScale,Re.w*E.transmissionResolutionScale);const Te=E.getRenderTarget(),Oe=E.getActiveCubeFace(),Ve=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(Y),Z=E.getClearAlpha(),Z<1&&E.setClearColor(16777215,.5),E.clear(),Q&&Ie.render(J);const je=E.toneMapping;E.toneMapping=Bn;const et=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),ve===!0&&me.setGlobalState(E.clippingPlanes,$),en(P,J,$),G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee),xe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ft=0,Tt=W.length;ft<Tt;ft++){const yt=W[ft],{object:pt,geometry:Vt,material:ze,group:an}=yt;if(ze.side===vt&&pt.layers.test($.layers)){const rt=ze.side;ze.side=jt,ze.needsUpdate=!0,Si(pt,J,$,Vt,ze,an),ze.side=rt,ze.needsUpdate=!0,He=!0}}He===!0&&(G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee))}E.setRenderTarget(Te,Oe,Ve),E.setClearColor(Y,Z),et!==void 0&&($.viewport=et),E.toneMapping=je}function en(P,W,J){const $=W.isScene===!0?W.overrideMaterial:null;for(let q=0,Ee=P.length;q<Ee;q++){const Re=P[q],{object:Te,geometry:Oe,group:Ve}=Re;let je=Re.material;je.allowOverride===!0&&$!==null&&(je=$),Te.layers.test(J.layers)&&Si(Te,W,J,Oe,je,Ve)}}function Si(P,W,J,$,q,Ee){P.onBeforeRender(E,W,J,$,q,Ee),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(E,W,J,$,P,Ee),q.transparent===!0&&q.side===vt&&q.forceSinglePass===!1?(q.side=jt,q.needsUpdate=!0,E.renderBufferDirect(J,W,$,q,P,Ee),q.side=Mi,q.needsUpdate=!0,E.renderBufferDirect(J,W,$,q,P,Ee),q.side=vt):E.renderBufferDirect(J,W,$,q,P,Ee),P.onAfterRender(E,W,J,$,q,Ee)}function ai(P,W,J){W.isScene!==!0&&(W=le);const $=w.get(P),q=T.state.lights,Ee=T.state.shadowsArray,Re=q.state.version,Te=pe.getParameters(P,q.state,Ee,W,J),Oe=pe.getProgramCacheKey(Te);let Ve=$.programs;$.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,$.fog=W.fog;const je=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;$.envMap=ee.get(P.envMap||$.environment,je),$.envMapRotation=$.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Ve===void 0&&(P.addEventListener("dispose",at),Ve=new Map,$.programs=Ve);let et=Ve.get(Oe);if(et!==void 0){if($.currentProgram===et&&$.lightsStateVersion===Re)return yi(P,Te),et}else Te.uniforms=pe.getUniforms(P),P.onBeforeCompile(Te,E),et=pe.acquireProgram(Te,Oe),Ve.set(Oe,et),$.uniforms=Te.uniforms;const He=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(He.clippingPlanes=me.uniform),yi(P,Te),$.needsLights=ku(P),$.lightsStateVersion=Re,$.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.lightProbe.value=q.state.probe,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=et,$.uniformsList=null,et}function zs(P){if(P.uniformsList===null){const W=P.currentProgram.getUniforms();P.uniformsList=oa.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function yi(P,W){const J=w.get(P);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Bu(P,W,J,$,q){W.isScene!==!0&&(W=le),G.resetTextureUnits();const Ee=W.fog,Re=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?W.environment:null,Te=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ps,Oe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ve=ee.get($.envMap||Re,Oe),je=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,et=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),He=!!J.morphAttributes.position,ft=!!J.morphAttributes.normal,Tt=!!J.morphAttributes.color;let yt=Bn;$.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(yt=E.toneMapping);const pt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Vt=pt!==void 0?pt.length:0,ze=w.get($),an=T.state.lights;if(ve===!0&&(Pe===!0||P!==F)){const Ut=P===F&&$.id===I;me.setState($,P,Ut)}let rt=!1;$.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==an.state.version||ze.outputColorSpace!==Te||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==Ve||$.fog===!0&&ze.fog!==Ee||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==me.numPlanes||ze.numIntersection!==me.numIntersection)||ze.vertexAlphas!==je||ze.vertexTangents!==et||ze.morphTargets!==He||ze.morphNormals!==ft||ze.morphColors!==Tt||ze.toneMapping!==yt||ze.morphTargetsCount!==Vt)&&(rt=!0):(rt=!0,ze.__version=$.version);let vn=ze.currentProgram;rt===!0&&(vn=ai($,W,q));let In=!1,wi=!1,Zi=!1;const xt=vn.getUniforms(),zt=ze.uniforms;if(ce.useProgram(vn.program)&&(In=!0,wi=!0,Zi=!0),$.id!==I&&(I=$.id,wi=!0),In||F!==P){ce.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xt.setValue(N,"projectionMatrix",P.projectionMatrix),xt.setValue(N,"viewMatrix",P.matrixWorldInverse);const li=xt.map.cameraPosition;li!==void 0&&li.setValue(N,Be.setFromMatrixPosition(P.matrixWorld)),Ue.logarithmicDepthBuffer&&xt.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xt.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),F!==P&&(F=P,wi=!0,Zi=!0)}if(ze.needsLights&&(an.state.directionalShadowMap.length>0&&xt.setValue(N,"directionalShadowMap",an.state.directionalShadowMap,G),an.state.spotShadowMap.length>0&&xt.setValue(N,"spotShadowMap",an.state.spotShadowMap,G),an.state.pointShadowMap.length>0&&xt.setValue(N,"pointShadowMap",an.state.pointShadowMap,G)),q.isSkinnedMesh){xt.setOptional(N,q,"bindMatrix"),xt.setOptional(N,q,"bindMatrixInverse");const Ut=q.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),xt.setValue(N,"boneTexture",Ut.boneTexture,G))}q.isBatchedMesh&&(xt.setOptional(N,q,"batchingTexture"),xt.setValue(N,"batchingTexture",q._matricesTexture,G),xt.setOptional(N,q,"batchingIdTexture"),xt.setValue(N,"batchingIdTexture",q._indirectTexture,G),xt.setOptional(N,q,"batchingColorTexture"),q._colorsTexture!==null&&xt.setValue(N,"batchingColorTexture",q._colorsTexture,G));const oi=J.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&we.update(q,J,vn),(wi||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,xt.setValue(N,"receiveShadow",q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&W.environment!==null&&(zt.envMapIntensity.value=W.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=r3()),wi&&(xt.setValue(N,"toneMappingExposure",E.toneMappingExposure),ze.needsLights&&zu(zt,Zi),Ee&&$.fog===!0&&Ne.refreshFogUniforms(zt,Ee),Ne.refreshMaterialUniforms(zt,$,fe,ae,T.state.transmissionRenderTarget[P.id]),oa.upload(N,zs(ze),zt,G)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(oa.upload(N,zs(ze),zt,G),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xt.setValue(N,"center",q.center),xt.setValue(N,"modelViewMatrix",q.modelViewMatrix),xt.setValue(N,"normalMatrix",q.normalMatrix),xt.setValue(N,"modelMatrix",q.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ut=$.uniformsGroups;for(let li=0,ji=Ut.length;li<ji;li++){const rc=Ut[li];Ae.update(rc,vn),Ae.bind(rc,vn)}}return vn}function zu(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function ku(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(P,W,J){const $=w.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),w.get(P.texture).__webglTexture=W,w.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){const J=w.get(P);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};const Vu=N.createFramebuffer();this.setRenderTarget=function(P,W=0,J=0){k=P,R=W,B=J;let $=null,q=!1,Ee=!1;if(P){const Te=w.get(P);if(Te.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(N.FRAMEBUFFER,Te.__webglFramebuffer),O.copy(P.viewport),z.copy(P.scissor),X=P.scissorTest,ce.viewport(O),ce.scissor(z),ce.setScissorTest(X),I=-1;return}else if(Te.__webglFramebuffer===void 0)G.setupRenderTarget(P);else if(Te.__hasExternalTextures)G.rebindTextures(P,w.get(P.texture).__webglTexture,w.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const je=P.depthTexture;if(Te.__boundDepthTexture!==je){if(je!==null&&w.has(je)&&(P.width!==je.image.width||P.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(P)}}const Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ee=!0);const Ve=w.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ve[W])?$=Ve[W][J]:$=Ve[W],q=!0):P.samples>0&&G.useMultisampledRTT(P)===!1?$=w.get(P).__webglMultisampledFramebuffer:Array.isArray(Ve)?$=Ve[J]:$=Ve,O.copy(P.viewport),z.copy(P.scissor),X=P.scissorTest}else O.copy(j).multiplyScalar(fe).floor(),z.copy(ie).multiplyScalar(fe).floor(),X=oe;if(J!==0&&($=Vu),ce.bindFramebuffer(N.FRAMEBUFFER,$)&&ce.drawBuffers(P,$),ce.viewport(O),ce.scissor(z),ce.setScissorTest(X),q){const Te=w.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,J)}else if(Ee){const Te=W;for(let Oe=0;Oe<P.textures.length;Oe++){const Ve=w.get(P.textures[Oe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,J,Te)}}else if(P!==null&&J!==0){const Te=w.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Te.__webglTexture,J)}I=-1},this.readRenderTargetPixels=function(P,W,J,$,q,Ee,Re,Te=0){if(!(P&&P.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=w.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe){ce.bindFramebuffer(N.FRAMEBUFFER,Oe);try{const Ve=P.textures[Te],je=Ve.format,et=Ve.type;if(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te),!Ue.textureFormatReadable(je)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(et)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-$&&J>=0&&J<=P.height-q&&N.readPixels(W,J,$,q,_e.convert(je),_e.convert(et),Ee)}finally{const Ve=k!==null?w.get(k).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(P,W,J,$,q,Ee,Re,Te=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=w.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Oe=Oe[Re]),Oe)if(W>=0&&W<=P.width-$&&J>=0&&J<=P.height-q){ce.bindFramebuffer(N.FRAMEBUFFER,Oe);const Ve=P.textures[Te],je=Ve.format,et=Ve.type;if(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te),!Ue.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const He=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.bufferData(N.PIXEL_PACK_BUFFER,Ee.byteLength,N.STREAM_READ),N.readPixels(W,J,$,q,_e.convert(je),_e.convert(et),0);const ft=k!==null?w.get(k).__webglFramebuffer:null;ce.bindFramebuffer(N.FRAMEBUFFER,ft);const Tt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await wd(N,Tt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ee),N.deleteBuffer(He),N.deleteSync(Tt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,J=0){const $=Math.pow(2,-J),q=Math.floor(P.image.width*$),Ee=Math.floor(P.image.height*$),Re=W!==null?W.x:0,Te=W!==null?W.y:0;G.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Re,Te,q,Ee),ce.unbindTexture()};const Gu=N.createFramebuffer(),Hu=N.createFramebuffer();this.copyTextureToTexture=function(P,W,J=null,$=null,q=0,Ee=0){let Re,Te,Oe,Ve,je,et,He,ft,Tt;const yt=P.isCompressedTexture?P.mipmaps[Ee]:P.image;if(J!==null)Re=J.max.x-J.min.x,Te=J.max.y-J.min.y,Oe=J.isBox3?J.max.z-J.min.z:1,Ve=J.min.x,je=J.min.y,et=J.isBox3?J.min.z:0;else{const zt=Math.pow(2,-q);Re=Math.floor(yt.width*zt),Te=Math.floor(yt.height*zt),P.isDataArrayTexture?Oe=yt.depth:P.isData3DTexture?Oe=Math.floor(yt.depth*zt):Oe=1,Ve=0,je=0,et=0}$!==null?(He=$.x,ft=$.y,Tt=$.z):(He=0,ft=0,Tt=0);const pt=_e.convert(W.format),Vt=_e.convert(W.type);let ze;W.isData3DTexture?(G.setTexture3D(W,0),ze=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(G.setTexture2DArray(W,0),ze=N.TEXTURE_2D_ARRAY):(G.setTexture2D(W,0),ze=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);const an=N.getParameter(N.UNPACK_ROW_LENGTH),rt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),vn=N.getParameter(N.UNPACK_SKIP_PIXELS),In=N.getParameter(N.UNPACK_SKIP_ROWS),wi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,yt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,je),N.pixelStorei(N.UNPACK_SKIP_IMAGES,et);const Zi=P.isDataArrayTexture||P.isData3DTexture,xt=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){const zt=w.get(P),oi=w.get(W),Ut=w.get(zt.__renderTarget),li=w.get(oi.__renderTarget);ce.bindFramebuffer(N.READ_FRAMEBUFFER,Ut.__webglFramebuffer),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ji=0;ji<Oe;ji++)Zi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,w.get(P).__webglTexture,q,et+ji),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,w.get(W).__webglTexture,Ee,Tt+ji)),N.blitFramebuffer(Ve,je,Re,Te,He,ft,Re,Te,N.DEPTH_BUFFER_BIT,N.NEAREST);ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(q!==0||P.isRenderTargetTexture||w.has(P)){const zt=w.get(P),oi=w.get(W);ce.bindFramebuffer(N.READ_FRAMEBUFFER,Gu),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,Hu);for(let Ut=0;Ut<Oe;Ut++)Zi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.__webglTexture,q,et+Ut):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zt.__webglTexture,q),xt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,oi.__webglTexture,Ee,Tt+Ut):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,oi.__webglTexture,Ee),q!==0?N.blitFramebuffer(Ve,je,Re,Te,He,ft,Re,Te,N.COLOR_BUFFER_BIT,N.NEAREST):xt?N.copyTexSubImage3D(ze,Ee,He,ft,Tt+Ut,Ve,je,Re,Te):N.copyTexSubImage2D(ze,Ee,He,ft,Ve,je,Re,Te);ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else xt?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(ze,Ee,He,ft,Tt,Re,Te,Oe,pt,Vt,yt.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(ze,Ee,He,ft,Tt,Re,Te,Oe,pt,yt.data):N.texSubImage3D(ze,Ee,He,ft,Tt,Re,Te,Oe,pt,Vt,yt):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ee,He,ft,Re,Te,pt,Vt,yt.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ee,He,ft,yt.width,yt.height,pt,yt.data):N.texSubImage2D(N.TEXTURE_2D,Ee,He,ft,Re,Te,pt,Vt,yt);N.pixelStorei(N.UNPACK_ROW_LENGTH,an),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,rt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vn),N.pixelStorei(N.UNPACK_SKIP_ROWS,In),N.pixelStorei(N.UNPACK_SKIP_IMAGES,wi),Ee===0&&W.generateMipmaps&&N.generateMipmap(ze),ce.unbindTexture()},this.initRenderTarget=function(P){w.get(P).__webglFramebuffer===void 0&&G.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?G.setTextureCube(P,0):P.isData3DTexture?G.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?G.setTexture2DArray(P,0):G.setTexture2D(P,0),ce.unbindTexture()},this.resetState=function(){R=0,B=0,k=null,ce.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const vh={type:"change"},ql={type:"start"},Tu={type:"end"},Jr=new wa,Mh=new Kn,o3=Math.cos(70*ki.DEG2RAD),Pt=new L,tn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mo=1e-6;class l3 extends dp{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ys.ROTATE,MIDDLE:ys.DOLLY,RIGHT:ys.PAN},this.touches={ONE:bi.ROTATE,TWO:bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Gn,this._lastTargetPosition=new L,this._quat=new Gn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jc,this._sphericalDelta=new jc,this._scale=1,this._panOffset=new L,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new L,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=h3.bind(this),this._onPointerDown=c3.bind(this),this._onPointerUp=u3.bind(this),this._onContextMenu=b3.bind(this),this._onMouseWheel=p3.bind(this),this._onKeyDown=m3.bind(this),this._onTouchStart=g3.bind(this),this._onTouchMove=x3.bind(this),this._onMouseDown=d3.bind(this),this._onMouseMove=f3.bind(this),this._interceptControlDown=_3.bind(this),this._interceptControlUp=v3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vh),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=tn:n>Math.PI&&(n-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Pt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const h=new L(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Jr.origin.copy(this.object.position),Jr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jr.direction))<o3?this.object.lookAt(this.target):(Mh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jr.intersectPlane(Mh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>mo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mo||this._lastTargetPosition.distanceToSquared(this.target)>mo?(this.dispatchEvent(vh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?tn/60*this.autoRotateSpeed*e:tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pt.copy(s).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function c3(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function h3(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function u3(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tu),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function d3(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case ys.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case ys.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(ql)}function f3(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function p3(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(ql),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Tu))}function m3(i){this.enabled!==!1&&this._handleKeyDown(i)}function g3(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(ql)}function x3(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function b3(i){this.enabled!==!1&&i.preventDefault()}function _3(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v3(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class M3 extends tu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Fs;e.deleteAttribute("uv");const t=new Jn({side:jt}),n=new Jn,s=new op(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new lf(e,n,6),o=new Lt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new ct(e,ds(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const h=new ct(e,ds(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const f=new ct(e,ds(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const u=new ct(e,ds(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const l=new ct(e,ds(20));l.position.set(3.235,11.486,-12.541),l.scale.set(2.5,2,.1),this.add(l);const d=new ct(e,ds(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ds(i){return new Qf({color:0,emissive:16777215,emissiveIntensity:i})}function Yl(i){return 11.63+.8128*i}function Sr(i){return(i-11.63)/.8128}function S3(i){return Math.PI*i}const Sh=["A","A½","B","B½","C","C½","D","D½","E","E½","F","F½","G","G½","H","H½","I","I½","J","J½","K","K½","L","L½","M","M½","N","N½","O","O½","P","P½","Q","Q½","R","R½","S","S½","T","T½","U","U½","V","V½","W","W½","X","X½","Y","Y½","Z","Z½","Z+1","Z+1½","Z+2","Z+2½","Z+3","Z+3½","Z+4","Z+4½","Z+5","Z+5½","Z+6"];function y3(i){const e=Math.PI*i,t=Math.round((e-37.5)/.625);return t<0?"< A":t>=Sh.length?"> Z+6":Sh[t]}function ga(i){const e=Math.round(i*4)/4,t=Math.floor(e),n=e-t;return n===0?`${t}`:n===.25?`${t}¼`:n===.5?`${t}½`:n===.75?`${t}¾`:e.toFixed(2)}const nr=[{id:"none",name:"No Compensation (Exact)",shortName:"Exact",shrinkagePct:0,densityGcm3:10.36,color:14212320,metalness:.9,roughness:.2,notes:"Exports exact target diameter (use if testing fit or compensating in slicer)."},{id:"silver925",name:"Sterling Silver (925)",shortName:"Silver 925",shrinkagePct:1.8,densityGcm3:10.36,color:15132908,metalness:.95,roughness:.16,notes:"Classic jewelry sand-casting alloy. ~1.5–2.0% solidification shrinkage."},{id:"silver999",name:"Fine Silver (.999)",shortName:"Silver 999",shrinkagePct:1.9,densityGcm3:10.49,color:15922424,metalness:.97,roughness:.13,notes:"Pure silver (99.9% Ag, 10.49 g/cm³). Freezes rapidly at 961.8°C (~1.5–2.0% shrinkage); use good vents & flux. Very soft — easy to size on a mandrel."},{id:"gold14k",name:"14k Yellow Gold",shortName:"14k Gold",shrinkagePct:1.6,densityGcm3:13.07,color:15057260,metalness:.95,roughness:.17,notes:"Flows cleanly in Delft clay. ~1.5–1.8% shrinkage."},{id:"gold18k",name:"18k Yellow Gold",shortName:"18k Gold",shrinkagePct:1.5,densityGcm3:15.58,color:15778896,metalness:.96,roughness:.15,notes:"High density helps fill fine details cleanly."},{id:"bronze",name:"Silicon / Jewelers Bronze",shortName:"Bronze",shrinkagePct:2,densityGcm3:8.8,color:13208146,metalness:.92,roughness:.22,notes:"Great affordable practice alloy with crisp detail in Delft clay."},{id:"brass",name:"Yellow Brass",shortName:"Brass",shrinkagePct:2,densityGcm3:8.5,color:14268508,metalness:.92,roughness:.22,notes:"Affordable warm-gold look; use good ventilation when melting zinc alloys."},{id:"pewter",name:"Pewter (Lead-Free)",shortName:"Pewter",shrinkagePct:.5,densityGcm3:7.28,color:11383996,metalness:.85,roughness:.28,notes:"Low melting point (~230°C) — ideal for first test pours in a new kit."},{id:"aluminum",name:"Aluminum",shortName:"Aluminum",shrinkagePct:1.5,densityGcm3:2.7,color:13686492,metalness:.88,roughness:.24,notes:"Lightweight practice metal; low hydrostatic pressure needs generous sprues."}],w3=nr.filter(i=>i.id!=="none"),yh=[{id:"comfort",name:"Comfort Fit (Court)",description:"Rounded inside & outside — releases effortlessly from casting sand."},{id:"halfround",name:"Half-Round (D-Shape)",description:"Domed outer band with adjustable inner Comfort Fit — classic wedding band."},{id:"flat",name:"Flat / Pipe Cut",description:"Clean architectural flat band with edge bevels & sand draft."},{id:"beveled",name:"Beveled Edge",description:"Flat center ridge with crisp 45° chamfered shoulders."},{id:"knife",name:"Knife Edge",description:"Peaked central ridge — natural draft angle for sand release."},{id:"tapered",name:"Tapered Band",description:"Refined band wider on top that tapers gracefully down to the palm shank."},{id:"cathedral",name:"Cathedral",description:"Graceful rising arch shoulders sweeping up to an elevated top crown."},{id:"signet",name:"Signet Ring",description:"Tapered shank flaring to a flat bezel face — 7 classic & geometric shapes."}],wh=[{id:"oval",name:"Oval",description:"Classic elliptical signet table."},{id:"cushion",name:"Cushion",description:"Softly rounded pillow-square face."},{id:"octagon",name:"Octagon",description:"Crisp 8-sided chamfered geometric table."},{id:"square",name:"Square",description:"Architectural square bezel with eased corners."},{id:"rectangle",name:"Rectangle",description:"Sleek elongated rectangular signet face."},{id:"flattop",name:"Flat Top Plane",description:"Clean edge-to-edge flat plane cut across the top."},{id:"round",name:"Round",description:"Classic circular bezel table."}];class E3 extends Ta{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new gu(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){const c=r.parse(JSON.parse(o));t&&t(c)},n,s)}parse(e){return new T3(e)}}class T3{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,n="ltr"){const s=[],r=A3(e,t,this.data,n);for(let a=0,o=r.length;a<o;a++)s.push(...r[a].toShapes());return s}}function A3(i,e,t,n){const s=Array.from(i),r=e/t.resolution,a=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,o=[];let c=0,h=0;(n=="rtl"||n=="tb")&&s.reverse();for(let f=0;f<s.length;f++){const u=s[f];if(u===`
`)c=0,h-=a;else{const l=C3(u,r,c,h,t);n=="tb"?(c=0,h+=t.ascender*r):c+=l.offsetX,o.push(l.path)}}return o}function C3(i,e,t,n,s){const r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}const a=new up;let o,c,h,f,u,l,d,m;if(r.o){const x=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let g=0,p=x.length;g<p;)switch(x[g++]){case"m":o=x[g++]*e+t,c=x[g++]*e+n,a.moveTo(o,c);break;case"l":o=x[g++]*e+t,c=x[g++]*e+n,a.lineTo(o,c);break;case"q":h=x[g++]*e+t,f=x[g++]*e+n,u=x[g++]*e+t,l=x[g++]*e+n,a.quadraticCurveTo(u,l,h,f);break;case"b":h=x[g++]*e+t,f=x[g++]*e+n,u=x[g++]*e+t,l=x[g++]*e+n,d=x[g++]*e+t,m=x[g++]*e+n,a.bezierCurveTo(u,l,d,m,h,f);break}}return{offsetX:r.ha*e,path:a}}class R3 extends Ea{constructor(e,t={}){const n=t.font;if(n===void 0)super();else{const s=n.generateShapes(e,t.size,t.direction);t.depth===void 0&&(t.depth=50),t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(s,t)}this.type="TextGeometry"}}const P3=JSON.parse(`{"0":{"ha":500,"x_min":33,"x_max":468,"o":"m 266 660 b 427 574 340 660 395 630 b 468 348 456 522 468 455 b 242 -17 468 96 398 -17 b 33 302 96 -17 33 79 b 81 561 33 424 47 503 b 266 660 119 628 178 660 z m 245 610 b 180 570 216 610 195 597 b 153 371 160 533 153 483 b 185 85 153 237 165 128 b 255 33 201 51 225 33 b 348 251 315 33 348 110 b 314 558 348 386 334 515 b 245 610 298 592 274 610 z"},"1":{"ha":500,"x_min":35,"x_max":455,"o":"m 75 34 l 147 37 b 204 84 186 40 204 54 l 204 527 b 194 565 204 557 202 564 b 189 564 193 565 191 565 l 49 499 b 35 569 39 525 35 544 b 334 670 97 583 212 622 l 346 660 b 336 406 339 558 336 485 l 336 84 b 393 37 336 54 354 40 l 455 34 l 455 -3 b 347 -1 406 -2 362 -1 b 278 0 314 0 291 0 b 215 -1 266 0 244 0 b 75 -3 185 -1 133 -2 l 75 34 z"},"2":{"ha":500,"x_min":25,"x_max":472,"o":"m 25 -3 l 25 48 l 192 214 b 309 443 270 292 309 368 b 201 555 309 511 267 555 b 104 500 156 555 112 530 l 86 432 l 49 435 l 67 600 b 228 660 124 643 169 660 b 441 488 352 660 441 588 b 338 285 441 423 404 350 l 164 114 l 166 106 l 468 117 l 472 112 b 469 50 470 85 469 72 b 471 -3 469 31 469 21 b 241 0 348 -1 269 0 l 197 0 l 25 -3 z"},"3":{"ha":500,"x_min":22,"x_max":458,"o":"m 22 156 l 56 165 b 115 74 78 116 91 95 b 210 39 141 52 175 39 b 334 172 283 39 334 94 b 208 296 334 247 285 296 b 147 288 185 296 168 294 l 140 293 l 159 367 l 194 367 b 307 472 262 367 307 408 b 206 562 307 528 268 562 b 88 461 144 562 107 530 l 53 461 l 84 615 b 237 660 142 648 182 660 b 418 519 342 660 418 601 b 306 373 418 458 384 413 b 397 346 351 368 372 362 b 458 225 437 319 458 278 b 172 -17 458 91 330 -17 b 47 7 122 -17 88 -10 b 22 156 34 87 31 111 z"},"4":{"ha":500,"x_min":12,"x_max":473,"o":"m 19 165 l 12 204 b 257 645 69 346 141 475 l 379 672 l 386 660 b 380 372 381 518 380 453 l 380 247 l 468 247 l 469 244 l 469 165 l 380 165 l 380 111 b 437 37 381 64 399 40 l 473 34 l 473 -3 b 319 0 388 -1 341 0 b 254 -1 306 0 285 0 b 142 -3 231 -2 189 -2 l 142 34 l 206 37 b 263 111 243 39 262 64 l 263 165 l 19 165 z m 82 247 l 263 247 l 263 579 b 188 456 226 519 201 478 l 126 340 b 99 283 121 331 110 309 b 82 247 90 263 88 259 z"},"5":{"ha":500,"x_min":42,"x_max":472,"o":"m 149 539 l 145 384 b 275 418 202 410 231 418 b 472 237 396 418 472 348 b 186 -17 472 95 346 -17 b 73 5 141 -17 109 -11 b 42 139 67 37 61 62 l 72 157 b 227 41 106 80 158 41 b 354 177 304 41 354 94 b 221 315 354 261 302 315 b 109 275 176 315 143 303 l 90 286 b 96 410 95 367 96 387 l 96 512 b 90 648 96 547 94 580 l 97 656 b 267 650 155 653 176 652 l 444 656 l 448 648 b 441 592 443 626 441 614 b 442 550 441 581 441 566 l 436 539 b 293 542 351 541 303 542 l 149 539 z"},"6":{"ha":500,"x_min":37,"x_max":469,"o":"m 396 660 l 435 633 l 420 617 b 400 618 411 618 403 618 b 221 524 326 618 262 584 b 168 326 190 479 176 426 b 314 409 216 387 255 409 b 469 221 409 409 469 336 b 252 -17 469 79 382 -17 b 89 60 181 -17 126 9 b 37 264 56 105 37 181 b 186 590 37 405 86 512 b 396 660 251 640 303 658 z m 254 323 b 165 198 194 323 165 282 b 263 33 165 97 203 33 b 351 171 319 33 351 84 b 254 323 351 262 312 323 z"},"7":{"ha":500,"x_min":46,"x_max":493,"o":"m 493 653 l 493 608 b 400 436 459 553 440 519 l 290 212 b 204 -3 264 157 219 46 b 185 -2 195 -2 189 -2 b 149 0 168 -1 155 0 b 94 -3 139 0 129 -1 l 88 8 l 388 526 l 384 532 l 159 532 b 96 480 110 531 102 524 l 88 416 l 49 416 b 50 499 50 456 50 479 b 46 648 50 559 49 588 l 56 656 b 155 654 99 655 145 654 b 323 650 242 651 299 650 l 352 650 l 493 653 z"},"8":{"ha":500,"x_min":34,"x_max":467,"o":"m 151 320 b 51 476 79 362 51 405 b 260 660 51 588 133 660 b 437 517 368 660 437 604 b 343 376 437 461 412 423 b 424 322 384 359 402 347 b 467 203 453 289 467 250 b 234 -17 467 77 368 -17 b 34 155 116 -17 34 54 b 151 320 34 227 72 280 z m 253 275 l 192 302 b 123 171 140 256 123 224 b 248 35 123 93 176 35 b 357 150 311 35 357 84 b 253 275 357 207 327 242 z m 250 412 l 294 393 b 353 502 337 430 353 459 b 249 608 353 565 311 608 b 154 519 192 608 154 573 b 250 412 154 471 180 442 z"},"9":{"ha":500,"x_min":31,"x_max":463,"o":"m 105 -17 l 67 12 l 76 30 b 107 27 90 28 101 27 b 209 55 135 27 180 39 b 310 193 255 80 291 129 b 331 315 321 228 325 255 l 268 260 b 195 236 248 243 228 236 b 31 426 90 236 31 304 b 248 660 31 571 114 660 b 463 390 388 660 463 566 b 243 11 463 214 381 71 b 105 -17 199 -9 171 -14 z m 241 608 b 149 476 183 608 149 559 b 250 323 149 380 187 323 b 336 444 309 323 336 361 b 241 608 336 549 302 608 z"},"A":{"ha":778,"x_min":24,"x_max":757,"o":"m 469 206 l 218 206 l 176 94 b 171 69 173 85 171 76 b 200 37 171 52 183 38 l 250 34 l 250 -3 b 193 -1 220 -2 201 -2 b 137 0 166 0 147 0 b 24 -3 135 0 98 -1 l 24 34 l 54 37 b 110 97 76 39 93 58 l 291 535 b 320 611 296 546 306 572 b 348 686 324 622 334 649 l 419 686 l 678 81 b 733 37 691 52 705 41 l 757 34 l 757 -3 b 599 0 667 -1 618 0 b 447 -3 579 0 533 -1 l 447 34 l 500 37 b 520 64 511 38 520 49 b 514 92 520 72 518 82 l 469 206 z m 342 516 l 242 262 l 446 262 l 342 516 z"},"B":{"ha":667,"x_min":39,"x_max":611,"o":"m 39 644 l 39 681 l 118 679 l 206 678 b 316 680 222 678 291 679 l 399 681 b 588 546 527 681 588 637 b 551 450 588 508 574 472 b 406 377 519 421 491 407 b 556 338 486 372 519 363 b 611 216 591 313 611 269 b 340 -3 611 87 500 -3 b 301 -2 331 -3 331 -3 b 198 0 253 -1 223 0 b 72 -3 167 0 139 -1 l 72 20 l 104 38 b 124 95 119 47 124 61 l 124 543 b 76 641 123 633 122 637 l 39 644 z m 265 348 l 265 56 b 308 52 282 53 291 52 b 461 202 414 52 461 98 b 295 348 461 304 411 348 l 265 348 z m 265 627 l 265 400 l 295 400 b 440 524 396 400 440 437 b 322 631 440 598 404 631 b 265 627 302 631 288 630 z"},"C":{"ha":722,"x_min":44,"x_max":695,"o":"m 692 87 l 670 38 b 445 -17 596 -3 537 -17 b 44 347 198 -17 44 123 b 455 695 44 561 202 695 b 689 648 542 695 598 684 l 695 637 b 672 484 686 599 683 584 l 633 484 l 628 570 b 450 639 574 620 526 639 b 194 361 291 639 194 533 b 485 48 194 172 309 48 b 680 99 551 48 615 65 l 692 87 z"},"D":{"ha":833,"x_min":35,"x_max":786,"o":"m 68 20 l 100 38 b 120 95 115 47 119 59 l 120 543 b 72 641 119 633 118 637 l 35 644 l 35 681 b 196 678 183 678 183 678 b 301 679 203 678 203 678 l 437 681 b 709 598 567 681 651 655 b 786 376 759 549 786 471 b 683 113 786 268 751 180 b 379 -3 608 39 498 -3 b 320 -2 366 -3 343 -3 b 224 0 287 -1 251 0 b 68 -3 195 0 155 -1 l 68 20 z m 261 627 l 261 57 b 329 52 286 53 302 52 b 563 123 442 52 513 74 b 636 348 612 171 636 246 b 570 559 636 447 615 515 b 514 599 553 576 534 589 b 323 631 472 618 393 631 b 261 627 299 631 284 630 z"},"E":{"ha":611,"x_min":39,"x_max":577,"o":"m 265 620 l 265 380 b 332 378 284 378 295 378 l 398 378 b 455 399 441 378 452 382 l 461 456 l 501 456 b 498 349 499 392 498 357 l 501 241 l 461 241 l 455 291 b 398 328 451 318 437 327 l 332 328 b 265 325 309 328 290 327 l 265 58 b 396 55 316 56 355 55 b 512 69 453 55 479 58 b 515 72 514 70 515 71 l 538 166 l 577 166 l 566 8 l 561 0 b 420 -4 504 -3 475 -4 b 259 -1 374 -4 322 -3 b 195 0 224 0 213 0 b 72 -3 169 0 141 -1 l 72 20 l 104 38 b 124 95 119 47 124 61 l 124 543 b 76 641 123 633 122 637 l 39 644 l 39 681 b 227 678 139 679 185 678 b 357 680 261 678 291 678 b 465 682 409 682 437 682 b 560 678 506 682 524 681 l 566 671 l 552 529 l 516 529 l 508 604 b 411 624 507 615 465 624 b 265 620 350 624 319 623 z"},"F":{"ha":556,"x_min":28,"x_max":539,"o":"m 254 620 l 254 377 b 321 375 273 375 284 375 l 372 375 b 429 396 416 375 426 379 l 435 449 l 475 449 b 472 346 472 372 472 357 l 475 238 l 435 238 l 429 288 b 372 325 425 315 411 324 l 321 325 b 254 322 298 325 279 324 l 254 135 b 261 53 255 79 256 62 b 302 40 264 46 278 42 l 349 37 l 349 -3 b 183 0 256 -1 217 0 b 28 -3 148 0 112 -1 l 28 37 l 65 40 b 104 51 89 42 98 45 b 113 135 111 58 112 74 l 113 543 b 65 641 112 633 111 637 l 28 644 l 28 681 b 202 678 176 678 176 678 b 297 680 226 678 245 678 b 438 682 374 681 410 682 b 533 678 478 682 497 681 l 539 671 l 525 529 l 489 529 l 481 604 b 367 623 480 616 438 623 b 254 620 333 623 320 623 z"},"G":{"ha":833,"x_min":47,"x_max":776,"o":"m 776 276 l 776 242 b 735 206 740 234 736 231 l 735 43 b 438 -17 615 -2 539 -17 b 47 346 201 -17 47 126 b 461 695 47 562 205 695 b 722 648 559 695 631 682 l 728 637 b 705 484 719 599 716 580 l 666 484 l 661 570 b 603 610 637 593 628 600 b 456 639 560 629 507 639 b 197 358 293 639 197 535 b 466 39 197 167 305 39 b 593 64 509 39 542 45 l 593 196 b 536 233 592 222 578 232 l 483 235 l 483 276 b 626 273 568 274 598 273 b 776 276 655 273 689 274 z"},"H":{"ha":833,"x_min":36,"x_max":796,"o":"m 347 641 l 310 638 b 271 627 286 636 277 633 b 262 543 264 619 263 603 l 262 385 b 343 383 284 384 301 383 l 489 383 b 570 385 531 383 548 384 l 570 543 b 522 638 569 633 569 634 l 485 641 l 485 681 b 640 678 604 678 605 678 b 796 681 676 678 676 678 l 796 641 l 759 638 b 720 627 735 636 726 633 b 711 543 713 619 712 604 l 711 135 b 721 50 712 72 713 57 b 759 40 727 44 736 42 l 796 37 l 796 -3 b 640 0 711 -1 675 0 b 485 -3 605 0 569 -1 l 485 37 l 522 40 b 561 51 546 42 555 45 b 570 135 568 58 569 74 l 570 325 b 489 327 546 326 525 327 l 343 327 b 262 325 306 327 286 326 l 262 135 b 272 50 263 72 264 58 b 310 40 278 44 287 42 l 347 37 l 347 -3 b 191 0 262 -1 227 0 b 36 -3 156 0 120 -1 l 36 37 l 73 40 b 112 51 97 42 106 45 b 121 135 119 58 120 74 l 121 543 b 73 638 120 634 120 634 l 36 641 l 36 681 b 191 678 155 678 156 678 b 347 681 227 678 227 678 l 347 641 z"},"I":{"ha":389,"x_min":39,"x_max":350,"o":"m 350 641 l 313 638 b 274 627 289 636 280 633 b 265 543 267 619 266 603 l 265 135 b 275 50 266 72 267 58 b 313 40 281 44 290 42 l 350 37 l 350 -3 b 194 0 265 -1 230 0 b 39 -3 159 0 123 -1 l 39 37 l 76 40 b 115 51 100 42 109 45 b 124 135 122 58 123 74 l 124 543 b 76 638 123 634 123 634 l 39 641 l 39 681 b 194 678 158 678 159 678 b 350 681 230 678 230 678 l 350 641 z"},"J":{"ha":389,"x_min":-11,"x_max":350,"o":"m 350 641 l 313 638 b 274 627 289 636 280 633 b 265 543 267 619 266 603 l 265 137 b 237 -55 265 32 259 -7 b 19 -213 195 -145 100 -213 b -11 -208 10 -213 2 -212 l -11 -119 l 0 -113 b 11 -121 4 -116 5 -117 b 69 -148 37 -142 51 -148 b 124 -18 110 -148 124 -114 l 124 543 b 76 638 123 634 123 634 l 39 641 l 39 681 b 194 678 158 678 159 678 b 350 681 230 678 230 678 l 350 641 z"},"K":{"ha":778,"x_min":39,"x_max":763,"o":"m 39 37 l 76 40 b 115 51 100 42 109 45 b 124 135 122 58 123 75 l 124 543 b 76 638 123 634 123 634 l 39 641 l 39 681 b 194 678 158 678 159 678 b 350 681 230 678 230 678 l 350 641 l 313 638 b 274 627 289 636 280 633 b 265 543 267 619 266 604 l 265 343 l 462 536 b 520 598 473 546 495 570 b 530 610 525 603 529 608 b 556 656 551 631 555 639 l 556 681 b 647 678 607 679 628 678 b 738 681 665 678 687 679 l 738 642 b 628 608 675 637 652 630 l 406 401 l 672 88 b 763 38 704 52 726 39 l 763 -3 b 662 0 674 0 673 0 l 560 -3 l 352 246 b 265 332 295 313 291 317 l 265 135 b 275 50 266 72 267 58 b 313 40 281 44 290 42 l 350 37 l 350 -3 b 194 0 265 -1 230 0 b 39 -3 159 0 123 -1 l 39 37 z"},"L":{"ha":611,"x_min":39,"x_max":577,"o":"m 350 641 l 313 638 b 274 627 289 636 280 633 b 265 543 267 619 266 603 l 265 58 b 396 55 316 56 355 55 b 512 69 453 55 480 58 b 515 72 514 70 515 71 l 538 174 l 577 174 l 566 8 l 561 0 b 420 -4 504 -3 475 -4 b 259 -1 374 -4 322 -3 b 195 0 224 0 213 0 b 72 -3 169 0 141 -1 l 72 20 l 104 38 b 124 95 119 47 124 61 l 124 543 b 76 638 123 634 123 634 l 39 641 l 39 681 b 194 678 158 678 159 678 b 350 681 230 678 230 678 l 350 641 z"},"M":{"ha":1000,"x_min":32,"x_max":968,"o":"m 968 644 l 931 641 b 883 543 885 637 884 633 l 883 135 b 893 50 884 72 885 58 b 931 40 899 44 908 42 l 968 37 l 968 -3 b 812 0 883 -1 848 0 b 657 -3 777 0 741 -1 l 657 37 l 694 40 b 733 51 718 42 727 45 b 742 135 740 58 741 74 l 742 551 l 536 122 b 476 -10 499 46 495 36 l 442 -10 b 406 73 424 34 413 58 l 176 552 l 176 135 b 224 37 176 45 178 41 l 261 34 l 261 -3 b 148 0 196 -1 171 0 b 32 -3 125 0 98 -1 l 32 34 l 69 37 b 117 135 115 41 116 45 l 117 543 b 69 641 116 633 115 637 l 32 644 l 32 681 l 83 679 l 117 678 l 140 678 l 147 678 l 152 678 l 272 681 b 347 520 319 579 336 543 l 505 190 l 688 568 b 737 681 699 591 708 612 b 852 678 841 678 841 678 b 968 681 863 678 863 678 l 968 644 z"},"N":{"ha":833,"x_min":35,"x_max":798,"o":"m 35 34 l 72 37 b 120 135 118 41 119 45 l 120 543 b 72 641 119 633 118 637 l 35 644 l 35 681 l 86 679 l 120 678 l 143 678 l 151 678 l 155 678 l 239 681 b 342 548 305 594 322 572 l 654 184 l 654 543 b 606 641 653 633 652 637 l 569 644 l 569 681 b 684 678 647 678 672 678 l 798 681 l 798 644 l 761 641 b 713 543 715 637 714 633 l 713 89 b 716 -12 713 66 714 46 l 709 -16 l 627 -3 b 505 136 557 75 532 104 l 179 528 l 179 135 b 227 37 179 45 181 41 l 264 34 l 264 -3 b 151 0 199 -1 174 0 b 35 -3 128 0 101 -1 l 35 34 z"},"O":{"ha":833,"x_min":47,"x_max":787,"o":"m 431 695 b 787 346 656 695 787 567 b 407 -17 787 118 646 -17 b 47 332 178 -17 47 110 b 431 695 47 562 188 695 z m 421 639 b 267 582 358 639 306 620 b 197 355 221 537 197 458 b 282 91 197 240 227 145 b 415 39 318 55 359 39 b 637 325 561 39 637 137 b 551 588 637 439 606 533 b 421 639 516 623 474 639 z"},"P":{"ha":611,"x_min":39,"x_max":594,"o":"m 39 37 l 76 40 b 115 51 100 42 109 45 b 124 135 122 58 123 75 l 124 543 b 76 641 123 633 122 637 l 39 644 l 39 681 b 209 678 190 678 190 678 b 354 680 236 678 287 679 b 406 681 382 681 399 681 b 594 531 531 681 594 631 b 368 319 594 409 498 319 b 326 323 353 319 348 320 b 311 326 321 325 318 325 l 294 361 l 304 371 b 312 370 308 370 311 370 b 347 365 338 365 338 365 b 450 497 410 365 450 417 b 325 631 450 587 408 631 b 265 622 297 631 279 628 l 265 135 b 272 53 266 79 267 62 b 313 40 275 46 289 42 l 360 37 l 360 -3 b 195 0 267 -1 228 0 b 39 -3 159 0 124 -1 l 39 37 z"},"Q":{"ha":833,"x_min":47,"x_max":787,"o":"m 781 -120 l 678 -184 b 606 -174 652 -184 632 -181 l 407 -120 b 309 -102 355 -106 334 -102 b 211 -146 284 -102 259 -113 l 200 -115 b 361 -14 273 -56 307 -35 b 182 41 273 -4 231 9 b 47 331 94 99 47 199 b 427 695 47 560 188 695 b 787 346 656 695 787 568 b 655 54 787 217 742 118 b 395 -15 595 9 505 -15 b 374 -16 387 -15 385 -15 b 474 -42 421 -26 447 -32 l 594 -84 b 701 -106 632 -97 674 -106 b 770 -87 719 -106 738 -101 l 781 -83 l 781 -120 z m 421 639 b 267 582 358 639 306 620 b 197 355 221 537 197 458 b 282 91 197 240 227 145 b 415 39 318 55 359 39 b 637 325 561 39 637 137 b 551 588 637 439 606 533 b 421 639 516 623 474 639 z"},"R":{"ha":722,"x_min":39,"x_max":708,"o":"m 39 37 l 76 40 b 115 51 100 42 109 45 b 124 135 122 58 123 75 l 124 543 b 76 641 123 633 122 637 l 39 644 l 39 681 b 216 678 188 678 188 678 b 347 680 239 678 320 679 b 416 681 381 681 405 681 b 606 534 542 681 606 632 b 564 424 606 492 592 456 b 457 356 537 394 513 379 l 638 82 b 708 37 662 50 672 44 l 708 -3 b 611 0 671 -1 662 -1 l 521 -3 l 297 344 l 304 362 l 322 362 b 464 503 406 362 464 419 b 323 631 464 585 413 631 b 265 622 297 631 279 628 l 265 135 b 275 50 266 72 267 58 b 313 40 281 44 290 42 l 350 37 l 350 -3 b 194 0 265 -1 230 0 b 39 -3 159 0 123 -1 l 39 37 z"},"S":{"ha":611,"x_min":57,"x_max":559,"o":"m 72 202 l 112 202 l 119 114 b 283 37 151 67 215 37 b 433 166 369 37 433 92 b 350 262 433 214 406 245 l 210 304 b 64 480 115 332 64 395 b 329 695 64 615 162 695 b 514 661 395 695 447 685 l 519 649 b 505 507 510 620 505 572 l 464 507 l 458 589 b 322 644 420 626 375 644 b 188 527 242 644 188 597 b 294 426 188 476 220 446 l 408 396 b 559 220 507 370 559 309 b 265 -17 559 76 444 -17 b 57 29 189 -17 131 -4 b 72 202 68 86 72 127 z"},"T":{"ha":667,"x_min":17,"x_max":650,"o":"m 404 619 l 404 135 b 414 50 405 72 406 58 b 452 40 420 44 429 42 l 489 37 l 489 -3 b 333 0 404 -1 369 0 b 178 -3 298 0 262 -1 l 178 37 l 215 40 b 254 51 240 42 248 45 b 263 135 261 59 262 74 l 263 619 l 146 619 b 75 586 84 618 82 617 l 70 517 l 30 517 b 17 676 27 593 25 628 l 23 681 b 334 678 298 678 298 678 b 644 681 369 678 369 678 l 650 676 b 637 517 642 628 639 593 l 597 517 l 592 586 l 583 610 b 521 619 576 617 566 618 l 404 619 z"},"U":{"ha":778,"x_min":26,"x_max":760,"o":"m 760 644 l 723 641 b 675 543 677 637 675 633 l 675 251 b 391 -17 675 70 583 -17 b 111 177 219 -17 111 58 l 111 543 b 63 641 110 633 109 637 l 26 644 l 26 681 b 181 678 145 678 146 678 b 337 681 217 678 217 678 l 337 644 l 300 641 b 252 543 254 637 252 633 l 252 295 b 287 114 252 192 261 145 b 428 65 314 81 359 65 b 569 108 495 65 541 79 b 616 302 603 143 616 196 l 616 543 b 568 641 615 633 614 637 l 531 644 l 531 681 b 646 678 610 678 634 678 l 760 681 l 760 644 z"},"V":{"ha":778,"x_min":20,"x_max":763,"o":"m 340 644 l 290 641 b 264 622 276 640 264 632 b 285 550 264 605 267 595 l 442 163 l 584 516 b 615 615 605 569 615 600 b 578 641 615 630 601 640 l 532 644 l 532 681 b 591 679 559 680 582 680 b 646 678 618 678 636 678 b 763 681 659 678 690 679 l 763 644 l 731 641 b 684 594 710 639 697 626 l 476 96 b 467 75 472 86 469 79 b 457 46 462 62 459 52 b 438 -3 453 36 448 23 l 362 -3 l 123 569 b 61 641 101 620 86 638 l 20 644 l 20 681 b 179 678 164 678 164 678 b 248 679 191 678 214 678 b 340 681 268 680 300 680 l 340 644 z"},"W":{"ha":1000,"x_min":17,"x_max":988,"o":"m 320 207 l 470 562 b 521 686 483 595 514 669 l 566 686 b 615 553 587 626 599 592 l 752 210 l 849 588 b 853 618 852 599 853 609 b 818 641 853 632 841 640 l 772 644 l 772 681 b 825 679 795 680 818 680 b 877 678 851 678 868 678 b 988 681 889 678 918 679 l 988 644 l 955 641 b 912 572 938 639 925 618 l 790 140 b 757 -3 783 114 777 88 l 684 -3 b 667 45 676 18 676 20 b 646 102 659 69 653 83 l 497 477 l 342 122 b 295 -3 333 100 325 80 l 225 -3 l 86 599 b 49 641 79 627 68 639 l 17 644 l 17 681 b 174 678 161 678 161 678 b 307 681 189 678 189 678 l 307 644 l 265 641 b 235 616 249 640 235 628 b 238 590 235 608 236 599 l 320 207 z"},"X":{"ha":667,"x_min":17,"x_max":650,"o":"m 22 658 l 205 695 b 278 604 234 673 250 653 l 373 435 l 538 678 l 649 678 l 649 644 l 621 641 b 573 605 601 638 594 633 l 403 381 l 562 106 l 563 103 b 625 37 591 54 603 41 l 650 34 l 650 -3 b 555 0 614 -1 604 -1 l 459 -3 l 310 263 l 170 62 b 134 0 165 56 148 26 l 17 0 l 17 34 l 48 37 b 81 55 60 38 74 46 l 280 316 l 186 482 b 100 605 160 528 122 581 b 59 623 87 618 75 623 b 27 617 50 623 43 622 l 22 658 z"},"Y":{"ha":667,"x_min":15,"x_max":660,"o":"m 395 356 l 583 678 l 660 678 l 660 659 l 484 398 b 431 298 465 370 449 340 l 431 135 b 441 50 432 72 433 58 b 479 40 447 44 456 42 l 516 37 l 516 -3 b 360 0 431 -1 396 0 b 205 -3 325 0 289 -1 l 205 37 l 242 40 b 281 51 266 42 275 45 b 290 135 288 58 289 74 l 290 274 b 246 359 274 310 262 333 l 145 522 b 15 622 86 607 66 622 l 15 659 l 174 695 b 288 559 220 668 247 635 l 395 356 z"},"Z":{"ha":667,"x_min":24,"x_max":627,"o":"m 623 681 l 623 646 b 540 536 591 607 568 577 l 215 57 l 491 57 b 572 96 543 57 566 69 l 587 174 l 627 174 b 611 -3 618 124 612 60 b 327 0 485 -1 428 0 b 24 -3 224 0 161 -1 l 24 35 b 128 174 73 97 100 133 l 434 620 l 212 620 b 125 574 140 619 131 615 l 117 519 l 80 519 l 80 681 b 352 678 325 678 325 678 b 623 681 379 678 379 678 z"},"a":{"ha":500,"x_min":40,"x_max":478,"o":"m 299 67 l 206 -5 b 157 -17 196 -13 180 -17 b 40 107 81 -17 40 26 b 211 257 40 192 85 231 l 299 275 b 197 393 296 356 264 393 b 139 379 170 393 142 386 l 117 329 l 87 336 l 87 405 l 140 437 b 260 471 178 460 217 471 b 421 330 361 471 421 418 b 420 300 421 323 421 313 b 418 204 419 262 418 229 b 420 119 418 181 419 153 l 420 98 b 448 37 421 51 426 40 l 478 34 l 478 -3 b 390 0 426 -1 404 0 b 299 -3 375 0 352 -1 l 294 5 l 299 67 z m 299 115 l 299 233 l 254 221 b 162 133 183 202 162 182 b 213 70 162 94 181 70 b 299 115 243 70 280 89 z"},"b":{"ha":611,"x_min":10,"x_max":556,"o":"m 211 714 l 211 383 l 272 432 b 375 471 307 460 335 471 b 556 282 481 471 556 393 b 473 86 556 204 524 127 b 359 8 446 64 399 32 b 272 -17 330 -9 303 -17 b 141 20 228 -17 187 -5 l 102 -12 l 80 -4 b 89 162 85 41 88 98 l 89 568 b 63 638 89 629 86 636 l 10 641 l 10 677 b 131 698 68 683 102 689 l 203 720 l 211 714 z m 211 331 l 211 106 b 312 51 238 68 270 51 b 430 221 385 51 430 116 b 307 381 430 321 384 381 b 211 331 266 381 232 364 z"},"c":{"ha":444,"x_min":37,"x_max":414,"o":"m 390 297 l 354 297 l 347 357 b 259 400 344 380 304 400 b 161 261 195 400 161 352 b 320 54 161 133 221 54 b 405 73 349 54 371 59 l 414 63 l 393 17 b 259 -17 346 -8 309 -17 b 37 229 115 -17 37 70 b 158 419 37 316 69 366 l 210 450 b 300 471 234 465 262 471 b 403 451 336 471 357 467 l 410 438 b 390 297 401 394 396 361 z"},"d":{"ha":611,"x_min":42,"x_max":577,"o":"m 508 714 l 508 100 b 544 36 508 45 511 39 l 577 34 l 577 -3 b 530 -2 556 -2 536 -2 b 476 0 503 -1 485 0 b 386 -3 462 0 438 -1 l 381 5 l 386 80 l 282 -5 b 233 -17 272 -13 256 -17 b 42 217 116 -17 42 73 b 126 398 42 303 68 361 l 198 445 b 285 471 225 462 254 471 b 366 454 311 471 338 465 l 386 446 l 386 568 b 360 638 386 629 383 636 l 307 641 l 307 677 b 428 698 365 683 399 689 l 500 720 l 508 714 z m 386 160 l 386 344 b 273 407 352 387 317 407 b 168 255 203 407 168 357 b 284 78 168 146 212 78 b 386 160 340 78 386 115 z"},"e":{"ha":500,"x_min":42,"x_max":461,"o":"m 461 295 l 461 243 b 303 223 412 230 361 223 l 172 223 b 196 125 174 176 180 153 b 322 54 221 82 270 54 b 439 89 362 54 392 63 l 451 74 l 429 26 b 271 -17 364 -7 329 -17 b 42 226 121 -17 42 67 b 137 420 42 322 71 380 l 184 448 b 271 471 211 464 237 471 b 461 295 386 471 461 402 z m 250 273 l 334 276 b 251 415 332 375 308 415 b 166 276 193 415 169 375 b 198 275 184 275 193 275 b 246 273 220 274 237 273 l 250 273 z"},"f":{"ha":389,"x_min":34,"x_max":381,"o":"m 381 714 l 381 617 l 365 610 b 298 634 335 628 319 634 b 239 542 252 634 239 613 l 239 434 b 370 438 280 434 305 435 l 374 430 l 363 372 l 239 372 l 239 100 b 289 36 239 43 240 41 l 334 34 l 334 -3 b 175 0 248 -1 197 0 b 34 -3 152 0 120 -1 l 34 34 l 75 36 b 117 100 114 40 117 44 l 117 372 l 38 367 l 38 391 b 117 436 71 406 90 417 l 117 479 b 172 616 119 566 123 573 l 246 678 b 339 720 284 710 307 720 b 381 714 354 720 364 718 z"},"g":{"ha":556,"x_min":26,"x_max":535,"o":"m 529 368 l 452 372 b 457 325 456 354 457 342 b 413 209 457 274 444 240 b 239 145 372 168 309 145 b 199 147 227 145 217 146 b 170 108 178 135 170 124 b 217 78 170 88 186 78 b 304 80 229 78 262 79 b 387 82 358 82 371 82 b 535 -42 488 82 535 43 b 242 -266 535 -176 417 -266 b 26 -124 110 -266 26 -211 b 52 -62 26 -97 37 -71 l 133 -14 b 65 53 83 -1 65 16 b 82 101 65 73 72 93 l 153 155 b 84 196 118 167 103 176 b 47 292 60 222 47 255 b 264 471 47 398 136 471 b 416 428 328 471 375 458 b 452 427 432 427 445 427 b 534 432 475 427 493 428 l 529 368 z m 252 421 b 170 311 198 421 170 384 b 254 191 170 235 201 191 b 334 300 307 191 334 228 b 252 421 334 378 305 421 z m 272 -15 b 171 -26 223 -15 187 -19 b 120 -112 140 -40 120 -75 b 268 -216 120 -175 179 -216 b 424 -95 358 -216 424 -164 b 272 -15 424 -30 395 -15 z"},"h":{"ha":611,"x_min":24,"x_max":587,"o":"m 24 34 l 59 36 b 95 100 92 39 95 45 l 95 568 b 69 638 95 629 92 636 l 24 641 l 24 677 b 137 698 78 684 111 690 l 209 720 l 217 714 l 217 390 l 297 452 b 367 471 314 465 336 471 b 483 429 417 471 457 456 b 518 286 509 401 518 363 l 518 100 b 554 36 518 45 521 39 l 587 34 l 587 -3 b 486 0 523 -1 502 0 b 396 -3 468 0 448 -1 l 396 269 b 303 385 396 350 368 385 b 217 317 258 385 217 352 l 217 100 b 253 36 217 45 220 39 l 288 34 l 288 -3 b 153 0 221 -1 173 0 l 24 -3 l 24 34 z"},"i":{"ha":333,"x_min":34,"x_max":298,"o":"m 34 34 l 69 36 b 105 100 102 39 105 45 l 105 319 b 79 389 105 380 102 387 l 34 392 l 34 428 b 49 430 41 429 47 430 b 147 449 89 435 113 439 l 217 471 l 227 465 l 227 100 b 263 36 227 45 230 39 l 298 34 l 298 -3 b 163 0 231 -1 183 0 l 34 -3 l 34 34 z m 163 706 b 237 631 204 706 237 673 b 162 556 237 590 203 556 b 87 632 120 556 87 589 b 163 706 87 674 120 706 z"},"j":{"ha":333,"x_min":3,"x_max":241,"o":"m 7 -223 l 30 -223 b 105 -38 83 -224 104 -173 l 105 319 b 79 389 105 380 102 387 l 34 392 l 34 428 l 52 430 b 147 449 90 435 121 441 l 217 471 l 227 465 l 227 98 b 175 -181 227 -55 214 -123 b 45 -266 139 -235 91 -266 b 27 -265 40 -266 39 -266 l 22 -265 l 13 -264 l 3 -229 l 7 -223 z m 167 706 b 241 631 208 706 241 673 b 166 556 241 590 208 556 b 91 632 124 556 91 589 b 167 706 91 674 124 706 z"},"k":{"ha":611,"x_min":21,"x_max":597,"o":"m 29 34 l 64 36 b 100 100 97 39 100 45 l 100 568 b 74 638 100 629 97 636 l 21 641 l 21 677 b 142 698 79 683 113 689 l 214 720 l 222 714 l 222 249 b 328 346 278 297 305 322 l 435 459 l 565 459 l 565 421 l 534 421 b 486 403 519 421 502 415 l 424 358 b 354 294 412 350 384 324 l 346 286 l 542 66 b 597 34 560 46 576 36 l 597 0 l 425 0 b 338 106 410 19 353 89 l 232 226 l 222 226 l 222 100 b 258 36 222 45 225 39 l 293 34 l 293 -3 b 158 0 226 -1 178 0 l 29 -3 l 29 34 z"},"l":{"ha":333,"x_min":24,"x_max":296,"o":"m 24 641 l 24 677 b 145 698 82 683 116 689 l 217 720 l 225 714 l 225 100 b 261 36 225 45 228 39 l 296 34 l 296 -3 b 161 0 229 -1 181 0 l 32 -3 l 32 34 l 67 36 b 103 100 100 39 103 45 l 103 568 b 77 638 103 629 100 636 l 24 641 z"},"m":{"ha":889,"x_min":24,"x_max":864,"o":"m 24 34 l 59 36 b 95 100 92 39 95 45 l 95 319 b 69 389 95 380 92 387 l 24 392 l 24 428 b 211 471 79 431 107 437 l 217 465 l 217 390 l 297 452 b 368 471 314 465 336 471 b 500 390 437 471 477 447 l 580 452 b 651 471 597 465 619 471 b 795 286 759 471 795 424 l 795 100 b 831 36 795 45 798 39 l 864 34 l 864 -3 b 766 0 823 -1 816 -1 l 673 -3 l 673 269 b 587 385 673 348 645 385 b 506 317 547 385 506 351 l 506 100 b 542 36 506 45 509 39 l 577 34 l 577 -3 b 446 0 504 -1 473 0 b 317 -3 419 0 389 -1 l 317 34 l 348 36 b 384 100 380 38 384 45 l 384 269 b 298 385 384 348 356 385 b 217 317 258 385 217 351 l 217 100 b 253 36 217 45 220 40 l 280 34 l 280 -3 b 153 0 219 -1 176 0 l 24 -3 l 24 34 z"},"n":{"ha":611,"x_min":24,"x_max":587,"o":"m 24 34 l 59 36 b 95 100 92 39 95 45 l 95 319 b 69 389 95 380 92 387 l 24 392 l 24 428 b 211 471 79 431 107 437 l 217 465 l 217 390 l 297 452 b 367 471 314 465 336 471 b 483 429 417 471 457 456 b 518 286 509 401 518 363 l 518 100 b 554 36 518 45 521 39 l 587 34 l 587 -3 b 486 0 523 -1 502 0 b 396 -3 468 0 448 -1 l 396 270 b 303 385 396 351 368 385 b 217 317 258 385 217 352 l 217 100 b 253 36 217 45 220 39 l 288 34 l 288 -3 b 153 0 221 -1 173 0 l 24 -3 l 24 34 z"},"o":{"ha":556,"x_min":40,"x_max":517,"o":"m 287 471 b 517 236 436 471 517 388 b 267 -17 517 74 427 -17 b 40 224 122 -17 40 70 b 287 471 40 384 127 471 z m 275 423 b 176 248 206 423 176 370 b 285 31 176 104 213 31 b 381 204 353 31 381 82 b 275 423 381 353 347 423 z"},"p":{"ha":611,"x_min":29,"x_max":567,"o":"m 29 -221 l 64 -219 b 100 -155 97 -216 100 -210 l 100 319 b 74 389 100 380 97 387 l 29 392 l 29 428 l 40 429 b 142 449 89 435 106 439 l 212 471 l 222 465 l 222 383 l 283 432 b 386 471 318 460 346 471 b 567 286 490 471 567 393 b 465 68 567 196 531 118 b 448 55 462 65 455 60 b 311 -17 380 1 345 -17 b 222 0 287 -17 271 -14 l 222 -155 b 258 -219 222 -210 226 -217 l 303 -221 l 303 -258 b 171 -255 182 -255 182 -255 l 158 -255 l 29 -258 l 29 -221 z m 222 331 l 222 106 b 323 51 249 68 281 51 b 441 221 396 51 441 116 b 318 381 441 321 395 381 b 222 331 277 381 243 364 z"},"q":{"ha":611,"x_min":52,"x_max":589,"o":"m 325 -221 l 360 -219 b 396 -155 393 -216 396 -210 l 396 75 l 300 -2 b 241 -17 288 -12 268 -17 b 52 212 124 -17 52 70 b 169 411 52 311 82 362 b 323 471 249 456 288 471 b 439 437 354 471 396 458 l 461 426 l 513 468 l 534 454 b 518 324 523 399 518 361 l 518 -155 b 554 -219 518 -210 521 -216 l 589 -221 l 589 -258 b 467 -255 524 -256 483 -255 l 454 -255 l 325 -258 l 325 -221 z m 396 160 l 396 344 b 284 407 362 387 327 407 b 178 256 213 407 178 357 b 294 78 178 146 222 78 b 396 160 350 78 396 115 z"},"r":{"ha":389,"x_min":30,"x_max":389,"o":"m 30 34 l 65 36 b 101 100 98 39 101 45 l 101 319 b 75 389 101 380 98 387 l 30 392 l 30 428 b 143 449 93 436 112 439 l 213 471 l 223 465 l 223 370 l 267 418 b 352 471 305 459 323 471 b 389 465 366 471 378 469 l 384 336 l 360 326 b 303 362 346 351 328 362 b 223 298 264 362 223 329 l 223 100 b 271 36 223 44 225 41 l 310 34 l 310 -3 b 159 0 174 0 172 0 l 30 -3 l 30 34 z"},"s":{"ha":444,"x_min":39,"x_max":405,"o":"m 362 326 l 326 326 l 316 384 b 229 423 313 404 270 423 b 141 358 174 423 141 398 b 196 302 141 326 157 311 l 278 284 b 405 155 368 264 405 227 b 194 -17 405 52 320 -17 b 39 11 141 -17 97 -9 l 46 152 l 85 152 l 90 83 b 202 31 121 46 155 31 b 294 108 259 31 294 61 b 231 171 294 143 277 160 l 145 192 b 39 317 75 209 39 251 b 247 471 39 417 112 471 b 370 448 300 471 331 465 l 362 326 z"},"t":{"ha":333,"x_min":22,"x_max":324,"o":"m 324 60 l 275 1 b 210 -17 266 -10 241 -17 b 86 110 123 -17 86 21 l 86 369 l 22 365 l 22 387 l 88 430 l 88 490 b 84 582 88 512 87 532 b 206 632 135 601 166 613 l 220 622 b 208 486 211 576 208 541 l 208 428 l 322 434 l 314 369 l 208 369 l 208 131 b 270 66 208 82 223 66 b 316 79 286 66 295 69 l 324 60 z"},"u":{"ha":611,"x_min":25,"x_max":583,"o":"m 392 80 l 316 6 b 247 -17 301 -9 276 -17 b 96 140 150 -17 96 39 l 96 319 b 70 389 96 380 93 387 l 25 392 l 25 428 b 138 449 88 436 106 439 l 208 471 l 218 465 l 218 204 b 296 73 218 108 239 73 b 392 163 349 73 392 113 l 392 319 b 366 389 392 380 389 387 l 321 392 l 321 428 b 434 449 382 436 402 439 l 504 471 l 514 465 l 514 100 b 550 36 514 45 517 39 l 583 34 l 583 -3 b 536 -2 562 -2 542 -2 b 481 0 509 -1 490 0 b 387 -3 468 0 445 -1 l 392 80 z"},"v":{"ha":556,"x_min":11,"x_max":545,"o":"m 227 -3 l 84 357 b 36 419 66 401 53 417 l 11 421 l 11 459 b 128 456 107 456 116 456 l 141 456 l 270 459 l 270 421 l 229 419 b 206 402 214 418 206 412 b 220 351 206 390 210 377 l 308 130 b 343 210 328 174 333 186 l 404 361 b 413 402 410 375 413 390 b 390 419 413 411 404 418 l 352 421 l 352 459 b 449 456 389 458 398 457 l 545 459 l 545 421 l 515 416 b 479 382 498 413 488 404 l 351 94 b 313 -3 339 67 329 42 l 227 -3 z"},"w":{"ha":833,"x_min":13,"x_max":820,"o":"m 194 -3 l 87 381 b 46 419 79 408 69 417 l 13 421 l 13 459 b 149 456 119 456 135 456 l 284 459 l 284 421 l 237 419 b 218 397 226 419 218 410 b 220 378 218 391 219 382 l 279 151 b 336 276 297 192 316 233 l 423 471 l 473 471 l 611 154 b 650 266 629 203 639 231 l 686 379 b 689 397 687 384 689 393 b 660 419 689 410 678 418 l 618 421 l 618 459 b 719 456 677 457 700 456 b 820 459 738 456 761 457 l 820 421 l 786 419 b 750 372 772 418 762 405 l 658 112 b 623 -3 650 87 639 49 l 542 -3 l 410 304 b 273 -3 334 154 324 130 l 194 -3 z"},"x":{"ha":500,"x_min":20,"x_max":483,"o":"m 200 210 l 120 346 b 28 403 89 396 75 404 l 20 439 b 166 471 58 446 127 461 b 228 394 186 455 205 431 l 280 309 l 388 459 l 483 459 l 483 422 b 405 379 446 421 436 415 l 308 265 l 397 113 b 483 34 432 56 452 37 l 483 -3 b 406 0 454 -1 446 -1 l 328 -3 l 228 166 l 164 78 b 112 0 152 61 141 45 l 21 0 l 21 34 b 90 70 52 36 70 46 l 200 210 z"},"y":{"ha":556,"x_min":10,"x_max":546,"o":"m 275 421 l 240 419 b 214 396 224 418 214 409 b 221 366 214 387 216 381 b 227 352 222 365 224 361 b 231 343 229 348 230 346 l 315 125 l 416 377 b 420 399 418 383 420 392 b 393 419 420 410 410 418 l 360 421 l 360 459 b 399 458 377 458 394 458 b 449 456 430 456 443 456 l 453 456 l 546 459 l 546 421 l 520 416 b 479 369 506 413 491 396 l 280 -94 b 104 -266 229 -212 174 -266 b 31 -249 81 -266 58 -261 l 49 -154 l 60 -150 b 130 -187 83 -176 104 -187 b 222 -96 165 -187 199 -153 l 245 -40 l 87 364 b 45 419 72 402 60 418 l 10 421 l 10 459 b 130 456 109 456 117 456 l 143 456 l 275 459 l 275 421 z"},"z":{"ha":500,"x_min":16,"x_max":464,"o":"m 454 424 l 186 55 l 349 55 b 419 124 399 56 409 66 l 424 155 l 464 155 b 452 2 457 107 452 48 l 447 -3 b 174 0 307 -1 209 0 b 16 -3 134 0 99 -1 l 16 30 b 120 166 81 113 99 137 l 290 404 l 172 404 b 96 345 114 403 103 394 l 93 320 l 55 320 l 58 454 l 65 459 b 301 454 204 455 268 454 b 454 459 347 454 382 455 l 454 424 z"},"&":{"ha":833,"x_min":52,"x_max":813,"o":"m 537 328 l 447 328 b 476 394 467 365 472 377 l 594 390 b 641 389 612 389 631 389 b 788 395 684 389 713 390 l 791 386 b 771 316 780 358 775 341 b 630 323 721 321 685 323 b 633 286 632 307 633 295 b 568 133 633 238 615 195 b 719 84 621 99 668 84 b 782 111 740 84 740 84 l 799 122 l 813 90 b 720 -9 772 55 741 23 l 654 -12 b 483 53 590 -12 540 7 b 282 -17 415 3 358 -17 b 52 176 147 -17 52 62 b 207 373 52 262 93 314 b 174 503 182 433 174 466 b 225 608 174 541 186 566 l 260 646 b 362 684 282 670 321 684 b 477 580 432 684 477 643 b 319 385 477 510 439 462 b 525 158 380 294 441 227 b 557 250 548 195 557 219 b 537 328 557 275 551 299 z m 222 336 b 171 233 183 299 171 275 b 350 53 171 137 254 53 b 441 83 384 53 411 62 b 222 336 344 167 285 235 z m 299 426 b 390 557 363 470 390 509 b 331 622 390 596 366 622 b 265 544 289 622 265 594 b 299 426 265 511 273 485 z"},"-":{"ha":333,"x_min":16,"x_max":317,"o":"m 50 305 l 308 305 l 317 295 b 285 195 301 259 290 223 l 24 195 l 16 203 b 31 246 21 218 24 227 b 50 305 43 281 45 287 z"},"+":{"ha":606,"x_min":51,"x_max":555,"o":"m 260 298 l 260 505 l 346 505 l 346 298 l 555 298 l 555 212 l 346 212 l 346 0 l 260 0 l 260 212 l 51 212 l 51 298 l 260 298 z"},".":{"ha":250,"x_min":47,"x_max":203,"o":"m 126 144 b 203 65 166 144 203 106 b 125 -12 203 24 166 -12 b 47 65 83 -12 47 23 b 126 144 47 107 84 144 z"},",":{"ha":250,"x_min":-6,"x_max":227,"o":"m 80 -136 l 9 -166 l -6 -153 b 76 103 38 -64 68 32 b 210 141 130 117 163 126 l 227 125 b 80 -136 191 48 159 -10 z"},"!":{"ha":278,"x_min":63,"x_max":219,"o":"m 142 144 b 219 65 182 144 219 106 b 141 -12 219 24 182 -12 b 63 65 99 -12 63 23 b 142 144 63 107 100 144 z m 168 688 l 219 688 b 212 592 219 654 217 631 l 162 220 l 124 199 l 119 207 l 72 565 b 68 644 70 582 69 592 l 168 688 z"},"?":{"ha":444,"x_min":43,"x_max":411,"o":"m 78 497 l 43 506 b 75 639 65 573 72 604 b 225 687 128 675 166 687 b 411 530 338 687 411 626 b 340 396 411 474 393 441 l 263 332 b 200 241 220 297 200 267 b 210 204 200 230 204 217 l 211 202 l 177 188 b 151 262 159 211 151 234 b 214 386 151 298 167 329 b 277 508 261 442 277 473 b 181 591 277 556 236 591 b 109 568 146 591 115 581 l 78 497 z m 195 144 b 272 65 235 144 272 106 b 194 -12 272 24 235 -12 b 116 64 152 -12 116 23 b 195 144 116 107 153 144 z"},"'":{"ha":227,"x_min":45,"x_max":181,"o":"m 136 376 l 90 376 l 46 615 b 45 624 45 618 45 621 b 113 695 45 660 78 695 b 181 624 148 695 181 660 b 180 615 181 621 181 618 l 136 376 z"},"\\"":{"ha":402,"x_min":22,"x_max":380,"o":"m 113 376 l 67 376 l 23 615 b 22 624 22 618 22 621 b 90 695 22 660 55 695 b 158 624 125 695 158 660 b 157 615 158 621 158 618 l 113 376 z m 335 376 l 289 376 l 245 615 b 244 624 244 618 244 621 b 312 695 244 660 277 695 b 380 623 347 695 380 661 b 379 615 380 621 380 618 l 335 376 z"}," ":{"ha":250,"x_min":0,"x_max":0,"o":""}}`),L3="Classic Serif",D3=720,I3=-280,F3=-56,U3=69,N3={yMin:-301,xMin:-152,yMax:1120,xMax:1115},O3=1e3,B3={familyName:"Classic Serif"},z3={glyphs:P3,familyName:L3,ascender:D3,descender:I3,underlinePosition:F3,underlineThickness:U3,boundingBox:N3,resolution:O3,original_font_information:B3},k3=JSON.parse(`{"0":{"ha":660,"x_min":30,"x_max":639,"o":"m 339 694 b 639 343 521 694 639 555 b 334 -13 639 125 521 -13 b 30 336 147 -13 30 121 b 117 600 30 439 63 538 b 339 694 168 660 250 694 z m 334 602 b 217 344 260 602 217 508 b 334 79 217 172 258 79 b 452 340 410 79 452 173 b 334 602 452 508 410 602 z"},"1":{"ha":660,"x_min":137,"x_max":568,"o":"m 440 681 l 440 159 b 545 84 439 100 453 89 l 568 82 l 568 0 l 137 0 l 137 82 l 163 84 b 265 159 256 91 265 98 l 265 496 b 151 568 267 559 261 562 l 137 569 l 137 647 b 153 646 144 646 150 646 b 269 655 171 646 248 652 b 392 681 283 657 324 665 l 440 681 z"},"2":{"ha":660,"x_min":41,"x_max":628,"o":"m 628 217 l 567 0 l 57 0 l 41 112 b 272 282 193 212 215 228 b 394 507 351 356 394 436 b 286 607 394 568 352 607 b 186 551 235 607 186 580 b 196 525 186 543 189 536 b 212 478 208 507 212 495 b 129 401 212 436 174 401 b 41 496 77 401 41 440 b 315 694 41 611 155 694 b 593 489 483 694 593 613 b 486 299 593 422 562 367 b 242 140 427 246 366 207 l 367 140 b 547 239 489 139 502 146 l 628 217 z"},"3":{"ha":660,"x_min":37,"x_max":631,"o":"m 239 323 l 239 413 b 267 412 256 412 262 412 b 360 429 306 412 341 419 b 407 518 388 446 407 481 b 307 602 407 570 368 602 b 214 555 264 602 214 577 b 221 536 214 550 216 546 b 231 500 227 525 231 512 b 144 426 231 458 193 426 b 59 514 93 426 59 462 b 331 694 59 618 174 694 b 599 510 488 694 599 618 b 486 371 599 450 555 397 b 631 209 579 348 631 290 b 551 55 631 153 599 90 b 307 -13 494 12 403 -13 b 37 153 152 -13 37 58 b 123 245 37 205 74 245 b 209 169 172 245 209 212 b 200 135 209 157 209 156 l 199 127 b 307 79 199 102 250 79 b 435 200 387 79 435 125 b 390 300 435 242 417 281 b 276 324 367 316 327 324 b 239 323 263 324 256 324 z"},"4":{"ha":660,"x_min":19,"x_max":649,"o":"m 504 681 l 504 267 l 649 267 l 606 170 l 504 170 l 504 133 b 566 84 504 103 521 89 l 591 82 l 591 0 l 255 0 l 255 82 l 280 84 b 342 133 321 87 341 103 l 342 170 l 54 170 l 19 242 b 346 681 155 408 271 564 l 504 681 z m 342 267 l 342 526 b 158 267 313 475 279 427 l 342 267 z"},"5":{"ha":660,"x_min":44,"x_max":623,"o":"m 568 724 l 538 541 l 176 541 l 176 422 b 360 475 226 457 288 475 b 623 241 516 475 623 379 b 309 -13 623 88 498 -13 b 44 145 153 -13 44 52 b 132 236 44 200 79 236 b 223 151 184 236 223 199 b 219 122 223 144 223 144 b 218 110 218 118 218 114 b 286 74 218 89 246 74 b 420 227 365 74 420 137 b 296 378 420 313 367 378 b 157 284 242 378 186 340 b 78 306 139 290 137 290 l 78 681 l 321 681 l 423 682 b 487 724 463 684 473 690 l 568 724 z"},"6":{"ha":660,"x_min":34,"x_max":634,"o":"m 203 392 b 389 449 255 431 315 449 b 634 224 532 449 634 356 b 340 -13 634 81 517 -13 b 34 322 142 -13 34 105 b 147 623 34 452 74 559 b 361 694 199 669 274 694 b 602 559 495 694 602 634 b 521 482 602 516 566 482 b 439 551 476 482 443 510 b 430 587 437 573 436 580 b 370 607 420 600 399 607 b 240 532 316 607 272 581 b 203 392 219 499 209 461 z m 338 352 b 216 212 263 352 216 298 b 333 79 216 127 259 79 b 452 217 408 79 452 130 b 338 352 452 300 408 352 z"},"7":{"ha":660,"x_min":36,"x_max":632,"o":"m 619 681 l 632 578 b 487 390 591 547 546 488 b 366 0 398 235 364 128 l 163 0 b 495 558 173 155 305 378 l 247 558 b 108 462 160 559 147 550 l 36 472 l 69 681 l 619 681 z"},"8":{"ha":660,"x_min":36,"x_max":633,"o":"m 498 384 b 633 214 592 346 633 295 b 319 -13 633 77 508 -13 b 36 183 147 -13 36 64 b 158 339 36 255 77 307 b 63 486 93 372 63 419 b 114 612 63 532 81 576 b 336 694 166 666 240 694 b 593 523 489 694 593 625 b 498 384 593 464 564 421 z m 327 447 l 390 420 b 460 516 443 455 460 479 b 335 602 460 568 411 602 b 225 532 270 602 225 574 b 246 490 225 518 233 502 b 327 447 261 477 276 469 z m 364 258 l 257 296 b 169 185 194 269 169 238 b 323 79 169 118 226 79 b 471 166 415 79 471 112 b 364 258 471 203 438 232 z"},"9":{"ha":660,"x_min":33,"x_max":636,"o":"m 460 286 b 279 229 413 249 350 229 b 33 453 135 229 33 322 b 331 694 33 593 158 694 b 556 608 423 694 504 663 b 636 351 608 552 636 463 b 537 71 636 224 604 133 b 299 -13 478 16 395 -13 b 65 119 165 -13 65 44 b 144 196 65 162 100 196 b 216 156 174 196 202 181 b 232 110 222 144 224 139 b 302 79 237 90 261 79 b 460 286 399 79 460 160 z m 330 602 b 207 468 254 602 207 551 b 322 331 207 384 252 331 b 450 466 401 331 450 383 b 330 602 450 551 405 602 z"},"A":{"ha":720,"x_min":-34,"x_max":763,"o":"m 452 681 l 648 193 b 747 84 683 104 691 94 l 763 82 l 763 0 l 398 0 l 398 82 l 423 84 b 482 114 464 87 482 96 b 471 157 482 122 478 139 l 441 242 l 226 242 l 194 156 b 185 120 189 144 185 127 b 259 84 185 101 205 91 l 275 82 l 275 0 l -34 0 l -34 82 l -18 84 b 99 206 38 93 61 118 l 297 681 l 452 681 z m 258 327 l 408 327 l 334 522 l 258 327 z"},"B":{"ha":720,"x_min":20,"x_max":693,"o":"m 20 681 l 400 681 b 608 630 506 681 568 666 b 663 510 643 599 663 555 b 567 366 663 449 627 396 b 693 200 649 339 693 281 b 600 33 693 129 658 67 b 420 0 556 8 513 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 z m 283 410 l 363 410 b 493 495 445 410 493 441 b 366 586 493 552 446 586 b 288 569 323 586 294 580 b 283 534 284 563 283 554 l 283 410 z m 283 318 l 283 140 b 291 107 283 122 285 114 b 370 89 301 96 331 89 b 511 209 458 89 511 134 b 366 318 511 286 468 318 l 283 318 z"},"C":{"ha":740,"x_min":35,"x_max":724,"o":"m 642 241 l 724 199 b 394 -13 675 70 546 -13 b 35 341 185 -13 35 135 b 166 629 35 460 84 566 b 378 694 223 672 295 694 b 544 658 437 694 496 681 l 552 681 l 620 681 l 705 445 l 628 416 b 545 541 583 494 569 515 b 403 612 499 589 453 612 b 227 342 295 612 227 508 b 305 123 227 242 253 169 b 419 79 337 95 378 79 b 568 141 469 79 526 103 b 642 241 592 163 613 191 z"},"D":{"ha":780,"x_min":20,"x_max":748,"o":"m 20 599 l 20 681 l 338 681 b 636 602 507 681 563 666 b 748 338 710 539 748 448 b 669 108 748 247 721 168 b 361 0 601 27 523 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 z m 283 538 l 283 161 b 292 103 283 113 283 110 b 350 90 302 95 324 90 b 556 345 475 90 556 189 b 355 591 556 498 480 591 b 283 538 298 591 283 580 z"},"E":{"ha":720,"x_min":20,"x_max":724,"o":"m 492 522 l 492 211 l 414 211 b 311 321 400 300 381 322 l 283 321 l 283 203 b 288 114 283 137 284 124 b 366 90 295 98 321 90 b 654 269 480 90 567 144 l 724 236 l 614 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 597 681 l 696 475 l 628 441 b 389 591 561 538 477 591 b 292 571 336 591 302 584 b 283 498 284 561 283 551 l 283 413 l 312 413 b 414 522 397 411 411 426 l 492 522 z"},"F":{"ha":680,"x_min":20,"x_max":686,"o":"m 686 476 l 617 441 b 368 586 539 547 471 586 b 292 568 326 586 301 580 b 283 501 285 558 283 547 l 283 407 l 312 407 b 414 516 391 406 403 419 l 488 516 l 488 192 l 414 192 b 306 309 404 294 387 312 l 283 309 l 283 168 b 351 84 282 105 293 92 l 378 82 l 378 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 591 681 l 686 476 z"},"G":{"ha":780,"x_min":35,"x_max":773,"o":"m 448 268 l 448 350 l 773 350 l 773 268 l 757 266 b 694 182 702 258 693 245 l 694 -9 l 585 -9 l 562 49 b 494 13 522 27 507 19 b 356 -13 455 -3 402 -13 b 141 67 274 -13 195 16 b 35 340 75 128 35 232 b 373 694 35 548 175 694 b 547 652 431 694 505 676 l 562 681 l 626 681 l 687 452 l 615 427 b 546 527 586 479 569 504 b 392 597 503 572 447 597 b 227 327 293 597 227 489 b 400 84 227 183 298 84 b 536 202 472 84 536 140 b 448 268 536 246 508 267 z"},"H":{"ha":820,"x_min":20,"x_max":800,"o":"m 283 415 l 537 415 l 537 513 b 469 597 538 576 527 589 l 449 599 l 449 681 l 800 681 l 800 599 l 780 597 b 712 513 722 589 711 576 l 712 168 b 780 84 711 105 722 92 l 800 82 l 800 0 l 449 0 l 449 82 l 469 84 b 537 168 527 92 538 105 l 537 318 l 283 318 l 283 168 b 351 84 282 105 293 92 l 371 82 l 371 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 371 681 l 371 599 l 351 597 b 283 513 293 589 282 576 l 283 415 z"},"I":{"ha":400,"x_min":20,"x_max":379,"o":"m 379 0 l 20 0 l 20 82 l 44 84 b 112 168 102 92 113 105 l 112 513 b 44 597 113 576 102 589 l 20 599 l 20 681 l 379 681 l 379 599 l 355 597 b 287 513 297 589 286 576 l 287 168 b 355 84 286 105 297 92 l 379 82 l 379 0 z"},"J":{"ha":640,"x_min":-12,"x_max":622,"o":"m 271 599 l 271 681 l 622 681 l 622 599 l 602 597 b 534 513 544 589 533 576 l 534 241 b 499 80 534 142 528 116 b 255 -13 453 22 361 -13 b -12 189 98 -13 -12 71 b 89 303 -12 256 30 303 b 166 227 134 303 166 271 b 139 162 166 202 159 185 b 130 144 132 155 130 150 b 237 89 130 116 183 89 b 338 133 280 89 319 106 b 359 231 353 154 359 181 l 359 513 b 291 597 360 576 349 589 l 271 599 z"},"K":{"ha":800,"x_min":20,"x_max":796,"o":"m 490 442 l 636 214 b 796 82 705 106 721 92 l 796 0 l 417 0 l 417 82 l 435 84 b 496 110 489 90 496 93 b 489 130 496 116 494 121 b 478 148 488 132 484 137 b 469 162 474 153 471 158 l 365 333 l 283 262 l 283 168 b 351 84 282 104 292 92 l 364 82 l 364 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 364 681 l 364 599 l 351 597 b 283 513 292 589 282 577 l 283 378 l 451 537 l 464 550 b 484 578 480 564 484 570 b 434 598 484 591 470 596 l 417 599 l 417 681 l 755 681 l 755 599 b 531 481 669 587 620 561 l 490 442 z"},"L":{"ha":640,"x_min":20,"x_max":668,"o":"m 668 238 l 564 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 371 681 l 371 599 l 351 597 b 283 513 293 589 282 576 l 283 181 b 287 109 283 117 283 117 b 344 90 293 97 314 90 b 599 274 443 90 532 154 l 668 238 z"},"M":{"ha":940,"x_min":20,"x_max":924,"o":"m 331 681 l 469 255 l 611 681 l 924 681 l 924 599 l 904 597 b 836 513 846 589 835 576 l 836 168 b 904 84 835 105 846 92 l 924 82 l 924 0 l 573 0 l 573 82 l 593 84 b 661 168 651 92 662 105 l 661 515 l 486 0 l 378 0 l 206 522 l 206 168 b 274 84 205 105 216 92 l 294 82 l 294 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 331 681 z"},"N":{"ha":740,"x_min":20,"x_max":724,"o":"m 315 681 l 543 288 l 543 513 b 475 597 544 576 533 589 l 455 599 l 455 681 l 724 681 l 724 599 l 704 597 b 636 513 646 589 635 576 l 636 0 l 512 0 l 201 526 l 201 168 b 269 84 200 105 211 92 l 289 82 l 289 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 315 681 z"},"O":{"ha":800,"x_min":35,"x_max":769,"o":"m 405 694 b 654 608 501 694 587 664 b 769 346 732 543 769 457 b 392 -13 769 142 607 -13 b 168 59 304 -13 234 10 b 35 334 79 126 35 217 b 405 694 35 542 191 694 z m 406 592 b 227 338 299 592 227 489 b 276 151 227 265 246 194 b 400 89 303 113 351 89 b 577 344 506 89 577 192 b 406 592 577 500 513 592 z"},"P":{"ha":660,"x_min":20,"x_max":658,"o":"m 283 276 l 283 168 b 351 84 282 105 293 92 l 371 82 l 371 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 379 681 b 580 638 484 681 536 670 b 658 478 630 603 658 544 b 378 276 658 346 561 276 l 283 276 z m 283 516 l 283 367 b 316 365 299 365 306 365 b 466 481 412 365 466 406 b 351 589 466 545 420 589 b 290 571 320 589 297 582 b 283 516 284 563 283 552 z"},"Q":{"ha":800,"x_min":35,"x_max":775,"o":"m 591 40 b 391 -13 524 3 466 -13 b 35 335 187 -13 35 136 b 406 694 35 543 191 694 b 769 351 615 694 769 549 b 708 142 769 274 746 197 b 775 5 756 93 775 54 b 394 -226 775 -127 611 -226 b 60 -73 211 -226 60 -157 b 133 -3 60 -35 93 -3 b 193 -31 156 -3 178 -13 b 213 -78 205 -46 207 -51 b 238 -114 216 -95 224 -106 b 366 -139 265 -130 312 -139 b 613 -15 508 -139 613 -87 b 591 40 613 4 606 22 z m 292 131 b 291 140 291 135 291 138 b 453 241 291 195 365 241 b 559 224 482 241 507 237 b 577 355 571 262 577 307 b 406 592 577 499 510 592 b 293 545 360 592 319 575 b 227 339 251 498 227 422 b 292 131 227 253 250 179 z m 490 115 b 412 138 465 131 441 138 b 364 113 383 138 364 128 b 410 89 364 98 382 89 b 490 115 437 89 467 99 z"},"R":{"ha":780,"x_min":20,"x_max":783,"o":"m 539 314 l 665 151 b 783 82 704 99 725 87 l 783 0 l 551 0 l 335 293 l 283 293 l 283 168 b 351 84 282 105 293 92 l 371 82 l 371 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 409 681 b 614 648 504 681 565 671 b 706 499 669 622 706 562 b 539 314 706 407 644 338 z m 283 388 l 354 388 b 454 408 401 388 429 394 b 502 489 484 424 502 455 b 469 563 502 518 489 546 b 362 588 447 581 417 588 b 296 578 329 588 309 585 b 283 543 285 572 283 567 l 283 388 z"},"S":{"ha":660,"x_min":21,"x_max":639,"o":"m 458 649 l 470 681 l 530 681 l 596 478 l 524 451 b 462 529 492 495 479 511 b 305 597 424 570 362 597 b 195 527 241 597 195 568 b 231 479 195 506 207 489 b 283 462 246 472 264 466 b 332 451 311 456 330 452 l 423 427 b 566 374 509 404 536 394 b 639 227 612 344 639 289 b 356 -13 639 89 519 -13 b 177 38 288 -13 219 7 l 163 -11 l 104 -11 l 21 244 l 96 269 b 168 167 122 222 141 197 b 358 84 218 115 288 84 b 484 173 432 84 484 121 b 388 244 484 210 463 225 l 289 269 b 116 327 171 298 151 305 b 40 476 68 358 40 413 b 297 694 40 603 148 694 b 458 649 356 694 418 677 z"},"T":{"ha":700,"x_min":-4,"x_max":703,"o":"m 622 681 l 703 474 l 630 446 b 565 535 596 501 588 513 b 455 590 528 571 491 590 b 435 555 435 590 435 590 l 435 168 b 503 84 434 105 445 92 l 533 82 l 533 0 l 162 0 l 162 82 l 192 84 b 260 168 250 92 261 105 l 260 553 b 243 588 260 583 258 588 b 150 552 215 588 179 574 b 71 446 114 525 91 494 l -4 474 l 71 681 l 622 681 z"},"U":{"ha":740,"x_min":15,"x_max":724,"o":"m 450 599 l 450 681 l 724 681 l 724 599 l 704 597 b 636 513 646 589 635 576 l 636 251 b 575 50 636 138 622 92 b 371 -13 531 11 453 -13 b 155 59 284 -13 201 15 b 103 230 115 98 103 137 l 103 513 b 35 597 104 576 93 589 l 15 599 l 15 681 l 366 681 l 366 599 l 346 597 b 278 513 288 589 277 576 l 278 249 b 308 132 278 187 285 160 b 404 92 331 105 362 92 b 497 120 441 92 474 102 b 538 246 527 144 538 178 l 538 513 b 470 597 539 576 528 589 l 450 599 z"},"V":{"ha":720,"x_min":-20,"x_max":730,"o":"m 398 181 l 520 529 b 526 559 524 543 526 550 b 505 590 526 574 518 586 b 464 597 495 593 494 593 l 447 599 l 447 681 l 730 681 l 730 599 l 718 597 b 618 501 666 590 646 571 l 427 0 l 291 0 l 93 518 b -6 597 70 580 59 588 l -20 599 l -20 681 l 348 681 l 348 599 l 333 597 b 261 564 272 589 261 584 b 269 532 261 556 263 548 l 398 181 z"},"W":{"ha":940,"x_min":-20,"x_max":963,"o":"m 651 206 l 748 534 b 751 556 750 539 751 550 b 724 589 751 571 741 583 b 675 597 721 590 704 593 l 662 599 l 662 681 l 963 681 l 963 599 l 947 597 b 836 480 880 587 869 576 l 680 0 l 549 0 l 456 311 l 357 0 l 228 0 l 64 517 b -20 599 46 577 25 597 l -20 681 l 281 681 l 281 599 b 239 571 252 598 239 589 b 244 540 239 564 241 551 l 331 213 l 409 453 l 376 544 b 312 599 360 587 348 598 l 312 681 l 624 681 l 624 599 l 600 596 b 555 566 566 592 555 585 b 559 537 555 558 557 546 l 651 206 z"},"X":{"ha":780,"x_min":1,"x_max":770,"o":"m 415 446 l 488 548 b 501 577 495 559 501 571 b 449 598 501 591 491 595 l 433 599 l 433 681 l 746 681 l 746 599 b 570 489 674 588 624 557 l 472 365 l 607 189 b 745 84 671 111 697 91 l 770 82 l 770 0 l 379 0 l 379 82 l 399 84 b 446 104 434 88 446 93 b 434 129 446 109 442 119 l 334 269 l 248 146 b 232 113 235 126 232 120 b 286 84 232 97 252 87 l 311 82 l 311 0 l 1 0 l 1 82 b 124 156 44 85 92 114 l 276 343 l 158 499 b 20 599 99 582 85 592 l 20 681 l 392 681 l 392 599 b 331 576 339 596 331 593 b 341 551 331 569 335 560 l 415 446 z"},"Y":{"ha":700,"x_min":-20,"x_max":718,"o":"m 430 288 l 430 168 b 498 84 429 105 440 92 l 526 82 l 526 0 l 159 0 l 159 82 l 187 84 b 255 168 245 92 256 105 l 255 276 l 115 495 b -20 599 69 570 39 593 l -20 681 l 360 681 l 360 599 b 282 575 303 598 282 592 b 298 539 282 569 282 569 l 380 390 l 458 519 b 486 577 480 556 486 567 b 412 599 486 593 470 598 l 412 681 l 718 681 l 718 599 b 559 488 649 595 611 569 l 430 288 z"},"Z":{"ha":640,"x_min":6,"x_max":635,"o":"m 588 681 l 605 617 l 227 94 b 298 87 256 89 274 87 b 561 258 432 87 518 143 l 635 234 l 546 0 l 22 0 l 6 65 l 387 590 b 327 594 356 593 342 594 b 75 434 215 594 129 539 l 6 464 l 105 681 l 588 681 z"},"a":{"ha":580,"x_min":28,"x_max":588,"o":"m 532 110 l 588 42 b 461 -9 543 6 506 -9 b 346 42 414 -9 370 11 b 187 -9 295 8 244 -9 b 28 128 92 -9 28 46 b 178 287 28 204 78 257 b 324 314 221 300 269 309 l 324 365 b 261 419 324 402 304 419 b 206 401 240 419 218 412 b 197 375 199 396 197 389 b 120 298 198 327 169 298 b 46 373 78 298 46 330 b 268 511 46 453 139 511 b 448 457 347 511 413 491 b 486 346 475 431 486 399 l 486 149 b 490 104 487 111 487 111 b 507 93 492 98 500 93 b 532 110 514 93 514 93 z m 324 134 l 324 234 b 198 149 238 218 198 192 b 245 99 198 119 217 99 b 324 134 273 99 298 110 z"},"b":{"ha":600,"x_min":-20,"x_max":568,"o":"m 216 724 l 216 482 b 338 511 266 503 299 511 b 568 248 473 511 568 402 b 333 -9 568 98 471 -9 b 190 32 283 -9 256 -1 l 172 0 l 54 0 l 54 517 b -5 598 55 578 46 590 l -20 600 l -20 681 b 151 724 23 681 97 700 l 216 724 z m 216 376 l 216 128 b 298 93 237 104 264 93 b 398 261 363 93 398 151 b 302 414 398 360 364 414 b 216 376 268 414 241 402 z"},"c":{"ha":580,"x_min":31,"x_max":550,"o":"m 469 186 l 550 144 b 298 -9 509 47 417 -9 b 31 251 140 -9 31 97 b 305 511 31 408 139 511 b 527 364 429 511 527 446 b 444 282 527 317 491 282 b 361 350 401 282 361 315 l 362 379 b 305 419 362 401 336 419 b 209 260 243 419 209 362 b 328 88 209 156 256 88 b 469 186 386 88 433 120 z"},"d":{"ha":640,"x_min":31,"x_max":622,"o":"m 545 724 l 545 164 b 589 88 545 107 552 95 l 622 81 l 622 0 l 398 0 l 398 38 b 260 -9 360 6 318 -9 b 127 34 204 -9 165 4 b 31 245 66 81 31 158 b 268 511 31 396 133 511 b 383 482 309 511 350 501 l 383 517 b 324 598 384 578 375 590 l 310 600 l 310 681 b 492 724 359 685 434 702 l 545 724 z m 383 138 l 383 374 b 303 403 360 393 334 403 b 201 243 241 403 201 341 b 293 96 201 156 239 96 b 383 138 325 96 360 112 z"},"e":{"ha":580,"x_min":31,"x_max":548,"o":"m 536 254 l 212 254 b 333 99 211 156 255 99 b 464 184 384 99 425 126 l 548 143 b 492 66 523 102 511 86 b 303 -9 448 18 379 -9 b 31 253 145 -9 31 100 b 294 511 31 404 140 511 b 510 400 391 511 471 470 b 536 254 528 367 536 325 z m 218 331 l 359 331 b 293 419 357 394 338 419 b 218 331 248 419 221 386 z"},"f":{"ha":380,"x_min":22,"x_max":461,"o":"m 22 502 l 97 502 l 97 548 b 327 736 97 658 193 736 b 461 654 411 736 461 706 b 380 584 461 615 425 584 b 319 623 353 584 341 592 b 296 634 314 630 305 634 b 259 575 270 634 259 617 l 259 502 l 353 502 l 353 417 l 259 417 l 259 165 b 309 89 260 106 264 99 l 342 82 l 342 0 l 24 0 l 24 82 l 53 89 b 97 165 92 99 96 106 l 97 417 l 22 417 l 22 502 z"},"g":{"ha":580,"x_min":9,"x_max":583,"o":"m 253 87 l 411 73 b 566 -60 514 64 566 19 b 482 -206 566 -118 531 -179 b 269 -248 433 -232 355 -248 b 110 -227 212 -248 151 -240 b 9 -113 45 -206 9 -166 b 77 -23 9 -72 31 -44 b 27 64 43 2 27 29 b 123 186 27 125 64 171 b 54 323 77 221 54 267 b 276 515 54 434 148 515 b 363 503 304 515 323 512 b 407 555 385 533 394 543 b 505 593 431 577 472 593 b 583 525 549 593 583 563 b 523 468 583 493 556 468 b 498 473 515 468 507 470 b 467 480 478 480 476 480 b 436 468 452 480 446 477 b 514 322 491 425 514 382 b 292 133 514 211 423 133 b 208 142 266 133 234 136 b 193 144 202 143 196 144 b 172 122 181 144 172 134 b 253 87 172 99 187 92 z m 284 423 b 216 315 236 423 216 391 b 284 215 216 246 237 215 b 352 313 331 215 352 246 b 284 423 352 391 332 423 z m 332 -78 l 155 -58 b 122 -108 133 -72 122 -89 b 266 -166 122 -142 182 -166 b 411 -118 365 -166 411 -151 b 332 -78 411 -93 394 -85 z"},"h":{"ha":680,"x_min":22,"x_max":654,"o":"m 263 364 l 263 164 b 307 86 264 105 266 101 l 320 81 l 320 0 l 22 0 l 22 81 l 57 88 b 101 164 97 99 100 105 l 101 517 b 42 598 102 577 93 589 l 22 600 l 22 681 b 198 724 67 680 135 697 l 263 724 l 263 466 b 419 511 322 499 364 511 b 532 469 463 511 503 496 b 574 354 563 441 574 410 l 574 164 b 618 88 575 105 578 99 l 654 81 l 654 0 l 355 0 l 355 81 l 368 86 b 412 164 409 101 411 105 l 412 341 b 370 403 412 383 398 403 b 263 364 337 403 287 385 z"},"i":{"ha":360,"x_min":22,"x_max":335,"o":"m 260 502 l 260 164 b 304 88 261 105 264 99 l 335 81 l 335 0 l 22 0 l 22 81 l 54 88 b 98 164 94 99 97 105 l 98 308 b 43 390 99 367 88 384 l 22 392 l 22 473 l 198 502 l 260 502 z m 173 730 b 268 635 227 730 268 689 b 169 536 268 581 223 536 b 74 632 116 536 74 579 b 173 730 74 685 119 730 z"},"j":{"ha":340,"x_min":-94,"x_max":278,"o":"m 275 502 l 275 -13 b 247 -137 275 -76 268 -106 b 42 -226 209 -194 136 -226 b -94 -142 -43 -226 -94 -194 b -21 -76 -94 -104 -63 -76 b 48 -115 6 -76 17 -82 b 76 -129 57 -125 66 -129 b 113 -61 102 -129 113 -109 l 113 308 b 58 390 114 367 103 384 l 40 392 l 40 473 l 213 502 l 275 502 z m 186 731 b 278 635 238 731 278 689 b 182 536 278 581 234 536 b 90 633 131 536 90 579 b 186 731 90 686 134 731 z"},"k":{"ha":660,"x_min":22,"x_max":643,"o":"m 257 304 l 322 374 b 342 403 342 395 342 396 b 305 421 342 416 336 418 l 305 502 l 594 502 l 594 421 l 580 420 b 498 387 543 415 528 409 l 410 322 l 546 132 b 625 83 565 104 592 87 l 643 81 l 643 0 l 338 0 l 338 81 l 349 83 b 371 100 363 85 371 92 b 361 124 371 105 368 112 l 294 228 l 257 195 l 257 164 b 303 84 255 117 269 93 l 317 81 l 317 0 l 22 0 l 22 81 l 51 88 b 95 164 91 98 94 105 l 95 517 b 36 598 96 578 87 589 l 22 600 l 22 681 b 192 724 66 681 138 700 l 257 724 l 257 304 z"},"l":{"ha":340,"x_min":9,"x_max":322,"o":"m 247 724 l 247 164 b 291 88 248 105 251 99 l 322 81 l 322 0 l 9 0 l 9 81 l 41 88 b 85 164 81 99 84 105 l 85 517 b 26 598 86 578 77 589 l 9 600 l 9 681 b 181 724 76 687 119 697 l 247 724 z"},"m":{"ha":1000,"x_min":22,"x_max":980,"o":"m 261 368 l 261 164 b 305 86 261 108 268 95 l 323 81 l 323 0 l 22 0 l 22 81 l 55 88 b 99 164 95 99 98 105 l 99 308 b 44 390 100 367 89 384 l 22 392 l 22 473 l 182 502 l 244 502 l 244 465 b 420 511 294 495 354 511 b 557 459 475 511 520 494 b 742 511 614 493 677 511 b 873 459 800 511 842 494 b 903 358 896 432 903 408 l 903 164 b 947 88 904 105 907 99 l 980 81 l 980 0 l 679 0 l 679 81 l 697 86 b 741 164 734 95 741 108 l 741 346 b 686 403 741 381 720 403 b 582 368 659 403 614 388 l 582 164 b 626 86 582 108 589 95 l 644 81 l 644 0 l 358 0 l 358 81 l 376 86 b 420 164 413 95 420 108 l 420 350 b 376 409 420 391 407 409 b 261 368 344 409 299 393 z"},"n":{"ha":680,"x_min":22,"x_max":652,"o":"m 240 502 l 240 459 b 422 511 306 496 359 511 b 541 464 476 511 511 497 b 578 352 569 434 578 406 l 578 164 b 622 88 579 105 582 99 l 652 81 l 652 0 l 354 0 l 354 81 l 372 86 b 416 164 409 95 416 108 l 416 339 b 371 403 416 381 401 403 b 257 359 341 403 298 387 l 257 164 b 301 86 257 108 264 95 l 319 81 l 319 0 l 22 0 l 22 81 l 51 88 b 95 164 91 98 94 105 l 95 308 b 40 390 96 367 85 384 l 22 392 l 22 473 l 178 502 l 240 502 z"},"o":{"ha":620,"x_min":31,"x_max":585,"o":"m 303 511 b 585 248 475 511 585 409 b 308 -9 585 92 476 -9 b 31 258 138 -9 31 94 b 303 511 31 409 141 511 z m 309 409 b 213 246 245 409 213 354 b 309 88 213 141 245 88 b 403 244 371 88 403 142 b 309 409 403 355 372 409 z"},"p":{"ha":640,"x_min":22,"x_max":611,"o":"m 240 502 l 240 473 b 374 511 304 503 330 511 b 611 259 508 511 611 401 b 377 -9 611 104 512 -9 b 257 19 337 -9 323 -6 l 257 -49 b 301 -125 258 -108 261 -115 l 330 -132 l 330 -213 l 22 -213 l 22 -132 l 51 -125 b 95 -49 91 -115 94 -108 l 95 308 b 40 390 96 367 85 384 l 22 392 l 22 473 l 178 502 l 240 502 z m 257 373 l 257 124 b 334 93 277 105 308 93 b 441 262 402 93 441 155 b 344 414 441 356 404 414 b 257 373 313 414 279 398 z"},"q":{"ha":620,"x_min":31,"x_max":633,"o":"m 419 468 l 438 502 l 553 502 l 553 -49 b 597 -125 553 -106 560 -118 l 633 -132 l 633 -213 l 311 -213 l 311 -132 l 347 -125 b 391 -49 385 -116 391 -107 l 391 24 b 273 -9 368 3 323 -9 b 31 251 132 -9 31 99 b 272 511 31 405 129 511 b 419 468 326 511 375 497 z m 391 117 l 391 377 b 308 409 365 399 338 409 b 201 246 238 409 201 353 b 221 140 201 204 208 170 b 303 88 238 104 263 88 b 391 117 328 88 363 99 z"},"r":{"ha":460,"x_min":22,"x_max":462,"o":"m 240 502 l 240 453 b 372 511 306 500 330 511 b 462 419 423 511 462 472 b 383 343 462 375 429 343 b 332 359 363 343 351 347 b 297 374 309 374 309 374 b 257 358 281 374 271 370 l 257 164 b 301 88 258 105 261 98 l 330 81 l 330 0 l 22 0 l 22 81 l 51 88 b 95 164 91 98 94 105 l 95 308 b 40 390 96 367 85 384 l 22 392 l 22 473 l 178 502 l 240 502 z"},"s":{"ha":520,"x_min":22,"x_max":492,"o":"m 437 502 l 456 354 l 374 342 b 244 419 336 395 295 419 b 175 380 204 419 175 402 b 253 335 175 358 197 345 l 328 321 b 451 271 403 307 424 298 b 492 171 478 246 492 210 b 271 -9 492 70 396 -9 b 140 21 223 -9 192 -2 l 128 -4 l 62 -4 l 22 165 l 99 181 b 144 133 123 153 132 143 b 255 93 172 108 215 93 b 342 135 304 93 342 112 b 254 181 342 159 316 172 l 190 189 b 30 336 86 203 30 255 b 233 511 30 438 115 511 b 362 478 280 511 308 504 l 374 502 l 437 502 z"},"t":{"ha":460,"x_min":22,"x_max":445,"o":"m 397 417 l 260 417 l 260 175 b 296 107 260 123 269 107 b 385 162 322 107 340 119 l 445 91 b 234 -9 387 21 324 -9 b 114 50 175 -9 136 10 b 98 159 102 74 98 98 l 98 412 l 22 412 l 22 491 b 166 661 109 503 156 558 l 260 661 l 260 502 l 397 502 l 397 417 z"},"u":{"ha":660,"x_min":22,"x_max":653,"o":"m 578 502 l 578 164 b 622 88 579 105 582 99 l 653 81 l 653 0 l 433 0 l 433 39 b 258 -13 365 -1 324 -13 b 141 24 209 -13 170 -1 b 95 169 106 55 95 89 l 95 308 b 40 390 96 367 85 384 l 22 392 l 22 473 l 195 502 l 257 502 l 257 172 b 307 100 257 114 267 100 b 416 138 339 100 369 110 l 416 308 b 361 390 417 367 406 384 l 343 392 l 343 473 l 516 502 l 578 502 z"},"v":{"ha":600,"x_min":-6,"x_max":593,"o":"m 593 502 l 593 421 b 480 304 523 388 518 383 l 337 0 l 236 0 l 81 333 b -6 421 48 404 47 405 l -6 502 l 298 502 l 298 421 b 241 387 259 417 241 407 b 252 354 241 384 245 373 l 317 187 l 378 347 b 390 388 389 378 390 381 b 337 421 390 403 375 412 l 337 502 l 593 502 z"},"w":{"ha":800,"x_min":-6,"x_max":810,"o":"m 557 189 l 623 364 b 626 380 625 370 626 376 b 583 418 626 398 612 410 l 571 421 l 571 502 l 810 502 l 810 421 l 799 419 b 723 338 763 413 741 391 l 593 0 l 472 0 l 398 215 l 323 0 l 207 0 l 72 333 b 5 417 52 390 44 401 l -6 421 l -6 502 l 263 502 l 263 421 l 250 419 b 209 382 225 414 209 400 b 213 364 209 377 211 370 l 286 177 l 343 358 l 339 369 b 297 418 324 408 323 409 l 286 421 l 286 502 l 548 502 l 548 421 l 533 419 b 493 385 505 414 493 404 b 497 364 493 378 494 373 l 557 189 z"},"x":{"ha":600,"x_min":8,"x_max":591,"o":"m 584 502 l 584 421 b 429 328 524 408 505 397 l 369 275 l 462 155 b 591 81 499 108 521 96 l 591 0 l 281 0 l 281 81 b 321 101 311 87 321 92 b 306 131 321 107 316 118 l 266 185 l 218 131 b 202 103 205 116 202 111 b 253 81 202 91 219 84 l 253 0 l 8 0 l 8 81 b 64 106 36 89 45 93 b 137 182 70 111 95 137 l 209 260 l 147 344 b 29 421 110 400 91 413 l 29 502 l 317 502 l 317 421 b 277 402 291 419 277 413 b 287 383 277 397 280 392 l 319 341 l 362 382 b 377 407 373 392 377 399 b 344 421 377 415 368 419 l 344 502 l 584 502 z"},"y":{"ha":620,"x_min":6,"x_max":613,"o":"m 329 187 l 400 373 b 404 392 403 379 404 386 b 358 420 404 412 393 418 l 346 420 l 346 502 l 613 502 l 613 421 l 601 418 b 501 325 549 405 532 389 l 329 -47 b 270 -152 298 -114 291 -126 b 124 -221 235 -195 180 -221 b 17 -133 61 -221 17 -185 b 96 -51 17 -86 51 -51 b 162 -80 121 -51 139 -59 b 176 -88 167 -85 172 -88 b 244 5 188 -88 223 -41 l 93 346 b 22 418 69 402 60 411 l 6 420 l 6 502 l 317 502 l 317 420 l 306 420 b 251 396 263 419 251 413 b 255 375 251 390 253 382 l 329 187 z"},"z":{"ha":560,"x_min":22,"x_max":547,"o":"m 547 186 l 484 0 l 47 0 l 22 81 l 309 410 b 279 411 294 411 286 411 b 163 368 234 411 190 395 b 120 309 150 355 140 342 l 40 337 l 100 502 l 496 502 l 528 428 l 241 95 b 271 93 255 93 261 93 b 470 213 368 93 423 126 l 547 186 z"},"&":{"ha":800,"x_min":21,"x_max":772,"o":"m 772 86 l 772 4 b 665 -3 735 -2 713 -3 b 479 56 575 -3 530 11 b 276 -13 422 11 352 -13 b 21 195 127 -13 21 73 b 90 352 21 252 48 313 b 170 398 112 372 133 384 b 113 528 132 436 113 480 b 313 694 113 626 195 694 b 494 549 419 694 494 634 b 392 398 494 492 457 437 b 518 246 442 348 497 282 b 550 361 542 301 550 330 b 495 404 550 387 538 397 l 495 482 l 758 482 l 758 404 b 647 319 680 397 658 381 b 577 162 630 254 603 193 b 725 84 615 107 658 84 b 772 86 738 84 750 84 z m 320 462 b 374 550 355 487 374 518 b 325 602 374 580 353 602 b 275 553 298 602 275 580 b 320 462 275 524 286 503 z m 415 124 l 404 136 b 363 193 399 142 384 163 b 237 331 322 249 274 302 b 195 219 209 307 195 270 b 306 89 195 139 238 89 b 415 124 343 89 376 100 z"},"-":{"ha":360,"x_min":20,"x_max":340,"o":"m 340 318 l 295 210 l 20 210 l 67 318 l 340 318 z"},"+":{"ha":600,"x_min":51,"x_max":555,"o":"m 555 294 l 361 294 l 361 108 l 245 108 l 245 294 l 51 294 l 51 411 l 245 411 l 245 597 l 361 597 l 361 411 l 555 411 l 555 294 z"},".":{"ha":340,"x_min":76,"x_max":258,"o":"m 168 167 b 258 78 218 167 258 127 b 167 -13 258 28 217 -13 b 76 79 116 -13 76 28 b 168 167 76 127 117 167 z"},",":{"ha":340,"x_min":78,"x_max":257,"o":"m 144 -120 l 96 -69 b 150 -3 124 -44 138 -26 b 78 78 102 7 78 34 b 165 167 78 129 116 167 b 257 61 220 167 257 124 b 144 -120 257 -6 222 -62 z"},"!":{"ha":360,"x_min":82,"x_max":282,"o":"m 182 172 b 274 80 233 172 274 131 b 181 -13 274 29 232 -13 b 89 82 130 -13 89 29 b 182 172 89 131 131 172 z m 223 216 l 141 216 b 106 445 132 309 123 369 b 82 594 86 535 82 561 b 183 694 82 650 126 694 b 282 584 243 694 282 651 b 258 451 282 555 278 534 b 223 216 236 354 230 312 z"},"?":{"ha":660,"x_min":61,"x_max":608,"o":"m 392 217 l 292 217 b 290 249 290 229 290 234 b 377 405 290 323 303 347 b 426 502 411 432 426 462 b 318 607 426 566 384 607 b 216 554 264 607 216 582 b 224 528 216 547 216 547 b 231 492 228 520 231 502 b 148 416 231 448 196 416 b 61 508 94 416 61 451 b 333 694 61 614 178 694 b 608 505 506 694 608 623 b 474 321 608 422 563 359 b 392 225 404 290 392 277 l 392 217 z m 346 172 b 439 80 398 172 439 131 b 346 -13 439 29 397 -13 b 254 82 295 -13 254 29 b 346 172 254 131 296 172 z"},"'":{"ha":240,"x_min":42,"x_max":178,"o":"m 86 383 l 46 596 b 42 625 42 614 42 617 b 110 694 42 664 71 694 b 178 624 149 694 178 664 b 174 596 178 617 178 614 l 134 383 l 86 383 z"},"\\"":{"ha":420,"x_min":11,"x_max":369,"o":"m 55 383 l 15 596 b 11 625 11 614 11 617 b 79 694 11 664 40 694 b 147 624 118 694 147 664 b 143 596 147 617 147 614 l 103 383 l 55 383 z m 277 383 l 237 596 b 233 625 233 614 233 617 b 301 694 233 664 262 694 b 369 624 340 694 369 664 b 365 596 369 616 369 616 l 325 383 l 277 383 z"}," ":{"ha":340,"x_min":0,"x_max":0,"o":""}}`),V3="Signet Bookman",G3=724,H3=-276,W3=-95,X3=60,q3={yMin:-306,xMin:-194,yMax:1093,xMax:1346},Y3=1e3,$3={familyName:"Signet Bookman"},Z3={glyphs:k3,familyName:V3,ascender:G3,descender:H3,underlinePosition:W3,underlineThickness:X3,boundingBox:q3,resolution:Y3,original_font_information:$3},j3=JSON.parse(`{"0":{"ha":556,"x_min":29,"x_max":517,"o":"m 273 724 b 467 619 356 724 425 687 b 517 346 501 564 517 476 b 457 67 517 213 497 122 b 273 -23 413 8 350 -23 b 79 82 190 -23 121 14 b 29 350 45 136 29 224 b 89 633 29 488 48 578 b 273 724 132 692 197 724 z m 273 611 b 187 544 233 611 202 587 b 169 351 176 515 169 435 b 191 152 169 256 177 182 b 273 97 208 116 236 97 b 359 162 313 97 343 120 b 377 349 370 191 377 269 b 355 554 377 447 369 524 b 273 611 338 591 309 611 z"},"1":{"ha":556,"x_min":68,"x_max":378,"o":"m 238 489 l 68 489 l 68 582 b 285 709 190 582 263 625 l 378 709 l 378 0 l 238 0 l 238 489 z"},"2":{"ha":556,"x_min":30,"x_max":515,"o":"m 512 125 l 512 0 l 30 0 b 193 276 36 132 73 194 b 375 496 351 388 375 417 b 275 610 375 567 337 610 b 174 485 211 610 174 564 l 174 462 l 39 462 l 39 487 b 272 724 39 637 125 724 b 515 499 420 724 515 636 b 356 259 515 402 479 349 b 211 125 252 184 230 163 l 512 125 z"},"3":{"ha":556,"x_min":29,"x_max":516,"o":"m 217 317 l 217 411 l 229 411 b 353 518 312 411 353 446 b 265 611 353 577 321 611 b 179 561 224 611 192 592 b 168 486 172 543 169 524 l 38 486 b 55 602 38 545 42 568 b 268 724 86 679 165 724 b 493 531 405 724 493 649 b 400 380 493 466 465 421 b 516 204 480 341 516 287 b 268 -23 516 66 419 -23 b 29 208 122 -23 30 66 l 165 208 b 271 97 169 135 205 97 b 376 204 332 97 376 141 b 299 310 376 256 346 297 b 217 317 274 317 271 317 z"},"4":{"ha":556,"x_min":24,"x_max":522,"o":"m 522 273 l 522 157 l 448 157 l 448 0 l 308 0 l 308 157 l 24 157 l 24 275 l 283 709 l 448 709 l 448 273 l 522 273 z m 308 273 l 308 576 l 123 273 l 308 273 z"},"5":{"ha":556,"x_min":27,"x_max":517,"o":"m 489 709 l 489 584 l 196 584 l 173 436 b 296 479 214 467 249 479 b 517 234 427 479 517 380 b 261 -23 517 81 413 -23 b 27 185 123 -23 29 61 l 165 185 b 263 97 168 128 202 97 b 377 231 334 97 377 148 b 263 368 377 317 334 368 b 173 314 220 368 188 349 l 47 314 l 110 709 l 489 709 z"},"6":{"ha":556,"x_min":32,"x_max":519,"o":"m 507 548 l 377 548 b 290 611 359 593 335 611 b 188 533 241 611 207 585 b 173 419 178 506 175 485 l 172 404 b 313 467 216 450 255 467 b 519 237 435 467 519 373 b 282 -23 519 82 423 -23 b 83 82 198 -23 124 16 b 32 337 47 139 32 215 b 91 614 32 466 49 545 b 294 724 134 685 206 724 b 473 643 371 724 436 694 b 507 548 491 617 500 594 z m 278 356 b 170 225 214 356 170 302 b 278 97 170 149 214 97 b 386 227 340 97 386 152 b 278 356 386 306 344 356 z"},"7":{"ha":556,"x_min":29,"x_max":528,"o":"m 528 709 l 528 599 b 274 0 360 396 287 224 l 133 0 b 226 347 152 151 177 244 b 382 584 254 409 339 538 l 29 584 l 29 709 l 528 709 z"},"8":{"ha":556,"x_min":22,"x_max":525,"o":"m 409 386 b 525 204 491 341 525 288 b 274 -23 525 70 422 -23 b 22 204 125 -23 22 70 b 138 386 22 288 56 341 b 46 531 74 420 46 463 b 274 724 46 643 142 724 b 501 532 405 724 501 643 b 455 416 501 486 484 443 b 409 386 444 406 433 399 z m 275 611 b 169 519 212 611 169 573 b 275 425 169 463 212 425 b 380 518 336 425 380 464 b 275 611 380 573 337 611 z m 273 330 b 162 212 205 330 162 284 b 273 97 162 142 205 97 b 385 210 341 97 385 142 b 273 330 385 284 342 330 z"},"9":{"ha":556,"x_min":28,"x_max":516,"o":"m 38 165 l 173 165 b 259 96 176 123 209 96 b 376 298 338 96 376 161 b 332 254 353 272 345 263 b 240 228 310 238 276 228 b 28 474 114 228 28 328 b 267 724 28 622 125 724 b 467 608 352 724 422 684 b 516 370 500 554 516 474 b 457 86 516 256 494 149 b 255 -24 415 14 346 -24 b 38 165 133 -24 41 56 z m 263 610 b 161 476 200 610 161 558 b 265 344 161 394 201 344 b 373 474 330 344 373 396 b 263 610 373 558 331 610 z"},"A":{"ha":722,"x_min":26,"x_max":703,"o":"m 501 147 l 228 147 l 179 0 l 26 0 l 285 729 l 451 729 l 703 0 l 549 0 l 501 147 z m 460 272 l 365 557 l 270 272 l 460 272 z"},"B":{"ha":722,"x_min":82,"x_max":666,"o":"m 82 0 l 82 729 l 407 729 b 579 676 485 729 536 713 b 645 537 620 640 645 588 b 545 387 645 475 617 433 b 666 210 628 339 666 282 b 594 53 666 151 638 90 b 410 0 550 16 494 0 l 82 0 z m 232 604 l 232 439 l 395 439 b 501 522 465 439 501 467 b 395 604 501 576 465 604 l 232 604 z m 232 314 l 232 125 l 411 125 b 522 219 484 125 522 157 b 411 314 522 282 484 314 l 232 314 z"},"C":{"ha":722,"x_min":44,"x_max":685,"o":"m 682 482 l 539 482 b 383 613 519 571 470 613 b 194 356 265 613 194 517 b 378 103 194 197 262 103 b 539 249 471 103 529 156 l 685 249 b 374 -23 676 82 556 -23 b 44 358 171 -23 44 123 b 378 741 44 594 172 741 b 633 626 487 741 577 700 b 682 482 664 585 677 545 z"},"D":{"ha":722,"x_min":77,"x_max":681,"o":"m 77 0 l 77 729 l 362 729 b 593 645 474 729 543 704 b 681 365 650 576 681 478 b 593 85 681 251 650 153 b 362 0 543 26 473 0 l 77 0 z m 227 125 l 362 125 b 531 364 475 125 531 204 b 362 604 531 525 475 604 l 227 604 l 227 125 z"},"E":{"ha":667,"x_min":79,"x_max":624,"o":"m 229 314 l 229 125 l 624 125 l 624 0 l 79 0 l 79 729 l 606 729 l 606 604 l 229 604 l 229 439 l 578 439 l 578 314 l 229 314 z"},"F":{"ha":611,"x_min":74,"x_max":586,"o":"m 224 314 l 224 0 l 74 0 l 74 729 l 586 729 l 586 604 l 224 604 l 224 439 l 543 439 l 543 314 l 224 314 z"},"G":{"ha":778,"x_min":42,"x_max":711,"o":"m 711 392 l 711 -2 l 621 -2 l 603 94 b 383 -23 547 12 481 -23 b 42 359 186 -23 42 138 b 395 741 42 586 185 741 b 711 496 571 741 693 647 l 570 496 b 525 569 557 534 546 551 b 396 613 492 598 448 613 b 192 361 268 613 192 518 b 400 105 192 211 278 105 b 549 175 457 105 513 131 b 585 267 571 201 581 226 l 419 267 l 419 392 l 711 392 z"},"H":{"ha":722,"x_min":68,"x_max":657,"o":"m 507 331 l 218 331 l 218 0 l 68 0 l 68 729 l 218 729 l 218 456 l 506 456 l 506 729 l 657 729 l 657 0 l 507 0 l 507 331 z"},"I":{"ha":278,"x_min":63,"x_max":213,"o":"m 213 729 l 213 0 l 63 0 l 63 729 l 213 729 z"},"J":{"ha":556,"x_min":24,"x_max":486,"o":"m 336 729 l 486 729 l 486 190 b 252 -23 486 54 401 -23 b 85 35 183 -23 127 -3 b 24 198 42 75 24 122 l 24 270 l 174 270 l 174 200 b 255 105 174 133 198 105 b 336 190 307 105 336 135 l 336 729 z"},"K":{"ha":722,"x_min":74,"x_max":717,"o":"m 224 244 l 224 0 l 74 0 l 74 729 l 224 729 l 224 409 l 509 729 l 686 729 l 395 415 l 717 0 l 538 0 l 299 322 l 224 244 z"},"L":{"ha":611,"x_min":80,"x_max":579,"o":"m 230 729 l 230 125 l 579 125 l 579 0 l 80 0 l 80 729 l 230 729 z"},"M":{"ha":833,"x_min":66,"x_max":776,"o":"m 216 568 l 216 0 l 66 0 l 66 729 l 290 729 l 422 149 l 550 729 l 776 729 l 776 0 l 626 0 l 626 568 l 497 0 l 347 0 l 216 568 z"},"N":{"ha":722,"x_min":68,"x_max":661,"o":"m 511 0 l 218 504 l 218 0 l 68 0 l 68 729 l 222 729 l 511 233 l 511 729 l 661 729 l 661 0 l 511 0 z"},"O":{"ha":778,"x_min":40,"x_max":742,"o":"m 390 741 b 640 640 496 741 576 709 b 742 354 705 571 742 468 b 640 78 742 251 703 145 b 391 -23 577 10 495 -23 b 142 78 287 -23 205 10 b 40 359 77 147 40 250 b 142 640 40 468 77 570 b 390 741 204 707 288 741 z m 391 613 b 190 359 269 613 190 513 b 391 105 190 205 269 105 b 592 355 511 105 592 205 b 391 613 592 513 514 613 z"},"P":{"ha":667,"x_min":76,"x_max":633,"o":"m 226 260 l 226 0 l 76 0 l 76 729 l 398 729 b 633 503 550 729 633 649 b 413 260 633 355 547 260 l 226 260 z m 226 385 l 366 385 b 483 495 446 385 483 420 b 366 604 483 569 446 604 l 226 604 l 226 385 z"},"Q":{"ha":778,"x_min":43,"x_max":745,"o":"m 665 103 l 745 27 l 669 -54 l 583 27 b 394 -23 525 -8 470 -23 b 145 78 290 -23 208 10 b 43 359 81 147 43 250 b 145 640 43 468 80 571 b 394 741 208 708 290 741 b 643 640 498 741 580 708 b 745 361 707 571 745 468 b 665 103 745 263 714 163 z m 480 278 l 562 200 b 595 358 584 244 595 298 b 394 613 595 513 516 613 b 193 359 272 613 193 513 b 393 105 193 206 273 105 b 481 124 425 105 457 112 l 404 197 l 480 278 z"},"R":{"ha":722,"x_min":80,"x_max":677,"o":"m 230 289 l 230 0 l 80 0 l 80 729 l 471 729 b 612 679 533 729 579 713 b 667 532 647 643 667 590 b 544 352 667 443 626 384 b 645 87 637 312 641 302 b 677 27 645 55 654 40 l 677 0 l 516 0 b 494 125 498 35 494 56 b 495 173 494 136 494 154 l 495 203 b 402 289 495 263 467 289 l 230 289 z m 230 414 l 411 414 b 490 433 454 414 473 419 b 517 511 508 448 517 476 b 490 585 517 545 508 570 b 411 604 471 600 454 604 l 230 604 l 230 414 z"},"S":{"ha":667,"x_min":32,"x_max":633,"o":"m 607 507 l 467 507 b 314 621 462 581 409 621 b 188 531 236 621 188 586 b 326 436 188 478 219 457 l 440 414 b 633 213 575 388 633 328 b 334 -23 633 64 522 -23 b 32 218 148 -23 41 62 l 178 218 b 342 97 183 140 240 97 b 489 195 433 97 489 134 b 352 301 489 254 452 282 l 250 321 b 45 517 102 349 45 404 b 321 741 45 659 146 741 b 607 507 505 741 606 658 z"},"T":{"ha":611,"x_min":14,"x_max":598,"o":"m 385 604 l 385 0 l 235 0 l 235 604 l 14 604 l 14 729 l 598 729 l 598 604 l 385 604 z"},"U":{"ha":722,"x_min":76,"x_max":654,"o":"m 504 729 l 654 729 l 654 235 b 583 51 654 153 632 95 b 365 -23 530 3 453 -23 b 147 51 277 -23 200 3 b 76 235 98 95 76 153 l 76 729 l 226 729 l 226 235 b 365 105 226 147 271 105 b 504 235 459 105 504 147 l 504 729 z"},"V":{"ha":667,"x_min":24,"x_max":647,"o":"m 397 0 l 270 0 l 24 729 l 175 729 l 337 180 l 496 729 l 647 729 l 397 0 z"},"W":{"ha":944,"x_min":13,"x_max":932,"o":"m 730 0 l 595 0 l 473 569 l 354 0 l 219 0 l 13 729 l 172 729 l 285 183 l 398 729 l 546 729 l 664 182 l 773 729 l 932 729 l 730 0 z"},"X":{"ha":667,"x_min":22,"x_max":653,"o":"m 419 372 l 653 0 l 475 0 l 335 253 l 196 0 l 22 0 l 252 367 l 30 729 l 208 729 l 336 489 l 470 729 l 644 729 l 419 372 z"},"Y":{"ha":667,"x_min":27,"x_max":650,"o":"m 419 270 l 419 0 l 269 0 l 269 270 l 27 729 l 194 729 l 343 407 l 482 729 l 650 729 l 419 270 z"},"Z":{"ha":611,"x_min":30,"x_max":578,"o":"m 578 729 l 578 604 l 206 125 l 578 125 l 578 0 l 30 0 l 30 125 l 403 604 l 30 604 l 30 729 l 578 729 z"},"a":{"ha":556,"x_min":28,"x_max":524,"o":"m 524 17 l 524 0 l 372 0 b 356 54 359 16 356 26 b 192 -23 306 2 252 -23 b 28 139 93 -23 28 42 b 187 309 28 236 80 291 l 243 319 b 331 340 312 330 312 330 b 355 382 346 349 355 364 b 274 436 355 418 328 436 b 175 362 205 436 182 418 l 40 362 b 271 549 49 487 125 549 b 492 383 417 549 492 493 l 492 83 b 524 17 492 56 500 40 z m 355 217 l 355 255 b 296 238 339 247 333 245 l 248 229 b 168 155 190 217 168 197 b 244 90 168 115 197 90 b 355 217 315 90 355 136 z"},"b":{"ha":611,"x_min":59,"x_max":575,"o":"m 59 729 l 199 729 l 199 470 b 348 549 233 524 280 549 b 517 462 414 549 480 515 b 575 263 553 410 575 336 b 348 -23 575 100 477 -23 b 199 55 280 -23 233 2 l 199 0 l 59 0 l 59 729 z m 317 432 b 199 265 247 432 199 364 b 317 94 199 161 246 94 b 435 262 387 94 435 163 b 317 432 435 362 386 432 z"},"c":{"ha":556,"x_min":34,"x_max":522,"o":"m 522 338 l 388 338 b 288 436 372 409 345 436 b 201 390 248 436 217 420 b 174 259 184 358 174 311 b 287 90 174 153 216 90 b 388 187 343 90 371 117 l 522 187 b 287 -23 509 58 418 -23 b 34 259 127 -23 34 81 b 289 549 34 443 127 549 b 522 338 425 549 512 470 z"},"d":{"ha":611,"x_min":29,"x_max":545,"o":"m 405 0 l 405 55 b 256 -23 370 1 324 -23 b 87 63 190 -23 124 10 b 29 262 51 115 29 189 b 256 549 29 425 127 549 b 405 470 324 549 370 524 l 405 729 l 545 729 l 545 0 l 405 0 z m 287 432 b 169 262 217 432 169 363 b 287 94 169 163 217 94 b 405 260 357 94 405 162 b 287 432 405 364 358 432 z"},"e":{"ha":556,"x_min":22,"x_max":525,"o":"m 524 226 l 162 226 b 182 131 164 175 169 151 b 274 84 202 101 234 84 b 381 152 325 84 364 109 l 519 152 b 269 -23 488 45 390 -23 b 22 256 116 -23 22 83 b 272 549 22 437 117 549 b 504 392 381 549 468 490 b 525 250 517 354 525 304 b 524 226 525 243 525 238 z m 164 319 l 379 319 b 270 442 372 399 334 442 b 164 319 208 442 173 402 z"},"f":{"ha":333,"x_min":14,"x_max":313,"o":"m 313 529 l 313 436 l 230 436 l 230 0 l 90 0 l 90 436 l 14 436 l 14 529 l 90 529 l 90 594 b 228 729 90 685 135 729 b 308 726 249 729 278 728 l 308 621 b 268 624 294 623 281 624 b 230 582 242 624 230 610 l 230 529 l 313 529 z"},"g":{"ha":611,"x_min":41,"x_max":533,"o":"m 400 540 l 533 540 l 533 -18 b 283 -218 533 -143 439 -218 b 105 -166 207 -218 148 -201 b 52 -65 68 -136 53 -107 l 196 -65 b 288 -128 207 -106 238 -128 b 400 -18 354 -128 400 -83 l 400 55 b 258 -23 351 -4 316 -23 b 41 257 129 -23 41 91 b 123 486 41 352 69 430 b 261 549 160 525 213 549 b 400 457 318 549 361 520 l 400 540 z m 287 432 b 181 259 224 432 181 361 b 285 94 181 161 224 94 b 402 259 355 94 402 161 b 287 432 402 359 353 432 z"},"h":{"ha":611,"x_min":67,"x_max":541,"o":"m 67 729 l 207 729 l 207 462 b 365 549 246 522 296 549 b 486 508 410 549 455 534 b 541 362 523 477 541 429 l 541 0 l 401 0 l 401 330 b 385 397 401 364 398 379 b 315 430 369 419 346 430 b 207 324 252 430 207 386 l 207 0 l 67 0 l 67 729 z"},"i":{"ha":278,"x_min":67,"x_max":207,"o":"m 207 540 l 207 0 l 67 0 l 67 540 l 207 540 z m 207 729 l 207 604 l 67 604 l 67 729 l 207 729 z"},"j":{"ha":278,"x_min":4,"x_max":210,"o":"m 210 540 l 210 -94 b 87 -218 210 -182 174 -218 b 4 -213 65 -218 31 -216 l 4 -101 b 29 -105 13 -104 20 -105 b 70 -63 59 -105 70 -94 l 70 540 l 210 540 z m 210 729 l 210 604 l 70 604 l 70 729 l 210 729 z"},"k":{"ha":556,"x_min":59,"x_max":548,"o":"m 199 330 l 376 540 l 535 540 l 351 336 l 548 0 l 384 0 l 255 238 l 199 177 l 199 0 l 59 0 l 59 729 l 199 729 l 199 330 z"},"l":{"ha":278,"x_min":67,"x_max":207,"o":"m 207 729 l 207 0 l 67 0 l 67 729 l 207 729 z"},"m":{"ha":889,"x_min":60,"x_max":824,"o":"m 60 540 l 199 540 l 199 473 b 347 549 245 529 285 549 b 494 469 414 549 468 520 b 652 549 536 525 583 549 b 824 382 760 549 824 487 l 824 0 l 684 0 l 684 360 b 608 430 684 403 655 430 b 512 324 548 430 512 390 l 512 0 l 372 0 l 372 360 b 296 430 372 403 343 430 b 200 324 236 430 200 391 l 200 0 l 60 0 l 60 540 z"},"n":{"ha":611,"x_min":63,"x_max":546,"o":"m 63 540 l 203 540 l 203 462 b 365 549 243 523 292 549 b 546 362 481 549 546 482 l 546 0 l 406 0 l 406 333 b 316 430 406 397 376 430 b 203 324 247 430 203 388 l 203 0 l 63 0 l 63 540 z"},"o":{"ha":611,"x_min":35,"x_max":569,"o":"m 301 549 b 569 259 470 549 569 442 b 302 -23 569 85 467 -23 b 35 263 136 -23 35 85 b 301 549 35 440 136 549 z m 302 436 b 175 263 226 436 175 367 b 302 90 175 159 226 90 b 429 261 377 90 429 160 b 302 436 429 367 379 436 z"},"p":{"ha":611,"x_min":58,"x_max":574,"o":"m 198 540 l 198 460 b 348 549 232 520 280 549 b 516 464 413 549 480 515 b 574 262 552 414 574 338 b 348 -24 574 98 478 -24 b 198 64 280 -24 232 4 l 198 -218 l 58 -218 l 58 540 l 198 540 z m 316 432 b 198 262 245 432 198 364 b 316 93 198 161 245 93 b 434 260 386 93 434 161 b 316 432 434 364 387 432 z"},"q":{"ha":611,"x_min":28,"x_max":544,"o":"m 404 540 l 544 540 l 544 -218 l 404 -218 l 404 64 b 253 -24 371 5 321 -24 b 86 61 189 -24 122 10 b 28 262 50 110 28 186 b 254 549 28 427 124 549 b 404 460 321 549 371 519 l 404 540 z m 286 432 b 168 262 216 432 168 363 b 286 93 168 161 216 93 b 404 259 356 93 404 161 b 286 432 404 364 358 432 z"},"r":{"ha":389,"x_min":63,"x_max":370,"o":"m 63 540 l 203 540 l 203 434 b 353 549 234 507 289 549 b 370 548 359 549 362 549 l 370 406 b 326 410 351 409 341 410 b 203 287 244 410 203 369 l 203 0 l 63 0 l 63 540 z"},"s":{"ha":556,"x_min":29,"x_max":520,"o":"m 505 366 l 370 366 b 269 439 369 415 336 439 b 188 389 220 439 188 419 b 237 347 188 367 198 359 l 414 296 b 520 160 485 275 520 230 b 456 25 520 107 496 57 b 284 -23 416 -7 359 -23 b 29 157 120 -23 33 38 l 166 157 b 193 106 172 128 178 117 b 276 87 211 93 239 87 b 380 140 341 87 380 107 b 333 184 380 162 368 173 l 166 236 b 78 281 114 253 97 262 b 48 369 59 302 48 333 b 270 549 48 480 133 549 b 505 366 415 549 503 480 z"},"t":{"ha":333,"x_min":14,"x_max":301,"o":"m 301 529 l 301 436 l 223 436 l 223 142 b 269 83 223 94 232 83 b 301 86 280 83 287 84 l 301 -12 b 220 -23 275 -20 252 -23 b 83 104 128 -23 83 19 l 83 436 l 14 436 l 14 529 l 83 529 l 83 674 l 223 674 l 223 529 l 301 529 z"},"u":{"ha":611,"x_min":58,"x_max":541,"o":"m 541 0 l 401 0 l 401 64 b 239 -23 361 3 312 -23 b 58 164 123 -23 58 44 l 58 540 l 198 540 l 198 193 b 288 96 198 128 228 96 b 401 202 357 96 401 138 l 401 540 l 541 540 l 541 0 z"},"v":{"ha":556,"x_min":14,"x_max":536,"o":"m 350 0 l 203 0 l 14 540 l 162 540 l 279 145 l 388 540 l 536 540 l 350 0 z"},"w":{"ha":778,"x_min":5,"x_max":766,"o":"m 613 0 l 468 0 l 387 381 l 301 0 l 157 0 l 5 540 l 150 540 l 236 162 l 318 540 l 458 540 l 539 162 l 621 540 l 766 540 l 613 0 z"},"x":{"ha":556,"x_min":16,"x_max":535,"o":"m 355 272 l 535 0 l 367 0 l 276 168 l 184 0 l 16 0 l 196 272 l 20 540 l 188 540 l 276 377 l 363 540 l 531 540 l 355 272 z"},"y":{"ha":556,"x_min":9,"x_max":538,"o":"m 394 540 l 538 540 l 316 -99 b 237 -202 293 -164 276 -186 b 136 -219 212 -212 172 -219 b 86 -215 119 -219 107 -218 l 86 -110 b 123 -116 103 -114 112 -116 b 210 -22 175 -116 210 -78 l 9 540 l 163 540 l 282 147 l 394 540 z"},"z":{"ha":500,"x_min":21,"x_max":468,"o":"m 459 540 l 459 427 l 194 113 l 468 113 l 468 0 l 21 0 l 21 113 l 288 427 l 39 427 l 39 540 l 459 540 z"},"&":{"ha":722,"x_min":55,"x_max":694,"o":"m 526 373 l 639 373 l 639 362 l 639 357 b 571 154 637 281 611 200 l 694 0 l 533 0 l 487 56 b 292 -23 405 -5 361 -23 b 55 193 150 -23 55 63 b 212 401 55 287 95 340 b 200 416 206 409 202 414 b 172 450 190 428 181 439 b 130 556 144 483 130 519 b 319 723 130 651 212 723 b 497 569 426 723 497 661 b 380 392 497 495 469 453 l 496 248 b 526 363 518 290 526 319 l 526 373 z m 278 319 l 231 290 b 188 210 204 272 188 243 b 294 93 188 150 240 93 b 414 148 325 93 367 112 l 278 319 z m 317 470 b 377 556 358 493 377 520 b 320 614 377 593 356 614 b 262 566 285 614 262 595 b 317 470 262 541 267 532 z"},"-":{"ha":333,"x_min":26,"x_max":298,"o":"m 298 342 l 298 207 l 26 207 l 26 342 l 298 342 z"},"+":{"ha":584,"x_min":50,"x_max":533,"o":"m 533 291 l 533 172 l 351 172 l 351 -10 l 232 -10 l 232 172 l 50 172 l 50 291 l 232 291 l 232 473 l 351 473 l 351 291 l 533 291 z"},".":{"ha":278,"x_min":64,"x_max":214,"o":"m 214 146 l 214 0 l 64 0 l 64 146 l 214 146 z"},",":{"ha":278,"x_min":64,"x_max":214,"o":"m 64 146 l 214 146 l 214 9 b 64 -174 218 -101 171 -158 l 64 -118 b 150 0 124 -107 152 -68 l 64 0 l 64 146 z"},"!":{"ha":333,"x_min":112,"x_max":262,"o":"m 262 726 l 262 516 l 220 207 l 153 207 l 112 516 l 112 726 l 262 726 z m 262 146 l 262 0 l 112 0 l 112 146 l 262 146 z"},"?":{"ha":611,"x_min":64,"x_max":556,"o":"m 369 201 l 245 201 b 345 399 242 286 265 331 b 415 511 403 447 415 466 b 311 626 415 577 370 626 b 200 481 242 626 200 571 l 64 481 b 111 655 65 563 78 611 b 307 744 154 714 221 744 b 556 514 454 744 556 650 b 436 320 556 430 529 386 b 369 201 376 278 369 267 z m 385 146 l 385 0 l 235 0 l 235 146 l 385 146 z"},"'":{"ha":238,"x_min":50,"x_max":188,"o":"m 188 729 l 188 599 l 146 470 l 90 470 l 50 599 l 50 729 l 188 729 z"},"\\"":{"ha":474,"x_min":50,"x_max":424,"o":"m 188 729 l 188 599 l 146 470 l 90 470 l 50 599 l 50 729 l 188 729 z m 424 729 l 424 599 l 382 470 l 326 470 l 286 599 l 286 729 l 424 729 z"}," ":{"ha":278,"x_min":0,"x_max":0,"o":""}}`),K3="Modern Sans",J3=729,Q3=-271,eg=-121,tg=69,ng={yMin:-307,xMin:-188,yMax:1070,xMax:1069},ig=1e3,sg={familyName:"Modern Sans"},rg={glyphs:j3,familyName:K3,ascender:J3,descender:Q3,underlinePosition:eg,underlineThickness:tg,boundingBox:ng,resolution:ig,original_font_information:sg},go=new E3,Eh={serif:go.parse(z3),bookman:go.parse(Z3),sans:go.parse(rg)},ag=[{id:"serif",name:"Classic Serif",description:"Timeless Palatino-style jewelry serif."},{id:"bookman",name:"Signet Bookman",description:"Bold vintage serif with thick, sand-cast-friendly strokes."},{id:"sans",name:"Modern Sans",description:"Clean contemporary geometric block lettering."}],og=/^[A-Za-z0-9&+\-.,!'"? ]$/;function Au(i="serif"){return Eh[i]||Eh.serif}function Bi(i,e="bookman",t=3){var o;const n=Au(e),s=((o=n==null?void 0:n.data)==null?void 0:o.glyphs)||{},r=String(i??"");let a="";for(const c of r)if(og.test(c)&&!(c!==" "&&!Object.prototype.hasOwnProperty.call(s,c))&&(a+=c,a.length>=t))break;return a}function Cu({text:i="A",fontId:e="serif",targetHeightMm:t=24,maxWidthMm:n=null,thicknessMm:s=3.2,bevelMm:r=.35,draftDeg:a=4,curveSegments:o=10}){const c=Bi(i,e,4).trim();if(!c)return null;const h=Au(e),f=new R3(c,{font:h,size:100,depth:10,curveSegments:o,bevelEnabled:!1});f.computeBoundingBox();const u=f.boundingBox,l=Math.max(.001,u.max.x-u.min.x),d=Math.max(.001,u.max.y-u.min.y);f.dispose();let m=t/d;n&&l*m>n&&(m=n/l);const x=100*m,g=Math.min(r,s*.42),p=Math.tan(Math.max(1,a)*Math.PI/180)*(s*.55),M=Math.min(g*.85+p*.35,x*.045,.55),S=Math.max(.25,s-g),b=h.generateShapes(c,x);if(!b||b.length===0)return null;const T=new Ea(b,{depth:S,curveSegments:o,bevelEnabled:g>.05&&M>.02,bevelThickness:g,bevelSize:M,bevelOffset:-M,bevelSegments:3}),y=T.getAttribute("position");for(let U=0;U<y.count;U++)y.getZ(U)<0&&y.setZ(U,0);y.needsUpdate=!0,T.computeBoundingBox();const C=T.boundingBox,v=.5*(C.min.x+C.max.x),E=.5*(C.min.y+C.max.y);return T.translate(-v,-E,-C.min.z),T.computeBoundingBox(),T.computeBoundingSphere(),T.computeVertexNormals(),T}function lg(i){const e=i.getAttribute("position"),t=i.getIndex(),n=Math.floor(t?t.count/3:e.count/3),s=new L,r=new L,a=new L,o=new L,c=new L,h=new L;let f=0,u=0,l=0;for(let d=0;d<n;d++){const m=t?t.getX(d*3):d*3,x=t?t.getX(d*3+1):d*3+1,g=t?t.getX(d*3+2):d*3+2;s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),o.subVectors(r,s),c.subVectors(a,s),h.crossVectors(o,c);const p=Math.abs(.5*h.z);if(p<1e-6)continue;const M=(s.x+r.x+a.x)/3,S=(s.y+r.y+a.y)/3;f+=p,u+=M*p,l+=S*p}if(f<1e-5){i.computeBoundingBox();const d=i.boundingBox;return{x:.5*(d.min.x+d.max.x),y:.5*(d.min.y+d.max.y)}}return{x:u/f,y:l/f}}function Xt(i,e,t){return Math.max(e,Math.min(t,i))}function yr(i=0){return 1/(1-Xt((Number(i)||0)/100,0,.25))}function cn(i){if(!i)return 0;const e=i.getAttribute("position");if(!e)return 0;const t=i.getIndex(),n=Math.floor(t?t.count/3:e.count/3);let s=0;const r=new L,a=new L,o=new L,c=new L;for(let h=0;h<n;h++){const f=t?t.getX(h*3):h*3,u=t?t.getX(h*3+1):h*3+1,l=t?t.getX(h*3+2):h*3+2;r.fromBufferAttribute(e,f),a.fromBufferAttribute(e,u),o.fromBufferAttribute(e,l),c.crossVectors(a,o),s+=r.dot(c)}return Math.abs(s/6)/1e3}function sn(i,e,t){const n=Xt((t-i)/(e-i),0,1);return n*n*(3-2*n)}function xo(i,e,t){if(t<=1e-6)return Math.min(i,e);const n=Xt(.5+.5*(e-i)/t,0,1);return e*(1-n)+i*n-t*n*(1-n)}function cg({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:s,comfortFitMm:r=.35,draftAngleDeg:a,halfOnly:o,profileSamples:c}){const h=n/2,f=Math.max(0,(t-.55)*.45),u=Math.tan(a*Math.PI/180),l=Math.min(h*u,f),d=Xt(s,.05,Math.min(h*.48,t*.48)),m=Xt(r,0,Math.min(t*.42,1.15));function x(M){const S=Xt(Math.abs(M),0,1),b=S*h,T=S*l,y=.05*sn(.86,1,S),C=m*Math.pow(S,1.9);let v=e+C+y+T*.48,E=e+t-T;if(i==="comfort"){const U=Math.sqrt(Math.max(0,1-S*S*.94)),R=e+t*.38,B=t*.62;E=R+B*U-T*.45}else if(i==="halfround"){const U=Math.sqrt(Math.max(0,1-S*S*.96));E=e+t*.26+t*.74*U-T*.35}else if(i==="tapered"){const U=Math.sqrt(Math.max(0,1-S*S*.88));E=e+t*.44+t*.56*U-T*.4}else if(i==="beveled"){const U=1-Xt(Math.max(d*1.8,t*.42)/h,.12,.45),R=Math.min(t*.36,(1-U)*h*.9);if(S>U){const B=(S-U)/Math.max(1e-5,1-U);E=e+t-R*B-T*.7}else E=e+t-T*.7}else if(i==="knife"){const R=(Math.sqrt(S*S+.015)-Math.sqrt(.015))/(Math.sqrt(1.015)-Math.sqrt(.015)),B=t*.34,k=t*.66;E=e+B+k*(1-R)-T*.25}else if(i==="cathedral"){const U=Math.sqrt(Math.max(0,1-S*S*.92)),R=1-Math.pow(S,1.45),B=.55*U+.45*R;E=e+t*.32+t*.68*B-T*.35}else{const U=Xt(d/h,.02,.42),R=sn(1-U,1,S),B=d*.65*(1-Math.sqrt(Math.max(0,1-R*R)));E=e+t-B-T}if(E<v+.35){const U=.5*(v+E);v=U-.175,E=U+.175}return{rIn:v,rOut:E,zAbs:b}}const g=[],p=Math.max(8,Math.floor(c/2));if(o){for(let y=0;y<=p;y++){const C=y/p,{rOut:v,zAbs:E}=x(C);g.push([v,E])}const M=x(1),S=4;for(let y=1;y<S;y++){const C=y/S,v=M.rOut*(1-C)+M.rIn*C,E=Math.sin(C*Math.PI)*Math.min(d*.35,.25);g.push([v,h+E])}for(let y=p;y>=0;y--){const C=y/p,{rIn:v,zAbs:E}=x(C);g.push([v,E])}const b=x(0),T=3;for(let y=1;y<T;y++){const C=y/T,v=b.rIn*(1-C)+b.rOut*C;g.push([v,0])}}else{for(let b=-p;b<=p;b++){const T=b/p,{rOut:y,zAbs:C}=x(T);g.push([y,Math.sign(T)*C])}const M=x(1),S=4;for(let b=1;b<S;b++){const T=b/S,y=M.rOut*(1-T)+M.rIn*T,C=Math.sin(T*Math.PI)*Math.min(d*.35,.25);g.push([y,h+C])}for(let b=p;b>=-p;b--){const T=b/p,{rIn:y,zAbs:C}=x(T);g.push([y,Math.sign(T)*C])}for(let b=1;b<S;b++){const T=b/S,y=M.rIn*(1-T)+M.rOut*T,C=Math.sin(T*Math.PI)*Math.min(d*.35,.25);g.push([y,-(h+C)])}}return g}function hg(i,e,t,n){const s=Math.abs(e),r=Math.abs(t);if(i==="round"){const c=Math.max(1e-4,n*.94);return Math.hypot(s/c,r/c)}if(i==="cushion"){const c=Math.max(1e-4,n*.96),h=Math.max(1e-4,n*.94);return Math.pow(Math.pow(s/c,3.6)+Math.pow(r/h,3.6),1/3.6)}if(i==="square"){const c=Math.max(1e-4,n*.94),h=Math.max(1e-4,n*.94);return Math.pow(Math.pow(s/c,10)+Math.pow(r/h,10),.1)}if(i==="rectangle"){const c=Math.max(1e-4,n*1.28),h=Math.max(1e-4,n*.78);return Math.pow(Math.pow(s/c,10)+Math.pow(r/h,10),.1)}if(i==="octagon"){const c=Math.max(1e-4,n*1.02),h=Math.max(1e-4,n*.95),f=s/c,u=r/h,l=(f+u)/Math.SQRT2,d=14;return Math.pow(Math.pow(f,d)+Math.pow(u,d)+Math.pow(l,d),1/d)}const a=Math.max(1e-4,n*1.15),o=Math.max(1e-4,n*.94);return Math.hypot(s/a,r/o)}function Zs(i,e,t=null){const{profile:n="comfort",innerDiameterMm:s=18.14,bandWidthMm:r=5,wallThicknessMm:a=2.2,edgeRoundingMm:o=.5,comfortFitMm:c=.35,bottomTaperPct:h=0,draftAngleDeg:f=2.5,signetFaceWidthMm:u=12,signetTopThicknessMm:l=4.2,signetShape:d="oval",radialSegments:m=128,profileSamples:x=24}=i,g=s/2,p=n==="signet",M=n==="cathedral",S=n==="tapered",b=Array.isArray(t),T=p?d==="flattop"?"flat":"comfort":n,y=[],C=p?Math.max(m,192):M?Math.max(m,160):m,v=b?t[0]:0,E=b?t[1]:Math.PI*2,U=b?Math.max(32,Math.round(C*Math.abs(E-v)/(Math.PI*2))):C,R=b?U+1:C,B=p?Math.max(x,32):x,k=Xt(h/100,0,.6),I=Math.max(1.8,r*(1-k)),F=Math.max(.8,l-a),O=g+a+F,z=d==="flattop"?Math.min(F*.42+.75,l*.38):Math.min(F*.32+.55,l*.34),X=O-z,Y=Math.max(2.2,a*1.15),Z=g+a+Y-.55;for(let ie=0;ie<R;ie++){const oe=b?v+ie/U*(E-v):ie/C*Math.PI*2,Se=Math.cos(oe),ve=Math.sin(oe),Pe=.5*(1+ve);let qe=I+(r-I)*Math.pow(Pe,1.15),Be=a;if(S)Be=a*(.94+.22*Math.pow(Pe,1.4));else if(M){const Q=Math.pow(sn(.32,1,Pe),1.85);Be=a+Y*Q;const ue=sn(.55,1,Pe)*.22;qe=Math.max(1.9,qe*(1-ue))}else if(p){const ue=Math.pow(Pe,d==="square"||d==="cushion"||d==="octagon"?1.32:d==="rectangle"||d==="flattop"?1.25:d==="round"?1.75:1.5),N=Math.pow(Pe,1.9),Fe=Math.max(r,u);qe=I+(Fe-I)*ue,Be=a+F*N}const se=cg({profile:T,innerRadius:g,wallThickness:Be,bandWidth:qe,edgeRounding:o,comfortFitMm:c,draftAngleDeg:f,halfOnly:e,profileSamples:B}),le=[];for(let Q=0;Q<se.length;Q++){let[ue,N]=se[Q],Fe=ue*Se,xe=ue*ve;if(M&&ve>.72){if(ue>g+a*.45){const ce=xo(xe,Z,.35);ce<xe&&(xe=Math.max(g*ve+1,ce))}}else if(p&&ve>.12&&ue>g+a*.42)if(d==="flattop"){const ce=Xt(o*.55,.12,.48),D=xo(xe,X,ce);if(D<xe){const w=g*ve+.9;xe=Math.max(w,D)}}else{const ce=Math.max(r*.52,u*.5),D=hg(d,Fe,N,ce),w=sn(.3,.88,ve),G=d==="octagon"||d==="square"||d==="rectangle",ee=G?sn(1.16,.92,D):sn(1.18,.78,D);ue+=ee*(G?1.45:1.05)*w,Fe=ue*Se,xe=ue*ve;const ne=G?Xt(o*.5,.12,.45):Xt(o*.8,.18,.75),Me=xo(xe,X,ne);if(Me<xe){const pe=g*ve+.9;xe=Math.max(pe,Me)}}le.push([Fe,xe,N])}y.push(le)}const K=y[0].length,ae=b?2:0,fe=new Float32Array((R*K+ae)*3),ke=[];for(let ie=0;ie<R;ie++)for(let oe=0;oe<K;oe++){const Se=(ie*K+oe)*3,ve=y[ie][oe];fe[Se]=ve[0],fe[Se+1]=ve[1],fe[Se+2]=ve[2]}const Xe=b?U:C;for(let ie=0;ie<Xe;ie++){const oe=b?ie+1:(ie+1)%C;for(let Se=0;Se<K;Se++){const ve=(Se+1)%K,Pe=ie*K+Se,qe=oe*K+Se,Be=oe*K+ve,se=ie*K+ve;ke.push(Pe,qe,Be),ke.push(Pe,Be,se)}}if(b){const ie=R*K;let oe=0,Se=0,ve=0;for(let Q=0;Q<K;Q++)oe+=y[0][Q][0],Se+=y[0][Q][1],ve+=y[0][Q][2];fe[ie*3]=oe/K,fe[ie*3+1]=Se/K,fe[ie*3+2]=ve/K;for(let Q=0;Q<K;Q++){const ue=(Q+1)%K;ke.push(ie,Q,ue)}const Pe=R*K+1,qe=U*K;let Be=0,se=0,le=0;for(let Q=0;Q<K;Q++)Be+=y[U][Q][0],se+=y[U][Q][1],le+=y[U][Q][2];fe[Pe*3]=Be/K,fe[Pe*3+1]=se/K,fe[Pe*3+2]=le/K;for(let Q=0;Q<K;Q++){const ue=(Q+1)%K;ke.push(Pe,qe+ue,qe+Q)}}const j=new bt;if(j.setAttribute("position",new Dt(fe,3)),j.setIndex(ke),j.userData.yTable=X,j.userData.zCenterOffset=0,!b){j.computeBoundingBox();const ie=j.boundingBox.min.z;Math.abs(ie)>1e-6&&(j.translate(0,0,-ie),j.userData.zCenterOffset=-ie)}return j.computeVertexNormals(),j}function Th(i,e,t){const{profile:n="comfort",signetText:s="",signetFont:r="bookman",signetFaceWidthMm:a=12,signetShape:o="oval",signetTextScalePct:c=62,signetTextHeightMm:h=.75,signetTextRotationDeg:f=0}=i,u=Bi(s,r,3).trim();if(n!=="signet"||!u)return null;const l=Xt(c/100,.3,.92),d=a*.78*l,m=a*(o==="rectangle"?1.05:o==="oval"?.92:.78)*l,x=.38,g=Xt(h,.25,1.6),p=g+x,M=Cu({text:u,fontId:r,targetHeightMm:d,maxWidthMm:m,thicknessMm:p,bevelMm:Math.min(.24,g*.38),draftDeg:6,curveSegments:8});if(!M)return null;M.rotateX(-Math.PI/2),f&&M.rotateY(f*Math.PI/180),M.computeBoundingBox();const S=M.boundingBox.min.y;return M.translate(0,e-x-S,t),M.computeVertexNormals(),M}function fs({baseCenter:i,uAxis:e,dirIn:t,wAxis:n,totalLength:s,evalCrossSection:r,evalTopArch:a=null,halfOnly:o=!1,lengthSteps:c=28,radialSteps:h=36}){const f=[],u=[],l=o?Math.max(16,Math.floor(h/2)):h,d=new L,m=[];for(let M=0;M<=c;M++){const S=M/c,{rx:b,rz:T,uOffset:y=0}=r(S),C=f.length/3;m.push(C);const v=S*S*S,E=S*s,U=o?l+1:l;for(let R=0;R<U;R++){const B=o?R/l*Math.PI:R/l*Math.PI*2,k=y+b*Math.cos(B),I=T*Math.sin(B),F=a?v*a(k):0,O=E+F;d.copy(i).addScaledVector(e,k).addScaledVector(n,I).addScaledVector(t,O),f.push(d.x,d.y,d.z)}}for(let M=0;M<c;M++){const S=m[M],b=m[M+1];if(o){for(let E=0;E<l;E++){const U=S+E,R=b+E,B=b+E+1,k=S+E+1;u.push(U,R,B),u.push(U,B,k)}const T=S,y=S+l,C=b,v=b+l;u.push(T,y,v),u.push(T,v,C)}else for(let T=0;T<l;T++){const y=(T+1)%l,C=S+T,v=b+T,E=b+y,U=S+y;u.push(C,v,E),u.push(C,E,U)}}const x=m[0];if(o)for(let M=1;M<l;M++)u.push(x,x+M,x+M+1);else{const M=r(0),S=f.length/3;d.copy(i).addScaledVector(e,M.uOffset||0),f.push(d.x,d.y,d.z);for(let b=0;b<l;b++){const T=(b+1)%l;u.push(S,x+b,x+T)}}const g=m[c];if(o)for(let M=1;M<l;M++)u.push(g,g+M+1,g+M);else{const M=r(1),S=a?a(M.uOffset||0):0,b=f.length/3;d.copy(i).addScaledVector(e,M.uOffset||0).addScaledVector(t,s+S),f.push(d.x,d.y,d.z);for(let T=0;T<l;T++){const y=(T+1)%l;u.push(b,g+y,g+T)}}const p=new bt;return p.setAttribute("position",new gt(f,3)),p.setIndex(u),p.computeVertexNormals(),p}function xa({style:i="bell",contactPoint:e,outDir:t,uAxis:n,wAxis:s,sprueDiameterMm:r=3.5,sprueLengthMm:a=14,embedMm:o=1,ringOuterRadiusMm:c=11.5,maxBandHalfWidthMm:h=4,halfOnly:f=!1}){const u=t.clone().normalize().negate(),l=n.clone().normalize(),d=new L().crossVectors(l,u).normalize();l.crossVectors(u,d).normalize(),d.dot(s)<0&&(l.negate(),d.negate());const m=r*.5,x=a+o,g=e.clone().addScaledVector(u,-a),p=Math.max(6,c),M=y=>{const C=Math.min(Math.abs(y),p*.72);return p-Math.sqrt(Math.max(.01,p*p-C*C))};if(i==="cylinder")return fs({baseCenter:g,uAxis:l,dirIn:u,wAxis:d,totalLength:x,evalCrossSection:()=>({rx:m,rz:m,uOffset:0}),evalTopArch:y=>M(y)*.92,halfOnly:f,lengthSteps:12,radialSteps:36});if(i==="cone"){const y=m*1.7,C=m;return fs({baseCenter:g,uAxis:l,dirIn:u,wAxis:d,totalLength:x,evalCrossSection:v=>{const E=y*(1-v)+C*v;return{rx:E,rz:E,uOffset:0}},evalTopArch:v=>M(v)*.92,halfOnly:f,lengthSteps:14,radialSteps:36})}if(i==="fan"){const y=m*1.95,C=m*2.35,v=Math.min(m*.62,h*.72);return fs({baseCenter:g,uAxis:l,dirIn:u,wAxis:d,totalLength:x,evalCrossSection:E=>{const U=Math.pow(1-sn(0,.36,E),2.1),R=sn(.45,.96,E),B=m+(y-m)*U+(C-m)*R,k=m+(y-m)*U+(v-m)*R;return{rx:B,rz:k,uOffset:0}},evalTopArch:E=>M(E)*.92,halfOnly:f,lengthSteps:28,radialSteps:40})}if(i==="ybranch"){const y=m*2.15,C=.44,v=x*(C+.06),E=fs({baseCenter:g,uAxis:l,dirIn:u,wAxis:d,totalLength:v,evalCrossSection:z=>{const X=Math.pow(1-sn(0,.72,z),2.1),Y=m*1.05+(y-m*1.05)*X;return{rx:Y,rz:Y,uOffset:0}},evalTopArch:null,halfOnly:f,lengthSteps:16,radialSteps:36}),U=g.clone().addScaledVector(u,x*(C-.04)),R=x*(1-C+.04)-o*.15,B=Math.min(p*.56,Math.max(m*2.8,5.5)),k=Math.max(.95,m*.78),I=Math.min(k,h*.88),F=[E];for(const z of[-1,1]){const X=fs({baseCenter:U,uAxis:l,dirIn:u,wAxis:d,totalLength:R,evalCrossSection:Y=>{const Z=sn(0,1,Y),K=sn(.75,1,Y)*.25;return{rx:k*(1.05-.1*Y+K),rz:I*(1-.05*Y),uOffset:z*B*Z}},evalTopArch:Y=>M(Y),halfOnly:f,lengthSteps:22,radialSteps:28});F.push(X)}const O=Zt(F);return F.forEach(z=>z.dispose()),O}const S=m*2.35,b=Math.min(m*2.2,p*.68),T=Math.min(m*1.12,h*.94);return fs({baseCenter:g,uAxis:l,dirIn:u,wAxis:d,totalLength:x,evalCrossSection:y=>{const C=Math.pow(1-sn(0,.44,y),2.35),v=sn(.5,.96,y),E=Math.pow(v,1.15),U=m+(S-m)*C+(b-m)*E,R=m+(S-m)*C+(T-m)*E;return{rx:U,rz:R,uOffset:0}},evalTopArch:y=>M(y)*.95,halfOnly:f,lengthSteps:34,radialSteps:44})}function Ah(i,e,t=null){const{profile:n="comfort",innerDiameterMm:s=18.14,wallThicknessMm:r=2.2,bandWidthMm:a=5.5,bottomTaperPct:o=0,sprueStyle:c="cylinder",sprueDiameterMm:h=2,sprueLengthMm:f=14,patternMode:u="full"}=i;e.computeBoundingBox();const l=t!==null?t:u!=="full",d=l?0:.5*(e.boundingBox.min.z+e.boundingBox.max.z),m=n==="tapered"?r*.94:r,x=s/2+m,g=Math.max(1.8,a*(1-Xt(o/100,0,.6)));return xa({style:c,contactPoint:new L(0,-x,d),outDir:new L(0,-1,0),uAxis:new L(1,0,0),wAxis:new L(0,0,1),sprueDiameterMm:h,sprueLengthMm:f,embedMm:Math.min(1.1,m*.56),ringOuterRadiusMm:x,maxBandHalfWidthMm:g*.5,halfOnly:l})}function Zt(i){let e=0,t=0;const n=i.map(h=>{const f=h.getAttribute("position"),u=h.getIndex(),l=f.count,d=u?u.count:l;return e+=l,t+=d,{pos:f,idx:u,vCount:l,iCount:d}}),s=new Float32Array(e*3),r=new Uint32Array(t);let a=0,o=0;for(const h of n){if(s.set(h.pos.array,a*3),h.idx){const f=h.idx.array;for(let u=0;u<f.length;u++)r[o+u]=f[u]+a}else for(let f=0;f<h.vCount;f++)r[o+f]=f+a;a+=h.vCount,o+=h.iCount}const c=new bt;return c.setAttribute("position",new Dt(s,3)),c.setIndex(new Dt(r,1)),c.computeVertexNormals(),c}function Ru(i,e,t,n,s,r,a=32){const o=s+r,c=new zl(t,n,o,a,1,!1),h=e.clone().normalize(),f=new Gn().setFromUnitVectors(new L(0,-1,0),h);c.applyQuaternion(f);const u=i.clone().addScaledVector(h,(s-r)*.5);return c.translate(u.x,u.y,u.z),c}function Pu(i,e=1,t={}){const{attachSide:n="-y",sprueStyle:s="cylinder",sprueDiameterMm:r=2,sprueLengthMm:a=14,embedMm:o=1.2,includeVents:c=!1}=t;i.computeBoundingBox();const h=i.boundingBox.clone();h.min.multiplyScalar(e),h.max.multiplyScalar(e);const f=h.getCenter(new L),u=h.getSize(new L),l=Math.max(u.x,u.y,u.z,10),d={"-y":new L(0,-1,0),"+y":new L(0,1,0),"-x":new L(-1,0,0),"+x":new L(1,0,0),"-z":new L(0,0,-1)},m=(d[n]||d["-y"]).clone();let x,g,p,M,S;n==="-y"||n==="+y"?(S=u.y,u.x>=u.z?(x=new L(1,0,0),g=new L(0,0,1),p=u.x,M=u.z):(x=new L(0,0,1),g=new L(1,0,0),p=u.z,M=u.x)):n==="-x"||n==="+x"?(S=u.x,u.y>=u.z?(x=new L(0,1,0),g=new L(0,0,1),p=u.y,M=u.z):(x=new L(0,0,1),g=new L(0,1,0),p=u.z,M=u.y)):(S=u.z,u.x>=u.y?(x=new L(1,0,0),g=new L(0,1,0),p=u.x,M=u.y):(x=new L(0,1,0),g=new L(1,0,0),p=u.y,M=u.x));const b=new bn({side:vt}),T=new ct(i,b);T.scale.setScalar(e),T.updateMatrixWorld(!0);const y=new Ns,C=B=>{const k=B.clone().normalize(),I=f.clone().addScaledVector(k,l+10);y.set(I,k.clone().negate());const F=y.intersectObject(T,!1);return F.length>0?F[0].point.clone():new L(f.x+k.x*u.x*.5,f.y+k.y*u.y*.5,f.z+k.z*u.z*.5)},v=[],E=C(m),U=Math.max(7,.5*Math.min(p,S));if(v.push(xa({style:s,contactPoint:E,outDir:m,uAxis:x,wAxis:g,sprueDiameterMm:r,sprueLengthMm:a,embedMm:o,ringOuterRadiusMm:U,maxBandHalfWidthMm:Math.max(1.2,M*.5),halfOnly:!1})),c){const B=m.clone().negate(),k=42*Math.PI/180;for(const I of[-1,1]){const F=B.clone().applyAxisAngle(g,I*k).normalize(),O=C(F);v.push(Ru(O,F,.65,.9,12,.9,20))}}if(b.dispose(),v.length===1)return v[0];const R=Zt(v);return v.forEach(B=>B.dispose()),R}function $l(i="-y"){const e={"-y":new L(0,-1,0),"+y":new L(0,1,0),"-x":new L(-1,0,0),"+x":new L(1,0,0),"-z":new L(0,0,-1)},t=e[i]||e["-y"],n=new L(0,0,-1);return new Gn().setFromUnitVectors(t,n)}function ug(i){const{patternMode:e="full",includeSprue:t=!1,includeVents:n=!1,printOrientation:s="flat",shrinkagePct:r=0}=i,a=yr(r),o=1/(a*a*a),c=a===1?i:{...i,innerDiameterMm:(i.innerDiameterMm??18.14)*a,bandWidthMm:(i.bandWidthMm??5)*a,wallThicknessMm:(i.wallThicknessMm??2.2)*a,comfortFitMm:(i.comfortFitMm??.35)*a,edgeRoundingMm:(i.edgeRoundingMm??.5)*a,signetFaceWidthMm:(i.signetFaceWidthMm??12)*a,signetTopThicknessMm:(i.signetTopThicknessMm??4.2)*a,signetTextHeightMm:(i.signetTextHeightMm??.75)*a};if(e==="split_crown_shank"||e==="split_face_lr"){const T=e==="split_crown_shank",y=T?Zs(c,!1,[0,Math.PI]):Zs(c,!1,[-Math.PI/2,Math.PI/2]),C=T?Zs(c,!1,[Math.PI,Math.PI*2]):Zs(c,!1,[Math.PI/2,Math.PI*1.5]);let v=cn(y)+cn(C),E=0,U=y,R=C;if(T){const z=Th(c,y.userData.yTable,0);if(z&&(v+=cn(z),U=Zt([y,z]),y.dispose(),z.dispose()),t){const X=Ah(c,C,!1);E+=cn(X),R=Zt([C,X]),C.dispose(),X.dispose()}U.rotateX(Math.PI/2),R.rotateX(-Math.PI/2)}else{if(t){const z=c.profile==="tapered"?c.wallThicknessMm*.94:c.wallThicknessMm,X=c.innerDiameterMm/2+z,Y=Math.max(1.8,c.bandWidthMm*(1-Xt((c.bottomTaperPct||0)/100,0,.6))),Z={style:c.sprueStyle||"cylinder",contactPoint:new L(0,-X,0),outDir:new L(0,-1,0),sprueDiameterMm:c.sprueDiameterMm||2,sprueLengthMm:c.sprueLengthMm||14,embedMm:Math.min(1.1,z*.56),ringOuterRadiusMm:X,maxBandHalfWidthMm:Y*.5,halfOnly:!0},K=xa({...Z,uAxis:new L(0,0,-1),wAxis:new L(1,0,0)});E+=cn(K),U=Zt([y,K]),y.dispose(),K.dispose();const ae=xa({...Z,uAxis:new L(0,0,1),wAxis:new L(-1,0,0)});E+=cn(ae),R=Zt([C,ae]),C.dispose(),ae.dispose()}U.rotateY(-Math.PI/2),R.rotateY(Math.PI/2)}for(const z of[U,R]){z.computeBoundingBox();const X=z.boundingBox;z.translate(-.5*(X.min.x+X.max.x),-.5*(X.min.y+X.max.y),-X.min.z),z.computeBoundingBox()}const B=U.boundingBox.max.x-U.boundingBox.min.x,k=R.boundingBox.max.x-R.boundingBox.min.x,I=6;U.translate(-(B*.5+I*.5),0,0),R.translate(k*.5+I*.5,0,0);const F=Zt([U,R]);U.dispose(),R.dispose(),F.computeBoundingBox();const O=F.boundingBox;return F.translate(-.5*(O.min.x+O.max.x),-.5*(O.min.y+O.max.y),-O.min.z),F.computeBoundingBox(),F.userData.pieceVolumeCm3=v*o,F.userData.sprueVolumeCm3=E*o,F}const h=e!=="full",f=Zs(c,h),u=[f];let l=cn(f),d=0;if(!h){const T=Th(c,f.userData.yTable,f.userData.zCenterOffset);T&&(l+=cn(T),u.push(T))}if(t){const T=Ah(c,f);d+=cn(T),u.push(T)}if(t&&n){f.computeBoundingBox();const T=h?0:.5*(f.boundingBox.min.z+f.boundingBox.max.z),y=new bn({side:vt}),C=new ct(f,y);C.updateMatrixWorld(!0);const v=new Ns;for(const E of[52,128]){const U=E*Math.PI/180,R=new L(Math.cos(U),Math.sin(U),0),B=new L(R.x*60,R.y*60,Math.max(.5,T));v.set(B,R.clone().negate());const k=v.intersectObject(C,!1),I=k.length?new L(k[0].point.x,k[0].point.y,h?.65:T):new L(R.x*(c.innerDiameterMm/2+c.wallThicknessMm),R.y*(c.innerDiameterMm/2+c.wallThicknessMm),h?.65:T),F=Ru(I,R,.65,.9,11,.9,18);d+=cn(F),u.push(F)}y.dispose()}let m=u.length===1?f:Zt(u);u.length>1&&u.forEach(T=>T.dispose()),!h&&s==="upright"&&m.rotateX(Math.PI/2),m.computeBoundingBox();const x=.5*(m.boundingBox.min.x+m.boundingBox.max.x),g=.5*(m.boundingBox.min.y+m.boundingBox.max.y),p=m.boundingBox.min.z;m.translate(-x,-g,-p),m.computeBoundingBox();const M=h?2:1,S=l*M*o,b=d*M*o;if(e==="split_pair"){const y=(m.boundingBox.max.x-m.boundingBox.min.x)*.5+3,C=m.clone();C.translate(-y,0,0);const v=m.clone();v.translate(y,0,0);const E=Zt([C,v]);return m.dispose(),C.dispose(),v.dispose(),E.userData.pieceVolumeCm3=S,E.userData.sprueVolumeCm3=b,E}return m.userData.pieceVolumeCm3=S,m.userData.sprueVolumeCm3=b,m}function kn(i,e,t){return Math.max(e,Math.min(t,i))}function Ch(i,e,t){const n=kn((t-i)/(e-i),0,1);return n*n*(3-2*n)}const Rh=[{id:"coin",name:"Coin / Medallion",description:"Classic circular medallion — timeless for sand textures or stamping."},{id:"oval",name:"Oval Medallion",description:"Elegant vertical oval silhouette with smooth uniform draft."},{id:"teardrop",name:"Teardrop / Pear",description:"Organic tapered teardrop with a sand-friendly rounded tip."},{id:"dogtag",name:"Dog Tag / Bar",description:"Clean rounded rectangle / vertical bar pendant."},{id:"shield",name:"Shield / Crest",description:"Bold heraldic crest silhouette — great for statement castings."},{id:"hexagon",name:"Hexagon",description:"6-sided geometric medallion with softened corners."},{id:"octagon",name:"Octagon",description:"8-sided chamfered geometric medallion."},{id:"diamond",name:"Diamond / Kite",description:"Sharp faceted kite/diamond silhouette with eased points."},{id:"heart",name:"Heart",description:"Softly sculpted heart with castable top cleft and full draft."},{id:"letter",name:"Letter / Initial",description:"Custom A–Z initial pendant with automatic Center-of-Mass balanced top bail(s)."}],Ph=[{id:"flat_bevel",name:"Flat-Back Beveled",description:"Flat back on Z = 0, drafted sides & beveled top — 1-sided mold, prints support-free."},{id:"flat_dome",name:"Flat-Back Domed",description:"Flat back on Z = 0 with smooth cabochon dome — releases effortlessly from sand."},{id:"coin_rim",name:"Raised Coin Rim",description:"Flat back with drafted outer border rim and gently recessed center field (0% undercuts)."},{id:"double_sided",name:"Double-Sided Pillow",description:"Symmetrical across mid-plane for 2-part cope & drag molds with full draft both ways."}],Lh=[{id:"solid_tab",name:"Solid Tab (Drill Later)",description:"Tapered top bail tab with no fragile sand hole — drill cleanly after casting."},{id:"drilled_tab",name:"Tab w/ Drafted Hole",description:"Integrated bail eyelet with a generous drafted through-hole."},{id:"none",name:"No Bail (Plain)",description:"Clean silhouette — drill into top edge or solder a jump ring after casting."}];function Dh(i,e,t=0,n=.04){const s=2*Math.PI/e,r=((i-t)%s+s)%s-s*.5,a=Math.cos(s*.5)/Math.max(.1,Math.cos(r));return 1/Math.pow(Math.pow(1/a,1/(1-n*8))+n*.15,1-n*8)}function dg(i,e,t,n=96){const s=e*.5,r=t*.5,a=[];if(i==="coin"){const o=Math.min(s,r);for(let c=0;c<n;c++){const h=c/n*Math.PI*2;a.push([o*Math.cos(h),o*Math.sin(h)])}return a}if(i==="oval"){for(let o=0;o<n;o++){const c=o/n*Math.PI*2;a.push([s*Math.cos(c),r*Math.sin(c)])}return a}if(i==="dogtag"){const o=Math.min(s,r)*.34,c=Math.max(.5,s-o),h=Math.max(.5,r-o),f=Math.max(6,Math.floor(n/8)),u=Math.max(4,Math.floor(n/8)),l=[{cx:c,cy:h,a0:0,a1:Math.PI*.5},{cx:-c,cy:h,a0:Math.PI*.5,a1:Math.PI},{cx:-c,cy:-h,a0:Math.PI,a1:Math.PI*1.5},{cx:c,cy:-h,a0:Math.PI*1.5,a1:Math.PI*2}];for(let d=0;d<4;d++){const m=l[d],x=l[(d+1)%4];for(let b=0;b<f;b++){const T=m.a0+b/f*(m.a1-m.a0);a.push([m.cx+o*Math.cos(T),m.cy+o*Math.sin(T)])}const g=m.cx+o*Math.cos(m.a1),p=m.cy+o*Math.sin(m.a1),M=x.cx+o*Math.cos(x.a0),S=x.cy+o*Math.sin(x.a0);for(let b=0;b<u;b++){const T=b/u;a.push([g+(M-g)*T,p+(S-p)*T])}}return a}if(i==="teardrop"){for(let c=0;c<n;c++){const h=c/n*Math.PI*2,f=Math.sin(h),u=Math.cos(h),l=.5*(1+f),d=Math.pow(1-.72*Math.pow(l,1.35),.75),m=s*u*(.28+.88*d),x=r*f;a.push([m,x])}let o=0;for(const c of a)o=Math.max(o,Math.abs(c[0]));if(o>1e-4){const c=s/o;for(const h of a)h[0]*=c}return a}if(i==="shield"){for(let c=0;c<n;c++){const h=c/n*Math.PI*2,f=Math.cos(h),u=Math.sin(h);let l,d;if(u>=.42)Math.min(1,Math.abs(f)/Math.max(.01,u*1.12))<.92?(l=s*(f/Math.max(.42,u))*.92,l=kn(l,-s,s),d=r*(.94+.06*Math.cos(l/s*Math.PI*.5))):(l=Math.sign(f)*s,d=r*.94);else{const m=kn((.42-u)/1.42,0,1),x=Math.pow(1-Math.pow(m,1.85),.72);l=Math.sign(f)*s*Math.max(0,x)*Math.min(1,Math.abs(f)*1.35+.15*(1-m)),d=r*(.94-1.94*Math.pow(m,.95))}a.push([l,d])}const o=[];for(let c=0;c<n;c++){const h=a[(c-1+n)%n],f=a[c],u=a[(c+1)%n];o.push([.22*h[0]+.56*f[0]+.22*u[0],.22*h[1]+.56*f[1]+.22*u[1]])}return js(o,s,r)}if(i==="hexagon"){for(let o=0;o<n;o++){const c=o/n*Math.PI*2,h=Dh(c,6,Math.PI/6,.04);a.push([s*h*Math.cos(c),r*h*Math.sin(c)])}return js(a,s,r)}if(i==="octagon"){for(let o=0;o<n;o++){const c=o/n*Math.PI*2,h=Dh(c,8,Math.PI/8,.035);a.push([s*h*Math.cos(c),r*h*Math.sin(c)])}return js(a,s,r)}if(i==="diamond"){const o=[[0,r],[-s,r*.14],[0,-r],[s,r*.14]],c=Math.max(8,Math.floor(n/4)),h=[];for(let u=0;u<4;u++){const l=o[u],d=o[(u+1)%4];for(let m=0;m<c;m++){const x=m/c;h.push([l[0]+(d[0]-l[0])*x,l[1]+(d[1]-l[1])*x])}}let f=h;for(let u=0;u<3;u++){const l=[],d=f.length;for(let m=0;m<d;m++){const x=f[(m-1+d)%d],g=f[m],p=f[(m+1)%d];l.push([.25*x[0]+.5*g[0]+.25*p[0],.25*x[1]+.5*g[1]+.25*p[1]])}f=l}return js(f,s,r)}if(i==="heart"){for(let o=0;o<n;o++){const c=(1-o/n)*Math.PI*2,h=16*Math.pow(Math.sin(c),3),f=13*Math.cos(c)-4.6*Math.cos(2*c)-1.6*Math.cos(3*c)-.45*Math.cos(4*c);a.push([h,f])}return js(a,s,r)}for(let o=0;o<n;o++){const c=o/n*Math.PI*2;a.push([s*Math.cos(c),r*Math.sin(c)])}return a}function js(i,e,t){let n=1/0,s=-1/0,r=1/0,a=-1/0;for(const d of i)d[0]<n&&(n=d[0]),d[0]>s&&(s=d[0]),d[1]<r&&(r=d[1]),d[1]>a&&(a=d[1]);const o=.5*(n+s),c=.5*(r+a),h=2*e/Math.max(1e-4,s-n),f=2*t/Math.max(1e-4,a-r),u=i.map(([d,m])=>[(d-o)*h,(m-c)*f]);let l=0;for(let d=0;d<u.length;d++){const m=u[d],x=u[(d+1)%u.length];l+=m[0]*x[1]-x[0]*m[1]}return l<0&&u.reverse(),u}function fg(i,e,t,n){const s=i.length,r=e.length,a=[],o=[];for(let l=0;l<r;l++){const{scale:d,z:m}=e[l];for(let x=0;x<s;x++)a.push(i[x][0]*d,i[x][1]*d,m)}for(let l=0;l<r-1;l++){const d=l*s,m=(l+1)*s;for(let x=0;x<s;x++){const g=(x+1)%s,p=d+x,M=d+g,S=m+g,b=m+x;o.push(p,M,S),o.push(p,S,b)}}const c=a.length/3;a.push(0,0,t);for(let l=0;l<s;l++){const d=(l+1)%s;o.push(c,d,l)}const h=a.length/3;a.push(0,0,n);const f=(r-1)*s;for(let l=0;l<s;l++){const d=(l+1)%s;o.push(h,f+l,f+d)}const u=new bt;return u.setAttribute("position",new gt(a,3)),u.setIndex(o),u.computeVertexNormals(),u}function Is(i){const{shape:e="coin",profile:t="flat_bevel",widthMm:n=22,heightMm:s=28,thicknessMm:r=3.2,edgeBevelMm:a=.65,draftAngleDeg:o=4}=i,c=dg(e,n,s,96),h=.25*(n+s),f=Math.tan(kn(o,1,14)*Math.PI/180),u=kn(a,.12,Math.min(r*.45,h*.35)),l=[];let d=0,m=r;if(t==="flat_dome"){const g=Math.min(.18,r*f/Math.max(2,h));for(let p=0;p<=16;p++){const S=p/16*Math.PI*.5,b=Math.cos(S),T=Math.max(.03,b*(1-g*Math.sin(S)*.45)),y=r*Math.sin(S);p<16&&l.push({scale:T,z:y})}d=0,m=r}else if(t==="double_sided"){const x=r*.5,g=Math.min(.22,x*f/Math.max(2,h)),p=Math.min(.22,u/Math.max(2,h)),M=Math.max(.15,x-u*.7),S=6;for(let b=S;b>=1;b--){const T=b/S,y=Ch(.5,1,T),C=1-g*T-p*(1-Math.sqrt(Math.max(0,1-y*y))),v=x-(M*Math.min(1,T*1.25)+(x-M)*y);l.push({scale:Math.max(.15,C),z:Math.max(0,v)})}l.push({scale:1,z:x});for(let b=1;b<=S;b++){const T=b/S,y=Ch(.5,1,T),C=1-g*T-p*(1-Math.sqrt(Math.max(0,1-y*y))),v=x+(M*Math.min(1,T*1.25)+(x-M)*y);l.push({scale:Math.max(.15,C),z:Math.min(r,v)})}d=0,m=r}else if(t==="coin_rim"){const x=Math.min(.22,r*f/Math.max(2,h)),g=Math.max(.75,1-x-.04),p=kn(1.8/Math.max(4,h),.1,.22),M=Math.max(.45,g-p),S=Math.min(r*.36,1.15),b=Math.max(1.1,r-S),T=Math.max(.06,S*.75/Math.max(3,h)),y=Math.max(.25,M-T);l.push({scale:1,z:0}),l.push({scale:1-x*.55,z:r*.55}),l.push({scale:1-x*.9,z:r-u*.45}),l.push({scale:g,z:r}),l.push({scale:M,z:r}),l.push({scale:.5*(M+y),z:.5*(r+b)}),l.push({scale:y,z:b}),d=0,m=b}else{const x=Math.max(.3,r-u),g=Math.min(.24,x*f/Math.max(2,h)),p=Math.min(.24,u/Math.max(2,h));l.push({scale:1,z:0}),l.push({scale:1-g*.5,z:x*.5}),l.push({scale:1-g,z:x});const M=5;for(let S=1;S<=M;S++){const T=S/M*Math.PI*.5,y=1-g-p*(1-Math.cos(T)),C=x+u*Math.sin(T);l.push({scale:Math.max(.15,y),z:C})}d=0,m=r}return fg(c,l,d,m)}function pg(i,e){i.computeBoundingBox();const t=i.boundingBox.max.y,n=new bn({side:vt}),s=new ct(i,n);s.updateMatrixWorld(!0);const a=new Ns(new L(0,t+10,e),new L(0,-1,0)).intersectObject(s,!1);return n.dispose(),a.length>0?a[0].point.y:t}function mg(i,e){const{bailStyle:t="solid_tab",bailHoleDiamMm:n=3.6,bailRotate90:s=!1,thicknessMm:r=3.2,draftAngleDeg:a=4,profile:o="flat_bevel"}=i;if(t==="none")return null;e.computeBoundingBox();const c=e.boundingBox.max.y,h=Math.min(r,Math.max(2,r*.85)),f=o==="double_sided",u=f||s,l=u?.5*(r-h):0,d=r*.5,m=f?r*.5:Math.min(.35,h*.25),x=pg(e,m),g=Math.max(0,c-x),p=I=>(s&&(I.translate(0,0,-d),I.rotateY(Math.PI/2),I.translate(0,0,d),I.computeVertexNormals()),I);if(t==="solid_tab"){const I=Math.max(5.5,n+3.2),F=Math.max(6.2,n+3.8),z=x-2.2,X=Math.max(x+F*.72,c+F*.52),Y=X-z,Z=Is({shape:"oval",profile:u?"double_sided":"flat_bevel",widthMm:I,heightMm:Y,thicknessMm:h,edgeBevelMm:Math.min(.45,h*.2),draftAngleDeg:Math.max(3.5,a)});return Z.translate(0,.5*(z+X),l),p(Z)}const M=Math.max(1.3,n*.5),S=Math.max(1.6,n*.48),b=M+S,T=Math.tan(kn(Math.max(4,a),2,14)*Math.PI/180),y=48,C=[];if(u){const I=h*.5,F=Math.min(I*T,S*.3),O=Math.min(.35,S*.22);C.push([b-F-O*.5,-I]),C.push([b,0]),C.push([b-F-O*.5,I]),C.push([M+F+O*.4,I]),C.push([M,0]),C.push([M+F+O*.4,-I])}else{const I=Math.min(h*T,S*.34),F=Math.min(.35,S*.22);C.push([b,0]),C.push([b-I,h-F]),C.push([b-I-F*.6,h]),C.push([M+I+F*.5,h]),C.push([M+I,h-F]),C.push([M,0])}const v=C.length,E=new Float32Array(y*v*3),U=[];for(let I=0;I<y;I++){const F=I/y*Math.PI*2,O=Math.cos(F),z=Math.sin(F);for(let X=0;X<v;X++){const Y=(I*v+X)*3,[Z,K]=C[X];E[Y]=Z*O,E[Y+1]=Z*z,E[Y+2]=K+(u?h*.5:0)}}for(let I=0;I<y;I++){const F=(I+1)%y;for(let O=0;O<v;O++){const z=(O+1)%v,X=I*v+O,Y=F*v+O,Z=F*v+z,K=I*v+z;U.push(X,Y,Z),U.push(X,Z,K)}}const R=new bt;R.setAttribute("position",new Dt(E,3)),R.setIndex(U);const B=g>.6?Math.max(x+M+S*.45,c+M*.25):x+M+S*.25;if(R.translate(0,B,l),R.computeVertexNormals(),B-b>x-1){const I=x-2.2,F=B-M-S*.2,O=Math.max(2.5,F-I),z=Math.max(3.6,S*2.15),X=Is({shape:"dogtag",profile:u?"double_sided":"flat_bevel",widthMm:z,heightMm:O,thicknessMm:h,edgeBevelMm:Math.min(.4,h*.18),draftAngleDeg:Math.max(3.5,a)});X.translate(0,.5*(I+F),l);const Y=Zt([R,X]);return R.dispose(),X.dispose(),p(Y)}return p(R)}function bo({attachX:i,attachY:e,clearY:t,bailStyle:n,bailHoleDiamMm:s,bailRotate90:r=!1,thicknessMm:a,draftAngleDeg:o,isDouble:c,scaleMult:h=1}){const f=Math.min(a,Math.max(1.8,a*.85)),u=r,l=u?.5*(a-f):0,d=a*.5,m=s*h,x=Math.max(0,t-e),g=k=>(r&&(k.translate(-i,0,-d),k.rotateY(Math.PI/2),k.translate(i,0,d),k.computeVertexNormals()),k);if(n==="solid_tab"){const k=Math.max(4.6,m+2.8),I=Math.max(5.4,m+3.4),O=e-1.8,z=Math.max(e+I*.82,t+I*.55),X=z-O,Y=Is({shape:"oval",profile:u?"double_sided":"flat_bevel",widthMm:k,heightMm:X,thicknessMm:f,edgeBevelMm:Math.min(.42,f*.2),draftAngleDeg:Math.max(3.5,o)});return Y.translate(i,.5*(O+z),l),g(Y)}const p=Math.max(1.1,m*.5),M=Math.max(1.4,m*.46),S=p+M,b=Math.tan(kn(Math.max(4,o),2,14)*Math.PI/180),T=44,y=[];if(u){const k=f*.5,I=Math.min(k*b,M*.3),F=Math.min(.32,M*.22);y.push([S-I-F*.5,-k]),y.push([S,0]),y.push([S-I-F*.5,k]),y.push([p+I+F*.4,k]),y.push([p,0]),y.push([p+I+F*.4,-k])}else{const k=Math.min(f*b,M*.34),I=Math.min(.32,M*.22);y.push([S,0]),y.push([S-k,f-I]),y.push([S-k-I*.6,f]),y.push([p+k+I*.5,f]),y.push([p+k,f-I]),y.push([p,0])}const C=y.length,v=new Float32Array(T*C*3),E=[];for(let k=0;k<T;k++){const I=k/T*Math.PI*2,F=Math.cos(I),O=Math.sin(I);for(let z=0;z<C;z++){const X=(k*C+z)*3,[Y,Z]=y[z];v[X]=Y*F,v[X+1]=Y*O,v[X+2]=Z+(u?f*.5:0)}}for(let k=0;k<T;k++){const I=(k+1)%T;for(let F=0;F<C;F++){const O=(F+1)%C,z=k*C+F,X=I*C+F,Y=I*C+O,Z=k*C+O;E.push(z,X,Y),E.push(z,Y,Z)}}const U=new bt;U.setAttribute("position",new Dt(v,3)),U.setIndex(E);const R=x>.6?Math.max(e+p+M*.42,t+p*.2):e+p+M*.22;if(U.translate(i,R,l),U.computeVertexNormals(),R-S>e-.8){const k=e-1.9,I=R-p-M*.2,F=Math.max(2.2,I-k),O=Math.max(3.2,M*2),z=Is({shape:"dogtag",profile:u?"double_sided":"flat_bevel",widthMm:O,heightMm:F,thicknessMm:f,edgeBevelMm:Math.min(.38,f*.18),draftAngleDeg:Math.max(3.5,o)});z.translate(i,.5*(k+I),l);const X=Zt([U,z]);return U.dispose(),z.dispose(),g(X)}return g(U)}function gg(i,e){const{bailStyle:t="solid_tab",bailHoleDiamMm:n=3.6,bailRotate90:s=!1,letterBailLayout:r="auto",letterBailOffsetPct:a=0,thicknessMm:o=3.2,draftAngleDeg:c=4}=i;if(t==="none")return{geo:null,balanceInfo:{strategy:"none",note:"No bail (plain letter blank)."}};e.computeBoundingBox();const h=e.boundingBox,f=h.min.x,u=h.max.x,l=h.max.y,d=Math.max(2,u-f),m=Math.max(4,l-h.min.y),x=Math.min(.4,o*.28),g=lg(e),p=new bn({side:vt}),M=new ct(e,p);M.updateMatrixWorld(!0);const S=new Ns,b=72,T=[],y=[];for(let Z=0;Z<b;Z++){const K=f+(Z+.5)/b*d;S.set(new L(K,l+10,x),new L(0,-1,0));const ae=S.intersectObject(M,!1);T.push(K),y.push(ae.length>0?ae[0].point.y:-1/0)}p.dispose();const C=l-m*.18,v=[];let E=null;for(let Z=0;Z<b;Z++)y[Z]>=C?E?(E.endIdx=Z,E.maxX=T[Z],y[Z]>E.peakY&&(E.peakY=y[Z],E.peakX=T[Z])):E={startIdx:Z,endIdx:Z,minX:T[Z],maxX:T[Z],peakY:y[Z],peakX:T[Z]}:E&&(v.push(E),E=null);E&&v.push(E);const U=[];for(const Z of v){const K=U[U.length-1];K&&Z.minX-K.maxX<1?(K.endIdx=Z.endIdx,K.maxX=Z.maxX,Z.peakY>K.peakY&&(K.peakY=Z.peakY,K.peakX=Z.peakX)):U.push({...Z})}const R=(Z,K)=>{let ae=Z.startIdx,fe=1/0;for(let ke=Z.startIdx;ke<=Z.endIdx;ke++){if(y[ke]<C)continue;const Xe=Math.abs(T[ke]-K);Xe<fe&&(fe=Xe,ae=ke)}return{x:T[ae],y:y[ae]}},B=Z=>{let K=0,ae=1/0;for(let fe=0;fe<b;fe++){if(y[fe]<C)continue;const ke=Math.abs(T[fe]-Z);ke<ae&&(ae=ke,K=fe)}if(!Number.isFinite(y[K]))for(let fe=0;fe<b;fe++)Number.isFinite(y[fe])&&Math.abs(T[fe]-Z)<ae&&(ae=Math.abs(T[fe]-Z),K=fe);return{x:T[K],y:y[K]}},k=r==="twin"||r==="auto"?U.length>=2:!1,I=kn(a,-100,100)/100*(d*.42);if(k&&U.length>=2){const Z=U[0],K=U[U.length-1],ae=.5*(Z.minX+Z.maxX),fe=.5*(K.minX+K.maxX),ke=R(Z,ae),Xe=R(K,fe),j=bo({attachX:ke.x,attachY:ke.y,clearY:ke.y,bailStyle:t,bailHoleDiamMm:n,bailRotate90:s,thicknessMm:o,draftAngleDeg:c,isDouble:!1,scaleMult:.82}),ie=bo({attachX:Xe.x,attachY:Xe.y,clearY:Xe.y,bailStyle:t,bailHoleDiamMm:n,bailRotate90:s,thicknessMm:o,draftAngleDeg:c,isDouble:!1,scaleMult:.82}),oe=Zt([j,ie]);return j.dispose(),ie.dispose(),{geo:oe,balanceInfo:{strategy:"twin",comX:g.x,note:"Balanced Twin Top Bails on both outer peaks (keeps open-top letter 100% level without extra bars)."}}}const F=g.x+I;let O=null;if(U.length>0){let Z=null,K=1/0;for(const ae of U){const fe=Math.min(1.4,(ae.maxX-ae.minX)*.28),ke=kn(F,ae.minX+fe,ae.maxX-fe),Xe=Math.abs(ke-F);Xe<K&&(K=Xe,Z=R(ae,ke))}O=Z}O||(O=B(F));const z=bo({attachX:O.x,attachY:O.y,clearY:O.y,bailStyle:t,bailHoleDiamMm:n,bailRotate90:s,thicknessMm:o,draftAngleDeg:c,isDouble:!1,scaleMult:.92}),X=Math.abs(O.x-g.x),Y=X<1.2?`Balanced Single Top Bail aligned directly over Center of Mass (X = ${O.x.toFixed(1)} mm).`:`Single Top Bail anchored to nearest solid top shoulder to Center of Mass (Δ ${X.toFixed(1)} mm — preserves exact letter shape).`;return{geo:z,balanceInfo:{strategy:"single",comX:g.x,attachX:O.x,note:Y}}}function xg(i){const{shape:e="coin",letterChar:t="A",letterFont:n="bookman",shrinkagePct:s=0,includeSprue:r=!1,includeVents:a=!1,sprueStyle:o="cylinder",sprueDiameterMm:c=2,sprueLengthMm:h=14,printOrientation:f="flat"}=i,u=yr(s),l=1/(u*u*u),d={...i,widthMm:i.widthMm*u,heightMm:i.heightMm*u,thicknessMm:i.thicknessMm*u,edgeBevelMm:(i.edgeBevelMm??.65)*u,bailHoleDiamMm:(i.bailHoleDiamMm??3.6)*u};let m,x=null,g=null;if(e==="letter"){const v=Bi(t,n,3).trim()||"A";m=Cu({text:v,fontId:n,targetHeightMm:d.heightMm,maxWidthMm:Math.max(d.widthMm*1.45,d.heightMm*1.35),thicknessMm:d.thicknessMm,bevelMm:d.edgeBevelMm,draftDeg:d.draftAngleDeg,curveSegments:10}),m||(m=Is({...d,shape:"coin"}));const E=gg(d,m);x=E.geo,g=E.balanceInfo}else m=Is(d),x=mg(d,m);const p=[m];x&&p.push(x);let M=p.length===1?m:Zt(p);p.length>1&&p.forEach(v=>v.dispose());const S=cn(M);let b=0;if(r){const v=Pu(M,1,{attachSide:"-y",sprueStyle:o,sprueDiameterMm:c,sprueLengthMm:h,embedMm:1.2,includeVents:a});b=cn(v);const E=Zt([M,v]);M.dispose(),v.dispose(),M=E}r&&f==="upright"&&M.applyQuaternion($l("-y")),M.computeBoundingBox();const T=.5*(M.boundingBox.min.x+M.boundingBox.max.x),y=.5*(M.boundingBox.min.y+M.boundingBox.max.y),C=M.boundingBox.min.z;return M.translate(-T,-y,-C),M.computeBoundingBox(),M.computeBoundingSphere(),g&&(M.userData.balanceInfo=g),M.userData.pieceVolumeCm3=S*l,M.userData.sprueVolumeCm3=b*l,M}function bs(i,e,t){return Math.max(e,Math.min(t,i))}function _o(i,e,t){const n=bs((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Ih(i="z"){return i==="y"?{boreName:"y",boreIdx:1,uIdx:0,vIdx:2,boreVec:new L(0,1,0),uVec:new L(1,0,0),vVec:new L(0,0,1)}:i==="x"?{boreName:"x",boreIdx:0,uIdx:1,vIdx:2,boreVec:new L(1,0,0),uVec:new L(0,1,0),vVec:new L(0,0,1)}:{boreName:"z",boreIdx:2,uIdx:0,vIdx:1,boreVec:new L(0,0,1),uVec:new L(1,0,0),vVec:new L(0,1,0)}}function bg(i,e,t,n,s,r){const a=Math.max(1,Math.ceil(Math.hypot(s-t,r-n)*2));for(let o=0;o<=a;o++){const c=o/a,h=Math.round(t+(s-t)*c),f=Math.round(n+(r-n)*c);for(let u=-1;u<=1;u++){const l=f+u;if(!(l<0||l>=e))for(let d=-1;d<=1;d++){const m=h+d;m>=0&&m<e&&(i[l*e+m]=1)}}}}function Ra(i,e="auto"){i.computeBoundingBox();const t=i.boundingBox,n=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z];let s;e==="x"||e==="y"||e==="z"?s=[e]:s=["x","y","z"].sort((p,M)=>{const S={x:0,y:1,z:2};return n[S[p]]-n[S[M]]});const r=i.getAttribute("position"),a=i.getIndex(),o=Math.floor(a?a.count/3:r.count/3),c=(g,p)=>p===0?r.getX(g):p===1?r.getY(g):r.getZ(g);function h(g){const p=Ih(g),M=[t.min.x,t.min.y,t.min.z][p.boreIdx],S=[t.max.x,t.max.y,t.max.z][p.boreIdx],b=[t.min.x,t.min.y,t.min.z][p.uIdx],T=[t.max.x,t.max.y,t.max.z][p.uIdx],y=[t.min.x,t.min.y,t.min.z][p.vIdx],C=[t.max.x,t.max.y,t.max.z][p.vIdx],v=S-M,E=T-b,U=C-y,R=.5*(M+S);if(v<.5||E<5||U<5)return null;const B=96,k=2,I=B-k*2-1,F=Math.max(E,U),O=F/I,z=b-.5*(F-E)-k*O,X=y-.5*(F-U)-k*O,Y=Ce=>(Ce-z)/O,Z=Ce=>(Ce-X)/O,K=new Uint8Array(B*B),ae=[R-v*.12,R-v*.06,R,R+v*.06,R+v*.12],fe=ae[0],ke=ae[ae.length-1],Xe=[0,0,0],j=[0,0,0],ie=[0,0,0];for(let Ce=0;Ce<o;Ce++){const Ze=a?a.getX(Ce*3):Ce*3,ot=a?a.getX(Ce*3+1):Ce*3+1,At=a?a.getX(Ce*3+2):Ce*3+2;ie[0]=c(Ze,p.boreIdx),ie[1]=c(ot,p.boreIdx),ie[2]=c(At,p.boreIdx);const Bt=Math.min(ie[0],ie[1],ie[2]),Qt=Math.max(ie[0],ie[1],ie[2]);if(!(Qt<fe||Bt>ke)){Xe[0]=c(Ze,p.uIdx),Xe[1]=c(ot,p.uIdx),Xe[2]=c(At,p.uIdx),j[0]=c(Ze,p.vIdx),j[1]=c(ot,p.vIdx),j[2]=c(At,p.vIdx);for(const Rt of ae){if(Bt>Rt||Qt<Rt)continue;const Et=[],pn=[];for(let _n=0;_n<3;_n++){const mn=_n,en=(_n+1)%3,Si=ie[mn]-Rt,ai=ie[en]-Rt;if(Si<=0&&ai>=0||Si>=0&&ai<=0){const zs=ai-Si;if(Math.abs(zs)>1e-8){const yi=-Si/zs;yi>=0&&yi<=1&&(Et.push(Xe[mn]+(Xe[en]-Xe[mn])*yi),pn.push(j[mn]+(j[en]-j[mn])*yi))}}}Et.length>=2&&bg(K,B,Y(Et[0]),Z(pn[0]),Y(Et[1]),Z(pn[1]))}}}const oe=new Uint8Array(B*B),Se=new Int32Array(B*B);let ve=0,Pe=0;const qe=(Ce,Ze)=>{const ot=Ze*B+Ce;!oe[ot]&&!K[ot]&&(oe[ot]=1,Se[Pe++]=ot)};for(let Ce=0;Ce<B;Ce++)qe(Ce,0),qe(Ce,B-1),qe(0,Ce),qe(B-1,Ce);for(;ve<Pe;){const Ce=Se[ve++],Ze=Ce%B,ot=(Ce-Ze)/B;Ze>0&&qe(Ze-1,ot),Ze<B-1&&qe(Ze+1,ot),ot>0&&qe(Ze,ot-1),ot<B-1&&qe(Ze,ot+1)}const Be=new Int32Array(B*B);let se=[],le=0;for(let Ce=1;Ce<B-1;Ce++)for(let Ze=1;Ze<B-1;Ze++){const ot=Ce*B+Ze;if(oe[ot]||K[ot]||Be[ot])continue;le++;const At=[];let Bt=0,Qt=0;for(Be[ot]=le,Se[Qt++]=ot;Bt<Qt;){const Rt=Se[Bt++];At.push(Rt);const Et=Rt%B,pn=(Rt-Et)/B;for(const[_n,mn]of[[Et-1,pn],[Et+1,pn],[Et,pn-1],[Et,pn+1]]){if(_n<=0||_n>=B-1||mn<=0||mn>=B-1)continue;const en=mn*B+_n;!oe[en]&&!K[en]&&!Be[en]&&(Be[en]=le,Se[Qt++]=en)}}At.length>se.length&&(se=At)}if(se.length<25)return null;const Q=[];for(let Ce=0;Ce<B;Ce++)for(let Ze=0;Ze<B;Ze++)K[Ce*B+Ze]&&Q.push([Ze,Ce]);let ue=-1,N=0,Fe=0;for(const Ce of se){const Ze=Ce%B,ot=(Ce-Ze)/B;let At=1/0;for(let Bt=0;Bt<Q.length;Bt++){const Qt=Ze-Q[Bt][0],Rt=ot-Q[Bt][1],Et=Qt*Qt+Rt*Rt;Et<At&&(At=Et)}At>ue&&(ue=At,N=Ze,Fe=ot)}const xe=Math.sqrt(ue)*O;if(xe<3.5)return null;let Ue=z+N*O,ce=X+Fe*O;const D=new L,w=[0,0,0];w[p.uIdx]=Ue,w[p.vIdx]=ce,w[p.boreIdx]=M-5,D.set(w[0],w[1],w[2]);const G=new bn({side:vt}),ee=new ct(i,G);ee.updateMatrixWorld(!0);const ne=new Ns(D,p.boreVec.clone()).intersectObject(ee,!1);if(G.dispose(),ne.length>0)return null;const Me=36,pe=new Float64Array(Me).fill(1/0),Ne=new Float64Array(Me),Ge=new Float64Array(Me),he=Math.max(.4,v*.28);for(let Ce=0;Ce<r.count;Ce++){const Ze=c(Ce,p.boreIdx);if(Math.abs(Ze-R)>he)continue;const ot=c(Ce,p.uIdx),At=c(Ce,p.vIdx),Bt=Math.hypot(ot-Ue,At-ce);if(Bt<xe*.55||Bt>xe*1.45)continue;const Qt=Math.atan2(At-ce,ot-Ue),Rt=Math.floor((Qt+Math.PI)/(2*Math.PI)*Me)%Me;Bt<pe[Rt]&&(pe[Rt]=Bt,Ne[Rt]=ot,Ge[Rt]=At)}const me=[];let De=0,Ie=0,we=0;for(let Ce=0;Ce<Me;Ce++)if(Number.isFinite(pe[Ce])){me.push(pe[Ce]);const Ze=(Ce+Me/2)%Me;Number.isFinite(pe[Ze])&&(De+=.5*(Ne[Ce]+Ne[Ze]),Ie+=.5*(Ge[Ce]+Ge[Ze]),we++)}we>=8&&(Ue=De/we,ce=Ie/we);const $e=[];for(let Ce=0;Ce<Me;Ce++)Number.isFinite(pe[Ce])&&$e.push(Math.hypot(Ne[Ce]-Ue,Ge[Ce]-ce));$e.sort((Ce,Ze)=>Ce-Ze);const H=$e.length>=8?$e[Math.floor($e.length*.5)]:xe,_e=se.length*O*O,ge=Math.PI*H*H,Ae=Math.min(_e,ge)/Math.max(_e,ge,1e-4),de=new L,te=[0,0,0];te[p.uIdx]=Ue,te[p.vIdx]=ce,te[p.boreIdx]=R,de.set(te[0],te[1],te[2]);const Le=H*2,Ye=Le>=10&&Le<=28?1.25:.7,dt=v<=Math.min(E,U)*1.05?1.2:.75,at=Ae*Ye*dt*Math.min(1,me.length/24);return{detected:!0,boreAxis:g,basis:p,center:de,centerU:Ue,centerV:ce,midW:R,spanW:v,innerRadiusMm:H,innerDiameterMm:Le,circularity:Ae,score:at}}let f=null;for(const g of s){const p=h(g);p&&(!f||p.score>f.score)&&(f=p)}if(f)return f;const u=s[0],l=Ih(u),d=t.getCenter(new L),m=n[l.boreIdx],x=Math.max(5,Math.min(n[l.uIdx],n[l.vIdx])*.36);return{detected:!1,boreAxis:u,basis:l,center:d,centerU:[d.x,d.y,d.z][l.uIdx],centerV:[d.x,d.y,d.z][l.vIdx],midW:[d.x,d.y,d.z][l.boreIdx],spanW:m,innerRadiusMm:x,innerDiameterMm:x*2,circularity:0,score:0}}function _g(i,e,t={}){const{targetInnerDiamMm:n=e.innerDiameterMm,widthScalePct:s=100,wallDeltaMm:r=0,bottomTaperPct:a=0,comfortFitMm:o=0,draftDeg:c=0,flipTopBottom:h=!1}=t,f=i.clone(),u=f.getAttribute("position"),{basis:l,centerU:d,centerV:m,midW:x,spanW:g,innerRadiusMm:p}=e,M=Math.max(4,n*.5),S=M-p,b=bs(s/100,.4,2.5),T=bs(a/100,0,.55),y=Math.tan(bs(c,0,12)*Math.PI/180),C=Math.max(.5,g*.5),v=h?-1:1;if(Math.abs(S)<1e-4&&Math.abs(b-1)<1e-4&&Math.abs(r)<1e-4&&T<1e-4&&o<1e-4&&y<1e-5)return f.userData.boreCenter=e.center.clone(),f.userData.boreRadius=e.innerRadiusMm,f;const U=[0,0,0];for(let F=0;F<u.count;F++){U[0]=u.getX(F),U[1]=u.getY(F),U[2]=u.getZ(F);const O=U[l.uIdx]-d,z=U[l.vIdx]-m,X=U[l.boreIdx]-x,Y=Math.hypot(O,z),Z=Y>1e-6?1/Y:0,K=O*Z,ae=z*Z;let fe=Y+S;if(Math.abs(r)>1e-4){const j=_o(p+.15,p+1.35,Y);fe+=r*j}let ke=X*b;if(T>1e-4){const j=.5*(1+ae*v),ie=1-T+T*Math.pow(j,1.25);ke*=ie}const Xe=bs(Math.abs(X)/C,0,1);if(o>1e-4){const j=_o(p+1.15,p+.12,Y);fe+=o*Math.pow(Xe,2)*j}if(y>1e-5){const j=Math.abs(ke),ie=Math.min(j*y,.85),oe=_o(p+.35,p+1.4,Y),Se=1-oe;fe+=ie*(.55*Se-.9*oe)}fe=Math.max(.5,fe),U[l.uIdx]=d+fe*K,U[l.vIdx]=m+fe*ae,U[l.boreIdx]=x+ke,u.setXYZ(F,U[0],U[1],U[2])}u.needsUpdate=!0,f.computeBoundingBox();const R=f.boundingBox,B=.5*(R.min.x+R.max.x),k=.5*(R.min.y+R.max.y),I=R.min.z;return f.translate(-B,-k,-I),f.computeBoundingBox(),f.computeBoundingSphere(),f.computeVertexNormals(),f.userData.boreCenter=new L(e.center.x-B,e.center.y-k,e.center.z-I),f.userData.boreRadius=M,f}function Pa(i,e){i.computeBoundingBox();const t=i.boundingBox,n=i.getAttribute("position"),s=u=>{const l=Math.abs(u.x),d=Math.abs(u.y),m=Math.abs(u.z);return m>=l&&m>=d?u.z>=0?"+Z":"-Z":d>=l&&d>=m?u.y>=0?"+Y":"-Y":u.x>=0?"+X":"-X"};if(e&&e.detected){const{basis:u,centerU:l,centerV:d}=e,m=36,x=new Float64Array(m).fill(0),g=[0,0,0];for(let b=0;b<n.count;b++){g[0]=n.getX(b),g[1]=n.getY(b),g[2]=n.getZ(b);const T=g[u.uIdx]-l,y=g[u.vIdx]-d,C=Math.hypot(T,y),v=Math.atan2(y,T),E=Math.floor((v+Math.PI)/(2*Math.PI)*m)%m;C>x[E]&&(x[E]=C)}const p=[];let M=0,S=0;for(let b=0;b<m;b++)x[b]>0&&(p.push(x[b]),x[b]>S&&(S=x[b],M=b));if(p.length>=12){p.sort((y,C)=>y-C);const b=p[Math.floor(p.length*.4)],T=S-b;if(T>=6.8){const y=(M+.5)/m*2*Math.PI-Math.PI,C=Math.cos(y),v=Math.sin(y),E=b+Math.max(2,T*.25),U=b+T*.72;let R=1/0,B=-1/0,k=0;for(let F=0;F<n.count;F++){g[0]=n.getX(F),g[1]=n.getY(F),g[2]=n.getZ(F);const O=g[u.uIdx]-l,z=g[u.vIdx]-d,X=O*C+z*v;if(X>=E&&X<=U){const Y=-O*v+z*C;Y<R&&(R=Y),Y>B&&(B=Y),k++}}const I=k>=6?B-R:1/0;if(k>=6&&I<b*1.55){const F=new L().addScaledVector(u.uVec,C).addScaledVector(u.vVec,v).normalize();return{detected:!0,lengthMm:T,side:s(F),reason:`Stalk extending ~${T.toFixed(1)} mm on ${s(F)}`}}}}return{detected:!1,lengthMm:0,side:null,reason:null}}const r=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z],a=[0,1,2].sort((u,l)=>r[l]-r[u]),o=a[0],c=a[1],h=r[o],f=r[c];if(h>=26&&f>=10){const l=[t.min.x,t.min.y,t.min.z][o],d=new Float64Array(24).fill(1/0),m=new Float64Array(24).fill(-1/0),x=[0,0,0];for(let T=0;T<n.count;T++){x[0]=n.getX(T),x[1]=n.getY(T),x[2]=n.getZ(T);const y=bs(Math.floor((x[o]-l)/h*24),0,23),C=x[c];C<d[y]&&(d[y]=C),C>m[y]&&(m[y]=C)}const g=Array.from({length:24},(T,y)=>Number.isFinite(d[y])?m[y]-d[y]:0),p=h/24,M=T=>{const y=Math.floor(12),C=[];for(let O=0;O<y;O++){const z=T?O:23-O;C.push(g[z])}const v=C[0],E=C[1];let U=-1,R=1/0;for(let O=2;O<Math.min(C.length,10);O++){const z=C[O];z>.5&&z<R&&(R=z,U=O)}let B=0,k=0;for(let O=0;O<C.length;O++){const z=C[O];if(z<f*.45&&z>.5)k++,B=O+1;else if(O<=4&&z<f*.72)B=O+1;else break}const I=B*p;if(U>=2&&R<f*.44&&v>=E*.92&&v>R*1.18&&I>=8.5&&k>=2||I>=11.5&&k>=5){const O=new L;return O.setComponent(o,T?-1:1),{detected:!0,lengthMm:I,side:s(O),reason:`Stalk extending ~${I.toFixed(1)} mm on ${s(O)}`}}return null},S=M(!0);if(S)return S;const b=M(!1);if(b)return b}return{detected:!1,lengthMm:0,side:null,reason:null}}class vg extends Ta{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new gu(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},n,s)}parse(e){function t(h){const f=new DataView(h),u=32/8*3+32/8*3*3+16/8,l=f.getUint32(80,!0);if(80+32/8+l*u===f.byteLength)return!0;const m=[115,111,108,105,100];for(let x=0;x<5;x++)if(n(m,f,x))return!1;return!0}function n(h,f,u){for(let l=0,d=h.length;l<d;l++)if(h[l]!==f.getUint8(u+l))return!1;return!0}function s(h){const f=new DataView(h),u=f.getUint32(80,!0);let l,d,m,x=!1,g,p,M,S,b;for(let R=0;R<70;R++)f.getUint32(R,!1)==1129270351&&f.getUint8(R+4)==82&&f.getUint8(R+5)==61&&(x=!0,g=new Float32Array(u*3*3),p=f.getUint8(R+6)/255,M=f.getUint8(R+7)/255,S=f.getUint8(R+8)/255,b=f.getUint8(R+9)/255);const T=84,y=50,C=new bt,v=new Float32Array(u*3*3),E=new Float32Array(u*3*3),U=new tt;for(let R=0;R<u;R++){const B=T+R*y,k=f.getFloat32(B,!0),I=f.getFloat32(B+4,!0),F=f.getFloat32(B+8,!0);if(x){const O=f.getUint16(B+48,!0);(O&32768)===0?(l=(O&31)/31,d=(O>>5&31)/31,m=(O>>10&31)/31):(l=p,d=M,m=S)}for(let O=1;O<=3;O++){const z=B+O*12,X=R*3*3+(O-1)*3;v[X]=f.getFloat32(z,!0),v[X+1]=f.getFloat32(z+4,!0),v[X+2]=f.getFloat32(z+8,!0),E[X]=k,E[X+1]=I,E[X+2]=F,x&&(U.setRGB(l,d,m,hn),g[X]=U.r,g[X+1]=U.g,g[X+2]=U.b)}}return C.setAttribute("position",new Dt(v,3)),C.setAttribute("normal",new Dt(E,3)),x&&(C.setAttribute("color",new Dt(g,3)),C.hasColors=!0,C.alpha=b),C}function r(h){const f=new bt,u=/solid([\s\S]*?)endsolid/g,l=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/;let m=0;const x=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+x+x+x,"g"),p=new RegExp("normal"+x+x+x,"g"),M=[],S=[],b=[],T=new L;let y,C=0,v=0,E=0;for(;(y=u.exec(h))!==null;){v=E;const U=y[0],R=(y=d.exec(U))!==null?y[1]:"";for(b.push(R);(y=l.exec(U))!==null;){let I=0,F=0;const O=y[0];for(;(y=p.exec(O))!==null;)T.x=parseFloat(y[1]),T.y=parseFloat(y[2]),T.z=parseFloat(y[3]),F++;for(;(y=g.exec(O))!==null;)M.push(parseFloat(y[1]),parseFloat(y[2]),parseFloat(y[3])),S.push(T.x,T.y,T.z),I++,E++;F!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),I!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}const B=v,k=E-v;f.userData.groupNames=b,f.addGroup(B,k,C),C++}return f.setAttribute("position",new gt(M,3)),f.setAttribute("normal",new gt(S,3)),f}function a(h){return typeof h!="string"?new TextDecoder().decode(h):h}function o(h){if(typeof h=="string"){const f=new Uint8Array(h.length);for(let u=0;u<h.length;u++)f[u]=h.charCodeAt(u)&255;return f.buffer||f}else return h}const c=o(e);return t(c)?s(c):r(a(e))}}const Mg=new vg;function Sg(i){const e=Mg.parse(i);e.computeBoundingBox();const t=e.boundingBox,n=.5*(t.min.x+t.max.x),s=.5*(t.min.y+t.max.y),r=t.min.z;return e.translate(-n,-s,-r),e.computeBoundingBox(),e.computeBoundingSphere(),e.getAttribute("normal")||e.computeVertexNormals(),e}function yg(i,e=1){const t=i.getAttribute("position"),n=i.getIndex(),s=n?n.count/3:t.count/3,r=new L,a=new L,o=new L,c=new L,h=new L;let f=0,u=0;for(let M=0;M<s;M++){const S=n?n.getX(M*3):M*3,b=n?n.getX(M*3+1):M*3+1,T=n?n.getX(M*3+2):M*3+2;r.fromBufferAttribute(t,S).multiplyScalar(e),a.fromBufferAttribute(t,b).multiplyScalar(e),o.fromBufferAttribute(t,T).multiplyScalar(e),c.crossVectors(a,o),f+=r.dot(c)/6,h.subVectors(a,r),c.subVectors(o,r),u+=.5*h.cross(c).length()}i.computeBoundingBox();const l=i.boundingBox,d=(l.max.x-l.min.x)*e,m=(l.max.y-l.min.y)*e,x=(l.max.z-l.min.z)*e,g=Math.abs(f),p=g/1e3;return{triangleCount:Math.round(s),signedVolumeMm3:f,volumeMm3:g,volumeCm3:p,surfaceAreaMm2:u,sizeX:d,sizeY:m,sizeZ:x,invertedNormals:f<0}}function _l(i,e={}){const{pullAxis:t="z",partingCoord:n=null,singleSided:s=!1,toleranceDeg:r=1.2}=e;i.computeBoundingBox();const a=i.boundingBox,o=t==="x"?0:t==="y"?1:2,c=[a.min.x,a.min.y,a.min.z][o],h=[a.max.x,a.max.y,a.max.z][o],f=n!==null?n:s?c:.5*(c+h),u=i.getAttribute("position"),l=i.getIndex(),d=Math.floor(l?l.count/3:u.count/3),m=new L,x=new L,g=new L,p=new L,M=new L,S=new L,b=-Math.sin(r*Math.PI/180),T=Math.sin(r*Math.PI/180);let y=0,C=0,v=0;for(let E=0;E<d;E++){const U=l?l.getX(E*3):E*3,R=l?l.getX(E*3+1):E*3+1,B=l?l.getX(E*3+2):E*3+2;m.fromBufferAttribute(u,U),x.fromBufferAttribute(u,R),g.fromBufferAttribute(u,B),p.subVectors(x,m),M.subVectors(g,m),S.crossVectors(p,M);const k=.5*S.length();if(k<1e-8)continue;S.normalize();const I=o===0?(m.x+x.x+g.x)/3:o===1?(m.y+x.y+g.y)/3:(m.z+x.z+g.z)/3;if(Math.abs(I-f)<.08)continue;const F=s||I>=f?1:-1,z=(o===0?S.x:o===1?S.y:S.z)*F;y+=k,z<b?C+=k:z<T&&(v+=k)}return{undercutPct:y>0?C/y*100:0,verticalPct:y>0?v/y*100:0,cleanRelease:y>0?C/y<.005:!0}}function _s(i,e={}){const{scale:t=1,headerText:n="Ring Foundry Studio - Sand Casting Pattern (mm)"}=e,s=i.getAttribute("position"),r=i.getIndex(),a=Math.floor(r?r.count/3:s.count/3);i.computeBoundingBox();const o=-i.boundingBox.min.z*t,c=84+a*50,h=new ArrayBuffer(c),f=new DataView(h),l=new TextEncoder().encode(n.slice(0,79));for(let b=0;b<80;b++)f.setUint8(b,b<l.length?l[b]:32);f.setUint32(80,a,!0);const d=new L,m=new L,x=new L,g=new L,p=new L,M=new L;let S=84;for(let b=0;b<a;b++){const T=r?r.getX(b*3):b*3,y=r?r.getX(b*3+1):b*3+1,C=r?r.getX(b*3+2):b*3+2;d.fromBufferAttribute(s,T).multiplyScalar(t),m.fromBufferAttribute(s,y).multiplyScalar(t),x.fromBufferAttribute(s,C).multiplyScalar(t),d.z+=o,m.z+=o,x.z+=o,g.subVectors(m,d),p.subVectors(x,d),M.crossVectors(g,p),M.lengthSq()>1e-18?M.normalize():M.set(0,0,1),f.setFloat32(S,M.x,!0),S+=4,f.setFloat32(S,M.y,!0),S+=4,f.setFloat32(S,M.z,!0),S+=4,f.setFloat32(S,d.x,!0),S+=4,f.setFloat32(S,d.y,!0),S+=4,f.setFloat32(S,d.z,!0),S+=4,f.setFloat32(S,m.x,!0),S+=4,f.setFloat32(S,m.y,!0),S+=4,f.setFloat32(S,m.z,!0),S+=4,f.setFloat32(S,x.x,!0),S+=4,f.setFloat32(S,x.y,!0),S+=4,f.setFloat32(S,x.z,!0),S+=4,f.setUint16(S,0,!0),S+=2}return h}function Qr(i,e){const t=new Blob([i],{type:"application/octet-stream"}),n=URL.createObjectURL(t),s=document.createElement("a");s.href=n,s.download=e,document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(()=>URL.revokeObjectURL(n),1500)}function wg({pullAxis:i=new L(0,0,1),partingPlaneCoord:e=0,minDraftDeg:t=1.5,clippingPlanes:n=[]}={}){return new Dn({clipping:!0,clippingPlanes:n,side:vt,uniforms:{uPullAxis:{value:i.clone().normalize()},uPartingCoord:{value:e},uMinSin:{value:Math.sin(t*Math.PI/180)},uLightDir1:{value:new L(.55,.75,.35).normalize()},uLightDir2:{value:new L(-.6,-.3,.7).normalize()}},vertexShader:`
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
    `})}const Li={bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5},ps={widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4},Lu={bell:"Flared trumpet pouring cup, waisted neck, and curved oval gate hugging the shank (matches jeweler casting sprues).",cone:"Classic straight conical taper from pouring cup to ring shank — fast and simple to pack.",cylinder:"Non-tapered solid straight cylinder sprue — uniform diameter end-to-end.",fan:"Thin wide fishtail ribbon gate — feeds wide bands evenly and files off cleanly.",ybranch:"Shared pouring cup splitting into two angled feeder arms — great for heavy signet rings."},A={mode:"creator",creator:{useCustomDiameter:!1,usSize:9,customDiameterMm:18.95,alloyId:"silver925",shrinkagePct:1.8,profile:"comfort",bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5,signetShape:"oval",signetFaceWidthMm:12,signetTopThicknessMm:4.4,signetText:"",signetFont:"bookman",signetTextScalePct:62,signetTextHeightMm:.75,signetTextRotationDeg:0,patternMode:"full",printOrientation:"flat",includeSprue:!1,includeVents:!1,sprueStyle:"cylinder",sprueDiameterMm:2,sprueLengthMm:14},pendant:{shape:"coin",letterChar:"A",letterFont:"bookman",letterBailLayout:"auto",letterBailOffsetPct:0,profile:"flat_bevel",bailStyle:"solid_tab",bailHoleDiamMm:3.6,bailRotate90:!1,widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4,alloyId:"silver925",shrinkagePct:1.8,includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueDiameterMm:2,sprueLengthMm:14,printOrientation:"flat",includeVents:!1},flask:{shape:"rect",lengthIn:4.25,widthIn:2.75,diameterIn:2.5,rotated:!1,safeMarginMm:12,showFlask:!0},viewer:{files:[],activeFileId:null,scaleMode:"deform",scaleFactor:1,deform:{forcedBoreAxis:"auto",showBoreGuide:!0,sizeTouched:!1,targetUsSize:9,shrinkPct:0,widthScalePct:100,wallDeltaMm:0,bottomTaperPct:0,flipTopBottom:!1,comfortFitMm:0,draftDeg:0},includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueSide:"-y",sprueDiameterMm:2,sprueLengthMm:14,sprueEmbedMm:1.2,standOnSprueBase:!0,includeVents:!1,clipAxis:"off",clipFraction:.5,caliperActive:!1,caliperPoints:[],lastCaliperMm:null},viewport:{materialPreset:"flat",pullAxis:"z",wireframe:!1,showPartingPlane:!1,showGrid:!0}},V=i=>document.getElementById(i),_={workspace:V("workspace"),mobileExpand3dBtn:V("mobile-expand-3d-btn"),mobileDrawerTabs:V("mobile-drawer-tabs"),tabCreator:V("tab-creator"),tabPendant:V("tab-pendant"),tabViewer:V("tab-viewer"),loadedCountBadge:V("loaded-count-badge"),panelCreator:V("panel-creator"),panelPendant:V("panel-pendant"),panelViewer:V("panel-viewer"),globalStlInput:V("global-stl-input"),viewerStlInput:V("viewer-stl-input"),emptyStlInput:V("empty-stl-input"),headerExportBtn:V("header-export-btn"),customDiamToggle:V("custom-diam-toggle"),usSizeControls:V("us-size-controls"),customDiamControls:V("custom-diam-controls"),usSizeSlider:V("us-size-slider"),usSizeReadout:V("us-size-readout"),customDiamInput:V("custom-diam-input"),convDiam:V("conv-diam"),convEu:V("conv-eu"),convUk:V("conv-uk"),printedDiamBadge:V("printed-diam-badge"),alloyPreset:V("alloy-preset"),shrinkageSlider:V("shrinkage-slider"),shrinkageReadout:V("shrinkage-readout"),alloyNote:V("alloy-note"),profileGrid:V("profile-grid"),profileDesc:V("profile-desc"),signetOptions:V("signet-options"),signetShapeGrid:V("signet-shape-grid"),signetShapeDesc:V("signet-shape-desc"),signetFaceWidth:V("signet-face-width"),signetFaceWidthVal:V("signet-face-width-val"),signetTopThick:V("signet-top-thick"),signetTopThickVal:V("signet-top-thick-val"),signetTextInput:V("signet-text-input"),signetTextClear:V("signet-text-clear"),signetTextControls:V("signet-text-controls"),signetFontSelect:V("signet-font-select"),signetTextScale:V("signet-text-scale"),signetTextScaleVal:V("signet-text-scale-val"),signetTextHeight:V("signet-text-height"),signetTextHeightVal:V("signet-text-height-val"),signetTextRotGroup:V("signet-text-rot-group"),bandWidth:V("band-width"),bandWidthVal:V("band-width-val"),bottomTaper:V("bottom-taper"),bottomTaperVal:V("bottom-taper-val"),wallThick:V("wall-thick"),wallThickVal:V("wall-thick-val"),thinWallWarn:V("thin-wall-warn"),comfortFit:V("comfort-fit"),comfortFitVal:V("comfort-fit-val"),edgeRound:V("edge-round"),edgeRoundVal:V("edge-round-val"),draftAngle:V("draft-angle"),draftAngleVal:V("draft-angle-val"),resetDimsBtn:V("reset-dims-btn"),patternModeGroup:V("pattern-mode-group"),splitModeHint:V("split-mode-hint"),orientationGroup:V("orientation-group"),orientationHint:V("orientation-hint"),includeSprue:V("include-sprue"),includeVents:V("include-vents"),sprueOptions:V("sprue-options"),creatorSprueStyle:V("creator-sprue-style"),creatorSprueDesc:V("creator-sprue-desc"),sprueDiam:V("sprue-diam"),sprueDiamVal:V("sprue-diam-val"),sprueLen:V("sprue-len"),sprueLenVal:V("sprue-len-val"),creatorExportBtn:V("creator-export-btn"),sendToViewerBtn:V("send-to-viewer-btn"),exportFilenamePreview:V("export-filename-preview"),pendantShapeGrid:V("pendant-shape-grid"),pendantShapeDesc:V("pendant-shape-desc"),pendantLetterOptions:V("pendant-letter-options"),pendantLetterInput:V("pendant-letter-input"),pendantLetterFont:V("pendant-letter-font"),pendantLetterBailLayout:V("pendant-letter-bail-layout"),pendantLetterNudgeWrap:V("pendant-letter-nudge-wrap"),pendantLetterNudge:V("pendant-letter-nudge"),pendantLetterNudgeVal:V("pendant-letter-nudge-val"),pendantBalanceNote:V("pendant-balance-note"),pendantProfileGrid:V("pendant-profile-grid"),pendantProfileDesc:V("pendant-profile-desc"),pendantReliefSection:V("pendant-relief-section"),pendantBailCard:V("pendant-bail-card"),pendantBailGroup:V("pendant-bail-group"),pendantBailDesc:V("pendant-bail-desc"),pendantBailSizeWrap:V("pendant-bail-size-wrap"),pendantBailHole:V("pendant-bail-hole"),pendantBailHoleVal:V("pendant-bail-hole-val"),pendantBailRotate90:V("pendant-bail-rotate90"),pendantResetDimsBtn:V("pendant-reset-dims-btn"),pendantWidth:V("pendant-width"),pendantWidthVal:V("pendant-width-val"),pendantHeight:V("pendant-height"),pendantHeightVal:V("pendant-height-val"),pendantThick:V("pendant-thick"),pendantThickVal:V("pendant-thick-val"),pendantThinWarn:V("pendant-thin-warn"),pendantBevel:V("pendant-bevel"),pendantBevelVal:V("pendant-bevel-val"),pendantDraft:V("pendant-draft"),pendantDraftVal:V("pendant-draft-val"),pendantAlloyPreset:V("pendant-alloy-preset"),pendantShrinkSlider:V("pendant-shrink-slider"),pendantShrinkVal:V("pendant-shrink-val"),pendantIncludeSprue:V("pendant-include-sprue"),pendantSprueOptions:V("pendant-sprue-options"),pendantSprueStyle:V("pendant-sprue-style"),pendantSprueDiam:V("pendant-sprue-diam"),pendantSprueDiamVal:V("pendant-sprue-diam-val"),pendantSprueLen:V("pendant-sprue-len"),pendantSprueLenVal:V("pendant-sprue-len-val"),pendantSprueUpright:V("pendant-sprue-upright"),pendantIncludeVents:V("pendant-include-vents"),pendantExportBtn:V("pendant-export-btn"),pendantToViewerBtn:V("pendant-to-viewer-btn"),pendantFilenamePreview:V("pendant-filename-preview"),stlDropBox:V("stl-drop-box"),stlFileList:V("stl-file-list"),caliperToggleBtn:V("caliper-toggle-btn"),caliperResult:V("caliper-result"),caliperDistMm:V("caliper-dist-mm"),caliperUsSize:V("caliper-us-size"),caliperClearBtn:V("caliper-clear-btn"),caliperBanner:V("caliper-banner"),clipAxisGroup:V("clip-axis-group"),clipSliderWrap:V("clip-slider-wrap"),clipSlider:V("clip-slider"),clipVal:V("clip-val"),viewerRotateGroup:V("viewer-rotate-group"),viewerLayFlatBtn:V("viewer-lay-flat-btn"),viewerStandUpBtn:V("viewer-stand-up-btn"),viewerResetAdjBtn:V("viewer-reset-adj-btn"),scaleModeGroup:V("scale-mode-group"),scaleDeformPanel:V("scale-deform-panel"),scalePercentPanel:V("scale-percent-panel"),boreDetectedVal:V("bore-detected-val"),boreAxisGroup:V("bore-axis-group"),showBoreGuide:V("show-bore-guide"),deformUsSize:V("deform-us-size"),deformUsVal:V("deform-us-val"),deformShrinkPct:V("deform-shrink-pct"),deformShrinkVal:V("deform-shrink-val"),deformWidthPct:V("deform-width-pct"),deformWidthVal:V("deform-width-val"),deformWallMm:V("deform-wall-mm"),deformWallVal:V("deform-wall-val"),deformTaperPct:V("deform-taper-pct"),deformTaperVal:V("deform-taper-val"),deformFlipTop:V("deform-flip-top"),deformComfortMm:V("deform-comfort-mm"),deformComfortVal:V("deform-comfort-val"),deformDraftDeg:V("deform-draft-deg"),deformDraftVal:V("deform-draft-val"),viewerScaleSlider:V("viewer-scale-slider"),viewerScaleVal:V("viewer-scale-val"),viewerSprueDetectedBanner:V("viewer-sprue-detected-banner"),viewerSprueDetectedMsg:V("viewer-sprue-detected-msg"),viewerSprueOverride:V("viewer-sprue-override"),viewerSprueToggleRow:V("viewer-sprue-toggle-row"),viewerIncludeSprue:V("viewer-include-sprue"),viewerSprueOptions:V("viewer-sprue-options"),viewerSprueStyle:V("viewer-sprue-style"),viewerSprueDesc:V("viewer-sprue-desc"),viewerSprueSideGroup:V("viewer-sprue-side-group"),viewerSprueDiam:V("viewer-sprue-diam"),viewerSprueDiamVal:V("viewer-sprue-diam-val"),viewerSprueLen:V("viewer-sprue-len"),viewerSprueLenVal:V("viewer-sprue-len-val"),viewerSprueEmbed:V("viewer-sprue-embed"),viewerSprueEmbedVal:V("viewer-sprue-embed-val"),viewerStandOnSprue:V("viewer-stand-on-sprue"),viewerIncludeVents:V("viewer-include-vents"),viewerExportBtn:V("viewer-export-btn"),viewportWrap:V("viewport-wrap"),viewport:V("viewport"),navLegend:V("nav-legend"),navLegendText:V("nav-legend-text"),navLegendClose:V("nav-legend-close"),qnavZoomIn:V("qnav-zoom-in"),qnavZoomOut:V("qnav-zoom-out"),qnavCenter:V("qnav-center"),qnavSpin:V("qnav-spin"),qnavHelp:V("qnav-help"),dragOverlay:V("drag-overlay"),draftLegend:V("draft-legend"),pullAxisGroup:V("pull-axis-group"),viewerEmptyState:V("viewer-empty-state"),loadPatternIntoViewer:V("load-pattern-into-viewer"),materialGroup:V("material-group"),toggleWireframe:V("toggle-wireframe"),toggleParting:V("toggle-parting"),toggleFlask:V("toggle-flask"),toggleGrid:V("toggle-grid"),cameraGroup:V("camera-group"),noSprueModal:V("nosprue-modal"),noSprueAddBtn:V("nosprue-add-btn"),noSprueExportAnywayBtn:V("nosprue-export-anyway-btn"),noSprueCancelBtn:V("nosprue-cancel-btn"),channelSwitchModal:V("channel-switch-modal"),channelCancelBtn:V("channel-cancel-btn"),flaskFitBadge:V("flask-fit-badge"),flaskShapeGroup:V("flask-shape-group"),flaskRectInputs:V("flask-rect-inputs"),flaskRoundInputs:V("flask-round-inputs"),flaskLenIn:V("flask-len-in"),flaskWidIn:V("flask-wid-in"),flaskDiamIn:V("flask-diam-in"),flaskDiamMmVal:V("flask-diam-mm-val"),flaskMmReadout:V("flask-mm-readout"),flaskRotateBtn:V("flask-rotate-btn"),activeSourceBadge:V("active-source-badge"),statX:V("stat-x"),statY:V("stat-y"),statZ:V("stat-z"),statVol:V("stat-vol"),statTris:V("stat-tris"),statNormals:V("stat-normals"),weightNote:V("weight-note"),weightPieceCol:V("weight-piece-col"),weightTbody:V("weight-tbody"),foundryChecklist:V("foundry-checklist")},xn=new tu,Ot=new un(40,1,.1,2e3);Ot.position.set(34,30,38);const Jt=new a3({antialias:!0,alpha:!0});Jt.setPixelRatio(Math.min(window.devicePixelRatio,2));Jt.toneMapping=yl;Jt.toneMappingExposure=1.15;Jt.localClippingEnabled=!0;_.viewport.appendChild(Jt.domElement);const Eg=new gl(Jt),Fh=Eg.fromScene(new M3,.04).texture;xn.environment=null;const la=new rp(14477045,2501690,.45);xn.add(la);const lr=new Xl(16774890,1.85);lr.position.set(45,70,50);xn.add(lr);const cr=new Xl(12177653,.85);cr.position.set(-55,25,-40);xn.add(cr);const hr=new Xl(16172924,.65);hr.position.set(0,-35,-50);xn.add(hr);const Zl=()=>window.matchMedia("(max-width: 900px)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0,it=new l3(Ot,Jt.domElement);it.enableDamping=!0;it.dampingFactor=.08;it.rotateSpeed=Zl()?.72:.9;it.zoomSpeed=.95;it.panSpeed=.85;it.enablePan=!Zl();it.zoomToCursor=!1;it.minDistance=8;it.maxDistance=400;it.autoRotate=!1;it.autoRotateSpeed=2;it.touches={ONE:bi.ROTATE,TWO:bi.DOLLY_PAN};it.target.set(0,3,0);let ba=!1;function ir(){const i=A.viewport.materialPreset==="draft",e=!ba&&!i,t=Zl();it.enablePan=!t,it.rotateSpeed=t?.72:.9,_.navLegend.classList.toggle("hidden",!e),_.qnavHelp.classList.toggle("hidden",!ba||i),_.navLegendText.textContent=t?"1-finger: Rotate · 2-finger pinch: Zoom · Double-tap: Center":"Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Double-click: Center"}const jl=new ti,Tg=new _u(140,14,4937064,2633533),Du=new _u(140,140,2106931,1843242);Du.position.y=-.02;jl.add(Tg,Du);xn.add(jl);const Bs=new ti;Bs.rotation.x=-Math.PI/2;xn.add(Bs);const wn=new ti;Bs.add(wn);function ca(){var f,u;for(;wn.children.length;){const l=wn.children.pop();(f=l.geometry)==null||f.dispose(),(u=l.material)==null||u.dispose()}wn.visible=A.flask.showFlask;const i=A.flask.safeMarginMm,e=A.flask.shape==="round";if(_.flaskRectInputs.classList.toggle("hidden",e),_.flaskRoundInputs.classList.toggle("hidden",!e),_.flaskRotateBtn.classList.toggle("hidden",e),e){const l=Math.max(25,(Number(A.flask.diameterIn)||2.5)*25.4),d=l*.5,m=Math.max(4,d-i),x=(p,M,S,b=!1)=>{const y=[];for(let U=0;U<=96;U++){const R=U/96*Math.PI*2;y.push(new L(Math.cos(R)*p,Math.sin(R)*p,M))}const C=new bt().setFromPoints(y),v=b?new Vc({color:S,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Gi({color:S,transparent:!0,opacity:.92}),E=new mr(C,v);return b&&E.computeLineDistances(),E};wn.add(x(d,.12,15051084,!1)),wn.add(x(m,.14,3458939,!0));const g=new ct(new Bl(m,72),new bn({color:3458939,transparent:!0,opacity:.04,side:vt,depthWrite:!1}));g.position.z=.06,wn.add(g),_.flaskDiamMmVal.textContent=`${l.toFixed(1)} mm`,_.flaskMmReadout.textContent=`Ø ${l.toFixed(1)} mm (safe Ø ${(m*2).toFixed(1)} mm)`;return}const t=Math.max(25,(Number(A.flask.lengthIn)||4.25)*25.4),n=Math.max(25,(Number(A.flask.widthIn)||2.75)*25.4),s=A.flask.rotated?t:n,r=A.flask.rotated?n:t,a=(l,d,m,x,g=!1)=>{const p=l*.5,M=d*.5,S=[new L(-p,-M,m),new L(p,-M,m),new L(p,M,m),new L(-p,M,m),new L(-p,-M,m)],b=new bt().setFromPoints(S),T=g?new Vc({color:x,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Gi({color:x,transparent:!0,opacity:.92}),y=new mr(b,T);return g&&y.computeLineDistances(),y};wn.add(a(s,r,.12,15051084,!1));const o=Math.max(4,s-i*2),c=Math.max(4,r-i*2);wn.add(a(o,c,.14,3458939,!0));const h=new ct(new Us(o,c),new bn({color:3458939,transparent:!0,opacity:.04,side:vt,depthWrite:!1}));h.position.z=.06,wn.add(h),_.flaskMmReadout.textContent=`${s.toFixed(1)} × ${r.toFixed(1)} mm (${i} mm safe wall)`}const nn=new ti;Bs.add(nn);const ea=new Kn(new L(0,-1,0),1e3),xi=[],Ag=new Us(60,60),Cg=new bn({color:15051084,transparent:!0,opacity:.16,side:vt,depthWrite:!1}),En=new ct(Ag,Cg);En.visible=!1;Bs.add(En);const vr=new ti;xn.add(vr);const Uh={flat:new Jn({color:13358046,metalness:.08,roughness:.62,flatShading:!0,side:vt}),satin:new Jn({color:15002095,metalness:.82,roughness:.36,envMapIntensity:.38,side:vt}),silver:new Jn({color:15265008,metalness:.94,roughness:.17,side:vt}),gold:new Jn({color:15713115,metalness:.95,roughness:.16,side:vt}),bronze:new Jn({color:13207630,metalness:.91,roughness:.23,side:vt}),pla:new Jn({color:5215689,metalness:.06,roughness:.52,side:vt})},_a=wg({pullAxis:new L(0,0,1),partingPlaneCoord:0,minDraftDeg:1.5});let Ts=null,fn=null,vs=null,Qn=null,Wt=null,An=null,mi=null,Tn=null;const gs=new Jn({color:15047500,metalness:.72,roughness:.28,side:vt});function Rg(i){i==="flat"||i==="pla"?(xn.environment=null,la.intensity=.45,lr.intensity=1.85,cr.intensity=.85,hr.intensity=.65):i==="satin"?(xn.environment=Fh,la.intensity=.25,lr.intensity=1.35,cr.intensity=.55,hr.intensity=.45):(xn.environment=Fh,la.intensity=0,lr.intensity=1.35,cr.intensity=.55,hr.intensity=.45);const e=i==="flat";gs.flatShading!==e&&(gs.flatShading=e,gs.metalness=e?.12:.72,gs.roughness=e?.58:.28,gs.needsUpdate=!0)}function Pg(){const i=A.viewport.materialPreset;Rg(i);const e=i==="draft"?_a:Uh[i]||Uh.flat;return e.clippingPlanes=xi,e.needsUpdate=!0,e}function rn(){return A.viewer.files.find(i=>i.id===A.viewer.activeFileId)||null}function Iu(i){const e=A.viewer.deform;return!e.sizeTouched&&e.shrinkPct===0?i.innerDiameterMm:(e.sizeTouched?Yl(e.targetUsSize):i.innerDiameterMm)*yr(e.shrinkPct)}function Mr(){vs&&(vs.dispose(),vs=null);const i=rn();if(!i||A.viewer.scaleMode!=="deform")return;const e=A.viewer.deform,t=Iu(i.boreInfo);vs=_g(i.geometry,i.boreInfo,{targetInnerDiamMm:t,widthScalePct:e.widthScalePct,wallDeltaMm:e.wallDeltaMm,bottomTaperPct:e.bottomTaperPct,comfortFitMm:e.comfortFitMm,draftDeg:e.draftDeg,flipTopBottom:e.flipTopBottom})}function Ms(){if(A.mode==="creator")return{geometry:Ts,scale:1};if(A.mode==="pendant")return{geometry:fn,scale:1};const i=rn();return i?A.viewer.scaleMode==="deform"?(vs||Mr(),{geometry:vs||i.geometry,scale:1}):{geometry:i.geometry,scale:A.viewer.scaleFactor}:{geometry:null,scale:1}}function Mt(i=!1){Wt&&(nn.remove(Wt),Wt=null),An&&(nn.remove(An),An=null),Qn&&(Qn.dispose(),Qn=null),Tn&&(nn.remove(Tn),Tn.geometry.dispose(),Tn.material.dispose(),Tn=null),mi&&(nn.remove(mi),mi.geometry.dispose(),mi.material.dispose(),mi=null),nn.position.set(0,0,0),nn.quaternion.identity();const{geometry:e,scale:t}=Ms();if(_.viewerEmptyState.classList.toggle("hidden",!(A.mode==="viewer"&&!e)),!e){Ss(null,1);return}const n=Pg();if(Wt=new ct(e,n),Wt.scale.setScalar(t),nn.add(Wt),A.mode==="viewer"&&A.viewer.includeSprue){Qn=Pu(e,t,{attachSide:A.viewer.sprueSide,sprueStyle:A.viewer.sprueStyle,sprueDiameterMm:A.viewer.sprueDiameterMm,sprueLengthMm:A.viewer.sprueLengthMm,embedMm:A.viewer.sprueEmbedMm,includeVents:A.viewer.includeVents});const s=A.viewport.materialPreset==="draft"?_a:gs;s.clippingPlanes=xi,s.needsUpdate=!0,An=new ct(Qn,s),nn.add(An),A.viewer.standOnSprueBase&&nn.quaternion.copy($l(A.viewer.sprueSide)),nn.updateMatrixWorld(!0);const r=new ht().copy(Bs.matrixWorld).invert(),a=new Hn;for(const h of[Wt,An]){h.geometry.computeBoundingBox();const f=h.geometry.boundingBox.clone(),u=new ht().multiplyMatrices(r,h.matrixWorld);f.applyMatrix4(u),a.union(f)}const o=.5*(a.min.x+a.max.x),c=.5*(a.min.y+a.max.y);nn.position.set(-o,-c,-a.min.z)}if(A.viewport.wireframe){const s=new bn({color:724242,wireframe:!0,transparent:!0,opacity:.35,clippingPlanes:xi});Tn=new ct(e.clone(),s),Tn.scale.setScalar(t*1.001),nn.add(Tn)}if(A.mode==="viewer"&&A.viewer.scaleMode==="deform"&&A.viewer.deform.showBoreGuide){const s=rn();if(s!=null&&s.boreInfo){const r=e.userData.boreCenter||s.boreInfo.center,a=e.userData.boreRadius||s.boreInfo.innerRadiusMm,{uVec:o,vVec:c}=s.boreInfo.basis,h=[],f=72;for(let d=0;d<f;d++){const m=d/f*Math.PI*2;h.push(r.clone().addScaledVector(o,Math.cos(m)*a).addScaledVector(c,Math.sin(m)*a))}const u=new bt().setFromPoints(h),l=new Gi({color:s.boreInfo.detected?3458939:15772984,transparent:!0,opacity:.85,depthTest:!1});mi=new ff(u,l),mi.renderOrder=950,nn.add(mi)}}Fu(e,t),vl(),Ss(e,t),i?xs():Uu()}function Fu(i,e){i.computeBoundingBox();const t=i.boundingBox,n=(t.max.x-t.min.x)*e,s=(t.max.y-t.min.y)*e,r=(t.max.z-t.min.z)*e,a=Math.max(n,s,r,24),o=A.viewport.pullAxis;let c=new L(0,0,1),h=0;o==="z"?(c.set(0,0,1),h=A.mode==="creator"&&A.creator.patternMode!=="full"||A.mode==="pendant"&&(A.pendant.shape==="letter"||A.pendant.profile!=="double_sided")?t.min.z:.5*(t.min.z+t.max.z),En.rotation.set(0,0,0),En.position.set(.5*(t.min.x+t.max.x)*e,.5*(t.min.y+t.max.y)*e,h*e)):o==="y"?(c.set(0,1,0),h=.5*(t.min.y+t.max.y),En.rotation.set(Math.PI/2,0,0),En.position.set(.5*(t.min.x+t.max.x)*e,h*e,.5*(t.min.z+t.max.z)*e)):(c.set(1,0,0),h=.5*(t.min.x+t.max.x),En.rotation.set(0,Math.PI/2,0),En.position.set(h*e,.5*(t.min.y+t.max.y)*e,.5*(t.min.z+t.max.z)*e)),En.scale.setScalar(a*1.45/60),En.visible=A.viewport.showPartingPlane,_a.uniforms.uPullAxis.value.copy(c),_a.uniforms.uPartingCoord.value=h}function vl(){if(xi.length=0,A.mode==="viewer"&&A.viewer.clipAxis!=="off"&&Wt){const i=new Hn().setFromObject(Wt),e=A.viewer.clipFraction;if(A.viewer.clipAxis==="z"){const t=ki.lerp(i.min.y,i.max.y,e);ea.set(new L(0,-1,0),t)}else if(A.viewer.clipAxis==="x"){const t=ki.lerp(i.min.x,i.max.x,e);ea.set(new L(-1,0,0),t)}else if(A.viewer.clipAxis==="y"){const t=ki.lerp(i.max.z,i.min.z,e);ea.set(new L(0,0,1),-t)}xi.push(ea)}Wt&&(Wt.material.clippingPlanes=xi,Wt.material.needsUpdate=!0),An&&(An.material.clippingPlanes=xi,An.material.needsUpdate=!0),Tn&&(Tn.material.clippingPlanes=xi,Tn.material.needsUpdate=!0)}function Kl(){if(!Wt)return null;const i=new Hn().setFromObject(Wt);An&&i.expandByObject(An);const e=i.getBoundingSphere(new qi),t=i.getSize(new L),n=i.getCenter(new L);return{worldBox:i,sphere:e,size:t,center:n}}function va(){const i=it.enableDamping;it.enableDamping=!1,it.update(),it.enableDamping=i}function Uu(){const i=Kl();if(!i)return;const e=i.center.clone(),t=Ot.position.clone().sub(it.target);it.target.copy(e),Ot.position.copy(e).add(t),va()}function xs(i="iso"){const e=Kl();if(!e)return;const{sphere:t,size:n,center:s}=e,r=window.matchMedia("(max-width: 900px)").matches,a=Math.max(t.radius,8),o=ki.degToRad(Ot.fov),c=2*Math.atan(Math.tan(o*.5)*Math.max(.4,Ot.aspect)),h=Math.min(o,c)*.5,f=r?2.45:1.75,u=Math.max(24,a/Math.sin(h)*f),l=s.clone();if(it.target.copy(l),i==="top")Ot.position.set(l.x,l.y+u,l.z+.01);else if(i==="front")Ot.position.set(l.x,l.y+Math.max(n.y,8)*.12,l.z+u);else if(i==="side")Ot.position.set(l.x+u,l.y+Math.max(n.y,8)*.12,l.z);else{const d=new L(-.23,.56,.8).normalize();Ot.position.copy(l).addScaledVector(d,u)}va()}function Nh(i){const e=Kl();if(e){const s=Ot.position.clone().sub(it.target),r=ki.clamp(s.length()*i,it.minDistance,it.maxDistance);s.setLength(r),it.target.copy(e.center),Ot.position.copy(e.center).add(s),va();return}const t=Ot.position.clone().sub(it.target),n=ki.clamp(t.length()*i,it.minDistance,it.maxDistance);t.setLength(n),Ot.position.copy(it.target).add(t),va()}function Jl(){return A.creator.useCustomDiameter?Math.max(10,Math.min(32,Number(A.creator.customDiameterMm)||18.95)):Yl(A.creator.usSize)}function Lg(){return Jl()*yr(A.creator.shrinkagePct)}function Ql(){const i=A.creator,e=Jl(),t=i.useCustomDiameter?`${e.toFixed(2)}mm`:`US${i.usSize}`,s={full:"",split_half:"-half",split_pair:"-splitpair",split_crown_shank:"-crown-shank",split_face_lr:"-split-face"}[i.patternMode]||"",r=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"",a=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",o=i.profile==="signet"?String(i.signetText||"").trim().replace(/[^a-zA-Z0-9]/g,""):"",c=o?`-${o}`:"",h=i.profile==="signet"?`-${i.signetShape}`:"";return`ring-${i.profile}${h}${c}-${t}${a}${s}${r}.stl`}function lt(i=!1){const e=A.creator,t=Jl(),n=Lg();e.useCustomDiameter?Sr(t):e.usSize,_.usSizeReadout.textContent=`US ${ga(e.usSize)}`,_.convDiam.textContent=`${t.toFixed(2)} mm`,_.convEu.textContent=`${S3(t).toFixed(1)}`,_.convUk.textContent=y3(t),_.printedDiamBadge.textContent=`Print Ø ${n.toFixed(2)} mm`,_.shrinkageReadout.textContent=`${e.shrinkagePct.toFixed(1)}%`,_.bandWidthVal.textContent=`${e.bandWidthMm.toFixed(2)} mm`;const s=Math.max(1.8,e.bandWidthMm*(1-e.bottomTaperPct/100));_.bottomTaperVal.textContent=e.bottomTaperPct>0?`${e.bottomTaperPct.toFixed(0)}% (${s.toFixed(2)} mm)`:`0% (${e.bandWidthMm.toFixed(2)} mm)`,_.wallThickVal.textContent=`${e.wallThicknessMm.toFixed(1)} mm`,_.thinWallWarn.classList.toggle("hidden",e.wallThicknessMm>=1.5),_.comfortFitVal.textContent=`${e.comfortFitMm.toFixed(2)} mm`,_.edgeRoundVal.textContent=`${e.edgeRoundingMm.toFixed(2)} mm`,_.draftAngleVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,_.signetFaceWidthVal.textContent=`${e.signetFaceWidthMm.toFixed(1)} mm`,_.signetTopThickVal.textContent=`${e.signetTopThicknessMm.toFixed(1)} mm`,_.signetTextControls.classList.toggle("hidden",!String(e.signetText||"").trim()),_.signetTextScaleVal.textContent=`${e.signetTextScalePct.toFixed(0)}%`,_.signetTextHeightVal.textContent=`${e.signetTextHeightMm.toFixed(2)} mm`,_.sprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,_.sprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,_.signetOptions.classList.toggle("hidden",e.profile!=="signet"),_.sprueOptions.classList.toggle("hidden",!e.includeSprue),_.creatorSprueDesc.textContent=Lu[e.sprueStyle]||"",_.exportFilenamePreview.textContent=Ql();const r={full:"1-piece pattern pressed halfway into drag sand, then cope packed on top.",split_half:"Single flat-backed half (Z = 0) — prints support-free on FDM. Print 2 copies for cope & drag.",split_pair:"Both flat-backed side halves on Z = 0 — ready to slice & print with zero supports.",split_crown_shank:"Splits across 3 & 9 o’clock (Y = 0): entire Signet Face & raised letter stay intact facing straight UP on the Crown half!",split_face_lr:"Splits vertically across the face (12 & 6 o’clock, X = 0): Left & Right halves rest flat on their cut faces."};_.splitModeHint.textContent=r[e.patternMode]||r.full;const a=e.patternMode!=="full",o=a?"flat":e.printOrientation;for(const c of _.orientationGroup.querySelectorAll(".seg-btn"))c.classList.toggle("active",c.dataset.orient===o),c.dataset.orient==="upright"&&(c.disabled=a);_.orientationHint.textContent=a?"Split halves always lie flat on their cut faces (Z = 0) for crisp, support-free printing.":o==="upright"?e.includeSprue?"Flat pouring cup end of the sprue sits squarely on the build plate (Z = 0).":"Ring stands upright on the bottom shank (Z = 0).":"Ring lies flat on the build plate (Z = 0).",Ts&&Ts.dispose(),Ts=ug({profile:e.profile,innerDiameterMm:t,shrinkagePct:e.shrinkagePct,bandWidthMm:e.bandWidthMm,bottomTaperPct:e.bottomTaperPct,wallThicknessMm:e.wallThicknessMm,comfortFitMm:e.comfortFitMm,edgeRoundingMm:e.edgeRoundingMm,draftAngleDeg:e.draftAngleDeg,signetFaceWidthMm:Math.max(e.signetFaceWidthMm,e.bandWidthMm+1),signetTopThicknessMm:Math.max(e.signetTopThicknessMm,e.wallThicknessMm+.8),signetShape:e.signetShape,signetText:e.signetText,signetFont:e.signetFont,signetTextScalePct:e.signetTextScalePct,signetTextHeightMm:e.signetTextHeightMm,signetTextRotationDeg:e.signetTextRotationDeg,patternMode:e.patternMode,printOrientation:o,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm}),A.mode==="creator"&&(vi(!a&&o==="upright"?"y":"z"),Mt(i))}function ec(){const i=A.pendant,e=i.bailStyle==="none"?"":`-${i.bailStyle}${i.bailRotate90?"-rot90":""}`,t=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",n=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"",s=i.shape==="letter"?`-${String(i.letterChar||"A").trim().replace(/[^a-zA-Z0-9]/g,"")||"A"}-${i.letterFont}`:`-${i.profile}`;return`pendant-${i.shape}${s}-${i.widthMm.toFixed(0)}x${i.heightMm.toFixed(0)}mm${e}${t}${n}.stl`}function _t(i=!1){var n,s;const e=A.pendant,t=e.shape==="letter";_.pendantLetterOptions.classList.toggle("hidden",!t),_.pendantReliefSection.classList.toggle("hidden",t),_.pendantBailCard.classList.toggle("mt-10",!t),_.pendantLetterNudgeWrap.classList.toggle("hidden",!t||e.letterBailLayout!=="single"),_.pendantLetterNudgeVal.textContent=`${e.letterBailOffsetPct>0?"+":""}${e.letterBailOffsetPct}%`,_.pendantWidthVal.textContent=`${e.widthMm.toFixed(1)} mm`,_.pendantHeightVal.textContent=`${e.heightMm.toFixed(1)} mm`,_.pendantThickVal.textContent=`${e.thicknessMm.toFixed(1)} mm`,_.pendantThinWarn.classList.toggle("hidden",e.thicknessMm>=2),_.pendantBevelVal.textContent=`${e.edgeBevelMm.toFixed(2)} mm`,_.pendantDraftVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,_.pendantBailHoleVal.textContent=`${e.bailHoleDiamMm.toFixed(1)} mm`,_.pendantBailSizeWrap.classList.toggle("hidden",e.bailStyle==="none"),_.pendantBailRotate90.checked=!!e.bailRotate90,_.pendantShrinkVal.textContent=`${e.shrinkagePct.toFixed(1)}%`,_.pendantSprueOptions.classList.toggle("hidden",!e.includeSprue),_.pendantSprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,_.pendantSprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,_.pendantFilenamePreview.textContent=ec(),fn&&fn.dispose(),fn=xg({shape:e.shape,letterChar:e.letterChar,letterFont:e.letterFont,letterBailLayout:e.letterBailLayout,letterBailOffsetPct:e.letterBailOffsetPct,profile:e.profile,bailStyle:e.bailStyle,bailHoleDiamMm:e.bailHoleDiamMm,bailRotate90:e.bailRotate90,widthMm:e.widthMm,heightMm:e.heightMm,thicknessMm:e.thicknessMm,edgeBevelMm:e.edgeBevelMm,draftAngleDeg:e.draftAngleDeg,shrinkagePct:e.shrinkagePct,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm,printOrientation:e.printOrientation}),_.pendantBalanceNote.textContent=((s=(n=fn.userData)==null?void 0:n.balanceInfo)==null?void 0:s.note)||"",A.mode==="pendant"&&(vi(e.includeSprue&&e.printOrientation==="upright"?"y":"z"),Mt(i))}let Dg=1;async function Oh(i){const e=Array.from(i).filter(t=>t.name.toLowerCase().endsWith(".stl"));if(e.length){for(const t of e)try{const n=await t.arrayBuffer();Ma(t.name,n,t.size)}catch(n){console.error("Failed to parse STL:",t.name,n),alert(`Could not read "${t.name}": ${n.message}`)}Fi("viewer")}}function Ma(i,e,t=e.byteLength){const n=Sg(e),s=Ra(n,"auto"),r=Pa(n,s),a=`stl-${Dg++}`;A.viewer.files.push({id:a,name:i,geometry:n,sizeBytes:t,boreInfo:s,existingSprue:r}),A.viewer.activeFileId=a,La(),$i(),tc()}function Ig(i){A.viewer.activeFileId=i,La(),$i(),tc(),A.mode==="viewer"&&Mt(!0)}function Fg(i){var t;const e=A.viewer.files.findIndex(n=>n.id===i);e!==-1&&(A.viewer.files[e].geometry.dispose(),A.viewer.files.splice(e,1),A.viewer.activeFileId===i&&(A.viewer.activeFileId=((t=A.viewer.files[0])==null?void 0:t.id)||null,La(),$i()),tc(),A.mode==="viewer"&&Mt(!0))}function tc(){const i=A.viewer.files.length;_.loadedCountBadge.textContent=String(i),_.loadedCountBadge.classList.toggle("hidden",i===0),_.viewerExportBtn.disabled=!A.viewer.activeFileId,_.stlFileList.innerHTML="";for(const e of A.viewer.files){const t=document.createElement("li");t.className=`file-item${e.id===A.viewer.activeFileId?" active":""}`;const n=document.createElement("div");n.style.minWidth="0";const s=document.createElement("div");s.className="file-item-name",s.textContent=e.name,s.title=e.name;const r=Math.max(1,Math.round(e.sizeBytes/1024)),a=document.createElement("div");a.className="file-item-meta",a.textContent=`${r.toLocaleString()} KB`,n.append(s,a);const o=document.createElement("button");o.type="button",o.className="file-remove-btn",o.title="Remove from list",o.textContent="×",o.addEventListener("click",c=>{c.stopPropagation(),Fg(e.id)}),t.append(n,o),t.addEventListener("click",()=>Ig(e.id)),_.stlFileList.appendChild(t)}}function vi(i){A.viewport.pullAxis=i;for(const e of _.pullAxisGroup.querySelectorAll(".seg-btn"))e.classList.toggle("active",e.dataset.pull===i)}function nc(i){var n;if(!i)return"z";if((n=i.boreInfo)!=null&&n.detected)return i.boreInfo.boreAxis;let e="z",t=1/0;for(const s of["z","y","x"]){const r=_l(i.geometry,{pullAxis:s,singleSided:!1});r.undercutPct<t&&(t=r.undercutPct,e=s)}return e}function vo(i){const e=rn();if(!e)return;i(e.geometry),e.geometry.computeBoundingBox();const t=e.geometry.boundingBox,n=.5*(t.min.x+t.max.x),s=.5*(t.min.y+t.max.y);e.geometry.translate(-n,-s,-t.min.z),e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere(),e.geometry.computeVertexNormals(),e.boreInfo=Ra(e.geometry,"auto"),e.existingSprue=Pa(e.geometry,e.boreInfo),A.viewer.deform.forcedBoreAxis="auto";for(const r of _.boreAxisGroup.querySelectorAll(".seg-btn"))r.classList.toggle("active",r.dataset.baxis==="auto");vi(nc(e)),Sa(),$i(),Mr(),zi(),Mt(!1)}function La(){A.viewer.scaleFactor=1,_.viewerScaleSlider.value="100";const i=rn(),e=A.viewer.deform;if(A.viewer.overrideSprueLock=!1,_.viewerSprueOverride.checked=!1,e.forcedBoreAxis="auto",e.sizeTouched=!1,e.shrinkPct=0,e.widthScalePct=100,e.wallDeltaMm=0,e.bottomTaperPct=0,e.flipTopBottom=!1,e.comfortFitMm=0,e.draftDeg=0,i){i.boreInfo=Ra(i.geometry,"auto"),i.existingSprue=Pa(i.geometry,i.boreInfo),vi(nc(i));const t=Nu(Sr(i.boreInfo.innerDiameterMm));e.targetUsSize=t,_.deformUsSize.value=String(t)}for(const t of _.boreAxisGroup.querySelectorAll(".seg-btn"))t.classList.toggle("active",t.dataset.baxis==="auto");_.deformShrinkPct.value="0",_.deformWidthPct.value="100",_.deformWallMm.value="0",_.deformTaperPct.value="0",_.deformFlipTop.checked=!1,_.deformComfortMm.value="0",_.deformDraftDeg.value="0",Sa(),Mr(),zi()}function Sa(){const i=rn(),e=i==null?void 0:i.existingSprue,t=!!(e!=null&&e.detected),n=t&&!A.viewer.overrideSprueLock;_.viewerSprueDetectedBanner.classList.toggle("hidden",!t),t&&(_.viewerSprueDetectedMsg.textContent=A.viewer.overrideSprueLock?`${e.reason} (manual override enabled).`:`${e.reason} — adding an extra sprue is disabled.`),_.viewerIncludeSprue.disabled=n,_.viewerSprueToggleRow.classList.toggle("disabled",n),n&&(A.viewer.includeSprue=!1,_.viewerIncludeSprue.checked=!1,_.viewerSprueOptions.classList.add("hidden"))}function Nu(i){const e=Math.round(i*4)/4;return Math.max(3,Math.min(15,e))}function zi(){const i=A.viewer.scaleFactor*100;_.viewerScaleVal.textContent=`${i.toFixed(1)}%`;const e=rn(),t=A.viewer.deform;if(!e)_.boreDetectedVal.textContent="—",_.deformUsVal.textContent="—";else{const s=e.boreInfo,r=Sr(s.innerDiameterMm),a=s.boreAxis.toUpperCase();_.boreDetectedVal.textContent=s.detected?`Ø ${s.innerDiameterMm.toFixed(2)} mm · US ${ga(r)} (${a})`:`No bore found (${a} fallback)`,_.boreDetectedVal.style.color=s.detected?"var(--good)":"var(--warn)";const o=Iu(s);!t.sizeTouched&&t.shrinkPct===0?_.deformUsVal.textContent=`Original (${s.innerDiameterMm.toFixed(2)} mm)`:t.sizeTouched?_.deformUsVal.textContent=`US ${ga(t.targetUsSize)} → Ø ${o.toFixed(2)} mm`:_.deformUsVal.textContent=`Ø ${o.toFixed(2)} mm (+${t.shrinkPct.toFixed(1)}%)`}_.deformShrinkVal.textContent=`${t.shrinkPct.toFixed(1)}%`,_.deformWidthVal.textContent=`${t.widthScalePct.toFixed(0)}%`;const n=t.wallDeltaMm>0?"+":"";_.deformWallVal.textContent=`${n}${t.wallDeltaMm.toFixed(2)} mm`,_.deformTaperVal.textContent=`${t.bottomTaperPct.toFixed(0)}%`,_.deformComfortVal.textContent=`${t.comfortFitMm.toFixed(2)} mm`,_.deformDraftVal.textContent=`${t.draftDeg.toFixed(1)}°`}const Bh=new Ns,Mo=new be;let ha=null;function ic(i){A.viewer.caliperActive=i,_.caliperToggleBtn.textContent=i?"Disable Caliper":"Enable Caliper",_.caliperToggleBtn.classList.toggle("btn-primary",i),_.caliperToggleBtn.classList.toggle("btn-secondary",!i),_.caliperBanner.classList.toggle("hidden",!i),_.viewport.style.cursor=i?"crosshair":"default"}function $i(){var i,e;for(A.viewer.caliperPoints=[],A.viewer.lastCaliperMm=null;vr.children.length;){const t=vr.children.pop();(i=t.geometry)==null||i.dispose(),(e=t.material)==null||e.dispose()}_.caliperResult.classList.add("hidden")}function Ug(i){A.viewer.caliperPoints.length>=2&&$i(),A.viewer.caliperPoints.push(i.clone());const e=new Gl(.45,16,16),t=new bn({color:16762967,depthTest:!1}),n=new ct(e,t);if(n.position.copy(i),n.renderOrder=999,vr.add(n),A.viewer.caliperPoints.length===2){const[s,r]=A.viewer.caliperPoints,a=new bt().setFromPoints([s,r]),o=new Gi({color:16762967,depthTest:!1}),c=new mr(a,o);c.renderOrder=998,vr.add(c);const h=s.distanceTo(r);if(A.viewer.lastCaliperMm=h,_.caliperDistMm.textContent=`${h.toFixed(2)} mm`,h>=12.5&&h<=26){const f=Sr(h);_.caliperUsSize.textContent=`US ${ga(f)}`}else _.caliperUsSize.textContent="n/a";_.caliperResult.classList.remove("hidden")}}Jt.domElement.addEventListener("pointerdown",i=>{ha={x:i.clientX,y:i.clientY}});Jt.domElement.addEventListener("pointerup",i=>{if(!A.viewer.caliperActive||!Wt||!ha||Math.hypot(i.clientX-ha.x,i.clientY-ha.y)>4)return;const t=Jt.domElement.getBoundingClientRect();Mo.x=(i.clientX-t.left)/t.width*2-1,Mo.y=-((i.clientY-t.top)/t.height)*2+1,Bh.setFromCamera(Mo,Ot);const n=Bh.intersectObject(Wt,!1);n.length>0&&Ug(n[0].point)});window.addEventListener("keydown",i=>{i.key==="Escape"&&A.viewer.caliperActive&&ic(!1)});function Ss(i,e){var v,E,U,R,B,k;if(!i){_.activeSourceBadge.textContent="Empty",_.statX.textContent="—",_.statY.textContent="—",_.statZ.textContent="—",_.statVol.textContent="—",_.statTris.textContent="—",_.statNormals.textContent="—",_.weightTbody.innerHTML="",_.foundryChecklist.innerHTML='<li class="tip">Load an STL file or switch to Ring Pattern Creator to analyze geometry and metal weight.</li>';return}const t=yg(i,e),n=A.mode==="creator"?"Ring Creator":A.mode==="pendant"?"Pendant Creator":((v=A.viewer.files.find(I=>I.id===A.viewer.activeFileId))==null?void 0:v.name)||"STL";_.activeSourceBadge.textContent=n,_.activeSourceBadge.title=n,_.statX.textContent=`${t.sizeX.toFixed(2)} mm`,_.statY.textContent=`${t.sizeY.toFixed(2)} mm`,_.statZ.textContent=`${t.sizeZ.toFixed(2)} mm`,_.statVol.textContent=`${t.volumeCm3.toFixed(3)} cm³`,_.statTris.textContent=t.triangleCount.toLocaleString(),_.statNormals.textContent=t.invertedNormals?"Check normals":"Outward ✓",_.statNormals.style.color=t.invertedNormals?"var(--warn)":"var(--good)";const s=A.flask.safeMarginMm,r=A.flask.shape==="round",a=Math.max(25,(Number(A.flask.lengthIn)||4.25)*25.4),o=Math.max(25,(Number(A.flask.widthIn)||2.75)*25.4),c=Math.max(25,(Number(A.flask.diameterIn)||2.5)*25.4),h=Math.max(a,o),f=Math.min(a,o),u=[t.sizeX,t.sizeY,t.sizeZ].sort((I,F)=>F-I),l=u[0],d=u[1];let m=l;if(r){i.computeBoundingBox();const I=i.boundingBox,F=[{idx:0,span:I.max.x-I.min.x,mid:.5*(I.min.x+I.max.x)},{idx:1,span:I.max.y-I.min.y,mid:.5*(I.min.y+I.max.y)},{idx:2,span:I.max.z-I.min.z,mid:.5*(I.min.z+I.max.z)}].sort((Z,K)=>K.span-Z.span),O=F[0],z=F[1],X=i.getAttribute("position");let Y=0;for(let Z=0;Z<X.count;Z++){const K=(X.array[Z*3+O.idx]-O.mid)*e,ae=(X.array[Z*3+z.idx]-z.mid)*e,fe=K*K+ae*ae;fe>Y&&(Y=fe)}m=2*Math.sqrt(Y)}const x=r?m<=c:l<=h&&d<=f,g=r?m<=Math.max(0,c-s*2):l<=h-s*2&&d<=f-s*2;_.flaskFitBadge.classList.remove("good-pill","warn-pill","bad-pill"),g?(_.flaskFitBadge.textContent="Safe Fit ✓",_.flaskFitBadge.classList.add("good-pill")):x?(_.flaskFitBadge.textContent="Tight Wall",_.flaskFitBadge.classList.add("warn-pill")):(_.flaskFitBadge.textContent="Too Large!",_.flaskFitBadge.classList.add("bad-pill"));let p,M=0;if(typeof((E=i.userData)==null?void 0:E.pieceVolumeCm3)=="number")p=i.userData.pieceVolumeCm3,M=i.userData.sprueVolumeCm3||0;else{if(p=t.volumeCm3,A.mode==="viewer"&&A.viewer.scaleMode==="deform"&&A.viewer.deform.shrinkPct>0){const I=yr(A.viewer.deform.shrinkPct);p=t.volumeCm3/I}A.mode==="viewer"&&Qn&&(M=cn(Qn))}_.weightPieceCol&&(_.weightPieceCol.textContent=A.mode==="pendant"?"Pendant (g)":A.mode==="creator"?"Ring (g)":"Piece (g)"),_.weightNote&&(M>0?_.weightNote.innerHTML="Piece weight excludes sprue &amp; shrinkage. Melt includes your attached sprue + <strong>20%</strong> button head.":_.weightNote.innerHTML="Finished cast piece weight (excludes shrinkage). Melt adds <strong>+40%</strong> for sprue &amp; button head.");const S=A.mode==="pendant"?A.pendant.alloyId:A.mode==="creator"?A.creator.alloyId:null;_.weightTbody.innerHTML="";for(const I of w3){const F=p*I.densityGcm3,O=M>0?(p+M)*I.densityGcm3+F*.2:F*1.4,z=document.createElement("tr");S&&S===I.id&&(z.className="highlight"),z.innerHTML=`
      <td>${I.shortName}</td>
      <td class="num">${F.toFixed(1)} g</td>
      <td class="num">${O.toFixed(1)} g</td>
    `,_.weightTbody.appendChild(z)}const b=[];let T=A.viewport.pullAxis,y=!1;A.mode==="creator"?(T=A.creator.patternMode==="full"&&A.creator.printOrientation==="upright"?"y":"z",y=A.creator.patternMode!=="full"):A.mode==="pendant"&&(T=A.pendant.includeSprue&&A.pendant.printOrientation==="upright"?"y":"z",y=(A.pendant.shape==="letter"||A.pendant.profile!=="double_sided")&&T==="z");const C=_l(i,{pullAxis:T,singleSided:y});if(C.cleanRelease)b.push({cls:"ok",text:`Undercut audit: ${C.undercutPct.toFixed(1)}% along ${T.toUpperCase()} — clean sand pull ✓`});else{let I="";if(A.mode==="viewer"){let F=T,O=C.undercutPct;for(const z of["z","y","x"]){if(z===T)continue;const X=_l(i,{pullAxis:z,singleSided:!1});X.undercutPct<O-1&&(O=X.undercutPct,F=z)}F!==T&&(I=` (${F.toUpperCase()} axis is cleaner at ${O.toFixed(1)}%)`)}b.push({cls:"warn",text:`Undercut audit: ${C.undercutPct.toFixed(1)}% overhang along ${T.toUpperCase()}${I} — inspect with “Draft Check” or rotate pull axis.`})}if(r?x?g?b.push({cls:"ok",text:`Fits inside your ${A.flask.diameterIn}" round flask (Ø ${c.toFixed(1)} mm) with ≥ ${s} mm safe sand wall clearance.`}):b.push({cls:"warn",text:`Fits inside your ${A.flask.diameterIn}" round flask (Ø ${c.toFixed(1)} mm), but leaves < ${s} mm of packed sand clearance near the wall.`}):b.push({cls:"warn",text:`Pattern span (Ø ${m.toFixed(1)} mm) exceeds your ${A.flask.diameterIn}" round flask interior (Ø ${c.toFixed(1)} mm).`}):x?g?b.push({cls:"ok",text:`Fits inside your ${A.flask.lengthIn}" × ${A.flask.widthIn}" flask with ≥ ${s} mm safe sand wall clearance.`}):b.push({cls:"warn",text:`Fits inside ${A.flask.lengthIn}" × ${A.flask.widthIn}" flask, but leaves < ${s} mm of packed sand clearance near the wall.`}):b.push({cls:"warn",text:`Pattern footprint (${l.toFixed(1)} × ${d.toFixed(1)} mm) exceeds your ${A.flask.lengthIn}" × ${A.flask.widthIn}" flask interior (${h.toFixed(1)} × ${f.toFixed(1)} mm).`}),A.mode==="creator"){const I=A.creator;I.wallThicknessMm<1.5?b.push({cls:"warn",text:`Wall thickness (${I.wallThicknessMm.toFixed(1)} mm) is thin for gravity sand casting. Aim for ≥ 1.8 mm so molten metal fills cleanly.`}):b.push({cls:"ok",text:`Wall thickness (${I.wallThicknessMm.toFixed(1)} mm) is solid for Delft clay / Petrobond flow.`}),I.draftAngleDeg>=1.5?b.push({cls:"ok",text:`Draft taper (${I.draftAngleDeg.toFixed(1)}°) helps pull the pattern out without tearing the central sand core.`}):b.push({cls:"warn",text:`Draft taper is ${I.draftAngleDeg.toFixed(1)}°. Adding 2–3° draft prevents vertical walls from dragging sand.`}),I.patternMode==="full"?b.push({cls:"tip",text:"Using an FDM printer? Try “Split Pair ×2” (flat halves) or “Split Crown / Shank” (intact Signet face facing straight up) to print without supports."}):I.patternMode==="split_crown_shank"?b.push({cls:"ok",text:"Crown / Shank split (Y = 0) keeps the Signet face & raised lettering intact facing straight up (+Z). For sand casting, pack a cylindrical finger-hole core/dowel or glue both flat-printed halves into a master pattern."}):I.patternMode==="split_face_lr"?b.push({cls:"ok",text:"Split Across Face (L / R ×2, X = 0) lays both cut faces flush on Z = 0 for support-free printing. Use a cylindrical sand core/dowel for the inner finger arch or glue the halves before ramming."}):b.push({cls:"ok",text:"Flat-backed split pattern sits flush on Z = 0 — prints support-free and aligns cleanly on the flask parting line."}),I.shrinkagePct>0?b.push({cls:"ok",text:`Oversized +${I.shrinkagePct.toFixed(1)}% so the cooled metal ring finishes close to target size.`}):b.push({cls:"tip",text:"Shrinkage is 0%. Silver/gold/bronze typically shrink 1.5–2.0% when cooling."})}else if(A.mode==="pendant"){const I=A.pendant;I.shape==="letter"&&((R=(U=fn==null?void 0:fn.userData)==null?void 0:U.balanceInfo)!=null&&R.note)&&b.push({cls:"ok",text:fn.userData.balanceInfo.note}),I.thicknessMm<2?b.push({cls:"warn",text:`Thickness (${I.thicknessMm.toFixed(1)} mm) is thin for wide sand-cast pendants — aim for ≥ 2.4 mm to prevent cold shuts.`}):b.push({cls:"ok",text:`Thickness (${I.thicknessMm.toFixed(1)} mm) & ${I.draftAngleDeg.toFixed(1)}° draft are well suited for clean Delft clay impressions.`}),I.shape!=="letter"&&I.profile==="double_sided"?b.push({cls:"tip",text:"Double-Sided Pillow parts along the mid-plane — press halfway into drag sand, dust parting powder, then ram the cope."}):b.push({cls:"ok",text:"Flat-back pendant rests flush on Z = 0 — prints support-free and forms a clean 1-sided drag impression."}),I.bailStyle==="solid_tab"?b.push({cls:"ok",text:I.bailRotate90?"90° Rotated Solid Bail Tab avoids fragile horizontal sand cores — drill sideways for a direct chain pass-through after casting.":"Solid Bail Tab avoids fragile sand cores — simply drill your jump-ring hole after casting."}):I.bailStyle==="drilled_tab"&&I.bailRotate90&&b.push({cls:"warn",text:"90° Rotated Open Bail Hole runs horizontally (chain-through-side): great for lost-wax/resin casting, but creates an undercut hole in 2-part sand — switch to Solid Bail Tab and drill after casting for Delft clay."})}else{const I=rn();if((B=I==null?void 0:I.existingSprue)!=null&&B.detected&&b.push({cls:"ok",text:`Existing pouring sprue detected (${I.existingSprue.reason}) — extra sprue disabled to prevent double-spruing.`}),A.viewer.includeSprue){const F=((k=_.viewerSprueStyle.selectedOptions[0])==null?void 0:k.textContent)||A.viewer.sprueStyle;b.push({cls:"ok",text:`${F} (${A.viewer.sprueDiameterMm.toFixed(2)} mm neck Ø, ${A.viewer.sprueLengthMm.toFixed(0)} mm long${A.viewer.includeVents?" + 2 air vents":""}) attached on ${A.viewer.sprueSide.toUpperCase()} side and included in STL export.`})}b.push({cls:"tip",text:"Click “Draft Check” in the bottom toolbar and switch Pull Axis (Z/Y/X) to spot red undercuts before pressing into sand."}),b.push({cls:"tip",text:"Tip: Use Cross-Section Slicer (Inspection Tools → Z/Y/X) to slice the STL open and confirm it is solid inside — some jeweler files have hollowed-out backs or thin walls (< 1.5 mm) made for lost-wax casting."}),Math.max(t.sizeX,t.sizeY,t.sizeZ)>90?b.push({cls:"warn",text:"Model exceeds 90 mm — check if it was exported in inches/meters or verify scale before slicing."}):Math.max(t.sizeX,t.sizeY,t.sizeZ)<5?b.push({cls:"warn",text:"Model is smaller than 5 mm — it may have been exported in cm or inches (try 2540% for inches → mm)."}):b.push({cls:"ok",text:`Dimensions (${t.sizeX.toFixed(1)} × ${t.sizeY.toFixed(1)} × ${t.sizeZ.toFixed(1)} mm) look right for millimeter-scale jewelry.`})}_.foundryChecklist.innerHTML=b.map(I=>`<li class="${I.cls}">${I.text}</li>`).join("")}function Fi(i){A.mode=i;const e=i==="creator",t=i==="pendant",n=i==="viewer";if(_.tabCreator.classList.toggle("active",e),_.tabPendant.classList.toggle("active",t),_.tabViewer.classList.toggle("active",n),_.tabCreator.setAttribute("aria-selected",String(e)),_.tabPendant.setAttribute("aria-selected",String(t)),_.tabViewer.setAttribute("aria-selected",String(n)),_.panelCreator.classList.toggle("hidden",!e),_.panelPendant.classList.toggle("hidden",!t),_.panelViewer.classList.toggle("hidden",!n),!n&&A.viewer.caliperActive&&ic(!1),$i(),t&&!fn&&_t(!1),_.headerExportBtn.textContent=e?"Export Ring STL":t?"Export Pendant STL":"Export STL",_.headerExportBtn.disabled=n&&!A.viewer.activeFileId,n){const s=rn();s&&vi(nc(s))}else e?vi(A.creator.patternMode==="full"&&A.creator.printOrientation==="upright"?"y":"z"):t&&vi(A.pendant.includeSprue&&A.pendant.printOrientation==="upright"?"y":"z");Mt(!1)}function Ng(){var e;if(A.mode==="creator")return!!A.creator.includeSprue;if(A.mode==="pendant")return!!A.pendant.includeSprue;const i=rn();return!!(A.viewer.includeSprue||(e=i==null?void 0:i.existingSprue)!=null&&e.detected)}function Ks(){_.noSprueModal.classList.add("hidden")}function Js(i=!1){const{geometry:e,scale:t}=Ms();if(e){if(!i&&!Ng()){_.noSprueModal.classList.remove("hidden");return}if(A.mode==="creator"){const n=Ql(),s=_s(e,{scale:1,headerText:`Ring Foundry Studio | ${n}`});Qr(s,n)}else if(A.mode==="pendant"){const n=ec(),s=_s(e,{scale:1,headerText:`Ring Foundry Studio | ${n}`});Qr(s,n)}else{const n=rn(),s=((n==null?void 0:n.name)||"model.stl").replace(/\.stl$/i,"");let r="";if(A.viewer.scaleMode==="percent")Math.abs(t-1)>5e-4&&(r+=`-scale${(t*100).toFixed(1)}pct`);else{const c=A.viewer.deform;c.sizeTouched&&(r+=`-US${c.targetUsSize}`),c.shrinkPct>0&&(r+=`-shrink${c.shrinkPct.toFixed(1)}pct`),c.widthScalePct!==100&&(r+=`-w${c.widthScalePct}pct`),Math.abs(c.wallDeltaMm)>.01&&(r+=`-wall${c.wallDeltaMm>0?"+":""}${c.wallDeltaMm.toFixed(2)}`),c.bottomTaperPct>0&&(r+=`-taper${c.bottomTaperPct}pct`),c.draftDeg>0&&(r+=`-draft${c.draftDeg}deg`)}const a=A.viewer.includeSprue?`-sprue-${A.viewer.sprueStyle}${A.viewer.includeVents?"-vents":""}`:"",o=`${s}${r}${a}.stl`;if(A.viewer.includeSprue&&Qn){const c=e.clone();c.scale(t,t,t);const h=Zt([c,Qn]);A.viewer.standOnSprueBase&&h.applyQuaternion($l(A.viewer.sprueSide)),h.computeBoundingBox();const f=.5*(h.boundingBox.min.x+h.boundingBox.max.x),u=.5*(h.boundingBox.min.y+h.boundingBox.max.y);h.translate(-f,-u,-h.boundingBox.min.z);const l=_s(h,{scale:1,headerText:`Ring Foundry Studio | ${o}`});c.dispose(),h.dispose(),Qr(l,o)}else{const c=_s(e,{scale:t,headerText:`Ring Foundry Studio | ${o}`});Qr(c,o)}}}}function Og(){var h,f;_.customDiamToggle.checked=A.creator.useCustomDiameter,_.usSizeSlider.value=String(A.creator.usSize),_.shrinkageSlider.value=String(A.creator.shrinkagePct),_.bandWidth.value=String(A.creator.bandWidthMm),_.bottomTaper.value=String(A.creator.bottomTaperPct),_.wallThick.value=String(A.creator.wallThicknessMm),_.comfortFit.value=String(A.creator.comfortFitMm),_.edgeRound.value=String(A.creator.edgeRoundingMm),_.draftAngle.value=String(A.creator.draftAngleDeg),_.signetFaceWidth.value=String(A.creator.signetFaceWidthMm),_.signetTopThick.value=String(A.creator.signetTopThicknessMm),_.signetTextInput.value=A.creator.signetText,_.signetTextScale.value=String(A.creator.signetTextScalePct),_.signetTextHeight.value=String(A.creator.signetTextHeightMm),_.includeSprue.checked=A.creator.includeSprue,_.includeVents.checked=A.creator.includeVents,_.creatorSprueStyle.value=A.creator.sprueStyle,_.sprueDiam.value=String(A.creator.sprueDiameterMm),_.sprueLen.value=String(A.creator.sprueLengthMm),_.pendantLetterInput.value=A.pendant.letterChar,_.pendantLetterNudge.value=String(A.pendant.letterBailOffsetPct),_.pendantWidth.value=String(A.pendant.widthMm),_.pendantHeight.value=String(A.pendant.heightMm),_.pendantThick.value=String(A.pendant.thicknessMm),_.pendantBevel.value=String(A.pendant.edgeBevelMm),_.pendantDraft.value=String(A.pendant.draftAngleDeg),_.pendantBailHole.value=String(A.pendant.bailHoleDiamMm),_.pendantBailRotate90.checked=A.pendant.bailRotate90,_.pendantShrinkSlider.value=String(A.pendant.shrinkagePct),_.pendantIncludeSprue.checked=A.pendant.includeSprue,_.pendantSprueStyle.value=A.pendant.sprueStyle,_.pendantSprueDiam.value=String(A.pendant.sprueDiameterMm),_.pendantSprueLen.value=String(A.pendant.sprueLengthMm),_.pendantSprueUpright.checked=A.pendant.printOrientation==="upright",_.pendantIncludeVents.checked=A.pendant.includeVents,_.showBoreGuide.checked=A.viewer.deform.showBoreGuide,_.viewerIncludeSprue.checked=A.viewer.includeSprue,_.viewerSprueOverride.checked=A.viewer.overrideSprueLock,_.viewerSprueStyle.value=A.viewer.sprueStyle,_.viewerSprueDiam.value=String(A.viewer.sprueDiameterMm),_.viewerSprueLen.value=String(A.viewer.sprueLengthMm),_.viewerSprueEmbed.value=String(A.viewer.sprueEmbedMm),_.viewerStandOnSprue.checked=A.viewer.standOnSprueBase,_.viewerIncludeVents.checked=A.viewer.includeVents,_.flaskLenIn.value=String(A.flask.lengthIn),_.flaskWidIn.value=String(A.flask.widthIn),_.flaskDiamIn.value=A.flask.diameterIn.toFixed(2);for(const u of _.flaskShapeGroup.querySelectorAll(".seg-btn"))u.classList.toggle("active",u.dataset.fshape===A.flask.shape);for(const u of nr){const l=document.createElement("option");l.value=u.id,l.textContent=`${u.name} (${u.shrinkagePct.toFixed(1)}%)`,_.alloyPreset.appendChild(l),_.pendantAlloyPreset.appendChild(l.cloneNode(!0))}_.alloyPreset.value=A.creator.alloyId,_.pendantAlloyPreset.value=A.pendant.alloyId,_.alloyNote.textContent=((h=nr.find(u=>u.id===A.creator.alloyId))==null?void 0:h.notes)||"";for(const u of ag){const l=document.createElement("option");l.value=u.id,l.textContent=u.name,_.signetFontSelect.appendChild(l),_.pendantLetterFont.appendChild(l.cloneNode(!0))}_.signetFontSelect.value=A.creator.signetFont,_.pendantLetterFont.value=A.pendant.letterFont;for(const u of yh){const l=document.createElement("button");l.type="button",l.className=`profile-btn${u.id===A.creator.profile?" active":""}`,l.dataset.profile=u.id,l.textContent=u.name,l.addEventListener("click",()=>{A.creator.profile=u.id;for(const d of _.profileGrid.querySelectorAll(".profile-btn"))d.classList.toggle("active",d.dataset.profile===u.id);_.profileDesc.textContent=u.description,u.id==="tapered"&&A.creator.bottomTaperPct<10?(A.creator.bottomTaperPct=35,_.bottomTaper.value="35"):u.id==="comfort"&&A.creator.comfortFitMm<.25&&(A.creator.comfortFitMm=.45,_.comfortFit.value="0.45"),lt(!1)}),_.profileGrid.appendChild(l)}_.profileDesc.textContent=yh[0].description;for(const u of wh){const l=document.createElement("button");l.type="button",l.className=`shape-btn${u.id===A.creator.signetShape?" active":""}`,l.dataset.shape=u.id,l.textContent=u.name,l.addEventListener("click",()=>{A.creator.signetShape=u.id;for(const d of _.signetShapeGrid.querySelectorAll(".shape-btn"))d.classList.toggle("active",d.dataset.shape===u.id);_.signetShapeDesc.textContent=u.description,lt(!1)}),_.signetShapeGrid.appendChild(l)}_.signetShapeDesc.textContent=wh[0].description;for(const u of Rh){const l=document.createElement("button");l.type="button",l.className=`profile-btn${u.id===A.pendant.shape?" active":""}`,l.dataset.pshape=u.id,l.textContent=u.name,l.addEventListener("click",()=>{A.pendant.shape=u.id;for(const d of _.pendantShapeGrid.querySelectorAll(".profile-btn"))d.classList.toggle("active",d.dataset.pshape===u.id);if(_.pendantShapeDesc.textContent=u.description,u.id==="coin"&&Math.abs(A.pendant.widthMm-A.pendant.heightMm)>.5){const d=Math.round(.5*(A.pendant.widthMm+A.pendant.heightMm));A.pendant.widthMm=d,A.pendant.heightMm=d,_.pendantWidth.value=String(d),_.pendantHeight.value=String(d)}_t(!1)}),_.pendantShapeGrid.appendChild(l)}_.pendantShapeDesc.textContent=Rh[0].description;for(const u of Ph){const l=document.createElement("button");l.type="button",l.className=`profile-btn${u.id===A.pendant.profile?" active":""}`,l.dataset.pprof=u.id,l.textContent=u.name,l.addEventListener("click",()=>{A.pendant.profile=u.id;for(const d of _.pendantProfileGrid.querySelectorAll(".profile-btn"))d.classList.toggle("active",d.dataset.pprof===u.id);_.pendantProfileDesc.textContent=u.description,_t(!1)}),_.pendantProfileGrid.appendChild(l)}_.pendantProfileDesc.textContent=Ph[0].description;for(const u of Lh){const l=document.createElement("button");l.type="button",l.className=`seg-btn${u.id===A.pendant.bailStyle?" active":""}`,l.dataset.pbail=u.id,l.textContent=u.id==="solid_tab"?"Solid Tab":u.id==="drilled_tab"?"Drafted Hole":"None",l.addEventListener("click",()=>{A.pendant.bailStyle=u.id;for(const d of _.pendantBailGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d.dataset.pbail===u.id);_.pendantBailDesc.textContent=u.description,_t(!1)}),_.pendantBailGroup.appendChild(l)}_.pendantBailDesc.textContent=Lh[0].description,_.mobileDrawerTabs.addEventListener("click",u=>{const l=u.target.closest("[data-mpanel]");if(!l)return;const d=l.dataset.mpanel==="specs";_.workspace.classList.toggle("mobile-show-specs",d);for(const m of _.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab")){const x=m===l;m.classList.toggle("active",x),m.setAttribute("aria-selected",String(x))}}),_.mobileExpand3dBtn.addEventListener("click",()=>{const u=_.workspace.classList.toggle("mobile-3d-expanded");_.mobileExpand3dBtn.textContent=u?"⤡ Controls":"⤢ Full 3D",requestAnimationFrame(()=>{sc(),Uu()})}),ir(),_.navLegendClose.addEventListener("click",()=>{ba=!0,ir()}),_.qnavHelp.addEventListener("click",()=>{ba=!1,ir()}),_.qnavZoomIn.addEventListener("click",()=>Nh(.8)),_.qnavZoomOut.addEventListener("click",()=>Nh(1.25)),_.qnavCenter.addEventListener("click",()=>xs("iso")),_.qnavSpin.addEventListener("click",()=>{it.autoRotate=!it.autoRotate,_.qnavSpin.classList.toggle("active",it.autoRotate)});let i=0,e=null,t=null;Jt.domElement.addEventListener("dblclick",()=>{A.viewer.caliperActive||xs("iso")}),Jt.domElement.addEventListener("touchstart",u=>{u.touches.length===1?t={x:u.touches[0].clientX,y:u.touches[0].clientY}:t=null},{passive:!0}),Jt.domElement.addEventListener("touchend",u=>{if(A.viewer.caliperActive||u.touches.length>0||u.changedTouches.length!==1||!t)return;const l=u.changedTouches[0];if(Math.hypot(l.clientX-t.x,l.clientY-t.y)>16)return;const m=Date.now(),x=e?Math.hypot(l.clientX-e.x,l.clientY-e.y):0;m-i<340&&x<44?(u.preventDefault(),xs("iso"),requestAnimationFrame(()=>xs("iso")),i=0,e=null):(i=m,e={x:l.clientX,y:l.clientY})},{passive:!1}),_.tabCreator.addEventListener("click",()=>Fi("creator")),_.tabPendant.addEventListener("click",()=>Fi("pendant")),_.tabViewer.addEventListener("click",()=>Fi("viewer"));const n=u=>{var l;(l=u.target.files)!=null&&l.length&&(Oh(u.target.files),u.target.value="")};_.globalStlInput.addEventListener("change",n),_.viewerStlInput.addEventListener("change",n),_.emptyStlInput.addEventListener("change",n);let s=0;if(window.addEventListener("dragenter",u=>{u.preventDefault(),s++,_.dragOverlay.classList.remove("hidden"),_.stlDropBox.classList.add("drag-active")}),window.addEventListener("dragover",u=>{u.preventDefault()}),window.addEventListener("dragleave",u=>{u.preventDefault(),s=Math.max(0,s-1),s===0&&(_.dragOverlay.classList.add("hidden"),_.stlDropBox.classList.remove("drag-active"))}),window.addEventListener("drop",u=>{var l,d;u.preventDefault(),s=0,_.dragOverlay.classList.add("hidden"),_.stlDropBox.classList.remove("drag-active"),(d=(l=u.dataTransfer)==null?void 0:l.files)!=null&&d.length&&Oh(u.dataTransfer.files)}),_.customDiamToggle.addEventListener("change",()=>{if(A.creator.useCustomDiameter=_.customDiamToggle.checked,_.usSizeControls.classList.toggle("hidden",A.creator.useCustomDiameter),_.customDiamControls.classList.toggle("hidden",!A.creator.useCustomDiameter),A.creator.useCustomDiameter){const u=Yl(A.creator.usSize);A.creator.customDiameterMm=Number(u.toFixed(2)),_.customDiamInput.value=u.toFixed(2)}lt(!1)}),_.usSizeSlider.addEventListener("input",()=>{A.creator.usSize=parseFloat(_.usSizeSlider.value),lt(!1)}),_.customDiamInput.addEventListener("input",()=>{A.creator.customDiameterMm=parseFloat(_.customDiamInput.value)||18.95,lt(!1)}),_.alloyPreset.addEventListener("change",()=>{const u=nr.find(l=>l.id===_.alloyPreset.value);u&&(A.creator.alloyId=u.id,A.creator.shrinkagePct=u.shrinkagePct,_.shrinkageSlider.value=String(u.shrinkagePct),_.alloyNote.textContent=u.notes,lt(!1))}),_.shrinkageSlider.addEventListener("input",()=>{A.creator.shrinkagePct=parseFloat(_.shrinkageSlider.value),lt(!1)}),_.signetFaceWidth.addEventListener("input",()=>{A.creator.signetFaceWidthMm=parseFloat(_.signetFaceWidth.value),lt(!1)}),_.signetTopThick.addEventListener("input",()=>{A.creator.signetTopThicknessMm=parseFloat(_.signetTopThick.value),lt(!1)}),_.signetTextInput.addEventListener("input",()=>{const u=_.signetTextInput.value,l=Bi(u,A.creator.signetFont,3);if(l!==u){_.signetTextInput.value=l;const d=V("signet-text-hint");d&&(d.textContent="Unsupported symbol blocked — use A–Z, 0–9, & + - . ! ?",d.style.color="#fbbf24",clearTimeout(d._t),d._t=setTimeout(()=>{d.textContent="Allowed: A–Z, 0–9, & + - . ! ?",d.style.color=""},2800))}A.creator.signetText=l,lt(!1)}),_.signetTextClear.addEventListener("click",()=>{A.creator.signetText="",_.signetTextInput.value="",lt(!1)}),_.signetFontSelect.addEventListener("change",()=>{A.creator.signetFont=_.signetFontSelect.value;const u=Bi(_.signetTextInput.value,A.creator.signetFont,3);u!==_.signetTextInput.value&&(_.signetTextInput.value=u),A.creator.signetText=u,lt(!1)}),_.signetTextScale.addEventListener("input",()=>{A.creator.signetTextScalePct=parseFloat(_.signetTextScale.value),lt(!1)}),_.signetTextHeight.addEventListener("input",()=>{A.creator.signetTextHeightMm=parseFloat(_.signetTextHeight.value),lt(!1)}),_.signetTextRotGroup.addEventListener("click",u=>{const l=u.target.closest("[data-trot]");if(l){A.creator.signetTextRotationDeg=parseFloat(l.dataset.trot);for(const d of _.signetTextRotGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d===l);lt(!1)}}),_.bandWidth.addEventListener("input",()=>{A.creator.bandWidthMm=parseFloat(_.bandWidth.value),lt(!1)}),_.bottomTaper.addEventListener("input",()=>{A.creator.bottomTaperPct=parseFloat(_.bottomTaper.value),lt(!1)}),_.wallThick.addEventListener("input",()=>{A.creator.wallThicknessMm=parseFloat(_.wallThick.value),lt(!1)}),_.comfortFit.addEventListener("input",()=>{A.creator.comfortFitMm=parseFloat(_.comfortFit.value),lt(!1)}),_.edgeRound.addEventListener("input",()=>{A.creator.edgeRoundingMm=parseFloat(_.edgeRound.value),lt(!1)}),_.draftAngle.addEventListener("input",()=>{A.creator.draftAngleDeg=parseFloat(_.draftAngle.value),lt(!1)}),_.resetDimsBtn.addEventListener("click",()=>{Object.assign(A.creator,Li),_.bandWidth.value=String(Li.bandWidthMm),_.bottomTaper.value=String(Li.bottomTaperPct),_.wallThick.value=String(Li.wallThicknessMm),_.comfortFit.value=String(Li.comfortFitMm),_.edgeRound.value=String(Li.edgeRoundingMm),_.draftAngle.value=String(Li.draftAngleDeg),lt(!1)}),_.patternModeGroup.addEventListener("click",u=>{const l=u.target.closest("[data-mode]");if(l){A.creator.patternMode=l.dataset.mode;for(const d of _.patternModeGroup.querySelectorAll("[data-mode]"))d.classList.toggle("active",d===l);lt(!1)}}),_.orientationGroup.addEventListener("click",u=>{const l=u.target.closest("[data-orient]");!l||l.disabled||(A.creator.printOrientation=l.dataset.orient,lt(!0))}),_.includeSprue.addEventListener("change",()=>{A.creator.includeSprue=_.includeSprue.checked,A.creator.patternMode==="full"&&(A.creator.printOrientation=A.creator.includeSprue?"upright":"flat"),lt(!0)}),_.creatorSprueStyle.addEventListener("change",()=>{A.creator.sprueStyle=_.creatorSprueStyle.value,lt(!1)}),_.includeVents.addEventListener("change",()=>{A.creator.includeVents=_.includeVents.checked,lt(!1)}),_.sprueDiam.addEventListener("input",()=>{A.creator.sprueDiameterMm=parseFloat(_.sprueDiam.value),lt(!1)}),_.sprueLen.addEventListener("input",()=>{A.creator.sprueLengthMm=parseFloat(_.sprueLen.value),lt(!1)}),_.headerExportBtn.addEventListener("click",()=>Js(!1)),_.creatorExportBtn.addEventListener("click",()=>Js(!1)),_.pendantExportBtn.addEventListener("click",()=>Js(!1)),_.viewerExportBtn.addEventListener("click",()=>Js(!1)),_.noSprueExportAnywayBtn.addEventListener("click",()=>{Ks(),Js(!0)}),_.noSprueCancelBtn.addEventListener("click",Ks),_.noSprueModal.addEventListener("click",u=>{u.target===_.noSprueModal&&Ks()}),window.addEventListener("keydown",u=>{u.key==="Escape"&&(_.noSprueModal.classList.contains("hidden")||Ks(),_.channelSwitchModal&&!_.channelSwitchModal.classList.contains("hidden")&&_.channelSwitchModal.classList.add("hidden"))}),_.channelSwitchModal){const u=()=>_.channelSwitchModal.classList.add("hidden");for(const l of document.querySelectorAll("a.channel-toggle, a.js-switch-stable"))l.addEventListener("click",d=>{d.preventDefault(),_.channelSwitchModal.classList.remove("hidden")});(f=_.channelCancelBtn)==null||f.addEventListener("click",u),_.channelSwitchModal.addEventListener("click",l=>{l.target===_.channelSwitchModal&&u()})}_.noSprueAddBtn.addEventListener("click",()=>{Ks(),_.workspace.classList.remove("mobile-show-specs");for(const u of _.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab"))u.classList.toggle("active",u.dataset.mpanel==="controls");A.mode==="creator"?(A.creator.includeSprue=!0,_.includeSprue.checked=!0,A.creator.patternMode==="full"&&(A.creator.printOrientation="upright"),lt(!1),_.includeSprue.scrollIntoView({behavior:"smooth",block:"center"})):A.mode==="pendant"?(A.pendant.includeSprue=!0,_.pendantIncludeSprue.checked=!0,_t(!1),_.pendantIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"})):A.mode==="viewer"&&!_.viewerIncludeSprue.disabled&&(A.viewer.includeSprue=!0,_.viewerIncludeSprue.checked=!0,_.viewerSprueOptions.classList.remove("hidden"),Mt(!1),_.viewerIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"}))});const r=()=>{if(!Ts)return;const u=Ql(),l=_s(Ts,{scale:1});Ma(u,l,l.byteLength),Fi("viewer")};_.sendToViewerBtn.addEventListener("click",r),_.loadPatternIntoViewer.addEventListener("click",r),_.pendantToViewerBtn.addEventListener("click",()=>{if(fn||_t(!1),!fn)return;const u=ec(),l=_s(fn,{scale:1});Ma(u,l,l.byteLength),Fi("viewer")}),_.pendantLetterInput.addEventListener("input",()=>{const u=_.pendantLetterInput.value,l=Bi(u,A.pendant.letterFont,3);if(l!==u){_.pendantLetterInput.value=l;const d=V("pendant-letter-hint");d&&(d.textContent="Unsupported symbol blocked — use A–Z, 0–9, & + - . ! ?",d.style.color="#fbbf24",clearTimeout(d._t),d._t=setTimeout(()=>{d.textContent="Allowed: A–Z, 0–9, & + - . ! ?",d.style.color=""},2800))}A.pendant.letterChar=l.trim()||"A",_t(!1)}),_.pendantLetterFont.addEventListener("change",()=>{A.pendant.letterFont=_.pendantLetterFont.value;const u=Bi(_.pendantLetterInput.value,A.pendant.letterFont,3);u!==_.pendantLetterInput.value&&(_.pendantLetterInput.value=u),A.pendant.letterChar=u.trim()||"A",_t(!1)}),_.pendantLetterBailLayout.addEventListener("click",u=>{const l=u.target.closest("[data-lblayout]");if(l){A.pendant.letterBailLayout=l.dataset.lblayout;for(const d of _.pendantLetterBailLayout.querySelectorAll(".seg-btn"))d.classList.toggle("active",d===l);_t(!1)}}),_.pendantLetterNudge.addEventListener("input",()=>{A.pendant.letterBailOffsetPct=parseFloat(_.pendantLetterNudge.value),_t(!1)}),_.pendantBailHole.addEventListener("input",()=>{A.pendant.bailHoleDiamMm=parseFloat(_.pendantBailHole.value),_t(!1)}),_.pendantBailRotate90.addEventListener("change",()=>{A.pendant.bailRotate90=_.pendantBailRotate90.checked,_t(!1)}),_.pendantWidth.addEventListener("input",()=>{A.pendant.widthMm=parseFloat(_.pendantWidth.value),A.pendant.shape==="coin"&&(A.pendant.heightMm=A.pendant.widthMm,_.pendantHeight.value=String(A.pendant.heightMm)),_t(!1)}),_.pendantHeight.addEventListener("input",()=>{A.pendant.heightMm=parseFloat(_.pendantHeight.value),A.pendant.shape==="coin"&&(A.pendant.widthMm=A.pendant.heightMm,_.pendantWidth.value=String(A.pendant.widthMm)),_t(!1)}),_.pendantThick.addEventListener("input",()=>{A.pendant.thicknessMm=parseFloat(_.pendantThick.value),_t(!1)}),_.pendantBevel.addEventListener("input",()=>{A.pendant.edgeBevelMm=parseFloat(_.pendantBevel.value),_t(!1)}),_.pendantDraft.addEventListener("input",()=>{A.pendant.draftAngleDeg=parseFloat(_.pendantDraft.value),_t(!1)}),_.pendantResetDimsBtn.addEventListener("click",()=>{Object.assign(A.pendant,ps),_.pendantWidth.value=String(ps.widthMm),_.pendantHeight.value=String(ps.heightMm),_.pendantThick.value=String(ps.thicknessMm),_.pendantBevel.value=String(ps.edgeBevelMm),_.pendantDraft.value=String(ps.draftAngleDeg),_t(!1)}),_.pendantAlloyPreset.addEventListener("change",()=>{const u=nr.find(l=>l.id===_.pendantAlloyPreset.value);u&&(A.pendant.alloyId=u.id,A.pendant.shrinkagePct=u.shrinkagePct,_.pendantShrinkSlider.value=String(u.shrinkagePct),_t(!1))}),_.pendantShrinkSlider.addEventListener("input",()=>{A.pendant.shrinkagePct=parseFloat(_.pendantShrinkSlider.value),_t(!1)}),_.pendantIncludeSprue.addEventListener("change",()=>{A.pendant.includeSprue=_.pendantIncludeSprue.checked,_t(!0)}),_.pendantSprueStyle.addEventListener("change",()=>{A.pendant.sprueStyle=_.pendantSprueStyle.value,_t(!1)}),_.pendantSprueDiam.addEventListener("input",()=>{A.pendant.sprueDiameterMm=parseFloat(_.pendantSprueDiam.value),_t(!1)}),_.pendantSprueLen.addEventListener("input",()=>{A.pendant.sprueLengthMm=parseFloat(_.pendantSprueLen.value),_t(!1)}),_.pendantSprueUpright.addEventListener("change",()=>{A.pendant.printOrientation=_.pendantSprueUpright.checked?"upright":"flat",_t(!0)}),_.pendantIncludeVents.addEventListener("change",()=>{A.pendant.includeVents=_.pendantIncludeVents.checked,_t(!1)});const a=()=>{A.flask.lengthIn=Math.max(1.5,parseFloat(_.flaskLenIn.value)||4.25),A.flask.widthIn=Math.max(1.5,parseFloat(_.flaskWidIn.value)||2.75),A.flask.diameterIn=Math.max(1.25,parseFloat(_.flaskDiamIn.value)||2.5),ca();const{geometry:u,scale:l}=Ms();u&&Ss(u,l)};_.flaskShapeGroup.addEventListener("click",u=>{const l=u.target.closest("[data-fshape]");if(!l)return;A.flask.shape=l.dataset.fshape;for(const x of _.flaskShapeGroup.querySelectorAll(".seg-btn"))x.classList.toggle("active",x===l);ca();const{geometry:d,scale:m}=Ms();d&&Ss(d,m)}),_.flaskLenIn.addEventListener("input",a),_.flaskWidIn.addEventListener("input",a),_.flaskDiamIn.addEventListener("input",a),_.flaskRotateBtn.addEventListener("click",()=>{A.flask.rotated=!A.flask.rotated,ca();const{geometry:u,scale:l}=Ms();u&&Ss(u,l)}),_.caliperToggleBtn.addEventListener("click",()=>{ic(!A.viewer.caliperActive)}),_.caliperClearBtn.addEventListener("click",$i),_.clipAxisGroup.addEventListener("click",u=>{const l=u.target.closest("[data-axis]");if(l){A.viewer.clipAxis=l.dataset.axis;for(const d of _.clipAxisGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d===l);_.clipSliderWrap.classList.toggle("hidden",A.viewer.clipAxis==="off"),vl()}}),_.clipSlider.addEventListener("input",()=>{const u=parseFloat(_.clipSlider.value);A.viewer.clipFraction=u/100,_.clipVal.textContent=`${u.toFixed(0)}%`,vl()}),_.viewerRotateGroup.addEventListener("click",u=>{const l=u.target.closest("[data-rot]");if(!l)return;const d=l.dataset.rot;vo(m=>{d==="x"?m.rotateX(Math.PI/2):d==="y"?m.rotateY(Math.PI/2):m.rotateZ(Math.PI/2)})}),_.viewerLayFlatBtn.addEventListener("click",()=>{var d;const u=rn();if(!u)return;const l=((d=u.boreInfo)==null?void 0:d.boreAxis)||"z";l!=="z"&&vo(m=>{l==="y"?m.rotateX(-Math.PI/2):l==="x"&&m.rotateY(Math.PI/2)})}),_.viewerStandUpBtn.addEventListener("click",()=>{var d;const u=rn();if(!u)return;const l=((d=u.boreInfo)==null?void 0:d.boreAxis)||"z";l!=="y"&&vo(m=>{l==="z"?m.rotateX(Math.PI/2):l==="x"&&m.rotateZ(Math.PI/2)})});const o=()=>{Mr(),zi(),A.mode==="viewer"&&Mt(!1)};_.viewerResetAdjBtn.addEventListener("click",()=>{La(),A.mode==="viewer"&&Mt(!1)}),_.scaleModeGroup.addEventListener("click",u=>{const l=u.target.closest("[data-smode]");if(!l)return;A.viewer.scaleMode=l.dataset.smode;for(const m of _.scaleModeGroup.querySelectorAll(".seg-btn"))m.classList.toggle("active",m===l);const d=A.viewer.scaleMode==="deform";_.scaleDeformPanel.classList.toggle("hidden",!d),_.scalePercentPanel.classList.toggle("hidden",d),d&&Mr(),zi(),A.mode==="viewer"&&Mt(!1)}),_.boreAxisGroup.addEventListener("click",u=>{const l=u.target.closest("[data-baxis]");if(!l)return;A.viewer.deform.forcedBoreAxis=l.dataset.baxis;for(const m of _.boreAxisGroup.querySelectorAll(".seg-btn"))m.classList.toggle("active",m===l);const d=rn();if(d){if(d.boreInfo=Ra(d.geometry,A.viewer.deform.forcedBoreAxis),d.existingSprue=Pa(d.geometry,d.boreInfo),Sa(),!A.viewer.deform.sizeTouched){const m=Nu(Sr(d.boreInfo.innerDiameterMm));A.viewer.deform.targetUsSize=m,_.deformUsSize.value=String(m)}o()}}),_.showBoreGuide.addEventListener("change",()=>{A.viewer.deform.showBoreGuide=_.showBoreGuide.checked,A.mode==="viewer"&&Mt(!1)}),_.deformUsSize.addEventListener("input",()=>{A.viewer.deform.sizeTouched=!0,A.viewer.deform.targetUsSize=parseFloat(_.deformUsSize.value),o()}),_.deformShrinkPct.addEventListener("input",()=>{A.viewer.deform.shrinkPct=parseFloat(_.deformShrinkPct.value),o()}),document.querySelectorAll("[data-deform-shrink]").forEach(u=>{u.addEventListener("click",()=>{const l=parseFloat(u.dataset.deformShrink);_.deformShrinkPct.value=String(l),A.viewer.deform.shrinkPct=l,o()})}),_.deformWidthPct.addEventListener("input",()=>{A.viewer.deform.widthScalePct=parseFloat(_.deformWidthPct.value),o()}),_.deformWallMm.addEventListener("input",()=>{A.viewer.deform.wallDeltaMm=parseFloat(_.deformWallMm.value),o()}),_.deformTaperPct.addEventListener("input",()=>{A.viewer.deform.bottomTaperPct=parseFloat(_.deformTaperPct.value),o()}),_.deformFlipTop.addEventListener("change",()=>{A.viewer.deform.flipTopBottom=_.deformFlipTop.checked,o()}),_.deformComfortMm.addEventListener("input",()=>{A.viewer.deform.comfortFitMm=parseFloat(_.deformComfortMm.value),o()}),_.deformDraftDeg.addEventListener("input",()=>{A.viewer.deform.draftDeg=parseFloat(_.deformDraftDeg.value),o()}),_.viewerScaleSlider.addEventListener("input",()=>{A.viewer.scaleFactor=parseFloat(_.viewerScaleSlider.value)/100,zi(),A.mode==="viewer"&&Mt(!1)}),document.querySelectorAll("[data-quick-scale]").forEach(u=>{u.addEventListener("click",()=>{const l=parseFloat(u.dataset.quickScale);_.viewerScaleSlider.value=String(l),A.viewer.scaleFactor=l/100,zi(),A.mode==="viewer"&&Mt(!1)})});const c=()=>{_.viewerSprueOptions.classList.toggle("hidden",!A.viewer.includeSprue),_.viewerSprueDesc.textContent=Lu[A.viewer.sprueStyle]||"",_.viewerSprueDiamVal.textContent=`${A.viewer.sprueDiameterMm.toFixed(2)} mm`,_.viewerSprueLenVal.textContent=`${A.viewer.sprueLengthMm.toFixed(0)} mm`,_.viewerSprueEmbedVal.textContent=`${A.viewer.sprueEmbedMm.toFixed(1)} mm`};c(),_.viewerSprueOverride.addEventListener("change",()=>{A.viewer.overrideSprueLock=_.viewerSprueOverride.checked,Sa(),A.mode==="viewer"&&Mt(!1)}),_.viewerIncludeSprue.addEventListener("change",()=>{_.viewerIncludeSprue.disabled||(A.viewer.includeSprue=_.viewerIncludeSprue.checked,c(),A.mode==="viewer"&&Mt(!1))}),_.viewerSprueStyle.addEventListener("change",()=>{A.viewer.sprueStyle=_.viewerSprueStyle.value,c(),A.mode==="viewer"&&Mt(!1)}),_.viewerSprueSideGroup.addEventListener("click",u=>{const l=u.target.closest("[data-side]");if(l){A.viewer.sprueSide=l.dataset.side;for(const d of _.viewerSprueSideGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d===l);A.mode==="viewer"&&Mt(!0)}}),_.viewerSprueDiam.addEventListener("input",()=>{A.viewer.sprueDiameterMm=parseFloat(_.viewerSprueDiam.value),c(),A.mode==="viewer"&&Mt(!1)}),_.viewerSprueLen.addEventListener("input",()=>{A.viewer.sprueLengthMm=parseFloat(_.viewerSprueLen.value),c(),A.mode==="viewer"&&Mt(!1)}),_.viewerSprueEmbed.addEventListener("input",()=>{A.viewer.sprueEmbedMm=parseFloat(_.viewerSprueEmbed.value),c(),A.mode==="viewer"&&Mt(!1)}),_.viewerStandOnSprue.addEventListener("change",()=>{A.viewer.standOnSprueBase=_.viewerStandOnSprue.checked,A.mode==="viewer"&&Mt(!0)}),_.viewerIncludeVents.addEventListener("change",()=>{A.viewer.includeVents=_.viewerIncludeVents.checked,A.mode==="viewer"&&Mt(!1)}),_.materialGroup.addEventListener("click",u=>{const l=u.target.closest("[data-mat]");if(!l)return;A.viewport.materialPreset=l.dataset.mat;for(const m of _.materialGroup.querySelectorAll(".tb-btn"))m.classList.toggle("active",m===l);const d=A.viewport.materialPreset==="draft";_.draftLegend.classList.toggle("hidden",!d),ir(),Mt(!1)}),_.pullAxisGroup.addEventListener("click",u=>{const l=u.target.closest("[data-pull]");if(!l)return;vi(l.dataset.pull);const{geometry:d,scale:m}=Ms();d&&(Fu(d,m),Ss(d,m))}),_.toggleWireframe.addEventListener("click",()=>{A.viewport.wireframe=!A.viewport.wireframe,_.toggleWireframe.classList.toggle("active",A.viewport.wireframe),Mt(!1)}),_.toggleParting.addEventListener("click",()=>{A.viewport.showPartingPlane=!A.viewport.showPartingPlane,_.toggleParting.classList.toggle("active",A.viewport.showPartingPlane),En.visible=A.viewport.showPartingPlane}),_.toggleFlask.addEventListener("click",()=>{A.flask.showFlask=!A.flask.showFlask,_.toggleFlask.classList.toggle("active",A.flask.showFlask),wn.visible=A.flask.showFlask}),_.toggleGrid.addEventListener("click",()=>{A.viewport.showGrid=!A.viewport.showGrid,_.toggleGrid.classList.toggle("active",A.viewport.showGrid),jl.visible=A.viewport.showGrid}),_.cameraGroup.addEventListener("click",u=>{const l=u.target.closest("[data-cam]");l&&xs(l.dataset.cam)})}async function Bg(){const i=window.location.hostname;if(!(i!=="127.0.0.1"&&i!=="localhost"))try{const e=await fetch("/api/preloaded");if(!e.ok)return;const t=await e.json();if(!Array.isArray(t)||t.length===0)return;for(const n of t){const s=await fetch(`/api/preloaded/${n.index}`);if(!s.ok)continue;const r=await s.arrayBuffer();Ma(n.name,r,r.byteLength)}A.viewer.files.length>0&&Fi("viewer")}catch{}}function sc(){const i=_.viewport.clientWidth,e=_.viewport.clientHeight;i===0||e===0||(Ot.aspect=i/e,Ot.updateProjectionMatrix(),Jt.setSize(i,e,!0),ir())}const zg=new ResizeObserver(sc);zg.observe(_.viewport);function Ou(){requestAnimationFrame(Ou),it.update(),Jt.render(xn,Ot)}Og();ca();zi();sc();lt(!0);Ou();Bg();
