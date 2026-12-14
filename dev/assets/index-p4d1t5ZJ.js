(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ml="183",xs={ROTATE:0,DOLLY:1,PAN:2},bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zu=0,Jl=1,Ou=2,jr=1,Bu=2,Zs=3,_i=0,jt=1,yt=2,Qn=0,_s=1,Ql=2,ec=3,tc=4,ku=5,Li=100,Vu=101,Gu=102,Hu=103,Wu=104,Xu=200,Yu=201,qu=202,$u=203,mo=204,bo=205,Zu=206,ju=207,Ku=208,Ju=209,Qu=210,ed=211,td=212,nd=213,id=214,go=0,xo=1,_o=2,Ss=3,vo=4,Mo=5,So=6,yo=7,bl=0,sd=1,rd=2,Nn=0,Ph=1,Rh=2,Lh=3,gl=4,Dh=5,Ih=6,Fh=7,Uh=300,ki=301,ys=302,Ta=303,Aa=304,ba=306,Eo=1e3,Kn=1001,wo=1002,kt=1003,ad=1004,xr=1005,Yt=1006,Ca=1007,Fi=1008,dn=1009,Nh=1010,zh=1011,ar=1012,xl=1013,Bn=1014,Tn=1015,ti=1016,_l=1017,vl=1018,or=1020,Oh=35902,Bh=35899,kh=1021,Vh=1022,An=1023,ni=1026,Ui=1027,Ml=1028,Sl=1029,Es=1030,yl=1031,El=1033,Kr=33776,Jr=33777,Qr=33778,ea=33779,To=35840,Ao=35841,Co=35842,Po=35843,Ro=36196,Lo=37492,Do=37496,Io=37488,Fo=37489,Uo=37490,No=37491,zo=37808,Oo=37809,Bo=37810,ko=37811,Vo=37812,Go=37813,Ho=37814,Wo=37815,Xo=37816,Yo=37817,qo=37818,$o=37819,Zo=37820,jo=37821,Ko=36492,Jo=36494,Qo=36495,el=36283,tl=36284,nl=36285,il=36286,od=3200,wl=0,ld=1,pi="",hn="srgb",ws="srgb-linear",sa="linear",ht="srgb",Zi=7680,nc=519,cd=512,hd=513,ud=514,Tl=515,dd=516,fd=517,Al=518,pd=519,ic=35044,sc="300 es",Un=2e3,lr=2001;function md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bd(){const i=ra("canvas");return i.style.display="block",i}const rc={};function ac(...i){const e="THREE."+i.shift();console.log(e,...i)}function Gh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=Gh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Gh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function aa(...i){const e=i.join(" ");e in rc||(rc[e]=!0,We(...i))}function gd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const xd={[go]:xo,[_o]:So,[vo]:yo,[Ss]:Mo,[xo]:go,[So]:_o,[yo]:vo,[Mo]:Ss};class Gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let oc=1234567;const er=Math.PI/180,cr=180/Math.PI;function Hi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e){return(i%e+e)%e}function _d(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vd(i,e,t){return i!==e?(t-i)/(e-i):0}function tr(i,e,t){return(1-t)*i+t*e}function Md(i,e,t,n){return tr(i,e,1-Math.exp(-t*n))}function Sd(i,e=1){return e-Math.abs(Cl(i,e*2)-e)}function yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ed(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Td(i,e){return i+Math.random()*(e-i)}function Ad(i){return i*(.5-Math.random())}function Cd(i){i!==void 0&&(oc=i);let e=oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pd(i){return i*er}function Rd(i){return i*cr}function Ld(i){return(i&i-1)===0&&i!==0}function Dd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Id(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),h=r((e+n)/2),l=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*l,c*u,c*d,o*h);break;case"YZY":i.set(c*d,o*l,c*u,o*h);break;case"ZXZ":i.set(c*u,c*d,o*l,o*h);break;case"XZX":i.set(o*l,c*m,c*f,o*h);break;case"YXY":i.set(c*f,o*l,c*m,o*h);break;case"ZYZ":i.set(c*m,c*f,o*l,o*h);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Bi={DEG2RAD:er,RAD2DEG:cr,generateUUID:Hi,clamp:Qe,euclideanModulo:Cl,mapLinear:_d,inverseLerp:vd,lerp:tr,damp:Md,pingpong:Sd,smoothstep:yd,smootherstep:Ed,randInt:wd,randFloat:Td,randFloatSpread:Ad,seededRandom:Cd,degToRad:Pd,radToDeg:Rd,isPowerOfTwo:Ld,ceilPowerOfTwo:Dd,floorPowerOfTwo:Id,setQuaternionFromProperEuler:Fd,normalize:qt,denormalize:fs};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],h=n[s+1],l=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(u!==g||c!==d||h!==f||l!==m){let b=c*d+h*f+l*m+u*g;b<0&&(d=-d,f=-f,m=-m,g=-g,b=-b);let p=1-o;if(b<.9995){const M=Math.acos(b),v=Math.sin(M);p=Math.sin(p*M)/v,o=Math.sin(o*M)/v,c=c*p+d*o,h=h*p+f*o,l=l*p+m*o,u=u*p+g*o}else{c=c*p+d*o,h=h*p+f*o,l=l*p+m*o,u=u*p+g*o;const M=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=M,h*=M,l*=M,u*=M}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],h=n[s+2],l=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+l*u+c*f-h*d,e[t+1]=c*m+l*d+h*u-o*f,e[t+2]=h*m+l*f+o*d-c*u,e[t+3]=l*m-o*u-c*d-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(n/2),l=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*l*u+h*f*m,this._y=h*f*u-d*l*m,this._z=h*l*m+d*f*u,this._w=h*l*u-d*f*m;break;case"YXZ":this._x=d*l*u+h*f*m,this._y=h*f*u-d*l*m,this._z=h*l*m-d*f*u,this._w=h*l*u+d*f*m;break;case"ZXY":this._x=d*l*u-h*f*m,this._y=h*f*u+d*l*m,this._z=h*l*m+d*f*u,this._w=h*l*u-d*f*m;break;case"ZYX":this._x=d*l*u-h*f*m,this._y=h*f*u+d*l*m,this._z=h*l*m-d*f*u,this._w=h*l*u+d*f*m;break;case"YZX":this._x=d*l*u+h*f*m,this._y=h*f*u+d*l*m,this._z=h*l*m-d*f*u,this._w=h*l*u-d*f*m;break;case"XZY":this._x=d*l*u-h*f*m,this._y=h*f*u-d*l*m,this._z=h*l*m+d*f*u,this._w=h*l*u+d*f*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(l-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+l)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,l=t._w;return this._x=n*l+a*o+s*h-r*c,this._y=s*l+a*c+r*o-n*h,this._z=r*l+a*h+n*c-s*o,this._w=a*l-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const h=Math.acos(o),l=Math.sin(h);c=Math.sin(c*h)/l,t=Math.sin(t*h)/l,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*n),l=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*h+a*u-o*l,this.y=n+c*l+o*h-r*u,this.z=s+c*u+r*l-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pa.copy(this).projectOnVector(e),this.sub(Pa)}reflect(e){return this.sub(Pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pa=new L,lc=new kn;class Ke{constructor(e,t,n,s,r,a,o,c,h){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h)}set(e,t,n,s,r,a,o,c,h){const l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],l=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=s[0],b=s[3],p=s[6],M=s[1],v=s[4],_=s[7],A=s[2],w=s[5],P=s[8];return r[0]=a*g+o*M+c*A,r[3]=a*b+o*v+c*w,r[6]=a*p+o*_+c*P,r[1]=h*g+l*M+u*A,r[4]=h*b+l*v+u*w,r[7]=h*p+l*_+u*P,r[2]=d*g+f*M+m*A,r[5]=d*b+f*v+m*w,r[8]=d*p+f*_+m*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8];return t*a*l-t*o*h-n*r*l+n*o*c+s*r*h-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],u=l*a-o*h,d=o*c-l*r,f=h*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=u*g,e[1]=(s*h-l*n)*g,e[2]=(o*n-s*a)*g,e[3]=d*g,e[4]=(l*t-s*c)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(n*c-h*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ra=new Ke,cc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){const i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return aa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return aa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}const st=Ud();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ji;class Nd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=ra("canvas")),ji.width=e.width,ji.height=e.height;const s=ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ra("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zd=0;class Pl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let Od=0;const Da=new L;class Kt extends Gi{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=Kn,s=Kn,r=Yt,a=Fi,o=An,c=dn,h=Kt.DEFAULT_ANISOTROPY,l=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Hi(),this.name="",this.source=new Pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Eo:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Eo:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Uh;Kt.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,n=0,s=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,h=c[0],l=c[4],u=c[8],d=c[1],f=c[5],m=c[9],g=c[2],b=c[6],p=c[10];if(Math.abs(l-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-b)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+b)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(h+1)/2,_=(f+1)/2,A=(p+1)/2,w=(l+d)/4,P=(u+g)/4,x=(m+b)/4;return v>_&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=P/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=x/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=x/r),this.set(n,s,r,t),this}let M=Math.sqrt((b-m)*(b-m)+(u-g)*(u-g)+(d-l)*(d-l));return Math.abs(M)<.001&&(M=1),this.x=(b-m)/M,this.y=(u-g)/M,this.z=(d-l)/M,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bd extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Kt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Pl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Bd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Hh extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kd extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ct{constructor(e,t,n,s,r,a,o,c,h,l,u,d,f,m,g,b){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,h,l,u,d,f,m,g,b)}set(e,t,n,s,r,a,o,c,h,l,u,d,f,m,g,b){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=l,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*l,f=a*u,m=o*l,g=o*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=f+m*h,t[5]=d-g*h,t[9]=-o*c,t[2]=g-d*h,t[6]=m+f*h,t[10]=a*c}else if(e.order==="YXZ"){const d=c*l,f=c*u,m=h*l,g=h*u;t[0]=d+g*o,t[4]=m*o-f,t[8]=a*h,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=f*o-m,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*l,f=c*u,m=h*l,g=h*u;t[0]=d-g*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*l,t[9]=g-d*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*l,f=a*u,m=o*l,g=o*u;t[0]=c*l,t[4]=m*h-f,t[8]=d*h+g,t[1]=c*u,t[5]=g*h+d,t[9]=f*h-m,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*h,m=o*c,g=o*h;t[0]=c*l,t[4]=g-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-h*l,t[6]=f*u+m,t[10]=d-g*u}else if(e.order==="XZY"){const d=a*c,f=a*h,m=o*c,g=o*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=d*u+g,t[5]=a*l,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*l,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Gd)}lookAt(e,t,n){const s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ai.crossVectors(n,on),ai.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ai.crossVectors(n,on)),ai.normalize(),_r.crossVectors(on,ai),s[0]=ai.x,s[4]=_r.x,s[8]=on.x,s[1]=ai.y,s[5]=_r.y,s[9]=on.y,s[2]=ai.z,s[6]=_r.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],l=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],b=n[10],p=n[14],M=n[3],v=n[7],_=n[11],A=n[15],w=s[0],P=s[4],x=s[8],E=s[12],I=s[1],T=s[5],F=s[9],z=s[13],V=s[2],N=s[6],O=s[10],B=s[14],J=s[3],X=s[7],se=s[11],te=s[15];return r[0]=a*w+o*I+c*V+h*J,r[4]=a*P+o*T+c*N+h*X,r[8]=a*x+o*F+c*O+h*se,r[12]=a*E+o*z+c*B+h*te,r[1]=l*w+u*I+d*V+f*J,r[5]=l*P+u*T+d*N+f*X,r[9]=l*x+u*F+d*O+f*se,r[13]=l*E+u*z+d*B+f*te,r[2]=m*w+g*I+b*V+p*J,r[6]=m*P+g*T+b*N+p*X,r[10]=m*x+g*F+b*O+p*se,r[14]=m*E+g*z+b*B+p*te,r[3]=M*w+v*I+_*V+A*J,r[7]=M*P+v*T+_*N+A*X,r[11]=M*x+v*F+_*O+A*se,r[15]=M*E+v*z+_*B+A*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],l=e[2],u=e[6],d=e[10],f=e[14],m=e[3],g=e[7],b=e[11],p=e[15],M=c*f-h*d,v=o*f-h*u,_=o*d-c*u,A=a*f-h*l,w=a*d-c*l,P=a*u-o*l;return t*(g*M-b*v+p*_)-n*(m*M-b*A+p*w)+s*(m*v-g*A+p*P)-r*(m*_-g*w+b*P)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],u=e[9],d=e[10],f=e[11],m=e[12],g=e[13],b=e[14],p=e[15],M=t*o-n*a,v=t*c-s*a,_=t*h-r*a,A=n*c-s*o,w=n*h-r*o,P=s*h-r*c,x=l*g-u*m,E=l*b-d*m,I=l*p-f*m,T=u*b-d*g,F=u*p-f*g,z=d*p-f*b,V=M*z-v*F+_*T+A*I-w*E+P*x;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/V;return e[0]=(o*z-c*F+h*T)*N,e[1]=(s*F-n*z-r*T)*N,e[2]=(g*P-b*w+p*A)*N,e[3]=(d*w-u*P-f*A)*N,e[4]=(c*I-a*z-h*E)*N,e[5]=(t*z-s*I+r*E)*N,e[6]=(b*_-m*P-p*v)*N,e[7]=(l*P-d*_+f*v)*N,e[8]=(a*F-o*I+h*x)*N,e[9]=(n*I-t*F-r*x)*N,e[10]=(m*w-g*_+p*M)*N,e[11]=(u*_-l*w-f*M)*N,e[12]=(o*E-a*T-c*x)*N,e[13]=(t*T-n*E+s*x)*N,e[14]=(g*v-m*A-b*M)*N,e[15]=(l*A-u*v+d*M)*N,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,h=r*a,l=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,l*o+n,l*c-s*a,0,h*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,l=a+a,u=o+o,d=r*h,f=r*l,m=r*u,g=a*l,b=a*u,p=o*u,M=c*h,v=c*l,_=c*u,A=n.x,w=n.y,P=n.z;return s[0]=(1-(g+p))*A,s[1]=(f+_)*A,s[2]=(m-v)*A,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+p))*w,s[6]=(b+M)*w,s[7]=0,s[8]=(m+v)*P,s[9]=(b-M)*P,s[10]=(1-(d+g))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ki.set(s[0],s[1],s[2]).length();const o=Ki.set(s[4],s[5],s[6]).length(),c=Ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);const h=1/a,l=1/o,u=1/c;return _n.elements[0]*=h,_n.elements[1]*=h,_n.elements[2]*=h,_n.elements[4]*=l,_n.elements[5]*=l,_n.elements[6]*=l,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Un,c=!1){const h=this.elements,l=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let m,g;if(c)m=r/(a-r),g=a*r/(a-r);else if(o===Un)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===lr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un,c=!1){const h=this.elements,l=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,g;if(c)m=1/(a-r),g=a/(a-r);else if(o===Un)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===lr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ki=new L,_n=new ct,Vd=new L(0,0,0),Gd=new L(1,1,1),ai=new L,_r=new L,on=new L,uc=new ct,dc=new kn;class Cn{constructor(e=0,t=0,n=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],l=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class Rl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hd=0;const fc=new L,Ji=new kn,Hn=new ct,vr=new L,Ns=new L,Wd=new L,Xd=new kn,pc=new L(1,0,0),mc=new L(0,1,0),bc=new L(0,0,1),gc={type:"added"},Yd={type:"removed"},Qi={type:"childadded",child:null},Ia={type:"childremoved",child:null};class zt extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new L,t=new Cn,n=new kn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ke}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ns,vr,this.up):Hn.lookAt(vr,Ns,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){const u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),h=a(e.textures),l=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const h in o){const l=o[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}zt.DEFAULT_UP=new L(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jn extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qd={type:"move"};class Fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const g of e.hand.values()){const b=t.getJointPose(g,n),p=this._getHandJoint(h,g);b!==null&&(p.matrix.fromArray(b.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=b.radius),p.visible=b!==null}const l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=l.position.distanceTo(u.position),f=.02,m=.005;h.inputState.pinching&&d>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Ua(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class tt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Cl(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ua(a,r,e+1/3),this.g=Ua(a,r,e),this.b=Ua(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){const n=Wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return st.workingToColorSpace(Ht.copy(this),e),Math.round(Qe(Ht.r*255,0,255))*65536+Math.round(Qe(Ht.g*255,0,255))*256+Math.round(Qe(Ht.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Ht.copy(this),t);const n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,h;const l=(o+a)/2;if(o===a)c=0,h=0;else{const u=a-o;switch(h=l<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=hn){st.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,s=Ht.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Mr);const n=tr(oi.h,Mr.h,t),s=tr(oi.s,Mr.s,t),r=tr(oi.l,Mr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new tt;tt.NAMES=Wh;class Xh extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vn=new L,Wn=new L,Na=new L,Xn=new L,es=new L,ts=new L,xc=new L,za=new L,Oa=new L,Ba=new L,ka=new Et,Va=new Et,Ga=new Et;class wn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),Wn.subVectors(n,t),Na.subVectors(e,t);const a=vn.dot(vn),o=vn.dot(Wn),c=vn.dot(Na),h=Wn.dot(Wn),l=Wn.dot(Na),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(h*c-o*l)*d,m=(a*l-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(a,Xn.y),c.addScaledVector(o,Xn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ka.setScalar(0),Va.setScalar(0),Ga.setScalar(0),ka.fromBufferAttribute(e,t),Va.fromBufferAttribute(e,n),Ga.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ka,r.x),a.addScaledVector(Va,r.y),a.addScaledVector(Ga,r.z),a}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),Wn.subVectors(e,t),vn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),vn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return wn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;es.subVectors(s,n),ts.subVectors(r,n),za.subVectors(e,n);const c=es.dot(za),h=ts.dot(za);if(c<=0&&h<=0)return t.copy(n);Oa.subVectors(e,s);const l=es.dot(Oa),u=ts.dot(Oa);if(l>=0&&u<=l)return t.copy(s);const d=c*u-l*h;if(d<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(n).addScaledVector(es,a);Ba.subVectors(e,r);const f=es.dot(Ba),m=ts.dot(Ba);if(m>=0&&f<=m)return t.copy(r);const g=f*h-c*m;if(g<=0&&h>=0&&m<=0)return o=h/(h-m),t.copy(n).addScaledVector(ts,o);const b=l*m-f*u;if(b<=0&&u-l>=0&&f-m>=0)return xc.subVectors(r,s),o=(u-l)/(u-l+(f-m)),t.copy(s).addScaledVector(xc,o);const p=1/(b+g+d);return a=g*p,o=d*p,t.copy(n).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Vn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(e.matrixWorld),this.union(Sr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),yr.subVectors(this.max,zs),ns.subVectors(e.a,zs),is.subVectors(e.b,zs),ss.subVectors(e.c,zs),li.subVectors(is,ns),ci.subVectors(ss,is),Ei.subVectors(ns,ss);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ei.z,Ei.y,li.z,0,-li.x,ci.z,0,-ci.x,Ei.z,0,-Ei.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ei.y,Ei.x,0];return!Ha(t,ns,is,ss,yr)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,ns,is,ss,yr))?!1:(Er.crossVectors(li,ci),t=[Er.x,Er.y,Er.z],Ha(t,ns,is,ss,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,Sr=new Vn,ns=new L,is=new L,ss=new L,li=new L,ci=new L,Ei=new L,zs=new L,yr=new L,Er=new L,wi=new L;function Ha(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wi.fromArray(i,r);const o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=e.dot(wi),h=t.dot(wi),l=n.dot(wi);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}const Ct=new L,wr=new ge;let $d=0;class Lt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$d++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wr.fromBufferAttribute(this,t),wr.applyMatrix3(e),this.setXY(t,wr.x,wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}}class Yh extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qh extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class xt extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Zd=new Vn,Os=new L,Wa=new L;class Wi{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);const t=Os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(Wa)),this.expandByPoint(Os.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jd=0;const bn=new ct,Xa=new zt,rs=new L,ln=new Vn,Bs=new Vn,Ut=new L;class _t extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(md(e)?qh:Yh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(ln.min,Bs.min),ln.expandByPoint(Ut),Ut.addVectors(ln.max,Bs.max),ln.expandByPoint(Ut)):(ln.expandByPoint(Bs.min),ln.expandByPoint(Bs.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)Ut.fromBufferAttribute(o,h),c&&(rs.fromBufferAttribute(e,h),Ut.add(rs)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let x=0;x<n.count;x++)o[x]=new L,c[x]=new L;const h=new L,l=new L,u=new L,d=new ge,f=new ge,m=new ge,g=new L,b=new L;function p(x,E,I){h.fromBufferAttribute(n,x),l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,I),l.sub(h),u.sub(h),f.sub(d),m.sub(d);const T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),b.copy(u).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(T),o[x].add(g),o[E].add(g),o[I].add(g),c[x].add(b),c[E].add(b),c[I].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let x=0,E=M.length;x<E;++x){const I=M[x],T=I.start,F=I.count;for(let z=T,V=T+F;z<V;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const v=new L,_=new L,A=new L,w=new L;function P(x){A.fromBufferAttribute(s,x),w.copy(A);const E=o[x];v.copy(E),v.sub(A.multiplyScalar(A.dot(E))).normalize(),_.crossVectors(w,E);const T=_.dot(c[x])<0?-1:1;a.setXYZW(x,v.x,v.y,v.z,T)}for(let x=0,E=M.length;x<E;++x){const I=M[x],T=I.start,F=I.count;for(let z=T,V=T+F;z<V;z+=3)P(e.getX(z+0)),P(e.getX(z+1)),P(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,c=new L,h=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),g=e.getX(d+1),b=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,b),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),h.fromBufferAttribute(n,b),o.add(l),c.add(l),h.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(b,h.x,h.y,h.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,c){const h=o.array,l=o.itemSize,u=o.normalized,d=new h.constructor(c.length*l);let f=0,m=0;for(let g=0,b=c.length;g<b;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*l;for(let p=0;p<l;p++)d[m++]=h[f++]}return new Lt(d,l,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new _t,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],h=e(c,n);t.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const c=[],h=r[o];for(let l=0,u=h.length;l<u;l++){const d=h[l],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const h=n[c];e.data.attributes[c]=h.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],l=[];for(let u=0,d=h.length;u<d;u++){const f=h[u];l.push(f.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const h in s){const l=s[h];this.setAttribute(h,l.clone(t))}const r=e.morphAttributes;for(const h in r){const l=[],u=r[h];for(let d=0,f=u.length;d<f;d++)l.push(u[d].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,l=a.length;h<l;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Kd=0;class Xi extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=_s,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=bo,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mo&&(n.blendSrc=this.blendSrc),this.blendDst!==bo&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const qn=new L,Ya=new L,Tr=new L,hi=new L,qa=new L,Ar=new L,$a=new L;class ga{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ya.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Ya);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Tr),o=hi.dot(this.direction),c=-hi.dot(Tr),h=hi.lengthSq(),l=Math.abs(1-a*a);let u,d,f,m;if(l>0)if(u=a*c-o,d=a*o-c,m=r*l,u>=0)if(d>=-m)if(d<=m){const g=1/l;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+h}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+h;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+h;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+h):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ya).addScaledVector(Tr,d),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(n=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),l>=0?(r=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){qa.subVectors(t,e),Ar.subVectors(n,e),$a.crossVectors(qa,Ar);let a=this.direction.dot($a),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,e);const c=o*this.direction.dot(Ar.crossVectors(hi,Ar));if(c<0)return null;const h=o*this.direction.dot(qa.cross(hi));if(h<0||c+h>a)return null;const l=-o*hi.dot($a);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rn extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _c=new ct,Ti=new ga,Cr=new Wi,vc=new L,Pr=new L,Rr=new L,Lr=new L,Za=new L,Dr=new L,Mc=new L,Ir=new L;class ut extends zt{constructor(e=new _t,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const l=o[c],u=r[c];l!==0&&(Za.fromBufferAttribute(u,e),a?Dr.addScaledVector(Za,l):Dr.addScaledVector(Za.sub(t),l))}t.add(Dr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(Cr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Cr,vc)===null||Ti.origin.distanceToSquared(vc)>(e.far-e.near)**2))&&(_c.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(_c),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){const b=d[m],p=a[b.materialIndex],M=Math.max(b.start,f.start),v=Math.min(o.count,Math.min(b.start+b.count,f.start+f.count));for(let _=M,A=v;_<A;_+=3){const w=o.getX(_),P=o.getX(_+1),x=o.getX(_+2);s=Fr(this,p,e,n,h,l,u,w,P,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let b=m,p=g;b<p;b+=3){const M=o.getX(b),v=o.getX(b+1),_=o.getX(b+2);s=Fr(this,a,e,n,h,l,u,M,v,_),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){const b=d[m],p=a[b.materialIndex],M=Math.max(b.start,f.start),v=Math.min(c.count,Math.min(b.start+b.count,f.start+f.count));for(let _=M,A=v;_<A;_+=3){const w=_,P=_+1,x=_+2;s=Fr(this,p,e,n,h,l,u,w,P,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=b.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let b=m,p=g;b<p;b+=3){const M=b,v=b+1,_=b+2;s=Fr(this,a,e,n,h,l,u,M,v,_),s&&(s.faceIndex=Math.floor(b/3),t.push(s))}}}}function Jd(i,e,t,n,s,r,a,o){let c;if(e.side===jt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===_i,o),c===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(Ir);return h<t.near||h>t.far?null:{distance:h,point:Ir.clone(),object:i}}function Fr(i,e,t,n,s,r,a,o,c,h){i.getVertexPosition(o,Pr),i.getVertexPosition(c,Rr),i.getVertexPosition(h,Lr);const l=Jd(i,e,t,n,Pr,Rr,Lr,Mc);if(l){const u=new L;wn.getBarycoord(Mc,Pr,Rr,Lr,u),s&&(l.uv=wn.getInterpolatedAttribute(s,o,c,h,u,new ge)),r&&(l.uv1=wn.getInterpolatedAttribute(r,o,c,h,u,new ge)),a&&(l.normal=wn.getInterpolatedAttribute(a,o,c,h,u,new L),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a:o,b:c,c:h,normal:new L,materialIndex:0};wn.getNormal(Pr,Rr,Lr,d.normal),l.face=d,l.barycoord=u}return l}class $h extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,c,h=kt,l=kt,u,d){super(null,a,o,c,h,l,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sc extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const as=new ct,yc=new ct,Ur=[],Ec=new Vn,Qd=new ct,ks=new ut,Vs=new Wi;class e1 extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sc(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Ec.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(Ec)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Vs.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),yc.multiplyMatrices(n,as),ks.matrixWorld=yc,ks.raycast(e,Ur);for(let a=0,o=Ur.length;a<o;a++){const c=Ur[a];c.instanceId=r,c.object=this,t.push(c)}Ur.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $h(new Float32Array(s*this.count),s,this.count,Ml,Tn));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ja=new L,t1=new L,n1=new Ke;class Zn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ja.subVectors(n,t).cross(t1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||n1.getNormalMatrix(e),s=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new Wi,i1=new ge(.5,.5),Nr=new L;class Ll{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],h=r[3],l=r[4],u=r[5],d=r[6],f=r[7],m=r[8],g=r[9],b=r[10],p=r[11],M=r[12],v=r[13],_=r[14],A=r[15];if(s[0].setComponents(h-a,f-l,p-m,A-M).normalize(),s[1].setComponents(h+a,f+l,p+m,A+M).normalize(),s[2].setComponents(h+o,f+u,p+g,A+v).normalize(),s[3].setComponents(h-o,f-u,p-g,A-v).normalize(),n)s[4].setComponents(c,d,b,_).normalize(),s[5].setComponents(h-c,f-d,p-b,A-_).normalize();else if(s[4].setComponents(h-c,f-d,p-b,A-_).normalize(),t===Un)s[5].setComponents(h+c,f+d,p+b,A+_).normalize();else if(t===lr)s[5].setComponents(c,d,b,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);const t=i1.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Nr.x=s.normal.x>0?e.max.x:e.min.x,Nr.y=s.normal.y>0?e.max.y:e.min.y,Nr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ps extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const oa=new L,la=new L,wc=new ct,Gs=new ga,zr=new Wi,Ka=new L,Tc=new L;class xa extends zt{constructor(e=new _t,t=new Ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)oa.fromBufferAttribute(t,s-1),la.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=oa.distanceTo(la);e.setAttribute("lineDistance",new xt(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,e.ray.intersectsSphere(zr)===!1)return;wc.copy(s).invert(),Gs.copy(e.ray).applyMatrix4(wc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=f,b=m-1;g<b;g+=h){const p=l.getX(g),M=l.getX(g+1),v=Or(this,e,Gs,c,p,M,g);v&&t.push(v)}if(this.isLineLoop){const g=l.getX(m-1),b=l.getX(f),p=Or(this,e,Gs,c,g,b,m-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=f,b=m-1;g<b;g+=h){const p=Or(this,e,Gs,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=Or(this,e,Gs,c,m-1,f,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Or(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(oa.fromBufferAttribute(o,s),la.fromBufferAttribute(o,r),t.distanceSqToSegment(oa,la,Ka,Tc)>n)return;Ka.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Ka);if(!(h<e.near||h>e.far))return{distance:h,point:Tc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Ac=new L,Cc=new L;class s1 extends xa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ac.fromBufferAttribute(t,s),Cc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ac.distanceTo(Cc);e.setAttribute("lineDistance",new xt(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class r1 extends xa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Zh extends Kt{constructor(e=[],t=ki,n,s,r,a,o,c,h,l){super(e,t,n,s,r,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hr extends Kt{constructor(e,t,n=Bn,s,r,a,o=kt,c=kt,h,l=ni,u=1){if(l!==ni&&l!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,c,l,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class a1 extends hr{constructor(e,t=Bn,n=ki,s,r,a=kt,o=kt,c,h=ni){const l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,s,r,a,o,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class jh extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Rs extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],h=[],l=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(u,2));function m(g,b,p,M,v,_,A,w,P,x,E){const I=_/P,T=A/x,F=_/2,z=A/2,V=w/2,N=P+1,O=x+1;let B=0,J=0;const X=new L;for(let se=0;se<O;se++){const te=se*T-z;for(let ae=0;ae<N;ae++){const xe=ae*I-F;X[g]=xe*M,X[b]=te*v,X[p]=V,h.push(X.x,X.y,X.z),X[g]=0,X[b]=0,X[p]=w>0?1:-1,l.push(X.x,X.y,X.z),u.push(ae/P),u.push(1-se/x),B+=1}}for(let se=0;se<x;se++)for(let te=0;te<P;te++){const ae=d+te+N*se,xe=d+te+N*(se+1),He=d+(te+1)+N*(se+1),Ze=d+(te+1)+N*se;c.push(ae,xe,Ze),c.push(xe,He,Ze),J+=6}o.addGroup(f,J,E),f+=J,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Dl extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const h=this;s=Math.floor(s),r=Math.floor(r);const l=[],u=[],d=[],f=[];let m=0;const g=[],b=n/2;let p=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(f,2));function M(){const _=new L,A=new L;let w=0;const P=(t-e)/n;for(let x=0;x<=r;x++){const E=[],I=x/r,T=I*(t-e)+e;for(let F=0;F<=s;F++){const z=F/s,V=z*c+o,N=Math.sin(V),O=Math.cos(V);A.x=T*N,A.y=-I*n+b,A.z=T*O,u.push(A.x,A.y,A.z),_.set(N,P,O).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-I),E.push(m++)}g.push(E)}for(let x=0;x<s;x++)for(let E=0;E<r;E++){const I=g[E][x],T=g[E+1][x],F=g[E+1][x+1],z=g[E][x+1];(e>0||E!==0)&&(l.push(I,T,z),w+=3),(t>0||E!==r-1)&&(l.push(T,F,z),w+=3)}h.addGroup(p,w,0),p+=w}function v(_){const A=m,w=new ge,P=new L;let x=0;const E=_===!0?e:t,I=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,b*I,0),d.push(0,I,0),f.push(.5,.5),m++;const T=m;for(let F=0;F<=s;F++){const V=F/s*c+o,N=Math.cos(V),O=Math.sin(V);P.x=E*O,P.y=b*I,P.z=E*N,u.push(P.x,P.y,P.z),d.push(0,I,0),w.x=N*.5+.5,w.y=O*.5*I+.5,f.push(w.x,w.y),m++}for(let F=0;F<s;F++){const z=A+F,V=T+F;_===!0?l.push(V,V+1,z):l.push(V+1,V,z),x+=3}h.addGroup(p,x,_===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const l=n[s],d=n[s+1]-l,f=(a-l)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ge:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,s=[],r=[],a=[],o=new L,c=new ct;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let h=Number.MAX_VALUE;const l=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=h&&(h=l,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Qe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Il extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=h-this.aY;c=d*l-f*u+this.aX,h=d*u+f*l+this.aY}return n.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class o1 extends Il{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Fl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,l,u){let d=(a-r)/h-(o-r)/(h+l)+(o-a)/l,f=(o-a)/l-(c-a)/(l+u)+(c-o)/u;d*=l,f*=l,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Br=new L,Ja=new Fl,Qa=new Fl,eo=new Fl;class l1 extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,l;this.closed||o>0?h=s[(o-1)%r]:(Br.subVectors(s[0],s[1]).add(s[0]),h=Br);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?l=s[(o+2)%r]:(Br.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Br),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(h.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(l),f);g<1e-4&&(g=1),m<1e-4&&(m=g),b<1e-4&&(b=g),Ja.initNonuniformCatmullRom(h.x,u.x,d.x,l.x,m,g,b),Qa.initNonuniformCatmullRom(h.y,u.y,d.y,l.y,m,g,b),eo.initNonuniformCatmullRom(h.z,u.z,d.z,l.z,m,g,b)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(h.x,u.x,d.x,l.x,this.tension),Qa.initCatmullRom(h.y,u.y,d.y,l.y,this.tension),eo.initCatmullRom(h.z,u.z,d.z,l.z,this.tension));return n.set(Ja.calc(c),Qa.calc(c),eo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function c1(i,e){const t=1-i;return t*t*e}function h1(i,e){return 2*(1-i)*i*e}function u1(i,e){return i*i*e}function nr(i,e,t,n){return c1(i,e)+h1(i,t)+u1(i,n)}function d1(i,e){const t=1-i;return t*t*t*e}function f1(i,e){const t=1-i;return 3*t*t*i*e}function p1(i,e){return 3*(1-i)*i*i*e}function m1(i,e){return i*i*i*e}function ir(i,e,t,n,s){return d1(i,e)+f1(i,t)+p1(i,n)+m1(i,s)}class Kh extends Gn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class b1 extends Gn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y),ir(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jh extends Gn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class g1 extends Gn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qh extends Gn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class x1 extends Gn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y),nr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eu extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],l=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Pc(o,c.x,h.x,l.x,u.x),Pc(o,c.y,h.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var sl=Object.freeze({__proto__:null,ArcCurve:o1,CatmullRomCurve3:l1,CubicBezierCurve:Kh,CubicBezierCurve3:b1,EllipseCurve:Il,LineCurve:Jh,LineCurve3:g1,QuadraticBezierCurve:Qh,QuadraticBezierCurve3:x1,SplineCurve:eu});class _1 extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){const l=c[h];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new sl[s.type]().fromJSON(s))}return this}}class rl extends _1{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Jh(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Qh(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Kh(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new eu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+h,t+l,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const h=new Il(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ta extends rl{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new rl().fromJSON(s))}return this}}function v1(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=tu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=w1(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let l=o,u=c;for(let d=t;d<s;d+=t){const f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>l&&(l=f),m>u&&(u=m)}h=Math.max(l-o,u-c),h=h!==0?32767/h:0}return ur(r,a,t,o,c,h,0),a}function tu(i,e,t,n,s){let r;if(s===N1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Rc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Rc(a/n|0,i[a],i[a+1],r);return r&&Ts(r,r.next)&&(fr(r),r=r.next),r}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ts(t,t.next)||Mt(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ur(i,e,t,n,s,r,a){if(!i)return;!a&&r&&R1(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,h=i.next;if(r?S1(i,n,s,r):M1(i)){e.push(c.i,i.i,h.i),fr(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=y1(Vi(i),e),ur(i,e,t,n,s,r,2)):a===2&&E1(i,e,t,n,s,r):ur(Vi(i),e,t,n,s,r,1);break}}}function M1(i){const e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,h=n.y,l=Math.min(s,r,a),u=Math.min(o,c,h),d=Math.max(s,r,a),f=Math.max(o,c,h);let m=n.next;for(;m!==e;){if(m.x>=l&&m.x<=d&&m.y>=u&&m.y<=f&&js(s,o,r,c,a,h,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function S1(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Mt(s,r,a)>=0)return!1;const o=s.x,c=r.x,h=a.x,l=s.y,u=r.y,d=a.y,f=Math.min(o,c,h),m=Math.min(l,u,d),g=Math.max(o,c,h),b=Math.max(l,u,d),p=al(f,m,e,t,n),M=al(g,b,e,t,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=g&&v.y>=m&&v.y<=b&&v!==s&&v!==a&&js(o,l,c,u,h,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=g&&_.y>=m&&_.y<=b&&_!==s&&_!==a&&js(o,l,c,u,h,d,_.x,_.y)&&Mt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=g&&v.y>=m&&v.y<=b&&v!==s&&v!==a&&js(o,l,c,u,h,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=g&&_.y>=m&&_.y<=b&&_!==s&&_!==a&&js(o,l,c,u,h,d,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function y1(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ts(n,s)&&iu(n,t,t.next,s)&&dr(n,s)&&dr(s,n)&&(e.push(n.i,t.i,s.i),fr(t),fr(t.next),t=i=s),t=t.next}while(t!==i);return Vi(t)}function E1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&I1(a,o)){let c=su(a,o);a=Vi(a,a.next),c=Vi(c,c.next),ur(a,e,t,n,s,r,0),ur(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function w1(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,h=tu(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(D1(h))}s.sort(T1);for(let r=0;r<s.length;r++)t=A1(s[r],t);return t}function T1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function A1(i,e){const t=C1(i,e);if(!t)return e;const n=su(t,i);return Vi(n,n.next),Vi(t,t.next)}function C1(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ts(i,t))return t;do{if(Ts(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,h=a.y;let l=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&nu(s<h?n:r,s,c,h,s<h?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);dr(t,i)&&(u<l||u===l&&(t.x>a.x||t.x===a.x&&P1(a,t)))&&(a=t,l=u)}t=t.next}while(t!==o);return a}function P1(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function R1(i,e,t,n){let s=i;do s.z===0&&(s.z=al(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L1(s)}function L1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function al(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function D1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function nu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function js(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&nu(i,e,t,n,s,r,a,o)}function I1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!F1(i,e)&&(dr(i,e)&&dr(e,i)&&U1(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||Ts(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ts(i,e){return i.x===e.x&&i.y===e.y}function iu(i,e,t,n){const s=Vr(Mt(i,e,t)),r=Vr(Mt(i,e,n)),a=Vr(Mt(t,n,i)),o=Vr(Mt(t,n,e));return!!(s!==r&&a!==o||s===0&&kr(i,t,e)||r===0&&kr(i,n,e)||a===0&&kr(t,i,n)||o===0&&kr(t,e,n))}function kr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Vr(i){return i>0?1:i<0?-1:0}function F1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&iu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function dr(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function U1(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function su(i,e){const t=ol(i.i,i.x,i.y),n=ol(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rc(i,e,t,n){const s=ol(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class z1{static triangulate(e,t,n=2){return v1(e,t,n)}}class Ni{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ni.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Lc(e),Dc(n,e);let a=e.length;t.forEach(Lc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Dc(n,t[c]);const o=z1.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Lc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class _a extends _t{constructor(e=new ta([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const h=e[o];a(h)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){const c=[],h=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,b=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:O1;let v,_=!1,A,w,P,x;if(p){v=p.getSpacedPoints(l),_=!0,d=!1;const ie=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(l,ie),w=new L,P=new L,x=new L}d||(b=0,f=0,m=0,g=0);const E=o.extractPoints(h);let I=E.shape;const T=E.holes;if(!Ni.isClockWise(I)){I=I.reverse();for(let ie=0,le=T.length;ie<le;ie++){const j=T[ie];Ni.isClockWise(j)&&(T[ie]=j.reverse())}}function z(ie){const j=10000000000000001e-36;let ue=ie[0];for(let U=1;U<=ie.length;U++){const Fe=U%ie.length,be=ie[Fe],Ue=be.x-ue.x,ce=be.y-ue.y,D=Ue*Ue+ce*ce,y=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(ue.x),Math.abs(ue.y)),G=j*y*y;if(D<=G){ie.splice(Fe,1),U--;continue}ue=be}}z(I),T.forEach(z);const V=T.length,N=I;for(let ie=0;ie<V;ie++){const le=T[ie];I=I.concat(le)}function O(ie,le,j){return le||nt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(le,j)}const B=I.length;function J(ie,le,j){let ue,U,Fe;const be=ie.x-le.x,Ue=ie.y-le.y,ce=j.x-ie.x,D=j.y-ie.y,y=be*be+Ue*Ue,G=be*D-Ue*ce;if(Math.abs(G)>Number.EPSILON){const K=Math.sqrt(y),re=Math.sqrt(ce*ce+D*D),ee=le.x-Ue/K,Me=le.y+be/K,fe=j.x-D/re,Ne=j.y+ce/re,Ve=((fe-ee)*D-(Ne-Me)*ce)/(be*D-Ue*ce);ue=ee+be*Ve-ie.x,U=Me+Ue*Ve-ie.y;const he=ue*ue+U*U;if(he<=2)return new ge(ue,U);Fe=Math.sqrt(he/2)}else{let K=!1;be>Number.EPSILON?ce>Number.EPSILON&&(K=!0):be<-Number.EPSILON?ce<-Number.EPSILON&&(K=!0):Math.sign(Ue)===Math.sign(D)&&(K=!0),K?(ue=-Ue,U=be,Fe=Math.sqrt(y)):(ue=be,U=Ue,Fe=Math.sqrt(y/2))}return new ge(ue/Fe,U/Fe)}const X=[];for(let ie=0,le=N.length,j=le-1,ue=ie+1;ie<le;ie++,j++,ue++)j===le&&(j=0),ue===le&&(ue=0),X[ie]=J(N[ie],N[j],N[ue]);const se=[];let te,ae=X.concat();for(let ie=0,le=V;ie<le;ie++){const j=T[ie];te=[];for(let ue=0,U=j.length,Fe=U-1,be=ue+1;ue<U;ue++,Fe++,be++)Fe===U&&(Fe=0),be===U&&(be=0),te[ue]=J(j[ue],j[Fe],j[be]);se.push(te),ae=ae.concat(te)}let xe;if(b===0)xe=Ni.triangulateShape(N,T);else{const ie=[],le=[];for(let j=0;j<b;j++){const ue=j/b,U=f*Math.cos(ue*Math.PI/2),Fe=m*Math.sin(ue*Math.PI/2)+g;for(let be=0,Ue=N.length;be<Ue;be++){const ce=O(N[be],X[be],Fe);Se(ce.x,ce.y,-U),ue===0&&ie.push(ce)}for(let be=0,Ue=V;be<Ue;be++){const ce=T[be];te=se[be];const D=[];for(let y=0,G=ce.length;y<G;y++){const K=O(ce[y],te[y],Fe);Se(K.x,K.y,-U),ue===0&&D.push(K)}ue===0&&le.push(D)}}xe=Ni.triangulateShape(ie,le)}const He=xe.length,Ze=m+g;for(let ie=0;ie<B;ie++){const le=d?O(I[ie],ae[ie],Ze):I[ie];_?(P.copy(A.normals[0]).multiplyScalar(le.x),w.copy(A.binormals[0]).multiplyScalar(le.y),x.copy(v[0]).add(P).add(w),Se(x.x,x.y,x.z)):Se(le.x,le.y,0)}for(let ie=1;ie<=l;ie++)for(let le=0;le<B;le++){const j=d?O(I[le],ae[le],Ze):I[le];_?(P.copy(A.normals[ie]).multiplyScalar(j.x),w.copy(A.binormals[ie]).multiplyScalar(j.y),x.copy(v[ie]).add(P).add(w),Se(x.x,x.y,x.z)):Se(j.x,j.y,u/l*ie)}for(let ie=b-1;ie>=0;ie--){const le=ie/b,j=f*Math.cos(le*Math.PI/2),ue=m*Math.sin(le*Math.PI/2)+g;for(let U=0,Fe=N.length;U<Fe;U++){const be=O(N[U],X[U],ue);Se(be.x,be.y,u+j)}for(let U=0,Fe=T.length;U<Fe;U++){const be=T[U];te=se[U];for(let Ue=0,ce=be.length;Ue<ce;Ue++){const D=O(be[Ue],te[Ue],ue);_?Se(D.x,D.y+v[l-1].y,v[l-1].x+j):Se(D.x,D.y,u+j)}}}$(),ne();function $(){const ie=s.length/3;if(d){let le=0,j=B*le;for(let ue=0;ue<He;ue++){const U=xe[ue];ve(U[2]+j,U[1]+j,U[0]+j)}le=l+b*2,j=B*le;for(let ue=0;ue<He;ue++){const U=xe[ue];ve(U[0]+j,U[1]+j,U[2]+j)}}else{for(let le=0;le<He;le++){const j=xe[le];ve(j[2],j[1],j[0])}for(let le=0;le<He;le++){const j=xe[le];ve(j[0]+B*l,j[1]+B*l,j[2]+B*l)}}n.addGroup(ie,s.length/3-ie,0)}function ne(){const ie=s.length/3;let le=0;oe(N,le),le+=N.length;for(let j=0,ue=T.length;j<ue;j++){const U=T[j];oe(U,le),le+=U.length}n.addGroup(ie,s.length/3-ie,1)}function oe(ie,le){let j=ie.length;for(;--j>=0;){const ue=j;let U=j-1;U<0&&(U=ie.length-1);for(let Fe=0,be=l+b*2;Fe<be;Fe++){const Ue=B*Fe,ce=B*(Fe+1),D=le+ue+Ue,y=le+U+Ue,G=le+U+ce,K=le+ue+ce;Re(D,y,G,K)}}}function Se(ie,le,j){c.push(ie),c.push(le),c.push(j)}function ve(ie,le,j){Xe(ie),Xe(le),Xe(j);const ue=s.length/3,U=M.generateTopUV(n,s,ue-3,ue-2,ue-1);Oe(U[0]),Oe(U[1]),Oe(U[2])}function Re(ie,le,j,ue){Xe(ie),Xe(le),Xe(ue),Xe(le),Xe(j),Xe(ue);const U=s.length/3,Fe=M.generateSideWallUV(n,s,U-6,U-3,U-2,U-1);Oe(Fe[0]),Oe(Fe[1]),Oe(Fe[3]),Oe(Fe[1]),Oe(Fe[2]),Oe(Fe[3])}function Xe(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function Oe(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return B1(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sl[s.type]().fromJSON(s)),new _a(n,e.options)}}const O1={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],h=e[s*3],l=e[s*3+1];return[new ge(r,a),new ge(o,c),new ge(h,l)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],h=e[n*3],l=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],g=e[r*3],b=e[r*3+1],p=e[r*3+2];return Math.abs(o-l)<Math.abs(a-h)?[new ge(a,1-c),new ge(h,1-u),new ge(d,1-m),new ge(g,1-p)]:[new ge(o,1-c),new ge(l,1-u),new ge(f,1-m),new ge(b,1-p)]}};function B1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ls extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),h=o+1,l=c+1,u=e/o,d=t/c,f=[],m=[],g=[],b=[];for(let p=0;p<l;p++){const M=p*d-a;for(let v=0;v<h;v++){const _=v*u-r;m.push(_,-M,0),g.push(0,0,1),b.push(v/o),b.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const v=M+h*p,_=M+h*(p+1),A=M+1+h*(p+1),w=M+1+h*p;f.push(v,_,w),f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(g,3)),this.setAttribute("uv",new xt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ul extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let h=0;const l=[],u=new L,d=new L,f=[],m=[],g=[],b=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),b.push(w+_,1-v),M.push(h++)}l.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const v=l[p][M+1],_=l[p][M],A=l[p+1][M],w=l[p+1][M+1];(p!==0||a>0)&&f.push(v,_,w),(p!==n-1||c<Math.PI)&&f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(g,3)),this.setAttribute("uv",new xt(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function As(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function $t(i){const e={};for(let t=0;t<i.length;t++){const n=As(i[t]);for(const s in n)e[s]=n[s]}return e}function k1(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ru(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const V1={clone:As,merge:$t};var G1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G1,this.fragmentShader=H1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=k1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class W1 extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zi extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class X1 extends Xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Y1 extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class q1 extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $1 extends Ps{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Ic={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Z1{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){const u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=h.length;u<d;u+=2){const f=h[u],m=h[u+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const j1=new Z1;class va{constructor(e){this.manager=e!==void 0?e:j1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}va.DEFAULT_MATERIAL_NAME="__DEFAULT";const $n={};class K1 extends Error{constructor(e,t){super(e),this.response=t}}class au extends va{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ic.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if($n[e]!==void 0){$n[e].push({onLoad:t,onProgress:n,onError:s});return}$n[e]=[],$n[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const l=$n[e],u=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let g=0;const b=new ReadableStream({start(p){M();function M(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{g+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:f});for(let w=0,P=l.length;w<P;w++){const x=l[w];x.onProgress&&x.onProgress(A)}p.enqueue(_),M()}},v=>{p.error(v)})}}});return new Response(b)}else throw new K1(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(l=>new DOMParser().parseFromString(l,o));case"json":return h.json();default:if(o==="")return h.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return h.arrayBuffer().then(m=>f.decode(m))}}}).then(h=>{Ic.add(`file:${e}`,h);const l=$n[e];delete $n[e];for(let u=0,d=l.length;u<d;u++){const f=l[u];f.onLoad&&f.onLoad(h)}}).catch(h=>{const l=$n[e];if(l===void 0)throw this.manager.itemError(e),h;delete $n[e];for(let u=0,d=l.length;u<d;u++){const f=l[u];f.onError&&f.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class ou extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const to=new ct,Uc=new L,Nc=new L;class lu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uc),Nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nc),t.updateMatrixWorld(),to.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(to,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===lr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(to)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gr=new L,Hr=new kn,Dn=new L;class cu extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gr,Hr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Gr,Hr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ui=new L,zc=new ge,Oc=new ge;class un extends cu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,zc,Oc),t.subVectors(Oc,zc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class J1 extends lu{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}}class Q1 extends ou{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new J1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Nl extends cu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ef extends lu{constructor(){super(new Nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zl extends ou{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new ef}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const os=-90,ls=1;class tf extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(os,ls,e,t);s.layers=this.layers,this.add(s);const r=new un(os,ls,e,t);r.layers=this.layers,this.add(r);const a=new un(os,ls,e,t);a.layers=this.layers,this.add(a);const o=new un(os,ls,e,t);o.layers=this.layers,this.add(o);const c=new un(os,ls,e,t);c.layers=this.layers,this.add(c);const h=new un(os,ls,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const h of t)this.remove(h);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,h,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class nf extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Bc=new ct;class Ds{constructor(e,t,n=0,s=1/0){this.ray=new ga(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bc),this}intersectObject(e,t=!0,n=[]){return ll(e,this,n,t),n.sort(kc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ll(e[s],this,n,t);return n.sort(kc),n}}function kc(i,e){return i.distance-e.distance}function ll(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ll(r[a],e,t,!0)}}class Vc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class hu extends s1{constructor(e=10,t=10,n=4473924,s=8947848){n=new tt(n),s=new tt(s);const r=t/2,a=e/t,o=e/2,c=[],h=[];for(let d=0,f=0,m=-o;d<=t;d++,m+=a){c.push(-o,0,m,o,0,m),c.push(m,0,-o,m,0,o);const g=d===r?n:s;g.toArray(h,f),f+=3,g.toArray(h,f),f+=3,g.toArray(h,f),f+=3,g.toArray(h,f),f+=3}const l=new _t;l.setAttribute("position",new xt(c,3)),l.setAttribute("color",new xt(h,3));const u=new Ps({vertexColors:!0,toneMapped:!1});super(l,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class sf{constructor(){this.type="ShapePath",this.color=new tt,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new rl,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){const M=[];for(let v=0,_=p.length;v<_;v++){const A=p[v],w=new ta;w.curves=A.curves,M.push(w)}return M}function n(p,M){const v=M.length;let _=!1;for(let A=v-1,w=0;w<v;A=w++){let P=M[A],x=M[w],E=x.x-P.x,I=x.y-P.y;if(Math.abs(I)>Number.EPSILON){if(I<0&&(P=M[w],E=-E,x=M[A],I=-I),p.y<P.y||p.y>x.y)continue;if(p.y===P.y){if(p.x===P.x)return!0}else{const T=I*(p.x-P.x)-E*(p.y-P.y);if(T===0)return!0;if(T<0)continue;_=!_}}else{if(p.y!==P.y)continue;if(x.x<=p.x&&p.x<=P.x||P.x<=p.x&&p.x<=x.x)return!0}}return _}const s=Ni.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,c;const h=[];if(r.length===1)return o=r[0],c=new ta,c.curves=o.curves,h.push(c),h;let l=!s(r[0].getPoints());l=e?!l:l;const u=[],d=[];let f=[],m=0,g;d[m]=void 0,f[m]=[];for(let p=0,M=r.length;p<M;p++)o=r[p],g=o.getPoints(),a=s(g),a=e?!a:a,a?(!l&&d[m]&&m++,d[m]={s:new ta,p:g},d[m].s.curves=o.curves,l&&m++,f[m]=[]):f[m].push({h:o,p:g[0]});if(!d[0])return t(r);if(d.length>1){let p=!1,M=0;for(let v=0,_=d.length;v<_;v++)u[v]=[];for(let v=0,_=d.length;v<_;v++){const A=f[v];for(let w=0;w<A.length;w++){const P=A[w];let x=!0;for(let E=0;E<d.length;E++)n(P.p,d[E].p)&&(v!==E&&M++,x?(x=!1,u[E].push(P)):p=!0);x&&u[v].push(P)}}M>0&&p===!1&&(f=u)}let b;for(let p=0,M=d.length;p<M;p++){c=d[p].s,h.push(c),b=f[p];for(let v=0,_=b.length;v<_;v++)c.holes.push(b[v].h)}return h}}class rf extends Gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){We("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Gc(i,e,t,n){const s=af(n);switch(t){case kh:return i*e;case Ml:return i*e/s.components*s.byteLength;case Sl:return i*e/s.components*s.byteLength;case Es:return i*e*2/s.components*s.byteLength;case yl:return i*e*2/s.components*s.byteLength;case Vh:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case El:return i*e*4/s.components*s.byteLength;case Kr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Po:return Math.max(i,16)*Math.max(e,8)/4;case To:case Co:return Math.max(i,8)*Math.max(e,8)/2;case Ro:case Lo:case Io:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case Uo:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ko:case Jo:case Qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function af(i){switch(i){case dn:case Nh:return{byteLength:1,components:1};case ar:case zh:case ti:return{byteLength:2,components:1};case _l:case vl:return{byteLength:2,components:4};case Bn:case xl:case Tn:return{byteLength:4,components:1};case Oh:case Bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function of(i){const e=new WeakMap;function t(o,c){const h=o.array,l=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,l),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){const l=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,l);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const g=u[f];i.bufferSubData(h,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cf=`#ifdef USE_ALPHAHASH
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
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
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
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lf=`#define PI 3.141592653589793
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
} // validated`,Df=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,If=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qf=`uniform bool receiveShadow;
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
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,a0=`uniform sampler2D dfgLUT;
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
}`,o0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t2=`#ifdef USE_TRANSMISSION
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
#endif`,n2=`#ifdef USE_TRANSMISSION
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
#endif`,i2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l2=`uniform sampler2D t2D;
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
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`#include <common>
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
}`,p2=`#if DEPTH_PACKING == 3200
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
}`,m2=`#define DISTANCE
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
}`,b2=`#define DISTANCE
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
}`,g2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_2=`uniform float scale;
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
}`,v2=`uniform vec3 diffuse;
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
}`,M2=`#include <common>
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
}`,S2=`uniform vec3 diffuse;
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
}`,y2=`#define LAMBERT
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
}`,E2=`#define LAMBERT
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
}`,w2=`#define MATCAP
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
}`,T2=`#define MATCAP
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
}`,A2=`#define NORMAL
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
}`,C2=`#define NORMAL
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
}`,P2=`#define PHONG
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
}`,R2=`#define PHONG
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
}`,L2=`#define STANDARD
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
}`,D2=`#define STANDARD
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
}`,I2=`#define TOON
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
}`,F2=`#define TOON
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
}`,U2=`uniform float size;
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
}`,N2=`uniform vec3 diffuse;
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
}`,z2=`#include <common>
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
}`,O2=`uniform vec3 color;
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
}`,B2=`uniform float rotation;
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
}`,k2=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:lf,alphahash_pars_fragment:cf,alphamap_fragment:hf,alphamap_pars_fragment:uf,alphatest_fragment:df,alphatest_pars_fragment:ff,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:bf,batching_vertex:gf,begin_vertex:xf,beginnormal_vertex:_f,bsdfs:vf,iridescence_fragment:Mf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:yf,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Tf,color_fragment:Af,color_pars_fragment:Cf,color_pars_vertex:Pf,color_vertex:Rf,common:Lf,cube_uv_reflection_fragment:Df,defaultnormal_vertex:If,displacementmap_pars_vertex:Ff,displacementmap_vertex:Uf,emissivemap_fragment:Nf,emissivemap_pars_fragment:zf,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:kf,envmap_common_pars_fragment:Vf,envmap_pars_fragment:Gf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:e0,envmap_vertex:Wf,fog_vertex:Xf,fog_pars_vertex:Yf,fog_fragment:qf,fog_pars_fragment:$f,gradientmap_pars_fragment:Zf,lightmap_pars_fragment:jf,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:Jf,lights_pars_begin:Qf,lights_toon_fragment:t0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:a0,lights_fragment_begin:o0,lights_fragment_maps:l0,lights_fragment_end:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:f0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:b0,map_particle_pars_fragment:g0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:_0,morphinstance_vertex:v0,morphcolor_vertex:M0,morphnormal_vertex:S0,morphtarget_pars_vertex:y0,morphtarget_vertex:E0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:C0,normal_vertex:P0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:F0,opaque_fragment:U0,packing:N0,premultiplied_alpha_fragment:z0,project_vertex:O0,dithering_fragment:B0,dithering_pars_fragment:k0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:Y0,skinbase_vertex:q0,skinning_pars_vertex:$0,skinning_vertex:Z0,skinnormal_vertex:j0,specularmap_fragment:K0,specularmap_pars_fragment:J0,tonemapping_fragment:Q0,tonemapping_pars_fragment:e2,transmission_fragment:t2,transmission_pars_fragment:n2,uv_pars_fragment:i2,uv_pars_vertex:s2,uv_vertex:r2,worldpos_vertex:a2,background_vert:o2,background_frag:l2,backgroundCube_vert:c2,backgroundCube_frag:h2,cube_vert:u2,cube_frag:d2,depth_vert:f2,depth_frag:p2,distance_vert:m2,distance_frag:b2,equirect_vert:g2,equirect_frag:x2,linedashed_vert:_2,linedashed_frag:v2,meshbasic_vert:M2,meshbasic_frag:S2,meshlambert_vert:y2,meshlambert_frag:E2,meshmatcap_vert:w2,meshmatcap_frag:T2,meshnormal_vert:A2,meshnormal_frag:C2,meshphong_vert:P2,meshphong_frag:R2,meshphysical_vert:L2,meshphysical_frag:D2,meshtoon_vert:I2,meshtoon_frag:F2,points_vert:U2,points_frag:N2,shadow_vert:z2,shadow_frag:O2,sprite_vert:B2,sprite_frag:k2},ye={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Fn={basic:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:$t([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:$t([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new tt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:$t([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:$t([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:$t([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:$t([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:$t([ye.common,ye.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:$t([ye.lights,ye.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Fn.physical={uniforms:$t([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Wr={r:0,b:0,g:0},Ci=new Cn,V2=new ct;function G2(i,e,t,n,s,r){const a=new tt(0);let o=s===!0?0:1,c,h,l=null,u=0,d=null;function f(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture){const _=M.backgroundBlurriness>0;v=e.get(v,_)}return v}function m(M){let v=!1;const _=f(M);_===null?b(a,o):_&&_.isColor&&(b(_,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){const _=f(v);_&&(_.isCubeTexture||_.mapping===ba)?(h===void 0&&(h=new ut(new Rs(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:As(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Ci.copy(v.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(V2.makeRotationFromEuler(Ci)),h.material.toneMapped=st.getTransfer(_.colorSpace)!==ht,(l!==_||u!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,l=_,u=_.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ut(new Ls(2,2),new Pn({name:"BackgroundMaterial",uniforms:As(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=st.getTransfer(_.colorSpace)!==ht,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(l!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function b(M,v){M.getRGB(Wr,ru(i)),t.buffers.color.setClear(Wr.r,Wr.g,Wr.b,v,r)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),o=v,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,b(a,o)},render:m,addToRenderList:g,dispose:p}}function H2(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(T,F,z,V,N){let O=!1;const B=u(T,V,z,F);r!==B&&(r=B,h(r.object)),O=f(T,V,z,N),O&&m(T,V,z,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(T,F,z,V),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function h(T){return i.bindVertexArray(T)}function l(T){return i.deleteVertexArray(T)}function u(T,F,z,V){const N=V.wireframe===!0;let O=n[F.id];O===void 0&&(O={},n[F.id]=O);const B=T.isInstancedMesh===!0?T.id:0;let J=O[B];J===void 0&&(J={},O[B]=J);let X=J[z.id];X===void 0&&(X={},J[z.id]=X);let se=X[N];return se===void 0&&(se=d(c()),X[N]=se),se}function d(T){const F=[],z=[],V=[];for(let N=0;N<t;N++)F[N]=0,z[N]=0,V[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:V,object:T,attributes:{},index:null}}function f(T,F,z,V){const N=r.attributes,O=F.attributes;let B=0;const J=z.getAttributes();for(const X in J)if(J[X].location>=0){const te=N[X];let ae=O[X];if(ae===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(ae=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(ae=T.instanceColor)),te===void 0||te.attribute!==ae||ae&&te.data!==ae.data)return!0;B++}return r.attributesNum!==B||r.index!==V}function m(T,F,z,V){const N={},O=F.attributes;let B=0;const J=z.getAttributes();for(const X in J)if(J[X].location>=0){let te=O[X];te===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(te=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(te=T.instanceColor));const ae={};ae.attribute=te,te&&te.data&&(ae.data=te.data),N[X]=ae,B++}r.attributes=N,r.attributesNum=B,r.index=V}function g(){const T=r.newAttributes;for(let F=0,z=T.length;F<z;F++)T[F]=0}function b(T){p(T,0)}function p(T,F){const z=r.newAttributes,V=r.enabledAttributes,N=r.attributeDivisors;z[T]=1,V[T]===0&&(i.enableVertexAttribArray(T),V[T]=1),N[T]!==F&&(i.vertexAttribDivisor(T,F),N[T]=F)}function M(){const T=r.newAttributes,F=r.enabledAttributes;for(let z=0,V=F.length;z<V;z++)F[z]!==T[z]&&(i.disableVertexAttribArray(z),F[z]=0)}function v(T,F,z,V,N,O,B){B===!0?i.vertexAttribIPointer(T,F,z,N,O):i.vertexAttribPointer(T,F,z,V,N,O)}function _(T,F,z,V){g();const N=V.attributes,O=z.getAttributes(),B=F.defaultAttributeValues;for(const J in O){const X=O[J];if(X.location>=0){let se=N[J];if(se===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(se=T.instanceColor)),se!==void 0){const te=se.normalized,ae=se.itemSize,xe=e.get(se);if(xe===void 0)continue;const He=xe.buffer,Ze=xe.type,$=xe.bytesPerElement,ne=Ze===i.INT||Ze===i.UNSIGNED_INT||se.gpuType===xl;if(se.isInterleavedBufferAttribute){const oe=se.data,Se=oe.stride,ve=se.offset;if(oe.isInstancedInterleavedBuffer){for(let Re=0;Re<X.locationSize;Re++)p(X.location+Re,oe.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<X.locationSize;Re++)b(X.location+Re);i.bindBuffer(i.ARRAY_BUFFER,He);for(let Re=0;Re<X.locationSize;Re++)v(X.location+Re,ae/X.locationSize,Ze,te,Se*$,(ve+ae/X.locationSize*Re)*$,ne)}else{if(se.isInstancedBufferAttribute){for(let oe=0;oe<X.locationSize;oe++)p(X.location+oe,se.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let oe=0;oe<X.locationSize;oe++)b(X.location+oe);i.bindBuffer(i.ARRAY_BUFFER,He);for(let oe=0;oe<X.locationSize;oe++)v(X.location+oe,ae/X.locationSize,Ze,te,ae*$,ae/X.locationSize*oe*$,ne)}}else if(B!==void 0){const te=B[J];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(X.location,te);break;case 3:i.vertexAttrib3fv(X.location,te);break;case 4:i.vertexAttrib4fv(X.location,te);break;default:i.vertexAttrib1fv(X.location,te)}}}}M()}function A(){E();for(const T in n){const F=n[T];for(const z in F){const V=F[z];for(const N in V){const O=V[N];for(const B in O)l(O[B].object),delete O[B];delete V[N]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;const F=n[T.id];for(const z in F){const V=F[z];for(const N in V){const O=V[N];for(const B in O)l(O[B].object),delete O[B];delete V[N]}}delete n[T.id]}function P(T){for(const F in n){const z=n[F];for(const V in z){const N=z[V];if(N[T.id]===void 0)continue;const O=N[T.id];for(const B in O)l(O[B].object),delete O[B];delete N[T.id]}}}function x(T){for(const F in n){const z=n[F],V=T.isInstancedMesh===!0?T.id:0,N=z[V];if(N!==void 0){for(const O in N){const B=N[O];for(const J in B)l(B[J].object),delete B[J];delete N[O]}delete z[V],Object.keys(z).length===0&&delete n[F]}}}function E(){I(),a=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:b,disableUnusedAttributes:M}}function W2(i,e,t){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),t.update(l,n,1)}function a(h,l,u){u!==0&&(i.drawArraysInstanced(n,h,l,u),t.update(l,n,u))}function o(h,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,u);let f=0;for(let m=0;m<u;m++)f+=l[m];t.update(f,n,1)}function c(h,l,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)a(h[m],l[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,l,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=l[g]*d[g];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function X2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==An&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const x=P===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==dn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Tn&&!x)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const l=c(h);l!==h&&(We("WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);const u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:b,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,maxSamples:A,samples:w}}function Y2(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Zn,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=l(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,g=u.clipIntersection,b=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!b)r?l(null):h();else{const M=r?0:n,v=M*4;let _=p.clippingState||null;c.value=_,_=l(m,d,v,f);for(let A=0;A!==v;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,d,f,m){const g=u!==null?u.length:0;let b=null;if(g!==0){if(b=c.value,m!==!0||b===null){const p=f+g*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(b===null||b.length<p)&&(b=new Float32Array(p));for(let v=0,_=f;v!==g;++v,_+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(b,_),b[_+3]=a.constant}c.value=b,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,b}}const gi=4,Hc=[.125,.215,.35,.446,.526,.582],Di=20,q2=256,Hs=new Nl,Wc=new tt;let no=null,io=0,so=0,ro=!1;const $2=new L;class cl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=$2}=r;no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(no,io,so),this._renderer.xr.enabled=ro,e.scissorTest=!1,cs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),no=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:ti,format:An,colorSpace:ws,depthBuffer:!1},s=Xc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Z2(r)),this._blurMaterial=K2(r,e,t),this._ggxMaterial=j2(r,e,t)}return s}_compileMaterial(e){const t=new ut(new _t,e);this._renderer.compile(t,Hs)}_sceneToCubeUV(e,t,n,s,r){const c=new un(90,1,t,n),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wc),u.toneMapping=Nn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new Rs,new Rn({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,b=g.material;let p=!1;const M=e.background;M?M.isColor&&(b.color.copy(M),e.background=null,p=!0):(b.color.copy(Wc),p=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,h[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[v],r.y,r.z)):_===1?(c.up.set(0,0,h[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[v],r.z)):(c.up.set(0,h[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[v]));const A=this._cubeSize;cs(s,_*A,v>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(g,c),u.render(e,c)}u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ki||e.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;cs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Hs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,h=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(h*h-l*l),d=0+h*1.25,f=u*d,{_lodMax:m}=this,g=this._sizeLods[n],b=3*g*(n>m-gi?n-m+gi:0),p=4*(this._cubeSize-g);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,cs(r,b,p,3*g,2*g),s.setRenderTarget(r),s.render(o,Hs),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,cs(e,b,p,3*g,2*g),s.setRenderTarget(e),s.render(o,Hs)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&nt("blur direction must be either latitudinal or longitudinal!");const l=3,u=this._lodMeshes[s];u.material=h;const d=h.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Di-1),g=r/m,b=isFinite(r)?1+Math.floor(l*g):Di;b>Di&&We(`sigmaRadians, ${r}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Di}`);const p=[];let M=0;for(let P=0;P<Di;++P){const x=P/g,E=Math.exp(-x*x/2);p.push(E),P===0?M+=E:P<b&&(M+=2*E)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=e.texture,d.samples.value=b,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;const _=this._sizeLods[s],A=3*_*(s>v-gi?s-v+gi:0),w=4*(this._cubeSize-_);cs(t,A,w,3*_,2*_),c.setRenderTarget(t),c.render(u,Hs)}}function Z2(i){const e=[],t=[],n=[];let s=i;const r=i-gi+1+Hc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-gi?c=Hc[a-i+gi-1]:a===0&&(c=0),t.push(c);const h=1/(o-2),l=-h,u=1+h,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,m=6,g=3,b=2,p=1,M=new Float32Array(g*m*f),v=new Float32Array(b*m*f),_=new Float32Array(p*m*f);for(let w=0;w<f;w++){const P=w%3*2/3-1,x=w>2?0:-1,E=[P,x,0,P+2/3,x,0,P+2/3,x+1,0,P,x,0,P+2/3,x+1,0,P,x+1,0];M.set(E,g*m*w),v.set(d,b*m*w);const I=[w,w,w,w,w,w];_.set(I,p*m*w)}const A=new _t;A.setAttribute("position",new Lt(M,g)),A.setAttribute("uv",new Lt(v,b)),A.setAttribute("faceIndex",new Lt(_,p)),n.push(new ut(A,null)),s>gi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Xc(i,e,t){const n=new zn(i,e,t);return n.texture.mapping=ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function j2(i,e,t){return new Pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:q2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ma(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function K2(i,e,t){const n=new Float32Array(Di),s=new L(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ma(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Yc(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ma(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function qc(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ma(){return`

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
	`}class du extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Qn});r.uniforms.tEquirect.value=t;const a=new ut(s,r),o=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Yt),new tf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function J2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ta||f===Aa)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const g=new du(m.height);return g.fromEquirectangularTexture(i,d),e.set(d,g),d.addEventListener("dispose",h),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const f=d.mapping,m=f===Ta||f===Aa,g=f===ki||f===ys;if(m||g){let b=t.get(d);const p=b!==void 0?b.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new cl(i)),b=m?n.fromEquirectangular(d,b):n.fromCubemap(d,b),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),b.texture;if(b!==void 0)return b.texture;{const M=d.image;return m&&M&&M.height>0||g&&M&&c(M)?(n===null&&(n=new cl(i)),b=m?n.fromEquirectangular(d):n.fromCubemap(d),b.texture.pmremVersion=d.pmremVersion,t.set(d,b),d.addEventListener("dispose",l),b.texture):null}}}return d}function o(d,f){return f===Ta?d.mapping=ki:f===Aa&&(d.mapping=ys),d}function c(d){let f=0;const m=6;for(let g=0;g<m;g++)d[g]!==void 0&&f++;return f===m}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Q2(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&aa("WebGLRenderer: "+n+" extension not supported."),s}}}function e3(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function h(u){const d=[],f=u.index,m=u.attributes.position;let g=0;if(m===void 0)return;if(f!==null){const M=f.array;g=f.version;for(let v=0,_=M.length;v<_;v+=3){const A=M[v+0],w=M[v+1],P=M[v+2];d.push(A,w,w,P,P,A)}}else{const M=m.array;g=m.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const A=v+0,w=v+1,P=v+2;d.push(A,w,w,P,P,A)}}const b=new(m.count>=65535?qh:Yh)(d,1);b.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,b)}function l(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:l}}function t3(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function h(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function l(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let b=0;for(let p=0;p<m;p++)b+=f[p];t.update(b,n,1)}function u(d,f,m,g){if(m===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let p=0;p<d.length;p++)h(d[p]/a,f[p],g[p]);else{b.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*g[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function n3(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function i3(i,e,t){const n=new WeakMap,s=new Et;function r(a,o,c){const h=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};var f=I;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let A=o.attributes.position.count*_,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const P=new Float32Array(A*w*4*u),x=new Hh(P,A,w,u);x.type=Tn,x.needsUpdate=!0;const E=_*4;for(let T=0;T<u;T++){const F=p[T],z=M[T],V=v[T],N=A*w*4*T;for(let O=0;O<F.count;O++){const B=O*E;m===!0&&(s.fromBufferAttribute(F,O),P[N+B+0]=s.x,P[N+B+1]=s.y,P[N+B+2]=s.z,P[N+B+3]=0),g===!0&&(s.fromBufferAttribute(z,O),P[N+B+4]=s.x,P[N+B+5]=s.y,P[N+B+6]=s.z,P[N+B+7]=0),b===!0&&(s.fromBufferAttribute(V,O),P[N+B+8]=s.x,P[N+B+9]=s.y,P[N+B+10]=s.z,P[N+B+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ge(A,w)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];const g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function s3(i,e,t,n,s){let r=new WeakMap;function a(h){const l=s.render.frame,u=h.geometry,d=e.get(h,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==l&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){const f=h.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return d}function o(){r=new WeakMap}function c(h){const l=h.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}const r3={[Ph]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[gl]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Fh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function a3(i,e,t,n,s){const r=new zn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new zn(e,t,{type:ti,depthBuffer:!1,stencilBuffer:!1}),o=new _t;o.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new xt([0,2,0,0,2,0],2));const c=new W1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ut(o,c),l=new Nl(-1,1,1,-1,0,1);let u=null,d=null,f=!1,m,g=null,b=[],p=!1;this.setSize=function(M,v){r.setSize(M,v),a.setSize(M,v);for(let _=0;_<b.length;_++){const A=b[_];A.setSize&&A.setSize(M,v)}},this.setEffects=function(M){b=M,p=b.length>0&&b[0].isRenderPass===!0;const v=r.width,_=r.height;for(let A=0;A<b.length;A++){const w=b[A];w.setSize&&w.setSize(v,_)}},this.begin=function(M,v){if(f||M.toneMapping===Nn&&b.length===0)return!1;if(g=v,v!==null){const _=v.width,A=v.height;(r.width!==_||r.height!==A)&&this.setSize(_,A)}return p===!1&&M.setRenderTarget(r),m=M.toneMapping,M.toneMapping=Nn,!0},this.hasRenderPass=function(){return p},this.end=function(M,v){M.toneMapping=m,f=!0;let _=r,A=a;for(let w=0;w<b.length;w++){const P=b[w];if(P.enabled!==!1&&(P.render(M,A,_,v),P.needsSwap!==!1)){const x=_;_=A,A=x}}if(u!==M.outputColorSpace||d!==M.toneMapping){u=M.outputColorSpace,d=M.toneMapping,c.defines={},st.getTransfer(u)===ht&&(c.defines.SRGB_TRANSFER="");const w=r3[d];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(g),M.render(h,l),g=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),c.dispose()}}const fu=new Kt,hl=new hr(1,1),pu=new Hh,mu=new kd,bu=new Zh,$c=[],Zc=[],jc=new Float32Array(16),Kc=new Float32Array(9),Jc=new Float32Array(4);function Is(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=$c[s];if(r===void 0&&(r=new Float32Array(s),$c[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sa(i,e){let t=Zc[e];t===void 0&&(t=new Int32Array(e),Zc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function o3(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function l3(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function c3(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function h3(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function u3(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;Jc.set(n),i.uniformMatrix2fv(this.addr,!1,Jc),It(t,n)}}function d3(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;Kc.set(n),i.uniformMatrix3fv(this.addr,!1,Kc),It(t,n)}}function f3(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;jc.set(n),i.uniformMatrix4fv(this.addr,!1,jc),It(t,n)}}function p3(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function m3(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function b3(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function g3(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function x3(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _3(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function v3(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function M3(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function S3(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hl.compareFunction=t.isReversedDepthBuffer()?Al:Tl,r=hl):r=fu,t.setTexture2D(e||r,s)}function y3(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mu,s)}function E3(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bu,s)}function w3(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pu,s)}function T3(i){switch(i){case 5126:return o3;case 35664:return l3;case 35665:return c3;case 35666:return h3;case 35674:return u3;case 35675:return d3;case 35676:return f3;case 5124:case 35670:return p3;case 35667:case 35671:return m3;case 35668:case 35672:return b3;case 35669:case 35673:return g3;case 5125:return x3;case 36294:return _3;case 36295:return v3;case 36296:return M3;case 35678:case 36198:case 36298:case 36306:case 35682:return S3;case 35679:case 36299:case 36307:return y3;case 35680:case 36300:case 36308:case 36293:return E3;case 36289:case 36303:case 36311:case 36292:return w3}}function A3(i,e){i.uniform1fv(this.addr,e)}function C3(i,e){const t=Is(e,this.size,2);i.uniform2fv(this.addr,t)}function P3(i,e){const t=Is(e,this.size,3);i.uniform3fv(this.addr,t)}function R3(i,e){const t=Is(e,this.size,4);i.uniform4fv(this.addr,t)}function L3(i,e){const t=Is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function D3(i,e){const t=Is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function I3(i,e){const t=Is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function F3(i,e){i.uniform1iv(this.addr,e)}function U3(i,e){i.uniform2iv(this.addr,e)}function N3(i,e){i.uniform3iv(this.addr,e)}function z3(i,e){i.uniform4iv(this.addr,e)}function O3(i,e){i.uniform1uiv(this.addr,e)}function B3(i,e){i.uniform2uiv(this.addr,e)}function k3(i,e){i.uniform3uiv(this.addr,e)}function V3(i,e){i.uniform4uiv(this.addr,e)}function G3(i,e,t){const n=this.cache,s=e.length,r=Sa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=hl:a=fu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function H3(i,e,t){const n=this.cache,s=e.length,r=Sa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mu,r[a])}function W3(i,e,t){const n=this.cache,s=e.length,r=Sa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||bu,r[a])}function X3(i,e,t){const n=this.cache,s=e.length,r=Sa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pu,r[a])}function Y3(i){switch(i){case 5126:return A3;case 35664:return C3;case 35665:return P3;case 35666:return R3;case 35674:return L3;case 35675:return D3;case 35676:return I3;case 5124:case 35670:return F3;case 35667:case 35671:return U3;case 35668:case 35672:return N3;case 35669:case 35673:return z3;case 5125:return O3;case 36294:return B3;case 36295:return k3;case 36296:return V3;case 35678:case 36198:case 36298:case 36306:case 35682:return G3;case 35679:case 36299:case 36307:return H3;case 35680:case 36300:case 36308:case 36293:return W3;case 36289:case 36303:case 36311:case 36292:return X3}}class q3{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T3(t.type)}}class $3{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y3(t.type)}}class Z3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const ao=/(\w+)(\])?(\[|\.)?/g;function Qc(i,e){i.seq.push(e),i.map[e.id]=e}function j3(i,e,t){const n=i.name,s=n.length;for(ao.lastIndex=0;;){const r=ao.exec(n),a=ao.lastIndex;let o=r[1];const c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Qc(t,h===void 0?new q3(o,i,e):new $3(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Z3(o),Qc(t,u)),t=u}}}class na{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);j3(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function eh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const K3=37297;let J3=0;function Q3(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const th=new Ke;function ep(i){st._getMatrix(th,st.workingColorSpace,i);const e=`mat3( ${th.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case sa:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Q3(i.getShaderSource(e),o)}else return r}function tp(i,e){const t=ep(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const np={[Ph]:"Linear",[Rh]:"Reinhard",[Lh]:"Cineon",[gl]:"ACESFilmic",[Ih]:"AgX",[Fh]:"Neutral",[Dh]:"Custom"};function ip(i,e){const t=np[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xr=new L;function sp(){st.getLuminanceCoefficients(Xr);const i=Xr.x.toFixed(4),e=Xr.y.toFixed(4),t=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function ap(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function op(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ks(i){return i!==""}function ih(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(i){return i.replace(lp,hp)}const cp=new Map;function hp(i,e){let t=Je[e];if(t===void 0){const n=cp.get(e);if(n!==void 0)t=Je[n],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ul(t)}const up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(i){return i.replace(up,dp)}function dp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ah(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const fp={[jr]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function pp(i){return fp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mp={[ki]:"ENVMAP_TYPE_CUBE",[ys]:"ENVMAP_TYPE_CUBE",[ba]:"ENVMAP_TYPE_CUBE_UV"};function bp(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":mp[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const gp={[ys]:"ENVMAP_MODE_REFRACTION"};function xp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _p={[bl]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function vp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_p[i.combine]||"ENVMAP_BLENDING_NONE"}function Mp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Sp(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=pp(t),h=bp(t),l=xp(t),u=vp(t),d=Mp(t),f=rp(t),m=ap(r),g=s.createProgram();let b,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ks).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(b=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Nn?ip("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,tp("linearToOutputTexel",t.outputColorSpace),sp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),a=ul(a),a=ih(a,t),a=sh(a,t),o=ul(o),o=ih(o,t),o=sh(o,t),a=rh(a),o=rh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+b+a,_=M+p+o,A=eh(s,s.VERTEX_SHADER,v),w=eh(s,s.FRAGMENT_SHADER,_);s.attachShader(g,A),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(T){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(A)||"",V=s.getShaderInfoLog(w)||"",N=F.trim(),O=z.trim(),B=V.trim();let J=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,w);else{const se=nh(s,A,"vertex"),te=nh(s,w,"fragment");nt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+se+`
`+te)}else N!==""?We("WebGLProgram: Program Info Log:",N):(O===""||B==="")&&(X=!1);X&&(T.diagnostics={runnable:J,programLog:N,vertexShader:{log:O,prefix:b},fragmentShader:{log:B,prefix:p}})}s.deleteShader(A),s.deleteShader(w),x=new na(s,g),E=op(s,g)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,K3)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=w,this}let yp=0;class Ep{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new wp(e),t.set(e,n)),n}}class wp{constructor(e){this.id=yp++,this.code=e,this.usedTimes=0}}function Tp(i,e,t,n,s,r){const a=new Rl,o=new Ep,c=new Set,h=[],l=new Map,u=n.logarithmicDepthBuffer;let d=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,E,I,T,F){const z=T.fog,V=F.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||N,O),J=B&&B.mapping===ba?B.image.height:null,X=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=se!==void 0?se.length:0;let ae=0;V.morphAttributes.position!==void 0&&(ae=1),V.morphAttributes.normal!==void 0&&(ae=2),V.morphAttributes.color!==void 0&&(ae=3);let xe,He,Ze,$;if(X){const at=Fn[X];xe=at.vertexShader,He=at.fragmentShader}else xe=x.vertexShader,He=x.fragmentShader,o.update(x),Ze=o.getVertexShaderID(x),$=o.getFragmentShaderID(x);const ne=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Se=F.isInstancedMesh===!0,ve=F.isBatchedMesh===!0,Re=!!x.map,Xe=!!x.matcap,Oe=!!B,ie=!!x.aoMap,le=!!x.lightMap,j=!!x.bumpMap,ue=!!x.normalMap,U=!!x.displacementMap,Fe=!!x.emissiveMap,be=!!x.metalnessMap,Ue=!!x.roughnessMap,ce=x.anisotropy>0,D=x.clearcoat>0,y=x.dispersion>0,G=x.iridescence>0,K=x.sheen>0,re=x.transmission>0,ee=ce&&!!x.anisotropyMap,Me=D&&!!x.clearcoatMap,fe=D&&!!x.clearcoatNormalMap,Ne=D&&!!x.clearcoatRoughnessMap,Ve=G&&!!x.iridescenceMap,he=G&&!!x.iridescenceThicknessMap,pe=K&&!!x.sheenColorMap,De=K&&!!x.sheenRoughnessMap,Ie=!!x.specularMap,Ee=!!x.specularColorMap,qe=!!x.specularIntensityMap,H=re&&!!x.transmissionMap,_e=re&&!!x.thicknessMap,me=!!x.gradientMap,Ae=!!x.alphaMap,de=x.alphaTest>0,Q=!!x.alphaHash,Le=!!x.extensions;let Ye=Nn;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ye=i.toneMapping);const dt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:He,defines:x.defines,customVertexShaderID:Ze,customFragmentShaderID:$,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:ve,batchingColor:ve&&F._colorsTexture!==null,instancing:Se,instancingColor:Se&&F.instanceColor!==null,instancingMorph:Se&&F.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ws,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:Xe,envMap:Oe,envMapMode:Oe&&B.mapping,envMapCubeUVHeight:J,aoMap:ie,lightMap:le,bumpMap:j,normalMap:ue,displacementMap:U,emissiveMap:Fe,normalMapObjectSpace:ue&&x.normalMapType===ld,normalMapTangentSpace:ue&&x.normalMapType===wl,metalnessMap:be,roughnessMap:Ue,anisotropy:ce,anisotropyMap:ee,clearcoat:D,clearcoatMap:Me,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ne,dispersion:y,iridescence:G,iridescenceMap:Ve,iridescenceThicknessMap:he,sheen:K,sheenColorMap:pe,sheenRoughnessMap:De,specularMap:Ie,specularColorMap:Ee,specularIntensityMap:qe,transmission:re,transmissionMap:H,thicknessMap:_e,gradientMap:me,opaque:x.transparent===!1&&x.blending===_s&&x.alphaToCoverage===!1,alphaMap:Ae,alphaTest:de,alphaHash:Q,combine:x.combine,mapUv:Re&&m(x.map.channel),aoMapUv:ie&&m(x.aoMap.channel),lightMapUv:le&&m(x.lightMap.channel),bumpMapUv:j&&m(x.bumpMap.channel),normalMapUv:ue&&m(x.normalMap.channel),displacementMapUv:U&&m(x.displacementMap.channel),emissiveMapUv:Fe&&m(x.emissiveMap.channel),metalnessMapUv:be&&m(x.metalnessMap.channel),roughnessMapUv:Ue&&m(x.roughnessMap.channel),anisotropyMapUv:ee&&m(x.anisotropyMap.channel),clearcoatMapUv:Me&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:fe&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:De&&m(x.sheenRoughnessMap.channel),specularMapUv:Ie&&m(x.specularMap.channel),specularColorMapUv:Ee&&m(x.specularColorMap.channel),specularIntensityMapUv:qe&&m(x.specularIntensityMap.channel),transmissionMapUv:H&&m(x.transmissionMap.channel),thicknessMapUv:_e&&m(x.thicknessMap.channel),alphaMapUv:Ae&&m(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ue||ce),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Re||Ae),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ae,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yt,flipSided:x.side===jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&x.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function b(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)E.push(I),E.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(E,x),M(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function M(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){const E=f[x.type];let I;if(E){const T=Fn[E];I=V1.clone(T.uniforms)}else I=x.uniforms;return I}function _(x,E){let I=l.get(E);return I!==void 0?++I.usedTimes:(I=new Sp(i,E,x,s),h.push(I),l.set(E,I)),I}function A(x){if(--x.usedTimes===0){const E=h.indexOf(x);h[E]=h[h.length-1],h.pop(),l.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function P(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:P}}function Ap(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function oh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,g,b,p){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:b,group:p},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=a(d),M.groupOrder=g,M.renderOrder=d.renderOrder,M.z=b,M.group=p),e++,M}function c(d,f,m,g,b,p){const M=o(d,f,m,g,b,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function h(d,f,m,g,b,p){const M=o(d,f,m,g,b,p);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function l(d,f){t.length>1&&t.sort(d||Cp),n.length>1&&n.sort(f||oh),s.length>1&&s.sort(f||oh)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:u,sort:l}}function Pp(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new lh,i.set(n,[a])):s>=r.length?(a=new lh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new tt};break;case"SpotLight":t={position:new L,direction:new L,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Lp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Dp=0;function Ip(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fp(i){const e=new Rp,t=Lp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);const s=new L,r=new ct,a=new ct;function o(h){let l=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,g=0,b=0,p=0,M=0,v=0,_=0,A=0,w=0,P=0;h.sort(Ip);for(let E=0,I=h.length;E<I;E++){const T=h[E],F=T.color,z=T.intensity,V=T.distance;let N=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Es?N=T.shadow.map.texture:N=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)l+=F.r*z,u+=F.g*z,d+=F.b*z;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],z);P++}else if(T.isDirectionalLight){const O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const B=T.shadow,J=t.get(T);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=T.shadow.matrix,M++}n.directional[f]=O,f++}else if(T.isSpotLight){const O=e.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(F).multiplyScalar(z),O.distance=V,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[g]=O;const B=T.shadow;if(T.map&&(n.spotLightMap[A]=T.map,A++,B.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[g]=B.matrix,T.castShadow){const J=t.get(T);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.spotShadow[g]=J,n.spotShadowMap[g]=N,_++}g++}else if(T.isRectAreaLight){const O=e.get(T);O.color.copy(F).multiplyScalar(z),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[b]=O,b++}else if(T.isPointLight){const O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){const B=T.shadow,J=t.get(T);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,J.shadowCameraNear=B.camera.near,J.shadowCameraFar=B.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=T.shadow.matrix,v++}n.point[m]=O,m++}else if(T.isHemisphereLight){const O=e.get(T);O.skyColor.copy(T.color).multiplyScalar(z),O.groundColor.copy(T.groundColor).multiplyScalar(z),n.hemi[p]=O,p++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=d;const x=n.hash;(x.directionalLength!==f||x.pointLength!==m||x.spotLength!==g||x.rectAreaLength!==b||x.hemiLength!==p||x.numDirectionalShadows!==M||x.numPointShadows!==v||x.numSpotShadows!==_||x.numSpotMaps!==A||x.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=b,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=P,x.directionalLength=f,x.pointLength=m,x.spotLength=g,x.rectAreaLength=b,x.hemiLength=p,x.numDirectionalShadows=M,x.numPointShadows=v,x.numSpotShadows=_,x.numSpotMaps=A,x.numLightProbes=P,n.version=Dp++)}function c(h,l){let u=0,d=0,f=0,m=0,g=0;const b=l.matrixWorldInverse;for(let p=0,M=h.length;p<M;p++){const v=h[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(b),u++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(b),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(b),f++}else if(v.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(b),a.identity(),r.copy(v.matrixWorld),r.premultiply(b),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(b),d++}else if(v.isHemisphereLight){const _=n.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(b),g++}}}return{setup:o,setupView:c,state:n}}function ch(i){const e=new Fp(i),t=[],n=[];function s(l){h.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function c(l){e.setupView(t,l)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Up(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ch(i),e.set(s,[o])):r>=a.length?(o=new ch(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Np=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zp=`uniform sampler2D shadow_pass;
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
}`,Op=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Bp=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],hh=new ct,Ws=new L,oo=new L;function kp(i,e,t){let n=new Ll;const s=new ge,r=new ge,a=new Et,o=new Y1,c=new q1,h={},l=t.maxTextureSize,u={[_i]:jt,[jt]:_i,[yt]:yt},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Np,fragmentShader:zp}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new _t;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ut(m,d),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let p=this.type;this.render=function(w,P,x){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||w.length===0)return;this.type===Bu&&(We("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=jr);const E=i.getRenderTarget(),I=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Qn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=p!==this.type;z&&P.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(N=>N.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,N=w.length;V<N;V++){const O=w[V],B=O.shadow;if(B===void 0){We("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));const X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Zs){if(O.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new zn(s.x,s.y,{format:Es,type:ti,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new hr(s.x,s.y,Tn),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt}else O.isPointLight?(B.map=new du(s.x),B.map.depthTexture=new a1(s.x,Bn)):(B.map=new zn(s.x,s.y),B.map.depthTexture=new hr(s.x,s.y,Bn)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=ni,this.type===jr?(B.map.depthTexture.compareFunction=X?Al:Tl,B.map.depthTexture.minFilter=Yt,B.map.depthTexture.magFilter=Yt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt);B.camera.updateProjectionMatrix()}const se=B.map.isWebGLCubeRenderTarget?6:1;for(let te=0;te<se;te++){if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,te),i.clear();else{te===0&&(i.setRenderTarget(B.map),i.clear());const ae=B.getViewport(te);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),F.viewport(a)}if(O.isPointLight){const ae=B.camera,xe=B.matrix,He=O.distance||ae.far;He!==ae.far&&(ae.far=He,ae.updateProjectionMatrix()),Ws.setFromMatrixPosition(O.matrixWorld),ae.position.copy(Ws),oo.copy(ae.position),oo.add(Op[te]),ae.up.copy(Bp[te]),ae.lookAt(oo),ae.updateMatrixWorld(),xe.makeTranslation(-Ws.x,-Ws.y,-Ws.z),hh.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),B._frustum.setFromProjectionMatrix(hh,ae.coordinateSystem,ae.reversedDepth)}else B.updateMatrices(O);n=B.getFrustum(),_(P,x,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===Zs&&M(B,x),B.needsUpdate=!1}p=this.type,b.needsUpdate=!1,i.setRenderTarget(E,I,T)};function M(w,P){const x=e.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new zn(s.x,s.y,{format:Es,type:ti})),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(P,null,x,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(P,null,x,f,g,null)}function v(w,P,x,E){let I=null;const T=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)I=T;else if(I=x.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const F=I.uuid,z=P.uuid;let V=h[F];V===void 0&&(V={},h[F]=V);let N=V[z];N===void 0&&(N=I.clone(),V[z]=N,P.addEventListener("dispose",A)),I=N}if(I.visible=P.visible,I.wireframe=P.wireframe,E===Zs?I.side=P.shadowSide!==null?P.shadowSide:P.side:I.side=P.shadowSide!==null?P.shadowSide:u[P.side],I.alphaMap=P.alphaMap,I.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,I.map=P.map,I.clipShadows=P.clipShadows,I.clippingPlanes=P.clippingPlanes,I.clipIntersection=P.clipIntersection,I.displacementMap=P.displacementMap,I.displacementScale=P.displacementScale,I.displacementBias=P.displacementBias,I.wireframeLinewidth=P.wireframeLinewidth,I.linewidth=P.linewidth,x.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const F=i.properties.get(I);F.light=x}return I}function _(w,P,x,E,I){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Zs)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);const z=e.update(w),V=w.material;if(Array.isArray(V)){const N=z.groups;for(let O=0,B=N.length;O<B;O++){const J=N[O],X=V[J.materialIndex];if(X&&X.visible){const se=v(w,X,E,I);w.onBeforeShadow(i,w,P,x,z,se,J),i.renderBufferDirect(x,null,z,se,w,J),w.onAfterShadow(i,w,P,x,z,se,J)}}}else if(V.visible){const N=v(w,V,E,I);w.onBeforeShadow(i,w,P,x,z,N,null),i.renderBufferDirect(x,null,z,N,w,null),w.onAfterShadow(i,w,P,x,z,N,null)}}const F=w.children;for(let z=0,V=F.length;z<V;z++)_(F[z],P,x,E,I)}function A(w){w.target.removeEventListener("dispose",A);for(const x in h){const E=h[x],I=w.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function Vp(i,e){function t(){let H=!1;const _e=new Et;let me=null;const Ae=new Et(0,0,0,0);return{setMask:function(de){me!==de&&!H&&(i.colorMask(de,de,de,de),me=de)},setLocked:function(de){H=de},setClear:function(de,Q,Le,Ye,dt){dt===!0&&(de*=Ye,Q*=Ye,Le*=Ye),_e.set(de,Q,Le,Ye),Ae.equals(_e)===!1&&(i.clearColor(de,Q,Le,Ye),Ae.copy(_e))},reset:function(){H=!1,me=null,Ae.set(-1,0,0,0)}}}function n(){let H=!1,_e=!1,me=null,Ae=null,de=null;return{setReversed:function(Q){if(_e!==Q){const Le=e.get("EXT_clip_control");Q?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),_e=Q;const Ye=de;de=null,this.setClear(Ye)}},getReversed:function(){return _e},setTest:function(Q){Q?ne(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Q){me!==Q&&!H&&(i.depthMask(Q),me=Q)},setFunc:function(Q){if(_e&&(Q=xd[Q]),Ae!==Q){switch(Q){case go:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case _o:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Q}},setLocked:function(Q){H=Q},setClear:function(Q){de!==Q&&(de=Q,_e&&(Q=1-Q),i.clearDepth(Q))},reset:function(){H=!1,me=null,Ae=null,de=null,_e=!1}}}function s(){let H=!1,_e=null,me=null,Ae=null,de=null,Q=null,Le=null,Ye=null,dt=null;return{setTest:function(at){H||(at?ne(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(at){_e!==at&&!H&&(i.stencilMask(at),_e=at)},setFunc:function(at,Ce,$e){(me!==at||Ae!==Ce||de!==$e)&&(i.stencilFunc(at,Ce,$e),me=at,Ae=Ce,de=$e)},setOp:function(at,Ce,$e){(Q!==at||Le!==Ce||Ye!==$e)&&(i.stencilOp(at,Ce,$e),Q=at,Le=Ce,Ye=$e)},setLocked:function(at){H=at},setClear:function(at){dt!==at&&(i.clearStencil(at),dt=at)},reset:function(){H=!1,_e=null,me=null,Ae=null,de=null,Q=null,Le=null,Ye=null,dt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,h=new WeakMap;let l={},u={},d=new WeakMap,f=[],m=null,g=!1,b=null,p=null,M=null,v=null,_=null,A=null,w=null,P=new tt(0,0,0),x=0,E=!1,I=null,T=null,F=null,z=null,V=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,B=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(J)[1]),O=B>=1):J.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),O=B>=2);let X=null,se={};const te=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),xe=new Et().fromArray(te),He=new Et().fromArray(ae);function Ze(H,_e,me,Ae){const de=new Uint8Array(4),Q=i.createTexture();i.bindTexture(H,Q),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<me;Le++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(_e+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return Q}const $={};$[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(Ss),j(!1),ue(Jl),ne(i.CULL_FACE),ie(Qn);function ne(H){l[H]!==!0&&(i.enable(H),l[H]=!0)}function oe(H){l[H]!==!1&&(i.disable(H),l[H]=!1)}function Se(H,_e){return u[H]!==_e?(i.bindFramebuffer(H,_e),u[H]=_e,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function ve(H,_e){let me=f,Ae=!1;if(H){me=d.get(_e),me===void 0&&(me=[],d.set(_e,me));const de=H.textures;if(me.length!==de.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Le=de.length;Q<Le;Q++)me[Q]=i.COLOR_ATTACHMENT0+Q;me.length=de.length,Ae=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(me)}function Re(H){return m!==H?(i.useProgram(H),m=H,!0):!1}const Xe={[Li]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};Xe[Hu]=i.MIN,Xe[Wu]=i.MAX;const Oe={[Xu]:i.ZERO,[Yu]:i.ONE,[qu]:i.SRC_COLOR,[mo]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[bo]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[td]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(H,_e,me,Ae,de,Q,Le,Ye,dt,at){if(H===Qn){g===!0&&(oe(i.BLEND),g=!1);return}if(g===!1&&(ne(i.BLEND),g=!0),H!==ku){if(H!==b||at!==E){if((p!==Li||_!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,_=Li),at)switch(H){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",H);break}else switch(H){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",H);break}M=null,v=null,A=null,w=null,P.set(0,0,0),x=0,b=H,E=at}return}de=de||_e,Q=Q||me,Le=Le||Ae,(_e!==p||de!==_)&&(i.blendEquationSeparate(Xe[_e],Xe[de]),p=_e,_=de),(me!==M||Ae!==v||Q!==A||Le!==w)&&(i.blendFuncSeparate(Oe[me],Oe[Ae],Oe[Q],Oe[Le]),M=me,v=Ae,A=Q,w=Le),(Ye.equals(P)===!1||dt!==x)&&(i.blendColor(Ye.r,Ye.g,Ye.b,dt),P.copy(Ye),x=dt),b=H,E=!1}function le(H,_e){H.side===yt?oe(i.CULL_FACE):ne(i.CULL_FACE);let me=H.side===jt;_e&&(me=!me),j(me),H.blending===_s&&H.transparent===!1?ie(Qn):ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ae=H.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(H){I!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),I=H)}function ue(H){H!==zu?(ne(i.CULL_FACE),H!==T&&(H===Jl?i.cullFace(i.BACK):H===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),T=H}function U(H){H!==F&&(O&&i.lineWidth(H),F=H)}function Fe(H,_e,me){H?(ne(i.POLYGON_OFFSET_FILL),(z!==_e||V!==me)&&(z=_e,V=me,a.getReversed()&&(_e=-_e),i.polygonOffset(_e,me))):oe(i.POLYGON_OFFSET_FILL)}function be(H){H?ne(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function Ue(H){H===void 0&&(H=i.TEXTURE0+N-1),X!==H&&(i.activeTexture(H),X=H)}function ce(H,_e,me){me===void 0&&(X===null?me=i.TEXTURE0+N-1:me=X);let Ae=se[me];Ae===void 0&&(Ae={type:void 0,texture:void 0},se[me]=Ae),(Ae.type!==H||Ae.texture!==_e)&&(X!==me&&(i.activeTexture(me),X=me),i.bindTexture(H,_e||$[H]),Ae.type=H,Ae.texture=_e)}function D(){const H=se[X];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function K(){try{i.texSubImage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function re(){try{i.texSubImage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function fe(){try{i.texStorage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function Ne(){try{i.texStorage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function Ve(){try{i.texImage2D(...arguments)}catch(H){nt("WebGLState:",H)}}function he(){try{i.texImage3D(...arguments)}catch(H){nt("WebGLState:",H)}}function pe(H){xe.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),xe.copy(H))}function De(H){He.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),He.copy(H))}function Ie(H,_e){let me=h.get(_e);me===void 0&&(me=new WeakMap,h.set(_e,me));let Ae=me.get(H);Ae===void 0&&(Ae=i.getUniformBlockIndex(_e,H.name),me.set(H,Ae))}function Ee(H,_e){const Ae=h.get(_e).get(H);c.get(_e)!==Ae&&(i.uniformBlockBinding(_e,Ae,H.__bindingPointIndex),c.set(_e,Ae))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},X=null,se={},u={},d=new WeakMap,f=[],m=null,g=!1,b=null,p=null,M=null,v=null,_=null,A=null,w=null,P=new tt(0,0,0),x=0,E=!1,I=null,T=null,F=null,z=null,V=null,xe.set(0,0,i.canvas.width,i.canvas.height),He.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:oe,bindFramebuffer:Se,drawBuffers:ve,useProgram:Re,setBlending:ie,setMaterial:le,setFlipSided:j,setCullFace:ue,setLineWidth:U,setPolygonOffset:Fe,setScissorTest:be,activeTexture:Ue,bindTexture:ce,unbindTexture:D,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:Ve,texImage3D:he,updateUBOMapping:Ie,uniformBlockBinding:Ee,texStorage2D:fe,texStorage3D:Ne,texSubImage2D:K,texSubImage3D:re,compressedTexSubImage2D:ee,compressedTexSubImage3D:Me,scissor:pe,viewport:De,reset:qe}}function Gp(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ge,l=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,y){return f?new OffscreenCanvas(D,y):ra("canvas")}function g(D,y,G){let K=1;const re=ce(D);if((re.width>G||re.height>G)&&(K=G/Math.max(re.width,re.height)),K<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ee=Math.floor(K*re.width),Me=Math.floor(K*re.height);u===void 0&&(u=m(ee,Me));const fe=y?m(ee,Me):u;return fe.width=ee,fe.height=Me,fe.getContext("2d").drawImage(D,0,0,ee,Me),We("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ee+"x"+Me+")."),fe}else return"data"in D&&We("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function b(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(D,y,G,K,re=!1){if(D!==null){if(i[D]!==void 0)return i[D];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ee=y;if(y===i.RED&&(G===i.FLOAT&&(ee=i.R32F),G===i.HALF_FLOAT&&(ee=i.R16F),G===i.UNSIGNED_BYTE&&(ee=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.R8UI),G===i.UNSIGNED_SHORT&&(ee=i.R16UI),G===i.UNSIGNED_INT&&(ee=i.R32UI),G===i.BYTE&&(ee=i.R8I),G===i.SHORT&&(ee=i.R16I),G===i.INT&&(ee=i.R32I)),y===i.RG&&(G===i.FLOAT&&(ee=i.RG32F),G===i.HALF_FLOAT&&(ee=i.RG16F),G===i.UNSIGNED_BYTE&&(ee=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.RG8UI),G===i.UNSIGNED_SHORT&&(ee=i.RG16UI),G===i.UNSIGNED_INT&&(ee=i.RG32UI),G===i.BYTE&&(ee=i.RG8I),G===i.SHORT&&(ee=i.RG16I),G===i.INT&&(ee=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),G===i.UNSIGNED_INT&&(ee=i.RGB32UI),G===i.BYTE&&(ee=i.RGB8I),G===i.SHORT&&(ee=i.RGB16I),G===i.INT&&(ee=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),G===i.UNSIGNED_INT&&(ee=i.RGBA32UI),G===i.BYTE&&(ee=i.RGBA8I),G===i.SHORT&&(ee=i.RGBA16I),G===i.INT&&(ee=i.RGBA32I)),y===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),y===i.RGBA){const Me=re?sa:st.getTransfer(K);G===i.FLOAT&&(ee=i.RGBA32F),G===i.HALF_FLOAT&&(ee=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ee=Me===ht?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(D,y){let G;return D?y===null||y===Bn||y===or?G=i.DEPTH24_STENCIL8:y===Tn?G=i.DEPTH32F_STENCIL8:y===ar&&(G=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bn||y===or?G=i.DEPTH_COMPONENT24:y===Tn?G=i.DEPTH_COMPONENT32F:y===ar&&(G=i.DEPTH_COMPONENT16),G}function A(D,y){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==kt&&D.minFilter!==Yt?Math.log2(Math.max(y.width,y.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?y.mipmaps.length:1}function w(D){const y=D.target;y.removeEventListener("dispose",w),x(y),y.isVideoTexture&&l.delete(y)}function P(D){const y=D.target;y.removeEventListener("dispose",P),I(y)}function x(D){const y=n.get(D);if(y.__webglInit===void 0)return;const G=D.source,K=d.get(G);if(K){const re=K[y.__cacheKey];re.usedTimes--,re.usedTimes===0&&E(D),Object.keys(K).length===0&&d.delete(G)}n.remove(D)}function E(D){const y=n.get(D);i.deleteTexture(y.__webglTexture);const G=D.source,K=d.get(G);delete K[y.__cacheKey],a.memory.textures--}function I(D){const y=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let re=0;re<y.__webglFramebuffer[K].length;re++)i.deleteFramebuffer(y.__webglFramebuffer[K][re]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=D.textures;for(let K=0,re=G.length;K<re;K++){const ee=n.get(G[K]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(G[K])}n.remove(D)}let T=0;function F(){T=0}function z(){const D=T;return D>=s.maxTextures&&We("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),T+=1,D}function V(D){const y=[];return y.push(D.wrapS),y.push(D.wrapT),y.push(D.wrapR||0),y.push(D.magFilter),y.push(D.minFilter),y.push(D.anisotropy),y.push(D.internalFormat),y.push(D.format),y.push(D.type),y.push(D.generateMipmaps),y.push(D.premultiplyAlpha),y.push(D.flipY),y.push(D.unpackAlignment),y.push(D.colorSpace),y.join()}function N(D,y){const G=n.get(D);if(D.isVideoTexture&&be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const K=D.image;if(K===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,D,y);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function O(D,y){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){$(G,D,y);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function B(D,y){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){$(G,D,y);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function J(D,y){const G=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&G.__version!==D.version){ne(G,D,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}const X={[Eo]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},se={[kt]:i.NEAREST,[ad]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},te={[cd]:i.NEVER,[pd]:i.ALWAYS,[hd]:i.LESS,[Tl]:i.LEQUAL,[ud]:i.EQUAL,[Al]:i.GEQUAL,[dd]:i.GREATER,[fd]:i.NOTEQUAL};function ae(D,y){if(y.type===Tn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Yt||y.magFilter===Ca||y.magFilter===xr||y.magFilter===Fi||y.minFilter===Yt||y.minFilter===Ca||y.minFilter===xr||y.minFilter===Fi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,X[y.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,X[y.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,X[y.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,se[y.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,se[y.minFilter]),y.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,te[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===kt||y.minFilter!==xr&&y.minFilter!==Fi||y.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xe(D,y){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,y.addEventListener("dispose",w));const K=y.source;let re=d.get(K);re===void 0&&(re={},d.set(K,re));const ee=V(y);if(ee!==D.__cacheKey){re[ee]===void 0&&(re[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),re[ee].usedTimes++;const Me=re[D.__cacheKey];Me!==void 0&&(re[D.__cacheKey].usedTimes--,Me.usedTimes===0&&E(y)),D.__cacheKey=ee,D.__webglTexture=re[ee].texture}return G}function He(D,y,G){return Math.floor(Math.floor(D/G)/y)}function Ze(D,y,G,K){const ee=D.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,G,K,y.data);else{ee.sort((he,pe)=>he.start-pe.start);let Me=0;for(let he=1;he<ee.length;he++){const pe=ee[Me],De=ee[he],Ie=pe.start+pe.count,Ee=He(De.start,y.width,4),qe=He(pe.start,y.width,4);De.start<=Ie+1&&Ee===qe&&He(De.start+De.count-1,y.width,4)===Ee?pe.count=Math.max(pe.count,De.start+De.count-pe.start):(++Me,ee[Me]=De)}ee.length=Me+1;const fe=i.getParameter(i.UNPACK_ROW_LENGTH),Ne=i.getParameter(i.UNPACK_SKIP_PIXELS),Ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let he=0,pe=ee.length;he<pe;he++){const De=ee[he],Ie=Math.floor(De.start/4),Ee=Math.ceil(De.count/4),qe=Ie%y.width,H=Math.floor(Ie/y.width),_e=Ee,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,qe,H,_e,me,G,K,y.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,fe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function $(D,y,G){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);const re=xe(D,y),ee=y.source;t.bindTexture(K,D.__webglTexture,i.TEXTURE0+G);const Me=n.get(ee);if(ee.version!==Me.__version||re===!0){t.activeTexture(i.TEXTURE0+G);const fe=st.getPrimaries(st.workingColorSpace),Ne=y.colorSpace===pi?null:st.getPrimaries(y.colorSpace),Ve=y.colorSpace===pi||fe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let he=g(y.image,!1,s.maxTextureSize);he=Ue(y,he);const pe=r.convert(y.format,y.colorSpace),De=r.convert(y.type);let Ie=v(y.internalFormat,pe,De,y.colorSpace,y.isVideoTexture);ae(K,y);let Ee;const qe=y.mipmaps,H=y.isVideoTexture!==!0,_e=Me.__version===void 0||re===!0,me=ee.dataReady,Ae=A(y,he);if(y.isDepthTexture)Ie=_(y.format===Ui,y.type),_e&&(H?t.texStorage2D(i.TEXTURE_2D,1,Ie,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ie,he.width,he.height,0,pe,De,null));else if(y.isDataTexture)if(qe.length>0){H&&_e&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,qe[0].width,qe[0].height);for(let de=0,Q=qe.length;de<Q;de++)Ee=qe[de],H?me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,pe,De,Ee.data):t.texImage2D(i.TEXTURE_2D,de,Ie,Ee.width,Ee.height,0,pe,De,Ee.data);y.generateMipmaps=!1}else H?(_e&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,he.width,he.height),me&&Ze(y,he,pe,De)):t.texImage2D(i.TEXTURE_2D,0,Ie,he.width,he.height,0,pe,De,he.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){H&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ie,qe[0].width,qe[0].height,he.depth);for(let de=0,Q=qe.length;de<Q;de++)if(Ee=qe[de],y.format!==An)if(pe!==null)if(H){if(me)if(y.layerUpdates.size>0){const Le=Gc(Ee.width,Ee.height,y.format,y.type);for(const Ye of y.layerUpdates){const dt=Ee.data.subarray(Ye*Le/Ee.data.BYTES_PER_ELEMENT,(Ye+1)*Le/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ye,Ee.width,Ee.height,1,pe,dt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,pe,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ie,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,pe,De,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ie,Ee.width,Ee.height,he.depth,0,pe,De,Ee.data)}else{H&&_e&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,qe[0].width,qe[0].height);for(let de=0,Q=qe.length;de<Q;de++)Ee=qe[de],y.format!==An?pe!==null?H?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,pe,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ie,Ee.width,Ee.height,0,Ee.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,pe,De,Ee.data):t.texImage2D(i.TEXTURE_2D,de,Ie,Ee.width,Ee.height,0,pe,De,Ee.data)}else if(y.isDataArrayTexture)if(H){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ie,he.width,he.height,he.depth),me)if(y.layerUpdates.size>0){const de=Gc(he.width,he.height,y.format,y.type);for(const Q of y.layerUpdates){const Le=he.data.subarray(Q*de/he.data.BYTES_PER_ELEMENT,(Q+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,he.width,he.height,1,pe,De,Le)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,pe,De,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,he.width,he.height,he.depth,0,pe,De,he.data);else if(y.isData3DTexture)H?(_e&&t.texStorage3D(i.TEXTURE_3D,Ae,Ie,he.width,he.height,he.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,pe,De,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,he.width,he.height,he.depth,0,pe,De,he.data);else if(y.isFramebufferTexture){if(_e)if(H)t.texStorage2D(i.TEXTURE_2D,Ae,Ie,he.width,he.height);else{let de=he.width,Q=he.height;for(let Le=0;Le<Ae;Le++)t.texImage2D(i.TEXTURE_2D,Le,Ie,de,Q,0,pe,De,null),de>>=1,Q>>=1}}else if(qe.length>0){if(H&&_e){const de=ce(qe[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Ie,de.width,de.height)}for(let de=0,Q=qe.length;de<Q;de++)Ee=qe[de],H?me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,pe,De,Ee):t.texImage2D(i.TEXTURE_2D,de,Ie,pe,De,Ee);y.generateMipmaps=!1}else if(H){if(_e){const de=ce(he);t.texStorage2D(i.TEXTURE_2D,Ae,Ie,de.width,de.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,De,he)}else t.texImage2D(i.TEXTURE_2D,0,Ie,pe,De,he);b(y)&&p(K),Me.__version=ee.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function ne(D,y,G){if(y.image.length!==6)return;const K=xe(D,y),re=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);const ee=n.get(re);if(re.version!==ee.__version||K===!0){t.activeTexture(i.TEXTURE0+G);const Me=st.getPrimaries(st.workingColorSpace),fe=y.colorSpace===pi?null:st.getPrimaries(y.colorSpace),Ne=y.colorSpace===pi||Me===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Ve=y.isCompressedTexture||y.image[0].isCompressedTexture,he=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let Q=0;Q<6;Q++)!Ve&&!he?pe[Q]=g(y.image[Q],!0,s.maxCubemapSize):pe[Q]=he?y.image[Q].image:y.image[Q],pe[Q]=Ue(y,pe[Q]);const De=pe[0],Ie=r.convert(y.format,y.colorSpace),Ee=r.convert(y.type),qe=v(y.internalFormat,Ie,Ee,y.colorSpace),H=y.isVideoTexture!==!0,_e=ee.__version===void 0||K===!0,me=re.dataReady;let Ae=A(y,De);ae(i.TEXTURE_CUBE_MAP,y);let de;if(Ve){H&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,qe,De.width,De.height);for(let Q=0;Q<6;Q++){de=pe[Q].mipmaps;for(let Le=0;Le<de.length;Le++){const Ye=de[Le];y.format!==An?Ie!==null?H?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,0,0,Ye.width,Ye.height,Ie,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,qe,Ye.width,Ye.height,0,Ye.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,0,0,Ye.width,Ye.height,Ie,Ee,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,qe,Ye.width,Ye.height,0,Ie,Ee,Ye.data)}}}else{if(de=y.mipmaps,H&&_e){de.length>0&&Ae++;const Q=ce(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,qe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(he){H?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,pe[Q].width,pe[Q].height,Ie,Ee,pe[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,pe[Q].width,pe[Q].height,0,Ie,Ee,pe[Q].data);for(let Le=0;Le<de.length;Le++){const dt=de[Le].image[Q].image;H?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,0,0,dt.width,dt.height,Ie,Ee,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,qe,dt.width,dt.height,0,Ie,Ee,dt.data)}}else{H?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ie,Ee,pe[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qe,Ie,Ee,pe[Q]);for(let Le=0;Le<de.length;Le++){const Ye=de[Le];H?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,0,0,Ie,Ee,Ye.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,qe,Ie,Ee,Ye.image[Q])}}}b(y)&&p(i.TEXTURE_CUBE_MAP),ee.__version=re.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function oe(D,y,G,K,re,ee){const Me=r.convert(G.format,G.colorSpace),fe=r.convert(G.type),Ne=v(G.internalFormat,Me,fe,G.colorSpace),Ve=n.get(y),he=n.get(G);if(he.__renderTarget=y,!Ve.__hasExternalTextures){const pe=Math.max(1,y.width>>ee),De=Math.max(1,y.height>>ee);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ee,Ne,pe,De,y.depth,0,Me,fe,null):t.texImage2D(re,ee,Ne,pe,De,0,Me,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,re,he.__webglTexture,0,U(y)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,re,he.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(D,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),y.depthBuffer){const K=y.depthTexture,re=K&&K.isDepthTexture?K.type:null,ee=_(y.stencilBuffer,re),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(y),ee,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(y),ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ee,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,D)}else{const K=y.textures;for(let re=0;re<K.length;re++){const ee=K[re],Me=r.convert(ee.format,ee.colorSpace),fe=r.convert(ee.type),Ne=v(ee.internalFormat,Me,fe,ee.colorSpace);Fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(y),Ne,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(y),Ne,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(D,y,G){const K=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=n.get(y.depthTexture);if(re.__renderTarget=y,(!re.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K){if(re.__webglInit===void 0&&(re.__webglInit=!0,y.depthTexture.addEventListener("dispose",w)),re.__webglTexture===void 0){re.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ae(i.TEXTURE_CUBE_MAP,y.depthTexture);const Ve=r.convert(y.depthTexture.format),he=r.convert(y.depthTexture.type);let pe;y.depthTexture.format===ni?pe=i.DEPTH_COMPONENT24:y.depthTexture.format===Ui&&(pe=i.DEPTH24_STENCIL8);for(let De=0;De<6;De++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,pe,y.width,y.height,0,Ve,he,null)}}else N(y.depthTexture,0);const ee=re.__webglTexture,Me=U(y),fe=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Ne=y.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ni)Fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,fe,ee,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,fe,ee,0);else if(y.depthTexture.format===Ui)Fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,fe,ee,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,fe,ee,0);else throw new Error("Unknown depthTexture format")}function Re(D){const y=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==D.depthTexture){const K=D.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const re=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",re)};K.addEventListener("dispose",re),y.__depthDisposeCallback=re}y.__boundDepthTexture=K}if(D.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let K=0;K<6;K++)ve(y.__webglFramebuffer[K],D,K);else{const K=D.texture.mipmaps;K&&K.length>0?ve(y.__webglFramebuffer[0],D,0):ve(y.__webglFramebuffer,D,0)}else if(G){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),Se(y.__webglDepthbuffer[K],D,!1);else{const re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ee)}}else{const K=D.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Se(y.__webglDepthbuffer,D,!1);else{const re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(D,y,G){const K=n.get(D);y!==void 0&&oe(K.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Re(D)}function Oe(D){const y=D.texture,G=n.get(D),K=n.get(y);D.addEventListener("dispose",P);const re=D.textures,ee=D.isWebGLCubeRenderTarget===!0,Me=re.length>1;if(Me||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,a.memory.textures++),ee){G.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[fe]=[];for(let Ne=0;Ne<y.mipmaps.length;Ne++)G.__webglFramebuffer[fe][Ne]=i.createFramebuffer()}else G.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let fe=0;fe<y.mipmaps.length;fe++)G.__webglFramebuffer[fe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Me)for(let fe=0,Ne=re.length;fe<Ne;fe++){const Ve=n.get(re[fe]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Fe(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){const Ne=re[fe];G.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[fe]);const Ve=r.convert(Ne.format,Ne.colorSpace),he=r.convert(Ne.type),pe=v(Ne.internalFormat,Ve,he,Ne.colorSpace,D.isXRRenderTarget===!0),De=U(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,pe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,G.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ae(i.TEXTURE_CUBE_MAP,y);for(let fe=0;fe<6;fe++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ne=0;Ne<y.mipmaps.length;Ne++)oe(G.__webglFramebuffer[fe][Ne],D,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne);else oe(G.__webglFramebuffer[fe],D,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);b(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let fe=0,Ne=re.length;fe<Ne;fe++){const Ve=re[fe],he=n.get(Ve);let pe=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,he.__webglTexture),ae(pe,Ve),oe(G.__webglFramebuffer,D,Ve,i.COLOR_ATTACHMENT0+fe,pe,0),b(Ve)&&p(pe)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,K.__webglTexture),ae(fe,y),y.mipmaps&&y.mipmaps.length>0)for(let Ne=0;Ne<y.mipmaps.length;Ne++)oe(G.__webglFramebuffer[Ne],D,y,i.COLOR_ATTACHMENT0,fe,Ne);else oe(G.__webglFramebuffer,D,y,i.COLOR_ATTACHMENT0,fe,0);b(y)&&p(fe),t.unbindTexture()}D.depthBuffer&&Re(D)}function ie(D){const y=D.textures;for(let G=0,K=y.length;G<K;G++){const re=y[G];if(b(re)){const ee=M(D),Me=n.get(re).__webglTexture;t.bindTexture(ee,Me),p(ee),t.unbindTexture()}}}const le=[],j=[];function ue(D){if(D.samples>0){if(Fe(D)===!1){const y=D.textures,G=D.width,K=D.height;let re=i.COLOR_BUFFER_BIT;const ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(D),fe=y.length>1;if(fe)for(let Ve=0;Ve<y.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);const Ne=D.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ve=0;Ve<y.length;Ve++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ve]);const he=n.get(y[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,re,i.NEAREST),c===!0&&(le.length=0,j.length=0,le.push(i.COLOR_ATTACHMENT0+Ve),D.depthBuffer&&D.resolveDepthBuffer===!1&&(le.push(ee),j.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Ve=0;Ve<y.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ve]);const he=n.get(y[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const y=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function U(D){return Math.min(s.maxSamples,D.samples)}function Fe(D){const y=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function be(D){const y=a.render.frame;l.get(D)!==y&&(l.set(D,y),D.update())}function Ue(D,y){const G=D.colorSpace,K=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==ws&&G!==pi&&(st.getTransfer(G)===ht?(K!==An||re!==dn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",G)),y}function ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=F,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=B,this.setTextureCube=J,this.rebindTextures=Xe,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Fe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Hp(i,e){function t(n,s=pi){let r;const a=st.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===zh)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===xl)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===An)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===Es)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Kr||n===Jr||n===Qr||n===ea)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Ao||n===Co||n===Po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Lo||n===Do||n===Io||n===Fo||n===Uo||n===No)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ro||n===Lo)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Io)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Uo)return r.COMPRESSED_RG11_EAC;if(n===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===Oo||n===Bo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===Yo||n===qo||n===$o||n===Zo||n===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===Jo||n===Qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Wp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xp=`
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

}`;class Yp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new jh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pn({vertexShader:Wp,fragmentShader:Xp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qp extends Gi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,h=null,l=null,u=null,d=null,f=null,m=null;const g=typeof XRWebGLBinding<"u",b=new Yp,p={},M=t.getContextAttributes();let v=null,_=null;const A=[],w=[],P=new ge;let x=null;const E=new un;E.viewport=new Et;const I=new un;I.viewport=new Et;const T=[E,I],F=new nf;let z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=A[$];return ne===void 0&&(ne=new Fa,A[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=A[$];return ne===void 0&&(ne=new Fa,A[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=A[$];return ne===void 0&&(ne=new Fa,A[$]=ne),ne.getHandSpace()};function N($){const ne=w.indexOf($.inputSource);if(ne===-1)return;const oe=A[ne];oe!==void 0&&(oe.update($.inputSource,$.frame,h||a),oe.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",B);for(let $=0;$<A.length;$++){const ne=w[$];ne!==null&&(w[$]=null,A[$].disconnect(ne))}z=null,V=null,b.reset();for(const $ in p)delete p[$];e.setRenderTarget(v),f=null,d=null,u=null,s=null,_=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",B),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Se=null,ve=null;M.depth&&(ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=M.stencil?Ui:ni,Se=M.stencil?or:Bn);const Re={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new zn(d.textureWidth,d.textureHeight,{format:An,type:dn,depthTexture:new hr(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const oe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new zn(f.framebufferWidth,f.framebufferHeight,{format:An,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function B($){for(let ne=0;ne<$.removed.length;ne++){const oe=$.removed[ne],Se=w.indexOf(oe);Se>=0&&(w[Se]=null,A[Se].disconnect(oe))}for(let ne=0;ne<$.added.length;ne++){const oe=$.added[ne];let Se=w.indexOf(oe);if(Se===-1){for(let Re=0;Re<A.length;Re++)if(Re>=w.length){w.push(oe),Se=Re;break}else if(w[Re]===null){w[Re]=oe,Se=Re;break}if(Se===-1)break}const ve=A[Se];ve&&ve.connect(oe)}}const J=new L,X=new L;function se($,ne,oe){J.setFromMatrixPosition(ne.matrixWorld),X.setFromMatrixPosition(oe.matrixWorld);const Se=J.distanceTo(X),ve=ne.projectionMatrix.elements,Re=oe.projectionMatrix.elements,Xe=ve[14]/(ve[10]-1),Oe=ve[14]/(ve[10]+1),ie=(ve[9]+1)/ve[5],le=(ve[9]-1)/ve[5],j=(ve[8]-1)/ve[0],ue=(Re[8]+1)/Re[0],U=Xe*j,Fe=Xe*ue,be=Se/(-j+ue),Ue=be*-j;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ue),$.translateZ(be),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ve[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const ce=Xe+be,D=Oe+be,y=U-Ue,G=Fe+(Se-Ue),K=ie*Oe/D*ce,re=le*Oe/D*ce;$.projectionMatrix.makePerspective(y,G,K,re,ce,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function te($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ne=$.near,oe=$.far;b.texture!==null&&(b.depthNear>0&&(ne=b.depthNear),b.depthFar>0&&(oe=b.depthFar)),F.near=I.near=E.near=ne,F.far=I.far=E.far=oe,(z!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,V=F.far),F.layers.mask=$.layers.mask|6,E.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;const Se=$.parent,ve=F.cameras;te(F,Se);for(let Re=0;Re<ve.length;Re++)te(ve[Re],Se);ve.length===2?se(F,E,I):F.projectionMatrix.copy(E.projectionMatrix),ae($,F,Se)};function ae($,ne,oe){oe===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(oe.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=cr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(F)},this.getCameraTexture=function($){return p[$]};let xe=null;function He($,ne){if(l=ne.getViewerPose(h||a),m=ne,l!==null){const oe=l.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Se=!1;oe.length!==F.cameras.length&&(F.cameras.length=0,Se=!0);for(let Oe=0;Oe<oe.length;Oe++){const ie=oe[Oe];let le=null;if(f!==null)le=f.getViewport(ie);else{const ue=u.getViewSubImage(d,ie);le=ue.viewport,Oe===0&&(e.setRenderTargetTextures(_,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(_))}let j=T[Oe];j===void 0&&(j=new un,j.layers.enable(Oe),j.viewport=new Et,T[Oe]=j),j.matrix.fromArray(ie.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ie.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(le.x,le.y,le.width,le.height),Oe===0&&(F.matrix.copy(j.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Se===!0&&F.cameras.push(j)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const Oe=u.getDepthInformation(oe[0]);Oe&&Oe.isValid&&Oe.texture&&b.init(Oe,s.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Oe=0;Oe<oe.length;Oe++){const ie=oe[Oe].camera;if(ie){let le=p[ie];le||(le=new jh,p[ie]=le);const j=u.getCameraImage(ie);le.sourceTexture=j}}}}for(let oe=0;oe<A.length;oe++){const Se=w[oe],ve=A[oe];Se!==null&&ve!==void 0&&ve.update(Se,ne,h||a)}xe&&xe($,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}const Ze=new uu;Ze.setAnimationLoop(He),this.setAnimationLoop=function($){xe=$},this.dispose=function(){}}}const Pi=new Cn,$p=new ct;function Zp(i,e){function t(b,p){b.matrixAutoUpdate===!0&&b.updateMatrix(),p.value.copy(b.matrix)}function n(b,p){p.color.getRGB(b.fogColor.value,ru(i)),p.isFog?(b.fogNear.value=p.near,b.fogFar.value=p.far):p.isFogExp2&&(b.fogDensity.value=p.density)}function s(b,p,M,v,_){p.isMeshBasicMaterial?r(b,p):p.isMeshLambertMaterial?(r(b,p),p.envMap&&(b.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(b,p),u(b,p)):p.isMeshPhongMaterial?(r(b,p),l(b,p),p.envMap&&(b.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(b,p),d(b,p),p.isMeshPhysicalMaterial&&f(b,p,_)):p.isMeshMatcapMaterial?(r(b,p),m(b,p)):p.isMeshDepthMaterial?r(b,p):p.isMeshDistanceMaterial?(r(b,p),g(b,p)):p.isMeshNormalMaterial?r(b,p):p.isLineBasicMaterial?(a(b,p),p.isLineDashedMaterial&&o(b,p)):p.isPointsMaterial?c(b,p,M,v):p.isSpriteMaterial?h(b,p):p.isShadowMaterial?(b.color.value.copy(p.color),b.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(b,p){b.opacity.value=p.opacity,p.color&&b.diffuse.value.copy(p.color),p.emissive&&b.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(b.map.value=p.map,t(p.map,b.mapTransform)),p.alphaMap&&(b.alphaMap.value=p.alphaMap,t(p.alphaMap,b.alphaMapTransform)),p.bumpMap&&(b.bumpMap.value=p.bumpMap,t(p.bumpMap,b.bumpMapTransform),b.bumpScale.value=p.bumpScale,p.side===jt&&(b.bumpScale.value*=-1)),p.normalMap&&(b.normalMap.value=p.normalMap,t(p.normalMap,b.normalMapTransform),b.normalScale.value.copy(p.normalScale),p.side===jt&&b.normalScale.value.negate()),p.displacementMap&&(b.displacementMap.value=p.displacementMap,t(p.displacementMap,b.displacementMapTransform),b.displacementScale.value=p.displacementScale,b.displacementBias.value=p.displacementBias),p.emissiveMap&&(b.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,b.emissiveMapTransform)),p.specularMap&&(b.specularMap.value=p.specularMap,t(p.specularMap,b.specularMapTransform)),p.alphaTest>0&&(b.alphaTest.value=p.alphaTest);const M=e.get(p),v=M.envMap,_=M.envMapRotation;v&&(b.envMap.value=v,Pi.copy(_),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),b.envMapRotation.value.setFromMatrix4($p.makeRotationFromEuler(Pi)),b.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=p.reflectivity,b.ior.value=p.ior,b.refractionRatio.value=p.refractionRatio),p.lightMap&&(b.lightMap.value=p.lightMap,b.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,b.lightMapTransform)),p.aoMap&&(b.aoMap.value=p.aoMap,b.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,b.aoMapTransform))}function a(b,p){b.diffuse.value.copy(p.color),b.opacity.value=p.opacity,p.map&&(b.map.value=p.map,t(p.map,b.mapTransform))}function o(b,p){b.dashSize.value=p.dashSize,b.totalSize.value=p.dashSize+p.gapSize,b.scale.value=p.scale}function c(b,p,M,v){b.diffuse.value.copy(p.color),b.opacity.value=p.opacity,b.size.value=p.size*M,b.scale.value=v*.5,p.map&&(b.map.value=p.map,t(p.map,b.uvTransform)),p.alphaMap&&(b.alphaMap.value=p.alphaMap,t(p.alphaMap,b.alphaMapTransform)),p.alphaTest>0&&(b.alphaTest.value=p.alphaTest)}function h(b,p){b.diffuse.value.copy(p.color),b.opacity.value=p.opacity,b.rotation.value=p.rotation,p.map&&(b.map.value=p.map,t(p.map,b.mapTransform)),p.alphaMap&&(b.alphaMap.value=p.alphaMap,t(p.alphaMap,b.alphaMapTransform)),p.alphaTest>0&&(b.alphaTest.value=p.alphaTest)}function l(b,p){b.specular.value.copy(p.specular),b.shininess.value=Math.max(p.shininess,1e-4)}function u(b,p){p.gradientMap&&(b.gradientMap.value=p.gradientMap)}function d(b,p){b.metalness.value=p.metalness,p.metalnessMap&&(b.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,b.metalnessMapTransform)),b.roughness.value=p.roughness,p.roughnessMap&&(b.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,b.roughnessMapTransform)),p.envMap&&(b.envMapIntensity.value=p.envMapIntensity)}function f(b,p,M){b.ior.value=p.ior,p.sheen>0&&(b.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),b.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(b.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,b.sheenColorMapTransform)),p.sheenRoughnessMap&&(b.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,b.sheenRoughnessMapTransform))),p.clearcoat>0&&(b.clearcoat.value=p.clearcoat,b.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(b.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,b.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(b.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&b.clearcoatNormalScale.value.negate())),p.dispersion>0&&(b.dispersion.value=p.dispersion),p.iridescence>0&&(b.iridescence.value=p.iridescence,b.iridescenceIOR.value=p.iridescenceIOR,b.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(b.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,b.iridescenceMapTransform)),p.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),p.transmission>0&&(b.transmission.value=p.transmission,b.transmissionSamplerMap.value=M.texture,b.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(b.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,b.transmissionMapTransform)),b.thickness.value=p.thickness,p.thicknessMap&&(b.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=p.attenuationDistance,b.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(b.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(b.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=p.specularIntensity,b.specularColor.value.copy(p.specularColor),p.specularColorMap&&(b.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,b.specularColorMapTransform)),p.specularIntensityMap&&(b.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,b.specularIntensityMapTransform))}function m(b,p){p.matcap&&(b.matcap.value=p.matcap)}function g(b,p){const M=e.get(p).light;b.referencePosition.value.setFromMatrixPosition(M.matrixWorld),b.nearDistance.value=M.shadow.camera.near,b.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jp(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function h(M,v){let _=s[M.id];_===void 0&&(m(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",b));const A=v.program;n.updateUBOMapping(M,A);const w=e.render.frame;r[M.id]!==w&&(d(M),r[M.id]=w)}function l(M){const v=u();M.__bindingPointIndex=v;const _=i.createBuffer(),A=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,P=_.length;w<P;w++){const x=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,I=x.length;E<I;E++){const T=x[E];if(f(T,w,E,A)===!0){const F=T.__offset,z=Array.isArray(T.value)?T.value:[T.value];let V=0;for(let N=0;N<z.length;N++){const O=z[N],B=g(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+V,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,V),V+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,A){const w=M.value,P=v+"_"+_;if(A[P]===void 0)return typeof w=="number"||typeof w=="boolean"?A[P]=w:A[P]=w.clone(),!0;{const x=A[P];if(typeof w=="number"||typeof w=="boolean"){if(x!==w)return A[P]=w,!0}else if(x.equals(w)===!1)return x.copy(w),!0}return!1}function m(M){const v=M.uniforms;let _=0;const A=16;for(let P=0,x=v.length;P<x;P++){const E=Array.isArray(v[P])?v[P]:[v[P]];for(let I=0,T=E.length;I<T;I++){const F=E[I],z=Array.isArray(F.value)?F.value:[F.value];for(let V=0,N=z.length;V<N;V++){const O=z[V],B=g(O),J=_%A,X=J%B.boundary,se=J+X;_+=X,se!==0&&A-se<B.storage&&(_+=A-se),F.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=B.storage}}}const w=_%A;return w>0&&(_+=A-w),M.__size=_,M.__cache={},this}function g(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):We("WebGLRenderer: Unsupported uniform value type.",M),v}function b(M){const v=M.target;v.removeEventListener("dispose",b);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:h,dispose:p}}const Kp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let In=null;function Jp(){return In===null&&(In=new $h(Kp,16,16,Es,ti),In.name="DFG_LUT",In.minFilter=Yt,In.magFilter=Yt,In.wrapS=Kn,In.wrapT=Kn,In.generateMipmaps=!1,In.needsUpdate=!0),In}class Qp{constructor(e={}){const{canvas:t=bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=f,b=new Set([El,yl,Sl]),p=new Set([dn,Bn,ar,or,_l,vl]),M=new Uint32Array(4),v=new Int32Array(4);let _=null,A=null;const w=[],P=[];let x=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let I=!1;this._outputColorSpace=hn;let T=0,F=0,z=null,V=-1,N=null;const O=new Et,B=new Et;let J=null;const X=new tt(0);let se=0,te=t.width,ae=t.height,xe=1,He=null,Ze=null;const $=new Et(0,0,te,ae),ne=new Et(0,0,te,ae);let oe=!1;const Se=new Ll;let ve=!1,Re=!1;const Xe=new ct,Oe=new L,ie=new Et,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function ue(){return z===null?xe:1}let U=n;function Fe(R,W){return t.getContext(R,W)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ml}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",dt,!1),U===null){const W="webgl2";if(U=Fe(W,R),U===null)throw Fe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw nt("WebGLRenderer: "+R.message),R}let be,Ue,ce,D,y,G,K,re,ee,Me,fe,Ne,Ve,he,pe,De,Ie,Ee,qe,H,_e,me,Ae;function de(){be=new Q2(U),be.init(),_e=new Hp(U,be),Ue=new X2(U,be,e,_e),ce=new Vp(U,be),Ue.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),D=new n3(U),y=new Ap,G=new Gp(U,be,ce,y,Ue,_e,D),K=new J2(E),re=new of(U),me=new H2(U,re),ee=new e3(U,re,D,me),Me=new s3(U,ee,re,me,D),Ee=new i3(U,Ue,G),pe=new Y2(y),fe=new Tp(E,K,be,Ue,me,pe),Ne=new Zp(E,y),Ve=new Pp,he=new Up(be),Ie=new G2(E,K,ce,Me,m,c),De=new kp(E,Me,Ue),Ae=new jp(U,D,Ue,ce),qe=new W2(U,be,D),H=new t3(U,be,D),D.programs=fe.programs,E.capabilities=Ue,E.extensions=be,E.properties=y,E.renderLists=Ve,E.shadowMap=De,E.state=ce,E.info=D}de(),g!==dn&&(x=new a3(g,t.width,t.height,s,r));const Q=new qp(E,U);this.xr=Q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(R){R!==void 0&&(xe=R,this.setSize(te,ae,!1))},this.getSize=function(R){return R.set(te,ae)},this.setSize=function(R,W,Z=!0){if(Q.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}te=R,ae=W,t.width=Math.floor(R*xe),t.height=Math.floor(W*xe),Z===!0&&(t.style.width=R+"px",t.style.height=W+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(te*xe,ae*xe).floor()},this.setDrawingBufferSize=function(R,W,Z){te=R,ae=W,xe=Z,t.width=Math.floor(R*Z),t.height=Math.floor(W*Z),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(g===dn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,W,Z,q){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,W,Z,q),ce.viewport(O.copy($).multiplyScalar(xe).round())},this.getScissor=function(R){return R.copy(ne)},this.setScissor=function(R,W,Z,q){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,W,Z,q),ce.scissor(B.copy(ne).multiplyScalar(xe).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(R){ce.setScissorTest(oe=R)},this.setOpaqueSort=function(R){He=R},this.setTransparentSort=function(R){Ze=R},this.getClearColor=function(R){return R.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,Z=!0){let q=0;if(R){let Y=!1;if(z!==null){const we=z.texture.format;Y=b.has(we)}if(Y){const we=z.texture.type,Pe=p.has(we),Te=Ie.getClearColor(),ze=Ie.getClearAlpha(),ke=Te.r,je=Te.g,et=Te.b;Pe?(M[0]=ke,M[1]=je,M[2]=et,M[3]=ze,U.clearBufferuiv(U.COLOR,0,M)):(v[0]=ke,v[1]=je,v[2]=et,v[3]=ze,U.clearBufferiv(U.COLOR,0,v))}else q|=U.COLOR_BUFFER_BIT}W&&(q|=U.DEPTH_BUFFER_BIT),Z&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),Ie.dispose(),Ve.dispose(),he.dispose(),y.dispose(),K.dispose(),Me.dispose(),me.dispose(),Ae.dispose(),fe.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Qt),Q.removeEventListener("sessionend",Pt),wt.stop()};function Le(R){R.preventDefault(),ac("WebGLRenderer: Context Lost."),I=!0}function Ye(){ac("WebGLRenderer: Context Restored."),I=!1;const R=D.autoReset,W=De.enabled,Z=De.autoUpdate,q=De.needsUpdate,Y=De.type;de(),D.autoReset=R,De.enabled=W,De.autoUpdate=Z,De.needsUpdate=q,De.type=Y}function dt(R){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function at(R){const W=R.target;W.removeEventListener("dispose",at),Ce(W)}function Ce(R){$e(R),y.remove(R)}function $e(R){const W=y.get(R).programs;W!==void 0&&(W.forEach(function(Z){fe.releaseProgram(Z)}),R.isShaderMaterial&&fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,Z,q,Y,we){W===null&&(W=le);const Pe=Y.isMesh&&Y.matrixWorld.determinant()<0,Te=Lu(R,W,Z,q,Y);ce.setMaterial(q,Pe);let ze=Z.index,ke=1;if(q.wireframe===!0){if(ze=ee.getWireframeAttribute(Z),ze===void 0)return;ke=2}const je=Z.drawRange,et=Z.attributes.position;let Ge=je.start*ke,ft=(je.start+je.count)*ke;we!==null&&(Ge=Math.max(Ge,we.start*ke),ft=Math.min(ft,(we.start+we.count)*ke)),ze!==null?(Ge=Math.max(Ge,0),ft=Math.min(ft,ze.count)):et!=null&&(Ge=Math.max(Ge,0),ft=Math.min(ft,et.count));const Tt=ft-Ge;if(Tt<0||Tt===1/0)return;me.setup(Y,q,Te,Z,ze);let St,pt=qe;if(ze!==null&&(St=re.get(ze),pt=H,pt.setIndex(St)),Y.isMesh)q.wireframe===!0?(ce.setLineWidth(q.wireframeLinewidth*ue()),pt.setMode(U.LINES)):pt.setMode(U.TRIANGLES);else if(Y.isLine){let Vt=q.linewidth;Vt===void 0&&(Vt=1),ce.setLineWidth(Vt*ue()),Y.isLineSegments?pt.setMode(U.LINES):Y.isLineLoop?pt.setMode(U.LINE_LOOP):pt.setMode(U.LINE_STRIP)}else Y.isPoints?pt.setMode(U.POINTS):Y.isSprite&&pt.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)aa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))pt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Vt=Y._multiDrawStarts,Be=Y._multiDrawCounts,an=Y._multiDrawCount,rt=ze?re.get(ze).bytesPerElement:1,xn=y.get(q).currentProgram.getUniforms();for(let Ln=0;Ln<an;Ln++)xn.setValue(U,"_gl_DrawID",Ln),pt.render(Vt[Ln]/rt,Be[Ln])}else if(Y.isInstancedMesh)pt.renderInstances(Ge,Tt,Y.count);else if(Z.isInstancedBufferGeometry){const Vt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Be=Math.min(Z.instanceCount,Vt);pt.renderInstances(Ge,Tt,Be)}else pt.render(Ge,Tt)};function ot(R,W,Z){R.transparent===!0&&R.side===yt&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,ii(R,W,Z),R.side=_i,R.needsUpdate=!0,ii(R,W,Z),R.side=yt):ii(R,W,Z)}this.compile=function(R,W,Z=null){Z===null&&(Z=R),A=he.get(Z),A.init(W),P.push(A),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),R!==Z&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights();const q=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const we=Y.material;if(we)if(Array.isArray(we))for(let Pe=0;Pe<we.length;Pe++){const Te=we[Pe];ot(Te,Z,Y),q.add(Te)}else ot(we,Z,Y),q.add(we)}),A=P.pop(),q},this.compileAsync=function(R,W,Z=null){const q=this.compile(R,W,Z);return new Promise(Y=>{function we(){if(q.forEach(function(Pe){y.get(Pe).currentProgram.isReady()&&q.delete(Pe)}),q.size===0){Y(R);return}setTimeout(we,10)}be.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let At=null;function Ot(R){At&&At(R)}function Qt(){wt.stop()}function Pt(){wt.start()}const wt=new uu;wt.setAnimationLoop(Ot),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(R){At=R,Q.setAnimationLoop(R),R===null?wt.stop():wt.start()},Q.addEventListener("sessionstart",Qt),Q.addEventListener("sessionend",Pt),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;const Z=Q.enabled===!0&&Q.isPresenting===!0,q=x!==null&&(z===null||Z)&&x.begin(E,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(W),W=Q.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,W,z),A=he.get(R,P.length),A.init(W),P.push(A),Xe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Se.setFromProjectionMatrix(Xe,Un,W.reversedDepth),Re=this.localClippingEnabled,ve=pe.init(this.clippingPlanes,Re),_=Ve.get(R,w.length),_.init(),w.push(_),Q.enabled===!0&&Q.isPresenting===!0){const Pe=E.xr.getDepthSensingMesh();Pe!==null&&pn(Pe,W,-1/0,E.sortObjects)}pn(R,W,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(He,Ze),j=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,j&&Ie.addToRenderList(_,R),this.info.render.frame++,ve===!0&&pe.beginShadows();const Y=A.state.shadowsArray;if(De.render(Y,R,W),ve===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(q&&x.hasRenderPass())===!1){const Pe=_.opaque,Te=_.transmissive;if(A.setupLights(),W.isArrayCamera){const ze=W.cameras;if(Te.length>0)for(let ke=0,je=ze.length;ke<je;ke++){const et=ze[ke];mn(Pe,Te,R,et)}j&&Ie.render(R);for(let ke=0,je=ze.length;ke<je;ke++){const et=ze[ke];gn(_,R,et,et.viewport)}}else Te.length>0&&mn(Pe,Te,R,W),j&&Ie.render(R),gn(_,R,W)}z!==null&&F===0&&(G.updateMultisampleRenderTarget(z),G.updateRenderTargetMipmap(z)),q&&x.end(E),R.isScene===!0&&R.onAfterRender(E,R,W),me.resetDefaultState(),V=-1,N=null,P.pop(),P.length>0?(A=P[P.length-1],ve===!0&&pe.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,w.pop(),w.length>0?_=w[w.length-1]:_=null};function pn(R,W,Z,q){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)A.pushLight(R),R.castShadow&&A.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Se.intersectsSprite(R)){q&&ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Xe);const Pe=Me.update(R),Te=R.material;Te.visible&&_.push(R,Pe,Te,Z,ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Se.intersectsObject(R))){const Pe=Me.update(R),Te=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ie.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),ie.copy(Pe.boundingSphere.center)),ie.applyMatrix4(R.matrixWorld).applyMatrix4(Xe)),Array.isArray(Te)){const ze=Pe.groups;for(let ke=0,je=ze.length;ke<je;ke++){const et=ze[ke],Ge=Te[et.materialIndex];Ge&&Ge.visible&&_.push(R,Pe,Ge,Z,ie.z,et)}}else Te.visible&&_.push(R,Pe,Te,Z,ie.z,null)}}const we=R.children;for(let Pe=0,Te=we.length;Pe<Te;Pe++)pn(we[Pe],W,Z,q)}function gn(R,W,Z,q){const{opaque:Y,transmissive:we,transparent:Pe}=R;A.setupLightsView(Z),ve===!0&&pe.setGlobalState(E.clippingPlanes,Z),q&&ce.viewport(O.copy(q)),Y.length>0&&en(Y,W,Z),we.length>0&&en(we,W,Z),Pe.length>0&&en(Pe,W,Z),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function mn(R,W,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){const Ge=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new zn(1,1,{generateMipmaps:!0,type:Ge?ti:dn,minFilter:Fi,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace})}const we=A.state.transmissionRenderTarget[q.id],Pe=q.viewport||O;we.setSize(Pe.z*E.transmissionResolutionScale,Pe.w*E.transmissionResolutionScale);const Te=E.getRenderTarget(),ze=E.getActiveCubeFace(),ke=E.getActiveMipmapLevel();E.setRenderTarget(we),E.getClearColor(X),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),j&&Ie.render(Z);const je=E.toneMapping;E.toneMapping=Nn;const et=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),ve===!0&&pe.setGlobalState(E.clippingPlanes,q),en(R,Z,q),G.updateMultisampleRenderTarget(we),G.updateRenderTargetMipmap(we),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ft=0,Tt=W.length;ft<Tt;ft++){const St=W[ft],{object:pt,geometry:Vt,material:Be,group:an}=St;if(Be.side===yt&&pt.layers.test(q.layers)){const rt=Be.side;Be.side=jt,Be.needsUpdate=!0,Mi(pt,Z,q,Vt,Be,an),Be.side=rt,Be.needsUpdate=!0,Ge=!0}}Ge===!0&&(G.updateMultisampleRenderTarget(we),G.updateRenderTargetMipmap(we))}E.setRenderTarget(Te,ze,ke),E.setClearColor(X,se),et!==void 0&&(q.viewport=et),E.toneMapping=je}function en(R,W,Z){const q=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,we=R.length;Y<we;Y++){const Pe=R[Y],{object:Te,geometry:ze,group:ke}=Pe;let je=Pe.material;je.allowOverride===!0&&q!==null&&(je=q),Te.layers.test(Z.layers)&&Mi(Te,W,Z,ze,je,ke)}}function Mi(R,W,Z,q,Y,we){R.onBeforeRender(E,W,Z,q,Y,we),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(E,W,Z,q,R,we),Y.transparent===!0&&Y.side===yt&&Y.forceSinglePass===!1?(Y.side=jt,Y.needsUpdate=!0,E.renderBufferDirect(Z,W,q,Y,R,we),Y.side=_i,Y.needsUpdate=!0,E.renderBufferDirect(Z,W,q,Y,R,we),Y.side=yt):E.renderBufferDirect(Z,W,q,Y,R,we),R.onAfterRender(E,W,Z,q,Y,we)}function ii(R,W,Z){W.isScene!==!0&&(W=le);const q=y.get(R),Y=A.state.lights,we=A.state.shadowsArray,Pe=Y.state.version,Te=fe.getParameters(R,Y.state,we,W,Z),ze=fe.getProgramCacheKey(Te);let ke=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,q.fog=W.fog;const je=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=K.get(R.envMap||q.environment,je),q.envMapRotation=q.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",at),ke=new Map,q.programs=ke);let et=ke.get(ze);if(et!==void 0){if(q.currentProgram===et&&q.lightsStateVersion===Pe)return Si(R,Te),et}else Te.uniforms=fe.getUniforms(R),R.onBeforeCompile(Te,E),et=fe.acquireProgram(Te,ze),ke.set(ze,et),q.uniforms=Te.uniforms;const Ge=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=pe.uniform),Si(R,Te),q.needsLights=Iu(R),q.lightsStateVersion=Pe,q.needsLights&&(Ge.ambientLightColor.value=Y.state.ambient,Ge.lightProbe.value=Y.state.probe,Ge.directionalLights.value=Y.state.directional,Ge.directionalLightShadows.value=Y.state.directionalShadow,Ge.spotLights.value=Y.state.spot,Ge.spotLightShadows.value=Y.state.spotShadow,Ge.rectAreaLights.value=Y.state.rectArea,Ge.ltc_1.value=Y.state.rectAreaLTC1,Ge.ltc_2.value=Y.state.rectAreaLTC2,Ge.pointLights.value=Y.state.point,Ge.pointLightShadows.value=Y.state.pointShadow,Ge.hemisphereLights.value=Y.state.hemi,Ge.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Y.state.spotLightMatrix,Ge.spotLightMap.value=Y.state.spotLightMap,Ge.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.currentProgram=et,q.uniformsList=null,et}function Us(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=na.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Si(R,W){const Z=y.get(R);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function Lu(R,W,Z,q,Y){W.isScene!==!0&&(W=le),G.resetTextureUnits();const we=W.fog,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?W.environment:null,Te=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ws,ze=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,ke=K.get(q.envMap||Pe,ze),je=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,et=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ge=!!Z.morphAttributes.position,ft=!!Z.morphAttributes.normal,Tt=!!Z.morphAttributes.color;let St=Nn;q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(St=E.toneMapping);const pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Vt=pt!==void 0?pt.length:0,Be=y.get(q),an=A.state.lights;if(ve===!0&&(Re===!0||R!==N)){const Ft=R===N&&q.id===V;pe.setState(q,R,Ft)}let rt=!1;q.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==an.state.version||Be.outputColorSpace!==Te||Y.isBatchedMesh&&Be.batching===!1||!Y.isBatchedMesh&&Be.batching===!0||Y.isBatchedMesh&&Be.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Be.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Be.instancing===!1||!Y.isInstancedMesh&&Be.instancing===!0||Y.isSkinnedMesh&&Be.skinning===!1||!Y.isSkinnedMesh&&Be.skinning===!0||Y.isInstancedMesh&&Be.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Be.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Be.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Be.instancingMorph===!1&&Y.morphTexture!==null||Be.envMap!==ke||q.fog===!0&&Be.fog!==we||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==pe.numPlanes||Be.numIntersection!==pe.numIntersection)||Be.vertexAlphas!==je||Be.vertexTangents!==et||Be.morphTargets!==Ge||Be.morphNormals!==ft||Be.morphColors!==Tt||Be.toneMapping!==St||Be.morphTargetsCount!==Vt)&&(rt=!0):(rt=!0,Be.__version=q.version);let xn=Be.currentProgram;rt===!0&&(xn=ii(q,W,Y));let Ln=!1,yi=!1,qi=!1;const bt=xn.getUniforms(),Bt=Be.uniforms;if(ce.useProgram(xn.program)&&(Ln=!0,yi=!0,qi=!0),q.id!==V&&(V=q.id,yi=!0),Ln||N!==R){ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),bt.setValue(U,"projectionMatrix",R.projectionMatrix),bt.setValue(U,"viewMatrix",R.matrixWorldInverse);const ri=bt.map.cameraPosition;ri!==void 0&&ri.setValue(U,Oe.setFromMatrixPosition(R.matrixWorld)),Ue.logarithmicDepthBuffer&&bt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&bt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),N!==R&&(N=R,yi=!0,qi=!0)}if(Be.needsLights&&(an.state.directionalShadowMap.length>0&&bt.setValue(U,"directionalShadowMap",an.state.directionalShadowMap,G),an.state.spotShadowMap.length>0&&bt.setValue(U,"spotShadowMap",an.state.spotShadowMap,G),an.state.pointShadowMap.length>0&&bt.setValue(U,"pointShadowMap",an.state.pointShadowMap,G)),Y.isSkinnedMesh){bt.setOptional(U,Y,"bindMatrix"),bt.setOptional(U,Y,"bindMatrixInverse");const Ft=Y.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),bt.setValue(U,"boneTexture",Ft.boneTexture,G))}Y.isBatchedMesh&&(bt.setOptional(U,Y,"batchingTexture"),bt.setValue(U,"batchingTexture",Y._matricesTexture,G),bt.setOptional(U,Y,"batchingIdTexture"),bt.setValue(U,"batchingIdTexture",Y._indirectTexture,G),bt.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&bt.setValue(U,"batchingColorTexture",Y._colorsTexture,G));const si=Z.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&Ee.update(Y,Z,xn),(yi||Be.receiveShadow!==Y.receiveShadow)&&(Be.receiveShadow=Y.receiveShadow,bt.setValue(U,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&W.environment!==null&&(Bt.envMapIntensity.value=W.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Jp()),yi&&(bt.setValue(U,"toneMappingExposure",E.toneMappingExposure),Be.needsLights&&Du(Bt,qi),we&&q.fog===!0&&Ne.refreshFogUniforms(Bt,we),Ne.refreshMaterialUniforms(Bt,q,xe,ae,A.state.transmissionRenderTarget[R.id]),na.upload(U,Us(Be),Bt,G)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(na.upload(U,Us(Be),Bt,G),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&bt.setValue(U,"center",Y.center),bt.setValue(U,"modelViewMatrix",Y.modelViewMatrix),bt.setValue(U,"normalMatrix",Y.normalMatrix),bt.setValue(U,"modelMatrix",Y.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ft=q.uniformsGroups;for(let ri=0,$i=Ft.length;ri<$i;ri++){const Kl=Ft[ri];Ae.update(Kl,xn),Ae.bind(Kl,xn)}}return xn}function Du(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Iu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,W,Z){const q=y.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),y.get(R.texture).__webglTexture=W,y.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){const Z=y.get(R);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};const Fu=U.createFramebuffer();this.setRenderTarget=function(R,W=0,Z=0){z=R,T=W,F=Z;let q=null,Y=!1,we=!1;if(R){const Te=y.get(R);if(Te.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(U.FRAMEBUFFER,Te.__webglFramebuffer),O.copy(R.viewport),B.copy(R.scissor),J=R.scissorTest,ce.viewport(O),ce.scissor(B),ce.setScissorTest(J),V=-1;return}else if(Te.__webglFramebuffer===void 0)G.setupRenderTarget(R);else if(Te.__hasExternalTextures)G.rebindTextures(R,y.get(R.texture).__webglTexture,y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const je=R.depthTexture;if(Te.__boundDepthTexture!==je){if(je!==null&&y.has(je)&&(R.width!==je.image.width||R.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(R)}}const ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(we=!0);const ke=y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ke[W])?q=ke[W][Z]:q=ke[W],Y=!0):R.samples>0&&G.useMultisampledRTT(R)===!1?q=y.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?q=ke[Z]:q=ke,O.copy(R.viewport),B.copy(R.scissor),J=R.scissorTest}else O.copy($).multiplyScalar(xe).floor(),B.copy(ne).multiplyScalar(xe).floor(),J=oe;if(Z!==0&&(q=Fu),ce.bindFramebuffer(U.FRAMEBUFFER,q)&&ce.drawBuffers(R,q),ce.viewport(O),ce.scissor(B),ce.setScissorTest(J),Y){const Te=y.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,Z)}else if(we){const Te=W;for(let ze=0;ze<R.textures.length;ze++){const ke=y.get(R.textures[ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ze,ke.__webglTexture,Z,Te)}}else if(R!==null&&Z!==0){const Te=y.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Te.__webglTexture,Z)}V=-1},this.readRenderTargetPixels=function(R,W,Z,q,Y,we,Pe,Te=0){if(!(R&&R.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze){ce.bindFramebuffer(U.FRAMEBUFFER,ze);try{const ke=R.textures[Te],je=ke.format,et=ke.type;if(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Te),!Ue.textureFormatReadable(je)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(et)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-q&&Z>=0&&Z<=R.height-Y&&U.readPixels(W,Z,q,Y,_e.convert(je),_e.convert(et),we)}finally{const ke=z!==null?y.get(z).__webglFramebuffer:null;ce.bindFramebuffer(U.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(R,W,Z,q,Y,we,Pe,Te=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze)if(W>=0&&W<=R.width-q&&Z>=0&&Z<=R.height-Y){ce.bindFramebuffer(U.FRAMEBUFFER,ze);const ke=R.textures[Te],je=ke.format,et=ke.type;if(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Te),!Ue.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.bufferData(U.PIXEL_PACK_BUFFER,we.byteLength,U.STREAM_READ),U.readPixels(W,Z,q,Y,_e.convert(je),_e.convert(et),0);const ft=z!==null?y.get(z).__webglFramebuffer:null;ce.bindFramebuffer(U.FRAMEBUFFER,ft);const Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await gd(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,we),U.deleteBuffer(Ge),U.deleteSync(Tt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,Z=0){const q=Math.pow(2,-Z),Y=Math.floor(R.image.width*q),we=Math.floor(R.image.height*q),Pe=W!==null?W.x:0,Te=W!==null?W.y:0;G.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Pe,Te,Y,we),ce.unbindTexture()};const Uu=U.createFramebuffer(),Nu=U.createFramebuffer();this.copyTextureToTexture=function(R,W,Z=null,q=null,Y=0,we=0){let Pe,Te,ze,ke,je,et,Ge,ft,Tt;const St=R.isCompressedTexture?R.mipmaps[we]:R.image;if(Z!==null)Pe=Z.max.x-Z.min.x,Te=Z.max.y-Z.min.y,ze=Z.isBox3?Z.max.z-Z.min.z:1,ke=Z.min.x,je=Z.min.y,et=Z.isBox3?Z.min.z:0;else{const Bt=Math.pow(2,-Y);Pe=Math.floor(St.width*Bt),Te=Math.floor(St.height*Bt),R.isDataArrayTexture?ze=St.depth:R.isData3DTexture?ze=Math.floor(St.depth*Bt):ze=1,ke=0,je=0,et=0}q!==null?(Ge=q.x,ft=q.y,Tt=q.z):(Ge=0,ft=0,Tt=0);const pt=_e.convert(W.format),Vt=_e.convert(W.type);let Be;W.isData3DTexture?(G.setTexture3D(W,0),Be=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(G.setTexture2DArray(W,0),Be=U.TEXTURE_2D_ARRAY):(G.setTexture2D(W,0),Be=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);const an=U.getParameter(U.UNPACK_ROW_LENGTH),rt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),xn=U.getParameter(U.UNPACK_SKIP_PIXELS),Ln=U.getParameter(U.UNPACK_SKIP_ROWS),yi=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,St.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,et);const qi=R.isDataArrayTexture||R.isData3DTexture,bt=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){const Bt=y.get(R),si=y.get(W),Ft=y.get(Bt.__renderTarget),ri=y.get(si.__renderTarget);ce.bindFramebuffer(U.READ_FRAMEBUFFER,Ft.__webglFramebuffer),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let $i=0;$i<ze;$i++)qi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,y.get(R).__webglTexture,Y,et+$i),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,y.get(W).__webglTexture,we,Tt+$i)),U.blitFramebuffer(ke,je,Pe,Te,Ge,ft,Pe,Te,U.DEPTH_BUFFER_BIT,U.NEAREST);ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||y.has(R)){const Bt=y.get(R),si=y.get(W);ce.bindFramebuffer(U.READ_FRAMEBUFFER,Uu),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,Nu);for(let Ft=0;Ft<ze;Ft++)qi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,Y,et+Ft):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bt.__webglTexture,Y),bt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,si.__webglTexture,we,Tt+Ft):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,si.__webglTexture,we),Y!==0?U.blitFramebuffer(ke,je,Pe,Te,Ge,ft,Pe,Te,U.COLOR_BUFFER_BIT,U.NEAREST):bt?U.copyTexSubImage3D(Be,we,Ge,ft,Tt+Ft,ke,je,Pe,Te):U.copyTexSubImage2D(Be,we,Ge,ft,ke,je,Pe,Te);ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else bt?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Be,we,Ge,ft,Tt,Pe,Te,ze,pt,Vt,St.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(Be,we,Ge,ft,Tt,Pe,Te,ze,pt,St.data):U.texSubImage3D(Be,we,Ge,ft,Tt,Pe,Te,ze,pt,Vt,St):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,we,Ge,ft,Pe,Te,pt,Vt,St.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,we,Ge,ft,St.width,St.height,pt,St.data):U.texSubImage2D(U.TEXTURE_2D,we,Ge,ft,Pe,Te,pt,Vt,St);U.pixelStorei(U.UNPACK_ROW_LENGTH,an),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,xn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ln),U.pixelStorei(U.UNPACK_SKIP_IMAGES,yi),we===0&&W.generateMipmaps&&U.generateMipmap(Be),ce.unbindTexture()},this.initRenderTarget=function(R){y.get(R).__webglFramebuffer===void 0&&G.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?G.setTextureCube(R,0):R.isData3DTexture?G.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?G.setTexture2DArray(R,0):G.setTexture2D(R,0),ce.unbindTexture()},this.resetState=function(){T=0,F=0,z=null,ce.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const uh={type:"change"},Ol={type:"start"},gu={type:"end"},Yr=new ga,dh=new Zn,em=Math.cos(70*Bi.DEG2RAD),Rt=new L,tn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lo=1e-6;class tm extends rf{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xs.ROTATE,MIDDLE:xs.DOLLY,RIGHT:xs.PAN},this.touches={ONE:bi.ROTATE,TWO:bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new kn,this._lastTargetPosition=new L,this._quat=new kn().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vc,this._sphericalDelta=new Vc,this._scale=1,this._panOffset=new L,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new L,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=im.bind(this),this._onPointerDown=nm.bind(this),this._onPointerUp=sm.bind(this),this._onContextMenu=um.bind(this),this._onMouseWheel=om.bind(this),this._onKeyDown=lm.bind(this),this._onTouchStart=cm.bind(this),this._onTouchMove=hm.bind(this),this._onMouseDown=rm.bind(this),this._onMouseMove=am.bind(this),this._interceptControlDown=dm.bind(this),this._interceptControlUp=fm.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(uh),this.update(),this.state=mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=tn:n>Math.PI&&(n-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Rt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const h=new L(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Yr.origin.copy(this.object.position),Yr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yr.direction))<em?this.object.lookAt(this.target):(dh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yr.intersectPlane(dh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>lo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lo||this._lastTargetPosition.distanceToSquared(this.target)>lo?(this.dispatchEvent(uh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?tn/60*this.autoRotateSpeed*e:tn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Rt.copy(s).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function nm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function im(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(gu),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function rm(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case xs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case xs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Ol)}function am(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function om(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(Ol),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(gu))}function lm(i){this.enabled!==!1&&this._handleKeyDown(i)}function cm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Ol)}function hm(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function um(i){this.enabled!==!1&&i.preventDefault()}function dm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fm(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class pm extends Xh{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Rs;e.deleteAttribute("uv");const t=new zi({side:jt}),n=new zi,s=new Q1(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ut(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new e1(e,n,6),o=new zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new ut(e,hs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const h=new ut(e,hs(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const l=new ut(e,hs(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const u=new ut(e,hs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const d=new ut(e,hs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const f=new ut(e,hs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function hs(i){return new X1({color:0,emissive:16777215,emissiveIntensity:i})}function Bl(i){return 11.63+.8128*i}function br(i){return(i-11.63)/.8128}function mm(i){return Math.PI*i}const fh=["A","A½","B","B½","C","C½","D","D½","E","E½","F","F½","G","G½","H","H½","I","I½","J","J½","K","K½","L","L½","M","M½","N","N½","O","O½","P","P½","Q","Q½","R","R½","S","S½","T","T½","U","U½","V","V½","W","W½","X","X½","Y","Y½","Z","Z½","Z+1","Z+1½","Z+2","Z+2½","Z+3","Z+3½","Z+4","Z+4½","Z+5","Z+5½","Z+6"];function bm(i){const e=Math.PI*i,t=Math.round((e-37.5)/.625);return t<0?"< A":t>=fh.length?"> Z+6":fh[t]}function ca(i){const e=Math.round(i*4)/4,t=Math.floor(e),n=e-t;return n===0?`${t}`:n===.25?`${t}¼`:n===.5?`${t}½`:n===.75?`${t}¾`:e.toFixed(2)}const Js=[{id:"none",name:"No Compensation (Exact)",shortName:"Exact",shrinkagePct:0,densityGcm3:10.36,color:14212320,metalness:.9,roughness:.2,notes:"Exports exact target diameter (use if testing fit or compensating in slicer)."},{id:"silver925",name:"Sterling Silver (925)",shortName:"Silver 925",shrinkagePct:1.8,densityGcm3:10.36,color:15132908,metalness:.95,roughness:.16,notes:"Classic jewelry sand-casting alloy. ~1.5–2.0% solidification shrinkage."},{id:"gold14k",name:"14k Yellow Gold",shortName:"14k Gold",shrinkagePct:1.6,densityGcm3:13.07,color:15057260,metalness:.95,roughness:.17,notes:"Flows cleanly in Delft clay. ~1.5–1.8% shrinkage."},{id:"gold18k",name:"18k Yellow Gold",shortName:"18k Gold",shrinkagePct:1.5,densityGcm3:15.58,color:15778896,metalness:.96,roughness:.15,notes:"High density helps fill fine details cleanly."},{id:"bronze",name:"Silicon / Jewelers Bronze",shortName:"Bronze",shrinkagePct:2,densityGcm3:8.8,color:13208146,metalness:.92,roughness:.22,notes:"Great affordable practice alloy with crisp detail in Delft clay."},{id:"brass",name:"Yellow Brass",shortName:"Brass",shrinkagePct:2,densityGcm3:8.5,color:14268508,metalness:.92,roughness:.22,notes:"Affordable warm-gold look; use good ventilation when melting zinc alloys."},{id:"pewter",name:"Pewter (Lead-Free)",shortName:"Pewter",shrinkagePct:.5,densityGcm3:7.28,color:11383996,metalness:.85,roughness:.28,notes:"Low melting point (~230°C) — ideal for first test pours in a new kit."},{id:"aluminum",name:"Aluminum",shortName:"Aluminum",shrinkagePct:1.5,densityGcm3:2.7,color:13686492,metalness:.88,roughness:.24,notes:"Lightweight practice metal; low hydrostatic pressure needs generous sprues."}],gm=Js.filter(i=>i.id!=="none"),ph=[{id:"comfort",name:"Comfort Fit (Court)",description:"Rounded inside & outside — releases effortlessly from casting sand."},{id:"halfround",name:"Half-Round (D-Shape)",description:"Domed outer band with adjustable inner Comfort Fit — classic wedding band."},{id:"flat",name:"Flat / Pipe Cut",description:"Clean architectural flat band with edge bevels & sand draft."},{id:"beveled",name:"Beveled Edge",description:"Flat center ridge with crisp 45° chamfered shoulders."},{id:"knife",name:"Knife Edge",description:"Peaked central ridge — natural draft angle for sand release."},{id:"tapered",name:"Tapered Band",description:"Refined band wider on top that tapers gracefully down to the palm shank."},{id:"cathedral",name:"Cathedral",description:"Graceful rising arch shoulders sweeping up to an elevated top crown."},{id:"signet",name:"Signet Ring",description:"Tapered shank flaring to a flat bezel face — 7 classic & geometric shapes."}],mh=[{id:"oval",name:"Oval",description:"Classic elliptical signet table."},{id:"cushion",name:"Cushion",description:"Softly rounded pillow-square face."},{id:"octagon",name:"Octagon",description:"Crisp 8-sided chamfered geometric table."},{id:"square",name:"Square",description:"Architectural square bezel with eased corners."},{id:"rectangle",name:"Rectangle",description:"Sleek elongated rectangular signet face."},{id:"flattop",name:"Flat Top Plane",description:"Clean edge-to-edge flat plane cut across the top."},{id:"round",name:"Round",description:"Classic circular bezel table."}];class xm extends va{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new au(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){const c=r.parse(JSON.parse(o));t&&t(c)},n,s)}parse(e){return new _m(e)}}class _m{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,n="ltr"){const s=[],r=vm(e,t,this.data,n);for(let a=0,o=r.length;a<o;a++)s.push(...r[a].toShapes());return s}}function vm(i,e,t,n){const s=Array.from(i),r=e/t.resolution,a=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,o=[];let c=0,h=0;(n=="rtl"||n=="tb")&&s.reverse();for(let l=0;l<s.length;l++){const u=s[l];if(u===`
`)c=0,h-=a;else{const d=Mm(u,r,c,h,t);n=="tb"?(c=0,h+=t.ascender*r):c+=d.offsetX,o.push(d.path)}}return o}function Mm(i,e,t,n,s){const r=s.glyphs[i]||s.glyphs["?"];if(!r){console.error('THREE.Font: character "'+i+'" does not exists in font family '+s.familyName+".");return}const a=new sf;let o,c,h,l,u,d,f,m;if(r.o){const g=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let b=0,p=g.length;b<p;)switch(g[b++]){case"m":o=g[b++]*e+t,c=g[b++]*e+n,a.moveTo(o,c);break;case"l":o=g[b++]*e+t,c=g[b++]*e+n,a.lineTo(o,c);break;case"q":h=g[b++]*e+t,l=g[b++]*e+n,u=g[b++]*e+t,d=g[b++]*e+n,a.quadraticCurveTo(u,d,h,l);break;case"b":h=g[b++]*e+t,l=g[b++]*e+n,u=g[b++]*e+t,d=g[b++]*e+n,f=g[b++]*e+t,m=g[b++]*e+n,a.bezierCurveTo(u,d,f,m,h,l);break}}return{offsetX:r.ha*e,path:a}}class Sm extends _a{constructor(e,t={}){const n=t.font;if(n===void 0)super();else{const s=n.generateShapes(e,t.size,t.direction);t.depth===void 0&&(t.depth=50),t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(s,t)}this.type="TextGeometry"}}const ym=JSON.parse(`{"0":{"ha":500,"x_min":33,"x_max":468,"o":"m 266 660 b 427 574 340 660 395 630 b 468 348 456 522 468 455 b 242 -17 468 96 398 -17 b 33 302 96 -17 33 79 b 81 561 33 424 47 503 b 266 660 119 628 178 660 z m 245 610 b 180 570 216 610 195 597 b 153 371 160 533 153 483 b 185 85 153 237 165 128 b 255 33 201 51 225 33 b 348 251 315 33 348 110 b 314 558 348 386 334 515 b 245 610 298 592 274 610 z"},"1":{"ha":500,"x_min":35,"x_max":455,"o":"m 75 34 l 147 37 b 204 84 186 40 204 54 l 204 527 b 194 565 204 557 202 564 b 189 564 193 565 191 565 l 49 499 b 35 569 39 525 35 544 b 334 670 97 583 212 622 l 346 660 b 336 406 339 558 336 485 l 336 84 b 393 37 336 54 354 40 l 455 34 l 455 -3 b 347 -1 406 -2 362 -1 b 278 0 314 0 291 0 b 215 -1 266 0 244 0 b 75 -3 185 -1 133 -2 l 75 34 z"},"2":{"ha":500,"x_min":25,"x_max":472,"o":"m 25 -3 l 25 48 l 192 214 b 309 443 270 292 309 368 b 201 555 309 511 267 555 b 104 500 156 555 112 530 l 86 432 l 49 435 l 67 600 b 228 660 124 643 169 660 b 441 488 352 660 441 588 b 338 285 441 423 404 350 l 164 114 l 166 106 l 468 117 l 472 112 b 469 50 470 85 469 72 b 471 -3 469 31 469 21 b 241 0 348 -1 269 0 l 197 0 l 25 -3 z"},"3":{"ha":500,"x_min":22,"x_max":458,"o":"m 22 156 l 56 165 b 115 74 78 116 91 95 b 210 39 141 52 175 39 b 334 172 283 39 334 94 b 208 296 334 247 285 296 b 147 288 185 296 168 294 l 140 293 l 159 367 l 194 367 b 307 472 262 367 307 408 b 206 562 307 528 268 562 b 88 461 144 562 107 530 l 53 461 l 84 615 b 237 660 142 648 182 660 b 418 519 342 660 418 601 b 306 373 418 458 384 413 b 397 346 351 368 372 362 b 458 225 437 319 458 278 b 172 -17 458 91 330 -17 b 47 7 122 -17 88 -10 b 22 156 34 87 31 111 z"},"4":{"ha":500,"x_min":12,"x_max":473,"o":"m 19 165 l 12 204 b 257 645 69 346 141 475 l 379 672 l 386 660 b 380 372 381 518 380 453 l 380 247 l 468 247 l 469 244 l 469 165 l 380 165 l 380 111 b 437 37 381 64 399 40 l 473 34 l 473 -3 b 319 0 388 -1 341 0 b 254 -1 306 0 285 0 b 142 -3 231 -2 189 -2 l 142 34 l 206 37 b 263 111 243 39 262 64 l 263 165 l 19 165 z m 82 247 l 263 247 l 263 579 b 188 456 226 519 201 478 l 126 340 b 99 283 121 331 110 309 b 82 247 90 263 88 259 z"},"5":{"ha":500,"x_min":42,"x_max":472,"o":"m 149 539 l 145 384 b 275 418 202 410 231 418 b 472 237 396 418 472 348 b 186 -17 472 95 346 -17 b 73 5 141 -17 109 -11 b 42 139 67 37 61 62 l 72 157 b 227 41 106 80 158 41 b 354 177 304 41 354 94 b 221 315 354 261 302 315 b 109 275 176 315 143 303 l 90 286 b 96 410 95 367 96 387 l 96 512 b 90 648 96 547 94 580 l 97 656 b 267 650 155 653 176 652 l 444 656 l 448 648 b 441 592 443 626 441 614 b 442 550 441 581 441 566 l 436 539 b 293 542 351 541 303 542 l 149 539 z"},"6":{"ha":500,"x_min":37,"x_max":469,"o":"m 396 660 l 435 633 l 420 617 b 400 618 411 618 403 618 b 221 524 326 618 262 584 b 168 326 190 479 176 426 b 314 409 216 387 255 409 b 469 221 409 409 469 336 b 252 -17 469 79 382 -17 b 89 60 181 -17 126 9 b 37 264 56 105 37 181 b 186 590 37 405 86 512 b 396 660 251 640 303 658 z m 254 323 b 165 198 194 323 165 282 b 263 33 165 97 203 33 b 351 171 319 33 351 84 b 254 323 351 262 312 323 z"},"7":{"ha":500,"x_min":46,"x_max":493,"o":"m 493 653 l 493 608 b 400 436 459 553 440 519 l 290 212 b 204 -3 264 157 219 46 b 185 -2 195 -2 189 -2 b 149 0 168 -1 155 0 b 94 -3 139 0 129 -1 l 88 8 l 388 526 l 384 532 l 159 532 b 96 480 110 531 102 524 l 88 416 l 49 416 b 50 499 50 456 50 479 b 46 648 50 559 49 588 l 56 656 b 155 654 99 655 145 654 b 323 650 242 651 299 650 l 352 650 l 493 653 z"},"8":{"ha":500,"x_min":34,"x_max":467,"o":"m 151 320 b 51 476 79 362 51 405 b 260 660 51 588 133 660 b 437 517 368 660 437 604 b 343 376 437 461 412 423 b 424 322 384 359 402 347 b 467 203 453 289 467 250 b 234 -17 467 77 368 -17 b 34 155 116 -17 34 54 b 151 320 34 227 72 280 z m 253 275 l 192 302 b 123 171 140 256 123 224 b 248 35 123 93 176 35 b 357 150 311 35 357 84 b 253 275 357 207 327 242 z m 250 412 l 294 393 b 353 502 337 430 353 459 b 249 608 353 565 311 608 b 154 519 192 608 154 573 b 250 412 154 471 180 442 z"},"9":{"ha":500,"x_min":31,"x_max":463,"o":"m 105 -17 l 67 12 l 76 30 b 107 27 90 28 101 27 b 209 55 135 27 180 39 b 310 193 255 80 291 129 b 331 315 321 228 325 255 l 268 260 b 195 236 248 243 228 236 b 31 426 90 236 31 304 b 248 660 31 571 114 660 b 463 390 388 660 463 566 b 243 11 463 214 381 71 b 105 -17 199 -9 171 -14 z m 241 608 b 149 476 183 608 149 559 b 250 323 149 380 187 323 b 336 444 309 323 336 361 b 241 608 336 549 302 608 z"},"A":{"ha":778,"x_min":24,"x_max":757,"o":"m 469 206 l 218 206 l 176 94 b 171 69 173 85 171 76 b 200 37 171 52 183 38 l 250 34 l 250 -3 b 193 -1 220 -2 201 -2 b 137 0 166 0 147 0 b 24 -3 135 0 98 -1 l 24 34 l 54 37 b 110 97 76 39 93 58 l 291 535 b 320 611 296 546 306 572 b 348 686 324 622 334 649 l 419 686 l 678 81 b 733 37 691 52 705 41 l 757 34 l 757 -3 b 599 0 667 -1 618 0 b 447 -3 579 0 533 -1 l 447 34 l 500 37 b 520 64 511 38 520 49 b 514 92 520 72 518 82 l 469 206 z m 342 516 l 242 262 l 446 262 l 342 516 z"},"B":{"ha":667,"x_min":39,"x_max":611,"o":"m 39 644 l 39 681 l 118 679 l 206 678 b 316 680 222 678 291 679 l 399 681 b 588 546 527 681 588 637 b 551 450 588 508 574 472 b 406 377 519 421 491 407 b 556 338 486 372 519 363 b 611 216 591 313 611 269 b 340 -3 611 87 500 -3 b 301 -2 331 -3 331 -3 b 198 0 253 -1 223 0 b 72 -3 167 0 139 -1 l 72 20 l 104 38 b 124 95 119 47 124 61 l 124 543 b 76 641 123 633 122 637 l 39 644 z m 265 348 l 265 56 b 308 52 282 53 291 52 b 461 202 414 52 461 98 b 295 348 461 304 411 348 l 265 348 z m 265 627 l 265 400 l 295 400 b 440 524 396 400 440 437 b 322 631 440 598 404 631 b 265 627 302 631 288 630 z"},"C":{"ha":722,"x_min":44,"x_max":695,"o":"m 692 87 l 670 38 b 445 -17 596 -3 537 -17 b 44 347 198 -17 44 123 b 455 695 44 561 202 695 b 689 648 542 695 598 684 l 695 637 b 672 484 686 599 683 584 l 633 484 l 628 570 b 450 639 574 620 526 639 b 194 361 291 639 194 533 b 485 48 194 172 309 48 b 680 99 551 48 615 65 l 692 87 z"},"D":{"ha":833,"x_min":35,"x_max":786,"o":"m 68 20 l 100 38 b 120 95 115 47 119 59 l 120 543 b 72 641 119 633 118 637 l 35 644 l 35 681 b 196 678 183 678 183 678 b 301 679 203 678 203 678 l 437 681 b 709 598 567 681 651 655 b 786 376 759 549 786 471 b 683 113 786 268 751 180 b 379 -3 608 39 498 -3 b 320 -2 366 -3 343 -3 b 224 0 287 -1 251 0 b 68 -3 195 0 155 -1 l 68 20 z m 261 627 l 261 57 b 329 52 286 53 302 52 b 563 123 442 52 513 74 b 636 348 612 171 636 246 b 570 559 636 447 615 515 b 514 599 553 576 534 589 b 323 631 472 618 393 631 b 261 627 299 631 284 630 z"},"E":{"ha":611,"x_min":39,"x_max":577,"o":"m 265 620 l 265 380 b 332 378 284 378 295 378 l 398 378 b 455 399 441 378 452 382 l 461 456 l 501 456 b 498 349 499 392 498 357 l 501 241 l 461 241 l 455 291 b 398 328 451 318 437 327 l 332 328 b 265 325 309 328 290 327 l 265 58 b 396 55 316 56 355 55 b 512 69 453 55 479 58 b 515 72 514 70 515 71 l 538 166 l 577 166 l 566 8 l 561 0 b 420 -4 504 -3 475 -4 b 259 -1 374 -4 322 -3 b 195 0 224 0 213 0 b 72 -3 169 0 141 -1 l 72 20 l 104 38 b 124 95 119 47 124 61 l 124 543 b 76 641 123 633 122 637 l 39 644 l 39 681 b 227 678 139 679 185 678 b 357 680 261 678 291 678 b 465 682 409 682 437 682 b 560 678 506 682 524 681 l 566 671 l 552 529 l 516 529 l 508 604 b 411 624 507 615 465 624 b 265 620 350 624 319 623 z"},"F":{"ha":556,"x_min":28,"x_max":539,"o":"m 254 620 l 254 377 b 321 375 273 375 284 375 l 372 375 b 429 396 416 375 426 379 l 435 449 l 475 449 b 472 346 472 372 472 357 l 475 238 l 435 238 l 429 288 b 372 325 425 315 411 324 l 321 325 b 254 322 298 325 279 324 l 254 135 b 261 53 255 79 256 62 b 302 40 264 46 278 42 l 349 37 l 349 -3 b 183 0 256 -1 217 0 b 28 -3 148 0 112 -1 l 28 37 l 65 40 b 104 51 89 42 98 45 b 113 135 111 58 112 74 l 113 543 b 65 641 112 633 111 637 l 28 644 l 28 681 b 202 678 176 678 176 678 b 297 680 226 678 245 678 b 438 682 374 681 410 682 b 533 678 478 682 497 681 l 539 671 l 525 529 l 489 529 l 481 604 b 367 623 480 616 438 623 b 254 620 333 623 320 623 z"},"G":{"ha":833,"x_min":47,"x_max":776,"o":"m 776 276 l 776 242 b 735 206 740 234 736 231 l 735 43 b 438 -17 615 -2 539 -17 b 47 346 201 -17 47 126 b 461 695 47 562 205 695 b 722 648 559 695 631 682 l 728 637 b 705 484 719 599 716 580 l 666 484 l 661 570 b 603 610 637 593 628 600 b 456 639 560 629 507 639 b 197 358 293 639 197 535 b 466 39 197 167 305 39 b 593 64 509 39 542 45 l 593 196 b 536 233 592 222 578 232 l 483 235 l 483 276 b 626 273 568 274 598 273 b 776 276 655 273 689 274 z"},"H":{"ha":833,"x_min":36,"x_max":796,"o":"m 347 641 l 310 638 b 271 627 286 636 277 633 b 262 543 264 619 263 603 l 262 385 b 343 383 284 384 301 383 l 489 383 b 570 385 531 383 548 384 l 570 543 b 522 638 569 633 569 634 l 485 641 l 485 681 b 640 678 604 678 605 678 b 796 681 676 678 676 678 l 796 641 l 759 638 b 720 627 735 636 726 633 b 711 543 713 619 712 604 l 711 135 b 721 50 712 72 713 57 b 759 40 727 44 736 42 l 796 37 l 796 -3 b 640 0 711 -1 675 0 b 485 -3 605 0 569 -1 l 485 37 l 522 40 b 561 51 546 42 555 45 b 570 135 568 58 569 74 l 570 325 b 489 327 546 326 525 327 l 343 327 b 262 325 306 327 286 326 l 262 135 b 272 50 263 72 264 58 b 310 40 278 44 287 42 l 347 37 l 347 -3 b 191 0 262 -1 227 0 b 36 -3 156 0 120 -1 l 36 37 l 73 40 b 112 51 97 42 106 45 b 121 135 119 58 120 74 l 121 543 b 73 638 120 634 120 634 l 36 641 l 36 681 b 191 678 155 678 156 678 b 347 681 227 678 227 678 l 347 641 z"},"I":{"ha":389,"x_min":39,"x_max":350,"o":"m 350 641 l 313 638 b 274 627 289 636 280 633 b 265 543 267 619 266 603 l 265 135 b 275 50 266 72 267 58 b 313 40 281 44 290 42 l 350 37 l 350 -3 b 194 0 265 -1 230 0 b 39 -3 159 0 123 -1 l 39 37 l 76 40 b 115 51 100 42 109 45 b 124 135 122 58 123 74 l 124 543 b 76 638 123 634 123 634 l 39 641 l 39 681 b 194 678 158 678 159 678 b 350 681 230 678 230 678 l 350 641 z"},"J":{"ha":389,"x_min":-11,"x_max":350,"o":"m 350 641 l 313 638 b 274 627 289 636 280 633 b 265 543 267 619 266 603 l 265 137 b 237 -55 265 32 259 -7 b 19 -213 195 -145 100 -213 b -11 -208 10 -213 2 -212 l -11 -119 l 0 -113 b 11 -121 4 -116 5 -117 b 69 -148 37 -142 51 -148 b 124 -18 110 -148 124 -114 l 124 543 b 76 638 123 634 123 634 l 39 641 l 39 681 b 194 678 158 678 159 678 b 350 681 230 678 230 678 l 350 641 z"},"K":{"ha":778,"x_min":39,"x_max":763,"o":"m 39 37 l 76 40 b 115 51 100 42 109 45 b 124 135 122 58 123 75 l 124 543 b 76 638 123 634 123 634 l 39 641 l 39 681 b 194 678 158 678 159 678 b 350 681 230 678 230 678 l 350 641 l 313 638 b 274 627 289 636 280 633 b 265 543 267 619 266 604 l 265 343 l 462 536 b 520 598 473 546 495 570 b 530 610 525 603 529 608 b 556 656 551 631 555 639 l 556 681 b 647 678 607 679 628 678 b 738 681 665 678 687 679 l 738 642 b 628 608 675 637 652 630 l 406 401 l 672 88 b 763 38 704 52 726 39 l 763 -3 b 662 0 674 0 673 0 l 560 -3 l 352 246 b 265 332 295 313 291 317 l 265 135 b 275 50 266 72 267 58 b 313 40 281 44 290 42 l 350 37 l 350 -3 b 194 0 265 -1 230 0 b 39 -3 159 0 123 -1 l 39 37 z"},"L":{"ha":611,"x_min":39,"x_max":577,"o":"m 350 641 l 313 638 b 274 627 289 636 280 633 b 265 543 267 619 266 603 l 265 58 b 396 55 316 56 355 55 b 512 69 453 55 480 58 b 515 72 514 70 515 71 l 538 174 l 577 174 l 566 8 l 561 0 b 420 -4 504 -3 475 -4 b 259 -1 374 -4 322 -3 b 195 0 224 0 213 0 b 72 -3 169 0 141 -1 l 72 20 l 104 38 b 124 95 119 47 124 61 l 124 543 b 76 638 123 634 123 634 l 39 641 l 39 681 b 194 678 158 678 159 678 b 350 681 230 678 230 678 l 350 641 z"},"M":{"ha":1000,"x_min":32,"x_max":968,"o":"m 968 644 l 931 641 b 883 543 885 637 884 633 l 883 135 b 893 50 884 72 885 58 b 931 40 899 44 908 42 l 968 37 l 968 -3 b 812 0 883 -1 848 0 b 657 -3 777 0 741 -1 l 657 37 l 694 40 b 733 51 718 42 727 45 b 742 135 740 58 741 74 l 742 551 l 536 122 b 476 -10 499 46 495 36 l 442 -10 b 406 73 424 34 413 58 l 176 552 l 176 135 b 224 37 176 45 178 41 l 261 34 l 261 -3 b 148 0 196 -1 171 0 b 32 -3 125 0 98 -1 l 32 34 l 69 37 b 117 135 115 41 116 45 l 117 543 b 69 641 116 633 115 637 l 32 644 l 32 681 l 83 679 l 117 678 l 140 678 l 147 678 l 152 678 l 272 681 b 347 520 319 579 336 543 l 505 190 l 688 568 b 737 681 699 591 708 612 b 852 678 841 678 841 678 b 968 681 863 678 863 678 l 968 644 z"},"N":{"ha":833,"x_min":35,"x_max":798,"o":"m 35 34 l 72 37 b 120 135 118 41 119 45 l 120 543 b 72 641 119 633 118 637 l 35 644 l 35 681 l 86 679 l 120 678 l 143 678 l 151 678 l 155 678 l 239 681 b 342 548 305 594 322 572 l 654 184 l 654 543 b 606 641 653 633 652 637 l 569 644 l 569 681 b 684 678 647 678 672 678 l 798 681 l 798 644 l 761 641 b 713 543 715 637 714 633 l 713 89 b 716 -12 713 66 714 46 l 709 -16 l 627 -3 b 505 136 557 75 532 104 l 179 528 l 179 135 b 227 37 179 45 181 41 l 264 34 l 264 -3 b 151 0 199 -1 174 0 b 35 -3 128 0 101 -1 l 35 34 z"},"O":{"ha":833,"x_min":47,"x_max":787,"o":"m 431 695 b 787 346 656 695 787 567 b 407 -17 787 118 646 -17 b 47 332 178 -17 47 110 b 431 695 47 562 188 695 z m 421 639 b 267 582 358 639 306 620 b 197 355 221 537 197 458 b 282 91 197 240 227 145 b 415 39 318 55 359 39 b 637 325 561 39 637 137 b 551 588 637 439 606 533 b 421 639 516 623 474 639 z"},"P":{"ha":611,"x_min":39,"x_max":594,"o":"m 39 37 l 76 40 b 115 51 100 42 109 45 b 124 135 122 58 123 75 l 124 543 b 76 641 123 633 122 637 l 39 644 l 39 681 b 209 678 190 678 190 678 b 354 680 236 678 287 679 b 406 681 382 681 399 681 b 594 531 531 681 594 631 b 368 319 594 409 498 319 b 326 323 353 319 348 320 b 311 326 321 325 318 325 l 294 361 l 304 371 b 312 370 308 370 311 370 b 347 365 338 365 338 365 b 450 497 410 365 450 417 b 325 631 450 587 408 631 b 265 622 297 631 279 628 l 265 135 b 272 53 266 79 267 62 b 313 40 275 46 289 42 l 360 37 l 360 -3 b 195 0 267 -1 228 0 b 39 -3 159 0 124 -1 l 39 37 z"},"Q":{"ha":833,"x_min":47,"x_max":787,"o":"m 781 -120 l 678 -184 b 606 -174 652 -184 632 -181 l 407 -120 b 309 -102 355 -106 334 -102 b 211 -146 284 -102 259 -113 l 200 -115 b 361 -14 273 -56 307 -35 b 182 41 273 -4 231 9 b 47 331 94 99 47 199 b 427 695 47 560 188 695 b 787 346 656 695 787 568 b 655 54 787 217 742 118 b 395 -15 595 9 505 -15 b 374 -16 387 -15 385 -15 b 474 -42 421 -26 447 -32 l 594 -84 b 701 -106 632 -97 674 -106 b 770 -87 719 -106 738 -101 l 781 -83 l 781 -120 z m 421 639 b 267 582 358 639 306 620 b 197 355 221 537 197 458 b 282 91 197 240 227 145 b 415 39 318 55 359 39 b 637 325 561 39 637 137 b 551 588 637 439 606 533 b 421 639 516 623 474 639 z"},"R":{"ha":722,"x_min":39,"x_max":708,"o":"m 39 37 l 76 40 b 115 51 100 42 109 45 b 124 135 122 58 123 75 l 124 543 b 76 641 123 633 122 637 l 39 644 l 39 681 b 216 678 188 678 188 678 b 347 680 239 678 320 679 b 416 681 381 681 405 681 b 606 534 542 681 606 632 b 564 424 606 492 592 456 b 457 356 537 394 513 379 l 638 82 b 708 37 662 50 672 44 l 708 -3 b 611 0 671 -1 662 -1 l 521 -3 l 297 344 l 304 362 l 322 362 b 464 503 406 362 464 419 b 323 631 464 585 413 631 b 265 622 297 631 279 628 l 265 135 b 275 50 266 72 267 58 b 313 40 281 44 290 42 l 350 37 l 350 -3 b 194 0 265 -1 230 0 b 39 -3 159 0 123 -1 l 39 37 z"},"S":{"ha":611,"x_min":57,"x_max":559,"o":"m 72 202 l 112 202 l 119 114 b 283 37 151 67 215 37 b 433 166 369 37 433 92 b 350 262 433 214 406 245 l 210 304 b 64 480 115 332 64 395 b 329 695 64 615 162 695 b 514 661 395 695 447 685 l 519 649 b 505 507 510 620 505 572 l 464 507 l 458 589 b 322 644 420 626 375 644 b 188 527 242 644 188 597 b 294 426 188 476 220 446 l 408 396 b 559 220 507 370 559 309 b 265 -17 559 76 444 -17 b 57 29 189 -17 131 -4 b 72 202 68 86 72 127 z"},"T":{"ha":667,"x_min":17,"x_max":650,"o":"m 404 619 l 404 135 b 414 50 405 72 406 58 b 452 40 420 44 429 42 l 489 37 l 489 -3 b 333 0 404 -1 369 0 b 178 -3 298 0 262 -1 l 178 37 l 215 40 b 254 51 240 42 248 45 b 263 135 261 59 262 74 l 263 619 l 146 619 b 75 586 84 618 82 617 l 70 517 l 30 517 b 17 676 27 593 25 628 l 23 681 b 334 678 298 678 298 678 b 644 681 369 678 369 678 l 650 676 b 637 517 642 628 639 593 l 597 517 l 592 586 l 583 610 b 521 619 576 617 566 618 l 404 619 z"},"U":{"ha":778,"x_min":26,"x_max":760,"o":"m 760 644 l 723 641 b 675 543 677 637 675 633 l 675 251 b 391 -17 675 70 583 -17 b 111 177 219 -17 111 58 l 111 543 b 63 641 110 633 109 637 l 26 644 l 26 681 b 181 678 145 678 146 678 b 337 681 217 678 217 678 l 337 644 l 300 641 b 252 543 254 637 252 633 l 252 295 b 287 114 252 192 261 145 b 428 65 314 81 359 65 b 569 108 495 65 541 79 b 616 302 603 143 616 196 l 616 543 b 568 641 615 633 614 637 l 531 644 l 531 681 b 646 678 610 678 634 678 l 760 681 l 760 644 z"},"V":{"ha":778,"x_min":20,"x_max":763,"o":"m 340 644 l 290 641 b 264 622 276 640 264 632 b 285 550 264 605 267 595 l 442 163 l 584 516 b 615 615 605 569 615 600 b 578 641 615 630 601 640 l 532 644 l 532 681 b 591 679 559 680 582 680 b 646 678 618 678 636 678 b 763 681 659 678 690 679 l 763 644 l 731 641 b 684 594 710 639 697 626 l 476 96 b 467 75 472 86 469 79 b 457 46 462 62 459 52 b 438 -3 453 36 448 23 l 362 -3 l 123 569 b 61 641 101 620 86 638 l 20 644 l 20 681 b 179 678 164 678 164 678 b 248 679 191 678 214 678 b 340 681 268 680 300 680 l 340 644 z"},"W":{"ha":1000,"x_min":17,"x_max":988,"o":"m 320 207 l 470 562 b 521 686 483 595 514 669 l 566 686 b 615 553 587 626 599 592 l 752 210 l 849 588 b 853 618 852 599 853 609 b 818 641 853 632 841 640 l 772 644 l 772 681 b 825 679 795 680 818 680 b 877 678 851 678 868 678 b 988 681 889 678 918 679 l 988 644 l 955 641 b 912 572 938 639 925 618 l 790 140 b 757 -3 783 114 777 88 l 684 -3 b 667 45 676 18 676 20 b 646 102 659 69 653 83 l 497 477 l 342 122 b 295 -3 333 100 325 80 l 225 -3 l 86 599 b 49 641 79 627 68 639 l 17 644 l 17 681 b 174 678 161 678 161 678 b 307 681 189 678 189 678 l 307 644 l 265 641 b 235 616 249 640 235 628 b 238 590 235 608 236 599 l 320 207 z"},"X":{"ha":667,"x_min":17,"x_max":650,"o":"m 22 658 l 205 695 b 278 604 234 673 250 653 l 373 435 l 538 678 l 649 678 l 649 644 l 621 641 b 573 605 601 638 594 633 l 403 381 l 562 106 l 563 103 b 625 37 591 54 603 41 l 650 34 l 650 -3 b 555 0 614 -1 604 -1 l 459 -3 l 310 263 l 170 62 b 134 0 165 56 148 26 l 17 0 l 17 34 l 48 37 b 81 55 60 38 74 46 l 280 316 l 186 482 b 100 605 160 528 122 581 b 59 623 87 618 75 623 b 27 617 50 623 43 622 l 22 658 z"},"Y":{"ha":667,"x_min":15,"x_max":660,"o":"m 395 356 l 583 678 l 660 678 l 660 659 l 484 398 b 431 298 465 370 449 340 l 431 135 b 441 50 432 72 433 58 b 479 40 447 44 456 42 l 516 37 l 516 -3 b 360 0 431 -1 396 0 b 205 -3 325 0 289 -1 l 205 37 l 242 40 b 281 51 266 42 275 45 b 290 135 288 58 289 74 l 290 274 b 246 359 274 310 262 333 l 145 522 b 15 622 86 607 66 622 l 15 659 l 174 695 b 288 559 220 668 247 635 l 395 356 z"},"Z":{"ha":667,"x_min":24,"x_max":627,"o":"m 623 681 l 623 646 b 540 536 591 607 568 577 l 215 57 l 491 57 b 572 96 543 57 566 69 l 587 174 l 627 174 b 611 -3 618 124 612 60 b 327 0 485 -1 428 0 b 24 -3 224 0 161 -1 l 24 35 b 128 174 73 97 100 133 l 434 620 l 212 620 b 125 574 140 619 131 615 l 117 519 l 80 519 l 80 681 b 352 678 325 678 325 678 b 623 681 379 678 379 678 z"},"a":{"ha":500,"x_min":40,"x_max":478,"o":"m 299 67 l 206 -5 b 157 -17 196 -13 180 -17 b 40 107 81 -17 40 26 b 211 257 40 192 85 231 l 299 275 b 197 393 296 356 264 393 b 139 379 170 393 142 386 l 117 329 l 87 336 l 87 405 l 140 437 b 260 471 178 460 217 471 b 421 330 361 471 421 418 b 420 300 421 323 421 313 b 418 204 419 262 418 229 b 420 119 418 181 419 153 l 420 98 b 448 37 421 51 426 40 l 478 34 l 478 -3 b 390 0 426 -1 404 0 b 299 -3 375 0 352 -1 l 294 5 l 299 67 z m 299 115 l 299 233 l 254 221 b 162 133 183 202 162 182 b 213 70 162 94 181 70 b 299 115 243 70 280 89 z"},"b":{"ha":611,"x_min":10,"x_max":556,"o":"m 211 714 l 211 383 l 272 432 b 375 471 307 460 335 471 b 556 282 481 471 556 393 b 473 86 556 204 524 127 b 359 8 446 64 399 32 b 272 -17 330 -9 303 -17 b 141 20 228 -17 187 -5 l 102 -12 l 80 -4 b 89 162 85 41 88 98 l 89 568 b 63 638 89 629 86 636 l 10 641 l 10 677 b 131 698 68 683 102 689 l 203 720 l 211 714 z m 211 331 l 211 106 b 312 51 238 68 270 51 b 430 221 385 51 430 116 b 307 381 430 321 384 381 b 211 331 266 381 232 364 z"},"c":{"ha":444,"x_min":37,"x_max":414,"o":"m 390 297 l 354 297 l 347 357 b 259 400 344 380 304 400 b 161 261 195 400 161 352 b 320 54 161 133 221 54 b 405 73 349 54 371 59 l 414 63 l 393 17 b 259 -17 346 -8 309 -17 b 37 229 115 -17 37 70 b 158 419 37 316 69 366 l 210 450 b 300 471 234 465 262 471 b 403 451 336 471 357 467 l 410 438 b 390 297 401 394 396 361 z"},"d":{"ha":611,"x_min":42,"x_max":577,"o":"m 508 714 l 508 100 b 544 36 508 45 511 39 l 577 34 l 577 -3 b 530 -2 556 -2 536 -2 b 476 0 503 -1 485 0 b 386 -3 462 0 438 -1 l 381 5 l 386 80 l 282 -5 b 233 -17 272 -13 256 -17 b 42 217 116 -17 42 73 b 126 398 42 303 68 361 l 198 445 b 285 471 225 462 254 471 b 366 454 311 471 338 465 l 386 446 l 386 568 b 360 638 386 629 383 636 l 307 641 l 307 677 b 428 698 365 683 399 689 l 500 720 l 508 714 z m 386 160 l 386 344 b 273 407 352 387 317 407 b 168 255 203 407 168 357 b 284 78 168 146 212 78 b 386 160 340 78 386 115 z"},"e":{"ha":500,"x_min":42,"x_max":461,"o":"m 461 295 l 461 243 b 303 223 412 230 361 223 l 172 223 b 196 125 174 176 180 153 b 322 54 221 82 270 54 b 439 89 362 54 392 63 l 451 74 l 429 26 b 271 -17 364 -7 329 -17 b 42 226 121 -17 42 67 b 137 420 42 322 71 380 l 184 448 b 271 471 211 464 237 471 b 461 295 386 471 461 402 z m 250 273 l 334 276 b 251 415 332 375 308 415 b 166 276 193 415 169 375 b 198 275 184 275 193 275 b 246 273 220 274 237 273 l 250 273 z"},"f":{"ha":389,"x_min":34,"x_max":381,"o":"m 381 714 l 381 617 l 365 610 b 298 634 335 628 319 634 b 239 542 252 634 239 613 l 239 434 b 370 438 280 434 305 435 l 374 430 l 363 372 l 239 372 l 239 100 b 289 36 239 43 240 41 l 334 34 l 334 -3 b 175 0 248 -1 197 0 b 34 -3 152 0 120 -1 l 34 34 l 75 36 b 117 100 114 40 117 44 l 117 372 l 38 367 l 38 391 b 117 436 71 406 90 417 l 117 479 b 172 616 119 566 123 573 l 246 678 b 339 720 284 710 307 720 b 381 714 354 720 364 718 z"},"g":{"ha":556,"x_min":26,"x_max":535,"o":"m 529 368 l 452 372 b 457 325 456 354 457 342 b 413 209 457 274 444 240 b 239 145 372 168 309 145 b 199 147 227 145 217 146 b 170 108 178 135 170 124 b 217 78 170 88 186 78 b 304 80 229 78 262 79 b 387 82 358 82 371 82 b 535 -42 488 82 535 43 b 242 -266 535 -176 417 -266 b 26 -124 110 -266 26 -211 b 52 -62 26 -97 37 -71 l 133 -14 b 65 53 83 -1 65 16 b 82 101 65 73 72 93 l 153 155 b 84 196 118 167 103 176 b 47 292 60 222 47 255 b 264 471 47 398 136 471 b 416 428 328 471 375 458 b 452 427 432 427 445 427 b 534 432 475 427 493 428 l 529 368 z m 252 421 b 170 311 198 421 170 384 b 254 191 170 235 201 191 b 334 300 307 191 334 228 b 252 421 334 378 305 421 z m 272 -15 b 171 -26 223 -15 187 -19 b 120 -112 140 -40 120 -75 b 268 -216 120 -175 179 -216 b 424 -95 358 -216 424 -164 b 272 -15 424 -30 395 -15 z"},"h":{"ha":611,"x_min":24,"x_max":587,"o":"m 24 34 l 59 36 b 95 100 92 39 95 45 l 95 568 b 69 638 95 629 92 636 l 24 641 l 24 677 b 137 698 78 684 111 690 l 209 720 l 217 714 l 217 390 l 297 452 b 367 471 314 465 336 471 b 483 429 417 471 457 456 b 518 286 509 401 518 363 l 518 100 b 554 36 518 45 521 39 l 587 34 l 587 -3 b 486 0 523 -1 502 0 b 396 -3 468 0 448 -1 l 396 269 b 303 385 396 350 368 385 b 217 317 258 385 217 352 l 217 100 b 253 36 217 45 220 39 l 288 34 l 288 -3 b 153 0 221 -1 173 0 l 24 -3 l 24 34 z"},"i":{"ha":333,"x_min":34,"x_max":298,"o":"m 34 34 l 69 36 b 105 100 102 39 105 45 l 105 319 b 79 389 105 380 102 387 l 34 392 l 34 428 b 49 430 41 429 47 430 b 147 449 89 435 113 439 l 217 471 l 227 465 l 227 100 b 263 36 227 45 230 39 l 298 34 l 298 -3 b 163 0 231 -1 183 0 l 34 -3 l 34 34 z m 163 706 b 237 631 204 706 237 673 b 162 556 237 590 203 556 b 87 632 120 556 87 589 b 163 706 87 674 120 706 z"},"j":{"ha":333,"x_min":3,"x_max":241,"o":"m 7 -223 l 30 -223 b 105 -38 83 -224 104 -173 l 105 319 b 79 389 105 380 102 387 l 34 392 l 34 428 l 52 430 b 147 449 90 435 121 441 l 217 471 l 227 465 l 227 98 b 175 -181 227 -55 214 -123 b 45 -266 139 -235 91 -266 b 27 -265 40 -266 39 -266 l 22 -265 l 13 -264 l 3 -229 l 7 -223 z m 167 706 b 241 631 208 706 241 673 b 166 556 241 590 208 556 b 91 632 124 556 91 589 b 167 706 91 674 124 706 z"},"k":{"ha":611,"x_min":21,"x_max":597,"o":"m 29 34 l 64 36 b 100 100 97 39 100 45 l 100 568 b 74 638 100 629 97 636 l 21 641 l 21 677 b 142 698 79 683 113 689 l 214 720 l 222 714 l 222 249 b 328 346 278 297 305 322 l 435 459 l 565 459 l 565 421 l 534 421 b 486 403 519 421 502 415 l 424 358 b 354 294 412 350 384 324 l 346 286 l 542 66 b 597 34 560 46 576 36 l 597 0 l 425 0 b 338 106 410 19 353 89 l 232 226 l 222 226 l 222 100 b 258 36 222 45 225 39 l 293 34 l 293 -3 b 158 0 226 -1 178 0 l 29 -3 l 29 34 z"},"l":{"ha":333,"x_min":24,"x_max":296,"o":"m 24 641 l 24 677 b 145 698 82 683 116 689 l 217 720 l 225 714 l 225 100 b 261 36 225 45 228 39 l 296 34 l 296 -3 b 161 0 229 -1 181 0 l 32 -3 l 32 34 l 67 36 b 103 100 100 39 103 45 l 103 568 b 77 638 103 629 100 636 l 24 641 z"},"m":{"ha":889,"x_min":24,"x_max":864,"o":"m 24 34 l 59 36 b 95 100 92 39 95 45 l 95 319 b 69 389 95 380 92 387 l 24 392 l 24 428 b 211 471 79 431 107 437 l 217 465 l 217 390 l 297 452 b 368 471 314 465 336 471 b 500 390 437 471 477 447 l 580 452 b 651 471 597 465 619 471 b 795 286 759 471 795 424 l 795 100 b 831 36 795 45 798 39 l 864 34 l 864 -3 b 766 0 823 -1 816 -1 l 673 -3 l 673 269 b 587 385 673 348 645 385 b 506 317 547 385 506 351 l 506 100 b 542 36 506 45 509 39 l 577 34 l 577 -3 b 446 0 504 -1 473 0 b 317 -3 419 0 389 -1 l 317 34 l 348 36 b 384 100 380 38 384 45 l 384 269 b 298 385 384 348 356 385 b 217 317 258 385 217 351 l 217 100 b 253 36 217 45 220 40 l 280 34 l 280 -3 b 153 0 219 -1 176 0 l 24 -3 l 24 34 z"},"n":{"ha":611,"x_min":24,"x_max":587,"o":"m 24 34 l 59 36 b 95 100 92 39 95 45 l 95 319 b 69 389 95 380 92 387 l 24 392 l 24 428 b 211 471 79 431 107 437 l 217 465 l 217 390 l 297 452 b 367 471 314 465 336 471 b 483 429 417 471 457 456 b 518 286 509 401 518 363 l 518 100 b 554 36 518 45 521 39 l 587 34 l 587 -3 b 486 0 523 -1 502 0 b 396 -3 468 0 448 -1 l 396 270 b 303 385 396 351 368 385 b 217 317 258 385 217 352 l 217 100 b 253 36 217 45 220 39 l 288 34 l 288 -3 b 153 0 221 -1 173 0 l 24 -3 l 24 34 z"},"o":{"ha":556,"x_min":40,"x_max":517,"o":"m 287 471 b 517 236 436 471 517 388 b 267 -17 517 74 427 -17 b 40 224 122 -17 40 70 b 287 471 40 384 127 471 z m 275 423 b 176 248 206 423 176 370 b 285 31 176 104 213 31 b 381 204 353 31 381 82 b 275 423 381 353 347 423 z"},"p":{"ha":611,"x_min":29,"x_max":567,"o":"m 29 -221 l 64 -219 b 100 -155 97 -216 100 -210 l 100 319 b 74 389 100 380 97 387 l 29 392 l 29 428 l 40 429 b 142 449 89 435 106 439 l 212 471 l 222 465 l 222 383 l 283 432 b 386 471 318 460 346 471 b 567 286 490 471 567 393 b 465 68 567 196 531 118 b 448 55 462 65 455 60 b 311 -17 380 1 345 -17 b 222 0 287 -17 271 -14 l 222 -155 b 258 -219 222 -210 226 -217 l 303 -221 l 303 -258 b 171 -255 182 -255 182 -255 l 158 -255 l 29 -258 l 29 -221 z m 222 331 l 222 106 b 323 51 249 68 281 51 b 441 221 396 51 441 116 b 318 381 441 321 395 381 b 222 331 277 381 243 364 z"},"q":{"ha":611,"x_min":52,"x_max":589,"o":"m 325 -221 l 360 -219 b 396 -155 393 -216 396 -210 l 396 75 l 300 -2 b 241 -17 288 -12 268 -17 b 52 212 124 -17 52 70 b 169 411 52 311 82 362 b 323 471 249 456 288 471 b 439 437 354 471 396 458 l 461 426 l 513 468 l 534 454 b 518 324 523 399 518 361 l 518 -155 b 554 -219 518 -210 521 -216 l 589 -221 l 589 -258 b 467 -255 524 -256 483 -255 l 454 -255 l 325 -258 l 325 -221 z m 396 160 l 396 344 b 284 407 362 387 327 407 b 178 256 213 407 178 357 b 294 78 178 146 222 78 b 396 160 350 78 396 115 z"},"r":{"ha":389,"x_min":30,"x_max":389,"o":"m 30 34 l 65 36 b 101 100 98 39 101 45 l 101 319 b 75 389 101 380 98 387 l 30 392 l 30 428 b 143 449 93 436 112 439 l 213 471 l 223 465 l 223 370 l 267 418 b 352 471 305 459 323 471 b 389 465 366 471 378 469 l 384 336 l 360 326 b 303 362 346 351 328 362 b 223 298 264 362 223 329 l 223 100 b 271 36 223 44 225 41 l 310 34 l 310 -3 b 159 0 174 0 172 0 l 30 -3 l 30 34 z"},"s":{"ha":444,"x_min":39,"x_max":405,"o":"m 362 326 l 326 326 l 316 384 b 229 423 313 404 270 423 b 141 358 174 423 141 398 b 196 302 141 326 157 311 l 278 284 b 405 155 368 264 405 227 b 194 -17 405 52 320 -17 b 39 11 141 -17 97 -9 l 46 152 l 85 152 l 90 83 b 202 31 121 46 155 31 b 294 108 259 31 294 61 b 231 171 294 143 277 160 l 145 192 b 39 317 75 209 39 251 b 247 471 39 417 112 471 b 370 448 300 471 331 465 l 362 326 z"},"t":{"ha":333,"x_min":22,"x_max":324,"o":"m 324 60 l 275 1 b 210 -17 266 -10 241 -17 b 86 110 123 -17 86 21 l 86 369 l 22 365 l 22 387 l 88 430 l 88 490 b 84 582 88 512 87 532 b 206 632 135 601 166 613 l 220 622 b 208 486 211 576 208 541 l 208 428 l 322 434 l 314 369 l 208 369 l 208 131 b 270 66 208 82 223 66 b 316 79 286 66 295 69 l 324 60 z"},"u":{"ha":611,"x_min":25,"x_max":583,"o":"m 392 80 l 316 6 b 247 -17 301 -9 276 -17 b 96 140 150 -17 96 39 l 96 319 b 70 389 96 380 93 387 l 25 392 l 25 428 b 138 449 88 436 106 439 l 208 471 l 218 465 l 218 204 b 296 73 218 108 239 73 b 392 163 349 73 392 113 l 392 319 b 366 389 392 380 389 387 l 321 392 l 321 428 b 434 449 382 436 402 439 l 504 471 l 514 465 l 514 100 b 550 36 514 45 517 39 l 583 34 l 583 -3 b 536 -2 562 -2 542 -2 b 481 0 509 -1 490 0 b 387 -3 468 0 445 -1 l 392 80 z"},"v":{"ha":556,"x_min":11,"x_max":545,"o":"m 227 -3 l 84 357 b 36 419 66 401 53 417 l 11 421 l 11 459 b 128 456 107 456 116 456 l 141 456 l 270 459 l 270 421 l 229 419 b 206 402 214 418 206 412 b 220 351 206 390 210 377 l 308 130 b 343 210 328 174 333 186 l 404 361 b 413 402 410 375 413 390 b 390 419 413 411 404 418 l 352 421 l 352 459 b 449 456 389 458 398 457 l 545 459 l 545 421 l 515 416 b 479 382 498 413 488 404 l 351 94 b 313 -3 339 67 329 42 l 227 -3 z"},"w":{"ha":833,"x_min":13,"x_max":820,"o":"m 194 -3 l 87 381 b 46 419 79 408 69 417 l 13 421 l 13 459 b 149 456 119 456 135 456 l 284 459 l 284 421 l 237 419 b 218 397 226 419 218 410 b 220 378 218 391 219 382 l 279 151 b 336 276 297 192 316 233 l 423 471 l 473 471 l 611 154 b 650 266 629 203 639 231 l 686 379 b 689 397 687 384 689 393 b 660 419 689 410 678 418 l 618 421 l 618 459 b 719 456 677 457 700 456 b 820 459 738 456 761 457 l 820 421 l 786 419 b 750 372 772 418 762 405 l 658 112 b 623 -3 650 87 639 49 l 542 -3 l 410 304 b 273 -3 334 154 324 130 l 194 -3 z"},"x":{"ha":500,"x_min":20,"x_max":483,"o":"m 200 210 l 120 346 b 28 403 89 396 75 404 l 20 439 b 166 471 58 446 127 461 b 228 394 186 455 205 431 l 280 309 l 388 459 l 483 459 l 483 422 b 405 379 446 421 436 415 l 308 265 l 397 113 b 483 34 432 56 452 37 l 483 -3 b 406 0 454 -1 446 -1 l 328 -3 l 228 166 l 164 78 b 112 0 152 61 141 45 l 21 0 l 21 34 b 90 70 52 36 70 46 l 200 210 z"},"y":{"ha":556,"x_min":10,"x_max":546,"o":"m 275 421 l 240 419 b 214 396 224 418 214 409 b 221 366 214 387 216 381 b 227 352 222 365 224 361 b 231 343 229 348 230 346 l 315 125 l 416 377 b 420 399 418 383 420 392 b 393 419 420 410 410 418 l 360 421 l 360 459 b 399 458 377 458 394 458 b 449 456 430 456 443 456 l 453 456 l 546 459 l 546 421 l 520 416 b 479 369 506 413 491 396 l 280 -94 b 104 -266 229 -212 174 -266 b 31 -249 81 -266 58 -261 l 49 -154 l 60 -150 b 130 -187 83 -176 104 -187 b 222 -96 165 -187 199 -153 l 245 -40 l 87 364 b 45 419 72 402 60 418 l 10 421 l 10 459 b 130 456 109 456 117 456 l 143 456 l 275 459 l 275 421 z"},"z":{"ha":500,"x_min":16,"x_max":464,"o":"m 454 424 l 186 55 l 349 55 b 419 124 399 56 409 66 l 424 155 l 464 155 b 452 2 457 107 452 48 l 447 -3 b 174 0 307 -1 209 0 b 16 -3 134 0 99 -1 l 16 30 b 120 166 81 113 99 137 l 290 404 l 172 404 b 96 345 114 403 103 394 l 93 320 l 55 320 l 58 454 l 65 459 b 301 454 204 455 268 454 b 454 459 347 454 382 455 l 454 424 z"},"&":{"ha":833,"x_min":52,"x_max":813,"o":"m 537 328 l 447 328 b 476 394 467 365 472 377 l 594 390 b 641 389 612 389 631 389 b 788 395 684 389 713 390 l 791 386 b 771 316 780 358 775 341 b 630 323 721 321 685 323 b 633 286 632 307 633 295 b 568 133 633 238 615 195 b 719 84 621 99 668 84 b 782 111 740 84 740 84 l 799 122 l 813 90 b 720 -9 772 55 741 23 l 654 -12 b 483 53 590 -12 540 7 b 282 -17 415 3 358 -17 b 52 176 147 -17 52 62 b 207 373 52 262 93 314 b 174 503 182 433 174 466 b 225 608 174 541 186 566 l 260 646 b 362 684 282 670 321 684 b 477 580 432 684 477 643 b 319 385 477 510 439 462 b 525 158 380 294 441 227 b 557 250 548 195 557 219 b 537 328 557 275 551 299 z m 222 336 b 171 233 183 299 171 275 b 350 53 171 137 254 53 b 441 83 384 53 411 62 b 222 336 344 167 285 235 z m 299 426 b 390 557 363 470 390 509 b 331 622 390 596 366 622 b 265 544 289 622 265 594 b 299 426 265 511 273 485 z"},"-":{"ha":333,"x_min":16,"x_max":317,"o":"m 50 305 l 308 305 l 317 295 b 285 195 301 259 290 223 l 24 195 l 16 203 b 31 246 21 218 24 227 b 50 305 43 281 45 287 z"},"+":{"ha":606,"x_min":51,"x_max":555,"o":"m 260 298 l 260 505 l 346 505 l 346 298 l 555 298 l 555 212 l 346 212 l 346 0 l 260 0 l 260 212 l 51 212 l 51 298 l 260 298 z"},".":{"ha":250,"x_min":47,"x_max":203,"o":"m 126 144 b 203 65 166 144 203 106 b 125 -12 203 24 166 -12 b 47 65 83 -12 47 23 b 126 144 47 107 84 144 z"},",":{"ha":250,"x_min":-6,"x_max":227,"o":"m 80 -136 l 9 -166 l -6 -153 b 76 103 38 -64 68 32 b 210 141 130 117 163 126 l 227 125 b 80 -136 191 48 159 -10 z"},"!":{"ha":278,"x_min":63,"x_max":219,"o":"m 142 144 b 219 65 182 144 219 106 b 141 -12 219 24 182 -12 b 63 65 99 -12 63 23 b 142 144 63 107 100 144 z m 168 688 l 219 688 b 212 592 219 654 217 631 l 162 220 l 124 199 l 119 207 l 72 565 b 68 644 70 582 69 592 l 168 688 z"},"?":{"ha":444,"x_min":43,"x_max":411,"o":"m 78 497 l 43 506 b 75 639 65 573 72 604 b 225 687 128 675 166 687 b 411 530 338 687 411 626 b 340 396 411 474 393 441 l 263 332 b 200 241 220 297 200 267 b 210 204 200 230 204 217 l 211 202 l 177 188 b 151 262 159 211 151 234 b 214 386 151 298 167 329 b 277 508 261 442 277 473 b 181 591 277 556 236 591 b 109 568 146 591 115 581 l 78 497 z m 195 144 b 272 65 235 144 272 106 b 194 -12 272 24 235 -12 b 116 64 152 -12 116 23 b 195 144 116 107 153 144 z"},"'":{"ha":227,"x_min":45,"x_max":181,"o":"m 136 376 l 90 376 l 46 615 b 45 624 45 618 45 621 b 113 695 45 660 78 695 b 181 624 148 695 181 660 b 180 615 181 621 181 618 l 136 376 z"},"\\"":{"ha":402,"x_min":22,"x_max":380,"o":"m 113 376 l 67 376 l 23 615 b 22 624 22 618 22 621 b 90 695 22 660 55 695 b 158 624 125 695 158 660 b 157 615 158 621 158 618 l 113 376 z m 335 376 l 289 376 l 245 615 b 244 624 244 618 244 621 b 312 695 244 660 277 695 b 380 623 347 695 380 661 b 379 615 380 621 380 618 l 335 376 z"}," ":{"ha":250,"x_min":0,"x_max":0,"o":""}}`),Em="Classic Serif",wm=720,Tm=-280,Am=-56,Cm=69,Pm={yMin:-301,xMin:-152,yMax:1120,xMax:1115},Rm=1e3,Lm={familyName:"Classic Serif"},Dm={glyphs:ym,familyName:Em,ascender:wm,descender:Tm,underlinePosition:Am,underlineThickness:Cm,boundingBox:Pm,resolution:Rm,original_font_information:Lm},Im=JSON.parse(`{"0":{"ha":660,"x_min":30,"x_max":639,"o":"m 339 694 b 639 343 521 694 639 555 b 334 -13 639 125 521 -13 b 30 336 147 -13 30 121 b 117 600 30 439 63 538 b 339 694 168 660 250 694 z m 334 602 b 217 344 260 602 217 508 b 334 79 217 172 258 79 b 452 340 410 79 452 173 b 334 602 452 508 410 602 z"},"1":{"ha":660,"x_min":137,"x_max":568,"o":"m 440 681 l 440 159 b 545 84 439 100 453 89 l 568 82 l 568 0 l 137 0 l 137 82 l 163 84 b 265 159 256 91 265 98 l 265 496 b 151 568 267 559 261 562 l 137 569 l 137 647 b 153 646 144 646 150 646 b 269 655 171 646 248 652 b 392 681 283 657 324 665 l 440 681 z"},"2":{"ha":660,"x_min":41,"x_max":628,"o":"m 628 217 l 567 0 l 57 0 l 41 112 b 272 282 193 212 215 228 b 394 507 351 356 394 436 b 286 607 394 568 352 607 b 186 551 235 607 186 580 b 196 525 186 543 189 536 b 212 478 208 507 212 495 b 129 401 212 436 174 401 b 41 496 77 401 41 440 b 315 694 41 611 155 694 b 593 489 483 694 593 613 b 486 299 593 422 562 367 b 242 140 427 246 366 207 l 367 140 b 547 239 489 139 502 146 l 628 217 z"},"3":{"ha":660,"x_min":37,"x_max":631,"o":"m 239 323 l 239 413 b 267 412 256 412 262 412 b 360 429 306 412 341 419 b 407 518 388 446 407 481 b 307 602 407 570 368 602 b 214 555 264 602 214 577 b 221 536 214 550 216 546 b 231 500 227 525 231 512 b 144 426 231 458 193 426 b 59 514 93 426 59 462 b 331 694 59 618 174 694 b 599 510 488 694 599 618 b 486 371 599 450 555 397 b 631 209 579 348 631 290 b 551 55 631 153 599 90 b 307 -13 494 12 403 -13 b 37 153 152 -13 37 58 b 123 245 37 205 74 245 b 209 169 172 245 209 212 b 200 135 209 157 209 156 l 199 127 b 307 79 199 102 250 79 b 435 200 387 79 435 125 b 390 300 435 242 417 281 b 276 324 367 316 327 324 b 239 323 263 324 256 324 z"},"4":{"ha":660,"x_min":19,"x_max":649,"o":"m 504 681 l 504 267 l 649 267 l 606 170 l 504 170 l 504 133 b 566 84 504 103 521 89 l 591 82 l 591 0 l 255 0 l 255 82 l 280 84 b 342 133 321 87 341 103 l 342 170 l 54 170 l 19 242 b 346 681 155 408 271 564 l 504 681 z m 342 267 l 342 526 b 158 267 313 475 279 427 l 342 267 z"},"5":{"ha":660,"x_min":44,"x_max":623,"o":"m 568 724 l 538 541 l 176 541 l 176 422 b 360 475 226 457 288 475 b 623 241 516 475 623 379 b 309 -13 623 88 498 -13 b 44 145 153 -13 44 52 b 132 236 44 200 79 236 b 223 151 184 236 223 199 b 219 122 223 144 223 144 b 218 110 218 118 218 114 b 286 74 218 89 246 74 b 420 227 365 74 420 137 b 296 378 420 313 367 378 b 157 284 242 378 186 340 b 78 306 139 290 137 290 l 78 681 l 321 681 l 423 682 b 487 724 463 684 473 690 l 568 724 z"},"6":{"ha":660,"x_min":34,"x_max":634,"o":"m 203 392 b 389 449 255 431 315 449 b 634 224 532 449 634 356 b 340 -13 634 81 517 -13 b 34 322 142 -13 34 105 b 147 623 34 452 74 559 b 361 694 199 669 274 694 b 602 559 495 694 602 634 b 521 482 602 516 566 482 b 439 551 476 482 443 510 b 430 587 437 573 436 580 b 370 607 420 600 399 607 b 240 532 316 607 272 581 b 203 392 219 499 209 461 z m 338 352 b 216 212 263 352 216 298 b 333 79 216 127 259 79 b 452 217 408 79 452 130 b 338 352 452 300 408 352 z"},"7":{"ha":660,"x_min":36,"x_max":632,"o":"m 619 681 l 632 578 b 487 390 591 547 546 488 b 366 0 398 235 364 128 l 163 0 b 495 558 173 155 305 378 l 247 558 b 108 462 160 559 147 550 l 36 472 l 69 681 l 619 681 z"},"8":{"ha":660,"x_min":36,"x_max":633,"o":"m 498 384 b 633 214 592 346 633 295 b 319 -13 633 77 508 -13 b 36 183 147 -13 36 64 b 158 339 36 255 77 307 b 63 486 93 372 63 419 b 114 612 63 532 81 576 b 336 694 166 666 240 694 b 593 523 489 694 593 625 b 498 384 593 464 564 421 z m 327 447 l 390 420 b 460 516 443 455 460 479 b 335 602 460 568 411 602 b 225 532 270 602 225 574 b 246 490 225 518 233 502 b 327 447 261 477 276 469 z m 364 258 l 257 296 b 169 185 194 269 169 238 b 323 79 169 118 226 79 b 471 166 415 79 471 112 b 364 258 471 203 438 232 z"},"9":{"ha":660,"x_min":33,"x_max":636,"o":"m 460 286 b 279 229 413 249 350 229 b 33 453 135 229 33 322 b 331 694 33 593 158 694 b 556 608 423 694 504 663 b 636 351 608 552 636 463 b 537 71 636 224 604 133 b 299 -13 478 16 395 -13 b 65 119 165 -13 65 44 b 144 196 65 162 100 196 b 216 156 174 196 202 181 b 232 110 222 144 224 139 b 302 79 237 90 261 79 b 460 286 399 79 460 160 z m 330 602 b 207 468 254 602 207 551 b 322 331 207 384 252 331 b 450 466 401 331 450 383 b 330 602 450 551 405 602 z"},"A":{"ha":720,"x_min":-34,"x_max":763,"o":"m 452 681 l 648 193 b 747 84 683 104 691 94 l 763 82 l 763 0 l 398 0 l 398 82 l 423 84 b 482 114 464 87 482 96 b 471 157 482 122 478 139 l 441 242 l 226 242 l 194 156 b 185 120 189 144 185 127 b 259 84 185 101 205 91 l 275 82 l 275 0 l -34 0 l -34 82 l -18 84 b 99 206 38 93 61 118 l 297 681 l 452 681 z m 258 327 l 408 327 l 334 522 l 258 327 z"},"B":{"ha":720,"x_min":20,"x_max":693,"o":"m 20 681 l 400 681 b 608 630 506 681 568 666 b 663 510 643 599 663 555 b 567 366 663 449 627 396 b 693 200 649 339 693 281 b 600 33 693 129 658 67 b 420 0 556 8 513 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 z m 283 410 l 363 410 b 493 495 445 410 493 441 b 366 586 493 552 446 586 b 288 569 323 586 294 580 b 283 534 284 563 283 554 l 283 410 z m 283 318 l 283 140 b 291 107 283 122 285 114 b 370 89 301 96 331 89 b 511 209 458 89 511 134 b 366 318 511 286 468 318 l 283 318 z"},"C":{"ha":740,"x_min":35,"x_max":724,"o":"m 642 241 l 724 199 b 394 -13 675 70 546 -13 b 35 341 185 -13 35 135 b 166 629 35 460 84 566 b 378 694 223 672 295 694 b 544 658 437 694 496 681 l 552 681 l 620 681 l 705 445 l 628 416 b 545 541 583 494 569 515 b 403 612 499 589 453 612 b 227 342 295 612 227 508 b 305 123 227 242 253 169 b 419 79 337 95 378 79 b 568 141 469 79 526 103 b 642 241 592 163 613 191 z"},"D":{"ha":780,"x_min":20,"x_max":748,"o":"m 20 599 l 20 681 l 338 681 b 636 602 507 681 563 666 b 748 338 710 539 748 448 b 669 108 748 247 721 168 b 361 0 601 27 523 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 z m 283 538 l 283 161 b 292 103 283 113 283 110 b 350 90 302 95 324 90 b 556 345 475 90 556 189 b 355 591 556 498 480 591 b 283 538 298 591 283 580 z"},"E":{"ha":720,"x_min":20,"x_max":724,"o":"m 492 522 l 492 211 l 414 211 b 311 321 400 300 381 322 l 283 321 l 283 203 b 288 114 283 137 284 124 b 366 90 295 98 321 90 b 654 269 480 90 567 144 l 724 236 l 614 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 597 681 l 696 475 l 628 441 b 389 591 561 538 477 591 b 292 571 336 591 302 584 b 283 498 284 561 283 551 l 283 413 l 312 413 b 414 522 397 411 411 426 l 492 522 z"},"F":{"ha":680,"x_min":20,"x_max":686,"o":"m 686 476 l 617 441 b 368 586 539 547 471 586 b 292 568 326 586 301 580 b 283 501 285 558 283 547 l 283 407 l 312 407 b 414 516 391 406 403 419 l 488 516 l 488 192 l 414 192 b 306 309 404 294 387 312 l 283 309 l 283 168 b 351 84 282 105 293 92 l 378 82 l 378 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 591 681 l 686 476 z"},"G":{"ha":780,"x_min":35,"x_max":773,"o":"m 448 268 l 448 350 l 773 350 l 773 268 l 757 266 b 694 182 702 258 693 245 l 694 -9 l 585 -9 l 562 49 b 494 13 522 27 507 19 b 356 -13 455 -3 402 -13 b 141 67 274 -13 195 16 b 35 340 75 128 35 232 b 373 694 35 548 175 694 b 547 652 431 694 505 676 l 562 681 l 626 681 l 687 452 l 615 427 b 546 527 586 479 569 504 b 392 597 503 572 447 597 b 227 327 293 597 227 489 b 400 84 227 183 298 84 b 536 202 472 84 536 140 b 448 268 536 246 508 267 z"},"H":{"ha":820,"x_min":20,"x_max":800,"o":"m 283 415 l 537 415 l 537 513 b 469 597 538 576 527 589 l 449 599 l 449 681 l 800 681 l 800 599 l 780 597 b 712 513 722 589 711 576 l 712 168 b 780 84 711 105 722 92 l 800 82 l 800 0 l 449 0 l 449 82 l 469 84 b 537 168 527 92 538 105 l 537 318 l 283 318 l 283 168 b 351 84 282 105 293 92 l 371 82 l 371 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 371 681 l 371 599 l 351 597 b 283 513 293 589 282 576 l 283 415 z"},"I":{"ha":400,"x_min":20,"x_max":379,"o":"m 379 0 l 20 0 l 20 82 l 44 84 b 112 168 102 92 113 105 l 112 513 b 44 597 113 576 102 589 l 20 599 l 20 681 l 379 681 l 379 599 l 355 597 b 287 513 297 589 286 576 l 287 168 b 355 84 286 105 297 92 l 379 82 l 379 0 z"},"J":{"ha":640,"x_min":-12,"x_max":622,"o":"m 271 599 l 271 681 l 622 681 l 622 599 l 602 597 b 534 513 544 589 533 576 l 534 241 b 499 80 534 142 528 116 b 255 -13 453 22 361 -13 b -12 189 98 -13 -12 71 b 89 303 -12 256 30 303 b 166 227 134 303 166 271 b 139 162 166 202 159 185 b 130 144 132 155 130 150 b 237 89 130 116 183 89 b 338 133 280 89 319 106 b 359 231 353 154 359 181 l 359 513 b 291 597 360 576 349 589 l 271 599 z"},"K":{"ha":800,"x_min":20,"x_max":796,"o":"m 490 442 l 636 214 b 796 82 705 106 721 92 l 796 0 l 417 0 l 417 82 l 435 84 b 496 110 489 90 496 93 b 489 130 496 116 494 121 b 478 148 488 132 484 137 b 469 162 474 153 471 158 l 365 333 l 283 262 l 283 168 b 351 84 282 104 292 92 l 364 82 l 364 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 364 681 l 364 599 l 351 597 b 283 513 292 589 282 577 l 283 378 l 451 537 l 464 550 b 484 578 480 564 484 570 b 434 598 484 591 470 596 l 417 599 l 417 681 l 755 681 l 755 599 b 531 481 669 587 620 561 l 490 442 z"},"L":{"ha":640,"x_min":20,"x_max":668,"o":"m 668 238 l 564 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 371 681 l 371 599 l 351 597 b 283 513 293 589 282 576 l 283 181 b 287 109 283 117 283 117 b 344 90 293 97 314 90 b 599 274 443 90 532 154 l 668 238 z"},"M":{"ha":940,"x_min":20,"x_max":924,"o":"m 331 681 l 469 255 l 611 681 l 924 681 l 924 599 l 904 597 b 836 513 846 589 835 576 l 836 168 b 904 84 835 105 846 92 l 924 82 l 924 0 l 573 0 l 573 82 l 593 84 b 661 168 651 92 662 105 l 661 515 l 486 0 l 378 0 l 206 522 l 206 168 b 274 84 205 105 216 92 l 294 82 l 294 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 331 681 z"},"N":{"ha":740,"x_min":20,"x_max":724,"o":"m 315 681 l 543 288 l 543 513 b 475 597 544 576 533 589 l 455 599 l 455 681 l 724 681 l 724 599 l 704 597 b 636 513 646 589 635 576 l 636 0 l 512 0 l 201 526 l 201 168 b 269 84 200 105 211 92 l 289 82 l 289 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 315 681 z"},"O":{"ha":800,"x_min":35,"x_max":769,"o":"m 405 694 b 654 608 501 694 587 664 b 769 346 732 543 769 457 b 392 -13 769 142 607 -13 b 168 59 304 -13 234 10 b 35 334 79 126 35 217 b 405 694 35 542 191 694 z m 406 592 b 227 338 299 592 227 489 b 276 151 227 265 246 194 b 400 89 303 113 351 89 b 577 344 506 89 577 192 b 406 592 577 500 513 592 z"},"P":{"ha":660,"x_min":20,"x_max":658,"o":"m 283 276 l 283 168 b 351 84 282 105 293 92 l 371 82 l 371 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 379 681 b 580 638 484 681 536 670 b 658 478 630 603 658 544 b 378 276 658 346 561 276 l 283 276 z m 283 516 l 283 367 b 316 365 299 365 306 365 b 466 481 412 365 466 406 b 351 589 466 545 420 589 b 290 571 320 589 297 582 b 283 516 284 563 283 552 z"},"Q":{"ha":800,"x_min":35,"x_max":775,"o":"m 591 40 b 391 -13 524 3 466 -13 b 35 335 187 -13 35 136 b 406 694 35 543 191 694 b 769 351 615 694 769 549 b 708 142 769 274 746 197 b 775 5 756 93 775 54 b 394 -226 775 -127 611 -226 b 60 -73 211 -226 60 -157 b 133 -3 60 -35 93 -3 b 193 -31 156 -3 178 -13 b 213 -78 205 -46 207 -51 b 238 -114 216 -95 224 -106 b 366 -139 265 -130 312 -139 b 613 -15 508 -139 613 -87 b 591 40 613 4 606 22 z m 292 131 b 291 140 291 135 291 138 b 453 241 291 195 365 241 b 559 224 482 241 507 237 b 577 355 571 262 577 307 b 406 592 577 499 510 592 b 293 545 360 592 319 575 b 227 339 251 498 227 422 b 292 131 227 253 250 179 z m 490 115 b 412 138 465 131 441 138 b 364 113 383 138 364 128 b 410 89 364 98 382 89 b 490 115 437 89 467 99 z"},"R":{"ha":780,"x_min":20,"x_max":783,"o":"m 539 314 l 665 151 b 783 82 704 99 725 87 l 783 0 l 551 0 l 335 293 l 283 293 l 283 168 b 351 84 282 105 293 92 l 371 82 l 371 0 l 20 0 l 20 82 l 40 84 b 108 168 98 92 109 105 l 108 513 b 40 597 109 576 98 589 l 20 599 l 20 681 l 409 681 b 614 648 504 681 565 671 b 706 499 669 622 706 562 b 539 314 706 407 644 338 z m 283 388 l 354 388 b 454 408 401 388 429 394 b 502 489 484 424 502 455 b 469 563 502 518 489 546 b 362 588 447 581 417 588 b 296 578 329 588 309 585 b 283 543 285 572 283 567 l 283 388 z"},"S":{"ha":660,"x_min":21,"x_max":639,"o":"m 458 649 l 470 681 l 530 681 l 596 478 l 524 451 b 462 529 492 495 479 511 b 305 597 424 570 362 597 b 195 527 241 597 195 568 b 231 479 195 506 207 489 b 283 462 246 472 264 466 b 332 451 311 456 330 452 l 423 427 b 566 374 509 404 536 394 b 639 227 612 344 639 289 b 356 -13 639 89 519 -13 b 177 38 288 -13 219 7 l 163 -11 l 104 -11 l 21 244 l 96 269 b 168 167 122 222 141 197 b 358 84 218 115 288 84 b 484 173 432 84 484 121 b 388 244 484 210 463 225 l 289 269 b 116 327 171 298 151 305 b 40 476 68 358 40 413 b 297 694 40 603 148 694 b 458 649 356 694 418 677 z"},"T":{"ha":700,"x_min":-4,"x_max":703,"o":"m 622 681 l 703 474 l 630 446 b 565 535 596 501 588 513 b 455 590 528 571 491 590 b 435 555 435 590 435 590 l 435 168 b 503 84 434 105 445 92 l 533 82 l 533 0 l 162 0 l 162 82 l 192 84 b 260 168 250 92 261 105 l 260 553 b 243 588 260 583 258 588 b 150 552 215 588 179 574 b 71 446 114 525 91 494 l -4 474 l 71 681 l 622 681 z"},"U":{"ha":740,"x_min":15,"x_max":724,"o":"m 450 599 l 450 681 l 724 681 l 724 599 l 704 597 b 636 513 646 589 635 576 l 636 251 b 575 50 636 138 622 92 b 371 -13 531 11 453 -13 b 155 59 284 -13 201 15 b 103 230 115 98 103 137 l 103 513 b 35 597 104 576 93 589 l 15 599 l 15 681 l 366 681 l 366 599 l 346 597 b 278 513 288 589 277 576 l 278 249 b 308 132 278 187 285 160 b 404 92 331 105 362 92 b 497 120 441 92 474 102 b 538 246 527 144 538 178 l 538 513 b 470 597 539 576 528 589 l 450 599 z"},"V":{"ha":720,"x_min":-20,"x_max":730,"o":"m 398 181 l 520 529 b 526 559 524 543 526 550 b 505 590 526 574 518 586 b 464 597 495 593 494 593 l 447 599 l 447 681 l 730 681 l 730 599 l 718 597 b 618 501 666 590 646 571 l 427 0 l 291 0 l 93 518 b -6 597 70 580 59 588 l -20 599 l -20 681 l 348 681 l 348 599 l 333 597 b 261 564 272 589 261 584 b 269 532 261 556 263 548 l 398 181 z"},"W":{"ha":940,"x_min":-20,"x_max":963,"o":"m 651 206 l 748 534 b 751 556 750 539 751 550 b 724 589 751 571 741 583 b 675 597 721 590 704 593 l 662 599 l 662 681 l 963 681 l 963 599 l 947 597 b 836 480 880 587 869 576 l 680 0 l 549 0 l 456 311 l 357 0 l 228 0 l 64 517 b -20 599 46 577 25 597 l -20 681 l 281 681 l 281 599 b 239 571 252 598 239 589 b 244 540 239 564 241 551 l 331 213 l 409 453 l 376 544 b 312 599 360 587 348 598 l 312 681 l 624 681 l 624 599 l 600 596 b 555 566 566 592 555 585 b 559 537 555 558 557 546 l 651 206 z"},"X":{"ha":780,"x_min":1,"x_max":770,"o":"m 415 446 l 488 548 b 501 577 495 559 501 571 b 449 598 501 591 491 595 l 433 599 l 433 681 l 746 681 l 746 599 b 570 489 674 588 624 557 l 472 365 l 607 189 b 745 84 671 111 697 91 l 770 82 l 770 0 l 379 0 l 379 82 l 399 84 b 446 104 434 88 446 93 b 434 129 446 109 442 119 l 334 269 l 248 146 b 232 113 235 126 232 120 b 286 84 232 97 252 87 l 311 82 l 311 0 l 1 0 l 1 82 b 124 156 44 85 92 114 l 276 343 l 158 499 b 20 599 99 582 85 592 l 20 681 l 392 681 l 392 599 b 331 576 339 596 331 593 b 341 551 331 569 335 560 l 415 446 z"},"Y":{"ha":700,"x_min":-20,"x_max":718,"o":"m 430 288 l 430 168 b 498 84 429 105 440 92 l 526 82 l 526 0 l 159 0 l 159 82 l 187 84 b 255 168 245 92 256 105 l 255 276 l 115 495 b -20 599 69 570 39 593 l -20 681 l 360 681 l 360 599 b 282 575 303 598 282 592 b 298 539 282 569 282 569 l 380 390 l 458 519 b 486 577 480 556 486 567 b 412 599 486 593 470 598 l 412 681 l 718 681 l 718 599 b 559 488 649 595 611 569 l 430 288 z"},"Z":{"ha":640,"x_min":6,"x_max":635,"o":"m 588 681 l 605 617 l 227 94 b 298 87 256 89 274 87 b 561 258 432 87 518 143 l 635 234 l 546 0 l 22 0 l 6 65 l 387 590 b 327 594 356 593 342 594 b 75 434 215 594 129 539 l 6 464 l 105 681 l 588 681 z"},"a":{"ha":580,"x_min":28,"x_max":588,"o":"m 532 110 l 588 42 b 461 -9 543 6 506 -9 b 346 42 414 -9 370 11 b 187 -9 295 8 244 -9 b 28 128 92 -9 28 46 b 178 287 28 204 78 257 b 324 314 221 300 269 309 l 324 365 b 261 419 324 402 304 419 b 206 401 240 419 218 412 b 197 375 199 396 197 389 b 120 298 198 327 169 298 b 46 373 78 298 46 330 b 268 511 46 453 139 511 b 448 457 347 511 413 491 b 486 346 475 431 486 399 l 486 149 b 490 104 487 111 487 111 b 507 93 492 98 500 93 b 532 110 514 93 514 93 z m 324 134 l 324 234 b 198 149 238 218 198 192 b 245 99 198 119 217 99 b 324 134 273 99 298 110 z"},"b":{"ha":600,"x_min":-20,"x_max":568,"o":"m 216 724 l 216 482 b 338 511 266 503 299 511 b 568 248 473 511 568 402 b 333 -9 568 98 471 -9 b 190 32 283 -9 256 -1 l 172 0 l 54 0 l 54 517 b -5 598 55 578 46 590 l -20 600 l -20 681 b 151 724 23 681 97 700 l 216 724 z m 216 376 l 216 128 b 298 93 237 104 264 93 b 398 261 363 93 398 151 b 302 414 398 360 364 414 b 216 376 268 414 241 402 z"},"c":{"ha":580,"x_min":31,"x_max":550,"o":"m 469 186 l 550 144 b 298 -9 509 47 417 -9 b 31 251 140 -9 31 97 b 305 511 31 408 139 511 b 527 364 429 511 527 446 b 444 282 527 317 491 282 b 361 350 401 282 361 315 l 362 379 b 305 419 362 401 336 419 b 209 260 243 419 209 362 b 328 88 209 156 256 88 b 469 186 386 88 433 120 z"},"d":{"ha":640,"x_min":31,"x_max":622,"o":"m 545 724 l 545 164 b 589 88 545 107 552 95 l 622 81 l 622 0 l 398 0 l 398 38 b 260 -9 360 6 318 -9 b 127 34 204 -9 165 4 b 31 245 66 81 31 158 b 268 511 31 396 133 511 b 383 482 309 511 350 501 l 383 517 b 324 598 384 578 375 590 l 310 600 l 310 681 b 492 724 359 685 434 702 l 545 724 z m 383 138 l 383 374 b 303 403 360 393 334 403 b 201 243 241 403 201 341 b 293 96 201 156 239 96 b 383 138 325 96 360 112 z"},"e":{"ha":580,"x_min":31,"x_max":548,"o":"m 536 254 l 212 254 b 333 99 211 156 255 99 b 464 184 384 99 425 126 l 548 143 b 492 66 523 102 511 86 b 303 -9 448 18 379 -9 b 31 253 145 -9 31 100 b 294 511 31 404 140 511 b 510 400 391 511 471 470 b 536 254 528 367 536 325 z m 218 331 l 359 331 b 293 419 357 394 338 419 b 218 331 248 419 221 386 z"},"f":{"ha":380,"x_min":22,"x_max":461,"o":"m 22 502 l 97 502 l 97 548 b 327 736 97 658 193 736 b 461 654 411 736 461 706 b 380 584 461 615 425 584 b 319 623 353 584 341 592 b 296 634 314 630 305 634 b 259 575 270 634 259 617 l 259 502 l 353 502 l 353 417 l 259 417 l 259 165 b 309 89 260 106 264 99 l 342 82 l 342 0 l 24 0 l 24 82 l 53 89 b 97 165 92 99 96 106 l 97 417 l 22 417 l 22 502 z"},"g":{"ha":580,"x_min":9,"x_max":583,"o":"m 253 87 l 411 73 b 566 -60 514 64 566 19 b 482 -206 566 -118 531 -179 b 269 -248 433 -232 355 -248 b 110 -227 212 -248 151 -240 b 9 -113 45 -206 9 -166 b 77 -23 9 -72 31 -44 b 27 64 43 2 27 29 b 123 186 27 125 64 171 b 54 323 77 221 54 267 b 276 515 54 434 148 515 b 363 503 304 515 323 512 b 407 555 385 533 394 543 b 505 593 431 577 472 593 b 583 525 549 593 583 563 b 523 468 583 493 556 468 b 498 473 515 468 507 470 b 467 480 478 480 476 480 b 436 468 452 480 446 477 b 514 322 491 425 514 382 b 292 133 514 211 423 133 b 208 142 266 133 234 136 b 193 144 202 143 196 144 b 172 122 181 144 172 134 b 253 87 172 99 187 92 z m 284 423 b 216 315 236 423 216 391 b 284 215 216 246 237 215 b 352 313 331 215 352 246 b 284 423 352 391 332 423 z m 332 -78 l 155 -58 b 122 -108 133 -72 122 -89 b 266 -166 122 -142 182 -166 b 411 -118 365 -166 411 -151 b 332 -78 411 -93 394 -85 z"},"h":{"ha":680,"x_min":22,"x_max":654,"o":"m 263 364 l 263 164 b 307 86 264 105 266 101 l 320 81 l 320 0 l 22 0 l 22 81 l 57 88 b 101 164 97 99 100 105 l 101 517 b 42 598 102 577 93 589 l 22 600 l 22 681 b 198 724 67 680 135 697 l 263 724 l 263 466 b 419 511 322 499 364 511 b 532 469 463 511 503 496 b 574 354 563 441 574 410 l 574 164 b 618 88 575 105 578 99 l 654 81 l 654 0 l 355 0 l 355 81 l 368 86 b 412 164 409 101 411 105 l 412 341 b 370 403 412 383 398 403 b 263 364 337 403 287 385 z"},"i":{"ha":360,"x_min":22,"x_max":335,"o":"m 260 502 l 260 164 b 304 88 261 105 264 99 l 335 81 l 335 0 l 22 0 l 22 81 l 54 88 b 98 164 94 99 97 105 l 98 308 b 43 390 99 367 88 384 l 22 392 l 22 473 l 198 502 l 260 502 z m 173 730 b 268 635 227 730 268 689 b 169 536 268 581 223 536 b 74 632 116 536 74 579 b 173 730 74 685 119 730 z"},"j":{"ha":340,"x_min":-94,"x_max":278,"o":"m 275 502 l 275 -13 b 247 -137 275 -76 268 -106 b 42 -226 209 -194 136 -226 b -94 -142 -43 -226 -94 -194 b -21 -76 -94 -104 -63 -76 b 48 -115 6 -76 17 -82 b 76 -129 57 -125 66 -129 b 113 -61 102 -129 113 -109 l 113 308 b 58 390 114 367 103 384 l 40 392 l 40 473 l 213 502 l 275 502 z m 186 731 b 278 635 238 731 278 689 b 182 536 278 581 234 536 b 90 633 131 536 90 579 b 186 731 90 686 134 731 z"},"k":{"ha":660,"x_min":22,"x_max":643,"o":"m 257 304 l 322 374 b 342 403 342 395 342 396 b 305 421 342 416 336 418 l 305 502 l 594 502 l 594 421 l 580 420 b 498 387 543 415 528 409 l 410 322 l 546 132 b 625 83 565 104 592 87 l 643 81 l 643 0 l 338 0 l 338 81 l 349 83 b 371 100 363 85 371 92 b 361 124 371 105 368 112 l 294 228 l 257 195 l 257 164 b 303 84 255 117 269 93 l 317 81 l 317 0 l 22 0 l 22 81 l 51 88 b 95 164 91 98 94 105 l 95 517 b 36 598 96 578 87 589 l 22 600 l 22 681 b 192 724 66 681 138 700 l 257 724 l 257 304 z"},"l":{"ha":340,"x_min":9,"x_max":322,"o":"m 247 724 l 247 164 b 291 88 248 105 251 99 l 322 81 l 322 0 l 9 0 l 9 81 l 41 88 b 85 164 81 99 84 105 l 85 517 b 26 598 86 578 77 589 l 9 600 l 9 681 b 181 724 76 687 119 697 l 247 724 z"},"m":{"ha":1000,"x_min":22,"x_max":980,"o":"m 261 368 l 261 164 b 305 86 261 108 268 95 l 323 81 l 323 0 l 22 0 l 22 81 l 55 88 b 99 164 95 99 98 105 l 99 308 b 44 390 100 367 89 384 l 22 392 l 22 473 l 182 502 l 244 502 l 244 465 b 420 511 294 495 354 511 b 557 459 475 511 520 494 b 742 511 614 493 677 511 b 873 459 800 511 842 494 b 903 358 896 432 903 408 l 903 164 b 947 88 904 105 907 99 l 980 81 l 980 0 l 679 0 l 679 81 l 697 86 b 741 164 734 95 741 108 l 741 346 b 686 403 741 381 720 403 b 582 368 659 403 614 388 l 582 164 b 626 86 582 108 589 95 l 644 81 l 644 0 l 358 0 l 358 81 l 376 86 b 420 164 413 95 420 108 l 420 350 b 376 409 420 391 407 409 b 261 368 344 409 299 393 z"},"n":{"ha":680,"x_min":22,"x_max":652,"o":"m 240 502 l 240 459 b 422 511 306 496 359 511 b 541 464 476 511 511 497 b 578 352 569 434 578 406 l 578 164 b 622 88 579 105 582 99 l 652 81 l 652 0 l 354 0 l 354 81 l 372 86 b 416 164 409 95 416 108 l 416 339 b 371 403 416 381 401 403 b 257 359 341 403 298 387 l 257 164 b 301 86 257 108 264 95 l 319 81 l 319 0 l 22 0 l 22 81 l 51 88 b 95 164 91 98 94 105 l 95 308 b 40 390 96 367 85 384 l 22 392 l 22 473 l 178 502 l 240 502 z"},"o":{"ha":620,"x_min":31,"x_max":585,"o":"m 303 511 b 585 248 475 511 585 409 b 308 -9 585 92 476 -9 b 31 258 138 -9 31 94 b 303 511 31 409 141 511 z m 309 409 b 213 246 245 409 213 354 b 309 88 213 141 245 88 b 403 244 371 88 403 142 b 309 409 403 355 372 409 z"},"p":{"ha":640,"x_min":22,"x_max":611,"o":"m 240 502 l 240 473 b 374 511 304 503 330 511 b 611 259 508 511 611 401 b 377 -9 611 104 512 -9 b 257 19 337 -9 323 -6 l 257 -49 b 301 -125 258 -108 261 -115 l 330 -132 l 330 -213 l 22 -213 l 22 -132 l 51 -125 b 95 -49 91 -115 94 -108 l 95 308 b 40 390 96 367 85 384 l 22 392 l 22 473 l 178 502 l 240 502 z m 257 373 l 257 124 b 334 93 277 105 308 93 b 441 262 402 93 441 155 b 344 414 441 356 404 414 b 257 373 313 414 279 398 z"},"q":{"ha":620,"x_min":31,"x_max":633,"o":"m 419 468 l 438 502 l 553 502 l 553 -49 b 597 -125 553 -106 560 -118 l 633 -132 l 633 -213 l 311 -213 l 311 -132 l 347 -125 b 391 -49 385 -116 391 -107 l 391 24 b 273 -9 368 3 323 -9 b 31 251 132 -9 31 99 b 272 511 31 405 129 511 b 419 468 326 511 375 497 z m 391 117 l 391 377 b 308 409 365 399 338 409 b 201 246 238 409 201 353 b 221 140 201 204 208 170 b 303 88 238 104 263 88 b 391 117 328 88 363 99 z"},"r":{"ha":460,"x_min":22,"x_max":462,"o":"m 240 502 l 240 453 b 372 511 306 500 330 511 b 462 419 423 511 462 472 b 383 343 462 375 429 343 b 332 359 363 343 351 347 b 297 374 309 374 309 374 b 257 358 281 374 271 370 l 257 164 b 301 88 258 105 261 98 l 330 81 l 330 0 l 22 0 l 22 81 l 51 88 b 95 164 91 98 94 105 l 95 308 b 40 390 96 367 85 384 l 22 392 l 22 473 l 178 502 l 240 502 z"},"s":{"ha":520,"x_min":22,"x_max":492,"o":"m 437 502 l 456 354 l 374 342 b 244 419 336 395 295 419 b 175 380 204 419 175 402 b 253 335 175 358 197 345 l 328 321 b 451 271 403 307 424 298 b 492 171 478 246 492 210 b 271 -9 492 70 396 -9 b 140 21 223 -9 192 -2 l 128 -4 l 62 -4 l 22 165 l 99 181 b 144 133 123 153 132 143 b 255 93 172 108 215 93 b 342 135 304 93 342 112 b 254 181 342 159 316 172 l 190 189 b 30 336 86 203 30 255 b 233 511 30 438 115 511 b 362 478 280 511 308 504 l 374 502 l 437 502 z"},"t":{"ha":460,"x_min":22,"x_max":445,"o":"m 397 417 l 260 417 l 260 175 b 296 107 260 123 269 107 b 385 162 322 107 340 119 l 445 91 b 234 -9 387 21 324 -9 b 114 50 175 -9 136 10 b 98 159 102 74 98 98 l 98 412 l 22 412 l 22 491 b 166 661 109 503 156 558 l 260 661 l 260 502 l 397 502 l 397 417 z"},"u":{"ha":660,"x_min":22,"x_max":653,"o":"m 578 502 l 578 164 b 622 88 579 105 582 99 l 653 81 l 653 0 l 433 0 l 433 39 b 258 -13 365 -1 324 -13 b 141 24 209 -13 170 -1 b 95 169 106 55 95 89 l 95 308 b 40 390 96 367 85 384 l 22 392 l 22 473 l 195 502 l 257 502 l 257 172 b 307 100 257 114 267 100 b 416 138 339 100 369 110 l 416 308 b 361 390 417 367 406 384 l 343 392 l 343 473 l 516 502 l 578 502 z"},"v":{"ha":600,"x_min":-6,"x_max":593,"o":"m 593 502 l 593 421 b 480 304 523 388 518 383 l 337 0 l 236 0 l 81 333 b -6 421 48 404 47 405 l -6 502 l 298 502 l 298 421 b 241 387 259 417 241 407 b 252 354 241 384 245 373 l 317 187 l 378 347 b 390 388 389 378 390 381 b 337 421 390 403 375 412 l 337 502 l 593 502 z"},"w":{"ha":800,"x_min":-6,"x_max":810,"o":"m 557 189 l 623 364 b 626 380 625 370 626 376 b 583 418 626 398 612 410 l 571 421 l 571 502 l 810 502 l 810 421 l 799 419 b 723 338 763 413 741 391 l 593 0 l 472 0 l 398 215 l 323 0 l 207 0 l 72 333 b 5 417 52 390 44 401 l -6 421 l -6 502 l 263 502 l 263 421 l 250 419 b 209 382 225 414 209 400 b 213 364 209 377 211 370 l 286 177 l 343 358 l 339 369 b 297 418 324 408 323 409 l 286 421 l 286 502 l 548 502 l 548 421 l 533 419 b 493 385 505 414 493 404 b 497 364 493 378 494 373 l 557 189 z"},"x":{"ha":600,"x_min":8,"x_max":591,"o":"m 584 502 l 584 421 b 429 328 524 408 505 397 l 369 275 l 462 155 b 591 81 499 108 521 96 l 591 0 l 281 0 l 281 81 b 321 101 311 87 321 92 b 306 131 321 107 316 118 l 266 185 l 218 131 b 202 103 205 116 202 111 b 253 81 202 91 219 84 l 253 0 l 8 0 l 8 81 b 64 106 36 89 45 93 b 137 182 70 111 95 137 l 209 260 l 147 344 b 29 421 110 400 91 413 l 29 502 l 317 502 l 317 421 b 277 402 291 419 277 413 b 287 383 277 397 280 392 l 319 341 l 362 382 b 377 407 373 392 377 399 b 344 421 377 415 368 419 l 344 502 l 584 502 z"},"y":{"ha":620,"x_min":6,"x_max":613,"o":"m 329 187 l 400 373 b 404 392 403 379 404 386 b 358 420 404 412 393 418 l 346 420 l 346 502 l 613 502 l 613 421 l 601 418 b 501 325 549 405 532 389 l 329 -47 b 270 -152 298 -114 291 -126 b 124 -221 235 -195 180 -221 b 17 -133 61 -221 17 -185 b 96 -51 17 -86 51 -51 b 162 -80 121 -51 139 -59 b 176 -88 167 -85 172 -88 b 244 5 188 -88 223 -41 l 93 346 b 22 418 69 402 60 411 l 6 420 l 6 502 l 317 502 l 317 420 l 306 420 b 251 396 263 419 251 413 b 255 375 251 390 253 382 l 329 187 z"},"z":{"ha":560,"x_min":22,"x_max":547,"o":"m 547 186 l 484 0 l 47 0 l 22 81 l 309 410 b 279 411 294 411 286 411 b 163 368 234 411 190 395 b 120 309 150 355 140 342 l 40 337 l 100 502 l 496 502 l 528 428 l 241 95 b 271 93 255 93 261 93 b 470 213 368 93 423 126 l 547 186 z"},"&":{"ha":800,"x_min":21,"x_max":772,"o":"m 772 86 l 772 4 b 665 -3 735 -2 713 -3 b 479 56 575 -3 530 11 b 276 -13 422 11 352 -13 b 21 195 127 -13 21 73 b 90 352 21 252 48 313 b 170 398 112 372 133 384 b 113 528 132 436 113 480 b 313 694 113 626 195 694 b 494 549 419 694 494 634 b 392 398 494 492 457 437 b 518 246 442 348 497 282 b 550 361 542 301 550 330 b 495 404 550 387 538 397 l 495 482 l 758 482 l 758 404 b 647 319 680 397 658 381 b 577 162 630 254 603 193 b 725 84 615 107 658 84 b 772 86 738 84 750 84 z m 320 462 b 374 550 355 487 374 518 b 325 602 374 580 353 602 b 275 553 298 602 275 580 b 320 462 275 524 286 503 z m 415 124 l 404 136 b 363 193 399 142 384 163 b 237 331 322 249 274 302 b 195 219 209 307 195 270 b 306 89 195 139 238 89 b 415 124 343 89 376 100 z"},"-":{"ha":360,"x_min":20,"x_max":340,"o":"m 340 318 l 295 210 l 20 210 l 67 318 l 340 318 z"},"+":{"ha":600,"x_min":51,"x_max":555,"o":"m 555 294 l 361 294 l 361 108 l 245 108 l 245 294 l 51 294 l 51 411 l 245 411 l 245 597 l 361 597 l 361 411 l 555 411 l 555 294 z"},".":{"ha":340,"x_min":76,"x_max":258,"o":"m 168 167 b 258 78 218 167 258 127 b 167 -13 258 28 217 -13 b 76 79 116 -13 76 28 b 168 167 76 127 117 167 z"},",":{"ha":340,"x_min":78,"x_max":257,"o":"m 144 -120 l 96 -69 b 150 -3 124 -44 138 -26 b 78 78 102 7 78 34 b 165 167 78 129 116 167 b 257 61 220 167 257 124 b 144 -120 257 -6 222 -62 z"},"!":{"ha":360,"x_min":82,"x_max":282,"o":"m 182 172 b 274 80 233 172 274 131 b 181 -13 274 29 232 -13 b 89 82 130 -13 89 29 b 182 172 89 131 131 172 z m 223 216 l 141 216 b 106 445 132 309 123 369 b 82 594 86 535 82 561 b 183 694 82 650 126 694 b 282 584 243 694 282 651 b 258 451 282 555 278 534 b 223 216 236 354 230 312 z"},"?":{"ha":660,"x_min":61,"x_max":608,"o":"m 392 217 l 292 217 b 290 249 290 229 290 234 b 377 405 290 323 303 347 b 426 502 411 432 426 462 b 318 607 426 566 384 607 b 216 554 264 607 216 582 b 224 528 216 547 216 547 b 231 492 228 520 231 502 b 148 416 231 448 196 416 b 61 508 94 416 61 451 b 333 694 61 614 178 694 b 608 505 506 694 608 623 b 474 321 608 422 563 359 b 392 225 404 290 392 277 l 392 217 z m 346 172 b 439 80 398 172 439 131 b 346 -13 439 29 397 -13 b 254 82 295 -13 254 29 b 346 172 254 131 296 172 z"},"'":{"ha":240,"x_min":42,"x_max":178,"o":"m 86 383 l 46 596 b 42 625 42 614 42 617 b 110 694 42 664 71 694 b 178 624 149 694 178 664 b 174 596 178 617 178 614 l 134 383 l 86 383 z"},"\\"":{"ha":420,"x_min":11,"x_max":369,"o":"m 55 383 l 15 596 b 11 625 11 614 11 617 b 79 694 11 664 40 694 b 147 624 118 694 147 664 b 143 596 147 617 147 614 l 103 383 l 55 383 z m 277 383 l 237 596 b 233 625 233 614 233 617 b 301 694 233 664 262 694 b 369 624 340 694 369 664 b 365 596 369 616 369 616 l 325 383 l 277 383 z"}," ":{"ha":340,"x_min":0,"x_max":0,"o":""}}`),Fm="Signet Bookman",Um=724,Nm=-276,zm=-95,Om=60,Bm={yMin:-306,xMin:-194,yMax:1093,xMax:1346},km=1e3,Vm={familyName:"Signet Bookman"},Gm={glyphs:Im,familyName:Fm,ascender:Um,descender:Nm,underlinePosition:zm,underlineThickness:Om,boundingBox:Bm,resolution:km,original_font_information:Vm},Hm=JSON.parse(`{"0":{"ha":556,"x_min":29,"x_max":517,"o":"m 273 724 b 467 619 356 724 425 687 b 517 346 501 564 517 476 b 457 67 517 213 497 122 b 273 -23 413 8 350 -23 b 79 82 190 -23 121 14 b 29 350 45 136 29 224 b 89 633 29 488 48 578 b 273 724 132 692 197 724 z m 273 611 b 187 544 233 611 202 587 b 169 351 176 515 169 435 b 191 152 169 256 177 182 b 273 97 208 116 236 97 b 359 162 313 97 343 120 b 377 349 370 191 377 269 b 355 554 377 447 369 524 b 273 611 338 591 309 611 z"},"1":{"ha":556,"x_min":68,"x_max":378,"o":"m 238 489 l 68 489 l 68 582 b 285 709 190 582 263 625 l 378 709 l 378 0 l 238 0 l 238 489 z"},"2":{"ha":556,"x_min":30,"x_max":515,"o":"m 512 125 l 512 0 l 30 0 b 193 276 36 132 73 194 b 375 496 351 388 375 417 b 275 610 375 567 337 610 b 174 485 211 610 174 564 l 174 462 l 39 462 l 39 487 b 272 724 39 637 125 724 b 515 499 420 724 515 636 b 356 259 515 402 479 349 b 211 125 252 184 230 163 l 512 125 z"},"3":{"ha":556,"x_min":29,"x_max":516,"o":"m 217 317 l 217 411 l 229 411 b 353 518 312 411 353 446 b 265 611 353 577 321 611 b 179 561 224 611 192 592 b 168 486 172 543 169 524 l 38 486 b 55 602 38 545 42 568 b 268 724 86 679 165 724 b 493 531 405 724 493 649 b 400 380 493 466 465 421 b 516 204 480 341 516 287 b 268 -23 516 66 419 -23 b 29 208 122 -23 30 66 l 165 208 b 271 97 169 135 205 97 b 376 204 332 97 376 141 b 299 310 376 256 346 297 b 217 317 274 317 271 317 z"},"4":{"ha":556,"x_min":24,"x_max":522,"o":"m 522 273 l 522 157 l 448 157 l 448 0 l 308 0 l 308 157 l 24 157 l 24 275 l 283 709 l 448 709 l 448 273 l 522 273 z m 308 273 l 308 576 l 123 273 l 308 273 z"},"5":{"ha":556,"x_min":27,"x_max":517,"o":"m 489 709 l 489 584 l 196 584 l 173 436 b 296 479 214 467 249 479 b 517 234 427 479 517 380 b 261 -23 517 81 413 -23 b 27 185 123 -23 29 61 l 165 185 b 263 97 168 128 202 97 b 377 231 334 97 377 148 b 263 368 377 317 334 368 b 173 314 220 368 188 349 l 47 314 l 110 709 l 489 709 z"},"6":{"ha":556,"x_min":32,"x_max":519,"o":"m 507 548 l 377 548 b 290 611 359 593 335 611 b 188 533 241 611 207 585 b 173 419 178 506 175 485 l 172 404 b 313 467 216 450 255 467 b 519 237 435 467 519 373 b 282 -23 519 82 423 -23 b 83 82 198 -23 124 16 b 32 337 47 139 32 215 b 91 614 32 466 49 545 b 294 724 134 685 206 724 b 473 643 371 724 436 694 b 507 548 491 617 500 594 z m 278 356 b 170 225 214 356 170 302 b 278 97 170 149 214 97 b 386 227 340 97 386 152 b 278 356 386 306 344 356 z"},"7":{"ha":556,"x_min":29,"x_max":528,"o":"m 528 709 l 528 599 b 274 0 360 396 287 224 l 133 0 b 226 347 152 151 177 244 b 382 584 254 409 339 538 l 29 584 l 29 709 l 528 709 z"},"8":{"ha":556,"x_min":22,"x_max":525,"o":"m 409 386 b 525 204 491 341 525 288 b 274 -23 525 70 422 -23 b 22 204 125 -23 22 70 b 138 386 22 288 56 341 b 46 531 74 420 46 463 b 274 724 46 643 142 724 b 501 532 405 724 501 643 b 455 416 501 486 484 443 b 409 386 444 406 433 399 z m 275 611 b 169 519 212 611 169 573 b 275 425 169 463 212 425 b 380 518 336 425 380 464 b 275 611 380 573 337 611 z m 273 330 b 162 212 205 330 162 284 b 273 97 162 142 205 97 b 385 210 341 97 385 142 b 273 330 385 284 342 330 z"},"9":{"ha":556,"x_min":28,"x_max":516,"o":"m 38 165 l 173 165 b 259 96 176 123 209 96 b 376 298 338 96 376 161 b 332 254 353 272 345 263 b 240 228 310 238 276 228 b 28 474 114 228 28 328 b 267 724 28 622 125 724 b 467 608 352 724 422 684 b 516 370 500 554 516 474 b 457 86 516 256 494 149 b 255 -24 415 14 346 -24 b 38 165 133 -24 41 56 z m 263 610 b 161 476 200 610 161 558 b 265 344 161 394 201 344 b 373 474 330 344 373 396 b 263 610 373 558 331 610 z"},"A":{"ha":722,"x_min":26,"x_max":703,"o":"m 501 147 l 228 147 l 179 0 l 26 0 l 285 729 l 451 729 l 703 0 l 549 0 l 501 147 z m 460 272 l 365 557 l 270 272 l 460 272 z"},"B":{"ha":722,"x_min":82,"x_max":666,"o":"m 82 0 l 82 729 l 407 729 b 579 676 485 729 536 713 b 645 537 620 640 645 588 b 545 387 645 475 617 433 b 666 210 628 339 666 282 b 594 53 666 151 638 90 b 410 0 550 16 494 0 l 82 0 z m 232 604 l 232 439 l 395 439 b 501 522 465 439 501 467 b 395 604 501 576 465 604 l 232 604 z m 232 314 l 232 125 l 411 125 b 522 219 484 125 522 157 b 411 314 522 282 484 314 l 232 314 z"},"C":{"ha":722,"x_min":44,"x_max":685,"o":"m 682 482 l 539 482 b 383 613 519 571 470 613 b 194 356 265 613 194 517 b 378 103 194 197 262 103 b 539 249 471 103 529 156 l 685 249 b 374 -23 676 82 556 -23 b 44 358 171 -23 44 123 b 378 741 44 594 172 741 b 633 626 487 741 577 700 b 682 482 664 585 677 545 z"},"D":{"ha":722,"x_min":77,"x_max":681,"o":"m 77 0 l 77 729 l 362 729 b 593 645 474 729 543 704 b 681 365 650 576 681 478 b 593 85 681 251 650 153 b 362 0 543 26 473 0 l 77 0 z m 227 125 l 362 125 b 531 364 475 125 531 204 b 362 604 531 525 475 604 l 227 604 l 227 125 z"},"E":{"ha":667,"x_min":79,"x_max":624,"o":"m 229 314 l 229 125 l 624 125 l 624 0 l 79 0 l 79 729 l 606 729 l 606 604 l 229 604 l 229 439 l 578 439 l 578 314 l 229 314 z"},"F":{"ha":611,"x_min":74,"x_max":586,"o":"m 224 314 l 224 0 l 74 0 l 74 729 l 586 729 l 586 604 l 224 604 l 224 439 l 543 439 l 543 314 l 224 314 z"},"G":{"ha":778,"x_min":42,"x_max":711,"o":"m 711 392 l 711 -2 l 621 -2 l 603 94 b 383 -23 547 12 481 -23 b 42 359 186 -23 42 138 b 395 741 42 586 185 741 b 711 496 571 741 693 647 l 570 496 b 525 569 557 534 546 551 b 396 613 492 598 448 613 b 192 361 268 613 192 518 b 400 105 192 211 278 105 b 549 175 457 105 513 131 b 585 267 571 201 581 226 l 419 267 l 419 392 l 711 392 z"},"H":{"ha":722,"x_min":68,"x_max":657,"o":"m 507 331 l 218 331 l 218 0 l 68 0 l 68 729 l 218 729 l 218 456 l 506 456 l 506 729 l 657 729 l 657 0 l 507 0 l 507 331 z"},"I":{"ha":278,"x_min":63,"x_max":213,"o":"m 213 729 l 213 0 l 63 0 l 63 729 l 213 729 z"},"J":{"ha":556,"x_min":24,"x_max":486,"o":"m 336 729 l 486 729 l 486 190 b 252 -23 486 54 401 -23 b 85 35 183 -23 127 -3 b 24 198 42 75 24 122 l 24 270 l 174 270 l 174 200 b 255 105 174 133 198 105 b 336 190 307 105 336 135 l 336 729 z"},"K":{"ha":722,"x_min":74,"x_max":717,"o":"m 224 244 l 224 0 l 74 0 l 74 729 l 224 729 l 224 409 l 509 729 l 686 729 l 395 415 l 717 0 l 538 0 l 299 322 l 224 244 z"},"L":{"ha":611,"x_min":80,"x_max":579,"o":"m 230 729 l 230 125 l 579 125 l 579 0 l 80 0 l 80 729 l 230 729 z"},"M":{"ha":833,"x_min":66,"x_max":776,"o":"m 216 568 l 216 0 l 66 0 l 66 729 l 290 729 l 422 149 l 550 729 l 776 729 l 776 0 l 626 0 l 626 568 l 497 0 l 347 0 l 216 568 z"},"N":{"ha":722,"x_min":68,"x_max":661,"o":"m 511 0 l 218 504 l 218 0 l 68 0 l 68 729 l 222 729 l 511 233 l 511 729 l 661 729 l 661 0 l 511 0 z"},"O":{"ha":778,"x_min":40,"x_max":742,"o":"m 390 741 b 640 640 496 741 576 709 b 742 354 705 571 742 468 b 640 78 742 251 703 145 b 391 -23 577 10 495 -23 b 142 78 287 -23 205 10 b 40 359 77 147 40 250 b 142 640 40 468 77 570 b 390 741 204 707 288 741 z m 391 613 b 190 359 269 613 190 513 b 391 105 190 205 269 105 b 592 355 511 105 592 205 b 391 613 592 513 514 613 z"},"P":{"ha":667,"x_min":76,"x_max":633,"o":"m 226 260 l 226 0 l 76 0 l 76 729 l 398 729 b 633 503 550 729 633 649 b 413 260 633 355 547 260 l 226 260 z m 226 385 l 366 385 b 483 495 446 385 483 420 b 366 604 483 569 446 604 l 226 604 l 226 385 z"},"Q":{"ha":778,"x_min":43,"x_max":745,"o":"m 665 103 l 745 27 l 669 -54 l 583 27 b 394 -23 525 -8 470 -23 b 145 78 290 -23 208 10 b 43 359 81 147 43 250 b 145 640 43 468 80 571 b 394 741 208 708 290 741 b 643 640 498 741 580 708 b 745 361 707 571 745 468 b 665 103 745 263 714 163 z m 480 278 l 562 200 b 595 358 584 244 595 298 b 394 613 595 513 516 613 b 193 359 272 613 193 513 b 393 105 193 206 273 105 b 481 124 425 105 457 112 l 404 197 l 480 278 z"},"R":{"ha":722,"x_min":80,"x_max":677,"o":"m 230 289 l 230 0 l 80 0 l 80 729 l 471 729 b 612 679 533 729 579 713 b 667 532 647 643 667 590 b 544 352 667 443 626 384 b 645 87 637 312 641 302 b 677 27 645 55 654 40 l 677 0 l 516 0 b 494 125 498 35 494 56 b 495 173 494 136 494 154 l 495 203 b 402 289 495 263 467 289 l 230 289 z m 230 414 l 411 414 b 490 433 454 414 473 419 b 517 511 508 448 517 476 b 490 585 517 545 508 570 b 411 604 471 600 454 604 l 230 604 l 230 414 z"},"S":{"ha":667,"x_min":32,"x_max":633,"o":"m 607 507 l 467 507 b 314 621 462 581 409 621 b 188 531 236 621 188 586 b 326 436 188 478 219 457 l 440 414 b 633 213 575 388 633 328 b 334 -23 633 64 522 -23 b 32 218 148 -23 41 62 l 178 218 b 342 97 183 140 240 97 b 489 195 433 97 489 134 b 352 301 489 254 452 282 l 250 321 b 45 517 102 349 45 404 b 321 741 45 659 146 741 b 607 507 505 741 606 658 z"},"T":{"ha":611,"x_min":14,"x_max":598,"o":"m 385 604 l 385 0 l 235 0 l 235 604 l 14 604 l 14 729 l 598 729 l 598 604 l 385 604 z"},"U":{"ha":722,"x_min":76,"x_max":654,"o":"m 504 729 l 654 729 l 654 235 b 583 51 654 153 632 95 b 365 -23 530 3 453 -23 b 147 51 277 -23 200 3 b 76 235 98 95 76 153 l 76 729 l 226 729 l 226 235 b 365 105 226 147 271 105 b 504 235 459 105 504 147 l 504 729 z"},"V":{"ha":667,"x_min":24,"x_max":647,"o":"m 397 0 l 270 0 l 24 729 l 175 729 l 337 180 l 496 729 l 647 729 l 397 0 z"},"W":{"ha":944,"x_min":13,"x_max":932,"o":"m 730 0 l 595 0 l 473 569 l 354 0 l 219 0 l 13 729 l 172 729 l 285 183 l 398 729 l 546 729 l 664 182 l 773 729 l 932 729 l 730 0 z"},"X":{"ha":667,"x_min":22,"x_max":653,"o":"m 419 372 l 653 0 l 475 0 l 335 253 l 196 0 l 22 0 l 252 367 l 30 729 l 208 729 l 336 489 l 470 729 l 644 729 l 419 372 z"},"Y":{"ha":667,"x_min":27,"x_max":650,"o":"m 419 270 l 419 0 l 269 0 l 269 270 l 27 729 l 194 729 l 343 407 l 482 729 l 650 729 l 419 270 z"},"Z":{"ha":611,"x_min":30,"x_max":578,"o":"m 578 729 l 578 604 l 206 125 l 578 125 l 578 0 l 30 0 l 30 125 l 403 604 l 30 604 l 30 729 l 578 729 z"},"a":{"ha":556,"x_min":28,"x_max":524,"o":"m 524 17 l 524 0 l 372 0 b 356 54 359 16 356 26 b 192 -23 306 2 252 -23 b 28 139 93 -23 28 42 b 187 309 28 236 80 291 l 243 319 b 331 340 312 330 312 330 b 355 382 346 349 355 364 b 274 436 355 418 328 436 b 175 362 205 436 182 418 l 40 362 b 271 549 49 487 125 549 b 492 383 417 549 492 493 l 492 83 b 524 17 492 56 500 40 z m 355 217 l 355 255 b 296 238 339 247 333 245 l 248 229 b 168 155 190 217 168 197 b 244 90 168 115 197 90 b 355 217 315 90 355 136 z"},"b":{"ha":611,"x_min":59,"x_max":575,"o":"m 59 729 l 199 729 l 199 470 b 348 549 233 524 280 549 b 517 462 414 549 480 515 b 575 263 553 410 575 336 b 348 -23 575 100 477 -23 b 199 55 280 -23 233 2 l 199 0 l 59 0 l 59 729 z m 317 432 b 199 265 247 432 199 364 b 317 94 199 161 246 94 b 435 262 387 94 435 163 b 317 432 435 362 386 432 z"},"c":{"ha":556,"x_min":34,"x_max":522,"o":"m 522 338 l 388 338 b 288 436 372 409 345 436 b 201 390 248 436 217 420 b 174 259 184 358 174 311 b 287 90 174 153 216 90 b 388 187 343 90 371 117 l 522 187 b 287 -23 509 58 418 -23 b 34 259 127 -23 34 81 b 289 549 34 443 127 549 b 522 338 425 549 512 470 z"},"d":{"ha":611,"x_min":29,"x_max":545,"o":"m 405 0 l 405 55 b 256 -23 370 1 324 -23 b 87 63 190 -23 124 10 b 29 262 51 115 29 189 b 256 549 29 425 127 549 b 405 470 324 549 370 524 l 405 729 l 545 729 l 545 0 l 405 0 z m 287 432 b 169 262 217 432 169 363 b 287 94 169 163 217 94 b 405 260 357 94 405 162 b 287 432 405 364 358 432 z"},"e":{"ha":556,"x_min":22,"x_max":525,"o":"m 524 226 l 162 226 b 182 131 164 175 169 151 b 274 84 202 101 234 84 b 381 152 325 84 364 109 l 519 152 b 269 -23 488 45 390 -23 b 22 256 116 -23 22 83 b 272 549 22 437 117 549 b 504 392 381 549 468 490 b 525 250 517 354 525 304 b 524 226 525 243 525 238 z m 164 319 l 379 319 b 270 442 372 399 334 442 b 164 319 208 442 173 402 z"},"f":{"ha":333,"x_min":14,"x_max":313,"o":"m 313 529 l 313 436 l 230 436 l 230 0 l 90 0 l 90 436 l 14 436 l 14 529 l 90 529 l 90 594 b 228 729 90 685 135 729 b 308 726 249 729 278 728 l 308 621 b 268 624 294 623 281 624 b 230 582 242 624 230 610 l 230 529 l 313 529 z"},"g":{"ha":611,"x_min":41,"x_max":533,"o":"m 400 540 l 533 540 l 533 -18 b 283 -218 533 -143 439 -218 b 105 -166 207 -218 148 -201 b 52 -65 68 -136 53 -107 l 196 -65 b 288 -128 207 -106 238 -128 b 400 -18 354 -128 400 -83 l 400 55 b 258 -23 351 -4 316 -23 b 41 257 129 -23 41 91 b 123 486 41 352 69 430 b 261 549 160 525 213 549 b 400 457 318 549 361 520 l 400 540 z m 287 432 b 181 259 224 432 181 361 b 285 94 181 161 224 94 b 402 259 355 94 402 161 b 287 432 402 359 353 432 z"},"h":{"ha":611,"x_min":67,"x_max":541,"o":"m 67 729 l 207 729 l 207 462 b 365 549 246 522 296 549 b 486 508 410 549 455 534 b 541 362 523 477 541 429 l 541 0 l 401 0 l 401 330 b 385 397 401 364 398 379 b 315 430 369 419 346 430 b 207 324 252 430 207 386 l 207 0 l 67 0 l 67 729 z"},"i":{"ha":278,"x_min":67,"x_max":207,"o":"m 207 540 l 207 0 l 67 0 l 67 540 l 207 540 z m 207 729 l 207 604 l 67 604 l 67 729 l 207 729 z"},"j":{"ha":278,"x_min":4,"x_max":210,"o":"m 210 540 l 210 -94 b 87 -218 210 -182 174 -218 b 4 -213 65 -218 31 -216 l 4 -101 b 29 -105 13 -104 20 -105 b 70 -63 59 -105 70 -94 l 70 540 l 210 540 z m 210 729 l 210 604 l 70 604 l 70 729 l 210 729 z"},"k":{"ha":556,"x_min":59,"x_max":548,"o":"m 199 330 l 376 540 l 535 540 l 351 336 l 548 0 l 384 0 l 255 238 l 199 177 l 199 0 l 59 0 l 59 729 l 199 729 l 199 330 z"},"l":{"ha":278,"x_min":67,"x_max":207,"o":"m 207 729 l 207 0 l 67 0 l 67 729 l 207 729 z"},"m":{"ha":889,"x_min":60,"x_max":824,"o":"m 60 540 l 199 540 l 199 473 b 347 549 245 529 285 549 b 494 469 414 549 468 520 b 652 549 536 525 583 549 b 824 382 760 549 824 487 l 824 0 l 684 0 l 684 360 b 608 430 684 403 655 430 b 512 324 548 430 512 390 l 512 0 l 372 0 l 372 360 b 296 430 372 403 343 430 b 200 324 236 430 200 391 l 200 0 l 60 0 l 60 540 z"},"n":{"ha":611,"x_min":63,"x_max":546,"o":"m 63 540 l 203 540 l 203 462 b 365 549 243 523 292 549 b 546 362 481 549 546 482 l 546 0 l 406 0 l 406 333 b 316 430 406 397 376 430 b 203 324 247 430 203 388 l 203 0 l 63 0 l 63 540 z"},"o":{"ha":611,"x_min":35,"x_max":569,"o":"m 301 549 b 569 259 470 549 569 442 b 302 -23 569 85 467 -23 b 35 263 136 -23 35 85 b 301 549 35 440 136 549 z m 302 436 b 175 263 226 436 175 367 b 302 90 175 159 226 90 b 429 261 377 90 429 160 b 302 436 429 367 379 436 z"},"p":{"ha":611,"x_min":58,"x_max":574,"o":"m 198 540 l 198 460 b 348 549 232 520 280 549 b 516 464 413 549 480 515 b 574 262 552 414 574 338 b 348 -24 574 98 478 -24 b 198 64 280 -24 232 4 l 198 -218 l 58 -218 l 58 540 l 198 540 z m 316 432 b 198 262 245 432 198 364 b 316 93 198 161 245 93 b 434 260 386 93 434 161 b 316 432 434 364 387 432 z"},"q":{"ha":611,"x_min":28,"x_max":544,"o":"m 404 540 l 544 540 l 544 -218 l 404 -218 l 404 64 b 253 -24 371 5 321 -24 b 86 61 189 -24 122 10 b 28 262 50 110 28 186 b 254 549 28 427 124 549 b 404 460 321 549 371 519 l 404 540 z m 286 432 b 168 262 216 432 168 363 b 286 93 168 161 216 93 b 404 259 356 93 404 161 b 286 432 404 364 358 432 z"},"r":{"ha":389,"x_min":63,"x_max":370,"o":"m 63 540 l 203 540 l 203 434 b 353 549 234 507 289 549 b 370 548 359 549 362 549 l 370 406 b 326 410 351 409 341 410 b 203 287 244 410 203 369 l 203 0 l 63 0 l 63 540 z"},"s":{"ha":556,"x_min":29,"x_max":520,"o":"m 505 366 l 370 366 b 269 439 369 415 336 439 b 188 389 220 439 188 419 b 237 347 188 367 198 359 l 414 296 b 520 160 485 275 520 230 b 456 25 520 107 496 57 b 284 -23 416 -7 359 -23 b 29 157 120 -23 33 38 l 166 157 b 193 106 172 128 178 117 b 276 87 211 93 239 87 b 380 140 341 87 380 107 b 333 184 380 162 368 173 l 166 236 b 78 281 114 253 97 262 b 48 369 59 302 48 333 b 270 549 48 480 133 549 b 505 366 415 549 503 480 z"},"t":{"ha":333,"x_min":14,"x_max":301,"o":"m 301 529 l 301 436 l 223 436 l 223 142 b 269 83 223 94 232 83 b 301 86 280 83 287 84 l 301 -12 b 220 -23 275 -20 252 -23 b 83 104 128 -23 83 19 l 83 436 l 14 436 l 14 529 l 83 529 l 83 674 l 223 674 l 223 529 l 301 529 z"},"u":{"ha":611,"x_min":58,"x_max":541,"o":"m 541 0 l 401 0 l 401 64 b 239 -23 361 3 312 -23 b 58 164 123 -23 58 44 l 58 540 l 198 540 l 198 193 b 288 96 198 128 228 96 b 401 202 357 96 401 138 l 401 540 l 541 540 l 541 0 z"},"v":{"ha":556,"x_min":14,"x_max":536,"o":"m 350 0 l 203 0 l 14 540 l 162 540 l 279 145 l 388 540 l 536 540 l 350 0 z"},"w":{"ha":778,"x_min":5,"x_max":766,"o":"m 613 0 l 468 0 l 387 381 l 301 0 l 157 0 l 5 540 l 150 540 l 236 162 l 318 540 l 458 540 l 539 162 l 621 540 l 766 540 l 613 0 z"},"x":{"ha":556,"x_min":16,"x_max":535,"o":"m 355 272 l 535 0 l 367 0 l 276 168 l 184 0 l 16 0 l 196 272 l 20 540 l 188 540 l 276 377 l 363 540 l 531 540 l 355 272 z"},"y":{"ha":556,"x_min":9,"x_max":538,"o":"m 394 540 l 538 540 l 316 -99 b 237 -202 293 -164 276 -186 b 136 -219 212 -212 172 -219 b 86 -215 119 -219 107 -218 l 86 -110 b 123 -116 103 -114 112 -116 b 210 -22 175 -116 210 -78 l 9 540 l 163 540 l 282 147 l 394 540 z"},"z":{"ha":500,"x_min":21,"x_max":468,"o":"m 459 540 l 459 427 l 194 113 l 468 113 l 468 0 l 21 0 l 21 113 l 288 427 l 39 427 l 39 540 l 459 540 z"},"&":{"ha":722,"x_min":55,"x_max":694,"o":"m 526 373 l 639 373 l 639 362 l 639 357 b 571 154 637 281 611 200 l 694 0 l 533 0 l 487 56 b 292 -23 405 -5 361 -23 b 55 193 150 -23 55 63 b 212 401 55 287 95 340 b 200 416 206 409 202 414 b 172 450 190 428 181 439 b 130 556 144 483 130 519 b 319 723 130 651 212 723 b 497 569 426 723 497 661 b 380 392 497 495 469 453 l 496 248 b 526 363 518 290 526 319 l 526 373 z m 278 319 l 231 290 b 188 210 204 272 188 243 b 294 93 188 150 240 93 b 414 148 325 93 367 112 l 278 319 z m 317 470 b 377 556 358 493 377 520 b 320 614 377 593 356 614 b 262 566 285 614 262 595 b 317 470 262 541 267 532 z"},"-":{"ha":333,"x_min":26,"x_max":298,"o":"m 298 342 l 298 207 l 26 207 l 26 342 l 298 342 z"},"+":{"ha":584,"x_min":50,"x_max":533,"o":"m 533 291 l 533 172 l 351 172 l 351 -10 l 232 -10 l 232 172 l 50 172 l 50 291 l 232 291 l 232 473 l 351 473 l 351 291 l 533 291 z"},".":{"ha":278,"x_min":64,"x_max":214,"o":"m 214 146 l 214 0 l 64 0 l 64 146 l 214 146 z"},",":{"ha":278,"x_min":64,"x_max":214,"o":"m 64 146 l 214 146 l 214 9 b 64 -174 218 -101 171 -158 l 64 -118 b 150 0 124 -107 152 -68 l 64 0 l 64 146 z"},"!":{"ha":333,"x_min":112,"x_max":262,"o":"m 262 726 l 262 516 l 220 207 l 153 207 l 112 516 l 112 726 l 262 726 z m 262 146 l 262 0 l 112 0 l 112 146 l 262 146 z"},"?":{"ha":611,"x_min":64,"x_max":556,"o":"m 369 201 l 245 201 b 345 399 242 286 265 331 b 415 511 403 447 415 466 b 311 626 415 577 370 626 b 200 481 242 626 200 571 l 64 481 b 111 655 65 563 78 611 b 307 744 154 714 221 744 b 556 514 454 744 556 650 b 436 320 556 430 529 386 b 369 201 376 278 369 267 z m 385 146 l 385 0 l 235 0 l 235 146 l 385 146 z"},"'":{"ha":238,"x_min":50,"x_max":188,"o":"m 188 729 l 188 599 l 146 470 l 90 470 l 50 599 l 50 729 l 188 729 z"},"\\"":{"ha":474,"x_min":50,"x_max":424,"o":"m 188 729 l 188 599 l 146 470 l 90 470 l 50 599 l 50 729 l 188 729 z m 424 729 l 424 599 l 382 470 l 326 470 l 286 599 l 286 729 l 424 729 z"}," ":{"ha":278,"x_min":0,"x_max":0,"o":""}}`),Wm="Modern Sans",Xm=729,Ym=-271,qm=-121,$m=69,Zm={yMin:-307,xMin:-188,yMax:1070,xMax:1069},jm=1e3,Km={familyName:"Modern Sans"},Jm={glyphs:Hm,familyName:Wm,ascender:Xm,descender:Ym,underlinePosition:qm,underlineThickness:$m,boundingBox:Zm,resolution:jm,original_font_information:Km},Qm=JSON.parse(`{"0":{"ha":440,"x_min":94,"x_max":489,"o":"m 380 576 b 489 416 452 576 489 522 b 420 136 489 331 460 213 b 210 -7 373 46 296 -7 b 94 157 133 -7 94 49 b 178 452 94 252 130 380 b 380 576 227 526 308 576 z m 331 534 b 220 399 284 534 247 489 b 181 167 200 334 181 222 b 257 30 181 87 213 30 b 349 125 292 30 324 63 b 402 386 381 202 402 305 b 331 534 402 481 377 534 z"},"1":{"ha":440,"x_min":82,"x_max":434,"o":"m 82 0 l 111 27 b 132 30 122 29 129 30 l 163 34 b 218 45 209 39 209 39 b 234 85 225 50 227 56 l 329 494 b 301 484 314 489 305 486 l 271 472 b 217 452 248 463 240 460 l 187 467 b 319 528 273 506 293 515 b 422 582 365 552 396 568 b 340 238 405 521 381 420 b 311 110 325 169 315 123 b 305 68 307 94 305 79 b 331 38 305 53 315 42 b 434 27 350 34 404 28 l 410 0 l 369 0 l 254 1 l 145 0 l 82 0 z"},"2":{"ha":440,"x_min":47,"x_max":469,"o":"m 51 -17 l 47 12 b 240 210 96 74 109 88 b 389 434 364 326 389 364 b 308 532 389 491 355 532 b 225 441 258 532 225 497 b 237 382 225 423 228 410 l 166 390 b 163 414 164 401 163 406 b 218 519 163 455 181 490 b 363 572 259 553 312 572 b 466 467 425 572 466 531 b 425 345 466 423 454 389 b 375 298 404 325 398 320 l 286 215 b 163 101 249 182 220 154 b 342 72 214 93 273 84 b 363 69 351 70 358 69 b 461 157 390 69 397 76 l 469 134 b 455 112 462 123 457 115 l 425 68 l 398 27 b 381 2 395 23 389 14 b 358 -3 371 -2 366 -3 b 245 17 342 -3 342 -3 b 210 24 233 19 222 21 b 170 32 190 28 176 31 b 131 38 154 36 140 38 b 51 -17 106 38 94 30 z"},"3":{"ha":440,"x_min":36,"x_max":457,"o":"m 36 26 l 82 77 b 212 38 156 43 174 38 b 322 88 256 38 294 55 b 367 206 350 121 367 165 b 283 302 367 263 332 302 b 180 271 262 302 262 302 l 183 297 b 380 459 321 350 380 398 b 324 518 380 493 357 518 b 222 476 301 518 263 502 l 223 501 b 252 521 238 511 248 518 b 294 550 274 536 288 547 b 322 566 298 553 309 559 b 373 575 347 573 359 575 b 457 503 423 575 457 546 b 420 414 457 472 446 447 l 397 397 l 366 374 b 342 356 358 367 351 362 b 407 335 377 351 391 346 b 444 260 430 319 444 291 b 154 -6 444 130 296 -6 b 36 26 110 -6 78 3 z"},"4":{"ha":440,"x_min":69,"x_max":455,"o":"m 243 -14 l 285 152 l 250 152 l 177 153 l 108 154 l 69 155 b 104 217 84 188 91 201 b 266 416 209 348 226 369 b 361 523 297 451 329 487 b 385 551 363 525 381 545 l 400 559 b 423 570 408 563 415 567 l 439 579 b 455 585 442 580 448 582 b 431 492 445 548 442 536 l 382 267 l 367 204 b 413 203 391 203 402 203 b 450 204 420 203 433 203 l 413 152 l 397 152 l 373 152 l 355 152 b 338 49 342 97 338 70 b 349 13 338 35 340 27 l 347 5 b 264 -25 325 -1 292 -13 b 243 -14 254 -23 252 -21 z m 271 204 l 298 204 b 320 297 308 246 311 261 b 348 418 326 327 336 367 l 357 456 l 365 488 b 139 208 193 281 176 260 b 222 205 191 206 203 206 l 271 204 z"},"5":{"ha":440,"x_min":67,"x_max":565,"o":"m 67 10 l 116 69 b 211 44 155 50 178 44 b 365 204 300 44 365 111 b 261 308 365 264 321 308 b 180 283 235 308 213 301 l 170 293 b 274 569 244 479 251 497 b 394 560 322 563 360 560 b 565 640 465 560 495 574 l 556 604 b 486 528 539 584 508 550 b 364 488 455 496 430 488 b 292 492 338 488 324 489 b 282 468 287 480 284 472 b 266 430 277 455 272 443 b 236 362 261 417 251 396 b 297 370 264 368 277 370 b 442 240 387 370 442 321 b 346 71 442 181 410 125 b 165 -8 283 18 224 -8 b 67 10 131 -8 101 -3 z"},"6":{"ha":440,"x_min":95,"x_max":532,"o":"m 532 571 l 489 515 b 413 543 461 535 441 543 b 240 418 352 543 287 496 b 179 246 212 371 195 324 b 269 299 196 255 226 273 b 340 314 297 310 315 314 b 458 194 410 314 458 265 b 213 -8 458 90 339 -8 b 95 138 139 -8 95 46 b 236 470 95 247 151 380 b 466 585 307 546 385 585 b 532 571 490 585 504 582 z m 176 212 b 172 167 173 192 172 182 b 272 31 172 83 210 31 b 381 153 331 31 381 88 b 288 257 381 214 342 257 b 176 212 252 257 223 246 z"},"7":{"ha":440,"x_min":165,"x_max":541,"o":"m 259 10 l 169 -18 b 165 38 166 9 165 22 b 172 89 165 57 166 68 b 428 444 223 183 282 265 l 467 492 b 272 483 385 486 321 483 b 195 486 245 483 229 484 l 192 492 b 235 611 200 518 215 557 l 250 611 b 365 552 255 552 255 552 b 541 557 437 552 489 553 b 462 445 510 510 505 503 b 252 76 280 207 252 158 b 259 10 252 57 254 42 z"},"8":{"ha":440,"x_min":75,"x_max":494,"o":"m 251 298 b 202 406 215 339 202 369 b 406 572 202 492 300 572 b 494 494 458 572 494 540 b 441 388 494 459 481 432 b 340 325 389 353 379 347 b 362 307 350 317 359 309 b 420 253 407 271 410 269 b 438 197 432 235 438 217 b 354 48 438 140 406 83 b 183 -10 304 14 234 -10 b 75 92 119 -10 75 32 b 140 233 75 144 95 187 b 251 298 210 273 211 273 z m 271 280 b 162 124 194 238 162 193 b 237 27 162 65 191 27 b 351 153 295 27 351 89 b 271 280 351 198 344 210 z m 320 341 b 417 476 381 373 417 423 b 365 540 417 515 396 540 b 279 436 318 540 279 493 b 320 341 279 402 292 371 z"},"9":{"ha":440,"x_min":42,"x_max":480,"o":"m 42 15 l 90 68 b 193 36 136 44 162 36 b 352 158 254 36 312 81 b 396 312 372 198 383 237 b 239 242 297 252 275 242 b 124 364 171 242 124 292 b 211 515 124 421 153 471 b 374 576 262 553 324 576 b 480 426 441 576 480 521 b 397 144 480 334 445 214 b 138 -8 335 55 228 -8 b 42 15 103 -8 78 -2 z m 400 350 b 403 400 402 374 403 386 b 308 529 403 480 367 529 b 201 402 245 529 201 476 b 285 299 201 343 237 299 b 400 350 319 299 360 317 z"},"A":{"ha":620,"x_min":23,"x_max":687,"o":"m 23 9 l 61 79 b 105 72 79 73 88 72 b 221 125 151 72 181 86 b 355 281 248 151 313 227 l 528 505 b 476 509 501 507 492 507 b 445 512 469 510 459 511 l 421 515 b 384 517 408 516 395 517 b 268 426 311 517 268 483 b 289 333 268 403 273 380 l 215 293 b 201 362 204 322 201 338 b 277 510 201 415 224 459 b 418 579 324 556 372 579 b 509 569 438 579 464 576 b 566 562 548 563 553 562 b 619 594 587 562 589 563 l 633 584 b 562 81 601 425 562 145 b 613 36 562 46 573 36 b 687 41 621 36 646 38 l 671 17 b 636 11 654 14 643 12 l 579 1 b 498 -13 529 -8 502 -13 b 475 9 485 -13 475 -4 b 480 52 475 19 477 35 b 486 93 481 56 484 74 b 494 146 489 115 492 136 b 499 182 495 158 497 170 b 322 186 460 185 401 186 b 76 0 191 36 144 0 b 23 9 57 0 46 2 z m 353 227 l 505 227 l 546 480 l 353 227 z"},"B":{"ha":600,"x_min":75,"x_max":642,"o":"m 90 1 l 137 49 b 293 254 234 59 251 81 l 367 550 b 224 508 304 546 263 534 b 152 365 173 475 152 433 b 162 291 152 345 153 338 l 82 254 b 75 319 77 284 75 298 b 196 526 75 407 116 477 b 376 581 241 553 290 568 l 457 616 l 449 585 l 464 585 b 642 490 589 585 642 557 b 493 327 642 426 593 371 b 584 299 541 321 563 315 b 624 220 609 280 624 251 b 490 44 624 147 580 90 b 302 -2 422 11 371 -2 b 217 -1 284 -2 284 -2 b 182 0 201 0 188 0 l 148 0 b 90 1 117 1 116 1 z m 376 292 l 366 254 b 231 53 345 164 329 140 b 379 40 330 42 352 40 b 496 87 429 40 469 56 b 537 197 521 115 537 159 b 414 294 537 259 493 294 b 376 292 404 294 395 294 z m 442 557 l 383 320 b 498 353 437 321 467 330 b 555 474 532 379 555 427 b 516 547 555 507 540 536 b 442 557 502 554 490 556 z"},"C":{"ha":520,"x_min":88,"x_max":635,"o":"m 529 63 l 522 33 b 240 -73 435 -33 327 -73 b 88 92 145 -73 88 -11 b 242 452 88 222 145 355 b 518 591 330 540 431 591 b 613 554 558 591 594 577 b 635 491 625 539 631 523 l 561 428 b 465 544 555 507 525 544 b 170 129 317 544 170 337 b 299 -26 170 34 220 -26 b 529 63 369 -26 437 0 z"},"D":{"ha":700,"x_min":86,"x_max":759,"o":"m 86 0 l 134 46 b 307 252 242 54 268 85 l 382 550 b 168 347 242 536 168 466 b 175 291 168 328 169 317 l 93 254 b 86 310 87 279 86 291 b 212 518 86 396 127 463 b 399 584 265 552 317 570 l 471 614 l 464 586 b 655 553 561 580 612 572 b 759 402 723 523 759 471 b 672 149 759 317 723 212 b 471 22 633 101 551 49 b 213 0 418 3 377 0 l 86 0 z m 456 555 l 401 338 b 240 49 356 157 356 157 l 368 45 l 383 45 b 594 132 486 45 545 69 b 672 382 639 189 672 295 b 594 530 672 449 643 504 b 456 555 563 546 530 552 z"},"E":{"ha":620,"x_min":76,"x_max":668,"o":"m 362 307 l 541 307 b 503 278 523 293 520 291 b 476 276 491 277 480 277 b 433 274 470 276 455 275 b 352 269 409 272 403 272 b 218 41 316 132 315 130 l 478 41 b 587 84 574 41 587 46 b 583 122 587 94 586 101 l 659 150 b 663 127 661 140 663 132 b 600 38 663 104 646 80 b 489 -8 555 -2 541 -8 b 324 -4 443 -8 443 -8 b 190 -1 286 -2 278 -2 l 131 -1 l 98 0 l 136 33 b 278 264 224 56 226 61 l 250 264 b 289 307 267 284 272 290 l 345 532 b 153 418 208 528 153 496 b 166 335 153 392 157 368 l 94 287 b 76 368 80 322 76 342 b 148 500 76 420 98 461 b 362 565 205 545 266 564 l 432 586 l 426 565 l 640 569 b 668 530 657 562 664 552 l 602 465 b 528 536 574 530 569 536 b 450 534 522 536 490 535 l 419 534 l 362 307 z"},"F":{"ha":580,"x_min":60,"x_max":733,"o":"m 436 293 l 594 293 b 533 259 570 268 561 263 b 426 252 529 258 484 255 l 402 156 b 279 -41 379 61 352 18 b 110 -114 213 -96 170 -114 b 60 -111 100 -114 81 -113 l 99 -46 b 166 -48 133 -47 150 -48 b 325 140 261 -48 285 -20 l 351 247 l 327 247 l 363 293 l 427 550 b 379 553 408 552 391 553 b 227 407 285 553 227 497 b 247 308 227 377 231 355 l 163 270 b 150 347 153 305 150 322 b 240 531 150 420 184 490 b 466 586 295 571 358 586 l 600 585 b 733 620 656 585 691 594 b 723 592 729 606 728 604 b 660 546 702 579 673 557 l 500 550 l 436 293 z"},"G":{"ha":620,"x_min":118,"x_max":670,"o":"m 582 240 l 543 84 b 453 -124 514 -32 496 -74 b 239 -236 387 -200 319 -236 b 167 -231 218 -236 203 -235 l 209 -165 b 317 -174 240 -170 288 -174 b 419 -98 370 -174 399 -152 b 461 49 428 -76 446 -11 b 257 -12 371 3 319 -12 b 118 145 171 -12 118 48 b 250 460 118 251 169 373 b 538 591 330 546 428 591 b 670 512 615 591 651 569 l 596 429 b 572 508 590 471 585 488 b 477 555 553 538 518 555 b 205 178 336 555 205 373 b 325 29 205 87 251 29 b 473 96 371 29 430 56 l 509 240 b 363 234 463 239 414 237 l 363 242 l 424 273 b 649 268 526 273 610 271 l 603 240 l 582 240 z"},"H":{"ha":680,"x_min":33,"x_max":908,"o":"m 392 322 l 605 322 b 614 353 610 339 613 350 l 641 450 b 712 581 658 512 672 538 b 831 674 755 626 806 666 b 864 678 841 677 851 678 b 908 671 882 678 890 677 l 874 616 b 821 626 852 624 841 626 b 761 592 793 626 776 616 b 685 350 749 573 749 573 b 621 70 621 101 621 101 b 653 43 621 53 633 43 b 748 49 679 43 696 44 l 730 24 b 579 -6 621 4 605 1 b 551 -11 568 -9 558 -11 b 529 10 539 -11 529 -1 b 564 163 529 23 529 23 l 587 248 b 597 289 588 254 592 268 b 381 278 541 288 505 286 b 292 113 348 174 345 168 b 159 10 240 59 190 19 b 82 0 139 3 114 0 b 33 4 64 0 55 1 l 80 69 b 133 67 105 67 117 67 b 310 280 240 67 262 94 l 284 282 l 320 320 l 327 349 b 377 536 361 482 362 487 b 267 523 316 536 292 533 b 204 410 227 505 204 465 b 215 341 204 388 206 373 l 140 316 b 132 366 134 340 132 350 b 210 515 132 429 156 475 b 429 573 264 555 331 573 b 487 571 443 573 461 573 l 448 538 b 440 501 444 519 441 505 b 421 429 433 477 427 453 b 403 359 415 406 409 383 b 392 322 401 354 398 341 z"},"I":{"ha":380,"x_min":81,"x_max":481,"o":"m 81 0 l 117 25 l 176 32 b 191 85 182 55 189 78 b 306 542 249 309 287 461 l 216 548 l 251 573 b 328 572 285 572 302 572 l 447 573 l 481 573 l 446 548 l 388 542 b 259 32 341 369 277 118 l 352 25 l 316 0 l 276 0 b 162 1 182 1 182 1 b 81 0 135 1 135 1 z"},"J":{"ha":400,"x_min":1,"x_max":491,"o":"m 258 342 l 182 307 b 173 364 175 333 173 344 b 351 562 173 464 241 540 b 491 572 392 570 420 572 l 458 543 l 366 174 b 244 -27 336 53 328 40 b 45 -122 150 -102 107 -122 b 1 -117 29 -122 20 -121 l 41 -50 b 108 -60 72 -58 88 -60 b 239 20 167 -60 212 -32 b 289 166 258 57 260 62 b 312 248 304 223 304 223 b 288 277 307 262 303 267 b 328 314 306 295 309 298 l 383 534 l 368 534 b 250 414 291 534 250 492 b 258 342 250 392 252 376 z"},"K":{"ha":660,"x_min":88,"x_max":851,"o":"m 840 -48 l 851 -130 b 763 -147 814 -144 796 -147 b 584 -71 689 -147 628 -121 b 475 179 548 -30 518 39 l 457 239 b 439 294 445 276 445 277 l 432 316 b 262 43 400 191 384 165 l 383 43 b 318 8 360 29 338 17 b 225 0 299 0 295 0 l 88 0 l 132 43 l 170 43 b 298 129 227 40 265 66 b 404 497 329 197 344 247 l 414 536 b 366 539 393 538 376 539 b 223 431 273 539 223 501 b 245 336 223 399 229 375 l 163 301 b 146 376 150 334 146 350 b 262 544 146 448 187 507 b 448 576 306 565 369 576 b 540 572 473 576 495 575 b 488 541 525 554 517 549 l 436 332 b 468 357 453 345 465 354 l 568 441 b 711 554 696 544 696 544 b 777 577 735 571 752 577 b 833 564 795 577 808 574 l 796 490 b 737 505 768 502 755 505 b 496 346 693 505 649 476 b 552 193 520 282 531 250 b 646 -38 603 52 617 16 b 745 -120 675 -91 710 -120 b 840 -48 779 -120 800 -104 z"},"L":{"ha":580,"x_min":33,"x_max":631,"o":"m 532 574 l 493 518 b 434 520 457 520 448 520 b 359 476 397 520 376 508 b 318 339 350 460 350 459 b 267 146 283 189 282 185 b 183 49 254 117 250 112 l 372 49 b 620 191 544 48 555 54 l 631 172 b 573 42 616 134 585 65 b 481 -6 555 5 533 -6 b 284 2 452 -6 446 -6 b 131 7 210 5 158 7 b 33 4 103 7 79 6 b 68 44 48 23 54 30 b 99 43 79 43 92 43 b 215 208 162 43 188 80 b 320 490 254 393 271 440 b 435 571 360 530 408 564 b 488 577 451 575 469 577 b 532 574 503 577 512 576 z"},"M":{"ha":840,"x_min":58,"x_max":1009,"o":"m 58 0 l 104 69 b 178 64 155 64 161 64 b 266 114 221 64 246 79 b 381 512 283 146 337 333 b 309 518 348 517 333 518 b 173 417 222 518 173 482 b 205 311 173 387 181 362 l 129 258 b 106 350 112 296 106 321 b 192 519 106 401 138 464 b 346 585 239 568 279 585 b 427 579 370 585 389 584 l 458 604 b 510 161 471 534 497 313 l 535 197 b 648 361 573 252 610 307 b 808 583 796 567 796 567 b 904 652 827 606 860 630 b 969 670 931 666 947 670 b 1009 664 982 670 991 669 l 968 608 b 941 613 956 610 945 612 b 906 617 928 616 915 617 b 872 586 888 617 880 610 b 795 314 846 509 821 422 b 743 75 743 103 743 103 b 793 35 743 50 761 35 b 834 37 801 35 817 36 b 872 40 842 38 855 39 l 851 15 b 827 11 838 13 830 12 l 780 5 b 686 -11 765 3 706 -7 b 667 -13 679 -12 672 -13 b 643 13 654 -13 643 -2 b 656 71 643 27 648 48 b 728 338 658 76 670 122 b 751 427 740 382 748 412 b 761 471 755 442 758 456 b 494 57 596 237 527 130 l 445 19 b 407 468 443 99 442 108 b 342 223 390 398 353 263 b 274 75 318 141 306 116 b 101 -1 230 22 179 -1 b 58 0 91 -1 76 -1 z"},"N":{"ha":700,"x_min":40,"x_max":915,"o":"m 40 0 l 88 69 b 150 65 116 66 129 65 b 246 113 203 65 225 76 b 364 499 279 172 318 298 b 288 501 329 501 313 501 b 194 484 241 501 218 497 b 149 412 166 469 149 442 b 181 311 149 386 156 365 l 112 264 b 87 352 94 301 87 326 b 194 529 87 407 131 479 b 327 568 231 557 266 568 b 382 565 346 568 358 567 l 416 596 l 434 531 b 583 65 516 221 540 148 b 598 122 592 96 597 117 b 630 264 609 170 620 217 b 745 587 679 481 697 531 b 884 677 797 648 842 677 b 915 675 892 677 903 676 l 878 608 b 851 610 865 610 859 610 b 760 552 805 610 781 595 b 663 240 728 486 706 414 b 612 10 637 135 629 96 b 784 -136 663 -87 721 -136 b 886 -39 828 -136 856 -109 l 910 -128 b 778 -163 865 -154 829 -163 b 511 22 660 -163 572 -102 b 423 287 479 86 451 172 b 387 442 412 333 412 334 b 322 204 344 268 338 246 b 191 19 290 119 240 49 b 95 -3 165 3 138 -3 b 40 0 79 -3 66 -2 z"},"O":{"ha":600,"x_min":104,"x_max":652,"o":"m 487 591 b 652 397 594 591 652 523 b 540 102 652 275 613 172 b 274 -13 464 30 366 -13 b 104 183 163 -13 104 55 b 229 490 104 309 149 419 b 487 591 298 549 404 591 z m 430 552 b 186 222 292 552 186 408 b 332 27 186 99 240 27 b 517 147 406 27 474 71 b 570 366 550 205 570 289 b 430 552 570 483 518 552 z"},"P":{"ha":540,"x_min":37,"x_max":645,"o":"m 78 42 l 221 42 b 345 538 258 170 311 383 b 210 493 279 531 244 519 b 151 360 174 464 151 413 b 166 285 151 336 154 320 l 91 240 b 74 321 78 272 74 292 b 196 516 74 400 117 468 b 369 567 245 546 290 559 l 436 601 l 430 576 b 472 577 451 577 461 577 b 645 476 590 577 645 545 b 528 293 645 402 600 332 b 346 240 467 260 412 244 b 321 139 335 199 334 193 b 308 80 316 114 312 97 b 299 42 305 68 302 55 b 467 50 387 43 411 44 l 465 41 b 107 1 382 2 373 1 l 37 1 l 78 42 z m 422 546 l 356 279 b 391 275 372 276 379 275 b 558 459 487 275 558 353 b 461 548 558 517 524 548 b 422 546 453 548 437 547 z"},"Q":{"ha":600,"x_min":104,"x_max":851,"o":"m 802 -29 l 851 -78 b 636 -191 780 -153 708 -191 b 453 -107 579 -191 533 -170 b 338 -7 410 -73 377 -44 b 280 -13 312 -12 299 -13 b 104 187 164 -13 104 55 b 229 489 104 307 151 420 b 497 591 298 550 406 591 b 610 543 543 591 582 574 b 654 392 641 507 654 464 b 573 135 654 293 627 206 b 416 18 537 87 500 60 b 701 -142 550 -94 636 -142 b 802 -29 755 -142 792 -101 z m 371 55 l 393 36 b 522 152 458 64 490 92 b 572 364 552 208 572 293 b 430 551 572 481 519 551 b 186 218 294 551 186 403 b 312 29 186 106 237 29 b 371 55 332 29 343 34 z"},"R":{"ha":600,"x_min":38,"x_max":826,"o":"m 38 1 l 77 45 b 276 239 207 44 234 70 b 337 483 296 323 316 400 l 352 543 b 232 499 288 535 260 524 b 186 384 201 470 186 432 b 197 310 186 360 188 344 l 113 267 b 99 347 102 304 99 321 b 350 568 99 464 186 541 l 441 611 l 433 579 b 491 581 454 580 479 581 b 632 484 583 581 632 547 b 558 360 632 437 605 391 b 447 310 527 339 504 328 b 545 25 492 167 519 88 b 678 -124 587 -75 630 -124 b 777 -42 717 -124 745 -101 l 826 -103 b 680 -156 770 -144 736 -156 b 499 -61 601 -156 542 -125 b 387 261 458 0 430 81 b 362 295 381 289 376 295 b 211 45 330 167 324 158 l 242 44 l 300 43 b 343 42 300 43 321 43 l 269 4 b 97 0 239 2 149 0 b 38 1 91 0 91 0 z m 426 551 l 368 318 b 476 349 422 324 446 331 b 545 473 518 375 545 422 b 458 551 545 528 519 551 l 426 551 z"},"S":{"ha":460,"x_min":0,"x_max":517,"o":"m 44 102 l 60 113 b 97 25 68 69 76 48 b 211 -24 124 -5 168 -24 b 373 123 298 -24 373 44 b 287 250 373 169 355 196 b 208 373 228 296 208 327 b 428 586 208 473 325 586 b 517 504 481 586 511 558 l 451 457 b 383 539 440 521 425 539 b 275 418 324 539 275 484 b 360 301 275 375 287 358 b 450 181 435 243 450 222 b 147 -71 450 53 300 -71 b 0 -2 81 -71 35 -49 l 44 102 z"},"T":{"ha":500,"x_min":58,"x_max":718,"o":"m 160 0 l 195 39 b 335 215 280 43 299 68 l 416 541 b 326 546 352 546 348 546 b 210 529 270 546 236 541 b 135 407 161 506 135 464 b 158 315 135 379 139 363 l 83 266 b 58 361 65 301 58 328 b 363 584 58 489 188 584 b 560 576 398 584 414 583 b 623 574 591 575 613 574 b 705 649 659 574 664 579 l 718 634 b 640 526 694 536 687 526 b 488 537 619 526 618 526 l 410 224 b 291 47 393 148 368 112 b 337 45 312 46 329 45 b 499 55 392 45 454 49 l 497 47 b 160 0 416 2 401 0 z"},"U":{"ha":740,"x_min":116,"x_max":778,"o":"m 622 533 l 649 558 b 778 574 719 565 726 566 b 658 65 708 323 658 110 b 695 31 658 40 668 31 b 767 35 719 31 736 32 l 746 10 b 594 -14 674 -6 622 -14 b 566 8 575 -14 566 -6 b 574 58 566 17 567 21 b 334 -13 453 6 389 -13 b 224 109 268 -13 224 36 b 387 496 224 200 272 315 b 294 515 343 511 323 515 b 178 419 227 515 178 474 b 212 320 178 393 186 368 l 145 266 b 116 363 123 310 116 335 b 220 534 116 419 156 484 b 340 572 254 560 292 572 b 432 561 364 572 368 572 l 442 566 b 473 578 459 573 460 574 l 479 570 b 306 148 377 433 306 260 b 399 33 306 78 342 33 b 576 91 451 33 494 47 b 593 155 585 125 591 148 l 624 281 b 673 475 640 346 656 410 b 686 532 674 482 679 502 b 640 534 658 534 654 534 b 622 533 637 534 630 534 z"},"V":{"ha":640,"x_min":104,"x_max":809,"o":"m 424 539 l 357 80 b 631 367 538 256 577 297 b 722 570 689 442 722 516 b 687 645 722 604 713 623 b 748 685 710 665 721 673 b 800 668 772 683 780 680 b 809 621 807 649 809 639 b 725 424 809 566 781 501 b 447 120 683 368 603 280 b 339 4 382 51 375 45 b 265 -12 297 -6 293 -7 b 346 534 281 68 320 332 b 303 537 329 536 314 537 b 181 405 232 537 181 482 b 198 325 181 377 185 358 l 122 283 b 104 360 108 315 104 333 b 191 521 104 420 136 479 b 367 573 240 558 289 573 b 469 566 399 573 422 572 b 424 539 454 554 447 550 z"},"W":{"ha":880,"x_min":104,"x_max":1035,"o":"m 263 -17 l 277 65 b 330 387 278 71 292 157 b 351 527 339 441 341 458 b 228 515 278 526 252 524 b 171 430 191 502 171 472 b 204 332 171 396 180 368 l 129 285 b 104 375 112 314 104 341 b 246 551 104 454 160 523 b 488 565 282 563 294 563 b 436 533 469 547 457 540 b 362 112 412 413 373 193 b 657 550 437 214 611 472 l 715 573 b 701 319 706 434 704 389 l 695 178 b 690 90 695 167 693 136 b 905 381 812 233 865 304 b 953 541 937 443 953 496 b 916 636 953 582 943 608 b 980 677 941 657 952 664 b 1020 661 1003 670 1006 669 b 1035 595 1031 639 1035 623 b 780 152 1035 498 970 384 b 670 4 716 73 704 56 l 606 -17 b 628 444 615 74 626 324 b 328 3 520 280 475 214 l 263 -17 z"},"X":{"ha":560,"x_min":0,"x_max":671,"o":"m 0 0 l 49 75 b 79 73 63 73 69 73 b 333 298 159 73 164 78 b 291 477 322 359 308 416 b 237 524 281 511 266 524 b 160 511 232 524 206 520 l 183 540 b 338 577 277 566 323 577 b 358 556 350 577 355 571 l 394 374 b 495 500 451 444 459 454 b 615 580 542 560 572 580 b 671 559 637 580 651 575 l 626 488 b 582 503 608 499 597 503 b 478 429 550 503 523 483 b 400 335 441 383 430 370 l 409 290 b 463 79 436 160 447 117 b 538 36 476 50 500 36 b 606 41 547 36 570 38 l 589 18 l 558 12 b 509 3 533 7 516 4 b 452 -7 479 -2 459 -6 b 418 -13 438 -11 426 -13 b 386 52 402 -13 396 -1 l 343 258 b 242 128 301 204 274 170 b 127 12 185 54 158 26 b 45 -4 106 2 74 -4 b 0 0 33 -4 22 -3 z"},"Y":{"ha":560,"x_min":31,"x_max":763,"o":"m 31 -150 l 66 -76 b 139 -80 106 -79 122 -80 b 310 -7 226 -80 273 -60 b 379 128 337 31 360 77 b 398 255 392 165 398 204 b 254 519 398 418 343 519 b 145 394 193 519 145 464 b 165 293 145 363 149 341 l 89 245 b 68 336 75 276 68 306 b 323 576 68 450 202 576 b 461 363 408 576 461 494 b 450 253 461 331 458 306 b 723 608 582 529 643 608 b 763 592 740 608 748 605 l 735 519 b 685 531 712 528 701 531 b 601 473 654 531 631 515 b 458 202 574 434 562 411 b 255 -115 358 2 304 -83 b 77 -152 213 -143 169 -152 b 31 -150 57 -152 51 -152 z"},"Z":{"ha":620,"x_min":62,"x_max":675,"o":"m 581 227 l 656 272 b 675 186 670 236 675 215 b 639 101 675 152 669 137 b 616 72 637 98 627 86 b 567 14 586 34 580 26 b 497 -13 548 -4 525 -13 b 254 8 472 -13 379 -5 b 155 14 216 12 181 14 b 62 -18 117 14 95 6 l 62 19 b 105 58 85 39 100 53 l 162 114 l 213 164 l 552 503 b 436 493 504 495 484 493 b 334 500 399 493 378 494 b 307 502 324 501 314 502 b 201 372 276 502 271 496 l 184 397 b 250 541 206 446 238 516 b 294 579 266 574 272 579 b 378 571 303 579 303 579 b 555 556 486 561 545 556 b 654 597 592 556 619 567 l 655 568 l 578 490 b 310 219 484 397 400 312 b 172 76 266 174 210 116 l 204 81 l 223 81 l 240 81 b 374 72 275 81 292 80 b 516 64 437 66 477 64 b 613 143 582 64 613 90 b 581 227 613 171 613 171 z"},"a":{"ha":420,"x_min":87,"x_max":492,"o":"m 492 131 l 491 101 b 401 38 454 74 435 61 b 309 -13 330 -9 322 -13 b 293 8 299 -13 293 -6 b 308 97 293 21 297 46 b 128 -13 183 7 150 -13 b 87 67 103 -13 87 19 b 166 325 87 148 128 283 b 257 391 179 339 221 370 b 343 411 282 407 302 411 b 469 396 387 411 421 407 b 440 360 453 378 451 376 b 380 91 403 223 380 118 b 392 71 380 79 385 71 b 492 131 402 71 419 81 z m 316 138 b 325 172 321 155 324 167 b 342 248 331 198 336 223 b 370 352 343 253 350 280 b 285 365 337 360 303 365 b 205 289 251 365 229 344 b 164 114 179 231 164 165 b 190 64 164 82 173 64 b 262 98 203 64 229 77 b 316 138 263 99 281 112 z"},"b":{"ha":420,"x_min":87,"x_max":466,"o":"m 97 -17 l 87 -13 b 123 139 103 51 105 60 b 180 387 143 227 161 304 b 283 597 215 542 215 542 b 422 677 367 667 385 677 b 466 674 433 677 446 676 l 425 616 l 384 616 b 300 560 338 616 319 603 b 258 410 280 515 278 509 b 239 325 247 360 247 360 b 400 411 339 396 366 411 b 459 335 436 411 459 381 b 403 131 459 276 435 189 b 342 66 388 104 369 83 b 291 37 336 62 336 62 b 197 -5 229 -2 223 -5 b 129 10 178 -5 157 -1 l 97 -17 z m 229 284 l 176 71 b 242 52 203 57 222 52 b 348 152 286 52 321 85 b 377 295 365 195 377 255 b 344 344 377 326 364 344 b 229 284 321 344 286 326 z"},"c":{"ha":340,"x_min":87,"x_max":383,"o":"m 383 127 l 381 95 b 160 -13 288 26 208 -13 b 87 79 113 -13 87 20 b 136 280 87 141 108 226 b 249 383 158 321 174 336 b 314 411 286 407 295 411 b 371 342 349 411 371 385 b 370 330 371 340 371 335 l 312 296 b 270 359 307 340 294 359 b 195 279 241 359 216 332 b 164 120 176 232 164 169 b 221 44 164 72 185 44 b 383 127 253 44 307 72 z"},"d":{"ha":440,"x_min":87,"x_max":629,"o":"m 497 131 l 493 100 b 307 -13 410 40 323 -13 b 285 18 292 -13 285 -2 b 293 90 285 37 288 63 b 125 -13 190 15 144 -13 b 87 64 107 -13 87 26 b 166 313 87 133 132 274 b 323 411 206 357 292 411 b 364 405 332 411 346 409 b 372 437 368 419 371 433 b 450 594 398 540 401 547 b 537 660 478 620 512 646 b 597 677 559 673 573 677 b 629 673 607 677 614 676 l 594 617 b 548 625 571 623 562 625 b 468 542 512 625 490 602 b 363 85 446 480 363 118 b 377 59 363 70 369 59 b 422 81 382 59 401 68 b 469 113 427 84 444 96 l 497 131 z m 301 127 l 348 337 b 296 364 328 357 315 364 b 177 213 245 364 205 314 b 159 98 165 168 159 131 b 180 54 159 68 166 54 b 301 127 194 54 216 67 z"},"e":{"ha":340,"x_min":87,"x_max":380,"o":"m 380 137 l 379 108 b 169 -13 304 31 228 -13 b 87 83 118 -13 87 24 b 159 320 87 164 121 274 b 251 393 179 344 213 371 b 312 411 275 406 290 411 b 369 355 348 411 369 390 b 294 236 369 310 349 277 b 161 143 235 192 207 172 b 166 87 161 114 162 103 b 219 44 173 61 193 44 b 380 137 257 44 300 69 z m 164 179 b 297 328 268 246 297 278 b 270 369 297 353 286 369 b 164 179 226 369 181 287 z"},"f":{"ha":320,"x_min":-99,"x_max":541,"o":"m -74 -208 l -54 -179 b -1 -184 -28 -183 -16 -184 b 167 136 84 -184 107 -140 b 208 311 186 224 192 250 b 171 310 188 310 177 310 l 101 311 l 76 311 b 96 322 85 316 93 320 b 118 334 105 326 107 328 b 132 343 120 335 126 339 b 147 342 140 342 145 342 l 196 344 b 216 343 201 344 206 344 b 324 593 255 510 268 538 b 493 680 392 659 432 680 b 541 674 513 680 521 679 l 495 620 b 428 628 460 626 446 628 b 289 343 368 628 354 598 b 347 344 316 344 325 344 b 411 343 371 344 382 344 l 369 311 b 350 312 359 312 353 312 l 298 310 b 281 311 294 310 290 310 b 222 87 279 304 260 230 b 132 -132 199 -5 163 -90 b 25 -232 105 -167 54 -216 b -50 -246 9 -241 -17 -246 b -99 -242 -68 -246 -77 -245 b -74 -208 -91 -230 -82 -219 z"},"g":{"ha":400,"x_min":-78,"x_max":481,"o":"m 397 219 l 347 -6 b 273 -163 326 -105 316 -126 b 42 -247 206 -221 134 -247 b -78 -189 -35 -247 -78 -226 b -5 -84 -78 -161 -55 -128 b 110 15 31 -53 49 -38 b 88 80 94 37 88 55 b 154 301 88 142 124 261 b 257 386 175 328 209 357 b 365 408 286 404 304 407 b 481 410 463 410 476 410 b 430 354 449 359 448 359 l 425 332 b 410 276 420 314 415 295 b 397 219 406 260 401 241 z m 266 -55 l 309 134 b 4 -145 32 -79 4 -104 b 104 -195 4 -178 39 -195 b 226 -157 163 -195 204 -183 b 266 -55 244 -138 253 -116 z m 190 76 l 216 95 b 285 147 238 112 261 130 b 318 170 298 156 301 159 b 359 305 340 254 351 292 b 415 355 368 320 373 324 l 383 355 b 243 341 283 355 261 353 b 188 241 220 327 206 301 b 165 134 170 182 165 157 b 190 76 165 110 172 94 z"},"h":{"ha":440,"x_min":75,"x_max":506,"o":"m 75 -9 l 171 404 b 262 599 202 536 210 553 b 418 678 335 663 364 678 b 460 673 434 678 442 677 l 417 612 b 357 621 378 620 370 621 b 295 580 330 621 309 608 b 248 426 282 555 272 524 l 214 292 b 429 411 342 375 407 411 b 450 394 442 411 450 404 b 424 291 450 388 450 388 b 379 97 384 144 379 124 b 394 71 379 81 385 71 b 506 128 407 71 423 79 l 499 99 b 317 -15 445 59 372 13 b 302 28 306 4 302 15 b 345 233 302 55 316 120 b 363 319 359 286 363 305 b 352 334 363 328 358 334 b 277 298 343 334 343 334 b 229 268 273 296 255 285 b 205 253 224 265 215 260 l 146 20 l 75 -9 z"},"i":{"ha":240,"x_min":81,"x_max":311,"o":"m 273 616 l 279 603 b 294 571 287 583 288 583 b 307 548 302 558 304 554 b 242 494 273 522 270 519 b 204 564 220 526 211 543 b 273 616 222 576 245 594 z m 311 116 l 307 88 b 279 71 295 81 288 76 b 222 34 260 58 241 46 b 125 -13 169 0 142 -13 b 101 27 110 -13 101 3 b 148 227 101 53 101 53 b 166 312 163 284 166 298 b 154 329 166 323 162 329 b 81 295 145 329 142 328 l 83 323 b 241 411 165 378 224 411 b 253 401 248 411 253 407 b 216 241 253 393 253 393 b 183 92 183 109 183 109 b 201 64 183 75 190 64 b 294 107 213 64 225 69 l 311 116 z"},"j":{"ha":220,"x_min":-133,"x_max":303,"o":"m 238 494 b 200 564 218 521 206 543 b 269 616 218 577 241 594 b 274 603 270 614 273 607 b 303 548 280 591 289 573 b 292 539 299 545 295 542 b 238 494 268 521 265 519 z m -133 -241 l -86 -181 b -32 -185 -52 -184 -45 -185 b 116 105 37 -185 49 -161 b 163 317 138 193 163 305 b 151 329 163 323 158 329 b 115 313 143 329 138 326 b 80 294 102 305 96 302 l 82 323 l 109 340 b 240 411 210 403 225 411 b 255 399 249 411 255 406 b 190 127 255 388 245 344 b 41 -185 136 -87 131 -96 b -85 -247 -10 -235 -35 -247 b -133 -241 -102 -247 -112 -246 z"},"k":{"ha":440,"x_min":87,"x_max":655,"o":"m 87 -11 l 176 380 b 218 526 189 438 208 504 b 340 644 231 555 276 599 b 431 675 372 667 395 675 b 460 672 441 675 447 674 l 420 614 b 385 618 402 617 394 618 b 307 575 351 618 325 604 b 247 383 290 547 279 515 l 209 230 l 338 345 b 381 386 349 355 350 356 b 455 423 411 414 428 423 b 511 403 477 423 491 418 l 460 327 b 415 356 444 348 432 356 b 345 314 396 356 385 349 l 278 253 l 307 191 b 441 -68 414 -36 414 -36 b 532 -121 472 -105 499 -121 b 635 -46 574 -121 603 -100 l 655 -118 b 546 -153 624 -143 592 -153 b 388 -99 493 -153 431 -132 b 278 76 347 -67 321 -26 b 222 206 246 151 242 160 l 199 192 l 160 14 b 138 7 150 11 141 8 b 111 -2 127 3 117 0 b 87 -11 108 -3 98 -7 z"},"l":{"ha":240,"x_min":87,"x_max":434,"o":"m 307 129 l 307 107 b 129 -13 167 6 135 -16 l 126 -13 l 120 -13 b 87 48 104 -13 87 17 b 89 66 87 54 88 60 l 161 379 b 201 528 171 423 193 504 b 269 619 214 564 225 580 b 389 678 318 663 349 678 b 434 672 403 678 413 677 l 391 619 b 342 626 367 625 357 626 b 250 461 298 626 289 609 b 168 108 213 320 168 126 l 168 99 l 168 90 b 186 64 168 76 176 64 b 243 90 197 64 214 72 b 307 129 286 117 286 117 z"},"m":{"ha":620,"x_min":81,"x_max":693,"o":"m 92 -10 l 101 25 b 126 123 109 58 117 91 b 169 310 166 282 169 295 b 155 329 169 321 163 329 b 81 299 143 329 134 326 l 88 327 b 172 377 106 339 106 339 b 243 411 222 405 233 411 b 258 397 252 411 258 406 b 237 299 258 390 253 367 b 436 411 381 390 419 411 b 449 400 444 411 449 407 b 442 364 449 396 446 379 b 429 307 433 325 433 325 b 631 411 551 379 613 411 b 647 396 642 411 647 406 b 609 246 647 380 641 357 b 576 96 588 172 576 119 b 594 70 576 80 583 70 b 693 122 608 70 608 70 l 692 99 b 523 -10 637 55 581 19 b 499 35 504 3 499 14 b 519 145 499 58 504 83 b 555 315 546 248 555 293 b 542 334 555 327 551 334 b 419 267 530 334 476 304 l 357 17 l 281 -10 b 361 307 323 126 361 277 b 348 329 361 321 356 329 b 227 260 335 329 292 305 l 163 17 l 92 -10 z"},"n":{"ha":460,"x_min":81,"x_max":520,"o":"m 164 19 l 89 -10 b 103 44 96 18 101 37 l 126 125 b 170 320 152 218 170 298 b 158 334 170 328 165 334 b 81 304 149 334 145 333 l 87 330 b 244 411 165 376 233 411 b 257 398 252 411 257 406 b 233 294 257 390 243 329 b 311 343 245 302 271 318 b 444 411 419 409 422 411 b 463 394 456 411 463 405 b 438 299 463 388 463 388 b 390 96 394 140 390 123 b 406 69 390 79 396 69 b 520 128 416 69 423 72 l 513 100 b 328 -16 443 48 373 4 b 313 29 317 3 313 15 b 339 154 313 48 317 66 b 376 321 369 276 376 305 b 366 334 376 329 372 334 b 248 270 352 334 341 328 l 223 254 l 164 19 z"},"o":{"ha":400,"x_min":87,"x_max":449,"o":"m 359 411 b 449 319 412 411 449 373 b 377 97 449 250 417 152 b 276 21 359 74 326 49 b 174 -13 231 -3 202 -13 b 87 86 121 -13 87 26 b 196 338 87 186 132 290 b 359 411 255 382 319 411 z m 307 364 b 164 128 237 364 164 244 b 231 34 164 71 190 34 b 334 122 269 34 305 65 b 372 265 358 171 372 222 b 307 364 372 326 347 364 z"},"p":{"ha":440,"x_min":-8,"x_max":482,"o":"m 22 -213 l 58 -211 b 174 297 115 4 174 261 b 155 325 174 315 167 325 b 124 315 147 325 143 324 b 83 298 104 307 90 301 l 89 324 b 254 411 163 368 244 411 b 268 398 261 411 268 404 b 247 307 268 396 261 366 b 329 366 258 314 285 334 b 428 411 370 396 404 411 b 482 332 461 411 482 380 b 429 132 482 275 461 197 b 368 62 414 103 402 89 b 224 -8 290 -3 279 -8 b 176 -3 207 -8 196 -7 l 165 -46 b 151 -110 160 -68 156 -89 b 128 -216 147 -126 141 -155 l 240 -222 l 209 -247 b 162 -248 184 -248 170 -248 l 98 -247 l 26 -246 b -8 -245 22 -246 10 -246 l 22 -213 z m 200 98 l 193 66 b 269 44 217 52 244 44 b 371 133 310 44 344 73 b 410 289 396 187 410 244 b 377 344 410 323 397 344 b 238 267 351 344 319 327 b 230 231 234 249 231 236 l 215 166 l 200 98 z"},"q":{"ha":400,"x_min":87,"x_max":485,"o":"m 163 -211 l 183 -211 l 208 -211 b 232 -212 213 -211 222 -211 b 307 96 280 -17 305 86 b 274 73 296 89 281 78 b 132 -13 192 14 147 -13 b 87 68 111 -13 87 30 b 167 321 87 149 130 285 b 279 400 197 350 254 390 b 366 411 296 406 333 411 b 390 410 370 411 380 411 b 461 479 415 431 434 450 l 471 476 l 451 410 b 461 408 455 409 459 408 l 474 404 b 485 401 475 404 480 402 l 438 357 l 417 280 b 364 52 400 204 382 128 l 320 -136 b 303 -217 317 -147 312 -175 l 401 -223 l 370 -247 b 300 -249 339 -248 313 -249 b 130 -244 246 -249 181 -247 l 163 -211 z m 317 137 l 370 351 b 311 355 345 354 333 355 b 190 270 234 355 213 341 b 159 117 169 206 159 156 b 190 64 159 87 172 64 b 317 137 203 64 220 74 z"},"r":{"ha":300,"x_min":81,"x_max":409,"o":"m 90 -10 l 150 209 b 172 313 162 253 172 299 b 153 334 172 327 166 334 b 81 305 140 334 139 333 l 84 332 b 246 411 145 368 233 411 b 259 400 253 411 259 406 l 247 340 b 266 354 253 344 260 349 b 306 383 280 363 293 373 b 372 411 333 402 353 411 b 409 403 382 411 391 409 l 379 308 b 326 339 361 331 348 339 b 242 304 299 339 276 330 l 167 19 l 90 -10 z"},"s":{"ha":320,"x_min":41,"x_max":377,"o":"m 43 83 b 61 95 51 88 60 95 b 87 111 70 101 79 106 b 110 128 91 114 99 119 b 120 63 111 93 113 78 b 169 29 130 41 147 29 b 254 107 208 29 254 71 b 197 176 254 132 247 141 b 143 258 159 203 143 227 b 310 411 143 325 237 411 b 377 377 338 411 357 401 b 330 325 364 358 364 358 b 268 364 309 353 291 364 b 205 300 234 364 205 334 b 253 233 205 274 219 255 b 316 153 310 198 316 190 b 221 18 316 103 281 52 b 115 -13 189 -1 147 -13 b 41 60 71 -13 41 16 b 43 83 41 66 42 74 z"},"t":{"ha":320,"x_min":96,"x_max":392,"o":"m 363 126 l 361 101 b 175 -13 265 28 197 -13 b 135 54 156 -13 135 22 b 178 263 135 86 135 86 l 188 307 l 166 307 l 120 307 l 96 307 b 111 318 104 312 109 317 b 130 333 121 326 127 331 b 140 339 131 333 135 336 b 155 340 148 340 153 340 l 179 340 b 197 341 182 340 188 340 l 205 377 l 216 425 l 225 466 b 239 472 231 468 235 470 b 262 483 247 476 255 479 b 287 494 273 488 281 492 l 304 503 l 298 477 b 274 386 284 423 277 396 b 264 341 271 371 269 364 l 392 341 l 354 312 b 255 307 320 310 289 308 b 248 279 253 298 249 282 b 235 223 244 260 240 241 b 212 111 213 128 212 125 b 241 64 212 89 228 64 b 363 126 255 64 287 80 z"},"u":{"ha":460,"x_min":82,"x_max":518,"o":"m 330 132 l 340 172 b 389 373 366 281 382 348 b 409 384 400 379 406 382 b 446 401 422 389 434 395 b 472 415 450 403 459 408 b 392 88 428 287 392 139 b 403 64 392 71 396 64 b 518 124 414 64 447 82 l 511 94 b 328 -13 442 42 348 -13 b 310 10 317 -13 310 -4 b 324 96 310 28 315 62 b 221 29 299 79 299 79 b 138 -13 170 -4 153 -13 b 110 36 122 -13 110 8 b 141 186 110 65 116 92 b 169 310 160 257 169 296 b 155 329 169 322 163 329 b 82 300 143 329 125 322 l 89 327 b 244 411 162 372 234 411 b 256 398 251 411 256 406 b 251 371 256 392 254 382 b 233 301 249 364 242 339 b 212 219 232 295 222 257 b 187 92 195 155 187 115 b 206 59 187 73 195 59 b 330 132 219 59 254 80 z"},"v":{"ha":440,"x_min":87,"x_max":510,"o":"m 104 215 l 87 236 b 136 365 107 308 123 349 b 171 376 142 373 151 376 b 220 374 178 376 195 375 b 276 372 251 372 263 372 b 329 389 307 372 318 375 l 339 389 b 340 378 340 384 340 380 l 340 371 b 254 255 294 318 274 291 b 210 104 226 205 210 150 b 250 44 210 70 227 44 b 381 158 287 44 342 92 b 433 340 415 216 433 279 b 417 410 433 368 429 383 b 484 437 449 426 460 430 b 510 383 503 420 510 407 b 444 188 510 333 484 255 b 192 -13 375 70 271 -13 b 138 61 159 -13 138 15 b 184 215 138 110 155 167 b 273 324 198 238 214 258 b 177 316 248 318 233 317 b 104 215 140 314 133 305 z"},"w":{"ha":680,"x_min":87,"x_max":757,"o":"m 104 208 l 87 232 b 145 367 110 306 130 352 b 179 377 151 374 162 377 b 206 376 185 377 196 377 b 320 374 238 375 292 374 b 361 388 337 374 344 376 l 372 388 b 373 380 373 384 373 382 l 373 370 b 270 243 317 314 294 286 b 225 93 242 192 225 136 b 252 49 225 65 235 49 b 392 162 289 49 356 103 b 443 289 411 193 419 213 b 465 362 456 331 463 355 b 539 383 501 371 512 374 b 458 90 472 184 458 133 b 492 44 458 62 471 44 b 609 140 523 44 573 86 b 675 348 650 204 675 282 b 662 418 675 376 672 392 b 732 444 698 434 707 438 b 757 389 749 433 757 416 b 435 -13 757 231 561 -13 b 381 44 400 -13 381 7 b 396 123 381 70 385 90 b 202 -13 313 29 254 -13 b 148 48 170 -13 148 12 b 210 222 148 100 172 167 b 299 326 217 233 247 267 b 253 318 281 319 275 318 b 227 319 244 318 235 318 l 194 320 b 135 282 169 320 151 309 b 104 208 128 270 123 257 z"},"x":{"ha":420,"x_min":70,"x_max":583,"o":"m 103 -25 l 70 27 b 122 115 88 78 96 92 b 194 171 141 131 142 132 b 231 200 211 184 223 194 l 253 218 b 193 349 238 323 226 349 b 108 307 173 349 168 347 l 110 334 b 239 411 179 394 208 411 b 294 355 271 411 285 396 b 307 267 297 341 303 304 b 377 334 342 300 344 302 b 448 401 416 372 420 376 b 486 411 465 409 473 411 b 521 398 499 411 506 408 l 499 328 b 457 339 478 337 468 339 b 312 237 430 339 396 315 l 318 193 b 369 -64 348 -8 348 -9 b 454 -133 384 -105 419 -133 b 544 -65 490 -133 517 -113 l 583 -111 b 460 -160 550 -146 515 -160 b 289 -51 376 -160 311 -118 b 257 188 274 -5 269 32 b 120 -25 184 129 141 63 b 112 -27 117 -26 114 -27 b 103 -25 112 -27 109 -26 z"},"y":{"ha":400,"x_min":11,"x_max":473,"o":"m 11 -241 l 51 -173 b 162 -191 110 -187 132 -191 b 266 -141 218 -191 249 -176 b 313 46 278 -115 283 -97 l 324 99 b 196 15 282 69 282 69 b 136 -13 162 -6 148 -13 b 101 43 116 -13 101 10 b 130 178 101 70 105 87 b 161 314 154 267 161 296 b 146 329 161 324 156 329 b 77 301 135 329 127 326 l 80 328 b 239 411 165 378 228 411 b 250 399 245 411 250 406 b 226 292 250 392 250 392 b 183 96 191 160 183 124 b 204 64 183 77 192 64 b 327 129 222 64 227 67 l 338 172 l 358 254 l 379 336 l 388 372 b 410 383 395 376 401 379 l 445 400 b 473 415 449 402 460 408 b 385 68 439 302 420 228 b 288 -168 350 -95 346 -105 b 121 -248 230 -229 191 -248 b 11 -241 85 -248 43 -245 z"},"z":{"ha":440,"x_min":46,"x_max":475,"o":"m 46 37 l 46 43 b 375 342 174 155 285 255 b 338 338 356 339 353 338 l 313 337 l 293 336 b 208 320 233 336 224 334 b 187 286 202 315 195 304 b 170 250 180 272 174 260 l 152 269 b 230 399 200 396 202 399 l 238 399 b 375 396 265 398 347 396 b 475 426 427 396 434 398 l 475 422 b 474 402 475 421 475 415 l 438 365 b 365 294 414 342 389 318 l 294 224 b 168 105 233 168 191 128 b 348 44 286 53 313 44 b 406 101 381 44 406 69 b 395 142 406 113 404 122 b 426 163 411 154 413 155 b 454 181 436 169 445 175 b 468 136 465 159 468 149 b 412 48 468 111 453 88 b 304 -13 364 1 339 -13 b 196 13 279 -13 250 -6 b 129 37 165 24 135 35 b 97 47 124 38 111 43 b 49 18 75 34 67 30 b 46 37 47 26 46 31 z"},"&":{"ha":780,"x_min":121,"x_max":855,"o":"m 836 499 l 855 477 b 795 332 840 412 813 348 b 692 316 782 320 769 318 b 589 116 662 208 644 173 b 299 -17 505 28 406 -17 b 121 117 186 -17 121 32 b 170 289 121 168 139 233 b 264 384 190 325 214 350 b 353 421 301 410 328 421 b 417 367 385 421 405 404 b 499 468 479 403 499 427 b 487 515 499 482 496 493 l 558 557 b 576 511 572 539 576 528 b 500 393 576 471 553 435 b 328 282 467 368 452 358 b 234 221 249 232 249 232 b 198 153 208 201 198 182 b 354 35 198 82 260 35 b 563 141 443 35 521 74 b 624 316 591 184 607 231 b 594 318 612 317 599 318 b 446 160 520 318 485 280 l 423 166 b 647 379 488 378 496 385 b 710 412 673 394 683 400 l 702 379 b 802 406 785 382 788 383 b 836 499 812 423 828 467 z m 200 238 l 348 324 b 305 374 341 359 328 374 b 232 320 281 374 253 353 b 200 238 219 299 214 286 z"},"-":{"ha":280,"x_min":115,"x_max":300,"o":"m 124 173 l 115 173 b 163 236 132 200 149 222 b 209 237 186 237 195 237 l 291 236 l 300 236 b 255 173 284 217 269 196 b 212 175 231 175 221 175 l 124 173 z"},"+":{"ha":520,"x_min":103,"x_max":513,"o":"m 335 192 l 335 14 l 281 14 l 281 192 l 103 192 l 103 246 l 281 246 l 281 424 l 335 424 l 335 246 l 513 246 l 513 192 l 335 192 z"},".":{"ha":220,"x_min":107,"x_max":228,"o":"m 107 68 b 143 96 130 86 136 91 b 167 116 151 103 159 110 b 181 128 173 121 178 125 b 205 88 193 107 198 99 b 228 54 206 87 216 71 b 154 -9 201 26 192 19 b 107 68 135 14 115 46 z"},",":{"ha":220,"x_min":30,"x_max":215,"o":"m 57 -98 l 30 -87 b 143 151 106 -19 134 39 b 215 173 178 161 179 162 b 57 -98 192 33 174 3 z"},"!":{"ha":280,"x_min":109,"x_max":347,"o":"m 109 68 b 183 128 125 81 150 101 b 230 54 196 105 212 80 b 156 -9 202 25 193 18 b 109 68 137 14 118 45 z m 161 156 l 178 227 b 224 412 193 286 207 344 b 258 545 235 456 240 475 l 285 558 b 320 574 296 563 308 569 b 347 587 329 579 338 583 b 264 335 324 518 324 518 b 236 248 255 306 246 277 l 216 189 b 161 156 183 168 182 168 z"},"?":{"ha":380,"x_min":130,"x_max":497,"o":"m 130 68 b 204 128 146 81 171 101 b 251 54 219 103 235 78 b 177 -9 223 25 213 17 b 130 68 158 14 139 45 z m 219 175 l 185 164 b 202 325 191 237 193 252 l 220 340 b 266 334 241 335 252 334 b 375 382 313 334 346 349 b 415 484 400 412 415 449 b 359 550 415 523 393 550 b 247 464 316 550 277 520 b 226 525 237 492 233 501 b 379 582 271 566 314 582 b 497 489 453 582 497 547 b 401 325 497 423 459 358 b 275 292 364 303 345 298 b 219 175 242 293 226 259 z"},"'":{"ha":160,"x_min":170,"x_max":259,"o":"m 170 406 l 218 591 l 259 591 l 199 417 l 170 406 z"},"\\"":{"ha":220,"x_min":170,"x_max":333,"o":"m 170 406 l 218 591 l 259 591 l 199 417 l 170 406 z m 244 406 l 292 591 l 333 591 l 273 417 l 244 406 z"}," ":{"ha":220,"x_min":0,"x_max":0,"o":""}}`),e4="Calligraphic Script",t4=677,n4=-323,i4=-95,s4=50,r4={yMin:-300,xMin:-145,yMax:947,xMax:1148},a4=1e3,o4={familyName:"Calligraphic Script"},l4={glyphs:Qm,familyName:e4,ascender:t4,descender:n4,underlinePosition:i4,underlineThickness:s4,boundingBox:r4,resolution:a4,original_font_information:o4},qr=new xm,bh={serif:qr.parse(Dm),bookman:qr.parse(Gm),sans:qr.parse(Jm),script:qr.parse(l4)},c4=[{id:"serif",name:"Classic Serif",description:"Timeless Palatino-style jewelry serif."},{id:"bookman",name:"Signet Bookman",description:"Bold vintage serif with thick, sand-cast-friendly strokes."},{id:"sans",name:"Modern Sans",description:"Clean contemporary geometric block lettering."},{id:"script",name:"Calligraphic Script",description:"Flowing cursive initial style."}];function h4(i="serif"){return bh[i]||bh.serif}function xu({text:i="A",fontId:e="serif",targetHeightMm:t=24,maxWidthMm:n=null,thicknessMm:s=3.2,bevelMm:r=.35,draftDeg:a=4,curveSegments:o=10}){const c=String(i||"").trim().slice(0,4);if(!c)return null;const h=h4(e),l=new Sm(c,{font:h,size:100,depth:10,curveSegments:o,bevelEnabled:!1});l.computeBoundingBox();const u=l.boundingBox,d=Math.max(.001,u.max.x-u.min.x),f=Math.max(.001,u.max.y-u.min.y);l.dispose();let m=t/f;n&&d*m>n&&(m=n/d);const g=100*m,b=Math.min(r,s*.42),p=Math.tan(Math.max(1,a)*Math.PI/180)*(s*.55),M=Math.min(b*.85+p*.35,g*.045,.55),v=Math.max(.25,s-b),_=h.generateShapes(c,g);if(!_||_.length===0)return null;const A=new _a(_,{depth:v,curveSegments:o,bevelEnabled:b>.05&&M>.02,bevelThickness:b,bevelSize:M,bevelOffset:-M,bevelSegments:3}),w=A.getAttribute("position");for(let I=0;I<w.count;I++)w.getZ(I)<0&&w.setZ(I,0);w.needsUpdate=!0,A.computeBoundingBox();const P=A.boundingBox,x=.5*(P.min.x+P.max.x),E=.5*(P.min.y+P.max.y);return A.translate(-x,-E,-P.min.z),A.computeBoundingBox(),A.computeBoundingSphere(),A.computeVertexNormals(),A}function u4(i){const e=i.getAttribute("position"),t=i.getIndex(),n=Math.floor(t?t.count/3:e.count/3),s=new L,r=new L,a=new L,o=new L,c=new L,h=new L;let l=0,u=0,d=0;for(let f=0;f<n;f++){const m=t?t.getX(f*3):f*3,g=t?t.getX(f*3+1):f*3+1,b=t?t.getX(f*3+2):f*3+2;s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,b),o.subVectors(r,s),c.subVectors(a,s),h.crossVectors(o,c);const p=Math.abs(.5*h.z);if(p<1e-6)continue;const M=(s.x+r.x+a.x)/3,v=(s.y+r.y+a.y)/3;l+=p,u+=M*p,d+=v*p}if(l<1e-5){i.computeBoundingBox();const f=i.boundingBox;return{x:.5*(f.min.x+f.max.x),y:.5*(f.min.y+f.max.y)}}return{x:u/l,y:d/l}}function Xt(i,e,t){return Math.max(e,Math.min(t,i))}function gr(i=0){return 1/(1-Xt((Number(i)||0)/100,0,.25))}function cn(i){if(!i)return 0;const e=i.getAttribute("position");if(!e)return 0;const t=i.getIndex(),n=Math.floor(t?t.count/3:e.count/3);let s=0;const r=new L,a=new L,o=new L,c=new L;for(let h=0;h<n;h++){const l=t?t.getX(h*3):h*3,u=t?t.getX(h*3+1):h*3+1,d=t?t.getX(h*3+2):h*3+2;r.fromBufferAttribute(e,l),a.fromBufferAttribute(e,u),o.fromBufferAttribute(e,d),c.crossVectors(a,o),s+=r.dot(c)}return Math.abs(s/6)/1e3}function sn(i,e,t){const n=Xt((t-i)/(e-i),0,1);return n*n*(3-2*n)}function co(i,e,t){if(t<=1e-6)return Math.min(i,e);const n=Xt(.5+.5*(e-i)/t,0,1);return e*(1-n)+i*n-t*n*(1-n)}function d4({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:s,comfortFitMm:r=.35,draftAngleDeg:a,halfOnly:o,profileSamples:c}){const h=n/2,l=Math.max(0,(t-.55)*.45),u=Math.tan(a*Math.PI/180),d=Math.min(h*u,l),f=Xt(s,.05,Math.min(h*.48,t*.48)),m=Xt(r,0,Math.min(t*.42,1.15));function g(M){const v=Xt(Math.abs(M),0,1),_=v*h,A=v*d,w=.05*sn(.86,1,v),P=m*Math.pow(v,1.9);let x=e+P+w+A*.48,E=e+t-A;if(i==="comfort"){const I=Math.sqrt(Math.max(0,1-v*v*.94)),T=e+t*.38,F=t*.62;E=T+F*I-A*.45}else if(i==="halfround"){const I=Math.sqrt(Math.max(0,1-v*v*.96));E=e+t*.26+t*.74*I-A*.35}else if(i==="tapered"){const I=Math.sqrt(Math.max(0,1-v*v*.88));E=e+t*.44+t*.56*I-A*.4}else if(i==="beveled"){const I=1-Xt(Math.max(f*1.8,t*.42)/h,.12,.45),T=Math.min(t*.36,(1-I)*h*.9);if(v>I){const F=(v-I)/Math.max(1e-5,1-I);E=e+t-T*F-A*.7}else E=e+t-A*.7}else if(i==="knife"){const T=(Math.sqrt(v*v+.015)-Math.sqrt(.015))/(Math.sqrt(1.015)-Math.sqrt(.015)),F=t*.34,z=t*.66;E=e+F+z*(1-T)-A*.25}else if(i==="cathedral"){const I=Math.sqrt(Math.max(0,1-v*v*.92)),T=1-Math.pow(v,1.45),F=.55*I+.45*T;E=e+t*.32+t*.68*F-A*.35}else{const I=Xt(f/h,.02,.42),T=sn(1-I,1,v),F=f*.65*(1-Math.sqrt(Math.max(0,1-T*T)));E=e+t-F-A}if(E<x+.35){const I=.5*(x+E);x=I-.175,E=I+.175}return{rIn:x,rOut:E,zAbs:_}}const b=[],p=Math.max(8,Math.floor(c/2));if(o){for(let w=0;w<=p;w++){const P=w/p,{rOut:x,zAbs:E}=g(P);b.push([x,E])}const M=g(1),v=4;for(let w=1;w<v;w++){const P=w/v,x=M.rOut*(1-P)+M.rIn*P,E=Math.sin(P*Math.PI)*Math.min(f*.35,.25);b.push([x,h+E])}for(let w=p;w>=0;w--){const P=w/p,{rIn:x,zAbs:E}=g(P);b.push([x,E])}const _=g(0),A=3;for(let w=1;w<A;w++){const P=w/A,x=_.rIn*(1-P)+_.rOut*P;b.push([x,0])}}else{for(let _=-p;_<=p;_++){const A=_/p,{rOut:w,zAbs:P}=g(A);b.push([w,Math.sign(A)*P])}const M=g(1),v=4;for(let _=1;_<v;_++){const A=_/v,w=M.rOut*(1-A)+M.rIn*A,P=Math.sin(A*Math.PI)*Math.min(f*.35,.25);b.push([w,h+P])}for(let _=p;_>=-p;_--){const A=_/p,{rIn:w,zAbs:P}=g(A);b.push([w,Math.sign(A)*P])}for(let _=1;_<v;_++){const A=_/v,w=M.rIn*(1-A)+M.rOut*A,P=Math.sin(A*Math.PI)*Math.min(f*.35,.25);b.push([w,-(h+P)])}}return b}function f4(i,e,t,n){const s=Math.abs(e),r=Math.abs(t);if(i==="round"){const c=Math.max(1e-4,n*.94);return Math.hypot(s/c,r/c)}if(i==="cushion"){const c=Math.max(1e-4,n*.96),h=Math.max(1e-4,n*.94);return Math.pow(Math.pow(s/c,3.6)+Math.pow(r/h,3.6),1/3.6)}if(i==="square"){const c=Math.max(1e-4,n*.94),h=Math.max(1e-4,n*.94);return Math.pow(Math.pow(s/c,10)+Math.pow(r/h,10),.1)}if(i==="rectangle"){const c=Math.max(1e-4,n*1.28),h=Math.max(1e-4,n*.78);return Math.pow(Math.pow(s/c,10)+Math.pow(r/h,10),.1)}if(i==="octagon"){const c=Math.max(1e-4,n*1.02),h=Math.max(1e-4,n*.95),l=s/c,u=r/h,d=(l+u)/Math.SQRT2,f=14;return Math.pow(Math.pow(l,f)+Math.pow(u,f)+Math.pow(d,f),1/f)}const a=Math.max(1e-4,n*1.15),o=Math.max(1e-4,n*.94);return Math.hypot(s/a,r/o)}function Xs(i,e,t=null){const{profile:n="comfort",innerDiameterMm:s=18.14,bandWidthMm:r=5,wallThicknessMm:a=2.2,edgeRoundingMm:o=.5,comfortFitMm:c=.35,bottomTaperPct:h=0,draftAngleDeg:l=2.5,signetFaceWidthMm:u=12,signetTopThicknessMm:d=4.2,signetShape:f="oval",radialSegments:m=128,profileSamples:g=24}=i,b=s/2,p=n==="signet",M=n==="cathedral",v=n==="tapered",_=Array.isArray(t),A=p?f==="flattop"?"flat":"comfort":n,w=[],P=p?Math.max(m,192):M?Math.max(m,160):m,x=_?t[0]:0,E=_?t[1]:Math.PI*2,I=_?Math.max(32,Math.round(P*Math.abs(E-x)/(Math.PI*2))):P,T=_?I+1:P,F=p?Math.max(g,32):g,z=Xt(h/100,0,.6),V=Math.max(1.8,r*(1-z)),N=Math.max(.8,d-a),O=b+a+N,B=f==="flattop"?Math.min(N*.42+.75,d*.38):Math.min(N*.32+.55,d*.34),J=O-B,X=Math.max(2.2,a*1.15),se=b+a+X-.55;for(let ne=0;ne<T;ne++){const oe=_?x+ne/I*(E-x):ne/P*Math.PI*2,Se=Math.cos(oe),ve=Math.sin(oe),Re=.5*(1+ve);let Xe=V+(r-V)*Math.pow(Re,1.15),Oe=a;if(v)Oe=a*(.94+.22*Math.pow(Re,1.4));else if(M){const j=Math.pow(sn(.32,1,Re),1.85);Oe=a+X*j;const ue=sn(.55,1,Re)*.22;Xe=Math.max(1.9,Xe*(1-ue))}else if(p){const ue=Math.pow(Re,f==="square"||f==="cushion"||f==="octagon"?1.32:f==="rectangle"||f==="flattop"?1.25:f==="round"?1.75:1.5),U=Math.pow(Re,1.9),Fe=Math.max(r,u);Xe=V+(Fe-V)*ue,Oe=a+N*U}const ie=d4({profile:A,innerRadius:b,wallThickness:Oe,bandWidth:Xe,edgeRounding:o,comfortFitMm:c,draftAngleDeg:l,halfOnly:e,profileSamples:F}),le=[];for(let j=0;j<ie.length;j++){let[ue,U]=ie[j],Fe=ue*Se,be=ue*ve;if(M&&ve>.72){if(ue>b+a*.45){const ce=co(be,se,.35);ce<be&&(be=Math.max(b*ve+1,ce))}}else if(p&&ve>.12&&ue>b+a*.42)if(f==="flattop"){const ce=Xt(o*.55,.12,.48),D=co(be,J,ce);if(D<be){const y=b*ve+.9;be=Math.max(y,D)}}else{const ce=Math.max(r*.52,u*.5),D=f4(f,Fe,U,ce),y=sn(.3,.88,ve),G=f==="octagon"||f==="square"||f==="rectangle",K=G?sn(1.16,.92,D):sn(1.18,.78,D);ue+=K*(G?1.45:1.05)*y,Fe=ue*Se,be=ue*ve;const ee=G?Xt(o*.5,.12,.45):Xt(o*.8,.18,.75),Me=co(be,J,ee);if(Me<be){const fe=b*ve+.9;be=Math.max(fe,Me)}}le.push([Fe,be,U])}w.push(le)}const te=w[0].length,ae=_?2:0,xe=new Float32Array((T*te+ae)*3),He=[];for(let ne=0;ne<T;ne++)for(let oe=0;oe<te;oe++){const Se=(ne*te+oe)*3,ve=w[ne][oe];xe[Se]=ve[0],xe[Se+1]=ve[1],xe[Se+2]=ve[2]}const Ze=_?I:P;for(let ne=0;ne<Ze;ne++){const oe=_?ne+1:(ne+1)%P;for(let Se=0;Se<te;Se++){const ve=(Se+1)%te,Re=ne*te+Se,Xe=oe*te+Se,Oe=oe*te+ve,ie=ne*te+ve;He.push(Re,Xe,Oe),He.push(Re,Oe,ie)}}if(_){const ne=T*te;let oe=0,Se=0,ve=0;for(let j=0;j<te;j++)oe+=w[0][j][0],Se+=w[0][j][1],ve+=w[0][j][2];xe[ne*3]=oe/te,xe[ne*3+1]=Se/te,xe[ne*3+2]=ve/te;for(let j=0;j<te;j++){const ue=(j+1)%te;He.push(ne,j,ue)}const Re=T*te+1,Xe=I*te;let Oe=0,ie=0,le=0;for(let j=0;j<te;j++)Oe+=w[I][j][0],ie+=w[I][j][1],le+=w[I][j][2];xe[Re*3]=Oe/te,xe[Re*3+1]=ie/te,xe[Re*3+2]=le/te;for(let j=0;j<te;j++){const ue=(j+1)%te;He.push(Re,Xe+ue,Xe+j)}}const $=new _t;if($.setAttribute("position",new Lt(xe,3)),$.setIndex(He),$.userData.yTable=J,$.userData.zCenterOffset=0,!_){$.computeBoundingBox();const ne=$.boundingBox.min.z;Math.abs(ne)>1e-6&&($.translate(0,0,-ne),$.userData.zCenterOffset=-ne)}return $.computeVertexNormals(),$}function gh(i,e,t){const{profile:n="comfort",signetText:s="",signetFont:r="bookman",signetFaceWidthMm:a=12,signetShape:o="oval",signetTextScalePct:c=62,signetTextHeightMm:h=.75,signetTextRotationDeg:l=0}=i,u=String(s||"").trim().slice(0,3);if(n!=="signet"||!u)return null;const d=Xt(c/100,.3,.92),f=a*.78*d,m=a*(o==="rectangle"?1.05:o==="oval"?.92:.78)*d,g=.38,b=Xt(h,.25,1.6),p=b+g,M=xu({text:u,fontId:r,targetHeightMm:f,maxWidthMm:m,thicknessMm:p,bevelMm:Math.min(.24,b*.38),draftDeg:6,curveSegments:8});if(!M)return null;M.rotateX(-Math.PI/2),l&&M.rotateY(l*Math.PI/180),M.computeBoundingBox();const v=M.boundingBox.min.y;return M.translate(0,e-g-v,t),M.computeVertexNormals(),M}function us({baseCenter:i,uAxis:e,dirIn:t,wAxis:n,totalLength:s,evalCrossSection:r,evalTopArch:a=null,halfOnly:o=!1,lengthSteps:c=28,radialSteps:h=36}){const l=[],u=[],d=o?Math.max(16,Math.floor(h/2)):h,f=new L,m=[];for(let M=0;M<=c;M++){const v=M/c,{rx:_,rz:A,uOffset:w=0}=r(v),P=l.length/3;m.push(P);const x=v*v*v,E=v*s,I=o?d+1:d;for(let T=0;T<I;T++){const F=o?T/d*Math.PI:T/d*Math.PI*2,z=w+_*Math.cos(F),V=A*Math.sin(F),N=a?x*a(z):0,O=E+N;f.copy(i).addScaledVector(e,z).addScaledVector(n,V).addScaledVector(t,O),l.push(f.x,f.y,f.z)}}for(let M=0;M<c;M++){const v=m[M],_=m[M+1];if(o){for(let E=0;E<d;E++){const I=v+E,T=_+E,F=_+E+1,z=v+E+1;u.push(I,T,F),u.push(I,F,z)}const A=v,w=v+d,P=_,x=_+d;u.push(A,w,x),u.push(A,x,P)}else for(let A=0;A<d;A++){const w=(A+1)%d,P=v+A,x=_+A,E=_+w,I=v+w;u.push(P,x,E),u.push(P,E,I)}}const g=m[0];if(o)for(let M=1;M<d;M++)u.push(g,g+M,g+M+1);else{const M=r(0),v=l.length/3;f.copy(i).addScaledVector(e,M.uOffset||0),l.push(f.x,f.y,f.z);for(let _=0;_<d;_++){const A=(_+1)%d;u.push(v,g+_,g+A)}}const b=m[c];if(o)for(let M=1;M<d;M++)u.push(b,b+M+1,b+M);else{const M=r(1),v=a?a(M.uOffset||0):0,_=l.length/3;f.copy(i).addScaledVector(e,M.uOffset||0).addScaledVector(t,s+v),l.push(f.x,f.y,f.z);for(let A=0;A<d;A++){const w=(A+1)%d;u.push(_,b+w,b+A)}}const p=new _t;return p.setAttribute("position",new xt(l,3)),p.setIndex(u),p.computeVertexNormals(),p}function ha({style:i="bell",contactPoint:e,outDir:t,uAxis:n,wAxis:s,sprueDiameterMm:r=3.5,sprueLengthMm:a=14,embedMm:o=1,ringOuterRadiusMm:c=11.5,maxBandHalfWidthMm:h=4,halfOnly:l=!1}){const u=t.clone().normalize().negate(),d=n.clone().normalize(),f=new L().crossVectors(d,u).normalize();d.crossVectors(u,f).normalize(),f.dot(s)<0&&(d.negate(),f.negate());const m=r*.5,g=a+o,b=e.clone().addScaledVector(u,-a),p=Math.max(6,c),M=w=>{const P=Math.min(Math.abs(w),p*.72);return p-Math.sqrt(Math.max(.01,p*p-P*P))};if(i==="cylinder")return us({baseCenter:b,uAxis:d,dirIn:u,wAxis:f,totalLength:g,evalCrossSection:()=>({rx:m,rz:m,uOffset:0}),evalTopArch:null,halfOnly:l,lengthSteps:10,radialSteps:36});if(i==="cone"){const w=m*1.7,P=m;return us({baseCenter:b,uAxis:d,dirIn:u,wAxis:f,totalLength:g,evalCrossSection:x=>{const E=w*(1-x)+P*x;return{rx:E,rz:E,uOffset:0}},evalTopArch:null,halfOnly:l,lengthSteps:12,radialSteps:36})}if(i==="fan"){const w=m*1.95,P=m*2.35,x=Math.min(m*.62,h*.72);return us({baseCenter:b,uAxis:d,dirIn:u,wAxis:f,totalLength:g,evalCrossSection:E=>{const I=Math.pow(1-sn(0,.36,E),2.1),T=sn(.45,.96,E),F=m+(w-m)*I+(P-m)*T,z=m+(w-m)*I+(x-m)*T;return{rx:F,rz:z,uOffset:0}},evalTopArch:E=>M(E)*.92,halfOnly:l,lengthSteps:28,radialSteps:40})}if(i==="ybranch"){const w=m*2.15,P=.44,x=g*(P+.06),E=us({baseCenter:b,uAxis:d,dirIn:u,wAxis:f,totalLength:x,evalCrossSection:J=>{const X=Math.pow(1-sn(0,.72,J),2.1),se=m*1.05+(w-m*1.05)*X;return{rx:se,rz:se,uOffset:0}},evalTopArch:null,halfOnly:l,lengthSteps:16,radialSteps:36}),I=b.clone().addScaledVector(u,g*(P-.04)),T=g*(1-P+.04),F=Math.min(p*.56,Math.max(m*2.8,5.5)),z=Math.max(.95,m*.78),V=Math.min(z,h*.88),N=M(F),O=[E];for(const J of[-1,1]){const X=us({baseCenter:I,uAxis:d,dirIn:u,wAxis:f,totalLength:T+N,evalCrossSection:se=>{const te=sn(0,1,se),ae=sn(.75,1,se)*.25;return{rx:z*(1.05-.1*se+ae),rz:V*(1-.05*se),uOffset:J*F*te}},evalTopArch:null,halfOnly:l,lengthSteps:22,radialSteps:28});O.push(X)}const B=Zt(O);return O.forEach(J=>J.dispose()),B}const v=m*2.35,_=Math.min(m*2.2,p*.68),A=Math.min(m*1.12,h*.94);return us({baseCenter:b,uAxis:d,dirIn:u,wAxis:f,totalLength:g,evalCrossSection:w=>{const P=Math.pow(1-sn(0,.44,w),2.35),x=sn(.5,.96,w),E=Math.pow(x,1.15),I=m+(v-m)*P+(_-m)*E,T=m+(v-m)*P+(A-m)*E;return{rx:I,rz:T,uOffset:0}},evalTopArch:w=>M(w)*.95,halfOnly:l,lengthSteps:34,radialSteps:44})}function xh(i,e,t=null){const{innerDiameterMm:n=18.14,wallThicknessMm:s=2.2,bandWidthMm:r=5.5,bottomTaperPct:a=0,sprueStyle:o="cylinder",sprueDiameterMm:c=3.5,sprueLengthMm:h=14,patternMode:l="full"}=i;e.computeBoundingBox();const u=t!==null?t:l!=="full",d=u?0:.5*(e.boundingBox.min.z+e.boundingBox.max.z),f=n/2+s,m=Math.max(1.8,r*(1-Xt(a/100,0,.6)));return ha({style:o,contactPoint:new L(0,-f,d),outDir:new L(0,-1,0),uAxis:new L(1,0,0),wAxis:new L(0,0,1),sprueDiameterMm:c,sprueLengthMm:h,embedMm:Math.min(1,s*.52),ringOuterRadiusMm:f,maxBandHalfWidthMm:m*.5,halfOnly:u})}function Zt(i){let e=0,t=0;const n=i.map(h=>{const l=h.getAttribute("position"),u=h.getIndex(),d=l.count,f=u?u.count:d;return e+=d,t+=f,{pos:l,idx:u,vCount:d,iCount:f}}),s=new Float32Array(e*3),r=new Uint32Array(t);let a=0,o=0;for(const h of n){if(s.set(h.pos.array,a*3),h.idx){const l=h.idx.array;for(let u=0;u<l.length;u++)r[o+u]=l[u]+a}else for(let l=0;l<h.vCount;l++)r[o+l]=l+a;a+=h.vCount,o+=h.iCount}const c=new _t;return c.setAttribute("position",new Lt(s,3)),c.setIndex(new Lt(r,1)),c.computeVertexNormals(),c}function _u(i,e,t,n,s,r,a=32){const o=s+r,c=new Dl(t,n,o,a,1,!1),h=e.clone().normalize(),l=new kn().setFromUnitVectors(new L(0,-1,0),h);c.applyQuaternion(l);const u=i.clone().addScaledVector(h,(s-r)*.5);return c.translate(u.x,u.y,u.z),c}function vu(i,e=1,t={}){const{attachSide:n="-y",sprueStyle:s="cylinder",sprueDiameterMm:r=3.5,sprueLengthMm:a=14,embedMm:o=1.2,includeVents:c=!1}=t;i.computeBoundingBox();const h=i.boundingBox.clone();h.min.multiplyScalar(e),h.max.multiplyScalar(e);const l=h.getCenter(new L),u=h.getSize(new L),d=Math.max(u.x,u.y,u.z,10),f={"-y":new L(0,-1,0),"+y":new L(0,1,0),"-x":new L(-1,0,0),"+x":new L(1,0,0),"-z":new L(0,0,-1)},m=(f[n]||f["-y"]).clone();let g,b,p,M,v;n==="-y"||n==="+y"?(v=u.y,u.x>=u.z?(g=new L(1,0,0),b=new L(0,0,1),p=u.x,M=u.z):(g=new L(0,0,1),b=new L(1,0,0),p=u.z,M=u.x)):n==="-x"||n==="+x"?(v=u.x,u.y>=u.z?(g=new L(0,1,0),b=new L(0,0,1),p=u.y,M=u.z):(g=new L(0,0,1),b=new L(0,1,0),p=u.z,M=u.y)):(v=u.z,u.x>=u.y?(g=new L(1,0,0),b=new L(0,1,0),p=u.x,M=u.y):(g=new L(0,1,0),b=new L(1,0,0),p=u.y,M=u.x));const _=new Rn({side:yt}),A=new ut(i,_);A.scale.setScalar(e),A.updateMatrixWorld(!0);const w=new Ds,P=F=>{const z=F.clone().normalize(),V=l.clone().addScaledVector(z,d+10);w.set(V,z.clone().negate());const N=w.intersectObject(A,!1);return N.length>0?N[0].point.clone():new L(l.x+z.x*u.x*.5,l.y+z.y*u.y*.5,l.z+z.z*u.z*.5)},x=[],E=P(m),I=Math.max(7,.5*Math.min(p,v));if(x.push(ha({style:s,contactPoint:E,outDir:m,uAxis:g,wAxis:b,sprueDiameterMm:r,sprueLengthMm:a,embedMm:o,ringOuterRadiusMm:I,maxBandHalfWidthMm:Math.max(1.2,M*.5),halfOnly:!1})),c){const F=m.clone().negate(),z=42*Math.PI/180;for(const V of[-1,1]){const N=F.clone().applyAxisAngle(b,V*z).normalize(),O=P(N);x.push(_u(O,N,.65,.9,12,.9,20))}}if(_.dispose(),x.length===1)return x[0];const T=Zt(x);return x.forEach(F=>F.dispose()),T}function kl(i="-y"){const e={"-y":new L(0,-1,0),"+y":new L(0,1,0),"-x":new L(-1,0,0),"+x":new L(1,0,0),"-z":new L(0,0,-1)},t=e[i]||e["-y"],n=new L(0,0,-1);return new kn().setFromUnitVectors(t,n)}function p4(i){const{patternMode:e="full",includeSprue:t=!1,includeVents:n=!1,printOrientation:s="flat",shrinkagePct:r=0}=i,a=gr(r),o=1/(a*a*a),c=a===1?i:{...i,innerDiameterMm:(i.innerDiameterMm??18.14)*a,bandWidthMm:(i.bandWidthMm??5)*a,wallThicknessMm:(i.wallThicknessMm??2.2)*a,comfortFitMm:(i.comfortFitMm??.35)*a,edgeRoundingMm:(i.edgeRoundingMm??.5)*a,signetFaceWidthMm:(i.signetFaceWidthMm??12)*a,signetTopThicknessMm:(i.signetTopThicknessMm??4.2)*a,signetTextHeightMm:(i.signetTextHeightMm??.75)*a};if(e==="split_crown_shank"||e==="split_face_lr"){const A=e==="split_crown_shank",w=A?Xs(c,!1,[0,Math.PI]):Xs(c,!1,[-Math.PI/2,Math.PI/2]),P=A?Xs(c,!1,[Math.PI,Math.PI*2]):Xs(c,!1,[Math.PI/2,Math.PI*1.5]);let x=cn(w)+cn(P),E=0,I=w,T=P;if(A){const B=gh(c,w.userData.yTable,0);if(B&&(x+=cn(B),I=Zt([w,B]),w.dispose(),B.dispose()),t){const J=xh(c,P,!1);E+=cn(J),T=Zt([P,J]),P.dispose(),J.dispose()}I.rotateX(Math.PI/2),T.rotateX(-Math.PI/2)}else{if(t){const B=c.innerDiameterMm/2+c.wallThicknessMm,J=Math.max(1.8,c.bandWidthMm*(1-Xt((c.bottomTaperPct||0)/100,0,.6))),X={style:c.sprueStyle||"cylinder",contactPoint:new L(0,-B,0),outDir:new L(0,-1,0),sprueDiameterMm:c.sprueDiameterMm||3.5,sprueLengthMm:c.sprueLengthMm||14,embedMm:Math.min(1,c.wallThicknessMm*.52),ringOuterRadiusMm:B,maxBandHalfWidthMm:J*.5,halfOnly:!0},se=ha({...X,uAxis:new L(0,0,-1),wAxis:new L(1,0,0)});E+=cn(se),I=Zt([w,se]),w.dispose(),se.dispose();const te=ha({...X,uAxis:new L(0,0,1),wAxis:new L(-1,0,0)});E+=cn(te),T=Zt([P,te]),P.dispose(),te.dispose()}I.rotateY(-Math.PI/2),T.rotateY(Math.PI/2)}for(const B of[I,T]){B.computeBoundingBox();const J=B.boundingBox;B.translate(-.5*(J.min.x+J.max.x),-.5*(J.min.y+J.max.y),-J.min.z),B.computeBoundingBox()}const F=I.boundingBox.max.x-I.boundingBox.min.x,z=T.boundingBox.max.x-T.boundingBox.min.x,V=6;I.translate(-(F*.5+V*.5),0,0),T.translate(z*.5+V*.5,0,0);const N=Zt([I,T]);I.dispose(),T.dispose(),N.computeBoundingBox();const O=N.boundingBox;return N.translate(-.5*(O.min.x+O.max.x),-.5*(O.min.y+O.max.y),-O.min.z),N.computeBoundingBox(),N.userData.pieceVolumeCm3=x*o,N.userData.sprueVolumeCm3=E*o,N}const h=e!=="full",l=Xs(c,h),u=[l];let d=cn(l),f=0;if(!h){const A=gh(c,l.userData.yTable,l.userData.zCenterOffset);A&&(d+=cn(A),u.push(A))}if(t){const A=xh(c,l);f+=cn(A),u.push(A)}if(t&&n){l.computeBoundingBox();const A=h?0:.5*(l.boundingBox.min.z+l.boundingBox.max.z),w=new Rn({side:yt}),P=new ut(l,w);P.updateMatrixWorld(!0);const x=new Ds;for(const E of[52,128]){const I=E*Math.PI/180,T=new L(Math.cos(I),Math.sin(I),0),F=new L(T.x*60,T.y*60,Math.max(.5,A));x.set(F,T.clone().negate());const z=x.intersectObject(P,!1),V=z.length?new L(z[0].point.x,z[0].point.y,h?.65:A):new L(T.x*(c.innerDiameterMm/2+c.wallThicknessMm),T.y*(c.innerDiameterMm/2+c.wallThicknessMm),h?.65:A),N=_u(V,T,.65,.9,11,.9,18);f+=cn(N),u.push(N)}w.dispose()}let m=u.length===1?l:Zt(u);u.length>1&&u.forEach(A=>A.dispose()),!h&&s==="upright"&&m.rotateX(Math.PI/2),m.computeBoundingBox();const g=.5*(m.boundingBox.min.x+m.boundingBox.max.x),b=.5*(m.boundingBox.min.y+m.boundingBox.max.y),p=m.boundingBox.min.z;m.translate(-g,-b,-p),m.computeBoundingBox();const M=h?2:1,v=d*M*o,_=f*M*o;if(e==="split_pair"){const w=(m.boundingBox.max.x-m.boundingBox.min.x)*.5+3,P=m.clone();P.translate(-w,0,0);const x=m.clone();x.translate(w,0,0);const E=Zt([P,x]);return m.dispose(),P.dispose(),x.dispose(),E.userData.pieceVolumeCm3=v,E.userData.sprueVolumeCm3=_,E}return m.userData.pieceVolumeCm3=v,m.userData.sprueVolumeCm3=_,m}function On(i,e,t){return Math.max(e,Math.min(t,i))}function _h(i,e,t){const n=On((t-i)/(e-i),0,1);return n*n*(3-2*n)}const vh=[{id:"coin",name:"Coin / Medallion",description:"Classic circular medallion — timeless for sand textures or stamping."},{id:"oval",name:"Oval Medallion",description:"Elegant vertical oval silhouette with smooth uniform draft."},{id:"teardrop",name:"Teardrop / Pear",description:"Organic tapered teardrop with a sand-friendly rounded tip."},{id:"dogtag",name:"Dog Tag / Bar",description:"Clean rounded rectangle / vertical bar pendant."},{id:"shield",name:"Shield / Crest",description:"Bold heraldic crest silhouette — great for statement castings."},{id:"hexagon",name:"Hexagon",description:"6-sided geometric medallion with softened corners."},{id:"octagon",name:"Octagon",description:"8-sided chamfered geometric medallion."},{id:"diamond",name:"Diamond / Kite",description:"Sharp faceted kite/diamond silhouette with eased points."},{id:"heart",name:"Heart",description:"Softly sculpted heart with castable top cleft and full draft."},{id:"letter",name:"Letter / Initial",description:"Custom A–Z initial pendant with automatic Center-of-Mass balanced top bail(s)."}],Mh=[{id:"flat_bevel",name:"Flat-Back Beveled",description:"Flat back on Z = 0, drafted sides & beveled top — 1-sided mold, prints support-free."},{id:"flat_dome",name:"Flat-Back Domed",description:"Flat back on Z = 0 with smooth cabochon dome — releases effortlessly from sand."},{id:"coin_rim",name:"Raised Coin Rim",description:"Flat back with drafted outer border rim and gently recessed center field (0% undercuts)."},{id:"double_sided",name:"Double-Sided Pillow",description:"Symmetrical across mid-plane for 2-part cope & drag molds with full draft both ways."}],Sh=[{id:"solid_tab",name:"Solid Tab (Drill Later)",description:"Tapered top bail tab with no fragile sand hole — drill cleanly after casting."},{id:"drilled_tab",name:"Tab w/ Drafted Hole",description:"Integrated bail eyelet with a generous drafted through-hole."},{id:"none",name:"No Bail (Plain)",description:"Clean silhouette — drill into top edge or solder a jump ring after casting."}];function yh(i,e,t=0,n=.04){const s=2*Math.PI/e,r=((i-t)%s+s)%s-s*.5,a=Math.cos(s*.5)/Math.max(.1,Math.cos(r));return 1/Math.pow(Math.pow(1/a,1/(1-n*8))+n*.15,1-n*8)}function m4(i,e,t,n=96){const s=e*.5,r=t*.5,a=[];if(i==="coin"){const o=Math.min(s,r);for(let c=0;c<n;c++){const h=c/n*Math.PI*2;a.push([o*Math.cos(h),o*Math.sin(h)])}return a}if(i==="oval"){for(let o=0;o<n;o++){const c=o/n*Math.PI*2;a.push([s*Math.cos(c),r*Math.sin(c)])}return a}if(i==="dogtag"){const o=Math.min(s,r)*.34,c=Math.max(.5,s-o),h=Math.max(.5,r-o),l=Math.max(6,Math.floor(n/8)),u=Math.max(4,Math.floor(n/8)),d=[{cx:c,cy:h,a0:0,a1:Math.PI*.5},{cx:-c,cy:h,a0:Math.PI*.5,a1:Math.PI},{cx:-c,cy:-h,a0:Math.PI,a1:Math.PI*1.5},{cx:c,cy:-h,a0:Math.PI*1.5,a1:Math.PI*2}];for(let f=0;f<4;f++){const m=d[f],g=d[(f+1)%4];for(let _=0;_<l;_++){const A=m.a0+_/l*(m.a1-m.a0);a.push([m.cx+o*Math.cos(A),m.cy+o*Math.sin(A)])}const b=m.cx+o*Math.cos(m.a1),p=m.cy+o*Math.sin(m.a1),M=g.cx+o*Math.cos(g.a0),v=g.cy+o*Math.sin(g.a0);for(let _=0;_<u;_++){const A=_/u;a.push([b+(M-b)*A,p+(v-p)*A])}}return a}if(i==="teardrop"){for(let c=0;c<n;c++){const h=c/n*Math.PI*2,l=Math.sin(h),u=Math.cos(h),d=.5*(1+l),f=Math.pow(1-.72*Math.pow(d,1.35),.75),m=s*u*(.28+.88*f),g=r*l;a.push([m,g])}let o=0;for(const c of a)o=Math.max(o,Math.abs(c[0]));if(o>1e-4){const c=s/o;for(const h of a)h[0]*=c}return a}if(i==="shield"){for(let c=0;c<n;c++){const h=c/n*Math.PI*2,l=Math.cos(h),u=Math.sin(h);let d,f;if(u>=.42)Math.min(1,Math.abs(l)/Math.max(.01,u*1.12))<.92?(d=s*(l/Math.max(.42,u))*.92,d=On(d,-s,s),f=r*(.94+.06*Math.cos(d/s*Math.PI*.5))):(d=Math.sign(l)*s,f=r*.94);else{const m=On((.42-u)/1.42,0,1),g=Math.pow(1-Math.pow(m,1.85),.72);d=Math.sign(l)*s*Math.max(0,g)*Math.min(1,Math.abs(l)*1.35+.15*(1-m)),f=r*(.94-1.94*Math.pow(m,.95))}a.push([d,f])}const o=[];for(let c=0;c<n;c++){const h=a[(c-1+n)%n],l=a[c],u=a[(c+1)%n];o.push([.22*h[0]+.56*l[0]+.22*u[0],.22*h[1]+.56*l[1]+.22*u[1]])}return Ys(o,s,r)}if(i==="hexagon"){for(let o=0;o<n;o++){const c=o/n*Math.PI*2,h=yh(c,6,Math.PI/6,.04);a.push([s*h*Math.cos(c),r*h*Math.sin(c)])}return Ys(a,s,r)}if(i==="octagon"){for(let o=0;o<n;o++){const c=o/n*Math.PI*2,h=yh(c,8,Math.PI/8,.035);a.push([s*h*Math.cos(c),r*h*Math.sin(c)])}return Ys(a,s,r)}if(i==="diamond"){const o=[[0,r],[-s,r*.14],[0,-r],[s,r*.14]],c=Math.max(8,Math.floor(n/4)),h=[];for(let u=0;u<4;u++){const d=o[u],f=o[(u+1)%4];for(let m=0;m<c;m++){const g=m/c;h.push([d[0]+(f[0]-d[0])*g,d[1]+(f[1]-d[1])*g])}}let l=h;for(let u=0;u<3;u++){const d=[],f=l.length;for(let m=0;m<f;m++){const g=l[(m-1+f)%f],b=l[m],p=l[(m+1)%f];d.push([.25*g[0]+.5*b[0]+.25*p[0],.25*g[1]+.5*b[1]+.25*p[1]])}l=d}return Ys(l,s,r)}if(i==="heart"){for(let o=0;o<n;o++){const c=(1-o/n)*Math.PI*2,h=16*Math.pow(Math.sin(c),3),l=13*Math.cos(c)-4.6*Math.cos(2*c)-1.6*Math.cos(3*c)-.45*Math.cos(4*c);a.push([h,l])}return Ys(a,s,r)}for(let o=0;o<n;o++){const c=o/n*Math.PI*2;a.push([s*Math.cos(c),r*Math.sin(c)])}return a}function Ys(i,e,t){let n=1/0,s=-1/0,r=1/0,a=-1/0;for(const f of i)f[0]<n&&(n=f[0]),f[0]>s&&(s=f[0]),f[1]<r&&(r=f[1]),f[1]>a&&(a=f[1]);const o=.5*(n+s),c=.5*(r+a),h=2*e/Math.max(1e-4,s-n),l=2*t/Math.max(1e-4,a-r),u=i.map(([f,m])=>[(f-o)*h,(m-c)*l]);let d=0;for(let f=0;f<u.length;f++){const m=u[f],g=u[(f+1)%u.length];d+=m[0]*g[1]-g[0]*m[1]}return d<0&&u.reverse(),u}function b4(i,e,t,n){const s=i.length,r=e.length,a=[],o=[];for(let d=0;d<r;d++){const{scale:f,z:m}=e[d];for(let g=0;g<s;g++)a.push(i[g][0]*f,i[g][1]*f,m)}for(let d=0;d<r-1;d++){const f=d*s,m=(d+1)*s;for(let g=0;g<s;g++){const b=(g+1)%s,p=f+g,M=f+b,v=m+b,_=m+g;o.push(p,M,v),o.push(p,v,_)}}const c=a.length/3;a.push(0,0,t);for(let d=0;d<s;d++){const f=(d+1)%s;o.push(c,f,d)}const h=a.length/3;a.push(0,0,n);const l=(r-1)*s;for(let d=0;d<s;d++){const f=(d+1)%s;o.push(h,l+d,l+f)}const u=new _t;return u.setAttribute("position",new xt(a,3)),u.setIndex(o),u.computeVertexNormals(),u}function Cs(i){const{shape:e="coin",profile:t="flat_bevel",widthMm:n=22,heightMm:s=28,thicknessMm:r=3.2,edgeBevelMm:a=.65,draftAngleDeg:o=4}=i,c=m4(e,n,s,96),h=.25*(n+s),l=Math.tan(On(o,1,14)*Math.PI/180),u=On(a,.12,Math.min(r*.45,h*.35)),d=[];let f=0,m=r;if(t==="flat_dome"){const b=Math.min(.18,r*l/Math.max(2,h));for(let p=0;p<=16;p++){const v=p/16*Math.PI*.5,_=Math.cos(v),A=Math.max(.03,_*(1-b*Math.sin(v)*.45)),w=r*Math.sin(v);p<16&&d.push({scale:A,z:w})}f=0,m=r}else if(t==="double_sided"){const g=r*.5,b=Math.min(.22,g*l/Math.max(2,h)),p=Math.min(.22,u/Math.max(2,h)),M=Math.max(.15,g-u*.7),v=6;for(let _=v;_>=1;_--){const A=_/v,w=_h(.5,1,A),P=1-b*A-p*(1-Math.sqrt(Math.max(0,1-w*w))),x=g-(M*Math.min(1,A*1.25)+(g-M)*w);d.push({scale:Math.max(.15,P),z:Math.max(0,x)})}d.push({scale:1,z:g});for(let _=1;_<=v;_++){const A=_/v,w=_h(.5,1,A),P=1-b*A-p*(1-Math.sqrt(Math.max(0,1-w*w))),x=g+(M*Math.min(1,A*1.25)+(g-M)*w);d.push({scale:Math.max(.15,P),z:Math.min(r,x)})}f=0,m=r}else if(t==="coin_rim"){const g=Math.min(.22,r*l/Math.max(2,h)),b=Math.max(.75,1-g-.04),p=On(1.8/Math.max(4,h),.1,.22),M=Math.max(.45,b-p),v=Math.min(r*.36,1.15),_=Math.max(1.1,r-v),A=Math.max(.06,v*.75/Math.max(3,h)),w=Math.max(.25,M-A);d.push({scale:1,z:0}),d.push({scale:1-g*.55,z:r*.55}),d.push({scale:1-g*.9,z:r-u*.45}),d.push({scale:b,z:r}),d.push({scale:M,z:r}),d.push({scale:.5*(M+w),z:.5*(r+_)}),d.push({scale:w,z:_}),f=0,m=_}else{const g=Math.max(.3,r-u),b=Math.min(.24,g*l/Math.max(2,h)),p=Math.min(.24,u/Math.max(2,h));d.push({scale:1,z:0}),d.push({scale:1-b*.5,z:g*.5}),d.push({scale:1-b,z:g});const M=5;for(let v=1;v<=M;v++){const A=v/M*Math.PI*.5,w=1-b-p*(1-Math.cos(A)),P=g+u*Math.sin(A);d.push({scale:Math.max(.15,w),z:P})}f=0,m=r}return b4(c,d,f,m)}function g4(i,e){i.computeBoundingBox();const t=i.boundingBox.max.y,n=new Rn({side:yt}),s=new ut(i,n);s.updateMatrixWorld(!0);const a=new Ds(new L(0,t+10,e),new L(0,-1,0)).intersectObject(s,!1);return n.dispose(),a.length>0?a[0].point.y:t}function x4(i,e){const{bailStyle:t="solid_tab",bailHoleDiamMm:n=3.6,thicknessMm:s=3.2,draftAngleDeg:r=4,profile:a="flat_bevel"}=i;if(t==="none")return null;e.computeBoundingBox();const o=e.boundingBox.max.y,c=Math.min(s,Math.max(2,s*.85)),h=a==="double_sided",l=h?.5*(s-c):0,u=h?s*.5:Math.min(.35,c*.25),d=g4(e,u),f=Math.max(0,o-d);if(t==="solid_tab"){const I=Math.max(5.5,n+3.2),T=Math.max(6.2,n+3.8),z=d-2.2,V=Math.max(d+T*.72,o+T*.52),N=V-z,O=Cs({shape:"oval",profile:h?"double_sided":"flat_bevel",widthMm:I,heightMm:N,thicknessMm:c,edgeBevelMm:Math.min(.45,c*.2),draftAngleDeg:Math.max(3.5,r)});return O.translate(0,.5*(z+V),l),O}const m=Math.max(1.3,n*.5),g=Math.max(1.6,n*.48),b=m+g,p=Math.tan(On(Math.max(4,r),2,14)*Math.PI/180),M=48,v=[];if(h){const I=c*.5,T=Math.min(I*p,g*.3),F=Math.min(.35,g*.22);v.push([b-T-F*.5,-I]),v.push([b,0]),v.push([b-T-F*.5,I]),v.push([m+T+F*.4,I]),v.push([m,0]),v.push([m+T+F*.4,-I])}else{const I=Math.min(c*p,g*.34),T=Math.min(.35,g*.22);v.push([b,0]),v.push([b-I,c-T]),v.push([b-I-T*.6,c]),v.push([m+I+T*.5,c]),v.push([m+I,c-T]),v.push([m,0])}const _=v.length,A=new Float32Array(M*_*3),w=[];for(let I=0;I<M;I++){const T=I/M*Math.PI*2,F=Math.cos(T),z=Math.sin(T);for(let V=0;V<_;V++){const N=(I*_+V)*3,[O,B]=v[V];A[N]=O*F,A[N+1]=O*z,A[N+2]=B+(h?c*.5:0)}}for(let I=0;I<M;I++){const T=(I+1)%M;for(let F=0;F<_;F++){const z=(F+1)%_,V=I*_+F,N=T*_+F,O=T*_+z,B=I*_+z;w.push(V,N,O),w.push(V,O,B)}}const P=new _t;P.setAttribute("position",new Lt(A,3)),P.setIndex(w);const x=f>.6?Math.max(d+m+g*.45,o+m*.25):d+m+g*.25;if(P.translate(0,x,l),P.computeVertexNormals(),x-b>d-1){const I=d-2.2,T=x-m-g*.2,F=Math.max(2.5,T-I),z=Math.max(3.6,g*2.15),V=Cs({shape:"dogtag",profile:h?"double_sided":"flat_bevel",widthMm:z,heightMm:F,thicknessMm:c,edgeBevelMm:Math.min(.4,c*.18),draftAngleDeg:Math.max(3.5,r)});V.translate(0,.5*(I+T),l);const N=Zt([P,V]);return P.dispose(),V.dispose(),N}return P}function ho({attachX:i,attachY:e,clearY:t,bailStyle:n,bailHoleDiamMm:s,thicknessMm:r,draftAngleDeg:a,isDouble:o,scaleMult:c=1}){const h=Math.min(r,Math.max(1.8,r*.85)),l=0,u=s*c,d=Math.max(0,t-e);if(n==="solid_tab"){const E=Math.max(4.6,u+2.8),I=Math.max(5.4,u+3.4),F=e-1.8,z=Math.max(e+I*.82,t+I*.55),V=z-F,N=Cs({shape:"oval",profile:"flat_bevel",widthMm:E,heightMm:V,thicknessMm:h,edgeBevelMm:Math.min(.42,h*.2),draftAngleDeg:Math.max(3.5,a)});return N.translate(i,.5*(F+z),l),N}const f=Math.max(1.1,u*.5),m=Math.max(1.4,u*.46),g=f+m,b=Math.tan(On(Math.max(4,a),2,14)*Math.PI/180),p=44,M=[];{const E=Math.min(h*b,m*.34),I=Math.min(.32,m*.22);M.push([g,0]),M.push([g-E,h-I]),M.push([g-E-I*.6,h]),M.push([f+E+I*.5,h]),M.push([f+E,h-I]),M.push([f,0])}const v=M.length,_=new Float32Array(p*v*3),A=[];for(let E=0;E<p;E++){const I=E/p*Math.PI*2,T=Math.cos(I),F=Math.sin(I);for(let z=0;z<v;z++){const V=(E*v+z)*3,[N,O]=M[z];_[V]=N*T,_[V+1]=N*F,_[V+2]=O+0}}for(let E=0;E<p;E++){const I=(E+1)%p;for(let T=0;T<v;T++){const F=(T+1)%v,z=E*v+T,V=I*v+T,N=I*v+F,O=E*v+F;A.push(z,V,N),A.push(z,N,O)}}const w=new _t;w.setAttribute("position",new Lt(_,3)),w.setIndex(A);const P=d>.6?Math.max(e+f+m*.42,t+f*.2):e+f+m*.22;if(w.translate(i,P,l),w.computeVertexNormals(),P-g>e-.8){const E=e-1.9,I=P-f-m*.2,T=Math.max(2.2,I-E),F=Math.max(3.2,m*2),z=Cs({shape:"dogtag",profile:"flat_bevel",widthMm:F,heightMm:T,thicknessMm:h,edgeBevelMm:Math.min(.38,h*.18),draftAngleDeg:Math.max(3.5,a)});z.translate(i,.5*(E+I),l);const V=Zt([w,z]);return w.dispose(),z.dispose(),V}return w}function _4(i,e){const{bailStyle:t="solid_tab",bailHoleDiamMm:n=3.6,letterBailLayout:s="auto",letterBailOffsetPct:r=0,thicknessMm:a=3.2,draftAngleDeg:o=4}=i;if(t==="none")return{geo:null,balanceInfo:{strategy:"none",note:"No bail (plain letter blank)."}};e.computeBoundingBox();const c=e.boundingBox,h=c.min.x,l=c.max.x,u=c.max.y,d=Math.max(2,l-h),f=Math.max(4,u-c.min.y),m=Math.min(.4,a*.28),g=u4(e),b=new Rn({side:yt}),p=new ut(e,b);p.updateMatrixWorld(!0);const M=new Ds,v=72,_=[],A=[];for(let X=0;X<v;X++){const se=h+(X+.5)/v*d;M.set(new L(se,u+10,m),new L(0,-1,0));const te=M.intersectObject(p,!1);_.push(se),A.push(te.length>0?te[0].point.y:-1/0)}b.dispose();const w=u-f*.18,P=[];let x=null;for(let X=0;X<v;X++)A[X]>=w?x?(x.endIdx=X,x.maxX=_[X],A[X]>x.peakY&&(x.peakY=A[X],x.peakX=_[X])):x={startIdx:X,endIdx:X,minX:_[X],maxX:_[X],peakY:A[X],peakX:_[X]}:x&&(P.push(x),x=null);x&&P.push(x);const E=[];for(const X of P){const se=E[E.length-1];se&&X.minX-se.maxX<1?(se.endIdx=X.endIdx,se.maxX=X.maxX,X.peakY>se.peakY&&(se.peakY=X.peakY,se.peakX=X.peakX)):E.push({...X})}const I=(X,se)=>{let te=X.startIdx,ae=1/0;for(let xe=X.startIdx;xe<=X.endIdx;xe++){if(A[xe]<w)continue;const He=Math.abs(_[xe]-se);He<ae&&(ae=He,te=xe)}return{x:_[te],y:A[te]}},T=X=>{let se=0,te=1/0;for(let ae=0;ae<v;ae++){if(A[ae]<w)continue;const xe=Math.abs(_[ae]-X);xe<te&&(te=xe,se=ae)}if(!Number.isFinite(A[se]))for(let ae=0;ae<v;ae++)Number.isFinite(A[ae])&&Math.abs(_[ae]-X)<te&&(te=Math.abs(_[ae]-X),se=ae);return{x:_[se],y:A[se]}},F=s==="twin"||s==="auto"?E.length>=2:!1,z=On(r,-100,100)/100*(d*.42);if(F&&E.length>=2){const X=E[0],se=E[E.length-1],te=.5*(X.minX+X.maxX),ae=.5*(se.minX+se.maxX),xe=I(X,te),He=I(se,ae),Ze=ho({attachX:xe.x,attachY:xe.y,clearY:xe.y,bailStyle:t,bailHoleDiamMm:n,thicknessMm:a,draftAngleDeg:o,isDouble:!1,scaleMult:.82}),$=ho({attachX:He.x,attachY:He.y,clearY:He.y,bailStyle:t,bailHoleDiamMm:n,thicknessMm:a,draftAngleDeg:o,isDouble:!1,scaleMult:.82}),ne=Zt([Ze,$]);return Ze.dispose(),$.dispose(),{geo:ne,balanceInfo:{strategy:"twin",comX:g.x,note:"Balanced Twin Top Bails on both outer peaks (keeps open-top letter 100% level without extra bars)."}}}const V=g.x+z;let N=null;if(E.length>0){let X=null,se=1/0;for(const te of E){const ae=Math.min(1.4,(te.maxX-te.minX)*.28),xe=On(V,te.minX+ae,te.maxX-ae),He=Math.abs(xe-V);He<se&&(se=He,X=I(te,xe))}N=X}N||(N=T(V));const O=ho({attachX:N.x,attachY:N.y,clearY:N.y,bailStyle:t,bailHoleDiamMm:n,thicknessMm:a,draftAngleDeg:o,isDouble:!1,scaleMult:.92}),B=Math.abs(N.x-g.x),J=B<1.2?`Balanced Single Top Bail aligned directly over Center of Mass (X = ${N.x.toFixed(1)} mm).`:`Single Top Bail anchored to nearest solid top shoulder to Center of Mass (Δ ${B.toFixed(1)} mm — preserves exact letter shape).`;return{geo:O,balanceInfo:{strategy:"single",comX:g.x,attachX:N.x,note:J}}}function v4(i){const{shape:e="coin",letterChar:t="A",letterFont:n="bookman",shrinkagePct:s=0,includeSprue:r=!1,includeVents:a=!1,sprueStyle:o="cylinder",sprueDiameterMm:c=3.5,sprueLengthMm:h=14,printOrientation:l="flat"}=i,u=gr(s),d=1/(u*u*u),f={...i,widthMm:i.widthMm*u,heightMm:i.heightMm*u,thicknessMm:i.thicknessMm*u,edgeBevelMm:(i.edgeBevelMm??.65)*u,bailHoleDiamMm:(i.bailHoleDiamMm??3.6)*u};let m,g=null,b=null;if(e==="letter"){const x=String(t||"A").trim().slice(0,3)||"A";m=xu({text:x,fontId:n,targetHeightMm:f.heightMm,maxWidthMm:Math.max(f.widthMm*1.45,f.heightMm*1.35),thicknessMm:f.thicknessMm,bevelMm:f.edgeBevelMm,draftDeg:f.draftAngleDeg,curveSegments:10}),m||(m=Cs({...f,shape:"coin"}));const E=_4(f,m);g=E.geo,b=E.balanceInfo}else m=Cs(f),g=x4(f,m);const p=[m];g&&p.push(g);let M=p.length===1?m:Zt(p);p.length>1&&p.forEach(x=>x.dispose());const v=cn(M);let _=0;if(r){const x=vu(M,1,{attachSide:"-y",sprueStyle:o,sprueDiameterMm:c,sprueLengthMm:h,embedMm:1.2,includeVents:a});_=cn(x);const E=Zt([M,x]);M.dispose(),x.dispose(),M=E}r&&l==="upright"&&M.applyQuaternion(kl("-y")),M.computeBoundingBox();const A=.5*(M.boundingBox.min.x+M.boundingBox.max.x),w=.5*(M.boundingBox.min.y+M.boundingBox.max.y),P=M.boundingBox.min.z;return M.translate(-A,-w,-P),M.computeBoundingBox(),M.computeBoundingSphere(),b&&(M.userData.balanceInfo=b),M.userData.pieceVolumeCm3=v*d,M.userData.sprueVolumeCm3=_*d,M}function ms(i,e,t){return Math.max(e,Math.min(t,i))}function uo(i,e,t){const n=ms((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Eh(i="z"){return i==="y"?{boreName:"y",boreIdx:1,uIdx:0,vIdx:2,boreVec:new L(0,1,0),uVec:new L(1,0,0),vVec:new L(0,0,1)}:i==="x"?{boreName:"x",boreIdx:0,uIdx:1,vIdx:2,boreVec:new L(1,0,0),uVec:new L(0,1,0),vVec:new L(0,0,1)}:{boreName:"z",boreIdx:2,uIdx:0,vIdx:1,boreVec:new L(0,0,1),uVec:new L(1,0,0),vVec:new L(0,1,0)}}function M4(i,e,t,n,s,r){const a=Math.max(1,Math.ceil(Math.hypot(s-t,r-n)*2));for(let o=0;o<=a;o++){const c=o/a,h=Math.round(t+(s-t)*c),l=Math.round(n+(r-n)*c);for(let u=-1;u<=1;u++){const d=l+u;if(!(d<0||d>=e))for(let f=-1;f<=1;f++){const m=h+f;m>=0&&m<e&&(i[d*e+m]=1)}}}}function ya(i,e="auto"){i.computeBoundingBox();const t=i.boundingBox,n=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z];let s;e==="x"||e==="y"||e==="z"?s=[e]:s=["x","y","z"].sort((p,M)=>{const v={x:0,y:1,z:2};return n[v[p]]-n[v[M]]});const r=i.getAttribute("position"),a=i.getIndex(),o=Math.floor(a?a.count/3:r.count/3),c=(b,p)=>p===0?r.getX(b):p===1?r.getY(b):r.getZ(b);function h(b){const p=Eh(b),M=[t.min.x,t.min.y,t.min.z][p.boreIdx],v=[t.max.x,t.max.y,t.max.z][p.boreIdx],_=[t.min.x,t.min.y,t.min.z][p.uIdx],A=[t.max.x,t.max.y,t.max.z][p.uIdx],w=[t.min.x,t.min.y,t.min.z][p.vIdx],P=[t.max.x,t.max.y,t.max.z][p.vIdx],x=v-M,E=A-_,I=P-w,T=.5*(M+v);if(x<.5||E<5||I<5)return null;const F=96,z=2,V=F-z*2-1,N=Math.max(E,I),O=N/V,B=_-.5*(N-E)-z*O,J=w-.5*(N-I)-z*O,X=Ce=>(Ce-B)/O,se=Ce=>(Ce-J)/O,te=new Uint8Array(F*F),ae=[T-x*.12,T-x*.06,T,T+x*.06,T+x*.12],xe=ae[0],He=ae[ae.length-1],Ze=[0,0,0],$=[0,0,0],ne=[0,0,0];for(let Ce=0;Ce<o;Ce++){const $e=a?a.getX(Ce*3):Ce*3,ot=a?a.getX(Ce*3+1):Ce*3+1,At=a?a.getX(Ce*3+2):Ce*3+2;ne[0]=c($e,p.boreIdx),ne[1]=c(ot,p.boreIdx),ne[2]=c(At,p.boreIdx);const Ot=Math.min(ne[0],ne[1],ne[2]),Qt=Math.max(ne[0],ne[1],ne[2]);if(!(Qt<xe||Ot>He)){Ze[0]=c($e,p.uIdx),Ze[1]=c(ot,p.uIdx),Ze[2]=c(At,p.uIdx),$[0]=c($e,p.vIdx),$[1]=c(ot,p.vIdx),$[2]=c(At,p.vIdx);for(const Pt of ae){if(Ot>Pt||Qt<Pt)continue;const wt=[],pn=[];for(let gn=0;gn<3;gn++){const mn=gn,en=(gn+1)%3,Mi=ne[mn]-Pt,ii=ne[en]-Pt;if(Mi<=0&&ii>=0||Mi>=0&&ii<=0){const Us=ii-Mi;if(Math.abs(Us)>1e-8){const Si=-Mi/Us;Si>=0&&Si<=1&&(wt.push(Ze[mn]+(Ze[en]-Ze[mn])*Si),pn.push($[mn]+($[en]-$[mn])*Si))}}}wt.length>=2&&M4(te,F,X(wt[0]),se(pn[0]),X(wt[1]),se(pn[1]))}}}const oe=new Uint8Array(F*F),Se=new Int32Array(F*F);let ve=0,Re=0;const Xe=(Ce,$e)=>{const ot=$e*F+Ce;!oe[ot]&&!te[ot]&&(oe[ot]=1,Se[Re++]=ot)};for(let Ce=0;Ce<F;Ce++)Xe(Ce,0),Xe(Ce,F-1),Xe(0,Ce),Xe(F-1,Ce);for(;ve<Re;){const Ce=Se[ve++],$e=Ce%F,ot=(Ce-$e)/F;$e>0&&Xe($e-1,ot),$e<F-1&&Xe($e+1,ot),ot>0&&Xe($e,ot-1),ot<F-1&&Xe($e,ot+1)}const Oe=new Int32Array(F*F);let ie=[],le=0;for(let Ce=1;Ce<F-1;Ce++)for(let $e=1;$e<F-1;$e++){const ot=Ce*F+$e;if(oe[ot]||te[ot]||Oe[ot])continue;le++;const At=[];let Ot=0,Qt=0;for(Oe[ot]=le,Se[Qt++]=ot;Ot<Qt;){const Pt=Se[Ot++];At.push(Pt);const wt=Pt%F,pn=(Pt-wt)/F;for(const[gn,mn]of[[wt-1,pn],[wt+1,pn],[wt,pn-1],[wt,pn+1]]){if(gn<=0||gn>=F-1||mn<=0||mn>=F-1)continue;const en=mn*F+gn;!oe[en]&&!te[en]&&!Oe[en]&&(Oe[en]=le,Se[Qt++]=en)}}At.length>ie.length&&(ie=At)}if(ie.length<25)return null;const j=[];for(let Ce=0;Ce<F;Ce++)for(let $e=0;$e<F;$e++)te[Ce*F+$e]&&j.push([$e,Ce]);let ue=-1,U=0,Fe=0;for(const Ce of ie){const $e=Ce%F,ot=(Ce-$e)/F;let At=1/0;for(let Ot=0;Ot<j.length;Ot++){const Qt=$e-j[Ot][0],Pt=ot-j[Ot][1],wt=Qt*Qt+Pt*Pt;wt<At&&(At=wt)}At>ue&&(ue=At,U=$e,Fe=ot)}const be=Math.sqrt(ue)*O;if(be<3.5)return null;let Ue=B+U*O,ce=J+Fe*O;const D=new L,y=[0,0,0];y[p.uIdx]=Ue,y[p.vIdx]=ce,y[p.boreIdx]=M-5,D.set(y[0],y[1],y[2]);const G=new Rn({side:yt}),K=new ut(i,G);K.updateMatrixWorld(!0);const ee=new Ds(D,p.boreVec.clone()).intersectObject(K,!1);if(G.dispose(),ee.length>0)return null;const Me=36,fe=new Float64Array(Me).fill(1/0),Ne=new Float64Array(Me),Ve=new Float64Array(Me),he=Math.max(.4,x*.28);for(let Ce=0;Ce<r.count;Ce++){const $e=c(Ce,p.boreIdx);if(Math.abs($e-T)>he)continue;const ot=c(Ce,p.uIdx),At=c(Ce,p.vIdx),Ot=Math.hypot(ot-Ue,At-ce);if(Ot<be*.55||Ot>be*1.45)continue;const Qt=Math.atan2(At-ce,ot-Ue),Pt=Math.floor((Qt+Math.PI)/(2*Math.PI)*Me)%Me;Ot<fe[Pt]&&(fe[Pt]=Ot,Ne[Pt]=ot,Ve[Pt]=At)}const pe=[];let De=0,Ie=0,Ee=0;for(let Ce=0;Ce<Me;Ce++)if(Number.isFinite(fe[Ce])){pe.push(fe[Ce]);const $e=(Ce+Me/2)%Me;Number.isFinite(fe[$e])&&(De+=.5*(Ne[Ce]+Ne[$e]),Ie+=.5*(Ve[Ce]+Ve[$e]),Ee++)}Ee>=8&&(Ue=De/Ee,ce=Ie/Ee);const qe=[];for(let Ce=0;Ce<Me;Ce++)Number.isFinite(fe[Ce])&&qe.push(Math.hypot(Ne[Ce]-Ue,Ve[Ce]-ce));qe.sort((Ce,$e)=>Ce-$e);const H=qe.length>=8?qe[Math.floor(qe.length*.5)]:be,_e=ie.length*O*O,me=Math.PI*H*H,Ae=Math.min(_e,me)/Math.max(_e,me,1e-4),de=new L,Q=[0,0,0];Q[p.uIdx]=Ue,Q[p.vIdx]=ce,Q[p.boreIdx]=T,de.set(Q[0],Q[1],Q[2]);const Le=H*2,Ye=Le>=10&&Le<=28?1.25:.7,dt=x<=Math.min(E,I)*1.05?1.2:.75,at=Ae*Ye*dt*Math.min(1,pe.length/24);return{detected:!0,boreAxis:b,basis:p,center:de,centerU:Ue,centerV:ce,midW:T,spanW:x,innerRadiusMm:H,innerDiameterMm:Le,circularity:Ae,score:at}}let l=null;for(const b of s){const p=h(b);p&&(!l||p.score>l.score)&&(l=p)}if(l)return l;const u=s[0],d=Eh(u),f=t.getCenter(new L),m=n[d.boreIdx],g=Math.max(5,Math.min(n[d.uIdx],n[d.vIdx])*.36);return{detected:!1,boreAxis:u,basis:d,center:f,centerU:[f.x,f.y,f.z][d.uIdx],centerV:[f.x,f.y,f.z][d.vIdx],midW:[f.x,f.y,f.z][d.boreIdx],spanW:m,innerRadiusMm:g,innerDiameterMm:g*2,circularity:0,score:0}}function S4(i,e,t={}){const{targetInnerDiamMm:n=e.innerDiameterMm,widthScalePct:s=100,wallDeltaMm:r=0,bottomTaperPct:a=0,comfortFitMm:o=0,draftDeg:c=0,flipTopBottom:h=!1}=t,l=i.clone(),u=l.getAttribute("position"),{basis:d,centerU:f,centerV:m,midW:g,spanW:b,innerRadiusMm:p}=e,M=Math.max(4,n*.5),v=M-p,_=ms(s/100,.4,2.5),A=ms(a/100,0,.55),w=Math.tan(ms(c,0,12)*Math.PI/180),P=Math.max(.5,b*.5),x=h?-1:1;if(Math.abs(v)<1e-4&&Math.abs(_-1)<1e-4&&Math.abs(r)<1e-4&&A<1e-4&&o<1e-4&&w<1e-5)return l.userData.boreCenter=e.center.clone(),l.userData.boreRadius=e.innerRadiusMm,l;const I=[0,0,0];for(let N=0;N<u.count;N++){I[0]=u.getX(N),I[1]=u.getY(N),I[2]=u.getZ(N);const O=I[d.uIdx]-f,B=I[d.vIdx]-m,J=I[d.boreIdx]-g,X=Math.hypot(O,B),se=X>1e-6?1/X:0,te=O*se,ae=B*se;let xe=X+v;if(Math.abs(r)>1e-4){const $=uo(p+.15,p+1.35,X);xe+=r*$}let He=J*_;if(A>1e-4){const $=.5*(1+ae*x),ne=1-A+A*Math.pow($,1.25);He*=ne}const Ze=ms(Math.abs(J)/P,0,1);if(o>1e-4){const $=uo(p+1.15,p+.12,X);xe+=o*Math.pow(Ze,2)*$}if(w>1e-5){const $=Math.abs(He),ne=Math.min($*w,.85),oe=uo(p+.35,p+1.4,X),Se=1-oe;xe+=ne*(.55*Se-.9*oe)}xe=Math.max(.5,xe),I[d.uIdx]=f+xe*te,I[d.vIdx]=m+xe*ae,I[d.boreIdx]=g+He,u.setXYZ(N,I[0],I[1],I[2])}u.needsUpdate=!0,l.computeBoundingBox();const T=l.boundingBox,F=.5*(T.min.x+T.max.x),z=.5*(T.min.y+T.max.y),V=T.min.z;return l.translate(-F,-z,-V),l.computeBoundingBox(),l.computeBoundingSphere(),l.computeVertexNormals(),l.userData.boreCenter=new L(e.center.x-F,e.center.y-z,e.center.z-V),l.userData.boreRadius=M,l}function Ea(i,e){i.computeBoundingBox();const t=i.boundingBox,n=i.getAttribute("position"),s=u=>{const d=Math.abs(u.x),f=Math.abs(u.y),m=Math.abs(u.z);return m>=d&&m>=f?u.z>=0?"+Z":"-Z":f>=d&&f>=m?u.y>=0?"+Y":"-Y":u.x>=0?"+X":"-X"};if(e&&e.detected){const{basis:u,centerU:d,centerV:f}=e,m=36,g=new Float64Array(m).fill(0),b=[0,0,0];for(let _=0;_<n.count;_++){b[0]=n.getX(_),b[1]=n.getY(_),b[2]=n.getZ(_);const A=b[u.uIdx]-d,w=b[u.vIdx]-f,P=Math.hypot(A,w),x=Math.atan2(w,A),E=Math.floor((x+Math.PI)/(2*Math.PI)*m)%m;P>g[E]&&(g[E]=P)}const p=[];let M=0,v=0;for(let _=0;_<m;_++)g[_]>0&&(p.push(g[_]),g[_]>v&&(v=g[_],M=_));if(p.length>=12){p.sort((w,P)=>w-P);const _=p[Math.floor(p.length*.4)],A=v-_;if(A>=6.8){const w=(M+.5)/m*2*Math.PI-Math.PI,P=Math.cos(w),x=Math.sin(w),E=_+Math.max(2,A*.25),I=_+A*.72;let T=1/0,F=-1/0,z=0;for(let N=0;N<n.count;N++){b[0]=n.getX(N),b[1]=n.getY(N),b[2]=n.getZ(N);const O=b[u.uIdx]-d,B=b[u.vIdx]-f,J=O*P+B*x;if(J>=E&&J<=I){const X=-O*x+B*P;X<T&&(T=X),X>F&&(F=X),z++}}const V=z>=6?F-T:1/0;if(z>=6&&V<_*1.55){const N=new L().addScaledVector(u.uVec,P).addScaledVector(u.vVec,x).normalize();return{detected:!0,lengthMm:A,side:s(N),reason:`Stalk extending ~${A.toFixed(1)} mm on ${s(N)}`}}}}return{detected:!1,lengthMm:0,side:null,reason:null}}const r=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z],a=[0,1,2].sort((u,d)=>r[d]-r[u]),o=a[0],c=a[1],h=r[o],l=r[c];if(h>=26&&l>=10){const d=[t.min.x,t.min.y,t.min.z][o],f=new Float64Array(24).fill(1/0),m=new Float64Array(24).fill(-1/0),g=[0,0,0];for(let A=0;A<n.count;A++){g[0]=n.getX(A),g[1]=n.getY(A),g[2]=n.getZ(A);const w=ms(Math.floor((g[o]-d)/h*24),0,23),P=g[c];P<f[w]&&(f[w]=P),P>m[w]&&(m[w]=P)}const b=Array.from({length:24},(A,w)=>Number.isFinite(f[w])?m[w]-f[w]:0),p=h/24,M=A=>{const w=Math.floor(12),P=[];for(let O=0;O<w;O++){const B=A?O:23-O;P.push(b[B])}const x=P[0],E=P[1];let I=-1,T=1/0;for(let O=2;O<Math.min(P.length,10);O++){const B=P[O];B>.5&&B<T&&(T=B,I=O)}let F=0,z=0;for(let O=0;O<P.length;O++){const B=P[O];if(B<l*.45&&B>.5)z++,F=O+1;else if(O<=4&&B<l*.72)F=O+1;else break}const V=F*p;if(I>=2&&T<l*.44&&x>=E*.92&&x>T*1.18&&V>=8.5&&z>=2||V>=11.5&&z>=5){const O=new L;return O.setComponent(o,A?-1:1),{detected:!0,lengthMm:V,side:s(O),reason:`Stalk extending ~${V.toFixed(1)} mm on ${s(O)}`}}return null},v=M(!0);if(v)return v;const _=M(!1);if(_)return _}return{detected:!1,lengthMm:0,side:null,reason:null}}class y4 extends va{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new au(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},n,s)}parse(e){function t(h){const l=new DataView(h),u=32/8*3+32/8*3*3+16/8,d=l.getUint32(80,!0);if(80+32/8+d*u===l.byteLength)return!0;const m=[115,111,108,105,100];for(let g=0;g<5;g++)if(n(m,l,g))return!1;return!0}function n(h,l,u){for(let d=0,f=h.length;d<f;d++)if(h[d]!==l.getUint8(u+d))return!1;return!0}function s(h){const l=new DataView(h),u=l.getUint32(80,!0);let d,f,m,g=!1,b,p,M,v,_;for(let T=0;T<70;T++)l.getUint32(T,!1)==1129270351&&l.getUint8(T+4)==82&&l.getUint8(T+5)==61&&(g=!0,b=new Float32Array(u*3*3),p=l.getUint8(T+6)/255,M=l.getUint8(T+7)/255,v=l.getUint8(T+8)/255,_=l.getUint8(T+9)/255);const A=84,w=50,P=new _t,x=new Float32Array(u*3*3),E=new Float32Array(u*3*3),I=new tt;for(let T=0;T<u;T++){const F=A+T*w,z=l.getFloat32(F,!0),V=l.getFloat32(F+4,!0),N=l.getFloat32(F+8,!0);if(g){const O=l.getUint16(F+48,!0);(O&32768)===0?(d=(O&31)/31,f=(O>>5&31)/31,m=(O>>10&31)/31):(d=p,f=M,m=v)}for(let O=1;O<=3;O++){const B=F+O*12,J=T*3*3+(O-1)*3;x[J]=l.getFloat32(B,!0),x[J+1]=l.getFloat32(B+4,!0),x[J+2]=l.getFloat32(B+8,!0),E[J]=z,E[J+1]=V,E[J+2]=N,g&&(I.setRGB(d,f,m,hn),b[J]=I.r,b[J+1]=I.g,b[J+2]=I.b)}}return P.setAttribute("position",new Lt(x,3)),P.setAttribute("normal",new Lt(E,3)),g&&(P.setAttribute("color",new Lt(b,3)),P.hasColors=!0,P.alpha=_),P}function r(h){const l=new _t,u=/solid([\s\S]*?)endsolid/g,d=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/;let m=0;const g=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,b=new RegExp("vertex"+g+g+g,"g"),p=new RegExp("normal"+g+g+g,"g"),M=[],v=[],_=[],A=new L;let w,P=0,x=0,E=0;for(;(w=u.exec(h))!==null;){x=E;const I=w[0],T=(w=f.exec(I))!==null?w[1]:"";for(_.push(T);(w=d.exec(I))!==null;){let V=0,N=0;const O=w[0];for(;(w=p.exec(O))!==null;)A.x=parseFloat(w[1]),A.y=parseFloat(w[2]),A.z=parseFloat(w[3]),N++;for(;(w=b.exec(O))!==null;)M.push(parseFloat(w[1]),parseFloat(w[2]),parseFloat(w[3])),v.push(A.x,A.y,A.z),V++,E++;N!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),V!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}const F=x,z=E-x;l.userData.groupNames=_,l.addGroup(F,z,P),P++}return l.setAttribute("position",new xt(M,3)),l.setAttribute("normal",new xt(v,3)),l}function a(h){return typeof h!="string"?new TextDecoder().decode(h):h}function o(h){if(typeof h=="string"){const l=new Uint8Array(h.length);for(let u=0;u<h.length;u++)l[u]=h.charCodeAt(u)&255;return l.buffer||l}else return h}const c=o(e);return t(c)?s(c):r(a(e))}}const E4=new y4;function w4(i){const e=E4.parse(i);e.computeBoundingBox();const t=e.boundingBox,n=.5*(t.min.x+t.max.x),s=.5*(t.min.y+t.max.y),r=t.min.z;return e.translate(-n,-s,-r),e.computeBoundingBox(),e.computeBoundingSphere(),e.getAttribute("normal")||e.computeVertexNormals(),e}function T4(i,e=1){const t=i.getAttribute("position"),n=i.getIndex(),s=n?n.count/3:t.count/3,r=new L,a=new L,o=new L,c=new L,h=new L;let l=0,u=0;for(let M=0;M<s;M++){const v=n?n.getX(M*3):M*3,_=n?n.getX(M*3+1):M*3+1,A=n?n.getX(M*3+2):M*3+2;r.fromBufferAttribute(t,v).multiplyScalar(e),a.fromBufferAttribute(t,_).multiplyScalar(e),o.fromBufferAttribute(t,A).multiplyScalar(e),c.crossVectors(a,o),l+=r.dot(c)/6,h.subVectors(a,r),c.subVectors(o,r),u+=.5*h.cross(c).length()}i.computeBoundingBox();const d=i.boundingBox,f=(d.max.x-d.min.x)*e,m=(d.max.y-d.min.y)*e,g=(d.max.z-d.min.z)*e,b=Math.abs(l),p=b/1e3;return{triangleCount:Math.round(s),signedVolumeMm3:l,volumeMm3:b,volumeCm3:p,surfaceAreaMm2:u,sizeX:f,sizeY:m,sizeZ:g,invertedNormals:l<0}}function dl(i,e={}){const{pullAxis:t="z",partingCoord:n=null,singleSided:s=!1,toleranceDeg:r=1.2}=e;i.computeBoundingBox();const a=i.boundingBox,o=t==="x"?0:t==="y"?1:2,c=[a.min.x,a.min.y,a.min.z][o],h=[a.max.x,a.max.y,a.max.z][o],l=n!==null?n:s?c:.5*(c+h),u=i.getAttribute("position"),d=i.getIndex(),f=Math.floor(d?d.count/3:u.count/3),m=new L,g=new L,b=new L,p=new L,M=new L,v=new L,_=-Math.sin(r*Math.PI/180),A=Math.sin(r*Math.PI/180);let w=0,P=0,x=0;for(let E=0;E<f;E++){const I=d?d.getX(E*3):E*3,T=d?d.getX(E*3+1):E*3+1,F=d?d.getX(E*3+2):E*3+2;m.fromBufferAttribute(u,I),g.fromBufferAttribute(u,T),b.fromBufferAttribute(u,F),p.subVectors(g,m),M.subVectors(b,m),v.crossVectors(p,M);const z=.5*v.length();if(z<1e-8)continue;v.normalize();const V=o===0?(m.x+g.x+b.x)/3:o===1?(m.y+g.y+b.y)/3:(m.z+g.z+b.z)/3;if(Math.abs(V-l)<.08)continue;const N=s||V>=l?1:-1,B=(o===0?v.x:o===1?v.y:v.z)*N;w+=z,B<_?P+=z:B<A&&(x+=z)}return{undercutPct:w>0?P/w*100:0,verticalPct:w>0?x/w*100:0,cleanRelease:w>0?P/w<.005:!0}}function bs(i,e={}){const{scale:t=1,headerText:n="Ring Foundry Studio - Sand Casting Pattern (mm)"}=e,s=i.getAttribute("position"),r=i.getIndex(),a=Math.floor(r?r.count/3:s.count/3);i.computeBoundingBox();const o=-i.boundingBox.min.z*t,c=84+a*50,h=new ArrayBuffer(c),l=new DataView(h),d=new TextEncoder().encode(n.slice(0,79));for(let _=0;_<80;_++)l.setUint8(_,_<d.length?d[_]:32);l.setUint32(80,a,!0);const f=new L,m=new L,g=new L,b=new L,p=new L,M=new L;let v=84;for(let _=0;_<a;_++){const A=r?r.getX(_*3):_*3,w=r?r.getX(_*3+1):_*3+1,P=r?r.getX(_*3+2):_*3+2;f.fromBufferAttribute(s,A).multiplyScalar(t),m.fromBufferAttribute(s,w).multiplyScalar(t),g.fromBufferAttribute(s,P).multiplyScalar(t),f.z+=o,m.z+=o,g.z+=o,b.subVectors(m,f),p.subVectors(g,f),M.crossVectors(b,p),M.lengthSq()>1e-18?M.normalize():M.set(0,0,1),l.setFloat32(v,M.x,!0),v+=4,l.setFloat32(v,M.y,!0),v+=4,l.setFloat32(v,M.z,!0),v+=4,l.setFloat32(v,f.x,!0),v+=4,l.setFloat32(v,f.y,!0),v+=4,l.setFloat32(v,f.z,!0),v+=4,l.setFloat32(v,m.x,!0),v+=4,l.setFloat32(v,m.y,!0),v+=4,l.setFloat32(v,m.z,!0),v+=4,l.setFloat32(v,g.x,!0),v+=4,l.setFloat32(v,g.y,!0),v+=4,l.setFloat32(v,g.z,!0),v+=4,l.setUint16(v,0,!0),v+=2}return h}function $r(i,e){const t=new Blob([i],{type:"application/octet-stream"}),n=URL.createObjectURL(t),s=document.createElement("a");s.href=n,s.download=e,document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(()=>URL.revokeObjectURL(n),1500)}function A4({pullAxis:i=new L(0,0,1),partingPlaneCoord:e=0,minDraftDeg:t=1.5,clippingPlanes:n=[]}={}){return new Pn({clipping:!0,clippingPlanes:n,side:yt,uniforms:{uPullAxis:{value:i.clone().normalize()},uPartingCoord:{value:e},uMinSin:{value:Math.sin(t*Math.PI/180)},uLightDir1:{value:new L(.55,.75,.35).normalize()},uLightDir2:{value:new L(-.6,-.3,.7).normalize()}},vertexShader:`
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
    `})}const Ri={bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5},ds={widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4},Mu={bell:"Flared trumpet pouring cup, waisted neck, and curved oval gate hugging the shank (matches jeweler casting sprues).",cone:"Classic straight conical taper from pouring cup to ring shank — fast and simple to pack.",cylinder:"Non-tapered solid straight cylinder sprue — uniform diameter end-to-end.",fan:"Thin wide fishtail ribbon gate — feeds wide bands evenly and files off cleanly.",ybranch:"Shared pouring cup splitting into two angled feeder arms — great for heavy signet rings."},C={mode:"creator",creator:{useCustomDiameter:!1,usSize:9,customDiameterMm:18.95,alloyId:"silver925",shrinkagePct:1.8,profile:"comfort",bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5,signetShape:"oval",signetFaceWidthMm:12,signetTopThicknessMm:4.4,signetText:"",signetFont:"bookman",signetTextScalePct:62,signetTextHeightMm:.75,signetTextRotationDeg:0,patternMode:"full",printOrientation:"flat",includeSprue:!1,includeVents:!1,sprueStyle:"cylinder",sprueDiameterMm:3.5,sprueLengthMm:14},pendant:{shape:"coin",letterChar:"A",letterFont:"bookman",letterBailLayout:"auto",letterBailOffsetPct:0,profile:"flat_bevel",bailStyle:"solid_tab",bailHoleDiamMm:3.6,widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4,alloyId:"silver925",shrinkagePct:1.8,includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueDiameterMm:3.5,sprueLengthMm:14,printOrientation:"flat",includeVents:!1},flask:{lengthIn:4.25,widthIn:2.75,rotated:!1,safeMarginMm:12,showFlask:!0},viewer:{files:[],activeFileId:null,scaleMode:"deform",scaleFactor:1,deform:{forcedBoreAxis:"auto",showBoreGuide:!0,sizeTouched:!1,targetUsSize:9,shrinkPct:0,widthScalePct:100,wallDeltaMm:0,bottomTaperPct:0,flipTopBottom:!1,comfortFitMm:0,draftDeg:0},includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueSide:"-y",sprueDiameterMm:3.5,sprueLengthMm:14,sprueEmbedMm:1.2,standOnSprueBase:!0,includeVents:!1,clipAxis:"off",clipFraction:.5,caliperActive:!1,caliperPoints:[],lastCaliperMm:null},viewport:{materialPreset:"silver",pullAxis:"z",wireframe:!1,showPartingPlane:!1,showGrid:!0}},k=i=>document.getElementById(i),S={workspace:k("workspace"),mobileExpand3dBtn:k("mobile-expand-3d-btn"),mobileDrawerTabs:k("mobile-drawer-tabs"),tabCreator:k("tab-creator"),tabPendant:k("tab-pendant"),tabViewer:k("tab-viewer"),loadedCountBadge:k("loaded-count-badge"),panelCreator:k("panel-creator"),panelPendant:k("panel-pendant"),panelViewer:k("panel-viewer"),globalStlInput:k("global-stl-input"),viewerStlInput:k("viewer-stl-input"),emptyStlInput:k("empty-stl-input"),headerExportBtn:k("header-export-btn"),customDiamToggle:k("custom-diam-toggle"),usSizeControls:k("us-size-controls"),customDiamControls:k("custom-diam-controls"),usSizeSlider:k("us-size-slider"),usSizeReadout:k("us-size-readout"),customDiamInput:k("custom-diam-input"),convDiam:k("conv-diam"),convEu:k("conv-eu"),convUk:k("conv-uk"),printedDiamBadge:k("printed-diam-badge"),alloyPreset:k("alloy-preset"),shrinkageSlider:k("shrinkage-slider"),shrinkageReadout:k("shrinkage-readout"),alloyNote:k("alloy-note"),profileGrid:k("profile-grid"),profileDesc:k("profile-desc"),signetOptions:k("signet-options"),signetShapeGrid:k("signet-shape-grid"),signetShapeDesc:k("signet-shape-desc"),signetFaceWidth:k("signet-face-width"),signetFaceWidthVal:k("signet-face-width-val"),signetTopThick:k("signet-top-thick"),signetTopThickVal:k("signet-top-thick-val"),signetTextInput:k("signet-text-input"),signetTextClear:k("signet-text-clear"),signetTextControls:k("signet-text-controls"),signetFontSelect:k("signet-font-select"),signetTextScale:k("signet-text-scale"),signetTextScaleVal:k("signet-text-scale-val"),signetTextHeight:k("signet-text-height"),signetTextHeightVal:k("signet-text-height-val"),signetTextRotGroup:k("signet-text-rot-group"),bandWidth:k("band-width"),bandWidthVal:k("band-width-val"),bottomTaper:k("bottom-taper"),bottomTaperVal:k("bottom-taper-val"),wallThick:k("wall-thick"),wallThickVal:k("wall-thick-val"),thinWallWarn:k("thin-wall-warn"),comfortFit:k("comfort-fit"),comfortFitVal:k("comfort-fit-val"),edgeRound:k("edge-round"),edgeRoundVal:k("edge-round-val"),draftAngle:k("draft-angle"),draftAngleVal:k("draft-angle-val"),resetDimsBtn:k("reset-dims-btn"),patternModeGroup:k("pattern-mode-group"),splitModeHint:k("split-mode-hint"),orientationGroup:k("orientation-group"),orientationHint:k("orientation-hint"),includeSprue:k("include-sprue"),includeVents:k("include-vents"),sprueOptions:k("sprue-options"),creatorSprueStyle:k("creator-sprue-style"),creatorSprueDesc:k("creator-sprue-desc"),sprueDiam:k("sprue-diam"),sprueDiamVal:k("sprue-diam-val"),sprueLen:k("sprue-len"),sprueLenVal:k("sprue-len-val"),creatorExportBtn:k("creator-export-btn"),sendToViewerBtn:k("send-to-viewer-btn"),exportFilenamePreview:k("export-filename-preview"),pendantShapeGrid:k("pendant-shape-grid"),pendantShapeDesc:k("pendant-shape-desc"),pendantLetterOptions:k("pendant-letter-options"),pendantLetterInput:k("pendant-letter-input"),pendantLetterFont:k("pendant-letter-font"),pendantLetterBailLayout:k("pendant-letter-bail-layout"),pendantLetterNudgeWrap:k("pendant-letter-nudge-wrap"),pendantLetterNudge:k("pendant-letter-nudge"),pendantLetterNudgeVal:k("pendant-letter-nudge-val"),pendantBalanceNote:k("pendant-balance-note"),pendantProfileGrid:k("pendant-profile-grid"),pendantProfileDesc:k("pendant-profile-desc"),pendantBailGroup:k("pendant-bail-group"),pendantBailDesc:k("pendant-bail-desc"),pendantBailSizeWrap:k("pendant-bail-size-wrap"),pendantBailHole:k("pendant-bail-hole"),pendantBailHoleVal:k("pendant-bail-hole-val"),pendantResetDimsBtn:k("pendant-reset-dims-btn"),pendantWidth:k("pendant-width"),pendantWidthVal:k("pendant-width-val"),pendantHeight:k("pendant-height"),pendantHeightVal:k("pendant-height-val"),pendantThick:k("pendant-thick"),pendantThickVal:k("pendant-thick-val"),pendantThinWarn:k("pendant-thin-warn"),pendantBevel:k("pendant-bevel"),pendantBevelVal:k("pendant-bevel-val"),pendantDraft:k("pendant-draft"),pendantDraftVal:k("pendant-draft-val"),pendantAlloyPreset:k("pendant-alloy-preset"),pendantShrinkSlider:k("pendant-shrink-slider"),pendantShrinkVal:k("pendant-shrink-val"),pendantIncludeSprue:k("pendant-include-sprue"),pendantSprueOptions:k("pendant-sprue-options"),pendantSprueStyle:k("pendant-sprue-style"),pendantSprueDiam:k("pendant-sprue-diam"),pendantSprueDiamVal:k("pendant-sprue-diam-val"),pendantSprueLen:k("pendant-sprue-len"),pendantSprueLenVal:k("pendant-sprue-len-val"),pendantSprueUpright:k("pendant-sprue-upright"),pendantIncludeVents:k("pendant-include-vents"),pendantExportBtn:k("pendant-export-btn"),pendantToViewerBtn:k("pendant-to-viewer-btn"),pendantFilenamePreview:k("pendant-filename-preview"),stlDropBox:k("stl-drop-box"),stlFileList:k("stl-file-list"),caliperToggleBtn:k("caliper-toggle-btn"),caliperResult:k("caliper-result"),caliperDistMm:k("caliper-dist-mm"),caliperUsSize:k("caliper-us-size"),caliperClearBtn:k("caliper-clear-btn"),caliperBanner:k("caliper-banner"),clipAxisGroup:k("clip-axis-group"),clipSliderWrap:k("clip-slider-wrap"),clipSlider:k("clip-slider"),clipVal:k("clip-val"),viewerRotateGroup:k("viewer-rotate-group"),viewerLayFlatBtn:k("viewer-lay-flat-btn"),viewerStandUpBtn:k("viewer-stand-up-btn"),viewerResetAdjBtn:k("viewer-reset-adj-btn"),scaleModeGroup:k("scale-mode-group"),scaleDeformPanel:k("scale-deform-panel"),scalePercentPanel:k("scale-percent-panel"),boreDetectedVal:k("bore-detected-val"),boreAxisGroup:k("bore-axis-group"),showBoreGuide:k("show-bore-guide"),deformUsSize:k("deform-us-size"),deformUsVal:k("deform-us-val"),deformShrinkPct:k("deform-shrink-pct"),deformShrinkVal:k("deform-shrink-val"),deformWidthPct:k("deform-width-pct"),deformWidthVal:k("deform-width-val"),deformWallMm:k("deform-wall-mm"),deformWallVal:k("deform-wall-val"),deformTaperPct:k("deform-taper-pct"),deformTaperVal:k("deform-taper-val"),deformFlipTop:k("deform-flip-top"),deformComfortMm:k("deform-comfort-mm"),deformComfortVal:k("deform-comfort-val"),deformDraftDeg:k("deform-draft-deg"),deformDraftVal:k("deform-draft-val"),viewerScaleSlider:k("viewer-scale-slider"),viewerScaleVal:k("viewer-scale-val"),viewerSprueDetectedBanner:k("viewer-sprue-detected-banner"),viewerSprueDetectedMsg:k("viewer-sprue-detected-msg"),viewerSprueOverride:k("viewer-sprue-override"),viewerSprueToggleRow:k("viewer-sprue-toggle-row"),viewerIncludeSprue:k("viewer-include-sprue"),viewerSprueOptions:k("viewer-sprue-options"),viewerSprueStyle:k("viewer-sprue-style"),viewerSprueDesc:k("viewer-sprue-desc"),viewerSprueSideGroup:k("viewer-sprue-side-group"),viewerSprueDiam:k("viewer-sprue-diam"),viewerSprueDiamVal:k("viewer-sprue-diam-val"),viewerSprueLen:k("viewer-sprue-len"),viewerSprueLenVal:k("viewer-sprue-len-val"),viewerSprueEmbed:k("viewer-sprue-embed"),viewerSprueEmbedVal:k("viewer-sprue-embed-val"),viewerStandOnSprue:k("viewer-stand-on-sprue"),viewerIncludeVents:k("viewer-include-vents"),viewerExportBtn:k("viewer-export-btn"),viewportWrap:k("viewport-wrap"),viewport:k("viewport"),navLegend:k("nav-legend"),navLegendText:k("nav-legend-text"),navLegendClose:k("nav-legend-close"),qnavZoomIn:k("qnav-zoom-in"),qnavZoomOut:k("qnav-zoom-out"),qnavCenter:k("qnav-center"),qnavSpin:k("qnav-spin"),qnavHelp:k("qnav-help"),dragOverlay:k("drag-overlay"),draftLegend:k("draft-legend"),pullAxisGroup:k("pull-axis-group"),viewerEmptyState:k("viewer-empty-state"),loadPatternIntoViewer:k("load-pattern-into-viewer"),materialGroup:k("material-group"),toggleWireframe:k("toggle-wireframe"),toggleParting:k("toggle-parting"),toggleFlask:k("toggle-flask"),toggleGrid:k("toggle-grid"),cameraGroup:k("camera-group"),noSprueModal:k("nosprue-modal"),noSprueAddBtn:k("nosprue-add-btn"),noSprueExportAnywayBtn:k("nosprue-export-anyway-btn"),noSprueCancelBtn:k("nosprue-cancel-btn"),flaskFitBadge:k("flask-fit-badge"),flaskLenIn:k("flask-len-in"),flaskWidIn:k("flask-wid-in"),flaskMmReadout:k("flask-mm-readout"),flaskRotateBtn:k("flask-rotate-btn"),activeSourceBadge:k("active-source-badge"),statX:k("stat-x"),statY:k("stat-y"),statZ:k("stat-z"),statVol:k("stat-vol"),statTris:k("stat-tris"),statNormals:k("stat-normals"),weightNote:k("weight-note"),weightPieceCol:k("weight-piece-col"),weightTbody:k("weight-tbody"),foundryChecklist:k("foundry-checklist")},vi=new Xh,Nt=new un(40,1,.1,2e3);Nt.position.set(34,30,38);const Jt=new Qp({antialias:!0,alpha:!0});Jt.setPixelRatio(Math.min(window.devicePixelRatio,2));Jt.toneMapping=gl;Jt.toneMappingExposure=1.15;Jt.localClippingEnabled=!0;S.viewport.appendChild(Jt.domElement);const C4=new cl(Jt);vi.environment=C4.fromScene(new pm,.04).texture;const Su=new zl(16774890,1.35);Su.position.set(45,70,50);vi.add(Su);const yu=new zl(12177653,.55);yu.position.set(-55,25,-40);vi.add(yu);const Eu=new zl(16172924,.45);Eu.position.set(0,-35,-50);vi.add(Eu);const Vl=()=>window.matchMedia("(max-width: 900px)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0,it=new tm(Nt,Jt.domElement);it.enableDamping=!0;it.dampingFactor=.08;it.rotateSpeed=Vl()?.72:.9;it.zoomSpeed=.95;it.panSpeed=.85;it.enablePan=!Vl();it.zoomToCursor=!1;it.minDistance=8;it.maxDistance=400;it.autoRotate=!1;it.autoRotateSpeed=2;it.touches={ONE:bi.ROTATE,TWO:bi.DOLLY_PAN};it.target.set(0,3,0);let ua=!1;function Qs(){const i=C.viewport.materialPreset==="draft",e=!ua&&!i,t=Vl();it.enablePan=!t,it.rotateSpeed=t?.72:.9,S.navLegend.classList.toggle("hidden",!e),S.qnavHelp.classList.toggle("hidden",!ua||i),S.navLegendText.textContent=t?"1-finger: Rotate · 2-finger pinch: Zoom · Double-tap: Center":"Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Double-click: Center"}const Gl=new Jn,P4=new hu(140,14,4937064,2633533),wu=new hu(140,140,2106931,1843242);wu.position.y=-.02;Gl.add(P4,wu);vi.add(Gl);const Fs=new Jn;Fs.rotation.x=-Math.PI/2;vi.add(Fs);const fi=new Jn;Fs.add(fi);function fl(){var h,l;for(;fi.children.length;){const u=fi.children.pop();(h=u.geometry)==null||h.dispose(),(l=u.material)==null||l.dispose()}fi.visible=C.flask.showFlask;const i=Math.max(25,(Number(C.flask.lengthIn)||4.25)*25.4),e=Math.max(25,(Number(C.flask.widthIn)||2.75)*25.4),t=C.flask.rotated?i:e,n=C.flask.rotated?e:i,s=C.flask.safeMarginMm,r=(u,d,f,m,g=!1)=>{const b=u*.5,p=d*.5,M=[new L(-b,-p,f),new L(b,-p,f),new L(b,p,f),new L(-b,p,f),new L(-b,-p,f)],v=new _t().setFromPoints(M),_=g?new $1({color:m,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Ps({color:m,transparent:!0,opacity:.92}),A=new xa(v,_);return g&&A.computeLineDistances(),A};fi.add(r(t,n,.12,15051084,!1));const a=Math.max(4,t-s*2),o=Math.max(4,n-s*2);fi.add(r(a,o,.14,3458939,!0));const c=new ut(new Ls(a,o),new Rn({color:3458939,transparent:!0,opacity:.04,side:yt,depthWrite:!1}));c.position.z=.06,fi.add(c),S.flaskMmReadout.textContent=`${t.toFixed(1)} × ${n.toFixed(1)} mm (${s} mm safe wall)`}const nn=new Jn;Fs.add(nn);const Zr=new Zn(new L(0,-1,0),1e3),mi=[],R4=new Ls(60,60),L4=new Rn({color:15051084,transparent:!0,opacity:.16,side:yt,depthWrite:!1}),Sn=new ut(R4,L4);Sn.visible=!1;Fs.add(Sn);const pr=new Jn;vi.add(pr);const wh={silver:new zi({color:15265008,metalness:.94,roughness:.17,side:yt}),gold:new zi({color:15713115,metalness:.95,roughness:.16,side:yt}),bronze:new zi({color:13207630,metalness:.91,roughness:.23,side:yt}),pla:new zi({color:5215689,metalness:.06,roughness:.52,side:yt})},da=A4({pullAxis:new L(0,0,1),partingPlaneCoord:0,minDraftDeg:1.5});let Ms=null,fn=null,gs=null,jn=null,Wt=null,En=null,di=null,yn=null;const D4=new zi({color:15047500,metalness:.72,roughness:.28,side:yt});function I4(){const i=C.viewport.materialPreset==="draft"?da:wh[C.viewport.materialPreset]||wh.silver;return i.clippingPlanes=mi,i.needsUpdate=!0,i}function rn(){return C.viewer.files.find(i=>i.id===C.viewer.activeFileId)||null}function Tu(i){const e=C.viewer.deform;return!e.sizeTouched&&e.shrinkPct===0?i.innerDiameterMm:(e.sizeTouched?Bl(e.targetUsSize):i.innerDiameterMm)*gr(e.shrinkPct)}function mr(){gs&&(gs.dispose(),gs=null);const i=rn();if(!i||C.viewer.scaleMode!=="deform")return;const e=C.viewer.deform,t=Tu(i.boreInfo);gs=S4(i.geometry,i.boreInfo,{targetInnerDiamMm:t,widthScalePct:e.widthScalePct,wallDeltaMm:e.wallDeltaMm,bottomTaperPct:e.bottomTaperPct,comfortFitMm:e.comfortFitMm,draftDeg:e.draftDeg,flipTopBottom:e.flipTopBottom})}function sr(){if(C.mode==="creator")return{geometry:Ms,scale:1};if(C.mode==="pendant")return{geometry:fn,scale:1};const i=rn();return i?C.viewer.scaleMode==="deform"?(gs||mr(),{geometry:gs||i.geometry,scale:1}):{geometry:i.geometry,scale:C.viewer.scaleFactor}:{geometry:null,scale:1}}function vt(i=!1){Wt&&(nn.remove(Wt),Wt=null),En&&(nn.remove(En),En=null),jn&&(jn.dispose(),jn=null),yn&&(nn.remove(yn),yn.geometry.dispose(),yn.material.dispose(),yn=null),di&&(nn.remove(di),di.geometry.dispose(),di.material.dispose(),di=null),nn.position.set(0,0,0),nn.quaternion.identity();const{geometry:e,scale:t}=sr();if(S.viewerEmptyState.classList.toggle("hidden",!(C.mode==="viewer"&&!e)),!e){rr(null,1);return}const n=I4();if(Wt=new ut(e,n),Wt.scale.setScalar(t),nn.add(Wt),C.mode==="viewer"&&C.viewer.includeSprue){jn=vu(e,t,{attachSide:C.viewer.sprueSide,sprueStyle:C.viewer.sprueStyle,sprueDiameterMm:C.viewer.sprueDiameterMm,sprueLengthMm:C.viewer.sprueLengthMm,embedMm:C.viewer.sprueEmbedMm,includeVents:C.viewer.includeVents});const s=C.viewport.materialPreset==="draft"?da:D4;s.clippingPlanes=mi,s.needsUpdate=!0,En=new ut(jn,s),nn.add(En),C.viewer.standOnSprueBase&&nn.quaternion.copy(kl(C.viewer.sprueSide)),nn.updateMatrixWorld(!0);const r=new ct().copy(Fs.matrixWorld).invert(),a=new Vn;for(const h of[Wt,En]){h.geometry.computeBoundingBox();const l=h.geometry.boundingBox.clone(),u=new ct().multiplyMatrices(r,h.matrixWorld);l.applyMatrix4(u),a.union(l)}const o=.5*(a.min.x+a.max.x),c=.5*(a.min.y+a.max.y);nn.position.set(-o,-c,-a.min.z)}if(C.viewport.wireframe){const s=new Rn({color:724242,wireframe:!0,transparent:!0,opacity:.35,clippingPlanes:mi});yn=new ut(e.clone(),s),yn.scale.setScalar(t*1.001),nn.add(yn)}if(C.mode==="viewer"&&C.viewer.scaleMode==="deform"&&C.viewer.deform.showBoreGuide){const s=rn();if(s!=null&&s.boreInfo){const r=e.userData.boreCenter||s.boreInfo.center,a=e.userData.boreRadius||s.boreInfo.innerRadiusMm,{uVec:o,vVec:c}=s.boreInfo.basis,h=[],l=72;for(let f=0;f<l;f++){const m=f/l*Math.PI*2;h.push(r.clone().addScaledVector(o,Math.cos(m)*a).addScaledVector(c,Math.sin(m)*a))}const u=new _t().setFromPoints(h),d=new Ps({color:s.boreInfo.detected?3458939:15772984,transparent:!0,opacity:.85,depthTest:!1});di=new r1(u,d),di.renderOrder=950,nn.add(di)}}Au(e,t),pl(),rr(e,t),i?ps():Cu()}function Au(i,e){i.computeBoundingBox();const t=i.boundingBox,n=(t.max.x-t.min.x)*e,s=(t.max.y-t.min.y)*e,r=(t.max.z-t.min.z)*e,a=Math.max(n,s,r,24),o=C.viewport.pullAxis;let c=new L(0,0,1),h=0;o==="z"?(c.set(0,0,1),h=C.mode==="creator"&&C.creator.patternMode!=="full"||C.mode==="pendant"&&(C.pendant.shape==="letter"||C.pendant.profile!=="double_sided")?t.min.z:.5*(t.min.z+t.max.z),Sn.rotation.set(0,0,0),Sn.position.set(.5*(t.min.x+t.max.x)*e,.5*(t.min.y+t.max.y)*e,h*e)):o==="y"?(c.set(0,1,0),h=.5*(t.min.y+t.max.y),Sn.rotation.set(Math.PI/2,0,0),Sn.position.set(.5*(t.min.x+t.max.x)*e,h*e,.5*(t.min.z+t.max.z)*e)):(c.set(1,0,0),h=.5*(t.min.x+t.max.x),Sn.rotation.set(0,Math.PI/2,0),Sn.position.set(h*e,.5*(t.min.y+t.max.y)*e,.5*(t.min.z+t.max.z)*e)),Sn.scale.setScalar(a*1.45/60),Sn.visible=C.viewport.showPartingPlane,da.uniforms.uPullAxis.value.copy(c),da.uniforms.uPartingCoord.value=h}function pl(){if(mi.length=0,C.mode==="viewer"&&C.viewer.clipAxis!=="off"&&Wt){const i=new Vn().setFromObject(Wt),e=C.viewer.clipFraction;if(C.viewer.clipAxis==="z"){const t=Bi.lerp(i.min.y,i.max.y,e);Zr.set(new L(0,-1,0),t)}else if(C.viewer.clipAxis==="x"){const t=Bi.lerp(i.min.x,i.max.x,e);Zr.set(new L(-1,0,0),t)}else if(C.viewer.clipAxis==="y"){const t=Bi.lerp(i.max.z,i.min.z,e);Zr.set(new L(0,0,1),-t)}mi.push(Zr)}Wt&&(Wt.material.clippingPlanes=mi,Wt.material.needsUpdate=!0),En&&(En.material.clippingPlanes=mi,En.material.needsUpdate=!0),yn&&(yn.material.clippingPlanes=mi,yn.material.needsUpdate=!0)}function Hl(){if(!Wt)return null;const i=new Vn().setFromObject(Wt);En&&i.expandByObject(En);const e=i.getBoundingSphere(new Wi),t=i.getSize(new L),n=i.getCenter(new L);return{worldBox:i,sphere:e,size:t,center:n}}function fa(){const i=it.enableDamping;it.enableDamping=!1,it.update(),it.enableDamping=i}function Cu(){const i=Hl();if(!i)return;const e=i.center.clone(),t=Nt.position.clone().sub(it.target);it.target.copy(e),Nt.position.copy(e).add(t),fa()}function ps(i="iso"){const e=Hl();if(!e)return;const{sphere:t,size:n,center:s}=e,r=window.matchMedia("(max-width: 900px)").matches,a=Math.max(t.radius,8),o=Bi.degToRad(Nt.fov),c=2*Math.atan(Math.tan(o*.5)*Math.max(.4,Nt.aspect)),h=Math.min(o,c)*.5,l=r?2.45:1.75,u=Math.max(24,a/Math.sin(h)*l),d=s.clone();if(it.target.copy(d),i==="top")Nt.position.set(d.x,d.y+u,d.z+.01);else if(i==="front")Nt.position.set(d.x,d.y+Math.max(n.y,8)*.12,d.z+u);else if(i==="side")Nt.position.set(d.x+u,d.y+Math.max(n.y,8)*.12,d.z);else{const f=new L(-.23,.56,.8).normalize();Nt.position.copy(d).addScaledVector(f,u)}fa()}function Th(i){const e=Hl();if(e){const s=Nt.position.clone().sub(it.target),r=Bi.clamp(s.length()*i,it.minDistance,it.maxDistance);s.setLength(r),it.target.copy(e.center),Nt.position.copy(e.center).add(s),fa();return}const t=Nt.position.clone().sub(it.target),n=Bi.clamp(t.length()*i,it.minDistance,it.maxDistance);t.setLength(n),Nt.position.copy(it.target).add(t),fa()}function Wl(){return C.creator.useCustomDiameter?Math.max(10,Math.min(32,Number(C.creator.customDiameterMm)||18.95)):Bl(C.creator.usSize)}function F4(){return Wl()*gr(C.creator.shrinkagePct)}function Xl(){const i=C.creator,e=Wl(),t=i.useCustomDiameter?`${e.toFixed(2)}mm`:`US${i.usSize}`,s={full:"",split_half:"-half",split_pair:"-splitpair",split_crown_shank:"-crown-shank",split_face_lr:"-split-face"}[i.patternMode]||"",r=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"",a=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",o=i.profile==="signet"?String(i.signetText||"").trim().replace(/[^a-zA-Z0-9]/g,""):"",c=o?`-${o}`:"",h=i.profile==="signet"?`-${i.signetShape}`:"";return`ring-${i.profile}${h}${c}-${t}${a}${s}${r}.stl`}function lt(i=!1){const e=C.creator,t=Wl(),n=F4();e.useCustomDiameter?br(t):e.usSize,S.usSizeReadout.textContent=`US ${ca(e.usSize)}`,S.convDiam.textContent=`${t.toFixed(2)} mm`,S.convEu.textContent=`${mm(t).toFixed(1)}`,S.convUk.textContent=bm(t),S.printedDiamBadge.textContent=`Print Ø ${n.toFixed(2)} mm`,S.shrinkageReadout.textContent=`${e.shrinkagePct.toFixed(1)}%`,S.bandWidthVal.textContent=`${e.bandWidthMm.toFixed(2)} mm`;const s=Math.max(1.8,e.bandWidthMm*(1-e.bottomTaperPct/100));S.bottomTaperVal.textContent=e.bottomTaperPct>0?`${e.bottomTaperPct.toFixed(0)}% (${s.toFixed(2)} mm)`:`0% (${e.bandWidthMm.toFixed(2)} mm)`,S.wallThickVal.textContent=`${e.wallThicknessMm.toFixed(1)} mm`,S.thinWallWarn.classList.toggle("hidden",e.wallThicknessMm>=1.5),S.comfortFitVal.textContent=`${e.comfortFitMm.toFixed(2)} mm`,S.edgeRoundVal.textContent=`${e.edgeRoundingMm.toFixed(2)} mm`,S.draftAngleVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,S.signetFaceWidthVal.textContent=`${e.signetFaceWidthMm.toFixed(1)} mm`,S.signetTopThickVal.textContent=`${e.signetTopThicknessMm.toFixed(1)} mm`,S.signetTextControls.classList.toggle("hidden",!String(e.signetText||"").trim()),S.signetTextScaleVal.textContent=`${e.signetTextScalePct.toFixed(0)}%`,S.signetTextHeightVal.textContent=`${e.signetTextHeightMm.toFixed(2)} mm`,S.sprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,S.sprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,S.signetOptions.classList.toggle("hidden",e.profile!=="signet"),S.sprueOptions.classList.toggle("hidden",!e.includeSprue),S.creatorSprueDesc.textContent=Mu[e.sprueStyle]||"",S.exportFilenamePreview.textContent=Xl();const r={full:"1-piece pattern pressed halfway into drag sand, then cope packed on top.",split_half:"Single flat-backed half (Z = 0) — prints support-free on FDM. Print 2 copies for cope & drag.",split_pair:"Both flat-backed side halves on Z = 0 — ready to slice & print with zero supports.",split_crown_shank:"Splits across 3 & 9 o’clock (Y = 0): entire Signet Face & raised letter stay intact facing straight UP on the Crown half!",split_face_lr:"Splits vertically across the face (12 & 6 o’clock, X = 0): Left & Right halves rest flat on their cut faces."};S.splitModeHint.textContent=r[e.patternMode]||r.full;const a=e.patternMode!=="full",o=a?"flat":e.printOrientation;for(const c of S.orientationGroup.querySelectorAll(".seg-btn"))c.classList.toggle("active",c.dataset.orient===o),c.dataset.orient==="upright"&&(c.disabled=a);S.orientationHint.textContent=a?"Split halves always lie flat on their cut faces (Z = 0) for crisp, support-free printing.":o==="upright"?e.includeSprue?"Flat pouring cup end of the sprue sits squarely on the build plate (Z = 0).":"Ring stands upright on the bottom shank (Z = 0).":"Ring lies flat on the build plate (Z = 0).",Ms&&Ms.dispose(),Ms=p4({profile:e.profile,innerDiameterMm:t,shrinkagePct:e.shrinkagePct,bandWidthMm:e.bandWidthMm,bottomTaperPct:e.bottomTaperPct,wallThicknessMm:e.wallThicknessMm,comfortFitMm:e.comfortFitMm,edgeRoundingMm:e.edgeRoundingMm,draftAngleDeg:e.draftAngleDeg,signetFaceWidthMm:Math.max(e.signetFaceWidthMm,e.bandWidthMm+1),signetTopThicknessMm:Math.max(e.signetTopThicknessMm,e.wallThicknessMm+.8),signetShape:e.signetShape,signetText:e.signetText,signetFont:e.signetFont,signetTextScalePct:e.signetTextScalePct,signetTextHeightMm:e.signetTextHeightMm,signetTextRotationDeg:e.signetTextRotationDeg,patternMode:e.patternMode,printOrientation:o,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm}),C.mode==="creator"&&(xi(!a&&o==="upright"?"y":"z"),vt(i))}function Yl(){const i=C.pendant,e=i.bailStyle==="none"?"":`-${i.bailStyle}`,t=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",n=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"",s=i.shape==="letter"?`-${String(i.letterChar||"A").trim().replace(/[^a-zA-Z0-9]/g,"")||"A"}-${i.letterFont}`:`-${i.profile}`;return`pendant-${i.shape}${s}-${i.widthMm.toFixed(0)}x${i.heightMm.toFixed(0)}mm${e}${t}${n}.stl`}function gt(i=!1){var n,s;const e=C.pendant,t=e.shape==="letter";S.pendantLetterOptions.classList.toggle("hidden",!t),S.pendantLetterNudgeWrap.classList.toggle("hidden",!t||e.letterBailLayout!=="single"),S.pendantLetterNudgeVal.textContent=`${e.letterBailOffsetPct>0?"+":""}${e.letterBailOffsetPct}%`,S.pendantWidthVal.textContent=`${e.widthMm.toFixed(1)} mm`,S.pendantHeightVal.textContent=`${e.heightMm.toFixed(1)} mm`,S.pendantThickVal.textContent=`${e.thicknessMm.toFixed(1)} mm`,S.pendantThinWarn.classList.toggle("hidden",e.thicknessMm>=2),S.pendantBevelVal.textContent=`${e.edgeBevelMm.toFixed(2)} mm`,S.pendantDraftVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,S.pendantBailHoleVal.textContent=`${e.bailHoleDiamMm.toFixed(1)} mm`,S.pendantBailSizeWrap.classList.toggle("hidden",e.bailStyle==="none"),S.pendantShrinkVal.textContent=`${e.shrinkagePct.toFixed(1)}%`,S.pendantSprueOptions.classList.toggle("hidden",!e.includeSprue),S.pendantSprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,S.pendantSprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,S.pendantFilenamePreview.textContent=Yl(),fn&&fn.dispose(),fn=v4({shape:e.shape,letterChar:e.letterChar,letterFont:e.letterFont,letterBailLayout:e.letterBailLayout,letterBailOffsetPct:e.letterBailOffsetPct,profile:e.profile,bailStyle:e.bailStyle,bailHoleDiamMm:e.bailHoleDiamMm,widthMm:e.widthMm,heightMm:e.heightMm,thicknessMm:e.thicknessMm,edgeBevelMm:e.edgeBevelMm,draftAngleDeg:e.draftAngleDeg,shrinkagePct:e.shrinkagePct,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm,printOrientation:e.printOrientation}),S.pendantBalanceNote.textContent=((s=(n=fn.userData)==null?void 0:n.balanceInfo)==null?void 0:s.note)||"",C.mode==="pendant"&&(xi(e.includeSprue&&e.printOrientation==="upright"?"y":"z"),vt(i))}let U4=1;async function Ah(i){const e=Array.from(i).filter(t=>t.name.toLowerCase().endsWith(".stl"));if(e.length){for(const t of e)try{const n=await t.arrayBuffer();pa(t.name,n,t.size)}catch(n){console.error("Failed to parse STL:",t.name,n),alert(`Could not read "${t.name}": ${n.message}`)}Ii("viewer")}}function pa(i,e,t=e.byteLength){const n=w4(e),s=ya(n,"auto"),r=Ea(n,s),a=`stl-${U4++}`;C.viewer.files.push({id:a,name:i,geometry:n,sizeBytes:t,boreInfo:s,existingSprue:r}),C.viewer.activeFileId=a,wa(),Yi(),ql()}function N4(i){C.viewer.activeFileId=i,wa(),Yi(),ql(),C.mode==="viewer"&&vt(!0)}function z4(i){var t;const e=C.viewer.files.findIndex(n=>n.id===i);e!==-1&&(C.viewer.files[e].geometry.dispose(),C.viewer.files.splice(e,1),C.viewer.activeFileId===i&&(C.viewer.activeFileId=((t=C.viewer.files[0])==null?void 0:t.id)||null,wa(),Yi()),ql(),C.mode==="viewer"&&vt(!0))}function ql(){const i=C.viewer.files.length;S.loadedCountBadge.textContent=String(i),S.loadedCountBadge.classList.toggle("hidden",i===0),S.viewerExportBtn.disabled=!C.viewer.activeFileId,S.stlFileList.innerHTML="";for(const e of C.viewer.files){const t=document.createElement("li");t.className=`file-item${e.id===C.viewer.activeFileId?" active":""}`;const n=document.createElement("div");n.style.minWidth="0";const s=document.createElement("div");s.className="file-item-name",s.textContent=e.name,s.title=e.name;const r=Math.max(1,Math.round(e.sizeBytes/1024)),a=document.createElement("div");a.className="file-item-meta",a.textContent=`${r.toLocaleString()} KB`,n.append(s,a);const o=document.createElement("button");o.type="button",o.className="file-remove-btn",o.title="Remove from list",o.textContent="×",o.addEventListener("click",c=>{c.stopPropagation(),z4(e.id)}),t.append(n,o),t.addEventListener("click",()=>N4(e.id)),S.stlFileList.appendChild(t)}}function xi(i){C.viewport.pullAxis=i;for(const e of S.pullAxisGroup.querySelectorAll(".seg-btn"))e.classList.toggle("active",e.dataset.pull===i)}function $l(i){var n;if(!i)return"z";if((n=i.boreInfo)!=null&&n.detected)return i.boreInfo.boreAxis;let e="z",t=1/0;for(const s of["z","y","x"]){const r=dl(i.geometry,{pullAxis:s,singleSided:!1});r.undercutPct<t&&(t=r.undercutPct,e=s)}return e}function fo(i){const e=rn();if(!e)return;i(e.geometry),e.geometry.computeBoundingBox();const t=e.geometry.boundingBox,n=.5*(t.min.x+t.max.x),s=.5*(t.min.y+t.max.y);e.geometry.translate(-n,-s,-t.min.z),e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere(),e.geometry.computeVertexNormals(),e.boreInfo=ya(e.geometry,"auto"),e.existingSprue=Ea(e.geometry,e.boreInfo),C.viewer.deform.forcedBoreAxis="auto";for(const r of S.boreAxisGroup.querySelectorAll(".seg-btn"))r.classList.toggle("active",r.dataset.baxis==="auto");xi($l(e)),ma(),Yi(),mr(),Oi(),vt(!1)}function wa(){C.viewer.scaleFactor=1,S.viewerScaleSlider.value="100";const i=rn(),e=C.viewer.deform;if(C.viewer.overrideSprueLock=!1,S.viewerSprueOverride.checked=!1,e.forcedBoreAxis="auto",e.sizeTouched=!1,e.shrinkPct=0,e.widthScalePct=100,e.wallDeltaMm=0,e.bottomTaperPct=0,e.flipTopBottom=!1,e.comfortFitMm=0,e.draftDeg=0,i){i.boreInfo=ya(i.geometry,"auto"),i.existingSprue=Ea(i.geometry,i.boreInfo),xi($l(i));const t=Pu(br(i.boreInfo.innerDiameterMm));e.targetUsSize=t,S.deformUsSize.value=String(t)}for(const t of S.boreAxisGroup.querySelectorAll(".seg-btn"))t.classList.toggle("active",t.dataset.baxis==="auto");S.deformShrinkPct.value="0",S.deformWidthPct.value="100",S.deformWallMm.value="0",S.deformTaperPct.value="0",S.deformFlipTop.checked=!1,S.deformComfortMm.value="0",S.deformDraftDeg.value="0",ma(),mr(),Oi()}function ma(){const i=rn(),e=i==null?void 0:i.existingSprue,t=!!(e!=null&&e.detected),n=t&&!C.viewer.overrideSprueLock;S.viewerSprueDetectedBanner.classList.toggle("hidden",!t),t&&(S.viewerSprueDetectedMsg.textContent=C.viewer.overrideSprueLock?`${e.reason} (manual override enabled).`:`${e.reason} — adding an extra sprue is disabled.`),S.viewerIncludeSprue.disabled=n,S.viewerSprueToggleRow.classList.toggle("disabled",n),n&&(C.viewer.includeSprue=!1,S.viewerIncludeSprue.checked=!1,S.viewerSprueOptions.classList.add("hidden"))}function Pu(i){const e=Math.round(i*4)/4;return Math.max(3,Math.min(15,e))}function Oi(){const i=C.viewer.scaleFactor*100;S.viewerScaleVal.textContent=`${i.toFixed(1)}%`;const e=rn(),t=C.viewer.deform;if(!e)S.boreDetectedVal.textContent="—",S.deformUsVal.textContent="—";else{const s=e.boreInfo,r=br(s.innerDiameterMm),a=s.boreAxis.toUpperCase();S.boreDetectedVal.textContent=s.detected?`Ø ${s.innerDiameterMm.toFixed(2)} mm · US ${ca(r)} (${a})`:`No bore found (${a} fallback)`,S.boreDetectedVal.style.color=s.detected?"var(--good)":"var(--warn)";const o=Tu(s);!t.sizeTouched&&t.shrinkPct===0?S.deformUsVal.textContent=`Original (${s.innerDiameterMm.toFixed(2)} mm)`:t.sizeTouched?S.deformUsVal.textContent=`US ${ca(t.targetUsSize)} → Ø ${o.toFixed(2)} mm`:S.deformUsVal.textContent=`Ø ${o.toFixed(2)} mm (+${t.shrinkPct.toFixed(1)}%)`}S.deformShrinkVal.textContent=`${t.shrinkPct.toFixed(1)}%`,S.deformWidthVal.textContent=`${t.widthScalePct.toFixed(0)}%`;const n=t.wallDeltaMm>0?"+":"";S.deformWallVal.textContent=`${n}${t.wallDeltaMm.toFixed(2)} mm`,S.deformTaperVal.textContent=`${t.bottomTaperPct.toFixed(0)}%`,S.deformComfortVal.textContent=`${t.comfortFitMm.toFixed(2)} mm`,S.deformDraftVal.textContent=`${t.draftDeg.toFixed(1)}°`}const Ch=new Ds,po=new ge;let ia=null;function Zl(i){C.viewer.caliperActive=i,S.caliperToggleBtn.textContent=i?"Disable Caliper":"Enable Caliper",S.caliperToggleBtn.classList.toggle("btn-primary",i),S.caliperToggleBtn.classList.toggle("btn-secondary",!i),S.caliperBanner.classList.toggle("hidden",!i),S.viewport.style.cursor=i?"crosshair":"default"}function Yi(){var i,e;for(C.viewer.caliperPoints=[],C.viewer.lastCaliperMm=null;pr.children.length;){const t=pr.children.pop();(i=t.geometry)==null||i.dispose(),(e=t.material)==null||e.dispose()}S.caliperResult.classList.add("hidden")}function O4(i){C.viewer.caliperPoints.length>=2&&Yi(),C.viewer.caliperPoints.push(i.clone());const e=new Ul(.45,16,16),t=new Rn({color:16762967,depthTest:!1}),n=new ut(e,t);if(n.position.copy(i),n.renderOrder=999,pr.add(n),C.viewer.caliperPoints.length===2){const[s,r]=C.viewer.caliperPoints,a=new _t().setFromPoints([s,r]),o=new Ps({color:16762967,depthTest:!1}),c=new xa(a,o);c.renderOrder=998,pr.add(c);const h=s.distanceTo(r);if(C.viewer.lastCaliperMm=h,S.caliperDistMm.textContent=`${h.toFixed(2)} mm`,h>=12.5&&h<=26){const l=br(h);S.caliperUsSize.textContent=`US ${ca(l)}`}else S.caliperUsSize.textContent="n/a";S.caliperResult.classList.remove("hidden")}}Jt.domElement.addEventListener("pointerdown",i=>{ia={x:i.clientX,y:i.clientY}});Jt.domElement.addEventListener("pointerup",i=>{if(!C.viewer.caliperActive||!Wt||!ia||Math.hypot(i.clientX-ia.x,i.clientY-ia.y)>4)return;const t=Jt.domElement.getBoundingClientRect();po.x=(i.clientX-t.left)/t.width*2-1,po.y=-((i.clientY-t.top)/t.height)*2+1,Ch.setFromCamera(po,Nt);const n=Ch.intersectObject(Wt,!1);n.length>0&&O4(n[0].point)});window.addEventListener("keydown",i=>{i.key==="Escape"&&C.viewer.caliperActive&&Zl(!1)});function rr(i,e){var A,w,P,x,E,I;if(!i){S.activeSourceBadge.textContent="Empty",S.statX.textContent="—",S.statY.textContent="—",S.statZ.textContent="—",S.statVol.textContent="—",S.statTris.textContent="—",S.statNormals.textContent="—",S.weightTbody.innerHTML="",S.foundryChecklist.innerHTML='<li class="tip">Load an STL file or switch to Ring Pattern Creator to analyze geometry and metal weight.</li>';return}const t=T4(i,e),n=C.mode==="creator"?"Ring Creator":C.mode==="pendant"?"Pendant Creator":((A=C.viewer.files.find(T=>T.id===C.viewer.activeFileId))==null?void 0:A.name)||"STL";S.activeSourceBadge.textContent=n,S.activeSourceBadge.title=n,S.statX.textContent=`${t.sizeX.toFixed(2)} mm`,S.statY.textContent=`${t.sizeY.toFixed(2)} mm`,S.statZ.textContent=`${t.sizeZ.toFixed(2)} mm`,S.statVol.textContent=`${t.volumeCm3.toFixed(3)} cm³`,S.statTris.textContent=t.triangleCount.toLocaleString(),S.statNormals.textContent=t.invertedNormals?"Check normals":"Outward ✓",S.statNormals.style.color=t.invertedNormals?"var(--warn)":"var(--good)";const s=Math.max(25,(Number(C.flask.lengthIn)||4.25)*25.4),r=Math.max(25,(Number(C.flask.widthIn)||2.75)*25.4),a=Math.max(s,r),o=Math.min(s,r),c=C.flask.safeMarginMm,h=[t.sizeX,t.sizeY,t.sizeZ].sort((T,F)=>F-T),l=h[0],u=h[1],d=l<=a&&u<=o,f=l<=a-c*2&&u<=o-c*2;S.flaskFitBadge.classList.remove("good-pill","warn-pill","bad-pill"),f?(S.flaskFitBadge.textContent="Safe Fit ✓",S.flaskFitBadge.classList.add("good-pill")):d?(S.flaskFitBadge.textContent="Tight Wall",S.flaskFitBadge.classList.add("warn-pill")):(S.flaskFitBadge.textContent="Too Large!",S.flaskFitBadge.classList.add("bad-pill"));let m,g=0;if(typeof((w=i.userData)==null?void 0:w.pieceVolumeCm3)=="number")m=i.userData.pieceVolumeCm3,g=i.userData.sprueVolumeCm3||0;else{if(m=t.volumeCm3,C.mode==="viewer"&&C.viewer.scaleMode==="deform"&&C.viewer.deform.shrinkPct>0){const T=gr(C.viewer.deform.shrinkPct);m=t.volumeCm3/T}C.mode==="viewer"&&jn&&(g=cn(jn))}S.weightPieceCol&&(S.weightPieceCol.textContent=C.mode==="pendant"?"Pendant (g)":C.mode==="creator"?"Ring (g)":"Piece (g)"),S.weightNote&&(g>0?S.weightNote.innerHTML="Piece weight excludes sprue &amp; shrinkage. Melt includes your attached sprue + <strong>20%</strong> button head.":S.weightNote.innerHTML="Finished cast piece weight (excludes shrinkage). Melt adds <strong>+40%</strong> for sprue &amp; button head.");const b=C.mode==="pendant"?C.pendant.alloyId:C.mode==="creator"?C.creator.alloyId:null;S.weightTbody.innerHTML="";for(const T of gm){const F=m*T.densityGcm3,z=g>0?(m+g)*T.densityGcm3+F*.2:F*1.4,V=document.createElement("tr");b&&b===T.id&&(V.className="highlight"),V.innerHTML=`
      <td>${T.shortName}</td>
      <td class="num">${F.toFixed(1)} g</td>
      <td class="num">${z.toFixed(1)} g</td>
    `,S.weightTbody.appendChild(V)}const p=[];let M=C.viewport.pullAxis,v=!1;C.mode==="creator"?(M=C.creator.patternMode==="full"&&C.creator.printOrientation==="upright"?"y":"z",v=C.creator.patternMode!=="full"):C.mode==="pendant"&&(M=C.pendant.includeSprue&&C.pendant.printOrientation==="upright"?"y":"z",v=(C.pendant.shape==="letter"||C.pendant.profile!=="double_sided")&&M==="z");const _=dl(i,{pullAxis:M,singleSided:v});if(_.cleanRelease)p.push({cls:"ok",text:`Undercut audit: ${_.undercutPct.toFixed(1)}% along ${M.toUpperCase()} — clean sand pull ✓`});else{let T="";if(C.mode==="viewer"){let F=M,z=_.undercutPct;for(const V of["z","y","x"]){if(V===M)continue;const N=dl(i,{pullAxis:V,singleSided:!1});N.undercutPct<z-1&&(z=N.undercutPct,F=V)}F!==M&&(T=` (${F.toUpperCase()} axis is cleaner at ${z.toFixed(1)}%)`)}p.push({cls:"warn",text:`Undercut audit: ${_.undercutPct.toFixed(1)}% overhang along ${M.toUpperCase()}${T} — inspect with “Draft Check” or rotate pull axis.`})}if(d?f?p.push({cls:"ok",text:`Fits inside your ${C.flask.lengthIn}" × ${C.flask.widthIn}" flask with ≥ ${c} mm safe sand wall clearance.`}):p.push({cls:"warn",text:`Fits inside ${C.flask.lengthIn}" × ${C.flask.widthIn}" flask, but leaves < ${c} mm of packed sand clearance near the wall.`}):p.push({cls:"warn",text:`Pattern footprint (${l.toFixed(1)} × ${u.toFixed(1)} mm) exceeds your ${C.flask.lengthIn}" × ${C.flask.widthIn}" flask interior (${a.toFixed(1)} × ${o.toFixed(1)} mm).`}),C.mode==="creator"){const T=C.creator;T.wallThicknessMm<1.5?p.push({cls:"warn",text:`Wall thickness (${T.wallThicknessMm.toFixed(1)} mm) is thin for gravity sand casting. Aim for ≥ 1.8 mm so molten metal fills cleanly.`}):p.push({cls:"ok",text:`Wall thickness (${T.wallThicknessMm.toFixed(1)} mm) is solid for Delft clay / Petrobond flow.`}),T.draftAngleDeg>=1.5?p.push({cls:"ok",text:`Draft taper (${T.draftAngleDeg.toFixed(1)}°) helps pull the pattern out without tearing the central sand core.`}):p.push({cls:"warn",text:`Draft taper is ${T.draftAngleDeg.toFixed(1)}°. Adding 2–3° draft prevents vertical walls from dragging sand.`}),T.patternMode==="full"?p.push({cls:"tip",text:"Using an FDM printer? Try “Split Pair ×2” (flat halves) or “Split Crown / Shank” (intact Signet face facing straight up) to print without supports."}):T.patternMode==="split_crown_shank"?p.push({cls:"ok",text:"Crown / Shank split (Y = 0) keeps the Signet face & raised lettering intact facing straight up (+Z). For sand casting, pack a cylindrical finger-hole core/dowel or glue both flat-printed halves into a master pattern."}):T.patternMode==="split_face_lr"?p.push({cls:"ok",text:"Split Across Face (L / R ×2, X = 0) lays both cut faces flush on Z = 0 for support-free printing. Use a cylindrical sand core/dowel for the inner finger arch or glue the halves before ramming."}):p.push({cls:"ok",text:"Flat-backed split pattern sits flush on Z = 0 — prints support-free and aligns cleanly on the flask parting line."}),T.shrinkagePct>0?p.push({cls:"ok",text:`Oversized +${T.shrinkagePct.toFixed(1)}% so the cooled metal ring finishes close to target size.`}):p.push({cls:"tip",text:"Shrinkage is 0%. Silver/gold/bronze typically shrink 1.5–2.0% when cooling."})}else if(C.mode==="pendant"){const T=C.pendant;T.shape==="letter"&&((x=(P=fn==null?void 0:fn.userData)==null?void 0:P.balanceInfo)!=null&&x.note)&&p.push({cls:"ok",text:fn.userData.balanceInfo.note}),T.thicknessMm<2?p.push({cls:"warn",text:`Thickness (${T.thicknessMm.toFixed(1)} mm) is thin for wide sand-cast pendants — aim for ≥ 2.4 mm to prevent cold shuts.`}):p.push({cls:"ok",text:`Thickness (${T.thicknessMm.toFixed(1)} mm) & ${T.draftAngleDeg.toFixed(1)}° draft are well suited for clean Delft clay impressions.`}),T.shape!=="letter"&&T.profile==="double_sided"?p.push({cls:"tip",text:"Double-Sided Pillow parts along the mid-plane — press halfway into drag sand, dust parting powder, then ram the cope."}):p.push({cls:"ok",text:"Flat-back pendant rests flush on Z = 0 — prints support-free and forms a clean 1-sided drag impression."}),T.bailStyle==="solid_tab"&&p.push({cls:"ok",text:"Solid Bail Tab avoids fragile sand cores — simply drill your jump-ring hole after casting."})}else{const T=rn();if((E=T==null?void 0:T.existingSprue)!=null&&E.detected&&p.push({cls:"ok",text:`Existing pouring sprue detected (${T.existingSprue.reason}) — extra sprue disabled to prevent double-spruing.`}),C.viewer.includeSprue){const F=((I=S.viewerSprueStyle.selectedOptions[0])==null?void 0:I.textContent)||C.viewer.sprueStyle;p.push({cls:"ok",text:`${F} (${C.viewer.sprueDiameterMm.toFixed(2)} mm neck Ø, ${C.viewer.sprueLengthMm.toFixed(0)} mm long${C.viewer.includeVents?" + 2 air vents":""}) attached on ${C.viewer.sprueSide.toUpperCase()} side and included in STL export.`})}p.push({cls:"tip",text:"Click “Draft Check” in the bottom toolbar and switch Pull Axis (Z/Y/X) to spot red undercuts before pressing into sand."}),p.push({cls:"tip",text:"Tip: Use Cross-Section Slicer (Inspection Tools → Z/Y/X) to slice the STL open and confirm it is solid inside — some jeweler files have hollowed-out backs or thin walls (< 1.5 mm) made for lost-wax casting."}),Math.max(t.sizeX,t.sizeY,t.sizeZ)>90?p.push({cls:"warn",text:"Model exceeds 90 mm — check if it was exported in inches/meters or verify scale before slicing."}):Math.max(t.sizeX,t.sizeY,t.sizeZ)<5?p.push({cls:"warn",text:"Model is smaller than 5 mm — it may have been exported in cm or inches (try 2540% for inches → mm)."}):p.push({cls:"ok",text:`Dimensions (${t.sizeX.toFixed(1)} × ${t.sizeY.toFixed(1)} × ${t.sizeZ.toFixed(1)} mm) look right for millimeter-scale jewelry.`})}S.foundryChecklist.innerHTML=p.map(T=>`<li class="${T.cls}">${T.text}</li>`).join("")}function Ii(i){C.mode=i;const e=i==="creator",t=i==="pendant",n=i==="viewer";if(S.tabCreator.classList.toggle("active",e),S.tabPendant.classList.toggle("active",t),S.tabViewer.classList.toggle("active",n),S.tabCreator.setAttribute("aria-selected",String(e)),S.tabPendant.setAttribute("aria-selected",String(t)),S.tabViewer.setAttribute("aria-selected",String(n)),S.panelCreator.classList.toggle("hidden",!e),S.panelPendant.classList.toggle("hidden",!t),S.panelViewer.classList.toggle("hidden",!n),!n&&C.viewer.caliperActive&&Zl(!1),Yi(),t&&!fn&&gt(!1),S.headerExportBtn.textContent=e?"Export Ring STL":t?"Export Pendant STL":"Export STL",S.headerExportBtn.disabled=n&&!C.viewer.activeFileId,n){const s=rn();s&&xi($l(s))}else e?xi(C.creator.patternMode==="full"&&C.creator.printOrientation==="upright"?"y":"z"):t&&xi(C.pendant.includeSprue&&C.pendant.printOrientation==="upright"?"y":"z");vt(!1)}function B4(){var e;if(C.mode==="creator")return!!C.creator.includeSprue;if(C.mode==="pendant")return!!C.pendant.includeSprue;const i=rn();return!!(C.viewer.includeSprue||(e=i==null?void 0:i.existingSprue)!=null&&e.detected)}function qs(){S.noSprueModal.classList.add("hidden")}function $s(i=!1){const{geometry:e,scale:t}=sr();if(e){if(!i&&!B4()){S.noSprueModal.classList.remove("hidden");return}if(C.mode==="creator"){const n=Xl(),s=bs(e,{scale:1,headerText:`Ring Foundry Studio | ${n}`});$r(s,n)}else if(C.mode==="pendant"){const n=Yl(),s=bs(e,{scale:1,headerText:`Ring Foundry Studio | ${n}`});$r(s,n)}else{const n=rn(),s=((n==null?void 0:n.name)||"model.stl").replace(/\.stl$/i,"");let r="";if(C.viewer.scaleMode==="percent")Math.abs(t-1)>5e-4&&(r+=`-scale${(t*100).toFixed(1)}pct`);else{const c=C.viewer.deform;c.sizeTouched&&(r+=`-US${c.targetUsSize}`),c.shrinkPct>0&&(r+=`-shrink${c.shrinkPct.toFixed(1)}pct`),c.widthScalePct!==100&&(r+=`-w${c.widthScalePct}pct`),Math.abs(c.wallDeltaMm)>.01&&(r+=`-wall${c.wallDeltaMm>0?"+":""}${c.wallDeltaMm.toFixed(2)}`),c.bottomTaperPct>0&&(r+=`-taper${c.bottomTaperPct}pct`),c.draftDeg>0&&(r+=`-draft${c.draftDeg}deg`)}const a=C.viewer.includeSprue?`-sprue-${C.viewer.sprueStyle}${C.viewer.includeVents?"-vents":""}`:"",o=`${s}${r}${a}.stl`;if(C.viewer.includeSprue&&jn){const c=e.clone();c.scale(t,t,t);const h=Zt([c,jn]);C.viewer.standOnSprueBase&&h.applyQuaternion(kl(C.viewer.sprueSide)),h.computeBoundingBox();const l=.5*(h.boundingBox.min.x+h.boundingBox.max.x),u=.5*(h.boundingBox.min.y+h.boundingBox.max.y);h.translate(-l,-u,-h.boundingBox.min.z);const d=bs(h,{scale:1,headerText:`Ring Foundry Studio | ${o}`});c.dispose(),h.dispose(),$r(d,o)}else{const c=bs(e,{scale:t,headerText:`Ring Foundry Studio | ${o}`});$r(c,o)}}}}function k4(){var h;S.customDiamToggle.checked=C.creator.useCustomDiameter,S.usSizeSlider.value=String(C.creator.usSize),S.shrinkageSlider.value=String(C.creator.shrinkagePct),S.bandWidth.value=String(C.creator.bandWidthMm),S.bottomTaper.value=String(C.creator.bottomTaperPct),S.wallThick.value=String(C.creator.wallThicknessMm),S.comfortFit.value=String(C.creator.comfortFitMm),S.edgeRound.value=String(C.creator.edgeRoundingMm),S.draftAngle.value=String(C.creator.draftAngleDeg),S.signetFaceWidth.value=String(C.creator.signetFaceWidthMm),S.signetTopThick.value=String(C.creator.signetTopThicknessMm),S.signetTextInput.value=C.creator.signetText,S.signetTextScale.value=String(C.creator.signetTextScalePct),S.signetTextHeight.value=String(C.creator.signetTextHeightMm),S.includeSprue.checked=C.creator.includeSprue,S.includeVents.checked=C.creator.includeVents,S.creatorSprueStyle.value=C.creator.sprueStyle,S.sprueDiam.value=String(C.creator.sprueDiameterMm),S.sprueLen.value=String(C.creator.sprueLengthMm),S.pendantLetterInput.value=C.pendant.letterChar,S.pendantLetterNudge.value=String(C.pendant.letterBailOffsetPct),S.pendantWidth.value=String(C.pendant.widthMm),S.pendantHeight.value=String(C.pendant.heightMm),S.pendantThick.value=String(C.pendant.thicknessMm),S.pendantBevel.value=String(C.pendant.edgeBevelMm),S.pendantDraft.value=String(C.pendant.draftAngleDeg),S.pendantBailHole.value=String(C.pendant.bailHoleDiamMm),S.pendantShrinkSlider.value=String(C.pendant.shrinkagePct),S.pendantIncludeSprue.checked=C.pendant.includeSprue,S.pendantSprueStyle.value=C.pendant.sprueStyle,S.pendantSprueDiam.value=String(C.pendant.sprueDiameterMm),S.pendantSprueLen.value=String(C.pendant.sprueLengthMm),S.pendantSprueUpright.checked=C.pendant.printOrientation==="upright",S.pendantIncludeVents.checked=C.pendant.includeVents,S.showBoreGuide.checked=C.viewer.deform.showBoreGuide,S.viewerIncludeSprue.checked=C.viewer.includeSprue,S.viewerSprueOverride.checked=C.viewer.overrideSprueLock,S.viewerSprueStyle.value=C.viewer.sprueStyle,S.viewerSprueDiam.value=String(C.viewer.sprueDiameterMm),S.viewerSprueLen.value=String(C.viewer.sprueLengthMm),S.viewerSprueEmbed.value=String(C.viewer.sprueEmbedMm),S.viewerStandOnSprue.checked=C.viewer.standOnSprueBase,S.viewerIncludeVents.checked=C.viewer.includeVents,S.flaskLenIn.value=String(C.flask.lengthIn),S.flaskWidIn.value=String(C.flask.widthIn);for(const l of Js){const u=document.createElement("option");u.value=l.id,u.textContent=`${l.name} (${l.shrinkagePct.toFixed(1)}%)`,S.alloyPreset.appendChild(u),S.pendantAlloyPreset.appendChild(u.cloneNode(!0))}S.alloyPreset.value=C.creator.alloyId,S.pendantAlloyPreset.value=C.pendant.alloyId,S.alloyNote.textContent=((h=Js.find(l=>l.id===C.creator.alloyId))==null?void 0:h.notes)||"";for(const l of c4){const u=document.createElement("option");u.value=l.id,u.textContent=l.name,S.signetFontSelect.appendChild(u),S.pendantLetterFont.appendChild(u.cloneNode(!0))}S.signetFontSelect.value=C.creator.signetFont,S.pendantLetterFont.value=C.pendant.letterFont;for(const l of ph){const u=document.createElement("button");u.type="button",u.className=`profile-btn${l.id===C.creator.profile?" active":""}`,u.dataset.profile=l.id,u.textContent=l.name,u.addEventListener("click",()=>{C.creator.profile=l.id;for(const d of S.profileGrid.querySelectorAll(".profile-btn"))d.classList.toggle("active",d.dataset.profile===l.id);S.profileDesc.textContent=l.description,l.id==="tapered"&&C.creator.bottomTaperPct<10?(C.creator.bottomTaperPct=35,S.bottomTaper.value="35"):l.id==="comfort"&&C.creator.comfortFitMm<.25&&(C.creator.comfortFitMm=.45,S.comfortFit.value="0.45"),lt(!1)}),S.profileGrid.appendChild(u)}S.profileDesc.textContent=ph[0].description;for(const l of mh){const u=document.createElement("button");u.type="button",u.className=`shape-btn${l.id===C.creator.signetShape?" active":""}`,u.dataset.shape=l.id,u.textContent=l.name,u.addEventListener("click",()=>{C.creator.signetShape=l.id;for(const d of S.signetShapeGrid.querySelectorAll(".shape-btn"))d.classList.toggle("active",d.dataset.shape===l.id);S.signetShapeDesc.textContent=l.description,lt(!1)}),S.signetShapeGrid.appendChild(u)}S.signetShapeDesc.textContent=mh[0].description;for(const l of vh){const u=document.createElement("button");u.type="button",u.className=`profile-btn${l.id===C.pendant.shape?" active":""}`,u.dataset.pshape=l.id,u.textContent=l.name,u.addEventListener("click",()=>{C.pendant.shape=l.id;for(const d of S.pendantShapeGrid.querySelectorAll(".profile-btn"))d.classList.toggle("active",d.dataset.pshape===l.id);if(S.pendantShapeDesc.textContent=l.description,l.id==="coin"&&Math.abs(C.pendant.widthMm-C.pendant.heightMm)>.5){const d=Math.round(.5*(C.pendant.widthMm+C.pendant.heightMm));C.pendant.widthMm=d,C.pendant.heightMm=d,S.pendantWidth.value=String(d),S.pendantHeight.value=String(d)}gt(!1)}),S.pendantShapeGrid.appendChild(u)}S.pendantShapeDesc.textContent=vh[0].description;for(const l of Mh){const u=document.createElement("button");u.type="button",u.className=`profile-btn${l.id===C.pendant.profile?" active":""}`,u.dataset.pprof=l.id,u.textContent=l.name,u.addEventListener("click",()=>{C.pendant.profile=l.id;for(const d of S.pendantProfileGrid.querySelectorAll(".profile-btn"))d.classList.toggle("active",d.dataset.pprof===l.id);S.pendantProfileDesc.textContent=l.description,gt(!1)}),S.pendantProfileGrid.appendChild(u)}S.pendantProfileDesc.textContent=Mh[0].description;for(const l of Sh){const u=document.createElement("button");u.type="button",u.className=`seg-btn${l.id===C.pendant.bailStyle?" active":""}`,u.dataset.pbail=l.id,u.textContent=l.id==="solid_tab"?"Solid Tab":l.id==="drilled_tab"?"Drafted Hole":"None",u.addEventListener("click",()=>{C.pendant.bailStyle=l.id;for(const d of S.pendantBailGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d.dataset.pbail===l.id);S.pendantBailDesc.textContent=l.description,gt(!1)}),S.pendantBailGroup.appendChild(u)}S.pendantBailDesc.textContent=Sh[0].description,S.mobileDrawerTabs.addEventListener("click",l=>{const u=l.target.closest("[data-mpanel]");if(!u)return;const d=u.dataset.mpanel==="specs";S.workspace.classList.toggle("mobile-show-specs",d);for(const f of S.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab")){const m=f===u;f.classList.toggle("active",m),f.setAttribute("aria-selected",String(m))}}),S.mobileExpand3dBtn.addEventListener("click",()=>{const l=S.workspace.classList.toggle("mobile-3d-expanded");S.mobileExpand3dBtn.textContent=l?"⤡ Controls":"⤢ Full 3D",requestAnimationFrame(()=>{jl(),Cu()})}),Qs(),S.navLegendClose.addEventListener("click",()=>{ua=!0,Qs()}),S.qnavHelp.addEventListener("click",()=>{ua=!1,Qs()}),S.qnavZoomIn.addEventListener("click",()=>Th(.8)),S.qnavZoomOut.addEventListener("click",()=>Th(1.25)),S.qnavCenter.addEventListener("click",()=>ps("iso")),S.qnavSpin.addEventListener("click",()=>{it.autoRotate=!it.autoRotate,S.qnavSpin.classList.toggle("active",it.autoRotate)});let i=0,e=null,t=null;Jt.domElement.addEventListener("dblclick",()=>{C.viewer.caliperActive||ps("iso")}),Jt.domElement.addEventListener("touchstart",l=>{l.touches.length===1?t={x:l.touches[0].clientX,y:l.touches[0].clientY}:t=null},{passive:!0}),Jt.domElement.addEventListener("touchend",l=>{if(C.viewer.caliperActive||l.touches.length>0||l.changedTouches.length!==1||!t)return;const u=l.changedTouches[0];if(Math.hypot(u.clientX-t.x,u.clientY-t.y)>16)return;const f=Date.now(),m=e?Math.hypot(u.clientX-e.x,u.clientY-e.y):0;f-i<340&&m<44?(l.preventDefault(),ps("iso"),requestAnimationFrame(()=>ps("iso")),i=0,e=null):(i=f,e={x:u.clientX,y:u.clientY})},{passive:!1}),S.tabCreator.addEventListener("click",()=>Ii("creator")),S.tabPendant.addEventListener("click",()=>Ii("pendant")),S.tabViewer.addEventListener("click",()=>Ii("viewer"));const n=l=>{var u;(u=l.target.files)!=null&&u.length&&(Ah(l.target.files),l.target.value="")};S.globalStlInput.addEventListener("change",n),S.viewerStlInput.addEventListener("change",n),S.emptyStlInput.addEventListener("change",n);let s=0;window.addEventListener("dragenter",l=>{l.preventDefault(),s++,S.dragOverlay.classList.remove("hidden"),S.stlDropBox.classList.add("drag-active")}),window.addEventListener("dragover",l=>{l.preventDefault()}),window.addEventListener("dragleave",l=>{l.preventDefault(),s=Math.max(0,s-1),s===0&&(S.dragOverlay.classList.add("hidden"),S.stlDropBox.classList.remove("drag-active"))}),window.addEventListener("drop",l=>{var u,d;l.preventDefault(),s=0,S.dragOverlay.classList.add("hidden"),S.stlDropBox.classList.remove("drag-active"),(d=(u=l.dataTransfer)==null?void 0:u.files)!=null&&d.length&&Ah(l.dataTransfer.files)}),S.customDiamToggle.addEventListener("change",()=>{if(C.creator.useCustomDiameter=S.customDiamToggle.checked,S.usSizeControls.classList.toggle("hidden",C.creator.useCustomDiameter),S.customDiamControls.classList.toggle("hidden",!C.creator.useCustomDiameter),C.creator.useCustomDiameter){const l=Bl(C.creator.usSize);C.creator.customDiameterMm=Number(l.toFixed(2)),S.customDiamInput.value=l.toFixed(2)}lt(!1)}),S.usSizeSlider.addEventListener("input",()=>{C.creator.usSize=parseFloat(S.usSizeSlider.value),lt(!1)}),S.customDiamInput.addEventListener("input",()=>{C.creator.customDiameterMm=parseFloat(S.customDiamInput.value)||18.95,lt(!1)}),S.alloyPreset.addEventListener("change",()=>{const l=Js.find(u=>u.id===S.alloyPreset.value);l&&(C.creator.alloyId=l.id,C.creator.shrinkagePct=l.shrinkagePct,S.shrinkageSlider.value=String(l.shrinkagePct),S.alloyNote.textContent=l.notes,lt(!1))}),S.shrinkageSlider.addEventListener("input",()=>{C.creator.shrinkagePct=parseFloat(S.shrinkageSlider.value),lt(!1)}),S.signetFaceWidth.addEventListener("input",()=>{C.creator.signetFaceWidthMm=parseFloat(S.signetFaceWidth.value),lt(!1)}),S.signetTopThick.addEventListener("input",()=>{C.creator.signetTopThicknessMm=parseFloat(S.signetTopThick.value),lt(!1)}),S.signetTextInput.addEventListener("input",()=>{C.creator.signetText=S.signetTextInput.value,lt(!1)}),S.signetTextClear.addEventListener("click",()=>{C.creator.signetText="",S.signetTextInput.value="",lt(!1)}),S.signetFontSelect.addEventListener("change",()=>{C.creator.signetFont=S.signetFontSelect.value,lt(!1)}),S.signetTextScale.addEventListener("input",()=>{C.creator.signetTextScalePct=parseFloat(S.signetTextScale.value),lt(!1)}),S.signetTextHeight.addEventListener("input",()=>{C.creator.signetTextHeightMm=parseFloat(S.signetTextHeight.value),lt(!1)}),S.signetTextRotGroup.addEventListener("click",l=>{const u=l.target.closest("[data-trot]");if(u){C.creator.signetTextRotationDeg=parseFloat(u.dataset.trot);for(const d of S.signetTextRotGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d===u);lt(!1)}}),S.bandWidth.addEventListener("input",()=>{C.creator.bandWidthMm=parseFloat(S.bandWidth.value),lt(!1)}),S.bottomTaper.addEventListener("input",()=>{C.creator.bottomTaperPct=parseFloat(S.bottomTaper.value),lt(!1)}),S.wallThick.addEventListener("input",()=>{C.creator.wallThicknessMm=parseFloat(S.wallThick.value),lt(!1)}),S.comfortFit.addEventListener("input",()=>{C.creator.comfortFitMm=parseFloat(S.comfortFit.value),lt(!1)}),S.edgeRound.addEventListener("input",()=>{C.creator.edgeRoundingMm=parseFloat(S.edgeRound.value),lt(!1)}),S.draftAngle.addEventListener("input",()=>{C.creator.draftAngleDeg=parseFloat(S.draftAngle.value),lt(!1)}),S.resetDimsBtn.addEventListener("click",()=>{Object.assign(C.creator,Ri),S.bandWidth.value=String(Ri.bandWidthMm),S.bottomTaper.value=String(Ri.bottomTaperPct),S.wallThick.value=String(Ri.wallThicknessMm),S.comfortFit.value=String(Ri.comfortFitMm),S.edgeRound.value=String(Ri.edgeRoundingMm),S.draftAngle.value=String(Ri.draftAngleDeg),lt(!1)}),S.patternModeGroup.addEventListener("click",l=>{const u=l.target.closest("[data-mode]");if(u){C.creator.patternMode=u.dataset.mode;for(const d of S.patternModeGroup.querySelectorAll("[data-mode]"))d.classList.toggle("active",d===u);lt(!1)}}),S.orientationGroup.addEventListener("click",l=>{const u=l.target.closest("[data-orient]");!u||u.disabled||(C.creator.printOrientation=u.dataset.orient,lt(!0))}),S.includeSprue.addEventListener("change",()=>{C.creator.includeSprue=S.includeSprue.checked,C.creator.patternMode==="full"&&(C.creator.printOrientation=C.creator.includeSprue?"upright":"flat"),lt(!0)}),S.creatorSprueStyle.addEventListener("change",()=>{C.creator.sprueStyle=S.creatorSprueStyle.value,lt(!1)}),S.includeVents.addEventListener("change",()=>{C.creator.includeVents=S.includeVents.checked,lt(!1)}),S.sprueDiam.addEventListener("input",()=>{C.creator.sprueDiameterMm=parseFloat(S.sprueDiam.value),lt(!1)}),S.sprueLen.addEventListener("input",()=>{C.creator.sprueLengthMm=parseFloat(S.sprueLen.value),lt(!1)}),S.headerExportBtn.addEventListener("click",()=>$s(!1)),S.creatorExportBtn.addEventListener("click",()=>$s(!1)),S.pendantExportBtn.addEventListener("click",()=>$s(!1)),S.viewerExportBtn.addEventListener("click",()=>$s(!1)),S.noSprueExportAnywayBtn.addEventListener("click",()=>{qs(),$s(!0)}),S.noSprueCancelBtn.addEventListener("click",qs),S.noSprueModal.addEventListener("click",l=>{l.target===S.noSprueModal&&qs()}),window.addEventListener("keydown",l=>{l.key==="Escape"&&!S.noSprueModal.classList.contains("hidden")&&qs()}),S.noSprueAddBtn.addEventListener("click",()=>{qs(),S.workspace.classList.remove("mobile-show-specs");for(const l of S.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab"))l.classList.toggle("active",l.dataset.mpanel==="controls");C.mode==="creator"?(C.creator.includeSprue=!0,S.includeSprue.checked=!0,C.creator.patternMode==="full"&&(C.creator.printOrientation="upright"),lt(!1),S.includeSprue.scrollIntoView({behavior:"smooth",block:"center"})):C.mode==="pendant"?(C.pendant.includeSprue=!0,S.pendantIncludeSprue.checked=!0,gt(!1),S.pendantIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"})):C.mode==="viewer"&&!S.viewerIncludeSprue.disabled&&(C.viewer.includeSprue=!0,S.viewerIncludeSprue.checked=!0,S.viewerSprueOptions.classList.remove("hidden"),vt(!1),S.viewerIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"}))});const r=()=>{if(!Ms)return;const l=Xl(),u=bs(Ms,{scale:1});pa(l,u,u.byteLength),Ii("viewer")};S.sendToViewerBtn.addEventListener("click",r),S.loadPatternIntoViewer.addEventListener("click",r),S.pendantToViewerBtn.addEventListener("click",()=>{if(fn||gt(!1),!fn)return;const l=Yl(),u=bs(fn,{scale:1});pa(l,u,u.byteLength),Ii("viewer")}),S.pendantLetterInput.addEventListener("input",()=>{C.pendant.letterChar=S.pendantLetterInput.value||"A",gt(!1)}),S.pendantLetterFont.addEventListener("change",()=>{C.pendant.letterFont=S.pendantLetterFont.value,gt(!1)}),S.pendantLetterBailLayout.addEventListener("click",l=>{const u=l.target.closest("[data-lblayout]");if(u){C.pendant.letterBailLayout=u.dataset.lblayout;for(const d of S.pendantLetterBailLayout.querySelectorAll(".seg-btn"))d.classList.toggle("active",d===u);gt(!1)}}),S.pendantLetterNudge.addEventListener("input",()=>{C.pendant.letterBailOffsetPct=parseFloat(S.pendantLetterNudge.value),gt(!1)}),S.pendantBailHole.addEventListener("input",()=>{C.pendant.bailHoleDiamMm=parseFloat(S.pendantBailHole.value),gt(!1)}),S.pendantWidth.addEventListener("input",()=>{C.pendant.widthMm=parseFloat(S.pendantWidth.value),C.pendant.shape==="coin"&&(C.pendant.heightMm=C.pendant.widthMm,S.pendantHeight.value=String(C.pendant.heightMm)),gt(!1)}),S.pendantHeight.addEventListener("input",()=>{C.pendant.heightMm=parseFloat(S.pendantHeight.value),C.pendant.shape==="coin"&&(C.pendant.widthMm=C.pendant.heightMm,S.pendantWidth.value=String(C.pendant.widthMm)),gt(!1)}),S.pendantThick.addEventListener("input",()=>{C.pendant.thicknessMm=parseFloat(S.pendantThick.value),gt(!1)}),S.pendantBevel.addEventListener("input",()=>{C.pendant.edgeBevelMm=parseFloat(S.pendantBevel.value),gt(!1)}),S.pendantDraft.addEventListener("input",()=>{C.pendant.draftAngleDeg=parseFloat(S.pendantDraft.value),gt(!1)}),S.pendantResetDimsBtn.addEventListener("click",()=>{Object.assign(C.pendant,ds),S.pendantWidth.value=String(ds.widthMm),S.pendantHeight.value=String(ds.heightMm),S.pendantThick.value=String(ds.thicknessMm),S.pendantBevel.value=String(ds.edgeBevelMm),S.pendantDraft.value=String(ds.draftAngleDeg),gt(!1)}),S.pendantAlloyPreset.addEventListener("change",()=>{const l=Js.find(u=>u.id===S.pendantAlloyPreset.value);l&&(C.pendant.alloyId=l.id,C.pendant.shrinkagePct=l.shrinkagePct,S.pendantShrinkSlider.value=String(l.shrinkagePct),gt(!1))}),S.pendantShrinkSlider.addEventListener("input",()=>{C.pendant.shrinkagePct=parseFloat(S.pendantShrinkSlider.value),gt(!1)}),S.pendantIncludeSprue.addEventListener("change",()=>{C.pendant.includeSprue=S.pendantIncludeSprue.checked,gt(!0)}),S.pendantSprueStyle.addEventListener("change",()=>{C.pendant.sprueStyle=S.pendantSprueStyle.value,gt(!1)}),S.pendantSprueDiam.addEventListener("input",()=>{C.pendant.sprueDiameterMm=parseFloat(S.pendantSprueDiam.value),gt(!1)}),S.pendantSprueLen.addEventListener("input",()=>{C.pendant.sprueLengthMm=parseFloat(S.pendantSprueLen.value),gt(!1)}),S.pendantSprueUpright.addEventListener("change",()=>{C.pendant.printOrientation=S.pendantSprueUpright.checked?"upright":"flat",gt(!0)}),S.pendantIncludeVents.addEventListener("change",()=>{C.pendant.includeVents=S.pendantIncludeVents.checked,gt(!1)});const a=()=>{C.flask.lengthIn=Math.max(1.5,parseFloat(S.flaskLenIn.value)||4.25),C.flask.widthIn=Math.max(1.5,parseFloat(S.flaskWidIn.value)||2.75),fl();const{geometry:l,scale:u}=sr();l&&rr(l,u)};S.flaskLenIn.addEventListener("input",a),S.flaskWidIn.addEventListener("input",a),S.flaskRotateBtn.addEventListener("click",()=>{C.flask.rotated=!C.flask.rotated,fl();const{geometry:l,scale:u}=sr();l&&rr(l,u)}),S.caliperToggleBtn.addEventListener("click",()=>{Zl(!C.viewer.caliperActive)}),S.caliperClearBtn.addEventListener("click",Yi),S.clipAxisGroup.addEventListener("click",l=>{const u=l.target.closest("[data-axis]");if(u){C.viewer.clipAxis=u.dataset.axis;for(const d of S.clipAxisGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d===u);S.clipSliderWrap.classList.toggle("hidden",C.viewer.clipAxis==="off"),pl()}}),S.clipSlider.addEventListener("input",()=>{const l=parseFloat(S.clipSlider.value);C.viewer.clipFraction=l/100,S.clipVal.textContent=`${l.toFixed(0)}%`,pl()}),S.viewerRotateGroup.addEventListener("click",l=>{const u=l.target.closest("[data-rot]");if(!u)return;const d=u.dataset.rot;fo(f=>{d==="x"?f.rotateX(Math.PI/2):d==="y"?f.rotateY(Math.PI/2):f.rotateZ(Math.PI/2)})}),S.viewerLayFlatBtn.addEventListener("click",()=>{var d;const l=rn();if(!l)return;const u=((d=l.boreInfo)==null?void 0:d.boreAxis)||"z";u!=="z"&&fo(f=>{u==="y"?f.rotateX(-Math.PI/2):u==="x"&&f.rotateY(Math.PI/2)})}),S.viewerStandUpBtn.addEventListener("click",()=>{var d;const l=rn();if(!l)return;const u=((d=l.boreInfo)==null?void 0:d.boreAxis)||"z";u!=="y"&&fo(f=>{u==="z"?f.rotateX(Math.PI/2):u==="x"&&f.rotateZ(Math.PI/2)})});const o=()=>{mr(),Oi(),C.mode==="viewer"&&vt(!1)};S.viewerResetAdjBtn.addEventListener("click",()=>{wa(),C.mode==="viewer"&&vt(!1)}),S.scaleModeGroup.addEventListener("click",l=>{const u=l.target.closest("[data-smode]");if(!u)return;C.viewer.scaleMode=u.dataset.smode;for(const f of S.scaleModeGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===u);const d=C.viewer.scaleMode==="deform";S.scaleDeformPanel.classList.toggle("hidden",!d),S.scalePercentPanel.classList.toggle("hidden",d),d&&mr(),Oi(),C.mode==="viewer"&&vt(!1)}),S.boreAxisGroup.addEventListener("click",l=>{const u=l.target.closest("[data-baxis]");if(!u)return;C.viewer.deform.forcedBoreAxis=u.dataset.baxis;for(const f of S.boreAxisGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===u);const d=rn();if(d){if(d.boreInfo=ya(d.geometry,C.viewer.deform.forcedBoreAxis),d.existingSprue=Ea(d.geometry,d.boreInfo),ma(),!C.viewer.deform.sizeTouched){const f=Pu(br(d.boreInfo.innerDiameterMm));C.viewer.deform.targetUsSize=f,S.deformUsSize.value=String(f)}o()}}),S.showBoreGuide.addEventListener("change",()=>{C.viewer.deform.showBoreGuide=S.showBoreGuide.checked,C.mode==="viewer"&&vt(!1)}),S.deformUsSize.addEventListener("input",()=>{C.viewer.deform.sizeTouched=!0,C.viewer.deform.targetUsSize=parseFloat(S.deformUsSize.value),o()}),S.deformShrinkPct.addEventListener("input",()=>{C.viewer.deform.shrinkPct=parseFloat(S.deformShrinkPct.value),o()}),document.querySelectorAll("[data-deform-shrink]").forEach(l=>{l.addEventListener("click",()=>{const u=parseFloat(l.dataset.deformShrink);S.deformShrinkPct.value=String(u),C.viewer.deform.shrinkPct=u,o()})}),S.deformWidthPct.addEventListener("input",()=>{C.viewer.deform.widthScalePct=parseFloat(S.deformWidthPct.value),o()}),S.deformWallMm.addEventListener("input",()=>{C.viewer.deform.wallDeltaMm=parseFloat(S.deformWallMm.value),o()}),S.deformTaperPct.addEventListener("input",()=>{C.viewer.deform.bottomTaperPct=parseFloat(S.deformTaperPct.value),o()}),S.deformFlipTop.addEventListener("change",()=>{C.viewer.deform.flipTopBottom=S.deformFlipTop.checked,o()}),S.deformComfortMm.addEventListener("input",()=>{C.viewer.deform.comfortFitMm=parseFloat(S.deformComfortMm.value),o()}),S.deformDraftDeg.addEventListener("input",()=>{C.viewer.deform.draftDeg=parseFloat(S.deformDraftDeg.value),o()}),S.viewerScaleSlider.addEventListener("input",()=>{C.viewer.scaleFactor=parseFloat(S.viewerScaleSlider.value)/100,Oi(),C.mode==="viewer"&&vt(!1)}),document.querySelectorAll("[data-quick-scale]").forEach(l=>{l.addEventListener("click",()=>{const u=parseFloat(l.dataset.quickScale);S.viewerScaleSlider.value=String(u),C.viewer.scaleFactor=u/100,Oi(),C.mode==="viewer"&&vt(!1)})});const c=()=>{S.viewerSprueOptions.classList.toggle("hidden",!C.viewer.includeSprue),S.viewerSprueDesc.textContent=Mu[C.viewer.sprueStyle]||"",S.viewerSprueDiamVal.textContent=`${C.viewer.sprueDiameterMm.toFixed(2)} mm`,S.viewerSprueLenVal.textContent=`${C.viewer.sprueLengthMm.toFixed(0)} mm`,S.viewerSprueEmbedVal.textContent=`${C.viewer.sprueEmbedMm.toFixed(1)} mm`};c(),S.viewerSprueOverride.addEventListener("change",()=>{C.viewer.overrideSprueLock=S.viewerSprueOverride.checked,ma(),C.mode==="viewer"&&vt(!1)}),S.viewerIncludeSprue.addEventListener("change",()=>{S.viewerIncludeSprue.disabled||(C.viewer.includeSprue=S.viewerIncludeSprue.checked,c(),C.mode==="viewer"&&vt(!1))}),S.viewerSprueStyle.addEventListener("change",()=>{C.viewer.sprueStyle=S.viewerSprueStyle.value,c(),C.mode==="viewer"&&vt(!1)}),S.viewerSprueSideGroup.addEventListener("click",l=>{const u=l.target.closest("[data-side]");if(u){C.viewer.sprueSide=u.dataset.side;for(const d of S.viewerSprueSideGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d===u);C.mode==="viewer"&&vt(!0)}}),S.viewerSprueDiam.addEventListener("input",()=>{C.viewer.sprueDiameterMm=parseFloat(S.viewerSprueDiam.value),c(),C.mode==="viewer"&&vt(!1)}),S.viewerSprueLen.addEventListener("input",()=>{C.viewer.sprueLengthMm=parseFloat(S.viewerSprueLen.value),c(),C.mode==="viewer"&&vt(!1)}),S.viewerSprueEmbed.addEventListener("input",()=>{C.viewer.sprueEmbedMm=parseFloat(S.viewerSprueEmbed.value),c(),C.mode==="viewer"&&vt(!1)}),S.viewerStandOnSprue.addEventListener("change",()=>{C.viewer.standOnSprueBase=S.viewerStandOnSprue.checked,C.mode==="viewer"&&vt(!0)}),S.viewerIncludeVents.addEventListener("change",()=>{C.viewer.includeVents=S.viewerIncludeVents.checked,C.mode==="viewer"&&vt(!1)}),S.materialGroup.addEventListener("click",l=>{const u=l.target.closest("[data-mat]");if(!u)return;C.viewport.materialPreset=u.dataset.mat;for(const f of S.materialGroup.querySelectorAll(".tb-btn"))f.classList.toggle("active",f===u);const d=C.viewport.materialPreset==="draft";S.draftLegend.classList.toggle("hidden",!d),Qs(),vt(!1)}),S.pullAxisGroup.addEventListener("click",l=>{const u=l.target.closest("[data-pull]");if(!u)return;xi(u.dataset.pull);const{geometry:d,scale:f}=sr();d&&(Au(d,f),rr(d,f))}),S.toggleWireframe.addEventListener("click",()=>{C.viewport.wireframe=!C.viewport.wireframe,S.toggleWireframe.classList.toggle("active",C.viewport.wireframe),vt(!1)}),S.toggleParting.addEventListener("click",()=>{C.viewport.showPartingPlane=!C.viewport.showPartingPlane,S.toggleParting.classList.toggle("active",C.viewport.showPartingPlane),Sn.visible=C.viewport.showPartingPlane}),S.toggleFlask.addEventListener("click",()=>{C.flask.showFlask=!C.flask.showFlask,S.toggleFlask.classList.toggle("active",C.flask.showFlask),fi.visible=C.flask.showFlask}),S.toggleGrid.addEventListener("click",()=>{C.viewport.showGrid=!C.viewport.showGrid,S.toggleGrid.classList.toggle("active",C.viewport.showGrid),Gl.visible=C.viewport.showGrid}),S.cameraGroup.addEventListener("click",l=>{const u=l.target.closest("[data-cam]");u&&ps(u.dataset.cam)})}async function V4(){const i=window.location.hostname;if(!(i!=="127.0.0.1"&&i!=="localhost"))try{const e=await fetch("/api/preloaded");if(!e.ok)return;const t=await e.json();if(!Array.isArray(t)||t.length===0)return;for(const n of t){const s=await fetch(`/api/preloaded/${n.index}`);if(!s.ok)continue;const r=await s.arrayBuffer();pa(n.name,r,r.byteLength)}C.viewer.files.length>0&&Ii("viewer")}catch{}}function jl(){const i=S.viewport.clientWidth,e=S.viewport.clientHeight;i===0||e===0||(Nt.aspect=i/e,Nt.updateProjectionMatrix(),Jt.setSize(i,e,!0),Qs())}const G4=new ResizeObserver(jl);G4.observe(S.viewport);function Ru(){requestAnimationFrame(Ru),it.update(),Jt.render(vi,Nt)}k4();fl();Oi();jl();lt(!0);Ru();V4();
