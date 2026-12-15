(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yo="183",gs={ROTATE:0,DOLLY:1,PAN:2},hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kd=0,Pl=1,Jd=2,Br=1,Qd=2,Ws=3,gi=0,Yt=1,Mt=2,jn=0,_s=1,Dl=2,Ll=3,Il=4,eu=5,Ci=100,tu=101,nu=102,iu=103,su=104,ru=200,au=201,ou=202,lu=203,ja=204,Ka=205,cu=206,du=207,uu=208,hu=209,fu=210,pu=211,mu=212,gu=213,_u=214,Ja=0,Qa=1,eo=2,Ss=3,to=4,no=5,io=6,so=7,$o=0,xu=1,vu=2,Fn=0,nd=1,id=2,sd=3,Zo=4,rd=5,ad=6,od=7,ld=300,Ni=301,bs=302,ha=303,fa=304,sa=306,ro=1e3,$n=1001,ao=1002,kt=1003,Mu=1004,dr=1005,Wt=1006,pa=1007,Di=1008,ln=1009,cd=1010,dd=1011,Qs=1012,jo=1013,Nn=1014,En=1015,Jn=1016,Ko=1017,Jo=1018,er=1020,ud=35902,hd=35899,fd=1021,pd=1022,wn=1023,Qn=1026,Li=1027,Qo=1028,el=1029,ys=1030,tl=1031,nl=1033,kr=33776,zr=33777,Vr=33778,Gr=33779,oo=35840,lo=35841,co=35842,uo=35843,ho=36196,fo=37492,po=37496,mo=37488,go=37489,_o=37490,xo=37491,vo=37808,Mo=37809,So=37810,bo=37811,yo=37812,Eo=37813,wo=37814,To=37815,Ao=37816,Co=37817,Ro=37818,Po=37819,Do=37820,Lo=37821,Io=36492,Fo=36494,Uo=36495,No=36283,Oo=36284,Bo=36285,ko=36286,Su=3200,il=0,bu=1,di="",an="srgb",Es="srgb-linear",Yr="linear",ot="srgb",Wi=7680,Fl=519,yu=512,Eu=513,wu=514,sl=515,Tu=516,Au=517,rl=518,Cu=519,Ul=35044,Nl="300 es",In=2e3,tr=2001;function Ru(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){const i=$r("canvas");return i.style.display="block",i}const Ol={};function Bl(...i){const e="THREE."+i.shift();console.log(e,...i)}function md(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=md(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=md(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zr(...i){const e=i.join(" ");e in Ol||(Ol[e]=!0,Ne(...i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Lu={[Ja]:Qa,[eo]:io,[to]:so,[Ss]:no,[Qa]:Ja,[io]:eo,[so]:to,[no]:Ss};class Bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kl=1234567;const $s=Math.PI/180,nr=180/Math.PI;function Ts(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function al(i,e){return(i%e+e)%e}function Iu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fu(i,e,t){return i!==e?(t-i)/(e-i):0}function Zs(i,e,t){return(1-t)*i+t*e}function Uu(i,e,t,n){return Zs(i,e,1-Math.exp(-t*n))}function Nu(i,e=1){return e-Math.abs(al(i,e*2)-e)}function Ou(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ku(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zu(i,e){return i+Math.random()*(e-i)}function Vu(i){return i*(.5-Math.random())}function Gu(i){i!==void 0&&(kl=i);let e=kl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hu(i){return i*$s}function Wu(i){return i*nr}function Xu(i){return(i&i-1)===0&&i!==0}function qu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $u(i,e,t,n,s){const r=Math.cos,a=Math.sin,l=r(t/2),u=a(t/2),d=r((e+n)/2),h=a((e+n)/2),c=r((e-n)/2),o=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(l*h,u*c,u*o,l*d);break;case"YZY":i.set(u*o,l*h,u*c,l*d);break;case"ZXZ":i.set(u*c,u*o,l*h,l*d);break;case"XZX":i.set(l*h,u*m,u*f,l*d);break;case"YXY":i.set(u*f,l*h,u*m,l*d);break;case"ZYZ":i.set(u*m,u*f,l*h,l*d);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ls(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Fi={DEG2RAD:$s,RAD2DEG:nr,generateUUID:Ts,clamp:$e,euclideanModulo:al,mapLinear:Iu,inverseLerp:Fu,lerp:Zs,damp:Uu,pingpong:Nu,smoothstep:Ou,smootherstep:Bu,randInt:ku,randFloat:zu,randFloatSpread:Vu,seededRandom:Gu,degToRad:Hu,radToDeg:Wu,isPowerOfTwo:Xu,ceilPowerOfTwo:qu,floorPowerOfTwo:Yu,setQuaternionFromProperEuler:$u,normalize:Xt,denormalize:ls};class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let u=n[s+0],d=n[s+1],h=n[s+2],c=n[s+3],o=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(c!==_||u!==o||d!==f||h!==m){let g=u*o+d*f+h*m+c*_;g<0&&(o=-o,f=-f,m=-m,_=-_,g=-g);let p=1-l;if(g<.9995){const S=Math.acos(g),y=Math.sin(S);p=Math.sin(p*S)/y,l=Math.sin(l*S)/y,u=u*p+o*l,d=d*p+f*l,h=h*p+m*l,c=c*p+_*l}else{u=u*p+o*l,d=d*p+f*l,h=h*p+m*l,c=c*p+_*l;const S=1/Math.sqrt(u*u+d*d+h*h+c*c);u*=S,d*=S,h*=S,c*=S}}e[t]=u,e[t+1]=d,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,a){const l=n[s],u=n[s+1],d=n[s+2],h=n[s+3],c=r[a],o=r[a+1],f=r[a+2],m=r[a+3];return e[t]=l*m+h*c+u*f-d*o,e[t+1]=u*m+h*o+d*c-l*f,e[t+2]=d*m+h*f+l*o-u*c,e[t+3]=h*m-l*c-u*o-d*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,u=Math.sin,d=l(n/2),h=l(s/2),c=l(r/2),o=u(n/2),f=u(s/2),m=u(r/2);switch(a){case"XYZ":this._x=o*h*c+d*f*m,this._y=d*f*c-o*h*m,this._z=d*h*m+o*f*c,this._w=d*h*c-o*f*m;break;case"YXZ":this._x=o*h*c+d*f*m,this._y=d*f*c-o*h*m,this._z=d*h*m-o*f*c,this._w=d*h*c+o*f*m;break;case"ZXY":this._x=o*h*c-d*f*m,this._y=d*f*c+o*h*m,this._z=d*h*m+o*f*c,this._w=d*h*c-o*f*m;break;case"ZYX":this._x=o*h*c-d*f*m,this._y=d*f*c+o*h*m,this._z=d*h*m-o*f*c,this._w=d*h*c+o*f*m;break;case"YZX":this._x=o*h*c+d*f*m,this._y=d*f*c+o*h*m,this._z=d*h*m-o*f*c,this._w=d*h*c-o*f*m;break;case"XZY":this._x=o*h*c-d*f*m,this._y=d*f*c-o*h*m,this._z=d*h*m+o*f*c,this._w=d*h*c+o*f*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],u=t[9],d=t[2],h=t[6],c=t[10],o=n+l+c;if(o>0){const f=.5/Math.sqrt(o+1);this._w=.25/f,this._x=(h-u)*f,this._y=(r-d)*f,this._z=(a-s)*f}else if(n>l&&n>c){const f=2*Math.sqrt(1+n-l-c);this._w=(h-u)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+d)/f}else if(l>c){const f=2*Math.sqrt(1+l-n-c);this._w=(r-d)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(u+h)/f}else{const f=2*Math.sqrt(1+c-n-l);this._w=(a-s)/f,this._x=(r+d)/f,this._y=(u+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,u=t._y,d=t._z,h=t._w;return this._x=n*h+a*l+s*d-r*u,this._y=s*h+a*u+r*l-n*d,this._z=r*h+a*d+n*u-s*l,this._w=a*h-n*l-s*u-r*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let u=1-t;if(l<.9995){const d=Math.acos(l),h=Math.sin(d);u=Math.sin(u*d)/h,t=Math.sin(t*d)/h,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,u=e.w,d=2*(a*s-l*n),h=2*(l*t-r*s),c=2*(r*n-a*t);return this.x=t+u*d+a*c-l*h,this.y=n+u*h+l*d-r*c,this.z=s+u*c+r*h-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,u=t.z;return this.x=s*u-r*l,this.y=r*a-n*u,this.z=n*l-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ma=new I,zl=new On;class He{constructor(e,t,n,s,r,a,l,u,d){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,d)}set(e,t,n,s,r,a,l,u,d){const h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=u,h[6]=n,h[7]=a,h[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],u=n[6],d=n[1],h=n[4],c=n[7],o=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],S=s[1],y=s[4],M=s[7],A=s[2],T=s[5],R=s[8];return r[0]=a*_+l*S+u*A,r[3]=a*g+l*y+u*T,r[6]=a*p+l*M+u*R,r[1]=d*_+h*S+c*A,r[4]=d*g+h*y+c*T,r[7]=d*p+h*M+c*R,r[2]=o*_+f*S+m*A,r[5]=o*g+f*y+m*T,r[8]=o*p+f*M+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],d=e[7],h=e[8];return t*a*h-t*l*d-n*r*h+n*l*u+s*r*d-s*a*u}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],d=e[7],h=e[8],c=h*a-l*d,o=l*u-h*r,f=d*r-a*u,m=t*c+n*o+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=c*_,e[1]=(s*d-h*n)*_,e[2]=(l*n-s*a)*_,e[3]=o*_,e[4]=(h*t-s*u)*_,e[5]=(s*r-l*t)*_,e[6]=f*_,e[7]=(n*u-d*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){const u=Math.cos(r),d=Math.sin(r);return this.set(n*u,n*d,-n*(u*a+d*l)+a+e,-s*d,s*u,-s*(-d*a+u*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(ga.makeScale(e,t)),this}rotate(e){return this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ga=new He,Vl=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zu(){const i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:e,whitePoint:n,transfer:Yr,toXYZ:Vl,fromXYZ:Gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Vl,fromXYZ:Gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const nt=Zu();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xi;class ju{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=$r("canvas")),Xi.width=e.width,Xi.height=e.height;const s=Xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$r("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kn(t[n]/255)*255):t[n]=Kn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ku=0;class ol{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(_a(s[a].image)):r.push(_a(s[a]))}else r=_a(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function _a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ju.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let Ju=0;const xa=new I;class $t extends Bi{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=$n,s=$n,r=Wt,a=Di,l=wn,u=ln,d=$t.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Ts(),this.name="",this.source=new ol(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=u,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xa).x}get height(){return this.source.getSize(xa).y}get depth(){return this.source.getSize(xa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=ld;$t.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,n=0,s=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const u=e.elements,d=u[0],h=u[4],c=u[8],o=u[1],f=u[5],m=u[9],_=u[2],g=u[6],p=u[10];if(Math.abs(h-o)<.01&&Math.abs(c-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+o)<.1&&Math.abs(c+_)<.1&&Math.abs(m+g)<.1&&Math.abs(d+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(d+1)/2,M=(f+1)/2,A=(p+1)/2,T=(h+o)/4,R=(c+_)/4,x=(m+g)/4;return y>M&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=R/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=x/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=R/r,s=x/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(c-_)*(c-_)+(o-h)*(o-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(c-_)/S,this.z=(o-h)/S,this.w=Math.acos((d+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qu extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new $t(s),a=n.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ol(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class gd extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class eh extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ct{constructor(e,t,n,s,r,a,l,u,d,h,c,o,f,m,_,g){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,d,h,c,o,f,m,_,g)}set(e,t,n,s,r,a,l,u,d,h,c,o,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=u,p[2]=d,p[6]=h,p[10]=c,p[14]=o,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),a=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),u=Math.cos(s),d=Math.sin(s),h=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){const o=a*h,f=a*c,m=l*h,_=l*c;t[0]=u*h,t[4]=-u*c,t[8]=d,t[1]=f+m*d,t[5]=o-_*d,t[9]=-l*u,t[2]=_-o*d,t[6]=m+f*d,t[10]=a*u}else if(e.order==="YXZ"){const o=u*h,f=u*c,m=d*h,_=d*c;t[0]=o+_*l,t[4]=m*l-f,t[8]=a*d,t[1]=a*c,t[5]=a*h,t[9]=-l,t[2]=f*l-m,t[6]=_+o*l,t[10]=a*u}else if(e.order==="ZXY"){const o=u*h,f=u*c,m=d*h,_=d*c;t[0]=o-_*l,t[4]=-a*c,t[8]=m+f*l,t[1]=f+m*l,t[5]=a*h,t[9]=_-o*l,t[2]=-a*d,t[6]=l,t[10]=a*u}else if(e.order==="ZYX"){const o=a*h,f=a*c,m=l*h,_=l*c;t[0]=u*h,t[4]=m*d-f,t[8]=o*d+_,t[1]=u*c,t[5]=_*d+o,t[9]=f*d-m,t[2]=-d,t[6]=l*u,t[10]=a*u}else if(e.order==="YZX"){const o=a*u,f=a*d,m=l*u,_=l*d;t[0]=u*h,t[4]=_-o*c,t[8]=m*c+f,t[1]=c,t[5]=a*h,t[9]=-l*h,t[2]=-d*h,t[6]=f*c+m,t[10]=o-_*c}else if(e.order==="XZY"){const o=a*u,f=a*d,m=l*u,_=l*d;t[0]=u*h,t[4]=-c,t[8]=d*h,t[1]=o*c+_,t[5]=a*h,t[9]=f*c-m,t[2]=m*c-f,t[6]=l*h,t[10]=_*c+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(th,e,nh)}lookAt(e,t,n){const s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ii.crossVectors(n,sn),ii.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ii.crossVectors(n,sn)),ii.normalize(),ur.crossVectors(sn,ii),s[0]=ii.x,s[4]=ur.x,s[8]=sn.x,s[1]=ii.y,s[5]=ur.y,s[9]=sn.y,s[2]=ii.z,s[6]=ur.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],u=n[8],d=n[12],h=n[1],c=n[5],o=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],S=n[3],y=n[7],M=n[11],A=n[15],T=s[0],R=s[4],x=s[8],E=s[12],B=s[1],P=s[5],D=s[9],N=s[13],z=s[2],F=s[6],U=s[10],V=s[14],Y=s[3],j=s[7],te=s[11],ae=s[15];return r[0]=a*T+l*B+u*z+d*Y,r[4]=a*R+l*P+u*F+d*j,r[8]=a*x+l*D+u*U+d*te,r[12]=a*E+l*N+u*V+d*ae,r[1]=h*T+c*B+o*z+f*Y,r[5]=h*R+c*P+o*F+f*j,r[9]=h*x+c*D+o*U+f*te,r[13]=h*E+c*N+o*V+f*ae,r[2]=m*T+_*B+g*z+p*Y,r[6]=m*R+_*P+g*F+p*j,r[10]=m*x+_*D+g*U+p*te,r[14]=m*E+_*N+g*V+p*ae,r[3]=S*T+y*B+M*z+A*Y,r[7]=S*R+y*P+M*F+A*j,r[11]=S*x+y*D+M*U+A*te,r[15]=S*E+y*N+M*V+A*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],u=e[9],d=e[13],h=e[2],c=e[6],o=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],S=u*f-d*o,y=l*f-d*c,M=l*o-u*c,A=a*f-d*h,T=a*o-u*h,R=a*c-l*h;return t*(_*S-g*y+p*M)-n*(m*S-g*A+p*T)+s*(m*y-_*A+p*R)-r*(m*M-_*T+g*R)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],d=e[7],h=e[8],c=e[9],o=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],S=t*l-n*a,y=t*u-s*a,M=t*d-r*a,A=n*u-s*l,T=n*d-r*l,R=s*d-r*u,x=h*_-c*m,E=h*g-o*m,B=h*p-f*m,P=c*g-o*_,D=c*p-f*_,N=o*p-f*g,z=S*N-y*D+M*P+A*B-T*E+R*x;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/z;return e[0]=(l*N-u*D+d*P)*F,e[1]=(s*D-n*N-r*P)*F,e[2]=(_*R-g*T+p*A)*F,e[3]=(o*T-c*R-f*A)*F,e[4]=(u*B-a*N-d*E)*F,e[5]=(t*N-s*B+r*E)*F,e[6]=(g*M-m*R-p*y)*F,e[7]=(h*R-o*M+f*y)*F,e[8]=(a*D-l*B+d*x)*F,e[9]=(n*B-t*D-r*x)*F,e[10]=(m*T-_*M+p*S)*F,e[11]=(c*M-h*T-f*S)*F,e[12]=(l*E-a*P-u*x)*F,e[13]=(t*P-n*E+s*x)*F,e[14]=(_*y-m*A-g*S)*F,e[15]=(h*A-c*y+o*S)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,u=e.z,d=r*a,h=r*l;return this.set(d*a+n,d*l-s*u,d*u+s*l,0,d*l+s*u,h*l+n,h*u-s*a,0,d*u-s*l,h*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,l=t._z,u=t._w,d=r+r,h=a+a,c=l+l,o=r*d,f=r*h,m=r*c,_=a*h,g=a*c,p=l*c,S=u*d,y=u*h,M=u*c,A=n.x,T=n.y,R=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+M)*A,s[2]=(m-y)*A,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(o+p))*T,s[6]=(g+S)*T,s[7]=0,s[8]=(m+y)*R,s[9]=(g-S)*R,s[10]=(1-(o+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qi.set(s[0],s[1],s[2]).length();const l=qi.set(s[4],s[5],s[6]).length(),u=qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);const d=1/a,h=1/l,c=1/u;return gn.elements[0]*=d,gn.elements[1]*=d,gn.elements[2]*=d,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=c,gn.elements[9]*=c,gn.elements[10]*=c,t.setFromRotationMatrix(gn),n.x=a,n.y=l,n.z=u,this}makePerspective(e,t,n,s,r,a,l=In,u=!1){const d=this.elements,h=2*r/(t-e),c=2*r/(n-s),o=(t+e)/(t-e),f=(n+s)/(n-s);let m,_;if(u)m=r/(a-r),_=a*r/(a-r);else if(l===In)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===tr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return d[0]=h,d[4]=0,d[8]=o,d[12]=0,d[1]=0,d[5]=c,d[9]=f,d[13]=0,d[2]=0,d[6]=0,d[10]=m,d[14]=_,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=In,u=!1){const d=this.elements,h=2/(t-e),c=2/(n-s),o=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,_;if(u)m=1/(a-r),_=a/(a-r);else if(l===In)m=-2/(a-r),_=-(a+r)/(a-r);else if(l===tr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return d[0]=h,d[4]=0,d[8]=0,d[12]=o,d[1]=0,d[5]=c,d[9]=0,d[13]=f,d[2]=0,d[6]=0,d[10]=m,d[14]=_,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const qi=new I,gn=new ct,th=new I(0,0,0),nh=new I(1,1,1),ii=new I,ur=new I,sn=new I,Hl=new ct,Wl=new On;class Tn{constructor(e=0,t=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],u=s[1],d=s[5],h=s[9],c=s[2],o=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,d),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(o,f),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-h,d),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,d),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class ll{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ih=0;const Xl=new I,Yi=new On,kn=new ct,hr=new I,Ls=new I,sh=new I,rh=new On,ql=new I(1,0,0),Yl=new I(0,1,0),$l=new I(0,0,1),Zl={type:"added"},ah={type:"removed"},$i={type:"childadded",child:null},va={type:"childremoved",child:null};class Pt extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new I,t=new Tn,n=new On,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new He}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Yl,e)}rotateZ(e){return this.rotateOnAxis($l,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Yl,e)}translateZ(e){return this.translateOnAxis($l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ls,hr,this.up):kn.lookAt(hr,Ls,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(kn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zl),$i.child=e,this.dispatchEvent($i),$i.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ah),va.child=e,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zl),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,sh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,rh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const u=l.shapes;if(Array.isArray(u))for(let d=0,h=u.length;d<h;d++){const c=u[d];r(e.shapes,c)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let u=0,d=this.material.length;u<d;u++)l.push(r(e.materials,this.material[u]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const u=this.animations[l];s.animations.push(r(e.animations,u))}}if(t){const l=a(e.geometries),u=a(e.materials),d=a(e.textures),h=a(e.images),c=a(e.shapes),o=a(e.skeletons),f=a(e.animations),m=a(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),h.length>0&&(n.images=h),c.length>0&&(n.shapes=c),o.length>0&&(n.skeletons=o),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Pt.DEFAULT_UP=new I(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Zn extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const oh={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const l=this._targetRay,u=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(d,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=d.joints["index-finger-tip"],c=d.joints["thumb-tip"],o=h.position.distanceTo(c.position),f=.02,m=.005;d.inputState.pinching&&o>f+m?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&o<=f-m&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(oh)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const _d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Sa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=al(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sa(a,r,e+1/3),this.g=Sa(a,r,e),this.b=Sa(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const n=_d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return nt.workingToColorSpace(Gt.copy(this),e),Math.round($e(Gt.r*255,0,255))*65536+Math.round($e(Gt.g*255,0,255))*256+Math.round($e(Gt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Gt.copy(this),t);const n=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(n,s,r),l=Math.min(n,s,r);let u,d;const h=(l+a)/2;if(l===a)u=0,d=0;else{const c=a-l;switch(d=h<=.5?c/(a+l):c/(2-a-l),a){case n:u=(s-r)/c+(s<r?6:0);break;case s:u=(r-n)/c+2;break;case r:u=(n-s)/c+4;break}u/=6}return e.h=u,e.s=d,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=an){nt.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,s=Gt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(fr);const n=Zs(si.h,fr.h,t),s=Zs(si.s,fr.s,t),r=Zs(si.l,fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new Ze;Ze.NAMES=_d;class xd extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _n=new I,zn=new I,ba=new I,Vn=new I,Zi=new I,ji=new I,jl=new I,ya=new I,Ea=new I,wa=new I,Ta=new yt,Aa=new yt,Ca=new yt;class yn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),zn.subVectors(n,t),ba.subVectors(e,t);const a=_n.dot(_n),l=_n.dot(zn),u=_n.dot(ba),d=zn.dot(zn),h=zn.dot(ba),c=a*d-l*l;if(c===0)return r.set(0,0,0),null;const o=1/c,f=(d*u-l*h)*o,m=(a*h-l*u)*o;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,a,l,u){return this.getBarycoord(e,t,n,s,Vn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Vn.x),u.addScaledVector(a,Vn.y),u.addScaledVector(l,Vn.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ta.setScalar(0),Aa.setScalar(0),Ca.setScalar(0),Ta.fromBufferAttribute(e,t),Aa.fromBufferAttribute(e,n),Ca.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ta,r.x),a.addScaledVector(Aa,r.y),a.addScaledVector(Ca,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),zn.subVectors(e,t),_n.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),_n.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,l;Zi.subVectors(s,n),ji.subVectors(r,n),ya.subVectors(e,n);const u=Zi.dot(ya),d=ji.dot(ya);if(u<=0&&d<=0)return t.copy(n);Ea.subVectors(e,s);const h=Zi.dot(Ea),c=ji.dot(Ea);if(h>=0&&c<=h)return t.copy(s);const o=u*c-h*d;if(o<=0&&u>=0&&h<=0)return a=u/(u-h),t.copy(n).addScaledVector(Zi,a);wa.subVectors(e,r);const f=Zi.dot(wa),m=ji.dot(wa);if(m>=0&&f<=m)return t.copy(r);const _=f*d-u*m;if(_<=0&&d>=0&&m<=0)return l=d/(d-m),t.copy(n).addScaledVector(ji,l);const g=h*m-f*c;if(g<=0&&c-h>=0&&f-m>=0)return jl.subVectors(r,s),l=(c-h)/(c-h+(f-m)),t.copy(s).addScaledVector(jl,l);const p=1/(g+_+o);return a=_*p,l=o*p,t.copy(n).addScaledVector(Zi,a).addScaledVector(ji,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Bn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Is),mr.subVectors(this.max,Is),Ki.subVectors(e.a,Is),Ji.subVectors(e.b,Is),Qi.subVectors(e.c,Is),ri.subVectors(Ji,Ki),ai.subVectors(Qi,Ji),Si.subVectors(Ki,Qi);let t=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Si.z,Si.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Si.z,0,-Si.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Si.y,Si.x,0];return!Ra(t,Ki,Ji,Qi,mr)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,Ki,Ji,Qi,mr))?!1:(gr.crossVectors(ri,ai),t=[gr.x,gr.y,gr.z],Ra(t,Ki,Ji,Qi,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gn=[new I,new I,new I,new I,new I,new I,new I,new I],xn=new I,pr=new Bn,Ki=new I,Ji=new I,Qi=new I,ri=new I,ai=new I,Si=new I,Is=new I,mr=new I,gr=new I,bi=new I;function Ra(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);const l=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),u=e.dot(bi),d=t.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(u,d,h),Math.min(u,d,h))>l)return!1}return!0}const At=new I,_r=new Be;let lh=0;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ul,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ls(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ul&&(e.usage=this.usage),e}}class vd extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Md extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ch=new Bn,Fs=new I,Pa=new I;class ki{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ch.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);const t=Fs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(Pa)),this.expandByPoint(Fs.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let dh=0;const hn=new ct,Da=new Pt,es=new I,rn=new Bn,Us=new Bn,Ft=new I;class xt extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ru(e)?Md:vd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Da.lookAt(e),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Us.setFromBufferAttribute(l),this.morphTargetsRelative?(Ft.addVectors(rn.min,Us.min),rn.expandByPoint(Ft),Ft.addVectors(rn.max,Us.max),rn.expandByPoint(Ft)):(rn.expandByPoint(Us.min),rn.expandByPoint(Us.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,a=t.length;r<a;r++){const l=t[r],u=this.morphTargetsRelative;for(let d=0,h=l.count;d<h;d++)Ft.fromBufferAttribute(l,d),u&&(es.fromBufferAttribute(e,d),Ft.add(es)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),l=[],u=[];for(let x=0;x<n.count;x++)l[x]=new I,u[x]=new I;const d=new I,h=new I,c=new I,o=new Be,f=new Be,m=new Be,_=new I,g=new I;function p(x,E,B){d.fromBufferAttribute(n,x),h.fromBufferAttribute(n,E),c.fromBufferAttribute(n,B),o.fromBufferAttribute(r,x),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,B),h.sub(d),c.sub(d),f.sub(o),m.sub(o);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(c,-f.y).multiplyScalar(P),g.copy(c).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),l[x].add(_),l[E].add(_),l[B].add(_),u[x].add(g),u[E].add(g),u[B].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let x=0,E=S.length;x<E;++x){const B=S[x],P=B.start,D=B.count;for(let N=P,z=P+D;N<z;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new I,M=new I,A=new I,T=new I;function R(x){A.fromBufferAttribute(s,x),T.copy(A);const E=l[x];y.copy(E),y.sub(A.multiplyScalar(A.dot(E))).normalize(),M.crossVectors(T,E);const P=M.dot(u[x])<0?-1:1;a.setXYZW(x,y.x,y.y,y.z,P)}for(let x=0,E=S.length;x<E;++x){const B=S[x],P=B.start,D=B.count;for(let N=P,z=P+D;N<z;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,f=n.count;o<f;o++)n.setXYZ(o,0,0,0);const s=new I,r=new I,a=new I,l=new I,u=new I,d=new I,h=new I,c=new I;if(e)for(let o=0,f=e.count;o<f;o+=3){const m=e.getX(o+0),_=e.getX(o+1),g=e.getX(o+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),c.subVectors(s,r),h.cross(c),l.fromBufferAttribute(n,m),u.fromBufferAttribute(n,_),d.fromBufferAttribute(n,g),l.add(h),u.add(h),d.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,u.x,u.y,u.z),n.setXYZ(g,d.x,d.y,d.z)}else for(let o=0,f=t.count;o<f;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),h.subVectors(a,r),c.subVectors(s,r),h.cross(c),n.setXYZ(o+0,h.x,h.y,h.z),n.setXYZ(o+1,h.x,h.y,h.z),n.setXYZ(o+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(l,u){const d=l.array,h=l.itemSize,c=l.normalized,o=new d.constructor(u.length*h);let f=0,m=0;for(let _=0,g=u.length;_<g;_++){l.isInterleavedBufferAttribute?f=u[_]*l.data.stride+l.offset:f=u[_]*h;for(let p=0;p<h;p++)o[m++]=d[f++]}return new Nt(o,h,c)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xt,n=this.index.array,s=this.attributes;for(const l in s){const u=s[l],d=e(u,n);t.setAttribute(l,d)}const r=this.morphAttributes;for(const l in r){const u=[],d=r[l];for(let h=0,c=d.length;h<c;h++){const o=d[h],f=e(o,n);u.push(f)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const d in u)u[d]!==void 0&&(e[d]=u[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const d=n[u];e.data.attributes[u]=d.toJSON(e.data)}const s={};let r=!1;for(const u in this.morphAttributes){const d=this.morphAttributes[u],h=[];for(let c=0,o=d.length;c<o;c++){const f=d[c];h.push(f.toJSON(e.data))}h.length>0&&(s[u]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const d in s){const h=s[d];this.setAttribute(d,h.clone(t))}const r=e.morphAttributes;for(const d in r){const h=[],c=r[d];for(let o=0,f=c.length;o<f;o++)h.push(c[o].clone(t));this.morphAttributes[d]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,h=a.length;d<h;d++){const c=a[d];this.addGroup(c.start,c.count,c.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let uh=0;class zi extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=_s,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Ka,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const l in r){const u=r[l];delete u.metadata,a.push(u)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Hn=new I,La=new I,xr=new I,oi=new I,Ia=new I,vr=new I,Fa=new I;class ra{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){La.copy(e).add(t).multiplyScalar(.5),xr.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(La);const r=e.distanceTo(t)*.5,a=-this.direction.dot(xr),l=oi.dot(this.direction),u=-oi.dot(xr),d=oi.lengthSq(),h=Math.abs(1-a*a);let c,o,f,m;if(h>0)if(c=a*u-l,o=a*l-u,m=r*h,c>=0)if(o>=-m)if(o<=m){const _=1/h;c*=_,o*=_,f=c*(c+a*o+2*l)+o*(a*c+o+2*u)+d}else o=r,c=Math.max(0,-(a*o+l)),f=-c*c+o*(o+2*u)+d;else o=-r,c=Math.max(0,-(a*o+l)),f=-c*c+o*(o+2*u)+d;else o<=-m?(c=Math.max(0,-(-a*r+l)),o=c>0?-r:Math.min(Math.max(-r,-u),r),f=-c*c+o*(o+2*u)+d):o<=m?(c=0,o=Math.min(Math.max(-r,-u),r),f=o*(o+2*u)+d):(c=Math.max(0,-(a*r+l)),o=c>0?r:Math.min(Math.max(-r,-u),r),f=-c*c+o*(o+2*u)+d);else o=a>0?-r:r,c=Math.max(0,-(a*o+l)),f=-c*c+o*(o+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(La).addScaledVector(xr,o),f}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=n-a,u=n+a;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,u;const d=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,o=this.origin;return d>=0?(n=(e.min.x-o.x)*d,s=(e.max.x-o.x)*d):(n=(e.max.x-o.x)*d,s=(e.min.x-o.x)*d),h>=0?(r=(e.min.y-o.y)*h,a=(e.max.y-o.y)*h):(r=(e.max.y-o.y)*h,a=(e.min.y-o.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(l=(e.min.z-o.z)*c,u=(e.max.z-o.z)*c):(l=(e.max.z-o.z)*c,u=(e.min.z-o.z)*c),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){Ia.subVectors(t,e),vr.subVectors(n,e),Fa.crossVectors(Ia,vr);let a=this.direction.dot(Fa),l;if(a>0){if(s)return null;l=1}else if(a<0)l=-1,a=-a;else return null;oi.subVectors(this.origin,e);const u=l*this.direction.dot(vr.crossVectors(oi,vr));if(u<0)return null;const d=l*this.direction.dot(Ia.cross(oi));if(d<0||u+d>a)return null;const h=-l*oi.dot(Fa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class An extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kl=new ct,yi=new ra,Mr=new ki,Jl=new I,Sr=new I,br=new I,yr=new I,Ua=new I,Er=new I,Ql=new I,wr=new I;class lt extends Pt{constructor(e=new xt,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){Er.set(0,0,0);for(let u=0,d=r.length;u<d;u++){const h=l[u],c=r[u];h!==0&&(Ua.fromBufferAttribute(c,e),a?Er.addScaledVector(Ua,h):Er.addScaledVector(Ua.sub(t),h))}t.add(Er)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Mr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Mr,Jl)===null||yi.origin.distanceToSquared(Jl)>(e.far-e.near)**2))&&(Kl.copy(r).invert(),yi.copy(e.ray).applyMatrix4(Kl),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,l=r.index,u=r.attributes.position,d=r.attributes.uv,h=r.attributes.uv1,c=r.attributes.normal,o=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,_=o.length;m<_;m++){const g=o[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=S,A=y;M<A;M+=3){const T=l.getX(M),R=l.getX(M+1),x=l.getX(M+2);s=Tr(this,p,e,n,d,h,c,T,R,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const S=l.getX(g),y=l.getX(g+1),M=l.getX(g+2);s=Tr(this,a,e,n,d,h,c,S,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let m=0,_=o.length;m<_;m++){const g=o[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),y=Math.min(u.count,Math.min(g.start+g.count,f.start+f.count));for(let M=S,A=y;M<A;M+=3){const T=M,R=M+1,x=M+2;s=Tr(this,p,e,n,d,h,c,T,R,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(u.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const S=g,y=g+1,M=g+2;s=Tr(this,a,e,n,d,h,c,S,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function hh(i,e,t,n,s,r,a,l){let u;if(e.side===Yt?u=n.intersectTriangle(a,r,s,!0,l):u=n.intersectTriangle(s,r,a,e.side===gi,l),u===null)return null;wr.copy(l),wr.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(wr);return d<t.near||d>t.far?null:{distance:d,point:wr.clone(),object:i}}function Tr(i,e,t,n,s,r,a,l,u,d){i.getVertexPosition(l,Sr),i.getVertexPosition(u,br),i.getVertexPosition(d,yr);const h=hh(i,e,t,n,Sr,br,yr,Ql);if(h){const c=new I;yn.getBarycoord(Ql,Sr,br,yr,c),s&&(h.uv=yn.getInterpolatedAttribute(s,l,u,d,c,new Be)),r&&(h.uv1=yn.getInterpolatedAttribute(r,l,u,d,c,new Be)),a&&(h.normal=yn.getInterpolatedAttribute(a,l,u,d,c,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const o={a:l,b:u,c:d,normal:new I,materialIndex:0};yn.getNormal(Sr,br,yr,o.normal),h.face=o,h.barycoord=c}return h}class Sd extends $t{constructor(e=null,t=1,n=1,s,r,a,l,u,d=kt,h=kt,c,o){super(null,a,l,u,d,h,s,r,c,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ec extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ts=new ct,tc=new ct,Ar=[],nc=new Bn,fh=new ct,Ns=new lt,Os=new ki;class ph extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),nc.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(nc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Os.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),e.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ts),tc.multiplyMatrices(n,ts),Ns.matrixWorld=tc,Ns.raycast(e,Ar);for(let a=0,l=Ar.length;a<l;a++){const u=Ar[a];u.instanceId=r,u.object=this,t.push(u)}Ar.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sd(new Float32Array(s*this.count),s,this.count,Qo,En));const r=this.morphTexture.source.data.data;let a=0;for(let d=0;d<n.length;d++)a+=n[d];const l=this.geometry.morphTargetsRelative?1:1-a,u=s*e;r[u]=l,r.set(n,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Na=new I,mh=new I,gh=new He;class Xn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Na.subVectors(n,t).cross(mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gh.getNormalMatrix(e),s=this.coplanarPoint(Na).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ei=new ki,_h=new Be(.5,.5),Cr=new I;class cl{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],u=r[2],d=r[3],h=r[4],c=r[5],o=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],S=r[12],y=r[13],M=r[14],A=r[15];if(s[0].setComponents(d-a,f-h,p-m,A-S).normalize(),s[1].setComponents(d+a,f+h,p+m,A+S).normalize(),s[2].setComponents(d+l,f+c,p+_,A+y).normalize(),s[3].setComponents(d-l,f-c,p-_,A-y).normalize(),n)s[4].setComponents(u,o,g,M).normalize(),s[5].setComponents(d-u,f-o,p-g,A-M).normalize();else if(s[4].setComponents(d-u,f-o,p-g,A-M).normalize(),t===In)s[5].setComponents(d+u,f+o,p+g,A+M).normalize();else if(t===tr)s[5].setComponents(u,o,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){Ei.center.set(0,0,0);const t=_h.distanceTo(e.center);return Ei.radius=.7071067811865476+t,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Oi extends zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jr=new I,Kr=new I,ic=new ct,Bs=new ra,Rr=new ki,Oa=new I,sc=new I;class ir extends Pt{constructor(e=new xt,t=new Oi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)jr.fromBufferAttribute(t,s-1),Kr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=jr.distanceTo(Kr);e.setAttribute("lineDistance",new mt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,e.ray.intersectsSphere(Rr)===!1)return;ic.copy(s).invert(),Bs.copy(e.ray).applyMatrix4(ic);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,d=this.isLineSegments?2:1,h=n.index,o=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=d){const p=h.getX(_),S=h.getX(_+1),y=Pr(this,e,Bs,u,p,S,_);y&&t.push(y)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=Pr(this,e,Bs,u,_,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(o.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=d){const p=Pr(this,e,Bs,u,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Pr(this,e,Bs,u,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function Pr(i,e,t,n,s,r,a){const l=i.geometry.attributes.position;if(jr.fromBufferAttribute(l,s),Kr.fromBufferAttribute(l,r),t.distanceSqToSegment(jr,Kr,Oa,sc)>n)return;Oa.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(Oa);if(!(d<e.near||d>e.far))return{distance:d,point:sc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const rc=new I,ac=new I;class xh extends ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rc.fromBufferAttribute(t,s),ac.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rc.distanceTo(ac);e.setAttribute("lineDistance",new mt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vh extends ir{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class bd extends $t{constructor(e=[],t=Ni,n,s,r,a,l,u,d,h){super(e,t,n,s,r,a,l,u,d,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sr extends $t{constructor(e,t,n=Nn,s,r,a,l=kt,u=kt,d,h=Qn,c=1){if(h!==Qn&&h!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const o={width:e,height:t,depth:c};super(o,s,r,a,l,u,h,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ol(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Mh extends sr{constructor(e,t=Nn,n=Ni,s,r,a=kt,l=kt,u,d=Qn){const h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,u,d),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class yd extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class As extends xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const u=[],d=[],h=[],c=[];let o=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(c,2));function m(_,g,p,S,y,M,A,T,R,x,E){const B=M/R,P=A/x,D=M/2,N=A/2,z=T/2,F=R+1,U=x+1;let V=0,Y=0;const j=new I;for(let te=0;te<U;te++){const ae=te*P-N;for(let oe=0;oe<F;oe++){const Me=oe*B-D;j[_]=Me*S,j[g]=ae*y,j[p]=z,d.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[p]=T>0?1:-1,h.push(j.x,j.y,j.z),c.push(oe/R),c.push(1-te/x),V+=1}}for(let te=0;te<x;te++)for(let ae=0;ae<R;ae++){const oe=o+ae+F*te,Me=o+ae+F*(te+1),We=o+(ae+1)+F*(te+1),Ge=o+(ae+1)+F*te;u.push(oe,Me,Ge),u.push(Me,We,Ge),Y+=6}l.addGroup(f,Y,E),f+=Y,o+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class dl extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],l=[],u=[],d=new I,h=new Be;a.push(0,0,0),l.push(0,0,1),u.push(.5,.5);for(let c=0,o=3;c<=t;c++,o+=3){const f=n+c/t*s;d.x=e*Math.cos(f),d.y=e*Math.sin(f),a.push(d.x,d.y,d.z),l.push(0,0,1),h.x=(a[o]/e+1)/2,h.y=(a[o+1]/e+1)/2,u.push(h.x,h.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ul extends xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:u};const d=this;s=Math.floor(s),r=Math.floor(r);const h=[],c=[],o=[],f=[];let m=0;const _=[],g=n/2;let p=0;S(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(f,2));function S(){const M=new I,A=new I;let T=0;const R=(t-e)/n;for(let x=0;x<=r;x++){const E=[],B=x/r,P=B*(t-e)+e;for(let D=0;D<=s;D++){const N=D/s,z=N*u+l,F=Math.sin(z),U=Math.cos(z);A.x=P*F,A.y=-B*n+g,A.z=P*U,c.push(A.x,A.y,A.z),M.set(F,R,U).normalize(),o.push(M.x,M.y,M.z),f.push(N,1-B),E.push(m++)}_.push(E)}for(let x=0;x<s;x++)for(let E=0;E<r;E++){const B=_[E][x],P=_[E+1][x],D=_[E+1][x+1],N=_[E][x+1];(e>0||E!==0)&&(h.push(B,P,N),T+=3),(t>0||E!==r-1)&&(h.push(P,D,N),T+=3)}d.addGroup(p,T,0),p+=T}function y(M){const A=m,T=new Be,R=new I;let x=0;const E=M===!0?e:t,B=M===!0?1:-1;for(let D=1;D<=s;D++)c.push(0,g*B,0),o.push(0,B,0),f.push(.5,.5),m++;const P=m;for(let D=0;D<=s;D++){const z=D/s*u+l,F=Math.cos(z),U=Math.sin(z);R.x=E*U,R.y=g*B,R.z=E*F,c.push(R.x,R.y,R.z),o.push(0,B,0),T.x=F*.5+.5,T.y=U*.5*B+.5,f.push(T.x,T.y),m++}for(let D=0;D<s;D++){const N=A+D,z=P+D;M===!0?h.push(z,z+1,N):h.push(z+1,z,N),x+=3}d.addGroup(p,x,M===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Cs extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,l=Math.floor(n),u=Math.floor(s),d=l+1,h=u+1,c=e/l,o=t/u,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const S=p*o-a;for(let y=0;y<d;y++){const M=y*c-r;m.push(M,-S,0),_.push(0,0,1),g.push(y/l),g.push(1-p/u)}}for(let p=0;p<u;p++)for(let S=0;S<l;S++){const y=S+d*p,M=S+d*(p+1),A=S+1+d*(p+1),T=S+1+d*p;f.push(y,M,T),f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.widthSegments,e.heightSegments)}}class hl extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(a+l,Math.PI);let d=0;const h=[],c=new I,o=new I,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let M=0;p===0&&a===0?M=.5/t:p===n&&u===Math.PI&&(M=-.5/t);for(let A=0;A<=t;A++){const T=A/t;c.x=-e*Math.cos(s+T*r)*Math.sin(a+y*l),c.y=e*Math.cos(a+y*l),c.z=e*Math.sin(s+T*r)*Math.sin(a+y*l),m.push(c.x,c.y,c.z),o.copy(c).normalize(),_.push(o.x,o.y,o.z),g.push(T+M,1-y),S.push(d++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const y=h[p][S+1],M=h[p][S],A=h[p+1][S],T=h[p+1][S+1];(p!==0||a>0)&&f.push(y,M,T),(p!==n-1||u<Math.PI)&&f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ws(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=ws(i[t]);for(const s in n)e[s]=n[s]}return e}function Sh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ed(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const bh={clone:ws,merge:qt};var yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cn extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yh,this.fragmentShader=Eh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=Sh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class wh extends Cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qn extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Th extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ah extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ch extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class oc extends Oi{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const lc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(cc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!cc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Rh{constructor(e,t,n){const s=this;let r=!1,a=0,l=0,u;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return u?u(h):h},this.setURLModifier=function(h){return u=h,this},this.addHandler=function(h,c){return d.push(h,c),this},this.removeHandler=function(h){const c=d.indexOf(h);return c!==-1&&d.splice(c,2),this},this.getHandler=function(h){for(let c=0,o=d.length;c<o;c+=2){const f=d[c],m=d[c+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ph=new Rh;class fl{constructor(e){this.manager=e!==void 0?e:Ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}fl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wn={};class Dh extends Error{constructor(e,t){super(e),this.response=t}}class Lh extends fl{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=lc.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:n,onError:s});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,u=this.responseType;fetch(a).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const h=Wn[e],c=d.body.getReader(),o=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),f=o?parseInt(o):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){S();function S(){c.read().then(({done:y,value:M})=>{if(y)p.close();else{_+=M.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let T=0,R=h.length;T<R;T++){const x=h[T];x.onProgress&&x.onProgress(A)}p.enqueue(M),S()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Dh(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(u){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return d.json();default:if(l==="")return d.text();{const c=/charset="?([^;"\s]*)"?/i.exec(l),o=c&&c[1]?c[1].toLowerCase():void 0,f=new TextDecoder(o);return d.arrayBuffer().then(m=>f.decode(m))}}}).then(d=>{lc.add(`file:${e}`,d);const h=Wn[e];delete Wn[e];for(let c=0,o=h.length;c<o;c++){const f=h[c];f.onLoad&&f.onLoad(d)}}).catch(d=>{const h=Wn[e];if(h===void 0)throw this.manager.itemError(e),d;delete Wn[e];for(let c=0,o=h.length;c<o;c++){const f=h[c];f.onError&&f.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class pl extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ih extends pl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ba=new ct,dc=new I,uc=new I;class wd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(dc),uc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uc),t.updateMatrixWorld(),Ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ba,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===tr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Dr=new I,Lr=new On,Pn=new I;class Td extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dr,Lr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Lr,Pn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Dr,Lr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dr,Lr,Pn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const li=new I,hc=new Be,fc=new Be;class on extends Td{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,hc,fc),t.subVectors(fc,hc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($s*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/d,s*=a.width/u,n*=a.height/d}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Fh extends wd{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}}class Uh extends pl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ml extends Td{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,l=s+t,u=s-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,l-=h*this.view.offsetY,u=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Nh extends wd{constructor(){super(new ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gl extends pl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ns=-90,is=1;class Oh extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(ns,is,e,t);s.layers=this.layers,this.add(s);const r=new on(ns,is,e,t);r.layers=this.layers,this.add(r);const a=new on(ns,is,e,t);a.layers=this.layers,this.add(a);const l=new on(ns,is,e,t);l.layers=this.layers,this.add(l);const u=new on(ns,is,e,t);u.layers=this.layers,this.add(u);const d=new on(ns,is,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,u]=t;for(const d of t)this.remove(d);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,u,d,h]=this.children,c=e.getRenderTarget(),o=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,o,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Bh extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const pc=new ct;class or{constructor(e,t,n=0,s=1/0){this.ray=new ra(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pc),this}intersectObject(e,t=!0,n=[]){return zo(e,this,n,t),n.sort(mc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zo(e[s],this,n,t);return n.sort(mc),n}}function mc(i,e){return i.distance-e.distance}function zo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,l=r.length;a<l;a++)zo(r[a],e,t,!0)}}class gc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ad extends xh{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ze(n),s=new Ze(s);const r=t/2,a=e/t,l=e/2,u=[],d=[];for(let o=0,f=0,m=-l;o<=t;o++,m+=a){u.push(-l,0,m,l,0,m),u.push(m,0,-l,m,0,l);const _=o===r?n:s;_.toArray(d,f),f+=3,_.toArray(d,f),f+=3,_.toArray(d,f),f+=3,_.toArray(d,f),f+=3}const h=new xt;h.setAttribute("position",new mt(u,3)),h.setAttribute("color",new mt(d,3));const c=new Oi({vertexColors:!0,toneMapped:!1});super(h,c),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class kh extends Bi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ne("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function _c(i,e,t,n){const s=zh(n);switch(t){case fd:return i*e;case Qo:return i*e/s.components*s.byteLength;case el:return i*e/s.components*s.byteLength;case ys:return i*e*2/s.components*s.byteLength;case tl:return i*e*2/s.components*s.byteLength;case pd:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case nl:return i*e*4/s.components*s.byteLength;case kr:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:case uo:return Math.max(i,16)*Math.max(e,8)/4;case oo:case co:return Math.max(i,8)*Math.max(e,8)/2;case ho:case fo:case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case _o:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Io:case Fo:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case No:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zh(i){switch(i){case ln:case cd:return{byteLength:1,components:1};case Qs:case dd:case Jn:return{byteLength:2,components:1};case Ko:case Jo:return{byteLength:2,components:4};case Nn:case jo:case En:return{byteLength:4,components:1};case ud:case hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vh(i){const e=new WeakMap;function t(l,u){const d=l.array,h=l.usage,c=d.byteLength,o=i.createBuffer();i.bindBuffer(u,o),i.bufferData(u,d,h),l.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=i.HALF_FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:o,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,u,d){const h=u.array,c=u.updateRanges;if(i.bindBuffer(d,l),c.length===0)i.bufferSubData(d,0,h);else{c.sort((f,m)=>f.start-m.start);let o=0;for(let f=1;f<c.length;f++){const m=c[o],_=c[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++o,c[o]=_)}c.length=o+1;for(let f=0,m=c.length;f<m;f++){const _=c[f];i.bufferSubData(d,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function a(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,u));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,u),d.version=l.version}}return{get:s,remove:r,update:a}}var Gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hh=`#ifdef USE_ALPHAHASH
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
#endif`,Wh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$h=`#ifdef USE_AOMAP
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
#endif`,Zh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jh=`#ifdef USE_BATCHING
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
#endif`,Kh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tf=`#ifdef USE_IRIDESCENCE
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
#endif`,nf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hf=`#define PI 3.141592653589793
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
} // validated`,ff=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pf=`vec3 transformedNormal = objectNormal;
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
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,Df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,Vf=`uniform sampler2D dfgLUT;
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
}`,Gf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ap=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Zp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,am=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,cm=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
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
}`,gm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,Mm=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Gh,alphahash_pars_fragment:Hh,alphamap_fragment:Wh,alphamap_pars_fragment:Xh,alphatest_fragment:qh,alphatest_pars_fragment:Yh,aomap_fragment:$h,aomap_pars_fragment:Zh,batching_pars_vertex:jh,batching_vertex:Kh,begin_vertex:Jh,beginnormal_vertex:Qh,bsdfs:ef,iridescence_fragment:tf,bumpmap_pars_fragment:nf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:af,clipping_planes_vertex:of,color_fragment:lf,color_pars_fragment:cf,color_pars_vertex:df,color_vertex:uf,common:hf,cube_uv_reflection_fragment:ff,defaultnormal_vertex:pf,displacementmap_pars_vertex:mf,displacementmap_vertex:gf,emissivemap_fragment:_f,emissivemap_pars_fragment:xf,colorspace_fragment:vf,colorspace_pars_fragment:Mf,envmap_fragment:Sf,envmap_common_pars_fragment:bf,envmap_pars_fragment:yf,envmap_pars_vertex:Ef,envmap_physical_pars_fragment:Uf,envmap_vertex:wf,fog_vertex:Tf,fog_pars_vertex:Af,fog_fragment:Cf,fog_pars_fragment:Rf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Df,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:If,lights_pars_begin:Ff,lights_toon_fragment:Nf,lights_toon_pars_fragment:Of,lights_phong_fragment:Bf,lights_phong_pars_fragment:kf,lights_physical_fragment:zf,lights_physical_pars_fragment:Vf,lights_fragment_begin:Gf,lights_fragment_maps:Hf,lights_fragment_end:Wf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:$f,map_fragment:Zf,map_pars_fragment:jf,map_particle_fragment:Kf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:ep,morphinstance_vertex:tp,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:rp,normal_fragment_begin:ap,normal_fragment_maps:op,normal_pars_fragment:lp,normal_pars_vertex:cp,normal_vertex:dp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:_p,premultiplied_alpha_fragment:xp,project_vertex:vp,dithering_fragment:Mp,dithering_pars_fragment:Sp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:wp,shadowmap_vertex:Tp,shadowmask_pars_fragment:Ap,skinbase_vertex:Cp,skinning_pars_vertex:Rp,skinning_vertex:Pp,skinnormal_vertex:Dp,specularmap_fragment:Lp,specularmap_pars_fragment:Ip,tonemapping_fragment:Fp,tonemapping_pars_fragment:Up,transmission_fragment:Np,transmission_pars_fragment:Op,uv_pars_fragment:Bp,uv_pars_vertex:kp,uv_vertex:zp,worldpos_vertex:Vp,background_vert:Gp,background_frag:Hp,backgroundCube_vert:Wp,backgroundCube_frag:Xp,cube_vert:qp,cube_frag:Yp,depth_vert:$p,depth_frag:Zp,distance_vert:jp,distance_frag:Kp,equirect_vert:Jp,equirect_frag:Qp,linedashed_vert:em,linedashed_frag:tm,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:am,meshmatcap_frag:om,meshnormal_vert:lm,meshnormal_frag:cm,meshphong_vert:dm,meshphong_frag:um,meshphysical_vert:hm,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:_m,shadow_vert:xm,shadow_frag:vm,sprite_vert:Mm,sprite_frag:Sm},he={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ln={basic:{uniforms:qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:qt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:qt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:qt([he.points,he.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:qt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:qt([he.common,he.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:qt([he.sprite,he.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:qt([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:qt([he.lights,he.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Ln.physical={uniforms:qt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Ir={r:0,b:0,g:0},wi=new Tn,bm=new ct;function ym(i,e,t,n,s,r){const a=new Ze(0);let l=s===!0?0:1,u,d,h=null,c=0,o=null;function f(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){const M=S.backgroundBlurriness>0;y=e.get(y,M)}return y}function m(S){let y=!1;const M=f(S);M===null?g(a,l):M&&M.isColor&&(g(M,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,y){const M=f(y);M&&(M.isCubeTexture||M.mapping===sa)?(d===void 0&&(d=new lt(new As(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:ws(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),wi.copy(y.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(wi)),d.material.toneMapped=nt.getTransfer(M.colorSpace)!==ot,(h!==M||c!==M.version||o!==i.toneMapping)&&(d.material.needsUpdate=!0,h=M,c=M.version,o=i.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new lt(new Cs(2,2),new Cn({name:"BackgroundMaterial",uniforms:ws(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=nt.getTransfer(M.colorSpace)!==ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||c!==M.version||o!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,c=M.version,o=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null))}function g(S,y){S.getRGB(Ir,Ed(i)),t.buffers.color.setClear(Ir.r,Ir.g,Ir.b,y,r)}function p(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,g(a,l)},render:m,addToRenderList:_,dispose:p}}function Em(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null);let r=s,a=!1;function l(P,D,N,z,F){let U=!1;const V=c(P,z,N,D);r!==V&&(r=V,d(r.object)),U=f(P,z,N,F),U&&m(P,z,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(P,D,N,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function u(){return i.createVertexArray()}function d(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function c(P,D,N,z){const F=z.wireframe===!0;let U=n[D.id];U===void 0&&(U={},n[D.id]=U);const V=P.isInstancedMesh===!0?P.id:0;let Y=U[V];Y===void 0&&(Y={},U[V]=Y);let j=Y[N.id];j===void 0&&(j={},Y[N.id]=j);let te=j[F];return te===void 0&&(te=o(u()),j[F]=te),te}function o(P){const D=[],N=[],z=[];for(let F=0;F<t;F++)D[F]=0,N[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:z,object:P,attributes:{},index:null}}function f(P,D,N,z){const F=r.attributes,U=D.attributes;let V=0;const Y=N.getAttributes();for(const j in Y)if(Y[j].location>=0){const ae=F[j];let oe=U[j];if(oe===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(oe=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(oe=P.instanceColor)),ae===void 0||ae.attribute!==oe||oe&&ae.data!==oe.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function m(P,D,N,z){const F={},U=D.attributes;let V=0;const Y=N.getAttributes();for(const j in Y)if(Y[j].location>=0){let ae=U[j];ae===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor));const oe={};oe.attribute=ae,ae&&ae.data&&(oe.data=ae.data),F[j]=oe,V++}r.attributes=F,r.attributesNum=V,r.index=z}function _(){const P=r.newAttributes;for(let D=0,N=P.length;D<N;D++)P[D]=0}function g(P){p(P,0)}function p(P,D){const N=r.newAttributes,z=r.enabledAttributes,F=r.attributeDivisors;N[P]=1,z[P]===0&&(i.enableVertexAttribArray(P),z[P]=1),F[P]!==D&&(i.vertexAttribDivisor(P,D),F[P]=D)}function S(){const P=r.newAttributes,D=r.enabledAttributes;for(let N=0,z=D.length;N<z;N++)D[N]!==P[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function y(P,D,N,z,F,U,V){V===!0?i.vertexAttribIPointer(P,D,N,F,U):i.vertexAttribPointer(P,D,N,z,F,U)}function M(P,D,N,z){_();const F=z.attributes,U=N.getAttributes(),V=D.defaultAttributeValues;for(const Y in U){const j=U[Y];if(j.location>=0){let te=F[Y];if(te===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),te!==void 0){const ae=te.normalized,oe=te.itemSize,Me=e.get(te);if(Me===void 0)continue;const We=Me.buffer,Ge=Me.type,Z=Me.bytesPerElement,ne=Ge===i.INT||Ge===i.UNSIGNED_INT||te.gpuType===jo;if(te.isInterleavedBufferAttribute){const re=te.data,Pe=re.stride,ye=te.offset;if(re.isInstancedInterleavedBuffer){for(let Le=0;Le<j.locationSize;Le++)p(j.location+Le,re.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Le=0;Le<j.locationSize;Le++)g(j.location+Le);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Le=0;Le<j.locationSize;Le++)y(j.location+Le,oe/j.locationSize,Ge,ae,Pe*Z,(ye+oe/j.locationSize*Le)*Z,ne)}else{if(te.isInstancedBufferAttribute){for(let re=0;re<j.locationSize;re++)p(j.location+re,te.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<j.locationSize;re++)g(j.location+re);i.bindBuffer(i.ARRAY_BUFFER,We);for(let re=0;re<j.locationSize;re++)y(j.location+re,oe/j.locationSize,Ge,ae,oe*Z,oe/j.locationSize*re*Z,ne)}}else if(V!==void 0){const ae=V[Y];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(j.location,ae);break;case 3:i.vertexAttrib3fv(j.location,ae);break;case 4:i.vertexAttrib4fv(j.location,ae);break;default:i.vertexAttrib1fv(j.location,ae)}}}}S()}function A(){E();for(const P in n){const D=n[P];for(const N in D){const z=D[N];for(const F in z){const U=z[F];for(const V in U)h(U[V].object),delete U[V];delete z[F]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;const D=n[P.id];for(const N in D){const z=D[N];for(const F in z){const U=z[F];for(const V in U)h(U[V].object),delete U[V];delete z[F]}}delete n[P.id]}function R(P){for(const D in n){const N=n[D];for(const z in N){const F=N[z];if(F[P.id]===void 0)continue;const U=F[P.id];for(const V in U)h(U[V].object),delete U[V];delete F[P.id]}}}function x(P){for(const D in n){const N=n[D],z=P.isInstancedMesh===!0?P.id:0,F=N[z];if(F!==void 0){for(const U in F){const V=F[U];for(const Y in V)h(V[Y].object),delete V[Y];delete F[U]}delete N[z],Object.keys(N).length===0&&delete n[D]}}}function E(){B(),a=!0,r!==s&&(r=s,d(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:E,resetDefaultState:B,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function wm(i,e,t){let n;function s(d){n=d}function r(d,h){i.drawArrays(n,d,h),t.update(h,n,1)}function a(d,h,c){c!==0&&(i.drawArraysInstanced(n,d,h,c),t.update(h,n,c))}function l(d,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,h,0,c);let f=0;for(let m=0;m<c;m++)f+=h[m];t.update(f,n,1)}function u(d,h,c,o){if(c===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)a(d[m],h[m],o[m]);else{f.multiDrawArraysInstancedWEBGL(n,d,0,h,0,o,0,c);let m=0;for(let _=0;_<c;_++)m+=h[_]*o[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Tm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(R){const x=R===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==En&&!x)}function u(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const h=u(d);h!==d&&(Ne("WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);const c=t.logarithmicDepthBuffer===!0,o=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:c,reversedDepthBuffer:o,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,maxSamples:A,samples:T}}function Am(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Xn,l=new He,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,o){const f=c.length!==0||o||n!==0||s;return s=o,n=c.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,o){t=h(c,o,0)},this.setState=function(c,o,f){const m=c.clippingPlanes,_=c.clipIntersection,g=c.clipShadows,p=i.get(c);if(!s||m===null||m.length===0||r&&!g)r?h(null):d();else{const S=r?0:n,y=S*4;let M=p.clippingState||null;u.value=M,M=h(m,o,y,f);for(let A=0;A!==y;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function d(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(c,o,f,m){const _=c!==null?c.length:0;let g=null;if(_!==0){if(g=u.value,m!==!0||g===null){const p=f+_*4,S=o.matrixWorldInverse;l.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=f;y!==_;++y,M+=4)a.copy(c[y]).applyMatrix4(S,l),a.normal.toArray(g,M),g[M+3]=a.constant}u.value=g,u.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const fi=4,xc=[.125,.215,.35,.446,.526,.582],Ri=20,Cm=256,ks=new ml,vc=new Ze;let ka=null,za=0,Va=0,Ga=!1;const Rm=new I;class Vo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:l=Rm}=r;ka=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,n,s,u,l),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ka,za,Va),this._renderer.xr.enabled=Ga,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ni||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ka=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Jn,format:wn,colorSpace:Es,depthBuffer:!1},s=Mc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Pm(r)),this._blurMaterial=Lm(r,e,t),this._ggxMaterial=Dm(r,e,t)}return s}_compileMaterial(e){const t=new lt(new xt,e);this._renderer.compile(t,ks)}_sceneToCubeUV(e,t,n,s,r){const u=new on(90,1,t,n),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,o=c.autoClear,f=c.toneMapping;c.getClearColor(vc),c.toneMapping=Fn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new lt(new As,new An({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,g=_.material;let p=!1;const S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy(vc),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(u.up.set(0,d[y],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x+h[y],r.y,r.z)):M===1?(u.up.set(0,0,d[y]),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y+h[y],r.z)):(u.up.set(0,d[y],0),u.position.set(r.x,r.y,r.z),u.lookAt(r.x,r.y,r.z+h[y]));const A=this._cubeSize;ss(s,M*A,y>2?A:0,A,A),c.setRenderTarget(s),p&&c.render(_,u),c.render(e,u)}c.toneMapping=f,c.autoClear=o,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ni||e.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const l=r.uniforms;l.envMap.value=e;const u=this._cubeSize;ss(t,0,0,3*u,2*u),n.setRenderTarget(t),n.render(a,ks)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[n];l.material=a;const u=a.uniforms,d=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),c=Math.sqrt(d*d-h*h),o=0+d*1.25,f=c*o,{_lodMax:m}=this,_=this._sizeLods[n],g=3*_*(n>m-fi?n-m+fi:0),p=4*(this._cubeSize-_);u.envMap.value=e.texture,u.roughness.value=f,u.mipInt.value=m-t,ss(r,g,p,3*_,2*_),s.setRenderTarget(r),s.render(l,ks),u.envMap.value=r.texture,u.roughness.value=0,u.mipInt.value=m-n,ss(e,g,p,3*_,2*_),s.setRenderTarget(e),s.render(l,ks)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,l){const u=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&tt("blur direction must be either latitudinal or longitudinal!");const h=3,c=this._lodMeshes[s];c.material=d;const o=d.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ri-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ri;g>Ri&&Ne(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ri}`);const p=[];let S=0;for(let R=0;R<Ri;++R){const x=R/_,E=Math.exp(-x*x/2);p.push(E),R===0?S+=E:R<g&&(S+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;o.envMap.value=e.texture,o.samples.value=g,o.weights.value=p,o.latitudinal.value=a==="latitudinal",l&&(o.poleAxis.value=l);const{_lodMax:y}=this;o.dTheta.value=m,o.mipInt.value=y-n;const M=this._sizeLods[s],A=3*M*(s>y-fi?s-y+fi:0),T=4*(this._cubeSize-M);ss(t,A,T,3*M,2*M),u.setRenderTarget(t),u.render(c,ks)}}function Pm(i){const e=[],t=[],n=[];let s=i;const r=i-fi+1+xc.length;for(let a=0;a<r;a++){const l=Math.pow(2,s);e.push(l);let u=1/l;a>i-fi?u=xc[a-i+fi-1]:a===0&&(u=0),t.push(u);const d=1/(l-2),h=-d,c=1+d,o=[h,h,c,h,c,c,h,h,c,c,h,c],f=6,m=6,_=3,g=2,p=1,S=new Float32Array(_*m*f),y=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let T=0;T<f;T++){const R=T%3*2/3-1,x=T>2?0:-1,E=[R,x,0,R+2/3,x,0,R+2/3,x+1,0,R,x,0,R+2/3,x+1,0,R,x+1,0];S.set(E,_*m*T),y.set(o,g*m*T);const B=[T,T,T,T,T,T];M.set(B,p*m*T)}const A=new xt;A.setAttribute("position",new Nt(S,_)),A.setAttribute("uv",new Nt(y,g)),A.setAttribute("faceIndex",new Nt(M,p)),n.push(new lt(A,null)),s>fi&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Mc(i,e,t){const n=new Un(i,e,t);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Dm(i,e,t){return new Cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Cm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:aa(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Lm(i,e,t){const n=new Float32Array(Ri),s=new I(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:aa(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Sc(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:aa(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function bc(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function aa(){return`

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
	`}class Rd extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:jn});r.uniforms.tEquirect.value=t;const a=new lt(s,r),l=t.minFilter;return t.minFilter===Di&&(t.minFilter=Wt),new Oh(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function Im(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,f=!1){return o==null?null:f?a(o):r(o)}function r(o){if(o&&o.isTexture){const f=o.mapping;if(f===ha||f===fa)if(e.has(o)){const m=e.get(o).texture;return l(m,o.mapping)}else{const m=o.image;if(m&&m.height>0){const _=new Rd(m.height);return _.fromEquirectangularTexture(i,o),e.set(o,_),o.addEventListener("dispose",d),l(_.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture){const f=o.mapping,m=f===ha||f===fa,_=f===Ni||f===bs;if(m||_){let g=t.get(o);const p=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new Vo(i)),g=m?n.fromEquirectangular(o,g):n.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,t.set(o,g),g.texture;if(g!==void 0)return g.texture;{const S=o.image;return m&&S&&S.height>0||_&&S&&u(S)?(n===null&&(n=new Vo(i)),g=m?n.fromEquirectangular(o):n.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,t.set(o,g),o.addEventListener("dispose",h),g.texture):null}}}return o}function l(o,f){return f===ha?o.mapping=Ni:f===fa&&(o.mapping=bs),o}function u(o){let f=0;const m=6;for(let _=0;_<m;_++)o[_]!==void 0&&f++;return f===m}function d(o){const f=o.target;f.removeEventListener("dispose",d);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(o){const f=o.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function Fm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Zr("WebGLRenderer: "+n+" extension not supported."),s}}}function Um(i,e,t,n){const s={},r=new WeakMap;function a(c){const o=c.target;o.index!==null&&e.remove(o.index);for(const m in o.attributes)e.remove(o.attributes[m]);o.removeEventListener("dispose",a),delete s[o.id];const f=r.get(o);f&&(e.remove(f),r.delete(o)),n.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,t.memory.geometries--}function l(c,o){return s[o.id]===!0||(o.addEventListener("dispose",a),s[o.id]=!0,t.memory.geometries++),o}function u(c){const o=c.attributes;for(const f in o)e.update(o[f],i.ARRAY_BUFFER)}function d(c){const o=[],f=c.index,m=c.attributes.position;let _=0;if(m===void 0)return;if(f!==null){const S=f.array;_=f.version;for(let y=0,M=S.length;y<M;y+=3){const A=S[y+0],T=S[y+1],R=S[y+2];o.push(A,T,T,R,R,A)}}else{const S=m.array;_=m.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const A=y+0,T=y+1,R=y+2;o.push(A,T,T,R,R,A)}}const g=new(m.count>=65535?Md:vd)(o,1);g.version=_;const p=r.get(c);p&&e.remove(p),r.set(c,g)}function h(c){const o=r.get(c);if(o){const f=c.index;f!==null&&o.version<f.version&&d(c)}else d(c);return r.get(c)}return{get:l,update:u,getWireframeAttribute:h}}function Nm(i,e,t){let n;function s(o){n=o}let r,a;function l(o){r=o.type,a=o.bytesPerElement}function u(o,f){i.drawElements(n,f,r,o*a),t.update(f,n,1)}function d(o,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,o*a,m),t.update(f,n,m))}function h(o,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,o,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function c(o,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<o.length;p++)d(o[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,o,0,_,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*_[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=c}function Om(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Bm(i,e,t){const n=new WeakMap,s=new yt;function r(a,l,u){const d=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,c=h!==void 0?h.length:0;let o=n.get(l);if(o===void 0||o.count!==c){let B=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",B)};var f=B;o!==void 0&&o.texture.dispose();const m=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],S=l.morphAttributes.normal||[],y=l.morphAttributes.color||[];let M=0;m===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let A=l.attributes.position.count*M,T=1;A>e.maxTextureSize&&(T=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const R=new Float32Array(A*T*4*c),x=new gd(R,A,T,c);x.type=En,x.needsUpdate=!0;const E=M*4;for(let P=0;P<c;P++){const D=p[P],N=S[P],z=y[P],F=A*T*4*P;for(let U=0;U<D.count;U++){const V=U*E;m===!0&&(s.fromBufferAttribute(D,U),R[F+V+0]=s.x,R[F+V+1]=s.y,R[F+V+2]=s.z,R[F+V+3]=0),_===!0&&(s.fromBufferAttribute(N,U),R[F+V+4]=s.x,R[F+V+5]=s.y,R[F+V+6]=s.z,R[F+V+7]=0),g===!0&&(s.fromBufferAttribute(z,U),R[F+V+8]=s.x,R[F+V+9]=s.y,R[F+V+10]=s.z,R[F+V+11]=z.itemSize===4?s.w:1)}}o={count:c,texture:x,size:new Be(A,T)},n.set(l,o),l.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<d.length;g++)m+=d[g];const _=l.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function km(i,e,t,n,s){let r=new WeakMap;function a(d){const h=s.render.frame,c=d.geometry,o=e.get(d,c);if(r.get(o)!==h&&(e.update(o),r.set(o,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),r.get(d)!==h&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),r.set(d,h))),d.isSkinnedMesh){const f=d.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return o}function l(){r=new WeakMap}function u(d){const h=d.target;h.removeEventListener("dispose",u),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}const zm={[nd]:"LINEAR_TONE_MAPPING",[id]:"REINHARD_TONE_MAPPING",[sd]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[ad]:"AGX_TONE_MAPPING",[od]:"NEUTRAL_TONE_MAPPING",[rd]:"CUSTOM_TONE_MAPPING"};function Vm(i,e,t,n,s){const r=new Un(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Un(e,t,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new xt;l.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new mt([0,2,0,0,2,0],2));const u=new wh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new lt(l,u),h=new ml(-1,1,1,-1,0,1);let c=null,o=null,f=!1,m,_=null,g=[],p=!1;this.setSize=function(S,y){r.setSize(S,y),a.setSize(S,y);for(let M=0;M<g.length;M++){const A=g[M];A.setSize&&A.setSize(S,y)}},this.setEffects=function(S){g=S,p=g.length>0&&g[0].isRenderPass===!0;const y=r.width,M=r.height;for(let A=0;A<g.length;A++){const T=g[A];T.setSize&&T.setSize(y,M)}},this.begin=function(S,y){if(f||S.toneMapping===Fn&&g.length===0)return!1;if(_=y,y!==null){const M=y.width,A=y.height;(r.width!==M||r.height!==A)&&this.setSize(M,A)}return p===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=Fn,!0},this.hasRenderPass=function(){return p},this.end=function(S,y){S.toneMapping=m,f=!0;let M=r,A=a;for(let T=0;T<g.length;T++){const R=g[T];if(R.enabled!==!1&&(R.render(S,A,M,y),R.needsSwap!==!1)){const x=M;M=A,A=x}}if(c!==S.outputColorSpace||o!==S.toneMapping){c=S.outputColorSpace,o=S.toneMapping,u.defines={},nt.getTransfer(c)===ot&&(u.defines.SRGB_TRANSFER="");const T=zm[o];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(_),S.render(d,h),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),l.dispose(),u.dispose()}}const Pd=new $t,Go=new sr(1,1),Dd=new gd,Ld=new eh,Id=new bd,yc=[],Ec=[],wc=new Float32Array(16),Tc=new Float32Array(9),Ac=new Float32Array(4);function Rs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=yc[s];if(r===void 0&&(r=new Float32Array(s),yc[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oa(i,e){let t=Ec[e];t===void 0&&(t=new Int32Array(e),Ec[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function qm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;Ac.set(n),i.uniformMatrix2fv(this.addr,!1,Ac),Lt(t,n)}}function Ym(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;Tc.set(n),i.uniformMatrix3fv(this.addr,!1,Tc),Lt(t,n)}}function $m(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;wc.set(n),i.uniformMatrix4fv(this.addr,!1,wc),Lt(t,n)}}function Zm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Qm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function ig(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Go.compareFunction=t.isReversedDepthBuffer()?rl:sl,r=Go):r=Pd,t.setTexture2D(e||r,s)}function sg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ld,s)}function rg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Id,s)}function ag(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dd,s)}function og(i){switch(i){case 5126:return Gm;case 35664:return Hm;case 35665:return Wm;case 35666:return Xm;case 35674:return qm;case 35675:return Ym;case 35676:return $m;case 5124:case 35670:return Zm;case 35667:case 35671:return jm;case 35668:case 35672:return Km;case 35669:case 35673:return Jm;case 5125:return Qm;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(i,e){i.uniform1fv(this.addr,e)}function cg(i,e){const t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function dg(i,e){const t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function ug(i,e){const t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function hg(i,e){const t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fg(i,e){const t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pg(i,e){const t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mg(i,e){i.uniform1iv(this.addr,e)}function gg(i,e){i.uniform2iv(this.addr,e)}function _g(i,e){i.uniform3iv(this.addr,e)}function xg(i,e){i.uniform4iv(this.addr,e)}function vg(i,e){i.uniform1uiv(this.addr,e)}function Mg(i,e){i.uniform2uiv(this.addr,e)}function Sg(i,e){i.uniform3uiv(this.addr,e)}function bg(i,e){i.uniform4uiv(this.addr,e)}function yg(i,e,t){const n=this.cache,s=e.length,r=oa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Go:a=Pd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Eg(i,e,t){const n=this.cache,s=e.length,r=oa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ld,r[a])}function wg(i,e,t){const n=this.cache,s=e.length,r=oa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Id,r[a])}function Tg(i,e,t){const n=this.cache,s=e.length,r=oa(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dd,r[a])}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return dg;case 35666:return ug;case 35674:return hg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return xg;case 5125:return vg;case 36294:return Mg;case 36295:return Sg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Cg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=og(t.type)}}class Rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ag(t.type)}}class Pg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,t[l.id],n)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function Cc(i,e){i.seq.push(e),i.map[e.id]=e}function Dg(i,e,t){const n=i.name,s=n.length;for(Ha.lastIndex=0;;){const r=Ha.exec(n),a=Ha.lastIndex;let l=r[1];const u=r[2]==="]",d=r[3];if(u&&(l=l|0),d===void 0||d==="["&&a+2===s){Cc(t,d===void 0?new Cg(l,i,e):new Rg(l,i,e));break}else{let c=t.map[l];c===void 0&&(c=new Pg(l),Cc(t,c)),t=c}}}class Hr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);Dg(l,u,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const l=t[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Rc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Lg=37297;let Ig=0;function Fg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}const Pc=new He;function Ug(i){nt._getMatrix(Pc,nt.workingColorSpace,i);const e=`mat3( ${Pc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Yr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Fg(i.getShaderSource(e),l)}else return r}function Ng(i,e){const t=Ug(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Og={[nd]:"Linear",[id]:"Reinhard",[sd]:"Cineon",[Zo]:"ACESFilmic",[ad]:"AgX",[od]:"Neutral",[rd]:"Custom"};function Bg(i,e){const t=Og[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fr=new I;function kg(){nt.getLuminanceCoefficients(Fr);const i=Fr.x.toFixed(4),e=Fr.y.toFixed(4),t=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function Vg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Xs(i){return i!==""}function Lc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ic(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(i){return i.replace(Hg,Xg)}const Wg=new Map;function Xg(i,e){let t=Xe[e];if(t===void 0){const n=Wg.get(e);if(n!==void 0)t=Xe[n],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ho(t)}const qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(i){return i.replace(qg,Yg)}function Yg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const $g={[Br]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function Zg(i){return $g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const jg={[Ni]:"ENVMAP_TYPE_CUBE",[bs]:"ENVMAP_TYPE_CUBE",[sa]:"ENVMAP_TYPE_CUBE_UV"};function Kg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":jg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Jg={[bs]:"ENVMAP_MODE_REFRACTION"};function Qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const e0={[$o]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function t0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":e0[i.combine]||"ENVMAP_BLENDING_NONE"}function n0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function i0(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,l=t.fragmentShader;const u=Zg(t),d=Kg(t),h=Qg(t),c=t0(t),o=n0(t),f=zg(t),m=Vg(r),_=s.createProgram();let g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(g=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[Uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",o?"#define CUBEUV_TEXEL_WIDTH "+o.texelWidth:"",o?"#define CUBEUV_TEXEL_HEIGHT "+o.texelHeight:"",o?"#define CUBEUV_MAX_MIP "+o.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Fn?Bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Ng("linearToOutputTexel",t.outputColorSpace),kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Ho(a),a=Lc(a,t),a=Ic(a,t),l=Ho(l),l=Lc(l,t),l=Ic(l,t),a=Fc(a),l=Fc(l),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+g+a,M=S+p+l,A=Rc(s,s.VERTEX_SHADER,y),T=Rc(s,s.FRAGMENT_SHADER,M);s.attachShader(_,A),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",N=s.getShaderInfoLog(A)||"",z=s.getShaderInfoLog(T)||"",F=D.trim(),U=N.trim(),V=z.trim();let Y=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{const te=Dc(s,A,"vertex"),ae=Dc(s,T,"fragment");tt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+te+`
`+ae)}else F!==""?Ne("WebGLProgram: Program Info Log:",F):(U===""||V==="")&&(j=!1);j&&(P.diagnostics={runnable:Y,programLog:F,vertexShader:{log:U,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(A),s.deleteShader(T),x=new Hr(s,_),E=Gg(s,_)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(_,Lg)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ig++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let s0=0;class r0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new a0(e),t.set(e,n)),n}}class a0{constructor(e){this.id=s0++,this.code=e,this.usedTimes=0}}function o0(i,e,t,n,s,r){const a=new ll,l=new r0,u=new Set,d=[],h=new Map,c=n.logarithmicDepthBuffer;let o=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return u.add(x),x===0?"uv":`uv${x}`}function _(x,E,B,P,D){const N=P.fog,z=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||F,U),Y=V&&V.mapping===sa?V.image.height:null,j=f[x.type];x.precision!==null&&(o=n.getMaxPrecision(x.precision),o!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",o,"instead."));const te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=te!==void 0?te.length:0;let oe=0;z.morphAttributes.position!==void 0&&(oe=1),z.morphAttributes.normal!==void 0&&(oe=2),z.morphAttributes.color!==void 0&&(oe=3);let Me,We,Ge,Z;if(j){const st=Ln[j];Me=st.vertexShader,We=st.fragmentShader}else Me=x.vertexShader,We=x.fragmentShader,l.update(x),Ge=l.getVertexShaderID(x),Z=l.getFragmentShaderID(x);const ne=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,ye=D.isBatchedMesh===!0,Le=!!x.map,et=!!x.matcap,Fe=!!V,je=!!x.aoMap,Ye=!!x.lightMap,Ue=!!x.bumpMap,at=!!x.normalMap,O=!!x.displacementMap,gt=!!x.emissiveMap,Ke=!!x.metalnessMap,Je=!!x.roughnessMap,_e=x.anisotropy>0,L=x.clearcoat>0,b=x.dispersion>0,H=x.iridescence>0,Q=x.sheen>0,ee=x.transmission>0,J=_e&&!!x.anisotropyMap,ge=L&&!!x.clearcoatMap,le=L&&!!x.clearcoatNormalMap,Ae=L&&!!x.clearcoatRoughnessMap,Ie=H&&!!x.iridescenceMap,ie=H&&!!x.iridescenceThicknessMap,ce=Q&&!!x.sheenColorMap,Ee=Q&&!!x.sheenRoughnessMap,we=!!x.specularMap,fe=!!x.specularColorMap,ke=!!x.specularIntensityMap,G=ee&&!!x.transmissionMap,ue=ee&&!!x.thicknessMap,de=!!x.gradientMap,xe=!!x.alphaMap,se=x.alphaTest>0,K=!!x.alphaHash,be=!!x.extensions;let Oe=Fn;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const dt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Me,fragmentShader:We,defines:x.defines,customVertexShaderID:Ge,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:o,batching:ye,batchingColor:ye&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Es,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:et,envMap:Fe,envMapMode:Fe&&V.mapping,envMapCubeUVHeight:Y,aoMap:je,lightMap:Ye,bumpMap:Ue,normalMap:at,displacementMap:O,emissiveMap:gt,normalMapObjectSpace:at&&x.normalMapType===bu,normalMapTangentSpace:at&&x.normalMapType===il,metalnessMap:Ke,roughnessMap:Je,anisotropy:_e,anisotropyMap:J,clearcoat:L,clearcoatMap:ge,clearcoatNormalMap:le,clearcoatRoughnessMap:Ae,dispersion:b,iridescence:H,iridescenceMap:Ie,iridescenceThicknessMap:ie,sheen:Q,sheenColorMap:ce,sheenRoughnessMap:Ee,specularMap:we,specularColorMap:fe,specularIntensityMap:ke,transmission:ee,transmissionMap:G,thicknessMap:ue,gradientMap:de,opaque:x.transparent===!1&&x.blending===_s&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:se,alphaHash:K,combine:x.combine,mapUv:Le&&m(x.map.channel),aoMapUv:je&&m(x.aoMap.channel),lightMapUv:Ye&&m(x.lightMap.channel),bumpMapUv:Ue&&m(x.bumpMap.channel),normalMapUv:at&&m(x.normalMap.channel),displacementMapUv:O&&m(x.displacementMap.channel),emissiveMapUv:gt&&m(x.emissiveMap.channel),metalnessMapUv:Ke&&m(x.metalnessMap.channel),roughnessMapUv:Je&&m(x.roughnessMap.channel),anisotropyMapUv:J&&m(x.anisotropyMap.channel),clearcoatMapUv:ge&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(x.sheenRoughnessMap.channel),specularMapUv:we&&m(x.specularMap.channel),specularColorMapUv:fe&&m(x.specularColorMap.channel),specularIntensityMapUv:ke&&m(x.specularIntensityMap.channel),transmissionMapUv:G&&m(x.transmissionMap.channel),thicknessMapUv:ue&&m(x.thicknessMap.channel),alphaMapUv:xe&&m(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(at||_e),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Le||xe),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&at===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:re,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:oe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:gt&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Mt,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return dt.vertexUv1s=u.has(1),dt.vertexUv2s=u.has(2),dt.vertexUv3s=u.has(3),u.clear(),dt}function g(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const B in x.defines)E.push(B),E.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(p(E,x),S(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function S(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){const E=f[x.type];let B;if(E){const P=Ln[E];B=bh.clone(P.uniforms)}else B=x.uniforms;return B}function M(x,E){let B=h.get(E);return B!==void 0?++B.usedTimes:(B=new i0(i,E,x,s),d.push(B),h.set(E,B)),B}function A(x){if(--x.usedTimes===0){const E=d.indexOf(x);d[E]=d[d.length-1],d.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){l.remove(x)}function R(){l.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:y,acquireProgram:M,releaseProgram:A,releaseShaderCache:T,programs:d,dispose:R}}function l0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,u){i.get(a)[l]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function c0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let f=0;return o.isInstancedMesh&&(f+=2),o.isSkinnedMesh&&(f+=1),f}function l(o,f,m,_,g,p){let S=i[e];return S===void 0?(S={id:o.id,object:o,geometry:f,material:m,materialVariant:a(o),groupOrder:_,renderOrder:o.renderOrder,z:g,group:p},i[e]=S):(S.id=o.id,S.object=o,S.geometry=f,S.material=m,S.materialVariant=a(o),S.groupOrder=_,S.renderOrder=o.renderOrder,S.z=g,S.group=p),e++,S}function u(o,f,m,_,g,p){const S=l(o,f,m,_,g,p);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function d(o,f,m,_,g,p){const S=l(o,f,m,_,g,p);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function h(o,f){t.length>1&&t.sort(o||c0),n.length>1&&n.sort(f||Nc),s.length>1&&s.sort(f||Nc)}function c(){for(let o=e,f=i.length;o<f;o++){const m=i[o];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:u,unshift:d,finish:c,sort:h}}function d0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Oc,i.set(n,[a])):s>=r.length?(a=new Oc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function u0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ze};break;case"SpotLight":t={position:new I,direction:new I,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function h0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let f0=0;function p0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function m0(i){const e=new u0,t=h0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new I);const s=new I,r=new ct,a=new ct;function l(d){let h=0,c=0,o=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,S=0,y=0,M=0,A=0,T=0,R=0;d.sort(p0);for(let E=0,B=d.length;E<B;E++){const P=d[E],D=P.color,N=P.intensity,z=P.distance;let F=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ys?F=P.shadow.map.texture:F=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*N,c+=D.g*N,o+=D.b*N;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],N);R++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,Y=t.get(P);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=P.shadow.matrix,S++}n.directional[f]=U,f++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(D).multiplyScalar(N),U.distance=z,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[_]=U;const V=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,V.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=V.matrix,P.castShadow){const Y=t.get(P);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=F,M++}_++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(D).multiplyScalar(N),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=U,g++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const V=P.shadow,Y=t.get(P);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=U,m++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(N),U.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=c,n.ambient[2]=o;const x=n.hash;(x.directionalLength!==f||x.pointLength!==m||x.spotLength!==_||x.rectAreaLength!==g||x.hemiLength!==p||x.numDirectionalShadows!==S||x.numPointShadows!==y||x.numSpotShadows!==M||x.numSpotMaps!==A||x.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,x.directionalLength=f,x.pointLength=m,x.spotLength=_,x.rectAreaLength=g,x.hemiLength=p,x.numDirectionalShadows=S,x.numPointShadows=y,x.numSpotShadows=M,x.numSpotMaps=A,x.numLightProbes=R,n.version=f0++)}function u(d,h){let c=0,o=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,S=d.length;p<S;p++){const y=d[p];if(y.isDirectionalLight){const M=n.directional[c];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),c++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const M=n.point[o];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o++}else if(y.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:l,setupView:u,state:n}}function Bc(i){const e=new m0(i),t=[],n=[];function s(h){d.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:a}}function g0(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new Bc(i),e.set(s,[l])):r>=a.length?(l=new Bc(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const _0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`,v0=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],M0=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],kc=new ct,zs=new I,Wa=new I;function S0(i,e,t){let n=new cl;const s=new Be,r=new Be,a=new yt,l=new Ah,u=new Ch,d={},h=t.maxTextureSize,c={[gi]:Yt,[Yt]:gi,[Mt]:Mt},o=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:_0,fragmentShader:x0}),f=o.clone();f.defines.HORIZONTAL_PASS=1;const m=new xt;m.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new lt(m,o),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let p=this.type;this.render=function(T,R,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Qd&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Br);const E=i.getRenderTarget(),B=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(jn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=p!==this.type;N&&R.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(F=>F.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,F=T.length;z<F;z++){const U=T[z],V=U.shadow;if(V===void 0){Ne("WebGLShadowMap:",U,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Y=V.getFrameExtents();s.multiply(Y),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,V.mapSize.y=r.y));const j=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=j,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ws){if(U.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Un(s.x,s.y,{format:ys,type:Jn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),V.map.texture.name=U.name+".shadowMap",V.map.depthTexture=new sr(s.x,s.y,En),V.map.depthTexture.name=U.name+".shadowMapDepth",V.map.depthTexture.format=Qn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=kt,V.map.depthTexture.magFilter=kt}else U.isPointLight?(V.map=new Rd(s.x),V.map.depthTexture=new Mh(s.x,Nn)):(V.map=new Un(s.x,s.y),V.map.depthTexture=new sr(s.x,s.y,Nn)),V.map.depthTexture.name=U.name+".shadowMap",V.map.depthTexture.format=Qn,this.type===Br?(V.map.depthTexture.compareFunction=j?rl:sl,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=kt,V.map.depthTexture.magFilter=kt);V.camera.updateProjectionMatrix()}const te=V.map.isWebGLCubeRenderTarget?6:1;for(let ae=0;ae<te;ae++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(V.map),i.clear());const oe=V.getViewport(ae);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),D.viewport(a)}if(U.isPointLight){const oe=V.camera,Me=V.matrix,We=U.distance||oe.far;We!==oe.far&&(oe.far=We,oe.updateProjectionMatrix()),zs.setFromMatrixPosition(U.matrixWorld),oe.position.copy(zs),Wa.copy(oe.position),Wa.add(v0[ae]),oe.up.copy(M0[ae]),oe.lookAt(Wa),oe.updateMatrixWorld(),Me.makeTranslation(-zs.x,-zs.y,-zs.z),kc.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(kc,oe.coordinateSystem,oe.reversedDepth)}else V.updateMatrices(U);n=V.getFrustum(),M(R,x,V.camera,U,this.type)}V.isPointLightShadow!==!0&&this.type===Ws&&S(V,x),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,B,P)};function S(T,R){const x=e.update(_);o.defines.VSM_SAMPLES!==T.blurSamples&&(o.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,o.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Un(s.x,s.y,{format:ys,type:Jn})),o.uniforms.shadow_pass.value=T.map.depthTexture,o.uniforms.resolution.value=T.mapSize,o.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,x,o,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,x,f,_,null)}function y(T,R,x,E){let B=null;const P=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)B=P;else if(B=x.isPointLight===!0?u:l,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const D=B.uuid,N=R.uuid;let z=d[D];z===void 0&&(z={},d[D]=z);let F=z[N];F===void 0&&(F=B.clone(),z[N]=F,R.addEventListener("dispose",A)),B=F}if(B.visible=R.visible,B.wireframe=R.wireframe,E===Ws?B.side=R.shadowSide!==null?R.shadowSide:R.side:B.side=R.shadowSide!==null?R.shadowSide:c[R.side],B.alphaMap=R.alphaMap,B.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,B.map=R.map,B.clipShadows=R.clipShadows,B.clippingPlanes=R.clippingPlanes,B.clipIntersection=R.clipIntersection,B.displacementMap=R.displacementMap,B.displacementScale=R.displacementScale,B.displacementBias=R.displacementBias,B.wireframeLinewidth=R.wireframeLinewidth,B.linewidth=R.linewidth,x.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const D=i.properties.get(B);D.light=x}return B}function M(T,R,x,E,B){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Ws)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);const N=e.update(T),z=T.material;if(Array.isArray(z)){const F=N.groups;for(let U=0,V=F.length;U<V;U++){const Y=F[U],j=z[Y.materialIndex];if(j&&j.visible){const te=y(T,j,E,B);T.onBeforeShadow(i,T,R,x,N,te,Y),i.renderBufferDirect(x,null,N,te,T,Y),T.onAfterShadow(i,T,R,x,N,te,Y)}}}else if(z.visible){const F=y(T,z,E,B);T.onBeforeShadow(i,T,R,x,N,F,null),i.renderBufferDirect(x,null,N,F,T,null),T.onAfterShadow(i,T,R,x,N,F,null)}}const D=T.children;for(let N=0,z=D.length;N<z;N++)M(D[N],R,x,E,B)}function A(T){T.target.removeEventListener("dispose",A);for(const x in d){const E=d[x],B=T.target.uuid;B in E&&(E[B].dispose(),delete E[B])}}}function b0(i,e){function t(){let G=!1;const ue=new yt;let de=null;const xe=new yt(0,0,0,0);return{setMask:function(se){de!==se&&!G&&(i.colorMask(se,se,se,se),de=se)},setLocked:function(se){G=se},setClear:function(se,K,be,Oe,dt){dt===!0&&(se*=Oe,K*=Oe,be*=Oe),ue.set(se,K,be,Oe),xe.equals(ue)===!1&&(i.clearColor(se,K,be,Oe),xe.copy(ue))},reset:function(){G=!1,de=null,xe.set(-1,0,0,0)}}}function n(){let G=!1,ue=!1,de=null,xe=null,se=null;return{setReversed:function(K){if(ue!==K){const be=e.get("EXT_clip_control");K?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ue=K;const Oe=se;se=null,this.setClear(Oe)}},getReversed:function(){return ue},setTest:function(K){K?ne(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(K){de!==K&&!G&&(i.depthMask(K),de=K)},setFunc:function(K){if(ue&&(K=Lu[K]),xe!==K){switch(K){case Ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case no:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case so:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=K}},setLocked:function(K){G=K},setClear:function(K){se!==K&&(se=K,ue&&(K=1-K),i.clearDepth(K))},reset:function(){G=!1,de=null,xe=null,se=null,ue=!1}}}function s(){let G=!1,ue=null,de=null,xe=null,se=null,K=null,be=null,Oe=null,dt=null;return{setTest:function(st){G||(st?ne(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(st){ue!==st&&!G&&(i.stencilMask(st),ue=st)},setFunc:function(st,ve,ze){(de!==st||xe!==ve||se!==ze)&&(i.stencilFunc(st,ve,ze),de=st,xe=ve,se=ze)},setOp:function(st,ve,ze){(K!==st||be!==ve||Oe!==ze)&&(i.stencilOp(st,ve,ze),K=st,be=ve,Oe=ze)},setLocked:function(st){G=st},setClear:function(st){dt!==st&&(i.clearStencil(st),dt=st)},reset:function(){G=!1,ue=null,de=null,xe=null,se=null,K=null,be=null,Oe=null,dt=null}}}const r=new t,a=new n,l=new s,u=new WeakMap,d=new WeakMap;let h={},c={},o=new WeakMap,f=[],m=null,_=!1,g=null,p=null,S=null,y=null,M=null,A=null,T=null,R=new Ze(0,0,0),x=0,E=!1,B=null,P=null,D=null,N=null,z=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,V=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Y)[1]),U=V>=1):Y.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),U=V>=2);let j=null,te={};const ae=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Me=new yt().fromArray(ae),We=new yt().fromArray(oe);function Ge(G,ue,de,xe){const se=new Uint8Array(4),K=i.createTexture();i.bindTexture(G,K),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<de;be++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(ue+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return K}const Z={};Z[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),ne(i.DEPTH_TEST),a.setFunc(Ss),Ue(!1),at(Pl),ne(i.CULL_FACE),je(jn);function ne(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function re(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Pe(G,ue){return c[G]!==ue?(i.bindFramebuffer(G,ue),c[G]=ue,G===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=ue),G===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function ye(G,ue){let de=f,xe=!1;if(G){de=o.get(ue),de===void 0&&(de=[],o.set(ue,de));const se=G.textures;if(de.length!==se.length||de[0]!==i.COLOR_ATTACHMENT0){for(let K=0,be=se.length;K<be;K++)de[K]=i.COLOR_ATTACHMENT0+K;de.length=se.length,xe=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,xe=!0);xe&&i.drawBuffers(de)}function Le(G){return m!==G?(i.useProgram(G),m=G,!0):!1}const et={[Ci]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};et[iu]=i.MIN,et[su]=i.MAX;const Fe={[ru]:i.ZERO,[au]:i.ONE,[ou]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[fu]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[cu]:i.DST_ALPHA,[lu]:i.ONE_MINUS_SRC_COLOR,[Ka]:i.ONE_MINUS_SRC_ALPHA,[hu]:i.ONE_MINUS_DST_COLOR,[du]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[mu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[_u]:i.ONE_MINUS_CONSTANT_ALPHA};function je(G,ue,de,xe,se,K,be,Oe,dt,st){if(G===jn){_===!0&&(re(i.BLEND),_=!1);return}if(_===!1&&(ne(i.BLEND),_=!0),G!==eu){if(G!==g||st!==E){if((p!==Ci||M!==Ci)&&(i.blendEquation(i.FUNC_ADD),p=Ci,M=Ci),st)switch(G){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",G);break}else switch(G){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",G);break}S=null,y=null,A=null,T=null,R.set(0,0,0),x=0,g=G,E=st}return}se=se||ue,K=K||de,be=be||xe,(ue!==p||se!==M)&&(i.blendEquationSeparate(et[ue],et[se]),p=ue,M=se),(de!==S||xe!==y||K!==A||be!==T)&&(i.blendFuncSeparate(Fe[de],Fe[xe],Fe[K],Fe[be]),S=de,y=xe,A=K,T=be),(Oe.equals(R)===!1||dt!==x)&&(i.blendColor(Oe.r,Oe.g,Oe.b,dt),R.copy(Oe),x=dt),g=G,E=!1}function Ye(G,ue){G.side===Mt?re(i.CULL_FACE):ne(i.CULL_FACE);let de=G.side===Yt;ue&&(de=!de),Ue(de),G.blending===_s&&G.transparent===!1?je(jn):je(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const xe=G.stencilWrite;l.setTest(xe),xe&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),gt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(G){B!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),B=G)}function at(G){G!==Kd?(ne(i.CULL_FACE),G!==P&&(G===Pl?i.cullFace(i.BACK):G===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),P=G}function O(G){G!==D&&(U&&i.lineWidth(G),D=G)}function gt(G,ue,de){G?(ne(i.POLYGON_OFFSET_FILL),(N!==ue||z!==de)&&(N=ue,z=de,a.getReversed()&&(ue=-ue),i.polygonOffset(ue,de))):re(i.POLYGON_OFFSET_FILL)}function Ke(G){G?ne(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Je(G){G===void 0&&(G=i.TEXTURE0+F-1),j!==G&&(i.activeTexture(G),j=G)}function _e(G,ue,de){de===void 0&&(j===null?de=i.TEXTURE0+F-1:de=j);let xe=te[de];xe===void 0&&(xe={type:void 0,texture:void 0},te[de]=xe),(xe.type!==G||xe.texture!==ue)&&(j!==de&&(i.activeTexture(de),j=de),i.bindTexture(G,ue||Z[G]),xe.type=G,xe.texture=ue)}function L(){const G=te[j];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function Q(){try{i.texSubImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function ee(){try{i.texSubImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function le(){try{i.texStorage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function Ae(){try{i.texStorage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function Ie(){try{i.texImage2D(...arguments)}catch(G){tt("WebGLState:",G)}}function ie(){try{i.texImage3D(...arguments)}catch(G){tt("WebGLState:",G)}}function ce(G){Me.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Me.copy(G))}function Ee(G){We.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),We.copy(G))}function we(G,ue){let de=d.get(ue);de===void 0&&(de=new WeakMap,d.set(ue,de));let xe=de.get(G);xe===void 0&&(xe=i.getUniformBlockIndex(ue,G.name),de.set(G,xe))}function fe(G,ue){const xe=d.get(ue).get(G);u.get(ue)!==xe&&(i.uniformBlockBinding(ue,xe,G.__bindingPointIndex),u.set(ue,xe))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,te={},c={},o=new WeakMap,f=[],m=null,_=!1,g=null,p=null,S=null,y=null,M=null,A=null,T=null,R=new Ze(0,0,0),x=0,E=!1,B=null,P=null,D=null,N=null,z=null,Me.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:ne,disable:re,bindFramebuffer:Pe,drawBuffers:ye,useProgram:Le,setBlending:je,setMaterial:Ye,setFlipSided:Ue,setCullFace:at,setLineWidth:O,setPolygonOffset:gt,setScissorTest:Ke,activeTexture:Je,bindTexture:_e,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:H,texImage2D:Ie,texImage3D:ie,updateUBOMapping:we,uniformBlockBinding:fe,texStorage2D:le,texStorage3D:Ae,texSubImage2D:Q,texSubImage3D:ee,compressedTexSubImage2D:J,compressedTexSubImage3D:ge,scissor:ce,viewport:Ee,reset:ke}}function y0(i,e,t,n,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Be,h=new WeakMap;let c;const o=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,b){return f?new OffscreenCanvas(L,b):$r("canvas")}function _(L,b,H){let Q=1;const ee=_e(L);if((ee.width>H||ee.height>H)&&(Q=H/Math.max(ee.width,ee.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const J=Math.floor(Q*ee.width),ge=Math.floor(Q*ee.height);c===void 0&&(c=m(J,ge));const le=b?m(J,ge):c;return le.width=J,le.height=ge,le.getContext("2d").drawImage(L,0,0,J,ge),Ne("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+ge+")."),le}else return"data"in L&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,b,H,Q,ee=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=b;if(b===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),b===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){const ge=ee?Yr:nt.getTransfer(Q);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=ge===ot?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(L,b){let H;return L?b===null||b===Nn||b===er?H=i.DEPTH24_STENCIL8:b===En?H=i.DEPTH32F_STENCIL8:b===Qs&&(H=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Nn||b===er?H=i.DEPTH_COMPONENT24:b===En?H=i.DEPTH_COMPONENT32F:b===Qs&&(H=i.DEPTH_COMPONENT16),H}function A(L,b){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==kt&&L.minFilter!==Wt?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function T(L){const b=L.target;b.removeEventListener("dispose",T),x(b),b.isVideoTexture&&h.delete(b)}function R(L){const b=L.target;b.removeEventListener("dispose",R),B(b)}function x(L){const b=n.get(L);if(b.__webglInit===void 0)return;const H=L.source,Q=o.get(H);if(Q){const ee=Q[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(L),Object.keys(Q).length===0&&o.delete(H)}n.remove(L)}function E(L){const b=n.get(L);i.deleteTexture(b.__webglTexture);const H=L.source,Q=o.get(H);delete Q[b.__cacheKey],a.memory.textures--}function B(L){const b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ee=0;ee<b.__webglFramebuffer[Q].length;ee++)i.deleteFramebuffer(b.__webglFramebuffer[Q][ee]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=L.textures;for(let Q=0,ee=H.length;Q<ee;Q++){const J=n.get(H[Q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(L)}let P=0;function D(){P=0}function N(){const L=P;return L>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function z(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function F(L,b){const H=n.get(L);if(L.isVideoTexture&&Ke(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){const Q=L.image;if(Q===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,L,b);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function U(L,b){const H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Z(H,L,b);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function V(L,b){const H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Z(H,L,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function Y(L,b){const H=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&H.__version!==L.version){ne(H,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const j={[ro]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},te={[kt]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},ae={[yu]:i.NEVER,[Cu]:i.ALWAYS,[Eu]:i.LESS,[sl]:i.LEQUAL,[wu]:i.EQUAL,[rl]:i.GEQUAL,[Tu]:i.GREATER,[Au]:i.NOTEQUAL};function oe(L,b){if(b.type===En&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Wt||b.magFilter===pa||b.magFilter===dr||b.magFilter===Di||b.minFilter===Wt||b.minFilter===pa||b.minFilter===dr||b.minFilter===Di)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,j[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,j[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,j[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,te[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,te[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==dr&&b.minFilter!==Di||b.type===En&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Me(L,b){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",T));const Q=b.source;let ee=o.get(Q);ee===void 0&&(ee={},o.set(Q,ee));const J=z(b);if(J!==L.__cacheKey){ee[J]===void 0&&(ee[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[J].usedTimes++;const ge=ee[L.__cacheKey];ge!==void 0&&(ee[L.__cacheKey].usedTimes--,ge.usedTimes===0&&E(b)),L.__cacheKey=J,L.__webglTexture=ee[J].texture}return H}function We(L,b,H){return Math.floor(Math.floor(L/H)/b)}function Ge(L,b,H,Q){const J=L.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,Q,b.data);else{J.sort((ie,ce)=>ie.start-ce.start);let ge=0;for(let ie=1;ie<J.length;ie++){const ce=J[ge],Ee=J[ie],we=ce.start+ce.count,fe=We(Ee.start,b.width,4),ke=We(ce.start,b.width,4);Ee.start<=we+1&&fe===ke&&We(Ee.start+Ee.count-1,b.width,4)===fe?ce.count=Math.max(ce.count,Ee.start+Ee.count-ce.start):(++ge,J[ge]=Ee)}J.length=ge+1;const le=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ie=0,ce=J.length;ie<ce;ie++){const Ee=J[ie],we=Math.floor(Ee.start/4),fe=Math.ceil(Ee.count/4),ke=we%b.width,G=Math.floor(we/b.width),ue=fe,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,ke,G,ue,de,H,Q,b.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function Z(L,b,H){let Q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=i.TEXTURE_3D);const ee=Me(L,b),J=b.source;t.bindTexture(Q,L.__webglTexture,i.TEXTURE0+H);const ge=n.get(J);if(J.version!==ge.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);const le=nt.getPrimaries(nt.workingColorSpace),Ae=b.colorSpace===di?null:nt.getPrimaries(b.colorSpace),Ie=b.colorSpace===di||le===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ie=_(b.image,!1,s.maxTextureSize);ie=Je(b,ie);const ce=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type);let we=y(b.internalFormat,ce,Ee,b.colorSpace,b.isVideoTexture);oe(Q,b);let fe;const ke=b.mipmaps,G=b.isVideoTexture!==!0,ue=ge.__version===void 0||ee===!0,de=J.dataReady,xe=A(b,ie);if(b.isDepthTexture)we=M(b.format===Li,b.type),ue&&(G?t.texStorage2D(i.TEXTURE_2D,1,we,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,we,ie.width,ie.height,0,ce,Ee,null));else if(b.isDataTexture)if(ke.length>0){G&&ue&&t.texStorage2D(i.TEXTURE_2D,xe,we,ke[0].width,ke[0].height);for(let se=0,K=ke.length;se<K;se++)fe=ke[se],G?de&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,ce,Ee,fe.data):t.texImage2D(i.TEXTURE_2D,se,we,fe.width,fe.height,0,ce,Ee,fe.data);b.generateMipmaps=!1}else G?(ue&&t.texStorage2D(i.TEXTURE_2D,xe,we,ie.width,ie.height),de&&Ge(b,ie,ce,Ee)):t.texImage2D(i.TEXTURE_2D,0,we,ie.width,ie.height,0,ce,Ee,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){G&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,we,ke[0].width,ke[0].height,ie.depth);for(let se=0,K=ke.length;se<K;se++)if(fe=ke[se],b.format!==wn)if(ce!==null)if(G){if(de)if(b.layerUpdates.size>0){const be=_c(fe.width,fe.height,b.format,b.type);for(const Oe of b.layerUpdates){const dt=fe.data.subarray(Oe*be/fe.data.BYTES_PER_ELEMENT,(Oe+1)*be/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Oe,fe.width,fe.height,1,ce,dt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ie.depth,ce,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,we,fe.width,fe.height,ie.depth,0,fe.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ie.depth,ce,Ee,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,we,fe.width,fe.height,ie.depth,0,ce,Ee,fe.data)}else{G&&ue&&t.texStorage2D(i.TEXTURE_2D,xe,we,ke[0].width,ke[0].height);for(let se=0,K=ke.length;se<K;se++)fe=ke[se],b.format!==wn?ce!==null?G?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,ce,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,we,fe.width,fe.height,0,fe.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?de&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,ce,Ee,fe.data):t.texImage2D(i.TEXTURE_2D,se,we,fe.width,fe.height,0,ce,Ee,fe.data)}else if(b.isDataArrayTexture)if(G){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,we,ie.width,ie.height,ie.depth),de)if(b.layerUpdates.size>0){const se=_c(ie.width,ie.height,b.format,b.type);for(const K of b.layerUpdates){const be=ie.data.subarray(K*se/ie.data.BYTES_PER_ELEMENT,(K+1)*se/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,ce,Ee,be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ce,Ee,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,ie.width,ie.height,ie.depth,0,ce,Ee,ie.data);else if(b.isData3DTexture)G?(ue&&t.texStorage3D(i.TEXTURE_3D,xe,we,ie.width,ie.height,ie.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ce,Ee,ie.data)):t.texImage3D(i.TEXTURE_3D,0,we,ie.width,ie.height,ie.depth,0,ce,Ee,ie.data);else if(b.isFramebufferTexture){if(ue)if(G)t.texStorage2D(i.TEXTURE_2D,xe,we,ie.width,ie.height);else{let se=ie.width,K=ie.height;for(let be=0;be<xe;be++)t.texImage2D(i.TEXTURE_2D,be,we,se,K,0,ce,Ee,null),se>>=1,K>>=1}}else if(ke.length>0){if(G&&ue){const se=_e(ke[0]);t.texStorage2D(i.TEXTURE_2D,xe,we,se.width,se.height)}for(let se=0,K=ke.length;se<K;se++)fe=ke[se],G?de&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ce,Ee,fe):t.texImage2D(i.TEXTURE_2D,se,we,ce,Ee,fe);b.generateMipmaps=!1}else if(G){if(ue){const se=_e(ie);t.texStorage2D(i.TEXTURE_2D,xe,we,se.width,se.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Ee,ie)}else t.texImage2D(i.TEXTURE_2D,0,we,ce,Ee,ie);g(b)&&p(Q),ge.__version=J.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ne(L,b,H){if(b.image.length!==6)return;const Q=Me(L,b),ee=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);const J=n.get(ee);if(ee.version!==J.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);const ge=nt.getPrimaries(nt.workingColorSpace),le=b.colorSpace===di?null:nt.getPrimaries(b.colorSpace),Ae=b.colorSpace===di||ge===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Ie=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let K=0;K<6;K++)!Ie&&!ie?ce[K]=_(b.image[K],!0,s.maxCubemapSize):ce[K]=ie?b.image[K].image:b.image[K],ce[K]=Je(b,ce[K]);const Ee=ce[0],we=r.convert(b.format,b.colorSpace),fe=r.convert(b.type),ke=y(b.internalFormat,we,fe,b.colorSpace),G=b.isVideoTexture!==!0,ue=J.__version===void 0||Q===!0,de=ee.dataReady;let xe=A(b,Ee);oe(i.TEXTURE_CUBE_MAP,b);let se;if(Ie){G&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,ke,Ee.width,Ee.height);for(let K=0;K<6;K++){se=ce[K].mipmaps;for(let be=0;be<se.length;be++){const Oe=se[be];b.format!==wn?we!==null?G?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Oe.width,Oe.height,we,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,ke,Oe.width,Oe.height,0,Oe.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,0,0,Oe.width,Oe.height,we,fe,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be,ke,Oe.width,Oe.height,0,we,fe,Oe.data)}}}else{if(se=b.mipmaps,G&&ue){se.length>0&&xe++;const K=_e(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,ke,K.width,K.height)}for(let K=0;K<6;K++)if(ie){G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ce[K].width,ce[K].height,we,fe,ce[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ke,ce[K].width,ce[K].height,0,we,fe,ce[K].data);for(let be=0;be<se.length;be++){const dt=se[be].image[K].image;G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,dt.width,dt.height,we,fe,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,ke,dt.width,dt.height,0,we,fe,dt.data)}}else{G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,we,fe,ce[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ke,we,fe,ce[K]);for(let be=0;be<se.length;be++){const Oe=se[be];G?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,0,0,we,fe,Oe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,be+1,ke,we,fe,Oe.image[K])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),J.__version=ee.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function re(L,b,H,Q,ee,J){const ge=r.convert(H.format,H.colorSpace),le=r.convert(H.type),Ae=y(H.internalFormat,ge,le,H.colorSpace),Ie=n.get(b),ie=n.get(H);if(ie.__renderTarget=b,!Ie.__hasExternalTextures){const ce=Math.max(1,b.width>>J),Ee=Math.max(1,b.height>>J);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,Ae,ce,Ee,b.depth,0,ge,le,null):t.texImage2D(ee,J,Ae,ce,Ee,0,ge,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),gt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ee,ie.__webglTexture,0,O(b)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ee,ie.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(L,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){const Q=b.depthTexture,ee=Q&&Q.isDepthTexture?Q.type:null,J=M(b.stencilBuffer,ee),ge=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(b),J,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,L)}else{const Q=b.textures;for(let ee=0;ee<Q.length;ee++){const J=Q[ee],ge=r.convert(J.format,J.colorSpace),le=r.convert(J.type),Ae=y(J.internalFormat,ge,le,J.colorSpace);gt(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(b),Ae,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(b),Ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(L,b,H){const Q=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(b.depthTexture);if(ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Q){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,b.depthTexture.addEventListener("dispose",T)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),oe(i.TEXTURE_CUBE_MAP,b.depthTexture);const Ie=r.convert(b.depthTexture.format),ie=r.convert(b.depthTexture.type);let ce;b.depthTexture.format===Qn?ce=i.DEPTH_COMPONENT24:b.depthTexture.format===Li&&(ce=i.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ce,b.width,b.height,0,Ie,ie,null)}}else F(b.depthTexture,0);const J=ee.__webglTexture,ge=O(b),le=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Ae=b.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qn)gt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,le,J,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,le,J,0);else if(b.depthTexture.format===Li)gt(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,le,J,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,le,J,0);else throw new Error("Unknown depthTexture format")}function Le(L){const b=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const Q=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",ee)};Q.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=Q}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(H)for(let Q=0;Q<6;Q++)ye(b.__webglFramebuffer[Q],L,Q);else{const Q=L.texture.mipmaps;Q&&Q.length>0?ye(b.__webglFramebuffer[0],L,0):ye(b.__webglFramebuffer,L,0)}else if(H){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=i.createRenderbuffer(),Pe(b.__webglDepthbuffer[Q],L,!1);else{const ee=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}else{const Q=L.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Pe(b.__webglDepthbuffer,L,!1);else{const ee=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(L,b,H){const Q=n.get(L);b!==void 0&&re(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Le(L)}function Fe(L){const b=L.texture,H=n.get(L),Q=n.get(b);L.addEventListener("dispose",R);const ee=L.textures,J=L.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=b.version,a.memory.textures++),J){H.__webglFramebuffer=[];for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[le]=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)H.__webglFramebuffer[le][Ae]=i.createFramebuffer()}else H.__webglFramebuffer[le]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let le=0;le<b.mipmaps.length;le++)H.__webglFramebuffer[le]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ge)for(let le=0,Ae=ee.length;le<Ae;le++){const Ie=n.get(ee[le]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&gt(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){const Ae=ee[le];H.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[le]);const Ie=r.convert(Ae.format,Ae.colorSpace),ie=r.convert(Ae.type),ce=y(Ae.internalFormat,Ie,ie,Ae.colorSpace,L.isXRRenderTarget===!0),Ee=O(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,ce,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,H.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),oe(i.TEXTURE_CUBE_MAP,b);for(let le=0;le<6;le++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)re(H.__webglFramebuffer[le][Ae],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae);else re(H.__webglFramebuffer[le],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let le=0,Ae=ee.length;le<Ae;le++){const Ie=ee[le],ie=n.get(Ie);let ce=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ie.__webglTexture),oe(ce,Ie),re(H.__webglFramebuffer,L,Ie,i.COLOR_ATTACHMENT0+le,ce,0),g(Ie)&&p(ce)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Q.__webglTexture),oe(le,b),b.mipmaps&&b.mipmaps.length>0)for(let Ae=0;Ae<b.mipmaps.length;Ae++)re(H.__webglFramebuffer[Ae],L,b,i.COLOR_ATTACHMENT0,le,Ae);else re(H.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,le,0);g(b)&&p(le),t.unbindTexture()}L.depthBuffer&&Le(L)}function je(L){const b=L.textures;for(let H=0,Q=b.length;H<Q;H++){const ee=b[H];if(g(ee)){const J=S(L),ge=n.get(ee).__webglTexture;t.bindTexture(J,ge),p(J),t.unbindTexture()}}}const Ye=[],Ue=[];function at(L){if(L.samples>0){if(gt(L)===!1){const b=L.textures,H=L.width,Q=L.height;let ee=i.COLOR_BUFFER_BIT;const J=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(L),le=b.length>1;if(le)for(let Ie=0;Ie<b.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);const Ae=L.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ie=0;Ie<b.length;Ie++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ie]);const ie=n.get(b[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,ee,i.NEAREST),u===!0&&(Ye.length=0,Ue.length=0,Ye.push(i.COLOR_ATTACHMENT0+Ie),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ye.push(J),Ue.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ie=0;Ie<b.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ie]);const ie=n.get(b[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&u){const b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function O(L){return Math.min(s.maxSamples,L.samples)}function gt(L){const b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ke(L){const b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Je(L,b){const H=L.colorSpace,Q=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==Es&&H!==di&&(nt.getTransfer(H)===ot?(Q!==wn||ee!==ln)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",H)),b}function _e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(d.width=L.naturalWidth||L.width,d.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(d.width=L.displayWidth,d.height=L.displayHeight):(d.width=L.width,d.height=L.height),d}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=Y,this.rebindTextures=et,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=re,this.useMultisampledRTT=gt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function E0(i,e){function t(n,s=di){let r;const a=nt.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ud)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cd)return i.BYTE;if(n===dd)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===fd)return i.ALPHA;if(n===pd)return i.RGB;if(n===wn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===el)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===kr||n===zr||n===Vr||n===Gr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===fo||n===po||n===mo||n===go||n===_o||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===fo)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mo)return r.COMPRESSED_R11_EAC;if(n===go)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_o)return r.COMPRESSED_RG11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vo||n===Mo||n===So||n===bo||n===yo||n===Eo||n===wo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Do||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===So)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Co)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Fo||n===Uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Oo||n===Bo||n===ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const w0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T0=`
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

}`;class A0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new yd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Cn({vertexShader:w0,fragmentShader:T0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C0 extends Bi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,l="local-floor",u=1,d=null,h=null,c=null,o=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new A0,p={},S=t.getContextAttributes();let y=null,M=null;const A=[],T=[],R=new Be;let x=null;const E=new on;E.viewport=new yt;const B=new on;B.viewport=new yt;const P=[E,B],D=new Bh;let N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ne=A[Z];return ne===void 0&&(ne=new Ma,A[Z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Z){let ne=A[Z];return ne===void 0&&(ne=new Ma,A[Z]=ne),ne.getGripSpace()},this.getHand=function(Z){let ne=A[Z];return ne===void 0&&(ne=new Ma,A[Z]=ne),ne.getHandSpace()};function F(Z){const ne=T.indexOf(Z.inputSource);if(ne===-1)return;const re=A[ne];re!==void 0&&(re.update(Z.inputSource,Z.frame,d||a),re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let Z=0;Z<A.length;Z++){const ne=T[Z];ne!==null&&(T[Z]=null,A[Z].disconnect(ne))}N=null,z=null,g.reset();for(const Z in p)delete p[Z];e.setRenderTarget(y),f=null,o=null,c=null,s=null,M=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Z){d=Z},this.getBaseLayer=function(){return o!==null?o:f},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Pe=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=S.stencil?Li:Qn,Pe=S.stencil?er:Nn);const Le={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};c=this.getBinding(),o=c.createProjectionLayer(Le),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),M=new Un(o.textureWidth,o.textureHeight,{format:wn,type:ln,depthTexture:new sr(o.textureWidth,o.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1})}else{const re={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Un(f.framebufferWidth,f.framebufferHeight,{format:wn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(u),d=null,a=await s.requestReferenceSpace(l),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(Z){for(let ne=0;ne<Z.removed.length;ne++){const re=Z.removed[ne],Pe=T.indexOf(re);Pe>=0&&(T[Pe]=null,A[Pe].disconnect(re))}for(let ne=0;ne<Z.added.length;ne++){const re=Z.added[ne];let Pe=T.indexOf(re);if(Pe===-1){for(let Le=0;Le<A.length;Le++)if(Le>=T.length){T.push(re),Pe=Le;break}else if(T[Le]===null){T[Le]=re,Pe=Le;break}if(Pe===-1)break}const ye=A[Pe];ye&&ye.connect(re)}}const Y=new I,j=new I;function te(Z,ne,re){Y.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(re.matrixWorld);const Pe=Y.distanceTo(j),ye=ne.projectionMatrix.elements,Le=re.projectionMatrix.elements,et=ye[14]/(ye[10]-1),Fe=ye[14]/(ye[10]+1),je=(ye[9]+1)/ye[5],Ye=(ye[9]-1)/ye[5],Ue=(ye[8]-1)/ye[0],at=(Le[8]+1)/Le[0],O=et*Ue,gt=et*at,Ke=Pe/(-Ue+at),Je=Ke*-Ue;if(ne.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Je),Z.translateZ(Ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ye[10]===-1)Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const _e=et+Ke,L=Fe+Ke,b=O-Je,H=gt+(Pe-Je),Q=je*Fe/L*_e,ee=Ye*Fe/L*_e;Z.projectionMatrix.makePerspective(b,H,Q,ee,_e,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ae(Z,ne){ne===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ne.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ne=Z.near,re=Z.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(re=g.depthFar)),D.near=B.near=E.near=ne,D.far=B.far=E.far=re,(N!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,z=D.far),D.layers.mask=Z.layers.mask|6,E.layers.mask=D.layers.mask&-5,B.layers.mask=D.layers.mask&-3;const Pe=Z.parent,ye=D.cameras;ae(D,Pe);for(let Le=0;Le<ye.length;Le++)ae(ye[Le],Pe);ye.length===2?te(D,E,B):D.projectionMatrix.copy(E.projectionMatrix),oe(Z,D,Pe)};function oe(Z,ne,re){re===null?Z.matrix.copy(ne.matrixWorld):(Z.matrix.copy(re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ne.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ne.projectionMatrix),Z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=nr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(o===null&&f===null))return u},this.setFoveation=function(Z){u=Z,o!==null&&(o.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let Me=null;function We(Z,ne){if(h=ne.getViewerPose(d||a),m=ne,h!==null){const re=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Pe=!1;re.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let Fe=0;Fe<re.length;Fe++){const je=re[Fe];let Ye=null;if(f!==null)Ye=f.getViewport(je);else{const at=c.getViewSubImage(o,je);Ye=at.viewport,Fe===0&&(e.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(M))}let Ue=P[Fe];Ue===void 0&&(Ue=new on,Ue.layers.enable(Fe),Ue.viewport=new yt,P[Fe]=Ue),Ue.matrix.fromArray(je.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(je.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Fe===0&&(D.matrix.copy(Ue.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(Ue)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){c=n.getBinding();const Fe=c.getDepthInformation(re[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),c=n.getBinding();for(let Fe=0;Fe<re.length;Fe++){const je=re[Fe].camera;if(je){let Ye=p[je];Ye||(Ye=new yd,p[je]=Ye);const Ue=c.getCameraImage(je);Ye.sourceTexture=Ue}}}}for(let re=0;re<A.length;re++){const Pe=T[re],ye=A[re];Pe!==null&&ye!==void 0&&ye.update(Pe,ne,d||a)}Me&&Me(Z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}const Ge=new Cd;Ge.setAnimationLoop(We),this.setAnimationLoop=function(Z){Me=Z},this.dispose=function(){}}}const Ti=new Tn,R0=new ct;function P0(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ed(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,y,M){p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),c(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),o(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?u(g,p,S,y):p.isSpriteMaterial?d(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Yt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Yt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=e.get(p),y=S.envMap,M=S.envMapRotation;y&&(g.envMap.value=y,Ti.copy(M),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),g.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(Ti)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function u(g,p,S,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function c(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function o(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D0(i,e,t,n){let s={},r={},a=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function u(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function d(S,y){let M=s[S.id];M===void 0&&(m(S),M=h(S),s[S.id]=M,S.addEventListener("dispose",g));const A=y.program;n.updateUBOMapping(S,A);const T=e.render.frame;r[S.id]!==T&&(o(S),r[S.id]=T)}function h(S){const y=c();S.__bindingPointIndex=y;const M=i.createBuffer(),A=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function c(){for(let S=0;S<l;S++)if(a.indexOf(S)===-1)return a.push(S),S;return tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function o(S){const y=s[S.id],M=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,R=M.length;T<R;T++){const x=Array.isArray(M[T])?M[T]:[M[T]];for(let E=0,B=x.length;E<B;E++){const P=x[E];if(f(P,T,E,A)===!0){const D=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let F=0;F<N.length;F++){const U=N[F],V=_(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+z,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,M,A){const T=S.value,R=y+"_"+M;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{const x=A[R];if(typeof T=="number"||typeof T=="boolean"){if(x!==T)return A[R]=T,!0}else if(x.equals(T)===!1)return x.copy(T),!0}return!1}function m(S){const y=S.uniforms;let M=0;const A=16;for(let R=0,x=y.length;R<x;R++){const E=Array.isArray(y[R])?y[R]:[y[R]];for(let B=0,P=E.length;B<P;B++){const D=E[B],N=Array.isArray(D.value)?D.value:[D.value];for(let z=0,F=N.length;z<F;z++){const U=N[z],V=_(U),Y=M%A,j=Y%V.boundary,te=Y+j;M+=j,te!==0&&A-te<V.storage&&(M+=A-te),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=V.storage}}}const T=M%A;return T>0&&(M+=A-T),S.__size=M,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ne("WebGLRenderer: Unsupported uniform value type.",S),y}function g(S){const y=S.target;y.removeEventListener("dispose",g);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:u,update:d,dispose:p}}const L0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dn=null;function I0(){return Dn===null&&(Dn=new Sd(L0,16,16,ys,Jn),Dn.name="DFG_LUT",Dn.minFilter=Wt,Dn.magFilter=Wt,Dn.wrapS=$n,Dn.wrapT=$n,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}class F0{constructor(e={}){const{canvas:t=Pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:o=!1,outputBufferType:f=ln}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=f,g=new Set([nl,tl,el]),p=new Set([ln,Nn,Qs,er,Ko,Jo]),S=new Uint32Array(4),y=new Int32Array(4);let M=null,A=null;const T=[],R=[];let x=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let B=!1;this._outputColorSpace=an;let P=0,D=0,N=null,z=-1,F=null;const U=new yt,V=new yt;let Y=null;const j=new Ze(0);let te=0,ae=t.width,oe=t.height,Me=1,We=null,Ge=null;const Z=new yt(0,0,ae,oe),ne=new yt(0,0,ae,oe);let re=!1;const Pe=new cl;let ye=!1,Le=!1;const et=new ct,Fe=new I,je=new yt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function at(){return N===null?Me:1}let O=n;function gt(C,W){return t.getContext(C,W)}try{const C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",dt,!1),O===null){const W="webgl2";if(O=gt(W,C),O===null)throw gt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw tt("WebGLRenderer: "+C.message),C}let Ke,Je,_e,L,b,H,Q,ee,J,ge,le,Ae,Ie,ie,ce,Ee,we,fe,ke,G,ue,de,xe;function se(){Ke=new Fm(O),Ke.init(),ue=new E0(O,Ke),Je=new Tm(O,Ke,e,ue),_e=new b0(O,Ke),Je.reversedDepthBuffer&&o&&_e.buffers.depth.setReversed(!0),L=new Om(O),b=new l0,H=new y0(O,Ke,_e,b,Je,ue,L),Q=new Im(E),ee=new Vh(O),de=new Em(O,ee),J=new Um(O,ee,L,de),ge=new km(O,J,ee,de,L),fe=new Bm(O,Je,H),ce=new Am(b),le=new o0(E,Q,Ke,Je,de,ce),Ae=new P0(E,b),Ie=new d0,ie=new g0(Ke),we=new ym(E,Q,_e,ge,m,u),Ee=new S0(E,ge,Je),xe=new D0(O,L,Je,_e),ke=new wm(O,Ke,L),G=new Nm(O,Ke,L),L.programs=le.programs,E.capabilities=Je,E.extensions=Ke,E.properties=b,E.renderLists=Ie,E.shadowMap=Ee,E.state=_e,E.info=L}se(),_!==ln&&(x=new Vm(_,t.width,t.height,s,r));const K=new C0(E,O);this.xr=K,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const C=Ke.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ke.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(C){C!==void 0&&(Me=C,this.setSize(ae,oe,!1))},this.getSize=function(C){return C.set(ae,oe)},this.setSize=function(C,W,$=!0){if(K.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=C,oe=W,t.width=Math.floor(C*Me),t.height=Math.floor(W*Me),$===!0&&(t.style.width=C+"px",t.style.height=W+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(ae*Me,oe*Me).floor()},this.setDrawingBufferSize=function(C,W,$){ae=C,oe=W,Me=$,t.width=Math.floor(C*$),t.height=Math.floor(W*$),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(_===ln){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(Z)},this.setViewport=function(C,W,$,q){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,W,$,q),_e.viewport(U.copy(Z).multiplyScalar(Me).round())},this.getScissor=function(C){return C.copy(ne)},this.setScissor=function(C,W,$,q){C.isVector4?ne.set(C.x,C.y,C.z,C.w):ne.set(C,W,$,q),_e.scissor(V.copy(ne).multiplyScalar(Me).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){_e.setScissorTest(re=C)},this.setOpaqueSort=function(C){We=C},this.setTransparentSort=function(C){Ge=C},this.getClearColor=function(C){return C.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,$=!0){let q=0;if(C){let X=!1;if(N!==null){const pe=N.texture.format;X=g.has(pe)}if(X){const pe=N.texture.type,Se=p.has(pe),me=we.getClearColor(),Te=we.getClearAlpha(),Re=me.r,Ve=me.g,qe=me.b;Se?(S[0]=Re,S[1]=Ve,S[2]=qe,S[3]=Te,O.clearBufferuiv(O.COLOR,0,S)):(y[0]=Re,y[1]=Ve,y[2]=qe,y[3]=Te,O.clearBufferiv(O.COLOR,0,y))}else q|=O.COLOR_BUFFER_BIT}W&&(q|=O.DEPTH_BUFFER_BIT),$&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",dt,!1),we.dispose(),Ie.dispose(),ie.dispose(),b.dispose(),Q.dispose(),ge.dispose(),de.dispose(),xe.dispose(),le.dispose(),K.dispose(),K.removeEventListener("sessionstart",jt),K.removeEventListener("sessionend",Ct),Et.stop()};function be(C){C.preventDefault(),Bl("WebGLRenderer: Context Lost."),B=!0}function Oe(){Bl("WebGLRenderer: Context Restored."),B=!1;const C=L.autoReset,W=Ee.enabled,$=Ee.autoUpdate,q=Ee.needsUpdate,X=Ee.type;se(),L.autoReset=C,Ee.enabled=W,Ee.autoUpdate=$,Ee.needsUpdate=q,Ee.type=X}function dt(C){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function st(C){const W=C.target;W.removeEventListener("dispose",st),ve(W)}function ve(C){ze(C),b.remove(C)}function ze(C){const W=b.get(C).programs;W!==void 0&&(W.forEach(function($){le.releaseProgram($)}),C.isShaderMaterial&&le.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,$,q,X,pe){W===null&&(W=Ye);const Se=X.isMesh&&X.matrixWorld.determinant()<0,me=Xd(C,W,$,q,X);_e.setMaterial(q,Se);let Te=$.index,Re=1;if(q.wireframe===!0){if(Te=J.getWireframeAttribute($),Te===void 0)return;Re=2}const Ve=$.drawRange,qe=$.attributes.position;let De=Ve.start*Re,ut=(Ve.start+Ve.count)*Re;pe!==null&&(De=Math.max(De,pe.start*Re),ut=Math.min(ut,(pe.start+pe.count)*Re)),Te!==null?(De=Math.max(De,0),ut=Math.min(ut,Te.count)):qe!=null&&(De=Math.max(De,0),ut=Math.min(ut,qe.count));const wt=ut-De;if(wt<0||wt===1/0)return;de.setup(X,q,me,$,Te);let St,ht=ke;if(Te!==null&&(St=ee.get(Te),ht=G,ht.setIndex(St)),X.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*at()),ht.setMode(O.LINES)):ht.setMode(O.TRIANGLES);else if(X.isLine){let zt=q.linewidth;zt===void 0&&(zt=1),_e.setLineWidth(zt*at()),X.isLineSegments?ht.setMode(O.LINES):X.isLineLoop?ht.setMode(O.LINE_LOOP):ht.setMode(O.LINE_STRIP)}else X.isPoints?ht.setMode(O.POINTS):X.isSprite&&ht.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Zr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))ht.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const zt=X._multiDrawStarts,Ce=X._multiDrawCounts,nn=X._multiDrawCount,it=Te?ee.get(Te).bytesPerElement:1,mn=b.get(q).currentProgram.getUniforms();for(let Rn=0;Rn<nn;Rn++)mn.setValue(O,"_gl_DrawID",Rn),ht.render(zt[Rn]/it,Ce[Rn])}else if(X.isInstancedMesh)ht.renderInstances(De,wt,X.count);else if($.isInstancedBufferGeometry){const zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ce=Math.min($.instanceCount,zt);ht.renderInstances(De,wt,Ce)}else ht.render(De,wt)};function rt(C,W,$){C.transparent===!0&&C.side===Mt&&C.forceSinglePass===!1?(C.side=Yt,C.needsUpdate=!0,ei(C,W,$),C.side=gi,C.needsUpdate=!0,ei(C,W,$),C.side=Mt):ei(C,W,$)}this.compile=function(C,W,$=null){$===null&&($=C),A=ie.get($),A.init(W),R.push(A),$.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),C!==$&&C.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights();const q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pe=X.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){const me=pe[Se];rt(me,$,X),q.add(me)}else rt(pe,$,X),q.add(pe)}),A=R.pop(),q},this.compileAsync=function(C,W,$=null){const q=this.compile(C,W,$);return new Promise(X=>{function pe(){if(q.forEach(function(Se){b.get(Se).currentProgram.isReady()&&q.delete(Se)}),q.size===0){X(C);return}setTimeout(pe,10)}Ke.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Tt=null;function Ot(C){Tt&&Tt(C)}function jt(){Et.stop()}function Ct(){Et.start()}const Et=new Cd;Et.setAnimationLoop(Ot),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(C){Tt=C,K.setAnimationLoop(C),C===null?Et.stop():Et.start()},K.addEventListener("sessionstart",jt),K.addEventListener("sessionend",Ct),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;const $=K.enabled===!0&&K.isPresenting===!0,q=x!==null&&(N===null||$)&&x.begin(E,N);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(W),W=K.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,W,N),A=ie.get(C,R.length),A.init(W),R.push(A),et.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Pe.setFromProjectionMatrix(et,In,W.reversedDepth),Le=this.localClippingEnabled,ye=ce.init(this.clippingPlanes,Le),M=Ie.get(C,T.length),M.init(),T.push(M),K.enabled===!0&&K.isPresenting===!0){const Se=E.xr.getDepthSensingMesh();Se!==null&&dn(Se,W,-1/0,E.sortObjects)}dn(C,W,0,E.sortObjects),M.finish(),E.sortObjects===!0&&M.sort(We,Ge),Ue=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ue&&we.addToRenderList(M,C),this.info.render.frame++,ye===!0&&ce.beginShadows();const X=A.state.shadowsArray;if(Ee.render(X,C,W),ye===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),(q&&x.hasRenderPass())===!1){const Se=M.opaque,me=M.transmissive;if(A.setupLights(),W.isArrayCamera){const Te=W.cameras;if(me.length>0)for(let Re=0,Ve=Te.length;Re<Ve;Re++){const qe=Te[Re];un(Se,me,C,qe)}Ue&&we.render(C);for(let Re=0,Ve=Te.length;Re<Ve;Re++){const qe=Te[Re];pn(M,C,qe,qe.viewport)}}else me.length>0&&un(Se,me,C,W),Ue&&we.render(C),pn(M,C,W)}N!==null&&D===0&&(H.updateMultisampleRenderTarget(N),H.updateRenderTargetMipmap(N)),q&&x.end(E),C.isScene===!0&&C.onAfterRender(E,C,W),de.resetDefaultState(),z=-1,F=null,R.pop(),R.length>0?(A=R[R.length-1],ye===!0&&ce.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,T.pop(),T.length>0?M=T[T.length-1]:M=null};function dn(C,W,$,q){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)A.pushLight(C),C.castShadow&&A.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Pe.intersectsSprite(C)){q&&je.setFromMatrixPosition(C.matrixWorld).applyMatrix4(et);const Se=ge.update(C),me=C.material;me.visible&&M.push(C,Se,me,$,je.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Pe.intersectsObject(C))){const Se=ge.update(C),me=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),je.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),je.copy(Se.boundingSphere.center)),je.applyMatrix4(C.matrixWorld).applyMatrix4(et)),Array.isArray(me)){const Te=Se.groups;for(let Re=0,Ve=Te.length;Re<Ve;Re++){const qe=Te[Re],De=me[qe.materialIndex];De&&De.visible&&M.push(C,Se,De,$,je.z,qe)}}else me.visible&&M.push(C,Se,me,$,je.z,null)}}const pe=C.children;for(let Se=0,me=pe.length;Se<me;Se++)dn(pe[Se],W,$,q)}function pn(C,W,$,q){const{opaque:X,transmissive:pe,transparent:Se}=C;A.setupLightsView($),ye===!0&&ce.setGlobalState(E.clippingPlanes,$),q&&_e.viewport(U.copy(q)),X.length>0&&Kt(X,W,$),pe.length>0&&Kt(pe,W,$),Se.length>0&&Kt(Se,W,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function un(C,W,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){const De=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Un(1,1,{generateMipmaps:!0,type:De?Jn:ln,minFilter:Di,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const pe=A.state.transmissionRenderTarget[q.id],Se=q.viewport||U;pe.setSize(Se.z*E.transmissionResolutionScale,Se.w*E.transmissionResolutionScale);const me=E.getRenderTarget(),Te=E.getActiveCubeFace(),Re=E.getActiveMipmapLevel();E.setRenderTarget(pe),E.getClearColor(j),te=E.getClearAlpha(),te<1&&E.setClearColor(16777215,.5),E.clear(),Ue&&we.render($);const Ve=E.toneMapping;E.toneMapping=Fn;const qe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),ye===!0&&ce.setGlobalState(E.clippingPlanes,q),Kt(C,$,q),H.updateMultisampleRenderTarget(pe),H.updateRenderTargetMipmap(pe),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ut=0,wt=W.length;ut<wt;ut++){const St=W[ut],{object:ht,geometry:zt,material:Ce,group:nn}=St;if(Ce.side===Mt&&ht.layers.test(q.layers)){const it=Ce.side;Ce.side=Yt,Ce.needsUpdate=!0,xi(ht,$,q,zt,Ce,nn),Ce.side=it,Ce.needsUpdate=!0,De=!0}}De===!0&&(H.updateMultisampleRenderTarget(pe),H.updateRenderTargetMipmap(pe))}E.setRenderTarget(me,Te,Re),E.setClearColor(j,te),qe!==void 0&&(q.viewport=qe),E.toneMapping=Ve}function Kt(C,W,$){const q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,pe=C.length;X<pe;X++){const Se=C[X],{object:me,geometry:Te,group:Re}=Se;let Ve=Se.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),me.layers.test($.layers)&&xi(me,W,$,Te,Ve,Re)}}function xi(C,W,$,q,X,pe){C.onBeforeRender(E,W,$,q,X,pe),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(E,W,$,q,C,pe),X.transparent===!0&&X.side===Mt&&X.forceSinglePass===!1?(X.side=Yt,X.needsUpdate=!0,E.renderBufferDirect($,W,q,X,C,pe),X.side=gi,X.needsUpdate=!0,E.renderBufferDirect($,W,q,X,C,pe),X.side=Mt):E.renderBufferDirect($,W,q,X,C,pe),C.onAfterRender(E,W,$,q,X,pe)}function ei(C,W,$){W.isScene!==!0&&(W=Ye);const q=b.get(C),X=A.state.lights,pe=A.state.shadowsArray,Se=X.state.version,me=le.getParameters(C,X.state,pe,W,$),Te=le.getProgramCacheKey(me);let Re=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,q.fog=W.fog;const Ve=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=Q.get(C.envMap||q.environment,Ve),q.envMapRotation=q.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Re===void 0&&(C.addEventListener("dispose",st),Re=new Map,q.programs=Re);let qe=Re.get(Te);if(qe!==void 0){if(q.currentProgram===qe&&q.lightsStateVersion===Se)return vi(C,me),qe}else me.uniforms=le.getUniforms(C),C.onBeforeCompile(me,E),qe=le.acquireProgram(me,Te),Re.set(Te,qe),q.uniforms=me.uniforms;const De=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(De.clippingPlanes=ce.uniform),vi(C,me),q.needsLights=Yd(C),q.lightsStateVersion=Se,q.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.lightProbe.value=X.state.probe,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),q.currentProgram=qe,q.uniformsList=null,qe}function Ds(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=Hr.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function vi(C,W){const $=b.get(C);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function Xd(C,W,$,q,X){W.isScene!==!0&&(W=Ye),H.resetTextureUnits();const pe=W.fog,Se=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?W.environment:null,me=N===null?E.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Es,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Re=Q.get(q.envMap||Se,Te),Ve=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qe=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!$.morphAttributes.position,ut=!!$.morphAttributes.normal,wt=!!$.morphAttributes.color;let St=Fn;q.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(St=E.toneMapping);const ht=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,zt=ht!==void 0?ht.length:0,Ce=b.get(q),nn=A.state.lights;if(ye===!0&&(Le===!0||C!==F)){const It=C===F&&q.id===z;ce.setState(q,C,It)}let it=!1;q.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==nn.state.version||Ce.outputColorSpace!==me||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Re||q.fog===!0&&Ce.fog!==pe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ce.numPlanes||Ce.numIntersection!==ce.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==qe||Ce.morphTargets!==De||Ce.morphNormals!==ut||Ce.morphColors!==wt||Ce.toneMapping!==St||Ce.morphTargetsCount!==zt)&&(it=!0):(it=!0,Ce.__version=q.version);let mn=Ce.currentProgram;it===!0&&(mn=ei(q,W,X));let Rn=!1,Mi=!1,Gi=!1;const pt=mn.getUniforms(),Bt=Ce.uniforms;if(_e.useProgram(mn.program)&&(Rn=!0,Mi=!0,Gi=!0),q.id!==z&&(z=q.id,Mi=!0),Rn||F!==C){_e.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pt.setValue(O,"projectionMatrix",C.projectionMatrix),pt.setValue(O,"viewMatrix",C.matrixWorldInverse);const ni=pt.map.cameraPosition;ni!==void 0&&ni.setValue(O,Fe.setFromMatrixPosition(C.matrixWorld)),Je.logarithmicDepthBuffer&&pt.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,Mi=!0,Gi=!0)}if(Ce.needsLights&&(nn.state.directionalShadowMap.length>0&&pt.setValue(O,"directionalShadowMap",nn.state.directionalShadowMap,H),nn.state.spotShadowMap.length>0&&pt.setValue(O,"spotShadowMap",nn.state.spotShadowMap,H),nn.state.pointShadowMap.length>0&&pt.setValue(O,"pointShadowMap",nn.state.pointShadowMap,H)),X.isSkinnedMesh){pt.setOptional(O,X,"bindMatrix"),pt.setOptional(O,X,"bindMatrixInverse");const It=X.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),pt.setValue(O,"boneTexture",It.boneTexture,H))}X.isBatchedMesh&&(pt.setOptional(O,X,"batchingTexture"),pt.setValue(O,"batchingTexture",X._matricesTexture,H),pt.setOptional(O,X,"batchingIdTexture"),pt.setValue(O,"batchingIdTexture",X._indirectTexture,H),pt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&pt.setValue(O,"batchingColorTexture",X._colorsTexture,H));const ti=$.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&fe.update(X,$,mn),(Mi||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,pt.setValue(O,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&W.environment!==null&&(Bt.envMapIntensity.value=W.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=I0()),Mi&&(pt.setValue(O,"toneMappingExposure",E.toneMappingExposure),Ce.needsLights&&qd(Bt,Gi),pe&&q.fog===!0&&Ae.refreshFogUniforms(Bt,pe),Ae.refreshMaterialUniforms(Bt,q,Me,oe,A.state.transmissionRenderTarget[C.id]),Hr.upload(O,Ds(Ce),Bt,H)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Hr.upload(O,Ds(Ce),Bt,H),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(O,"center",X.center),pt.setValue(O,"modelViewMatrix",X.modelViewMatrix),pt.setValue(O,"normalMatrix",X.normalMatrix),pt.setValue(O,"modelMatrix",X.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const It=q.uniformsGroups;for(let ni=0,Hi=It.length;ni<Hi;ni++){const Rl=It[ni];xe.update(Rl,mn),xe.bind(Rl,mn)}}return mn}function qd(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Yd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(C,W,$){const q=b.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),b.get(C.texture).__webglTexture=W,b.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){const $=b.get(C);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0};const $d=O.createFramebuffer();this.setRenderTarget=function(C,W=0,$=0){N=C,P=W,D=$;let q=null,X=!1,pe=!1;if(C){const me=b.get(C);if(me.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(O.FRAMEBUFFER,me.__webglFramebuffer),U.copy(C.viewport),V.copy(C.scissor),Y=C.scissorTest,_e.viewport(U),_e.scissor(V),_e.setScissorTest(Y),z=-1;return}else if(me.__webglFramebuffer===void 0)H.setupRenderTarget(C);else if(me.__hasExternalTextures)H.rebindTextures(C,b.get(C.texture).__webglTexture,b.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ve=C.depthTexture;if(me.__boundDepthTexture!==Ve){if(Ve!==null&&b.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(C)}}const Te=C.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(pe=!0);const Re=b.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Re[W])?q=Re[W][$]:q=Re[W],X=!0):C.samples>0&&H.useMultisampledRTT(C)===!1?q=b.get(C).__webglMultisampledFramebuffer:Array.isArray(Re)?q=Re[$]:q=Re,U.copy(C.viewport),V.copy(C.scissor),Y=C.scissorTest}else U.copy(Z).multiplyScalar(Me).floor(),V.copy(ne).multiplyScalar(Me).floor(),Y=re;if($!==0&&(q=$d),_e.bindFramebuffer(O.FRAMEBUFFER,q)&&_e.drawBuffers(C,q),_e.viewport(U),_e.scissor(V),_e.setScissorTest(Y),X){const me=b.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,me.__webglTexture,$)}else if(pe){const me=W;for(let Te=0;Te<C.textures.length;Te++){const Re=b.get(C.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Re.__webglTexture,$,me)}}else if(C!==null&&$!==0){const me=b.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,me.__webglTexture,$)}z=-1},this.readRenderTargetPixels=function(C,W,$,q,X,pe,Se,me=0){if(!(C&&C.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=b.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te){_e.bindFramebuffer(O.FRAMEBUFFER,Te);try{const Re=C.textures[me],Ve=Re.format,qe=Re.type;if(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+me),!Je.textureFormatReadable(Ve)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(qe)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-q&&$>=0&&$<=C.height-X&&O.readPixels(W,$,q,X,ue.convert(Ve),ue.convert(qe),pe)}finally{const Re=N!==null?b.get(N).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(C,W,$,q,X,pe,Se,me=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=b.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te)if(W>=0&&W<=C.width-q&&$>=0&&$<=C.height-X){_e.bindFramebuffer(O.FRAMEBUFFER,Te);const Re=C.textures[me],Ve=Re.format,qe=Re.type;if(C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+me),!Je.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const De=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,De),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(W,$,q,X,ue.convert(Ve),ue.convert(qe),0);const ut=N!==null?b.get(N).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,ut);const wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Du(O,wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,De),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.deleteBuffer(De),O.deleteSync(wt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,$=0){const q=Math.pow(2,-$),X=Math.floor(C.image.width*q),pe=Math.floor(C.image.height*q),Se=W!==null?W.x:0,me=W!==null?W.y:0;H.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,Se,me,X,pe),_e.unbindTexture()};const Zd=O.createFramebuffer(),jd=O.createFramebuffer();this.copyTextureToTexture=function(C,W,$=null,q=null,X=0,pe=0){let Se,me,Te,Re,Ve,qe,De,ut,wt;const St=C.isCompressedTexture?C.mipmaps[pe]:C.image;if($!==null)Se=$.max.x-$.min.x,me=$.max.y-$.min.y,Te=$.isBox3?$.max.z-$.min.z:1,Re=$.min.x,Ve=$.min.y,qe=$.isBox3?$.min.z:0;else{const Bt=Math.pow(2,-X);Se=Math.floor(St.width*Bt),me=Math.floor(St.height*Bt),C.isDataArrayTexture?Te=St.depth:C.isData3DTexture?Te=Math.floor(St.depth*Bt):Te=1,Re=0,Ve=0,qe=0}q!==null?(De=q.x,ut=q.y,wt=q.z):(De=0,ut=0,wt=0);const ht=ue.convert(W.format),zt=ue.convert(W.type);let Ce;W.isData3DTexture?(H.setTexture3D(W,0),Ce=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(H.setTexture2DArray(W,0),Ce=O.TEXTURE_2D_ARRAY):(H.setTexture2D(W,0),Ce=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);const nn=O.getParameter(O.UNPACK_ROW_LENGTH),it=O.getParameter(O.UNPACK_IMAGE_HEIGHT),mn=O.getParameter(O.UNPACK_SKIP_PIXELS),Rn=O.getParameter(O.UNPACK_SKIP_ROWS),Mi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,St.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Re),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qe);const Gi=C.isDataArrayTexture||C.isData3DTexture,pt=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const Bt=b.get(C),ti=b.get(W),It=b.get(Bt.__renderTarget),ni=b.get(ti.__renderTarget);_e.bindFramebuffer(O.READ_FRAMEBUFFER,It.__webglFramebuffer),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let Hi=0;Hi<Te;Hi++)Gi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,b.get(C).__webglTexture,X,qe+Hi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,b.get(W).__webglTexture,pe,wt+Hi)),O.blitFramebuffer(Re,Ve,Se,me,De,ut,Se,me,O.DEPTH_BUFFER_BIT,O.NEAREST);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||b.has(C)){const Bt=b.get(C),ti=b.get(W);_e.bindFramebuffer(O.READ_FRAMEBUFFER,Zd),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,jd);for(let It=0;It<Te;It++)Gi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.__webglTexture,X,qe+It):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Bt.__webglTexture,X),pt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ti.__webglTexture,pe,wt+It):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ti.__webglTexture,pe),X!==0?O.blitFramebuffer(Re,Ve,Se,me,De,ut,Se,me,O.COLOR_BUFFER_BIT,O.NEAREST):pt?O.copyTexSubImage3D(Ce,pe,De,ut,wt+It,Re,Ve,Se,me):O.copyTexSubImage2D(Ce,pe,De,ut,Re,Ve,Se,me);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else pt?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Ce,pe,De,ut,wt,Se,me,Te,ht,zt,St.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,pe,De,ut,wt,Se,me,Te,ht,St.data):O.texSubImage3D(Ce,pe,De,ut,wt,Se,me,Te,ht,zt,St):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,De,ut,Se,me,ht,zt,St.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,De,ut,St.width,St.height,ht,St.data):O.texSubImage2D(O.TEXTURE_2D,pe,De,ut,Se,me,ht,zt,St);O.pixelStorei(O.UNPACK_ROW_LENGTH,nn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,it),O.pixelStorei(O.UNPACK_SKIP_PIXELS,mn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Rn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Mi),pe===0&&W.generateMipmaps&&O.generateMipmap(Ce),_e.unbindTexture()},this.initRenderTarget=function(C){b.get(C).__webglFramebuffer===void 0&&H.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?H.setTextureCube(C,0):C.isData3DTexture?H.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?H.setTexture2DArray(C,0):H.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){P=0,D=0,N=null,_e.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const zc={type:"change"},_l={type:"start"},Fd={type:"end"},Ur=new ra,Vc=new Xn,U0=Math.cos(70*Fi.DEG2RAD),Rt=new I,Jt=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xa=1e-6;class N0 extends kh{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gs.ROTATE,MIDDLE:gs.DOLLY,RIGHT:gs.PAN},this.touches={ONE:hi.ROTATE,TWO:hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new On,this._lastTargetPosition=new I,this._quat=new On().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gc,this._sphericalDelta=new gc,this._scale=1,this._panOffset=new I,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new I,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=B0.bind(this),this._onPointerDown=O0.bind(this),this._onPointerUp=k0.bind(this),this._onContextMenu=q0.bind(this),this._onMouseWheel=G0.bind(this),this._onKeyDown=H0.bind(this),this._onTouchStart=W0.bind(this),this._onTouchMove=X0.bind(this),this._onMouseDown=z0.bind(this),this._onMouseMove=V0.bind(this),this._interceptControlDown=Y0.bind(this),this._interceptControlUp=$0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zc),this.update(),this.state=ft.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Jt:n>Math.PI&&(n-=Jt),s<-Math.PI?s+=Jt:s>Math.PI&&(s-=Jt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const l=Rt.length();a=this._clampDistance(l*this._scale);const u=l-a;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),r=!!u}else if(this.object.isOrthographicCamera){const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object);const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=u!==this.object.zoom;const d=new I(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(l),this.object.updateMatrixWorld(),a=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ur.origin.copy(this.object.position),Ur.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ur.direction))<U0?this.object.lookAt(this.target):(Vc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ur.intersectPlane(Vc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xa||this._lastTargetPosition.distanceToSquared(this.target)>Xa?(this.dispatchEvent(zc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Rt.copy(s).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,l=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function O0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function B0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function k0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fd),this.state=ft.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function z0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ft.DOLLY;break;case gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ft.ROTATE}break;case gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(_l)}function V0(i){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function G0(i){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(i.preventDefault(),this.dispatchEvent(_l),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fd))}function H0(i){this.enabled!==!1&&this._handleKeyDown(i)}function W0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ft.TOUCH_ROTATE;break;case hi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ft.TOUCH_DOLLY_PAN;break;case hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(_l)}function X0(i){switch(this._trackPointer(i),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ft.NONE}}function q0(i){this.enabled!==!1&&i.preventDefault()}function Y0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Z0 extends xd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new As;e.deleteAttribute("uv");const t=new qn({side:Yt}),n=new qn,s=new Uh(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new lt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new ph(e,n,6),l=new Pt;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);const u=new lt(e,rs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new lt(e,rs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const h=new lt(e,rs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const c=new lt(e,rs(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);const o=new lt(e,rs(20));o.position.set(3.235,11.486,-12.541),o.scale.set(2.5,2,.1),this.add(o);const f=new lt(e,rs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function rs(i){return new Th({color:0,emissive:16777215,emissiveIntensity:i})}function la(i){return 11.63+.8128*i}function lr(i){return(i-11.63)/.8128}function j0(i){return Math.PI*i}const Gc=["A","A½","B","B½","C","C½","D","D½","E","E½","F","F½","G","G½","H","H½","I","I½","J","J½","K","K½","L","L½","M","M½","N","N½","O","O½","P","P½","Q","Q½","R","R½","S","S½","T","T½","U","U½","V","V½","W","W½","X","X½","Y","Y½","Z","Z½","Z+1","Z+1½","Z+2","Z+2½","Z+3","Z+3½","Z+4","Z+4½","Z+5","Z+5½","Z+6"];function K0(i){const e=Math.PI*i,t=Math.round((e-37.5)/.625);return t<0?"< A":t>=Gc.length?"> Z+6":Gc[t]}function J0(i){return K0(la(i))}function Jr(i){const e=Math.round(i*4)/4,t=Math.floor(e),n=e-t;return n===0?`${t}`:n===.25?`${t}¼`:n===.5?`${t}½`:n===.75?`${t}¾`:e.toFixed(2)}const qs=[{id:"none",name:"No Compensation (Exact)",shortName:"Exact",shrinkagePct:0,densityGcm3:10.36,color:14212320,metalness:.9,roughness:.2,notes:"Exports exact target diameter (use if testing fit or compensating in slicer)."},{id:"silver925",name:"Sterling Silver (925)",shortName:"Silver 925",shrinkagePct:1.8,densityGcm3:10.36,color:15132908,metalness:.95,roughness:.16,notes:"Classic jewelry sand-casting alloy. ~1.5–2.0% solidification shrinkage."},{id:"silver999",name:"Fine Silver (.999)",shortName:"Silver 999",shrinkagePct:1.9,densityGcm3:10.49,color:15922424,metalness:.97,roughness:.13,notes:"Pure silver (99.9% Ag, 10.49 g/cm³). Freezes rapidly at 961.8°C (~1.5–2.0% shrinkage); use good vents & flux. Very soft — easy to size on a mandrel."},{id:"gold14k",name:"14k Yellow Gold",shortName:"14k Gold",shrinkagePct:1.6,densityGcm3:13.07,color:15057260,metalness:.95,roughness:.17,notes:"Flows cleanly in Delft clay. ~1.5–1.8% shrinkage."},{id:"gold18k",name:"18k Yellow Gold",shortName:"18k Gold",shrinkagePct:1.5,densityGcm3:15.58,color:15778896,metalness:.96,roughness:.15,notes:"High density helps fill fine details cleanly."},{id:"bronze",name:"Silicon / Jewelers Bronze",shortName:"Bronze",shrinkagePct:2,densityGcm3:8.8,color:13208146,metalness:.92,roughness:.22,notes:"Great affordable practice alloy with crisp detail in Delft clay."},{id:"brass",name:"Yellow Brass",shortName:"Brass",shrinkagePct:2,densityGcm3:8.5,color:14268508,metalness:.92,roughness:.22,notes:"Affordable warm-gold look; use good ventilation when melting zinc alloys."},{id:"pewter",name:"Pewter (Lead-Free)",shortName:"Pewter",shrinkagePct:.5,densityGcm3:7.28,color:11383996,metalness:.85,roughness:.28,notes:"Low melting point (~230°C) — ideal for first test pours in a new kit."},{id:"aluminum",name:"Aluminum",shortName:"Aluminum",shrinkagePct:1.5,densityGcm3:2.7,color:13686492,metalness:.88,roughness:.24,notes:"Lightweight practice metal; low hydrostatic pressure needs generous sprues."}],Q0=qs.filter(i=>i.id!=="none"),Hc=[{id:"comfort",name:"Comfort Fit (Court)",description:"Rounded inside & outside — releases effortlessly from casting sand."},{id:"halfround",name:"Half-Round (D-Shape)",description:"Domed outer band with adjustable inner Comfort Fit — classic wedding band."},{id:"flat",name:"Flat / Pipe Cut",description:"Clean architectural flat band with edge bevels & sand draft."},{id:"beveled",name:"Beveled Edge",description:"Flat center ridge with crisp 45° chamfered shoulders."},{id:"knife",name:"Knife Edge",description:"Peaked central ridge — natural draft angle for sand release."},{id:"tapered",name:"Tapered Band",description:"Refined band wider on top that tapers gracefully down to the palm shank."},{id:"cathedral",name:"Cathedral",description:"Graceful rising arch shoulders sweeping up to an elevated top crown."},{id:"signet",name:"Signet Ring",description:"Tapered shank flaring to a flat bezel face — 7 classic & geometric shapes."}],Wc=[{id:"oval",name:"Oval",description:"Classic elliptical signet table."},{id:"cushion",name:"Cushion",description:"Softly rounded pillow-square face."},{id:"octagon",name:"Octagon",description:"Crisp 8-sided chamfered geometric table."},{id:"square",name:"Square",description:"Architectural square bezel with eased corners."},{id:"rectangle",name:"Rectangle",description:"Sleek elongated rectangular signet face."},{id:"flattop",name:"Flat Top Plane",description:"Clean edge-to-edge flat plane cut across the top."},{id:"round",name:"Round",description:"Classic circular bezel table."}];function cn(i,e,t){return Math.max(e,Math.min(t,i))}function cr(i=0){return 1/(1-cn((Number(i)||0)/100,0,.25))}function vs(i){if(!i)return 0;const e=i.getAttribute("position");if(!e)return 0;const t=i.getIndex(),n=Math.floor(t?t.count/3:e.count/3);let s=0;const r=new I,a=new I,l=new I,u=new I;for(let d=0;d<n;d++){const h=t?t.getX(d*3):d*3,c=t?t.getX(d*3+1):d*3+1,o=t?t.getX(d*3+2):d*3+2;r.fromBufferAttribute(e,h),a.fromBufferAttribute(e,c),l.fromBufferAttribute(e,o),u.crossVectors(a,l),s+=r.dot(u)}return Math.abs(s/6)/1e3}function en(i,e,t){const n=cn((t-i)/(e-i),0,1);return n*n*(3-2*n)}function qa(i,e,t){if(t<=1e-6)return Math.min(i,e);const n=cn(.5+.5*(e-i)/t,0,1);return e*(1-n)+i*n-t*n*(1-n)}function e_({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:s,comfortFitMm:r=.35,draftAngleDeg:a,halfOnly:l,profileSamples:u}){const d=n/2,h=Math.max(0,(t-.55)*.45),c=Math.tan(a*Math.PI/180),o=Math.min(d*c,h),f=cn(s,.05,Math.min(d*.48,t*.48)),m=cn(r,0,Math.min(t*.42,1.15));function _(S){const y=cn(Math.abs(S),0,1),M=y*d,A=y*o,T=.05*en(.86,1,y),R=m*Math.pow(y,1.9);let x=e+R+T+A*.48,E=e+t-A;if(i==="comfort"){const B=Math.sqrt(Math.max(0,1-y*y*.94)),P=e+t*.38,D=t*.62;E=P+D*B-A*.45}else if(i==="halfround"){const B=Math.sqrt(Math.max(0,1-y*y*.96));E=e+t*.26+t*.74*B-A*.35}else if(i==="tapered"){const B=Math.sqrt(Math.max(0,1-y*y*.88));E=e+t*.44+t*.56*B-A*.4}else if(i==="beveled"){const B=1-cn(Math.max(f*1.8,t*.42)/d,.12,.45),P=Math.min(t*.36,(1-B)*d*.9);if(y>B){const D=(y-B)/Math.max(1e-5,1-B);E=e+t-P*D-A*.7}else E=e+t-A*.7}else if(i==="knife"){const P=(Math.sqrt(y*y+.015)-Math.sqrt(.015))/(Math.sqrt(1.015)-Math.sqrt(.015)),D=t*.34,N=t*.66;E=e+D+N*(1-P)-A*.25}else if(i==="cathedral"){const B=Math.sqrt(Math.max(0,1-y*y*.92)),P=1-Math.pow(y,1.45),D=.55*B+.45*P;E=e+t*.32+t*.68*D-A*.35}else{const B=cn(f/d,.02,.42),P=en(1-B,1,y),D=f*.65*(1-Math.sqrt(Math.max(0,1-P*P)));E=e+t-D-A}if(E<x+.35){const B=.5*(x+E);x=B-.175,E=B+.175}return{rIn:x,rOut:E,zAbs:M}}const g=[],p=Math.max(8,Math.floor(u/2));if(l){for(let T=0;T<=p;T++){const R=T/p,{rOut:x,zAbs:E}=_(R);g.push([x,E])}const S=_(1),y=4;for(let T=1;T<y;T++){const R=T/y,x=S.rOut*(1-R)+S.rIn*R,E=Math.sin(R*Math.PI)*Math.min(f*.35,.25);g.push([x,d+E])}for(let T=p;T>=0;T--){const R=T/p,{rIn:x,zAbs:E}=_(R);g.push([x,E])}const M=_(0),A=3;for(let T=1;T<A;T++){const R=T/A,x=M.rIn*(1-R)+M.rOut*R;g.push([x,0])}}else{for(let M=-p;M<=p;M++){const A=M/p,{rOut:T,zAbs:R}=_(A);g.push([T,Math.sign(A)*R])}const S=_(1),y=4;for(let M=1;M<y;M++){const A=M/y,T=S.rOut*(1-A)+S.rIn*A,R=Math.sin(A*Math.PI)*Math.min(f*.35,.25);g.push([T,d+R])}for(let M=p;M>=-p;M--){const A=M/p,{rIn:T,zAbs:R}=_(A);g.push([T,Math.sign(A)*R])}for(let M=1;M<y;M++){const A=M/y,T=S.rIn*(1-A)+S.rOut*A,R=Math.sin(A*Math.PI)*Math.min(f*.35,.25);g.push([T,-(d+R)])}}return g}function t_(i,e,t,n){const s=Math.abs(e),r=Math.abs(t);if(i==="round"){const u=Math.max(1e-4,n*.94);return Math.hypot(s/u,r/u)}if(i==="cushion"){const u=Math.max(1e-4,n*.96),d=Math.max(1e-4,n*.94);return Math.pow(Math.pow(s/u,3.6)+Math.pow(r/d,3.6),1/3.6)}if(i==="square"){const u=Math.max(1e-4,n*.94),d=Math.max(1e-4,n*.94);return Math.pow(Math.pow(s/u,10)+Math.pow(r/d,10),.1)}if(i==="rectangle"){const u=Math.max(1e-4,n*1.28),d=Math.max(1e-4,n*.78);return Math.pow(Math.pow(s/u,10)+Math.pow(r/d,10),.1)}if(i==="octagon"){const u=Math.max(1e-4,n*1.02),d=Math.max(1e-4,n*.95),h=s/u,c=r/d,o=(h+c)/Math.SQRT2,f=14;return Math.pow(Math.pow(h,f)+Math.pow(c,f)+Math.pow(o,f),1/f)}const a=Math.max(1e-4,n*1.15),l=Math.max(1e-4,n*.94);return Math.hypot(s/a,r/l)}function n_(i,e){const{profile:t="comfort",innerDiameterMm:n=18.14,bandWidthMm:s=5,wallThicknessMm:r=2.2,edgeRoundingMm:a=.5,comfortFitMm:l=.35,bottomTaperPct:u=0,draftAngleDeg:d=2.5,signetFaceWidthMm:h=12,signetTopThicknessMm:c=4.2,signetShape:o="oval",radialSegments:f=128,profileSamples:m=24}=i,_=n/2,g=t==="signet",p=t==="cathedral",S=t==="tapered",y=g?o==="flattop"?"flat":"comfort":t,M=[],A=g?Math.max(f,192):p?Math.max(f,160):f,T=g?Math.max(m,32):m,R=cn(u/100,0,.6),x=Math.max(1.8,s*(1-R)),E=Math.max(.8,c-r),B=_+r+E,P=o==="flattop"?Math.min(E*.42+.75,c*.38):Math.min(E*.32+.55,c*.34),D=B-P,N=Math.max(2.2,r*1.15),z=_+r+N-.55;for(let te=0;te<A;te++){const ae=te/A*Math.PI*2,oe=Math.cos(ae),Me=Math.sin(ae),We=.5*(1+Me);let Ge=x+(s-x)*Math.pow(We,1.15),Z=r;if(S)Z=r*(.94+.22*Math.pow(We,1.4));else if(p){const Pe=Math.pow(en(.32,1,We),1.85);Z=r+N*Pe;const ye=en(.55,1,We)*.22;Ge=Math.max(1.9,Ge*(1-ye))}else if(g){const ye=Math.pow(We,o==="square"||o==="cushion"||o==="octagon"?1.32:o==="rectangle"||o==="flattop"?1.25:o==="round"?1.75:1.5),Le=Math.pow(We,1.9),et=Math.max(s,h);Ge=x+(et-x)*ye,Z=r+E*Le}const ne=e_({profile:y,innerRadius:_,wallThickness:Z,bandWidth:Ge,edgeRounding:a,comfortFitMm:l,draftAngleDeg:d,halfOnly:e,profileSamples:T}),re=[];for(let Pe=0;Pe<ne.length;Pe++){let[ye,Le]=ne[Pe],et=ye*oe,Fe=ye*Me;if(p&&Me>.72){if(ye>_+r*.45){const Ye=qa(Fe,z,.35);Ye<Fe&&(Fe=Math.max(_*Me+1,Ye))}}else if(g&&Me>.12&&ye>_+r*.42)if(o==="flattop"){const Ye=cn(a*.55,.12,.48),Ue=qa(Fe,D,Ye);if(Ue<Fe){const at=_*Me+.9;Fe=Math.max(at,Ue)}}else{const Ye=Math.max(s*.52,h*.5),Ue=t_(o,et,Le,Ye),at=en(.3,.88,Me),O=o==="octagon"||o==="square"||o==="rectangle",gt=O?en(1.16,.92,Ue):en(1.18,.78,Ue);ye+=gt*(O?1.45:1.05)*at,et=ye*oe,Fe=ye*Me;const Je=O?cn(a*.5,.12,.45):cn(a*.8,.18,.75),_e=qa(Fe,D,Je);if(_e<Fe){const L=_*Me+.9;Fe=Math.max(L,_e)}}re.push([et,Fe,Le])}M.push(re)}const F=M[0].length,U=new Float32Array(A*F*3),V=[];for(let te=0;te<A;te++)for(let ae=0;ae<F;ae++){const oe=(te*F+ae)*3,Me=M[te][ae];U[oe]=Me[0],U[oe+1]=Me[1],U[oe+2]=Me[2]}for(let te=0;te<A;te++){const ae=(te+1)%A;for(let oe=0;oe<F;oe++){const Me=(oe+1)%F,We=te*F+oe,Ge=ae*F+oe,Z=ae*F+Me,ne=te*F+Me;V.push(We,Ge,Z),V.push(We,Z,ne)}}const Y=new xt;Y.setAttribute("position",new Nt(U,3)),Y.setIndex(V),Y.computeBoundingBox();const j=Y.boundingBox.min.z;return Math.abs(j)>1e-6&&Y.translate(0,0,-j),Y.computeVertexNormals(),Y}function as({baseCenter:i,uAxis:e,dirIn:t,wAxis:n,totalLength:s,evalCrossSection:r,evalTopArch:a=null,halfOnly:l=!1,lengthSteps:u=28,radialSteps:d=36}){const h=[],c=[],o=l?Math.max(16,Math.floor(d/2)):d,f=new I,m=[];for(let S=0;S<=u;S++){const y=S/u,{rx:M,rz:A,uOffset:T=0}=r(y),R=h.length/3;m.push(R);const x=y*y*y,E=y*s,B=l?o+1:o;for(let P=0;P<B;P++){const D=l?P/o*Math.PI:P/o*Math.PI*2,N=T+M*Math.cos(D),z=A*Math.sin(D),F=a?x*a(N):0,U=E+F;f.copy(i).addScaledVector(e,N).addScaledVector(n,z).addScaledVector(t,U),h.push(f.x,f.y,f.z)}}for(let S=0;S<u;S++){const y=m[S],M=m[S+1];if(l){for(let E=0;E<o;E++){const B=y+E,P=M+E,D=M+E+1,N=y+E+1;c.push(B,P,D),c.push(B,D,N)}const A=y,T=y+o,R=M,x=M+o;c.push(A,T,x),c.push(A,x,R)}else for(let A=0;A<o;A++){const T=(A+1)%o,R=y+A,x=M+A,E=M+T,B=y+T;c.push(R,x,E),c.push(R,E,B)}}const _=m[0];if(l)for(let S=1;S<o;S++)c.push(_,_+S,_+S+1);else{const S=r(0),y=h.length/3;f.copy(i).addScaledVector(e,S.uOffset||0),h.push(f.x,f.y,f.z);for(let M=0;M<o;M++){const A=(M+1)%o;c.push(y,_+M,_+A)}}const g=m[u];if(l)for(let S=1;S<o;S++)c.push(g,g+S+1,g+S);else{const S=r(1),y=a?a(S.uOffset||0):0,M=h.length/3;f.copy(i).addScaledVector(e,S.uOffset||0).addScaledVector(t,s+y),h.push(f.x,f.y,f.z);for(let A=0;A<o;A++){const T=(A+1)%o;c.push(M,g+T,g+A)}}const p=new xt;return p.setAttribute("position",new mt(h,3)),p.setIndex(c),p.computeVertexNormals(),p}function Ud({style:i="bell",contactPoint:e,outDir:t,uAxis:n,wAxis:s,sprueDiameterMm:r=2,sprueLengthMm:a=14,embedMm:l=1,ringOuterRadiusMm:u=11.5,maxBandHalfWidthMm:d=4,halfOnly:h=!1}){const c=t.clone().normalize().negate(),o=n.clone().normalize(),f=new I().crossVectors(o,c).normalize();o.crossVectors(c,f).normalize(),f.dot(s)<0&&(o.negate(),f.negate());const m=r*.5,_=a+l,g=e.clone().addScaledVector(c,-a),p=Math.max(6,u),S=T=>{const R=Math.min(Math.abs(T),p*.72);return p-Math.sqrt(Math.max(.01,p*p-R*R))};if(i==="cylinder")return as({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:_,evalCrossSection:()=>({rx:m,rz:m,uOffset:0}),evalTopArch:T=>S(T)*.92,halfOnly:h,lengthSteps:12,radialSteps:36});if(i==="cone"){const T=m*1.7,R=m;return as({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:_,evalCrossSection:x=>{const E=T*(1-x)+R*x;return{rx:E,rz:E,uOffset:0}},evalTopArch:x=>S(x)*.92,halfOnly:h,lengthSteps:14,radialSteps:36})}if(i==="fan"){const T=m*1.95,R=m*2.35,x=Math.min(m*.62,d*.72);return as({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:_,evalCrossSection:E=>{const B=Math.pow(1-en(0,.36,E),2.1),P=en(.45,.96,E),D=m+(T-m)*B+(R-m)*P,N=m+(T-m)*B+(x-m)*P;return{rx:D,rz:N,uOffset:0}},evalTopArch:E=>S(E)*.92,halfOnly:h,lengthSteps:28,radialSteps:40})}if(i==="ybranch"){const T=m*2.15,R=.44,x=_*(R+.06),E=as({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:x,evalCrossSection:V=>{const Y=Math.pow(1-en(0,.72,V),2.1),j=m*1.05+(T-m*1.05)*Y;return{rx:j,rz:j,uOffset:0}},evalTopArch:null,halfOnly:h,lengthSteps:16,radialSteps:36}),B=g.clone().addScaledVector(c,_*(R-.04)),P=_*(1-R+.04)-l*.15,D=Math.min(p*.56,Math.max(m*2.8,5.5)),N=Math.max(.95,m*.78),z=Math.min(N,d*.88),F=[E];for(const V of[-1,1]){const Y=as({baseCenter:B,uAxis:o,dirIn:c,wAxis:f,totalLength:P,evalCrossSection:j=>{const te=en(0,1,j),ae=en(.75,1,j)*.25;return{rx:N*(1.05-.1*j+ae),rz:z*(1-.05*j),uOffset:V*D*te}},evalTopArch:j=>S(j),halfOnly:h,lengthSteps:22,radialSteps:28});F.push(Y)}const U=_i(F);return F.forEach(V=>V.dispose()),U}const y=m*2.35,M=Math.min(m*2.2,p*.68),A=Math.min(m*1.12,d*.94);return as({baseCenter:g,uAxis:o,dirIn:c,wAxis:f,totalLength:_,evalCrossSection:T=>{const R=Math.pow(1-en(0,.44,T),2.35),x=en(.5,.96,T),E=Math.pow(x,1.15),B=m+(y-m)*R+(M-m)*E,P=m+(y-m)*R+(A-m)*E;return{rx:B,rz:P,uOffset:0}},evalTopArch:T=>S(T)*.95,halfOnly:h,lengthSteps:34,radialSteps:44})}function i_(i,e){const{profile:t="comfort",innerDiameterMm:n=18.14,wallThicknessMm:s=2.2,bandWidthMm:r=5.5,bottomTaperPct:a=0,sprueStyle:l="cylinder",sprueDiameterMm:u=2,sprueLengthMm:d=14,patternMode:h="full"}=i;e.computeBoundingBox();const c=h!=="full",o=c?0:.5*(e.boundingBox.min.z+e.boundingBox.max.z),f=t==="tapered"?s*.94:s,m=n/2+f,_=Math.max(1.8,r*(1-cn(a/100,0,.6)));return Ud({style:l,contactPoint:new I(0,-m,o),outDir:new I(0,-1,0),uAxis:new I(1,0,0),wAxis:new I(0,0,1),sprueDiameterMm:u,sprueLengthMm:d,embedMm:Math.min(1.1,f*.56),ringOuterRadiusMm:m,maxBandHalfWidthMm:_*.5,halfOnly:c})}function _i(i){let e=0,t=0;const n=i.map(d=>{const h=d.getAttribute("position"),c=d.getIndex(),o=h.count,f=c?c.count:o;return e+=o,t+=f,{pos:h,idx:c,vCount:o,iCount:f}}),s=new Float32Array(e*3),r=new Uint32Array(t);let a=0,l=0;for(const d of n){if(s.set(d.pos.array,a*3),d.idx){const h=d.idx.array;for(let c=0;c<h.length;c++)r[l+c]=h[c]+a}else for(let h=0;h<d.vCount;h++)r[l+h]=h+a;a+=d.vCount,l+=d.iCount}const u=new xt;return u.setAttribute("position",new Nt(s,3)),u.setIndex(new Nt(r,1)),u.computeVertexNormals(),u}function Nd(i,e,t,n,s,r,a=32){const l=s+r,u=new ul(t,n,l,a,1,!1),d=e.clone().normalize(),h=new On().setFromUnitVectors(new I(0,-1,0),d);u.applyQuaternion(h);const c=i.clone().addScaledVector(d,(s-r)*.5);return u.translate(c.x,c.y,c.z),u}function Od(i,e=1,t={}){const{attachSide:n="-y",sprueStyle:s="cylinder",sprueDiameterMm:r=2,sprueLengthMm:a=14,embedMm:l=1.2,includeVents:u=!1}=t;i.computeBoundingBox();const d=i.boundingBox.clone();d.min.multiplyScalar(e),d.max.multiplyScalar(e);const h=d.getCenter(new I),c=d.getSize(new I),o=Math.max(c.x,c.y,c.z,10),f={"-y":new I(0,-1,0),"+y":new I(0,1,0),"-x":new I(-1,0,0),"+x":new I(1,0,0),"-z":new I(0,0,-1)},m=(f[n]||f["-y"]).clone();let _,g,p,S,y;n==="-y"||n==="+y"?(y=c.y,c.x>=c.z?(_=new I(1,0,0),g=new I(0,0,1),p=c.x,S=c.z):(_=new I(0,0,1),g=new I(1,0,0),p=c.z,S=c.x)):n==="-x"||n==="+x"?(y=c.x,c.y>=c.z?(_=new I(0,1,0),g=new I(0,0,1),p=c.y,S=c.z):(_=new I(0,0,1),g=new I(0,1,0),p=c.z,S=c.y)):(y=c.z,c.x>=c.y?(_=new I(1,0,0),g=new I(0,1,0),p=c.x,S=c.y):(_=new I(0,1,0),g=new I(1,0,0),p=c.y,S=c.x));const M=new An({side:Mt}),A=new lt(i,M);A.scale.setScalar(e),A.updateMatrixWorld(!0);const T=new or,R=D=>{const N=D.clone().normalize(),z=h.clone().addScaledVector(N,o+10);T.set(z,N.clone().negate());const F=T.intersectObject(A,!1);return F.length>0?F[0].point.clone():new I(h.x+N.x*c.x*.5,h.y+N.y*c.y*.5,h.z+N.z*c.z*.5)},x=[],E=R(m),B=Math.max(7,.5*Math.min(p,y));if(x.push(Ud({style:s,contactPoint:E,outDir:m,uAxis:_,wAxis:g,sprueDiameterMm:r,sprueLengthMm:a,embedMm:l,ringOuterRadiusMm:B,maxBandHalfWidthMm:Math.max(1.2,S*.5),halfOnly:!1})),u){const D=m.clone().negate(),N=42*Math.PI/180;for(const z of[-1,1]){const F=D.clone().applyAxisAngle(g,z*N).normalize(),U=R(F);x.push(Nd(U,F,.65,.9,12,.9,20))}}if(M.dispose(),x.length===1)return x[0];const P=_i(x);return x.forEach(D=>D.dispose()),P}function xl(i="-y"){const e={"-y":new I(0,-1,0),"+y":new I(0,1,0),"-x":new I(-1,0,0),"+x":new I(1,0,0),"-z":new I(0,0,-1)},t=e[i]||e["-y"],n=new I(0,0,-1);return new On().setFromUnitVectors(t,n)}function s_(i){const{patternMode:e="full",includeSprue:t=!1,includeVents:n=!1,printOrientation:s="flat",shrinkagePct:r=0}=i,a=cr(r),l=1/(a*a*a),u=a===1?i:{...i,innerDiameterMm:(i.innerDiameterMm??18.14)*a,bandWidthMm:(i.bandWidthMm??5)*a,wallThicknessMm:(i.wallThicknessMm??2.2)*a,comfortFitMm:(i.comfortFitMm??.35)*a,edgeRoundingMm:(i.edgeRoundingMm??.5)*a,signetFaceWidthMm:(i.signetFaceWidthMm??12)*a,signetTopThicknessMm:(i.signetTopThicknessMm??4.2)*a},d=e!=="full",h=n_(u,d),c=[h],o=vs(h);let f=0;if(t){const A=i_(u,h);f+=vs(A),c.push(A)}if(t&&n){h.computeBoundingBox();const A=d?0:.5*(h.boundingBox.min.z+h.boundingBox.max.z),T=new An({side:Mt}),R=new lt(h,T);R.updateMatrixWorld(!0);const x=new or;for(const E of[52,128]){const B=E*Math.PI/180,P=new I(Math.cos(B),Math.sin(B),0),D=new I(P.x*60,P.y*60,Math.max(.5,A));x.set(D,P.clone().negate());const N=x.intersectObject(R,!1),z=N.length?new I(N[0].point.x,N[0].point.y,d?.65:A):new I(P.x*(u.innerDiameterMm/2+u.wallThicknessMm),P.y*(u.innerDiameterMm/2+u.wallThicknessMm),d?.65:A),F=Nd(z,P,.65,.9,11,.9,18);f+=vs(F),c.push(F)}T.dispose()}let m=c.length===1?h:_i(c);c.length>1&&c.forEach(A=>A.dispose()),!d&&s==="upright"&&m.rotateX(Math.PI/2),m.computeBoundingBox();const _=.5*(m.boundingBox.min.x+m.boundingBox.max.x),g=.5*(m.boundingBox.min.y+m.boundingBox.max.y),p=m.boundingBox.min.z;m.translate(-_,-g,-p),m.computeBoundingBox();const S=d?2:1,y=o*S*l,M=f*S*l;if(e==="split_pair"){const T=(m.boundingBox.max.x-m.boundingBox.min.x)*.5+3,R=m.clone();R.translate(-T,0,0);const x=m.clone();x.translate(T,0,0);const E=_i([R,x]);return m.dispose(),R.dispose(),x.dispose(),E.userData.pieceVolumeCm3=y,E.userData.sprueVolumeCm3=M,E}return m.userData.pieceVolumeCm3=y,m.userData.sprueVolumeCm3=M,m}function Ui(i,e,t){return Math.max(e,Math.min(t,i))}function Xc(i,e,t){const n=Ui((t-i)/(e-i),0,1);return n*n*(3-2*n)}const qc=[{id:"coin",name:"Coin / Medallion",description:"Classic circular medallion — timeless for sand textures or stamping."},{id:"oval",name:"Oval Medallion",description:"Elegant vertical oval silhouette with smooth uniform draft."},{id:"teardrop",name:"Teardrop / Pear",description:"Organic tapered teardrop with a sand-friendly rounded tip."},{id:"dogtag",name:"Dog Tag / Bar",description:"Clean rounded rectangle / vertical bar pendant."},{id:"shield",name:"Shield / Crest",description:"Bold heraldic crest silhouette — great for statement castings."},{id:"hexagon",name:"Hexagon",description:"6-sided geometric medallion with softened corners."},{id:"octagon",name:"Octagon",description:"8-sided chamfered geometric medallion."},{id:"diamond",name:"Diamond / Kite",description:"Sharp faceted kite/diamond silhouette with eased points."},{id:"heart",name:"Heart",description:"Softly sculpted heart with castable top cleft and full draft."}],Yc=[{id:"flat_bevel",name:"Flat-Back Beveled",description:"Flat back on Z = 0, drafted sides & beveled top — 1-sided mold, prints support-free."},{id:"flat_dome",name:"Flat-Back Domed",description:"Flat back on Z = 0 with smooth cabochon dome — releases effortlessly from sand."},{id:"coin_rim",name:"Raised Coin Rim",description:"Flat back with drafted outer border rim and gently recessed center field (0% undercuts)."},{id:"double_sided",name:"Double-Sided Pillow",description:"Symmetrical across mid-plane for 2-part cope & drag molds with full draft both ways."}],$c=[{id:"solid_tab",name:"Solid Tab (Drill Later)",description:"Tapered top bail tab with no fragile sand hole — drill cleanly after casting."},{id:"drilled_tab",name:"Tab w/ Drafted Hole",description:"Integrated bail eyelet with a generous drafted through-hole."},{id:"none",name:"No Bail (Plain)",description:"Clean silhouette — drill into top edge or solder a jump ring after casting."}];function Zc(i,e,t=0,n=.04){const s=2*Math.PI/e,r=((i-t)%s+s)%s-s*.5,a=Math.cos(s*.5)/Math.max(.1,Math.cos(r));return 1/Math.pow(Math.pow(1/a,1/(1-n*8))+n*.15,1-n*8)}function r_(i,e,t,n=96){const s=e*.5,r=t*.5,a=[];if(i==="coin"){const l=Math.min(s,r);for(let u=0;u<n;u++){const d=u/n*Math.PI*2;a.push([l*Math.cos(d),l*Math.sin(d)])}return a}if(i==="oval"){for(let l=0;l<n;l++){const u=l/n*Math.PI*2;a.push([s*Math.cos(u),r*Math.sin(u)])}return a}if(i==="dogtag"){const l=Math.min(s,r)*.34,u=Math.max(.5,s-l),d=Math.max(.5,r-l),h=Math.max(6,Math.floor(n/8)),c=Math.max(4,Math.floor(n/8)),o=[{cx:u,cy:d,a0:0,a1:Math.PI*.5},{cx:-u,cy:d,a0:Math.PI*.5,a1:Math.PI},{cx:-u,cy:-d,a0:Math.PI,a1:Math.PI*1.5},{cx:u,cy:-d,a0:Math.PI*1.5,a1:Math.PI*2}];for(let f=0;f<4;f++){const m=o[f],_=o[(f+1)%4];for(let M=0;M<h;M++){const A=m.a0+M/h*(m.a1-m.a0);a.push([m.cx+l*Math.cos(A),m.cy+l*Math.sin(A)])}const g=m.cx+l*Math.cos(m.a1),p=m.cy+l*Math.sin(m.a1),S=_.cx+l*Math.cos(_.a0),y=_.cy+l*Math.sin(_.a0);for(let M=0;M<c;M++){const A=M/c;a.push([g+(S-g)*A,p+(y-p)*A])}}return a}if(i==="teardrop"){for(let u=0;u<n;u++){const d=u/n*Math.PI*2,h=Math.sin(d),c=Math.cos(d),o=.5*(1+h),f=Math.pow(1-.72*Math.pow(o,1.35),.75),m=s*c*(.28+.88*f),_=r*h;a.push([m,_])}let l=0;for(const u of a)l=Math.max(l,Math.abs(u[0]));if(l>1e-4){const u=s/l;for(const d of a)d[0]*=u}return a}if(i==="shield"){for(let u=0;u<n;u++){const d=u/n*Math.PI*2,h=Math.cos(d),c=Math.sin(d);let o,f;if(c>=.42)Math.min(1,Math.abs(h)/Math.max(.01,c*1.12))<.92?(o=s*(h/Math.max(.42,c))*.92,o=Ui(o,-s,s),f=r*(.94+.06*Math.cos(o/s*Math.PI*.5))):(o=Math.sign(h)*s,f=r*.94);else{const m=Ui((.42-c)/1.42,0,1),_=Math.pow(1-Math.pow(m,1.85),.72);o=Math.sign(h)*s*Math.max(0,_)*Math.min(1,Math.abs(h)*1.35+.15*(1-m)),f=r*(.94-1.94*Math.pow(m,.95))}a.push([o,f])}const l=[];for(let u=0;u<n;u++){const d=a[(u-1+n)%n],h=a[u],c=a[(u+1)%n];l.push([.22*d[0]+.56*h[0]+.22*c[0],.22*d[1]+.56*h[1]+.22*c[1]])}return Vs(l,s,r)}if(i==="hexagon"){for(let l=0;l<n;l++){const u=l/n*Math.PI*2,d=Zc(u,6,Math.PI/6,.04);a.push([s*d*Math.cos(u),r*d*Math.sin(u)])}return Vs(a,s,r)}if(i==="octagon"){for(let l=0;l<n;l++){const u=l/n*Math.PI*2,d=Zc(u,8,Math.PI/8,.035);a.push([s*d*Math.cos(u),r*d*Math.sin(u)])}return Vs(a,s,r)}if(i==="diamond"){const l=[[0,r],[-s,r*.14],[0,-r],[s,r*.14]],u=Math.max(8,Math.floor(n/4)),d=[];for(let c=0;c<4;c++){const o=l[c],f=l[(c+1)%4];for(let m=0;m<u;m++){const _=m/u;d.push([o[0]+(f[0]-o[0])*_,o[1]+(f[1]-o[1])*_])}}let h=d;for(let c=0;c<3;c++){const o=[],f=h.length;for(let m=0;m<f;m++){const _=h[(m-1+f)%f],g=h[m],p=h[(m+1)%f];o.push([.25*_[0]+.5*g[0]+.25*p[0],.25*_[1]+.5*g[1]+.25*p[1]])}h=o}return Vs(h,s,r)}if(i==="heart"){for(let l=0;l<n;l++){const u=(1-l/n)*Math.PI*2,d=16*Math.pow(Math.sin(u),3),h=13*Math.cos(u)-4.6*Math.cos(2*u)-1.6*Math.cos(3*u)-.45*Math.cos(4*u);a.push([d,h])}return Vs(a,s,r)}for(let l=0;l<n;l++){const u=l/n*Math.PI*2;a.push([s*Math.cos(u),r*Math.sin(u)])}return a}function Vs(i,e,t){let n=1/0,s=-1/0,r=1/0,a=-1/0;for(const f of i)f[0]<n&&(n=f[0]),f[0]>s&&(s=f[0]),f[1]<r&&(r=f[1]),f[1]>a&&(a=f[1]);const l=.5*(n+s),u=.5*(r+a),d=2*e/Math.max(1e-4,s-n),h=2*t/Math.max(1e-4,a-r),c=i.map(([f,m])=>[(f-l)*d,(m-u)*h]);let o=0;for(let f=0;f<c.length;f++){const m=c[f],_=c[(f+1)%c.length];o+=m[0]*_[1]-_[0]*m[1]}return o<0&&c.reverse(),c}function a_(i,e,t,n){const s=i.length,r=e.length,a=[],l=[];for(let o=0;o<r;o++){const{scale:f,z:m}=e[o];for(let _=0;_<s;_++)a.push(i[_][0]*f,i[_][1]*f,m)}for(let o=0;o<r-1;o++){const f=o*s,m=(o+1)*s;for(let _=0;_<s;_++){const g=(_+1)%s,p=f+_,S=f+g,y=m+g,M=m+_;l.push(p,S,y),l.push(p,y,M)}}const u=a.length/3;a.push(0,0,t);for(let o=0;o<s;o++){const f=(o+1)%s;l.push(u,f,o)}const d=a.length/3;a.push(0,0,n);const h=(r-1)*s;for(let o=0;o<s;o++){const f=(o+1)%s;l.push(d,h+o,h+f)}const c=new xt;return c.setAttribute("position",new mt(a,3)),c.setIndex(l),c.computeVertexNormals(),c}function Wo(i){const{shape:e="coin",profile:t="flat_bevel",widthMm:n=22,heightMm:s=28,thicknessMm:r=3.2,edgeBevelMm:a=.65,draftAngleDeg:l=4}=i,u=r_(e,n,s,96),d=.25*(n+s),h=Math.tan(Ui(l,1,14)*Math.PI/180),c=Ui(a,.12,Math.min(r*.45,d*.35)),o=[];let f=0,m=r;if(t==="flat_dome"){const g=Math.min(.18,r*h/Math.max(2,d));for(let p=0;p<=16;p++){const y=p/16*Math.PI*.5,M=Math.cos(y),A=Math.max(.03,M*(1-g*Math.sin(y)*.45)),T=r*Math.sin(y);p<16&&o.push({scale:A,z:T})}f=0,m=r}else if(t==="double_sided"){const _=r*.5,g=Math.min(.22,_*h/Math.max(2,d)),p=Math.min(.22,c/Math.max(2,d)),S=Math.max(.15,_-c*.7),y=6;for(let M=y;M>=1;M--){const A=M/y,T=Xc(.5,1,A),R=1-g*A-p*(1-Math.sqrt(Math.max(0,1-T*T))),x=_-(S*Math.min(1,A*1.25)+(_-S)*T);o.push({scale:Math.max(.15,R),z:Math.max(0,x)})}o.push({scale:1,z:_});for(let M=1;M<=y;M++){const A=M/y,T=Xc(.5,1,A),R=1-g*A-p*(1-Math.sqrt(Math.max(0,1-T*T))),x=_+(S*Math.min(1,A*1.25)+(_-S)*T);o.push({scale:Math.max(.15,R),z:Math.min(r,x)})}f=0,m=r}else if(t==="coin_rim"){const _=Math.min(.22,r*h/Math.max(2,d)),g=Math.max(.75,1-_-.04),p=Ui(1.8/Math.max(4,d),.1,.22),S=Math.max(.45,g-p),y=Math.min(r*.36,1.15),M=Math.max(1.1,r-y),A=Math.max(.06,y*.75/Math.max(3,d)),T=Math.max(.25,S-A);o.push({scale:1,z:0}),o.push({scale:1-_*.55,z:r*.55}),o.push({scale:1-_*.9,z:r-c*.45}),o.push({scale:g,z:r}),o.push({scale:S,z:r}),o.push({scale:.5*(S+T),z:.5*(r+M)}),o.push({scale:T,z:M}),f=0,m=M}else{const _=Math.max(.3,r-c),g=Math.min(.24,_*h/Math.max(2,d)),p=Math.min(.24,c/Math.max(2,d));o.push({scale:1,z:0}),o.push({scale:1-g*.5,z:_*.5}),o.push({scale:1-g,z:_});const S=5;for(let y=1;y<=S;y++){const A=y/S*Math.PI*.5,T=1-g-p*(1-Math.cos(A)),R=_+c*Math.sin(A);o.push({scale:Math.max(.15,T),z:R})}f=0,m=r}return a_(u,o,f,m)}function o_(i,e){i.computeBoundingBox();const t=i.boundingBox.max.y,n=new An({side:Mt}),s=new lt(i,n);s.updateMatrixWorld(!0);const a=new or(new I(0,t+10,e),new I(0,-1,0)).intersectObject(s,!1);return n.dispose(),a.length>0?a[0].point.y:t}function l_(i,e){const{bailStyle:t="solid_tab",bailHoleDiamMm:n=3.6,bailRotate90:s=!1,thicknessMm:r=3.2,draftAngleDeg:a=4,profile:l="flat_bevel"}=i;if(t==="none")return null;e.computeBoundingBox();const u=e.boundingBox.max.y,d=Math.min(r,Math.max(2,r*.85)),h=l==="double_sided",c=h||s,o=c?.5*(r-d):0,f=r*.5,m=h?r*.5:Math.min(.35,d*.25),_=o_(e,m),g=Math.max(0,u-_),p=z=>(s&&(z.translate(0,0,-f),z.rotateY(Math.PI/2),z.translate(0,0,f),z.computeVertexNormals()),z);if(t==="solid_tab"){const z=Math.max(5.5,n+3.2),F=Math.max(6.2,n+3.8),V=_-2.2,Y=Math.max(_+F*.72,u+F*.52),j=Y-V,te=Wo({shape:"oval",profile:c?"double_sided":"flat_bevel",widthMm:z,heightMm:j,thicknessMm:d,edgeBevelMm:Math.min(.45,d*.2),draftAngleDeg:Math.max(3.5,a)});return te.translate(0,.5*(V+Y),o),p(te)}const S=Math.max(1.3,n*.5),y=Math.max(1.6,n*.48),M=S+y,A=Math.tan(Ui(Math.max(4,a),2,14)*Math.PI/180),T=48,R=[];if(c){const z=d*.5,F=Math.min(z*A,y*.3),U=Math.min(.35,y*.22);R.push([M-F-U*.5,-z]),R.push([M,0]),R.push([M-F-U*.5,z]),R.push([S+F+U*.4,z]),R.push([S,0]),R.push([S+F+U*.4,-z])}else{const z=Math.min(d*A,y*.34),F=Math.min(.35,y*.22);R.push([M,0]),R.push([M-z,d-F]),R.push([M-z-F*.6,d]),R.push([S+z+F*.5,d]),R.push([S+z,d-F]),R.push([S,0])}const x=R.length,E=new Float32Array(T*x*3),B=[];for(let z=0;z<T;z++){const F=z/T*Math.PI*2,U=Math.cos(F),V=Math.sin(F);for(let Y=0;Y<x;Y++){const j=(z*x+Y)*3,[te,ae]=R[Y];E[j]=te*U,E[j+1]=te*V,E[j+2]=ae+(c?d*.5:0)}}for(let z=0;z<T;z++){const F=(z+1)%T;for(let U=0;U<x;U++){const V=(U+1)%x,Y=z*x+U,j=F*x+U,te=F*x+V,ae=z*x+V;B.push(Y,j,te),B.push(Y,te,ae)}}const P=new xt;P.setAttribute("position",new Nt(E,3)),P.setIndex(B);const D=g>.6?Math.max(_+S+y*.45,u+S*.25):_+S+y*.25;if(P.translate(0,D,o),P.computeVertexNormals(),D-M>_-1){const z=_-2.2,F=D-S-y*.2,U=Math.max(2.5,F-z),V=Math.max(3.6,y*2.15),Y=Wo({shape:"dogtag",profile:c?"double_sided":"flat_bevel",widthMm:V,heightMm:U,thicknessMm:d,edgeBevelMm:Math.min(.4,d*.18),draftAngleDeg:Math.max(3.5,a)});Y.translate(0,.5*(z+F),o);const j=_i([P,Y]);return P.dispose(),Y.dispose(),p(j)}return p(P)}function c_(i){const{shrinkagePct:e=0,includeSprue:t=!1,includeVents:n=!1,sprueStyle:s="cylinder",sprueDiameterMm:r=2,sprueLengthMm:a=14,printOrientation:l="flat"}=i,u=cr(e),d=1/(u*u*u),h={...i,widthMm:i.widthMm*u,heightMm:i.heightMm*u,thicknessMm:i.thicknessMm*u,edgeBevelMm:(i.edgeBevelMm??.65)*u,bailHoleDiamMm:(i.bailHoleDiamMm??3.6)*u},c=Wo(h),o=l_(h,c),f=[c];o&&f.push(o);let m=f.length===1?c:_i(f);f.length>1&&f.forEach(M=>M.dispose());const _=vs(m);let g=0;if(t){const M=Od(m,1,{attachSide:"-y",sprueStyle:s,sprueDiameterMm:r,sprueLengthMm:a,embedMm:1.2,includeVents:n});g=vs(M);const A=_i([m,M]);m.dispose(),M.dispose(),m=A}t&&l==="upright"&&m.applyQuaternion(xl("-y")),m.computeBoundingBox();const p=.5*(m.boundingBox.min.x+m.boundingBox.max.x),S=.5*(m.boundingBox.min.y+m.boundingBox.max.y),y=m.boundingBox.min.z;return m.translate(-p,-S,-y),m.computeBoundingBox(),m.computeBoundingSphere(),m.userData.pieceVolumeCm3=_*d,m.userData.sprueVolumeCm3=g*d,m}function us(i,e,t){return Math.max(e,Math.min(t,i))}function Ya(i,e,t){const n=us((t-i)/(e-i),0,1);return n*n*(3-2*n)}function jc(i="z"){return i==="y"?{boreName:"y",boreIdx:1,uIdx:0,vIdx:2,boreVec:new I(0,1,0),uVec:new I(1,0,0),vVec:new I(0,0,1)}:i==="x"?{boreName:"x",boreIdx:0,uIdx:1,vIdx:2,boreVec:new I(1,0,0),uVec:new I(0,1,0),vVec:new I(0,0,1)}:{boreName:"z",boreIdx:2,uIdx:0,vIdx:1,boreVec:new I(0,0,1),uVec:new I(1,0,0),vVec:new I(0,1,0)}}function d_(i,e,t,n,s,r){const a=Math.max(1,Math.ceil(Math.hypot(s-t,r-n)*2));for(let l=0;l<=a;l++){const u=l/a,d=Math.round(t+(s-t)*u),h=Math.round(n+(r-n)*u);for(let c=-1;c<=1;c++){const o=h+c;if(!(o<0||o>=e))for(let f=-1;f<=1;f++){const m=d+f;m>=0&&m<e&&(i[o*e+m]=1)}}}}function ca(i,e="auto"){i.computeBoundingBox();const t=i.boundingBox,n=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z];let s;e==="x"||e==="y"||e==="z"?s=[e]:s=["x","y","z"].sort((p,S)=>{const y={x:0,y:1,z:2};return n[y[p]]-n[y[S]]});const r=i.getAttribute("position"),a=i.getIndex(),l=Math.floor(a?a.count/3:r.count/3),u=(g,p)=>p===0?r.getX(g):p===1?r.getY(g):r.getZ(g);function d(g){const p=jc(g),S=[t.min.x,t.min.y,t.min.z][p.boreIdx],y=[t.max.x,t.max.y,t.max.z][p.boreIdx],M=[t.min.x,t.min.y,t.min.z][p.uIdx],A=[t.max.x,t.max.y,t.max.z][p.uIdx],T=[t.min.x,t.min.y,t.min.z][p.vIdx],R=[t.max.x,t.max.y,t.max.z][p.vIdx],x=y-S,E=A-M,B=R-T,P=.5*(S+y);if(x<.5||E<5||B<5)return null;const D=96,N=2,z=D-N*2-1,F=Math.max(E,B),U=F/z,V=M-.5*(F-E)-N*U,Y=T-.5*(F-B)-N*U,j=ve=>(ve-V)/U,te=ve=>(ve-Y)/U,ae=new Uint8Array(D*D),oe=[P-x*.12,P-x*.06,P,P+x*.06,P+x*.12],Me=oe[0],We=oe[oe.length-1],Ge=[0,0,0],Z=[0,0,0],ne=[0,0,0];for(let ve=0;ve<l;ve++){const ze=a?a.getX(ve*3):ve*3,rt=a?a.getX(ve*3+1):ve*3+1,Tt=a?a.getX(ve*3+2):ve*3+2;ne[0]=u(ze,p.boreIdx),ne[1]=u(rt,p.boreIdx),ne[2]=u(Tt,p.boreIdx);const Ot=Math.min(ne[0],ne[1],ne[2]),jt=Math.max(ne[0],ne[1],ne[2]);if(!(jt<Me||Ot>We)){Ge[0]=u(ze,p.uIdx),Ge[1]=u(rt,p.uIdx),Ge[2]=u(Tt,p.uIdx),Z[0]=u(ze,p.vIdx),Z[1]=u(rt,p.vIdx),Z[2]=u(Tt,p.vIdx);for(const Ct of oe){if(Ot>Ct||jt<Ct)continue;const Et=[],dn=[];for(let pn=0;pn<3;pn++){const un=pn,Kt=(pn+1)%3,xi=ne[un]-Ct,ei=ne[Kt]-Ct;if(xi<=0&&ei>=0||xi>=0&&ei<=0){const Ds=ei-xi;if(Math.abs(Ds)>1e-8){const vi=-xi/Ds;vi>=0&&vi<=1&&(Et.push(Ge[un]+(Ge[Kt]-Ge[un])*vi),dn.push(Z[un]+(Z[Kt]-Z[un])*vi))}}}Et.length>=2&&d_(ae,D,j(Et[0]),te(dn[0]),j(Et[1]),te(dn[1]))}}}const re=new Uint8Array(D*D),Pe=new Int32Array(D*D);let ye=0,Le=0;const et=(ve,ze)=>{const rt=ze*D+ve;!re[rt]&&!ae[rt]&&(re[rt]=1,Pe[Le++]=rt)};for(let ve=0;ve<D;ve++)et(ve,0),et(ve,D-1),et(0,ve),et(D-1,ve);for(;ye<Le;){const ve=Pe[ye++],ze=ve%D,rt=(ve-ze)/D;ze>0&&et(ze-1,rt),ze<D-1&&et(ze+1,rt),rt>0&&et(ze,rt-1),rt<D-1&&et(ze,rt+1)}const Fe=new Int32Array(D*D);let je=[],Ye=0;for(let ve=1;ve<D-1;ve++)for(let ze=1;ze<D-1;ze++){const rt=ve*D+ze;if(re[rt]||ae[rt]||Fe[rt])continue;Ye++;const Tt=[];let Ot=0,jt=0;for(Fe[rt]=Ye,Pe[jt++]=rt;Ot<jt;){const Ct=Pe[Ot++];Tt.push(Ct);const Et=Ct%D,dn=(Ct-Et)/D;for(const[pn,un]of[[Et-1,dn],[Et+1,dn],[Et,dn-1],[Et,dn+1]]){if(pn<=0||pn>=D-1||un<=0||un>=D-1)continue;const Kt=un*D+pn;!re[Kt]&&!ae[Kt]&&!Fe[Kt]&&(Fe[Kt]=Ye,Pe[jt++]=Kt)}}Tt.length>je.length&&(je=Tt)}if(je.length<25)return null;const Ue=[];for(let ve=0;ve<D;ve++)for(let ze=0;ze<D;ze++)ae[ve*D+ze]&&Ue.push([ze,ve]);let at=-1,O=0,gt=0;for(const ve of je){const ze=ve%D,rt=(ve-ze)/D;let Tt=1/0;for(let Ot=0;Ot<Ue.length;Ot++){const jt=ze-Ue[Ot][0],Ct=rt-Ue[Ot][1],Et=jt*jt+Ct*Ct;Et<Tt&&(Tt=Et)}Tt>at&&(at=Tt,O=ze,gt=rt)}const Ke=Math.sqrt(at)*U;if(Ke<3.5)return null;let Je=V+O*U,_e=Y+gt*U;const L=new I,b=[0,0,0];b[p.uIdx]=Je,b[p.vIdx]=_e,b[p.boreIdx]=S-5,L.set(b[0],b[1],b[2]);const H=new An({side:Mt}),Q=new lt(i,H);Q.updateMatrixWorld(!0);const J=new or(L,p.boreVec.clone()).intersectObject(Q,!1);if(H.dispose(),J.length>0)return null;const ge=36,le=new Float64Array(ge).fill(1/0),Ae=new Float64Array(ge),Ie=new Float64Array(ge),ie=Math.max(.4,x*.28);for(let ve=0;ve<r.count;ve++){const ze=u(ve,p.boreIdx);if(Math.abs(ze-P)>ie)continue;const rt=u(ve,p.uIdx),Tt=u(ve,p.vIdx),Ot=Math.hypot(rt-Je,Tt-_e);if(Ot<Ke*.55||Ot>Ke*1.45)continue;const jt=Math.atan2(Tt-_e,rt-Je),Ct=Math.floor((jt+Math.PI)/(2*Math.PI)*ge)%ge;Ot<le[Ct]&&(le[Ct]=Ot,Ae[Ct]=rt,Ie[Ct]=Tt)}const ce=[];let Ee=0,we=0,fe=0;for(let ve=0;ve<ge;ve++)if(Number.isFinite(le[ve])){ce.push(le[ve]);const ze=(ve+ge/2)%ge;Number.isFinite(le[ze])&&(Ee+=.5*(Ae[ve]+Ae[ze]),we+=.5*(Ie[ve]+Ie[ze]),fe++)}fe>=8&&(Je=Ee/fe,_e=we/fe);const ke=[];for(let ve=0;ve<ge;ve++)Number.isFinite(le[ve])&&ke.push(Math.hypot(Ae[ve]-Je,Ie[ve]-_e));ke.sort((ve,ze)=>ve-ze);const G=ke.length>=8?ke[Math.floor(ke.length*.5)]:Ke,ue=je.length*U*U,de=Math.PI*G*G,xe=Math.min(ue,de)/Math.max(ue,de,1e-4),se=new I,K=[0,0,0];K[p.uIdx]=Je,K[p.vIdx]=_e,K[p.boreIdx]=P,se.set(K[0],K[1],K[2]);const be=G*2,Oe=be>=10&&be<=28?1.25:.7,dt=x<=Math.min(E,B)*1.05?1.2:.75,st=xe*Oe*dt*Math.min(1,ce.length/24);return{detected:!0,boreAxis:g,basis:p,center:se,centerU:Je,centerV:_e,midW:P,spanW:x,innerRadiusMm:G,innerDiameterMm:be,circularity:xe,score:st}}let h=null;for(const g of s){const p=d(g);p&&(!h||p.score>h.score)&&(h=p)}if(h)return h;const c=s[0],o=jc(c),f=t.getCenter(new I),m=n[o.boreIdx],_=Math.max(5,Math.min(n[o.uIdx],n[o.vIdx])*.36);return{detected:!1,boreAxis:c,basis:o,center:f,centerU:[f.x,f.y,f.z][o.uIdx],centerV:[f.x,f.y,f.z][o.vIdx],midW:[f.x,f.y,f.z][o.boreIdx],spanW:m,innerRadiusMm:_,innerDiameterMm:_*2,circularity:0,score:0}}function u_(i,e,t={}){const{targetInnerDiamMm:n=e.innerDiameterMm,widthScalePct:s=100,wallDeltaMm:r=0,bottomTaperPct:a=0,comfortFitMm:l=0,draftDeg:u=0,flipTopBottom:d=!1}=t,h=i.clone(),c=h.getAttribute("position"),{basis:o,centerU:f,centerV:m,midW:_,spanW:g,innerRadiusMm:p}=e,S=Math.max(4,n*.5),y=S-p,M=us(s/100,.4,2.5),A=us(a/100,0,.55),T=Math.tan(us(u,0,12)*Math.PI/180),R=Math.max(.5,g*.5),x=d?-1:1;if(Math.abs(y)<1e-4&&Math.abs(M-1)<1e-4&&Math.abs(r)<1e-4&&A<1e-4&&l<1e-4&&T<1e-5)return h.userData.boreCenter=e.center.clone(),h.userData.boreRadius=e.innerRadiusMm,h;const B=[0,0,0];for(let F=0;F<c.count;F++){B[0]=c.getX(F),B[1]=c.getY(F),B[2]=c.getZ(F);const U=B[o.uIdx]-f,V=B[o.vIdx]-m,Y=B[o.boreIdx]-_,j=Math.hypot(U,V),te=j>1e-6?1/j:0,ae=U*te,oe=V*te;let Me=j+y;if(Math.abs(r)>1e-4){const Z=Ya(p+.15,p+1.35,j);Me+=r*Z}let We=Y*M;if(A>1e-4){const Z=.5*(1+oe*x),ne=1-A+A*Math.pow(Z,1.25);We*=ne}const Ge=us(Math.abs(Y)/R,0,1);if(l>1e-4){const Z=Ya(p+1.15,p+.12,j);Me+=l*Math.pow(Ge,2)*Z}if(T>1e-5){const Z=Math.abs(We),ne=Math.min(Z*T,.85),re=Ya(p+.35,p+1.4,j),Pe=1-re;Me+=ne*(.55*Pe-.9*re)}Me=Math.max(.5,Me),B[o.uIdx]=f+Me*ae,B[o.vIdx]=m+Me*oe,B[o.boreIdx]=_+We,c.setXYZ(F,B[0],B[1],B[2])}c.needsUpdate=!0,h.computeBoundingBox();const P=h.boundingBox,D=.5*(P.min.x+P.max.x),N=.5*(P.min.y+P.max.y),z=P.min.z;return h.translate(-D,-N,-z),h.computeBoundingBox(),h.computeBoundingSphere(),h.computeVertexNormals(),h.userData.boreCenter=new I(e.center.x-D,e.center.y-N,e.center.z-z),h.userData.boreRadius=S,h}function da(i,e){i.computeBoundingBox();const t=i.boundingBox,n=i.getAttribute("position"),s=c=>{const o=Math.abs(c.x),f=Math.abs(c.y),m=Math.abs(c.z);return m>=o&&m>=f?c.z>=0?"+Z":"-Z":f>=o&&f>=m?c.y>=0?"+Y":"-Y":c.x>=0?"+X":"-X"};if(e&&e.detected){const{basis:c,centerU:o,centerV:f}=e,m=36,_=new Float64Array(m).fill(0),g=[0,0,0];for(let M=0;M<n.count;M++){g[0]=n.getX(M),g[1]=n.getY(M),g[2]=n.getZ(M);const A=g[c.uIdx]-o,T=g[c.vIdx]-f,R=Math.hypot(A,T),x=Math.atan2(T,A),E=Math.floor((x+Math.PI)/(2*Math.PI)*m)%m;R>_[E]&&(_[E]=R)}const p=[];let S=0,y=0;for(let M=0;M<m;M++)_[M]>0&&(p.push(_[M]),_[M]>y&&(y=_[M],S=M));if(p.length>=12){p.sort((T,R)=>T-R);const M=p[Math.floor(p.length*.4)],A=y-M;if(A>=6.8){const T=(S+.5)/m*2*Math.PI-Math.PI,R=Math.cos(T),x=Math.sin(T),E=M+Math.max(2,A*.25),B=M+A*.72;let P=1/0,D=-1/0,N=0;for(let F=0;F<n.count;F++){g[0]=n.getX(F),g[1]=n.getY(F),g[2]=n.getZ(F);const U=g[c.uIdx]-o,V=g[c.vIdx]-f,Y=U*R+V*x;if(Y>=E&&Y<=B){const j=-U*x+V*R;j<P&&(P=j),j>D&&(D=j),N++}}const z=N>=6?D-P:1/0;if(N>=6&&z<M*1.55){const F=new I().addScaledVector(c.uVec,R).addScaledVector(c.vVec,x).normalize();return{detected:!0,lengthMm:A,side:s(F),reason:`Stalk extending ~${A.toFixed(1)} mm on ${s(F)}`}}}}return{detected:!1,lengthMm:0,side:null,reason:null}}const r=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z],a=[0,1,2].sort((c,o)=>r[o]-r[c]),l=a[0],u=a[1],d=r[l],h=r[u];if(d>=26&&h>=10){const o=[t.min.x,t.min.y,t.min.z][l],f=new Float64Array(24).fill(1/0),m=new Float64Array(24).fill(-1/0),_=[0,0,0];for(let A=0;A<n.count;A++){_[0]=n.getX(A),_[1]=n.getY(A),_[2]=n.getZ(A);const T=us(Math.floor((_[l]-o)/d*24),0,23),R=_[u];R<f[T]&&(f[T]=R),R>m[T]&&(m[T]=R)}const g=Array.from({length:24},(A,T)=>Number.isFinite(f[T])?m[T]-f[T]:0),p=d/24,S=A=>{const T=Math.floor(12),R=[];for(let U=0;U<T;U++){const V=A?U:23-U;R.push(g[V])}const x=R[0],E=R[1];let B=-1,P=1/0;for(let U=2;U<Math.min(R.length,10);U++){const V=R[U];V>.5&&V<P&&(P=V,B=U)}let D=0,N=0;for(let U=0;U<R.length;U++){const V=R[U];if(V<h*.45&&V>.5)N++,D=U+1;else if(U<=4&&V<h*.72)D=U+1;else break}const z=D*p;if(B>=2&&P<h*.44&&x>=E*.92&&x>P*1.18&&z>=8.5&&N>=2||z>=11.5&&N>=5){const U=new I;return U.setComponent(l,A?-1:1),{detected:!0,lengthMm:z,side:s(U),reason:`Stalk extending ~${z.toFixed(1)} mm on ${s(U)}`}}return null},y=S(!0);if(y)return y;const M=S(!1);if(M)return M}return{detected:!1,lengthMm:0,side:null,reason:null}}class h_ extends fl{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new Lh(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{t(r.parse(l))}catch(u){s?s(u):console.error(u),r.manager.itemError(e)}},n,s)}parse(e){function t(d){const h=new DataView(d),c=32/8*3+32/8*3*3+16/8,o=h.getUint32(80,!0);if(80+32/8+o*c===h.byteLength)return!0;const m=[115,111,108,105,100];for(let _=0;_<5;_++)if(n(m,h,_))return!1;return!0}function n(d,h,c){for(let o=0,f=d.length;o<f;o++)if(d[o]!==h.getUint8(c+o))return!1;return!0}function s(d){const h=new DataView(d),c=h.getUint32(80,!0);let o,f,m,_=!1,g,p,S,y,M;for(let P=0;P<70;P++)h.getUint32(P,!1)==1129270351&&h.getUint8(P+4)==82&&h.getUint8(P+5)==61&&(_=!0,g=new Float32Array(c*3*3),p=h.getUint8(P+6)/255,S=h.getUint8(P+7)/255,y=h.getUint8(P+8)/255,M=h.getUint8(P+9)/255);const A=84,T=50,R=new xt,x=new Float32Array(c*3*3),E=new Float32Array(c*3*3),B=new Ze;for(let P=0;P<c;P++){const D=A+P*T,N=h.getFloat32(D,!0),z=h.getFloat32(D+4,!0),F=h.getFloat32(D+8,!0);if(_){const U=h.getUint16(D+48,!0);(U&32768)===0?(o=(U&31)/31,f=(U>>5&31)/31,m=(U>>10&31)/31):(o=p,f=S,m=y)}for(let U=1;U<=3;U++){const V=D+U*12,Y=P*3*3+(U-1)*3;x[Y]=h.getFloat32(V,!0),x[Y+1]=h.getFloat32(V+4,!0),x[Y+2]=h.getFloat32(V+8,!0),E[Y]=N,E[Y+1]=z,E[Y+2]=F,_&&(B.setRGB(o,f,m,an),g[Y]=B.r,g[Y+1]=B.g,g[Y+2]=B.b)}}return R.setAttribute("position",new Nt(x,3)),R.setAttribute("normal",new Nt(E,3)),_&&(R.setAttribute("color",new Nt(g,3)),R.hasColors=!0,R.alpha=M),R}function r(d){const h=new xt,c=/solid([\s\S]*?)endsolid/g,o=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/;let m=0;const _=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+_+_+_,"g"),p=new RegExp("normal"+_+_+_,"g"),S=[],y=[],M=[],A=new I;let T,R=0,x=0,E=0;for(;(T=c.exec(d))!==null;){x=E;const B=T[0],P=(T=f.exec(B))!==null?T[1]:"";for(M.push(P);(T=o.exec(B))!==null;){let z=0,F=0;const U=T[0];for(;(T=p.exec(U))!==null;)A.x=parseFloat(T[1]),A.y=parseFloat(T[2]),A.z=parseFloat(T[3]),F++;for(;(T=g.exec(U))!==null;)S.push(parseFloat(T[1]),parseFloat(T[2]),parseFloat(T[3])),y.push(A.x,A.y,A.z),z++,E++;F!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),z!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}const D=x,N=E-x;h.userData.groupNames=M,h.addGroup(D,N,R),R++}return h.setAttribute("position",new mt(S,3)),h.setAttribute("normal",new mt(y,3)),h}function a(d){return typeof d!="string"?new TextDecoder().decode(d):d}function l(d){if(typeof d=="string"){const h=new Uint8Array(d.length);for(let c=0;c<d.length;c++)h[c]=d.charCodeAt(c)&255;return h.buffer||h}else return d}const u=l(e);return t(u)?s(u):r(a(e))}}const f_=new h_;function p_(i){const e=f_.parse(i);e.computeBoundingBox();const t=e.boundingBox,n=.5*(t.min.x+t.max.x),s=.5*(t.min.y+t.max.y),r=t.min.z;return e.translate(-n,-s,-r),e.computeBoundingBox(),e.computeBoundingSphere(),e.getAttribute("normal")||e.computeVertexNormals(),e}function m_(i,e=1){const t=i.getAttribute("position"),n=i.getIndex(),s=n?n.count/3:t.count/3,r=new I,a=new I,l=new I,u=new I,d=new I;let h=0,c=0;for(let S=0;S<s;S++){const y=n?n.getX(S*3):S*3,M=n?n.getX(S*3+1):S*3+1,A=n?n.getX(S*3+2):S*3+2;r.fromBufferAttribute(t,y).multiplyScalar(e),a.fromBufferAttribute(t,M).multiplyScalar(e),l.fromBufferAttribute(t,A).multiplyScalar(e),u.crossVectors(a,l),h+=r.dot(u)/6,d.subVectors(a,r),u.subVectors(l,r),c+=.5*d.cross(u).length()}i.computeBoundingBox();const o=i.boundingBox,f=(o.max.x-o.min.x)*e,m=(o.max.y-o.min.y)*e,_=(o.max.z-o.min.z)*e,g=Math.abs(h),p=g/1e3;return{triangleCount:Math.round(s),signedVolumeMm3:h,volumeMm3:g,volumeCm3:p,surfaceAreaMm2:c,sizeX:f,sizeY:m,sizeZ:_,invertedNormals:h<0}}function Xo(i,e={}){const{pullAxis:t="z",partingCoord:n=null,singleSided:s=!1,toleranceDeg:r=1.2}=e;i.computeBoundingBox();const a=i.boundingBox,l=t==="x"?0:t==="y"?1:2,u=[a.min.x,a.min.y,a.min.z][l],d=[a.max.x,a.max.y,a.max.z][l],h=n!==null?n:s?u:.5*(u+d),c=i.getAttribute("position"),o=i.getIndex(),f=Math.floor(o?o.count/3:c.count/3),m=new I,_=new I,g=new I,p=new I,S=new I,y=new I,M=-Math.sin(r*Math.PI/180),A=Math.sin(r*Math.PI/180);let T=0,R=0,x=0;for(let E=0;E<f;E++){const B=o?o.getX(E*3):E*3,P=o?o.getX(E*3+1):E*3+1,D=o?o.getX(E*3+2):E*3+2;m.fromBufferAttribute(c,B),_.fromBufferAttribute(c,P),g.fromBufferAttribute(c,D),p.subVectors(_,m),S.subVectors(g,m),y.crossVectors(p,S);const N=.5*y.length();if(N<1e-8)continue;y.normalize();const z=l===0?(m.x+_.x+g.x)/3:l===1?(m.y+_.y+g.y)/3:(m.z+_.z+g.z)/3;if(Math.abs(z-h)<.08)continue;const F=s||z>=h?1:-1,V=(l===0?y.x:l===1?y.y:y.z)*F;T+=N,V<M?R+=N:V<A&&(x+=N)}return{undercutPct:T>0?R/T*100:0,verticalPct:T>0?x/T*100:0,cleanRelease:T>0?R/T<.005:!0}}function hs(i,e={}){const{scale:t=1,headerText:n="Ring Foundry Studio - Sand Casting Pattern (mm)"}=e,s=i.getAttribute("position"),r=i.getIndex(),a=Math.floor(r?r.count/3:s.count/3);i.computeBoundingBox();const l=-i.boundingBox.min.z*t,u=84+a*50,d=new ArrayBuffer(u),h=new DataView(d),o=new TextEncoder().encode(n.slice(0,79));for(let M=0;M<80;M++)h.setUint8(M,M<o.length?o[M]:32);h.setUint32(80,a,!0);const f=new I,m=new I,_=new I,g=new I,p=new I,S=new I;let y=84;for(let M=0;M<a;M++){const A=r?r.getX(M*3):M*3,T=r?r.getX(M*3+1):M*3+1,R=r?r.getX(M*3+2):M*3+2;f.fromBufferAttribute(s,A).multiplyScalar(t),m.fromBufferAttribute(s,T).multiplyScalar(t),_.fromBufferAttribute(s,R).multiplyScalar(t),f.z+=l,m.z+=l,_.z+=l,g.subVectors(m,f),p.subVectors(_,f),S.crossVectors(g,p),S.lengthSq()>1e-18?S.normalize():S.set(0,0,1),h.setFloat32(y,S.x,!0),y+=4,h.setFloat32(y,S.y,!0),y+=4,h.setFloat32(y,S.z,!0),y+=4,h.setFloat32(y,f.x,!0),y+=4,h.setFloat32(y,f.y,!0),y+=4,h.setFloat32(y,f.z,!0),y+=4,h.setFloat32(y,m.x,!0),y+=4,h.setFloat32(y,m.y,!0),y+=4,h.setFloat32(y,m.z,!0),y+=4,h.setFloat32(y,_.x,!0),y+=4,h.setFloat32(y,_.y,!0),y+=4,h.setFloat32(y,_.z,!0),y+=4,h.setUint16(y,0,!0),y+=2}return d}function Nr(i,e){const t=new Blob([i],{type:"application/octet-stream"}),n=URL.createObjectURL(t),s=document.createElement("a");s.href=n,s.download=e,document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(()=>URL.revokeObjectURL(n),1500)}function g_({pullAxis:i=new I(0,0,1),partingPlaneCoord:e=0,minDraftDeg:t=1.5,clippingPlanes:n=[]}={}){return new Cn({clipping:!0,clippingPlanes:n,side:Mt,uniforms:{uPullAxis:{value:i.clone().normalize()},uPartingCoord:{value:e},uMinSin:{value:Math.sin(t*Math.PI/180)},uLightDir1:{value:new I(.55,.75,.35).normalize()},uLightDir2:{value:new I(-.6,-.3,.7).normalize()}},vertexShader:`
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
    `})}const Ai={bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5},os={widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4},Bd={bell:"Flared trumpet pouring cup, waisted neck, and curved oval gate hugging the shank (matches jeweler casting sprues).",cone:"Classic straight conical taper from pouring cup to ring shank — fast and simple to pack.",fan:"Thin wide fishtail ribbon gate — feeds wide bands evenly and files off cleanly.",ybranch:"Shared pouring cup splitting into two angled feeder arms — great for heavy signet rings.",cylinder:"Non-tapered solid straight cylinder sprue — uniform diameter end-to-end for custom gating or resin/wax treeing."},w={mode:"creator",creator:{useCustomDiameter:!1,usSize:9,customDiameterMm:18.95,alloyId:"silver925",shrinkagePct:1.8,profile:"comfort",bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5,signetShape:"oval",signetFaceWidthMm:12,signetTopThicknessMm:4.4,patternMode:"full",printOrientation:"flat",includeSprue:!1,includeVents:!1,sprueStyle:"cylinder",sprueDiameterMm:2,sprueLengthMm:14},pendant:{shape:"coin",profile:"flat_bevel",bailStyle:"solid_tab",bailHoleDiamMm:3.6,bailRotate90:!1,widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4,alloyId:"silver925",shrinkagePct:1.8,includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueDiameterMm:2,sprueLengthMm:14,printOrientation:"flat",includeVents:!1},flask:{shape:"rect",lengthIn:4.25,widthIn:2.75,diameterIn:2.5,rotated:!1,safeMarginMm:12,showFlask:!0},viewer:{files:[],activeFileId:null,scaleMode:"deform",scaleFactor:1,deform:{forcedBoreAxis:"auto",showBoreGuide:!0,sizeTouched:!1,targetUsSize:9,shrinkPct:0,widthScalePct:100,wallDeltaMm:0,bottomTaperPct:0,flipTopBottom:!1,comfortFitMm:0,draftDeg:0},includeSprue:!1,overrideSprueLock:!1,sprueStyle:"cylinder",sprueSide:"-y",sprueDiameterMm:2,sprueLengthMm:14,sprueEmbedMm:1.2,standOnSprueBase:!0,includeVents:!1,clipAxis:"off",clipFraction:.5,caliperActive:!1,caliperPoints:[],lastCaliperMm:null},viewport:{materialPreset:"flat",pullAxis:"z",wireframe:!1,showPartingPlane:!1,showGrid:!0}},k=i=>document.getElementById(i),v={workspace:k("workspace"),mobileExpand3dBtn:k("mobile-expand-3d-btn"),mobileDrawerTabs:k("mobile-drawer-tabs"),tabCreator:k("tab-creator"),tabPendant:k("tab-pendant"),tabViewer:k("tab-viewer"),loadedCountBadge:k("loaded-count-badge"),panelCreator:k("panel-creator"),panelPendant:k("panel-pendant"),panelViewer:k("panel-viewer"),globalStlInput:k("global-stl-input"),viewerStlInput:k("viewer-stl-input"),emptyStlInput:k("empty-stl-input"),headerExportBtn:k("header-export-btn"),noSprueModal:k("nosprue-modal"),noSprueAddBtn:k("nosprue-add-btn"),noSprueExportAnywayBtn:k("nosprue-export-anyway-btn"),noSprueCancelBtn:k("nosprue-cancel-btn"),channelSwitchModal:k("channel-switch-modal"),channelCancelBtn:k("channel-cancel-btn"),customDiamToggle:k("custom-diam-toggle"),usSizeControls:k("us-size-controls"),customDiamControls:k("custom-diam-controls"),usSizeSlider:k("us-size-slider"),usSizeReadout:k("us-size-readout"),customDiamInput:k("custom-diam-input"),convDiam:k("conv-diam"),convEu:k("conv-eu"),convUk:k("conv-uk"),printedDiamBadge:k("printed-diam-badge"),alloyPreset:k("alloy-preset"),shrinkageSlider:k("shrinkage-slider"),shrinkageReadout:k("shrinkage-readout"),alloyNote:k("alloy-note"),profileGrid:k("profile-grid"),profileDesc:k("profile-desc"),signetOptions:k("signet-options"),signetShapeGrid:k("signet-shape-grid"),signetShapeDesc:k("signet-shape-desc"),signetFaceWidth:k("signet-face-width"),signetFaceWidthVal:k("signet-face-width-val"),signetTopThick:k("signet-top-thick"),signetTopThickVal:k("signet-top-thick-val"),bandWidth:k("band-width"),bandWidthVal:k("band-width-val"),bottomTaper:k("bottom-taper"),bottomTaperVal:k("bottom-taper-val"),wallThick:k("wall-thick"),wallThickVal:k("wall-thick-val"),thinWallWarn:k("thin-wall-warn"),comfortFit:k("comfort-fit"),comfortFitVal:k("comfort-fit-val"),edgeRound:k("edge-round"),edgeRoundVal:k("edge-round-val"),draftAngle:k("draft-angle"),draftAngleVal:k("draft-angle-val"),resetDimsBtn:k("reset-dims-btn"),patternModeGroup:k("pattern-mode-group"),splitModeHint:k("split-mode-hint"),orientationGroup:k("orientation-group"),orientationHint:k("orientation-hint"),includeSprue:k("include-sprue"),includeVents:k("include-vents"),sprueOptions:k("sprue-options"),creatorSprueStyle:k("creator-sprue-style"),creatorSprueDesc:k("creator-sprue-desc"),sprueDiam:k("sprue-diam"),sprueDiamVal:k("sprue-diam-val"),sprueLen:k("sprue-len"),sprueLenVal:k("sprue-len-val"),creatorExportBtn:k("creator-export-btn"),sendToViewerBtn:k("send-to-viewer-btn"),exportFilenamePreview:k("export-filename-preview"),pendantShapeGrid:k("pendant-shape-grid"),pendantShapeDesc:k("pendant-shape-desc"),pendantProfileGrid:k("pendant-profile-grid"),pendantProfileDesc:k("pendant-profile-desc"),pendantBailGroup:k("pendant-bail-group"),pendantBailDesc:k("pendant-bail-desc"),pendantBailSizeWrap:k("pendant-bail-size-wrap"),pendantBailHole:k("pendant-bail-hole"),pendantBailHoleVal:k("pendant-bail-hole-val"),pendantBailRotate90:k("pendant-bail-rotate90"),pendantResetDimsBtn:k("pendant-reset-dims-btn"),pendantWidth:k("pendant-width"),pendantWidthVal:k("pendant-width-val"),pendantHeight:k("pendant-height"),pendantHeightVal:k("pendant-height-val"),pendantThick:k("pendant-thick"),pendantThickVal:k("pendant-thick-val"),pendantThinWarn:k("pendant-thin-warn"),pendantBevel:k("pendant-bevel"),pendantBevelVal:k("pendant-bevel-val"),pendantDraft:k("pendant-draft"),pendantDraftVal:k("pendant-draft-val"),pendantAlloyPreset:k("pendant-alloy-preset"),pendantShrinkSlider:k("pendant-shrink-slider"),pendantShrinkVal:k("pendant-shrink-val"),pendantIncludeSprue:k("pendant-include-sprue"),pendantSprueOptions:k("pendant-sprue-options"),pendantSprueStyle:k("pendant-sprue-style"),pendantSprueDiam:k("pendant-sprue-diam"),pendantSprueDiamVal:k("pendant-sprue-diam-val"),pendantSprueLen:k("pendant-sprue-len"),pendantSprueLenVal:k("pendant-sprue-len-val"),pendantSprueUpright:k("pendant-sprue-upright"),pendantIncludeVents:k("pendant-include-vents"),pendantExportBtn:k("pendant-export-btn"),pendantToViewerBtn:k("pendant-to-viewer-btn"),pendantFilenamePreview:k("pendant-filename-preview"),stlDropBox:k("stl-drop-box"),stlFileList:k("stl-file-list"),caliperToggleBtn:k("caliper-toggle-btn"),caliperResult:k("caliper-result"),caliperDistMm:k("caliper-dist-mm"),caliperUsSize:k("caliper-us-size"),caliperClearBtn:k("caliper-clear-btn"),caliperBanner:k("caliper-banner"),clipAxisGroup:k("clip-axis-group"),clipSliderWrap:k("clip-slider-wrap"),clipSlider:k("clip-slider"),clipVal:k("clip-val"),viewerRotateGroup:k("viewer-rotate-group"),viewerLayFlatBtn:k("viewer-lay-flat-btn"),viewerStandUpBtn:k("viewer-stand-up-btn"),viewerResetAdjBtn:k("viewer-reset-adj-btn"),scaleModeGroup:k("scale-mode-group"),scaleDeformPanel:k("scale-deform-panel"),scalePercentPanel:k("scale-percent-panel"),boreDetectedVal:k("bore-detected-val"),boreAxisGroup:k("bore-axis-group"),showBoreGuide:k("show-bore-guide"),deformUsSize:k("deform-us-size"),deformUsVal:k("deform-us-val"),deformShrinkPct:k("deform-shrink-pct"),deformShrinkVal:k("deform-shrink-val"),deformWidthPct:k("deform-width-pct"),deformWidthVal:k("deform-width-val"),deformWallMm:k("deform-wall-mm"),deformWallVal:k("deform-wall-val"),deformTaperPct:k("deform-taper-pct"),deformTaperVal:k("deform-taper-val"),deformFlipTop:k("deform-flip-top"),deformComfortMm:k("deform-comfort-mm"),deformComfortVal:k("deform-comfort-val"),deformDraftDeg:k("deform-draft-deg"),deformDraftVal:k("deform-draft-val"),viewerScaleSlider:k("viewer-scale-slider"),viewerScaleVal:k("viewer-scale-val"),viewerSprueDetectedBanner:k("viewer-sprue-detected-banner"),viewerSprueDetectedMsg:k("viewer-sprue-detected-msg"),viewerSprueOverride:k("viewer-sprue-override"),viewerSprueToggleRow:k("viewer-sprue-toggle-row"),viewerIncludeSprue:k("viewer-include-sprue"),viewerSprueOptions:k("viewer-sprue-options"),viewerSprueStyle:k("viewer-sprue-style"),viewerSprueDesc:k("viewer-sprue-desc"),viewerSprueSideGroup:k("viewer-sprue-side-group"),viewerSprueDiam:k("viewer-sprue-diam"),viewerSprueDiamVal:k("viewer-sprue-diam-val"),viewerSprueLen:k("viewer-sprue-len"),viewerSprueLenVal:k("viewer-sprue-len-val"),viewerSprueEmbed:k("viewer-sprue-embed"),viewerSprueEmbedVal:k("viewer-sprue-embed-val"),viewerStandOnSprue:k("viewer-stand-on-sprue"),viewerIncludeVents:k("viewer-include-vents"),viewerExportBtn:k("viewer-export-btn"),viewportWrap:k("viewport-wrap"),viewport:k("viewport"),navLegend:k("nav-legend"),navLegendText:k("nav-legend-text"),navLegendClose:k("nav-legend-close"),qnavZoomIn:k("qnav-zoom-in"),qnavZoomOut:k("qnav-zoom-out"),qnavCenter:k("qnav-center"),qnavSpin:k("qnav-spin"),qnavHelp:k("qnav-help"),dragOverlay:k("drag-overlay"),draftLegend:k("draft-legend"),pullAxisGroup:k("pull-axis-group"),viewerEmptyState:k("viewer-empty-state"),loadPatternIntoViewer:k("load-pattern-into-viewer"),materialGroup:k("material-group"),toggleWireframe:k("toggle-wireframe"),toggleParting:k("toggle-parting"),toggleFlask:k("toggle-flask"),toggleGrid:k("toggle-grid"),cameraGroup:k("camera-group"),flaskFitBadge:k("flask-fit-badge"),flaskShapeGroup:k("flask-shape-group"),flaskRectInputs:k("flask-rect-inputs"),flaskRoundInputs:k("flask-round-inputs"),flaskLenIn:k("flask-len-in"),flaskWidIn:k("flask-wid-in"),flaskDiamIn:k("flask-diam-in"),flaskDiamMmVal:k("flask-diam-mm-val"),flaskMmReadout:k("flask-mm-readout"),flaskRotateBtn:k("flask-rotate-btn"),activeSourceBadge:k("active-source-badge"),statX:k("stat-x"),statY:k("stat-y"),statZ:k("stat-z"),statVol:k("stat-vol"),statTris:k("stat-tris"),statNormals:k("stat-normals"),weightNote:k("weight-note"),weightPieceCol:k("weight-piece-col"),weightTbody:k("weight-tbody"),foundryChecklist:k("foundry-checklist")},fn=new xd,Ut=new on(40,1,.1,2e3);Ut.position.set(34,30,38);const Zt=new F0({antialias:!0,alpha:!0});Zt.setPixelRatio(Math.min(window.devicePixelRatio,2));Zt.toneMapping=Zo;Zt.toneMappingExposure=1.15;Zt.localClippingEnabled=!0;v.viewport.appendChild(Zt.domElement);const __=new Vo(Zt),Kc=__.fromScene(new Z0,.04).texture;fn.environment=null;const Wr=new Ih(14477045,2501690,.45);fn.add(Wr);const js=new gl(16774890,1.85);js.position.set(45,70,50);fn.add(js);const Ks=new gl(12177653,.85);Ks.position.set(-55,25,-40);fn.add(Ks);const Js=new gl(16172924,.65);Js.position.set(0,-35,-50);fn.add(Js);const vl=()=>window.matchMedia("(max-width: 900px)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0,Qe=new N0(Ut,Zt.domElement);Qe.enableDamping=!0;Qe.dampingFactor=.08;Qe.rotateSpeed=vl()?.72:.9;Qe.zoomSpeed=.95;Qe.panSpeed=.85;Qe.enablePan=!vl();Qe.zoomToCursor=!1;Qe.minDistance=8;Qe.maxDistance=400;Qe.autoRotate=!1;Qe.autoRotateSpeed=2;Qe.touches={ONE:hi.ROTATE,TWO:hi.DOLLY_PAN};Qe.target.set(0,3,0);let Qr=!1;function Ys(){const i=w.viewport.materialPreset==="draft",e=!Qr&&!i,t=vl();Qe.enablePan=!t,Qe.rotateSpeed=t?.72:.9,v.navLegend.classList.toggle("hidden",!e),v.qnavHelp.classList.toggle("hidden",!Qr||i),v.navLegendText.textContent=t?"1-finger: Rotate · 2-finger pinch: Zoom · Double-tap: Center":"Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Double-click: Center"}const Ml=new Zn,x_=new Ad(140,14,4937064,2633533),kd=new Ad(140,140,2106931,1843242);kd.position.y=-.02;Ml.add(x_,kd);fn.add(Ml);const Ps=new Zn;Ps.rotation.x=-Math.PI/2;fn.add(Ps);const vn=new Zn;Ps.add(vn);function Xr(){var h,c;for(;vn.children.length;){const o=vn.children.pop();(h=o.geometry)==null||h.dispose(),(c=o.material)==null||c.dispose()}vn.visible=w.flask.showFlask;const i=w.flask.safeMarginMm,e=w.flask.shape==="round";if(v.flaskRectInputs.classList.toggle("hidden",e),v.flaskRoundInputs.classList.toggle("hidden",!e),v.flaskRotateBtn.classList.toggle("hidden",e),e){const o=Math.max(25,(Number(w.flask.diameterIn)||2.5)*25.4),f=o*.5,m=Math.max(4,f-i),_=(p,S,y,M=!1)=>{const T=[];for(let B=0;B<=96;B++){const P=B/96*Math.PI*2;T.push(new I(Math.cos(P)*p,Math.sin(P)*p,S))}const R=new xt().setFromPoints(T),x=M?new oc({color:y,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Oi({color:y,transparent:!0,opacity:.92}),E=new ir(R,x);return M&&E.computeLineDistances(),E};vn.add(_(f,.12,15051084,!1)),vn.add(_(m,.14,3458939,!0));const g=new lt(new dl(m,72),new An({color:3458939,transparent:!0,opacity:.04,side:Mt,depthWrite:!1}));g.position.z=.06,vn.add(g),v.flaskDiamMmVal.textContent=`${o.toFixed(1)} mm`,v.flaskMmReadout.textContent=`Ø ${o.toFixed(1)} mm (safe Ø ${(m*2).toFixed(1)} mm)`;return}const t=Math.max(25,(Number(w.flask.lengthIn)||4.25)*25.4),n=Math.max(25,(Number(w.flask.widthIn)||2.75)*25.4),s=w.flask.rotated?t:n,r=w.flask.rotated?n:t,a=(o,f,m,_,g=!1)=>{const p=o*.5,S=f*.5,y=[new I(-p,-S,m),new I(p,-S,m),new I(p,S,m),new I(-p,S,m),new I(-p,-S,m)],M=new xt().setFromPoints(y),A=g?new oc({color:_,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Oi({color:_,transparent:!0,opacity:.92}),T=new ir(M,A);return g&&T.computeLineDistances(),T};vn.add(a(s,r,.12,15051084,!1));const l=Math.max(4,s-i*2),u=Math.max(4,r-i*2);vn.add(a(l,u,.14,3458939,!0));const d=new lt(new Cs(l,u),new An({color:3458939,transparent:!0,opacity:.04,side:Mt,depthWrite:!1}));d.position.z=.06,vn.add(d),v.flaskMmReadout.textContent=`${s.toFixed(1)} × ${r.toFixed(1)} mm (${i} mm safe wall)`}const Qt=new Zn;Ps.add(Qt);const Or=new Xn(new I(0,-1,0),1e3),ui=[],v_=new Cs(60,60),M_=new An({color:15051084,transparent:!0,opacity:.16,side:Mt,depthWrite:!1}),Mn=new lt(v_,M_);Mn.visible=!1;Ps.add(Mn);const rr=new Zn;fn.add(rr);const Jc={flat:new qn({color:13358046,metalness:.08,roughness:.62,flatShading:!0,side:Mt}),satin:new qn({color:15002095,metalness:.82,roughness:.36,envMapIntensity:.38,side:Mt}),silver:new qn({color:15265008,metalness:.94,roughness:.17,side:Mt}),gold:new qn({color:15713115,metalness:.95,roughness:.16,side:Mt}),bronze:new qn({color:13207630,metalness:.91,roughness:.23,side:Mt}),pla:new qn({color:5215689,metalness:.06,roughness:.52,side:Mt})},ea=g_({pullAxis:new I(0,0,1),partingPlaneCoord:0,minDraftDeg:1.5});let Ms=null,pi=null,fs=null,Yn=null,Ht=null,bn=null,ci=null,Sn=null;const cs=new qn({color:15047500,metalness:.72,roughness:.28,side:Mt});function S_(i){i==="flat"||i==="pla"?(fn.environment=null,Wr.intensity=.45,js.intensity=1.85,Ks.intensity=.85,Js.intensity=.65):i==="satin"?(fn.environment=Kc,Wr.intensity=.25,js.intensity=1.35,Ks.intensity=.55,Js.intensity=.45):(fn.environment=Kc,Wr.intensity=0,js.intensity=1.35,Ks.intensity=.55,Js.intensity=.45);const e=i==="flat";cs.flatShading!==e&&(cs.flatShading=e,cs.metalness=e?.12:.72,cs.roughness=e?.58:.28,cs.needsUpdate=!0)}function b_(){const i=w.viewport.materialPreset;S_(i);const e=i==="draft"?ea:Jc[i]||Jc.flat;return e.clippingPlanes=ui,e.needsUpdate=!0,e}function tn(){return w.viewer.files.find(i=>i.id===w.viewer.activeFileId)||null}function zd(i){const e=w.viewer.deform;return!e.sizeTouched&&e.shrinkPct===0?i.innerDiameterMm:(e.sizeTouched?la(e.targetUsSize):i.innerDiameterMm)*cr(e.shrinkPct)}function ar(){fs&&(fs.dispose(),fs=null);const i=tn();if(!i||w.viewer.scaleMode!=="deform")return;const e=w.viewer.deform,t=zd(i.boreInfo);fs=u_(i.geometry,i.boreInfo,{targetInnerDiamMm:t,widthScalePct:e.widthScalePct,wallDeltaMm:e.wallDeltaMm,bottomTaperPct:e.bottomTaperPct,comfortFitMm:e.comfortFitMm,draftDeg:e.draftDeg,flipTopBottom:e.flipTopBottom})}function ps(){if(w.mode==="creator")return{geometry:Ms,scale:1};if(w.mode==="pendant")return{geometry:pi,scale:1};const i=tn();return i?w.viewer.scaleMode==="deform"?(fs||ar(),{geometry:fs||i.geometry,scale:1}):{geometry:i.geometry,scale:w.viewer.scaleFactor}:{geometry:null,scale:1}}function vt(i=!1){Ht&&(Qt.remove(Ht),Ht=null),bn&&(Qt.remove(bn),bn=null),Yn&&(Yn.dispose(),Yn=null),Sn&&(Qt.remove(Sn),Sn.geometry.dispose(),Sn.material.dispose(),Sn=null),ci&&(Qt.remove(ci),ci.geometry.dispose(),ci.material.dispose(),ci=null),Qt.position.set(0,0,0),Qt.quaternion.identity();const{geometry:e,scale:t}=ps();if(v.viewerEmptyState.classList.toggle("hidden",!(w.mode==="viewer"&&!e)),!e){ms(null,1);return}const n=b_();if(Ht=new lt(e,n),Ht.scale.setScalar(t),Qt.add(Ht),w.mode==="viewer"&&w.viewer.includeSprue){Yn=Od(e,t,{attachSide:w.viewer.sprueSide,sprueStyle:w.viewer.sprueStyle,sprueDiameterMm:w.viewer.sprueDiameterMm,sprueLengthMm:w.viewer.sprueLengthMm,embedMm:w.viewer.sprueEmbedMm,includeVents:w.viewer.includeVents});const s=w.viewport.materialPreset==="draft"?ea:cs;s.clippingPlanes=ui,s.needsUpdate=!0,bn=new lt(Yn,s),Qt.add(bn),w.viewer.standOnSprueBase&&Qt.quaternion.copy(xl(w.viewer.sprueSide)),Qt.updateMatrixWorld(!0);const r=new ct().copy(Ps.matrixWorld).invert(),a=new Bn;for(const d of[Ht,bn]){d.geometry.computeBoundingBox();const h=d.geometry.boundingBox.clone(),c=new ct().multiplyMatrices(r,d.matrixWorld);h.applyMatrix4(c),a.union(h)}const l=.5*(a.min.x+a.max.x),u=.5*(a.min.y+a.max.y);Qt.position.set(-l,-u,-a.min.z)}if(w.viewport.wireframe){const s=new An({color:724242,wireframe:!0,transparent:!0,opacity:.35,clippingPlanes:ui});Sn=new lt(e.clone(),s),Sn.scale.setScalar(t*1.001),Qt.add(Sn)}if(w.mode==="viewer"&&w.viewer.scaleMode==="deform"&&w.viewer.deform.showBoreGuide){const s=tn();if(s!=null&&s.boreInfo){const r=e.userData.boreCenter||s.boreInfo.center,a=e.userData.boreRadius||s.boreInfo.innerRadiusMm,{uVec:l,vVec:u}=s.boreInfo.basis,d=[],h=72;for(let f=0;f<h;f++){const m=f/h*Math.PI*2;d.push(r.clone().addScaledVector(l,Math.cos(m)*a).addScaledVector(u,Math.sin(m)*a))}const c=new xt().setFromPoints(d),o=new Oi({color:s.boreInfo.detected?3458939:15772984,transparent:!0,opacity:.85,depthTest:!1});ci=new vh(c,o),ci.renderOrder=950,Qt.add(ci)}}Vd(e,t),qo(),ms(e,t),i?ds():Gd()}function Vd(i,e){i.computeBoundingBox();const t=i.boundingBox,n=(t.max.x-t.min.x)*e,s=(t.max.y-t.min.y)*e,r=(t.max.z-t.min.z)*e,a=Math.max(n,s,r,24),l=w.viewport.pullAxis;let u=new I(0,0,1),d=0;l==="z"?(u.set(0,0,1),d=w.mode==="creator"&&w.creator.patternMode!=="full"||w.mode==="pendant"&&w.pendant.profile!=="double_sided"?t.min.z:.5*(t.min.z+t.max.z),Mn.rotation.set(0,0,0),Mn.position.set(.5*(t.min.x+t.max.x)*e,.5*(t.min.y+t.max.y)*e,d*e)):l==="y"?(u.set(0,1,0),d=.5*(t.min.y+t.max.y),Mn.rotation.set(Math.PI/2,0,0),Mn.position.set(.5*(t.min.x+t.max.x)*e,d*e,.5*(t.min.z+t.max.z)*e)):(u.set(1,0,0),d=.5*(t.min.x+t.max.x),Mn.rotation.set(0,Math.PI/2,0),Mn.position.set(d*e,.5*(t.min.y+t.max.y)*e,.5*(t.min.z+t.max.z)*e)),Mn.scale.setScalar(a*1.45/60),Mn.visible=w.viewport.showPartingPlane,ea.uniforms.uPullAxis.value.copy(u),ea.uniforms.uPartingCoord.value=d}function qo(){if(ui.length=0,w.mode==="viewer"&&w.viewer.clipAxis!=="off"&&Ht){const i=new Bn().setFromObject(Ht),e=w.viewer.clipFraction;if(w.viewer.clipAxis==="z"){const t=Fi.lerp(i.min.y,i.max.y,e);Or.set(new I(0,-1,0),t)}else if(w.viewer.clipAxis==="x"){const t=Fi.lerp(i.min.x,i.max.x,e);Or.set(new I(-1,0,0),t)}else if(w.viewer.clipAxis==="y"){const t=Fi.lerp(i.max.z,i.min.z,e);Or.set(new I(0,0,1),-t)}ui.push(Or)}Ht&&(Ht.material.clippingPlanes=ui,Ht.material.needsUpdate=!0),bn&&(bn.material.clippingPlanes=ui,bn.material.needsUpdate=!0),Sn&&(Sn.material.clippingPlanes=ui,Sn.material.needsUpdate=!0)}function Sl(){if(!Ht)return null;const i=new Bn().setFromObject(Ht);bn&&i.expandByObject(bn);const e=i.getBoundingSphere(new ki),t=i.getSize(new I),n=i.getCenter(new I);return{worldBox:i,sphere:e,size:t,center:n}}function ta(){const i=Qe.enableDamping;Qe.enableDamping=!1,Qe.update(),Qe.enableDamping=i}function Gd(){const i=Sl();if(!i)return;const e=i.center.clone(),t=Ut.position.clone().sub(Qe.target);Qe.target.copy(e),Ut.position.copy(e).add(t),ta()}function ds(i="iso"){const e=Sl();if(!e)return;const{sphere:t,size:n,center:s}=e,r=window.matchMedia("(max-width: 900px)").matches,a=Math.max(t.radius,8),l=Fi.degToRad(Ut.fov),u=2*Math.atan(Math.tan(l*.5)*Math.max(.4,Ut.aspect)),d=Math.min(l,u)*.5,h=r?2.45:1.75,c=Math.max(24,a/Math.sin(d)*h),o=s.clone();if(Qe.target.copy(o),i==="top")Ut.position.set(o.x,o.y+c,o.z+.01);else if(i==="front")Ut.position.set(o.x,o.y+Math.max(n.y,8)*.12,o.z+c);else if(i==="side")Ut.position.set(o.x+c,o.y+Math.max(n.y,8)*.12,o.z);else{const f=new I(-.23,.56,.8).normalize();Ut.position.copy(o).addScaledVector(f,c)}ta()}function Qc(i){const e=Sl();if(e){const s=Ut.position.clone().sub(Qe.target),r=Fi.clamp(s.length()*i,Qe.minDistance,Qe.maxDistance);s.setLength(r),Qe.target.copy(e.center),Ut.position.copy(e.center).add(s),ta();return}const t=Ut.position.clone().sub(Qe.target),n=Fi.clamp(t.length()*i,Qe.minDistance,Qe.maxDistance);t.setLength(n),Ut.position.copy(Qe.target).add(t),ta()}function bl(){return w.creator.useCustomDiameter?Math.max(10,Math.min(32,Number(w.creator.customDiameterMm)||18.95)):la(w.creator.usSize)}function y_(){return bl()*cr(w.creator.shrinkagePct)}function yl(){const i=w.creator,e=bl(),t=i.useCustomDiameter?`${e.toFixed(2)}mm`:`US${i.usSize}`,n=i.patternMode==="split_half"?"-half":i.patternMode==="split_pair"?"-splitpair":"",s=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"",r=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",a=i.profile==="signet"?`-${i.signetShape}`:"";return`ring-${i.profile}${a}-${t}${r}${n}${s}.stl`}function _t(i=!1){const e=w.creator,t=bl(),n=y_(),s=e.useCustomDiameter?lr(t):e.usSize;v.usSizeReadout.textContent=`US ${Jr(e.usSize)}`,v.convDiam.textContent=`${t.toFixed(2)} mm`,v.convEu.textContent=`${j0(t).toFixed(1)}`,v.convUk.textContent=J0(s),v.printedDiamBadge.textContent=`Print Ø ${n.toFixed(2)} mm`,v.shrinkageReadout.textContent=`${e.shrinkagePct.toFixed(1)}%`,v.bandWidthVal.textContent=`${e.bandWidthMm.toFixed(2)} mm`;const r=Math.max(1.8,e.bandWidthMm*(1-e.bottomTaperPct/100));v.bottomTaperVal.textContent=e.bottomTaperPct>0?`${e.bottomTaperPct.toFixed(0)}% (${r.toFixed(2)} mm)`:`0% (${e.bandWidthMm.toFixed(2)} mm)`,v.wallThickVal.textContent=`${e.wallThicknessMm.toFixed(1)} mm`,v.thinWallWarn.classList.toggle("hidden",e.wallThicknessMm>=1.5),v.comfortFitVal.textContent=`${e.comfortFitMm.toFixed(2)} mm`,v.edgeRoundVal.textContent=`${e.edgeRoundingMm.toFixed(2)} mm`,v.draftAngleVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,v.signetFaceWidthVal.textContent=`${e.signetFaceWidthMm.toFixed(1)} mm`,v.signetTopThickVal.textContent=`${e.signetTopThicknessMm.toFixed(1)} mm`,v.sprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,v.sprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,v.signetOptions.classList.toggle("hidden",e.profile!=="signet"),v.sprueOptions.classList.toggle("hidden",!e.includeSprue),v.creatorSprueDesc.textContent=Bd[e.sprueStyle]||"",v.exportFilenamePreview.textContent=yl();const a={full:"1-piece pattern pressed halfway into drag sand, then cope packed on top.",split_half:"Flat-backed half ring (Z = 0) — prints support-free on FDM. Print 2 copies to press cope & drag.",split_pair:"Both flat-backed halves side-by-side on Z = 0 — ready to slice & print with zero supports."};v.splitModeHint.textContent=a[e.patternMode];const l=e.patternMode!=="full",u=l?"flat":e.printOrientation;for(const d of v.orientationGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d.dataset.orient===u),d.dataset.orient==="upright"&&(d.disabled=l);v.orientationHint.textContent=l?"Split halves always lie flat on their Z = 0 parting plane for support-free printing.":u==="upright"?e.includeSprue?"Flat pouring cup end of the sprue sits squarely on the build plate (Z = 0).":"Ring stands upright on the bottom shank (Z = 0).":"Ring lies flat on the build plate (Z = 0).",Ms&&Ms.dispose(),Ms=s_({profile:e.profile,innerDiameterMm:t,shrinkagePct:e.shrinkagePct,bandWidthMm:e.bandWidthMm,bottomTaperPct:e.bottomTaperPct,wallThicknessMm:e.wallThicknessMm,comfortFitMm:e.comfortFitMm,edgeRoundingMm:e.edgeRoundingMm,draftAngleDeg:e.draftAngleDeg,signetFaceWidthMm:Math.max(e.signetFaceWidthMm,e.bandWidthMm+1),signetTopThicknessMm:Math.max(e.signetTopThicknessMm,e.wallThicknessMm+.8),signetShape:e.signetShape,patternMode:e.patternMode,printOrientation:u,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm}),w.mode==="creator"&&(mi(!l&&u==="upright"?"y":"z"),vt(i))}function El(){const i=w.pendant,e=i.bailStyle==="none"?"":`-${i.bailStyle}${i.bailRotate90?"-rot90":""}`,t=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",n=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"";return`pendant-${i.shape}-${i.profile}-${i.widthMm.toFixed(0)}x${i.heightMm.toFixed(0)}mm${e}${t}${n}.stl`}function bt(i=!1){const e=w.pendant;v.pendantWidthVal.textContent=`${e.widthMm.toFixed(1)} mm`,v.pendantHeightVal.textContent=`${e.heightMm.toFixed(1)} mm`,v.pendantThickVal.textContent=`${e.thicknessMm.toFixed(1)} mm`,v.pendantThinWarn.classList.toggle("hidden",e.thicknessMm>=2),v.pendantBevelVal.textContent=`${e.edgeBevelMm.toFixed(2)} mm`,v.pendantDraftVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,v.pendantBailHoleVal.textContent=`${e.bailHoleDiamMm.toFixed(1)} mm`,v.pendantBailSizeWrap.classList.toggle("hidden",e.bailStyle==="none"),v.pendantBailRotate90.checked=!!e.bailRotate90,v.pendantShrinkVal.textContent=`${e.shrinkagePct.toFixed(1)}%`,v.pendantSprueOptions.classList.toggle("hidden",!e.includeSprue),v.pendantSprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,v.pendantSprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,v.pendantFilenamePreview.textContent=El(),pi&&pi.dispose(),pi=c_({shape:e.shape,profile:e.profile,bailStyle:e.bailStyle,bailHoleDiamMm:e.bailHoleDiamMm,bailRotate90:e.bailRotate90,widthMm:e.widthMm,heightMm:e.heightMm,thicknessMm:e.thicknessMm,edgeBevelMm:e.edgeBevelMm,draftAngleDeg:e.draftAngleDeg,shrinkagePct:e.shrinkagePct,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm,printOrientation:e.printOrientation}),w.mode==="pendant"&&(mi(e.includeSprue&&e.printOrientation==="upright"?"y":"z"),vt(i))}let E_=1;async function ed(i){const e=Array.from(i).filter(t=>t.name.toLowerCase().endsWith(".stl"));if(e.length){for(const t of e)try{const n=await t.arrayBuffer();na(t.name,n,t.size)}catch(n){console.error("Failed to parse STL:",t.name,n),alert(`Could not read "${t.name}": ${n.message}`)}Pi("viewer")}}function na(i,e,t=e.byteLength){const n=p_(e),s=ca(n,"auto"),r=da(n,s),a=`stl-${E_++}`;w.viewer.files.push({id:a,name:i,geometry:n,sizeBytes:t,boreInfo:s,existingSprue:r}),w.viewer.activeFileId=a,ua(),Vi(),wl()}function w_(i){w.viewer.activeFileId=i,ua(),Vi(),wl(),w.mode==="viewer"&&vt(!0)}function T_(i){var t;const e=w.viewer.files.findIndex(n=>n.id===i);e!==-1&&(w.viewer.files[e].geometry.dispose(),w.viewer.files.splice(e,1),w.viewer.activeFileId===i&&(w.viewer.activeFileId=((t=w.viewer.files[0])==null?void 0:t.id)||null,ua(),Vi()),wl(),w.mode==="viewer"&&vt(!0))}function wl(){const i=w.viewer.files.length;v.loadedCountBadge.textContent=String(i),v.loadedCountBadge.classList.toggle("hidden",i===0),v.viewerExportBtn.disabled=!w.viewer.activeFileId,v.stlFileList.innerHTML="";for(const e of w.viewer.files){const t=document.createElement("li");t.className=`file-item${e.id===w.viewer.activeFileId?" active":""}`;const n=document.createElement("div");n.style.minWidth="0";const s=document.createElement("div");s.className="file-item-name",s.textContent=e.name,s.title=e.name;const r=Math.max(1,Math.round(e.sizeBytes/1024)),a=document.createElement("div");a.className="file-item-meta",a.textContent=`${r.toLocaleString()} KB`,n.append(s,a);const l=document.createElement("button");l.type="button",l.className="file-remove-btn",l.title="Remove from list",l.textContent="×",l.addEventListener("click",u=>{u.stopPropagation(),T_(e.id)}),t.append(n,l),t.addEventListener("click",()=>w_(e.id)),v.stlFileList.appendChild(t)}}function mi(i){w.viewport.pullAxis=i;for(const e of v.pullAxisGroup.querySelectorAll(".seg-btn"))e.classList.toggle("active",e.dataset.pull===i)}function Tl(i){var n;if(!i)return"z";if((n=i.boreInfo)!=null&&n.detected)return i.boreInfo.boreAxis;let e="z",t=1/0;for(const s of["z","y","x"]){const r=Xo(i.geometry,{pullAxis:s,singleSided:!1});r.undercutPct<t&&(t=r.undercutPct,e=s)}return e}function $a(i){const e=tn();if(!e)return;i(e.geometry),e.geometry.computeBoundingBox();const t=e.geometry.boundingBox,n=.5*(t.min.x+t.max.x),s=.5*(t.min.y+t.max.y);e.geometry.translate(-n,-s,-t.min.z),e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere(),e.geometry.computeVertexNormals(),e.boreInfo=ca(e.geometry,"auto"),e.existingSprue=da(e.geometry,e.boreInfo),w.viewer.deform.forcedBoreAxis="auto";for(const r of v.boreAxisGroup.querySelectorAll(".seg-btn"))r.classList.toggle("active",r.dataset.baxis==="auto");mi(Tl(e)),ia(),Vi(),ar(),Ii(),vt(!1)}function ua(){w.viewer.scaleFactor=1,v.viewerScaleSlider.value="100";const i=tn(),e=w.viewer.deform;if(w.viewer.overrideSprueLock=!1,v.viewerSprueOverride.checked=!1,e.forcedBoreAxis="auto",e.sizeTouched=!1,e.shrinkPct=0,e.widthScalePct=100,e.wallDeltaMm=0,e.bottomTaperPct=0,e.flipTopBottom=!1,e.comfortFitMm=0,e.draftDeg=0,i){i.boreInfo=ca(i.geometry,"auto"),i.existingSprue=da(i.geometry,i.boreInfo),mi(Tl(i));const t=Hd(lr(i.boreInfo.innerDiameterMm));e.targetUsSize=t,v.deformUsSize.value=String(t)}for(const t of v.boreAxisGroup.querySelectorAll(".seg-btn"))t.classList.toggle("active",t.dataset.baxis==="auto");v.deformShrinkPct.value="0",v.deformWidthPct.value="100",v.deformWallMm.value="0",v.deformTaperPct.value="0",v.deformFlipTop.checked=!1,v.deformComfortMm.value="0",v.deformDraftDeg.value="0",ia(),ar(),Ii()}function ia(){const i=tn(),e=i==null?void 0:i.existingSprue,t=!!(e!=null&&e.detected),n=t&&!w.viewer.overrideSprueLock;v.viewerSprueDetectedBanner.classList.toggle("hidden",!t),t&&(v.viewerSprueDetectedMsg.textContent=w.viewer.overrideSprueLock?`${e.reason} (manual override enabled).`:`${e.reason} — adding an extra sprue is disabled.`),v.viewerIncludeSprue.disabled=n,v.viewerSprueToggleRow.classList.toggle("disabled",n),n&&(w.viewer.includeSprue=!1,v.viewerIncludeSprue.checked=!1,v.viewerSprueOptions.classList.add("hidden"))}function Hd(i){const e=Math.round(i*4)/4;return Math.max(3,Math.min(15,e))}function Ii(){const i=w.viewer.scaleFactor*100;v.viewerScaleVal.textContent=`${i.toFixed(1)}%`;const e=tn(),t=w.viewer.deform;if(!e)v.boreDetectedVal.textContent="—",v.deformUsVal.textContent="—";else{const s=e.boreInfo,r=lr(s.innerDiameterMm),a=s.boreAxis.toUpperCase();v.boreDetectedVal.textContent=s.detected?`Ø ${s.innerDiameterMm.toFixed(2)} mm · US ${Jr(r)} (${a})`:`No bore found (${a} fallback)`,v.boreDetectedVal.style.color=s.detected?"var(--good)":"var(--warn)";const l=zd(s);!t.sizeTouched&&t.shrinkPct===0?v.deformUsVal.textContent=`Original (${s.innerDiameterMm.toFixed(2)} mm)`:t.sizeTouched?v.deformUsVal.textContent=`US ${Jr(t.targetUsSize)} → Ø ${l.toFixed(2)} mm`:v.deformUsVal.textContent=`Ø ${l.toFixed(2)} mm (+${t.shrinkPct.toFixed(1)}%)`}v.deformShrinkVal.textContent=`${t.shrinkPct.toFixed(1)}%`,v.deformWidthVal.textContent=`${t.widthScalePct.toFixed(0)}%`;const n=t.wallDeltaMm>0?"+":"";v.deformWallVal.textContent=`${n}${t.wallDeltaMm.toFixed(2)} mm`,v.deformTaperVal.textContent=`${t.bottomTaperPct.toFixed(0)}%`,v.deformComfortVal.textContent=`${t.comfortFitMm.toFixed(2)} mm`,v.deformDraftVal.textContent=`${t.draftDeg.toFixed(1)}°`}const td=new or,Za=new Be;let qr=null;function Al(i){w.viewer.caliperActive=i,v.caliperToggleBtn.textContent=i?"Disable Caliper":"Enable Caliper",v.caliperToggleBtn.classList.toggle("btn-primary",i),v.caliperToggleBtn.classList.toggle("btn-secondary",!i),v.caliperBanner.classList.toggle("hidden",!i),v.viewport.style.cursor=i?"crosshair":"default"}function Vi(){var i,e;for(w.viewer.caliperPoints=[],w.viewer.lastCaliperMm=null;rr.children.length;){const t=rr.children.pop();(i=t.geometry)==null||i.dispose(),(e=t.material)==null||e.dispose()}v.caliperResult.classList.add("hidden")}function A_(i){w.viewer.caliperPoints.length>=2&&Vi(),w.viewer.caliperPoints.push(i.clone());const e=new hl(.45,16,16),t=new An({color:16762967,depthTest:!1}),n=new lt(e,t);if(n.position.copy(i),n.renderOrder=999,rr.add(n),w.viewer.caliperPoints.length===2){const[s,r]=w.viewer.caliperPoints,a=new xt().setFromPoints([s,r]),l=new Oi({color:16762967,depthTest:!1}),u=new ir(a,l);u.renderOrder=998,rr.add(u);const d=s.distanceTo(r);if(w.viewer.lastCaliperMm=d,v.caliperDistMm.textContent=`${d.toFixed(2)} mm`,d>=12.5&&d<=26){const h=lr(d);v.caliperUsSize.textContent=`US ${Jr(h)}`}else v.caliperUsSize.textContent="n/a";v.caliperResult.classList.remove("hidden")}}Zt.domElement.addEventListener("pointerdown",i=>{qr={x:i.clientX,y:i.clientY}});Zt.domElement.addEventListener("pointerup",i=>{if(!w.viewer.caliperActive||!Ht||!qr||Math.hypot(i.clientX-qr.x,i.clientY-qr.y)>4)return;const t=Zt.domElement.getBoundingClientRect();Za.x=(i.clientX-t.left)/t.width*2-1,Za.y=-((i.clientY-t.top)/t.height)*2+1,td.setFromCamera(Za,Ut);const n=td.intersectObject(Ht,!1);n.length>0&&A_(n[0].point)});window.addEventListener("keydown",i=>{i.key==="Escape"&&w.viewer.caliperActive&&Al(!1)});function ms(i,e){var x,E,B,P;if(!i){v.activeSourceBadge.textContent="Empty",v.statX.textContent="—",v.statY.textContent="—",v.statZ.textContent="—",v.statVol.textContent="—",v.statTris.textContent="—",v.statNormals.textContent="—",v.weightTbody.innerHTML="",v.foundryChecklist.innerHTML='<li class="tip">Load an STL file or switch to Ring Pattern Creator to analyze geometry and metal weight.</li>';return}const t=m_(i,e),n=w.mode==="creator"?"Ring Creator":w.mode==="pendant"?"Pendant Creator":((x=w.viewer.files.find(D=>D.id===w.viewer.activeFileId))==null?void 0:x.name)||"STL";v.activeSourceBadge.textContent=n,v.activeSourceBadge.title=n,v.statX.textContent=`${t.sizeX.toFixed(2)} mm`,v.statY.textContent=`${t.sizeY.toFixed(2)} mm`,v.statZ.textContent=`${t.sizeZ.toFixed(2)} mm`,v.statVol.textContent=`${t.volumeCm3.toFixed(3)} cm³`,v.statTris.textContent=t.triangleCount.toLocaleString(),v.statNormals.textContent=t.invertedNormals?"Check normals":"Outward ✓",v.statNormals.style.color=t.invertedNormals?"var(--warn)":"var(--good)";const s=w.flask.safeMarginMm,r=w.flask.shape==="round",a=Math.max(25,(Number(w.flask.lengthIn)||4.25)*25.4),l=Math.max(25,(Number(w.flask.widthIn)||2.75)*25.4),u=Math.max(25,(Number(w.flask.diameterIn)||2.5)*25.4),d=Math.max(a,l),h=Math.min(a,l),c=[t.sizeX,t.sizeY,t.sizeZ].sort((D,N)=>N-D),o=c[0],f=c[1];let m=o;if(r){i.computeBoundingBox();const D=i.boundingBox,N=[{idx:0,span:D.max.x-D.min.x,mid:.5*(D.min.x+D.max.x)},{idx:1,span:D.max.y-D.min.y,mid:.5*(D.min.y+D.max.y)},{idx:2,span:D.max.z-D.min.z,mid:.5*(D.min.z+D.max.z)}].sort((Y,j)=>j.span-Y.span),z=N[0],F=N[1],U=i.getAttribute("position");let V=0;for(let Y=0;Y<U.count;Y++){const j=(U.array[Y*3+z.idx]-z.mid)*e,te=(U.array[Y*3+F.idx]-F.mid)*e,ae=j*j+te*te;ae>V&&(V=ae)}m=2*Math.sqrt(V)}const _=r?m<=u:o<=d&&f<=h,g=r?m<=Math.max(0,u-s*2):o<=d-s*2&&f<=h-s*2;v.flaskFitBadge.classList.remove("good-pill","warn-pill","bad-pill"),g?(v.flaskFitBadge.textContent="Safe Fit ✓",v.flaskFitBadge.classList.add("good-pill")):_?(v.flaskFitBadge.textContent="Tight Wall",v.flaskFitBadge.classList.add("warn-pill")):(v.flaskFitBadge.textContent="Too Large!",v.flaskFitBadge.classList.add("bad-pill"));let p,S=0;if(typeof((E=i.userData)==null?void 0:E.pieceVolumeCm3)=="number")p=i.userData.pieceVolumeCm3,S=i.userData.sprueVolumeCm3||0;else{if(p=t.volumeCm3,w.mode==="viewer"&&w.viewer.scaleMode==="deform"&&w.viewer.deform.shrinkPct>0){const D=cr(w.viewer.deform.shrinkPct);p=t.volumeCm3/D}w.mode==="viewer"&&Yn&&(S=vs(Yn))}v.weightPieceCol&&(v.weightPieceCol.textContent=w.mode==="pendant"?"Pendant (g)":w.mode==="creator"?"Ring (g)":"Piece (g)"),v.weightNote&&(S>0?v.weightNote.innerHTML="Piece weight excludes sprue &amp; shrinkage. Melt includes your attached sprue + <strong>20%</strong> button head.":v.weightNote.innerHTML="Finished cast piece weight (excludes shrinkage). Melt adds <strong>+40%</strong> for sprue &amp; button head.");const y=w.mode==="pendant"?w.pendant.alloyId:w.mode==="creator"?w.creator.alloyId:null;v.weightTbody.innerHTML="";for(const D of Q0){const N=p*D.densityGcm3,z=S>0?(p+S)*D.densityGcm3+N*.2:N*1.4,F=document.createElement("tr");y&&y===D.id&&(F.className="highlight"),F.innerHTML=`
      <td>${D.shortName}</td>
      <td class="num">${N.toFixed(1)} g</td>
      <td class="num">${z.toFixed(1)} g</td>
    `,v.weightTbody.appendChild(F)}const M=[];let A=w.viewport.pullAxis,T=!1;w.mode==="creator"?(A=w.creator.patternMode==="full"&&w.creator.printOrientation==="upright"?"y":"z",T=w.creator.patternMode!=="full"):w.mode==="pendant"&&(A=w.pendant.includeSprue&&w.pendant.printOrientation==="upright"?"y":"z",T=w.pendant.profile!=="double_sided"&&A==="z");const R=Xo(i,{pullAxis:A,singleSided:T});if(R.cleanRelease)M.push({cls:"ok",text:`Undercut audit: ${R.undercutPct.toFixed(1)}% along ${A.toUpperCase()} — clean sand pull ✓`});else{let D="";if(w.mode==="viewer"){let N=A,z=R.undercutPct;for(const F of["z","y","x"]){if(F===A)continue;const U=Xo(i,{pullAxis:F,singleSided:!1});U.undercutPct<z-1&&(z=U.undercutPct,N=F)}N!==A&&(D=` (${N.toUpperCase()} axis is cleaner at ${z.toFixed(1)}%)`)}M.push({cls:"warn",text:`Undercut audit: ${R.undercutPct.toFixed(1)}% overhang along ${A.toUpperCase()}${D} — inspect with “Draft Check” or rotate pull axis.`})}if(r?_?g?M.push({cls:"ok",text:`Fits inside your ${w.flask.diameterIn}" round flask (Ø ${u.toFixed(1)} mm) with ≥ ${s} mm safe sand wall clearance.`}):M.push({cls:"warn",text:`Fits inside your ${w.flask.diameterIn}" round flask (Ø ${u.toFixed(1)} mm), but leaves < ${s} mm of packed sand clearance near the wall.`}):M.push({cls:"warn",text:`Pattern span (Ø ${m.toFixed(1)} mm) exceeds your ${w.flask.diameterIn}" round flask interior (Ø ${u.toFixed(1)} mm).`}):_?g?M.push({cls:"ok",text:`Fits inside your ${w.flask.lengthIn}" × ${w.flask.widthIn}" flask with ≥ ${s} mm safe sand wall clearance.`}):M.push({cls:"warn",text:`Fits inside ${w.flask.lengthIn}" × ${w.flask.widthIn}" flask, but leaves < ${s} mm of packed sand clearance near the wall.`}):M.push({cls:"warn",text:`Pattern footprint (${o.toFixed(1)} × ${f.toFixed(1)} mm) exceeds your ${w.flask.lengthIn}" × ${w.flask.widthIn}" flask interior (${d.toFixed(1)} × ${h.toFixed(1)} mm).`}),w.mode==="creator"){const D=w.creator;D.wallThicknessMm<1.5?M.push({cls:"warn",text:`Wall thickness (${D.wallThicknessMm.toFixed(1)} mm) is thin for gravity sand casting. Aim for ≥ 1.8 mm so molten metal fills cleanly.`}):M.push({cls:"ok",text:`Wall thickness (${D.wallThicknessMm.toFixed(1)} mm) is solid for Delft clay / Petrobond flow.`}),D.draftAngleDeg>=1.5?M.push({cls:"ok",text:`Draft taper (${D.draftAngleDeg.toFixed(1)}°) helps pull the pattern out without tearing the central sand core.`}):M.push({cls:"warn",text:`Draft taper is ${D.draftAngleDeg.toFixed(1)}°. Adding 2–3° draft prevents vertical walls from dragging sand.`}),D.patternMode==="full"?M.push({cls:"tip",text:"Using an FDM printer? Try “Split Pair ×2” to print flat-backed halves with zero supports, then sand lightly before pressing."}):M.push({cls:"ok",text:"Flat-backed split pattern sits flush on Z = 0 — prints support-free and aligns cleanly on the flask parting line."}),D.shrinkagePct>0?M.push({cls:"ok",text:`Oversized +${D.shrinkagePct.toFixed(1)}% so the cooled metal ring finishes close to target size.`}):M.push({cls:"tip",text:"Shrinkage is 0%. Silver/gold/bronze typically shrink 1.5–2.0% when cooling."})}else if(w.mode==="pendant"){const D=w.pendant;D.thicknessMm<2?M.push({cls:"warn",text:`Thickness (${D.thicknessMm.toFixed(1)} mm) is thin for wide sand-cast pendants — aim for ≥ 2.4 mm to prevent cold shuts.`}):M.push({cls:"ok",text:`Thickness (${D.thicknessMm.toFixed(1)} mm) & ${D.draftAngleDeg.toFixed(1)}° draft are well suited for clean Delft clay impressions.`}),D.profile==="double_sided"?M.push({cls:"tip",text:"Double-Sided Pillow parts along the mid-plane — press halfway into drag sand, dust parting powder, then ram the cope."}):M.push({cls:"ok",text:"Flat-back pendant rests flush on Z = 0 — prints support-free and forms a clean 1-sided drag impression."}),D.bailStyle==="solid_tab"?M.push({cls:"ok",text:D.bailRotate90?"90° Rotated Solid Bail Tab avoids fragile horizontal sand cores — drill sideways for a direct chain pass-through after casting.":"Solid Bail Tab avoids fragile sand cores — simply drill your jump-ring hole after casting."}):D.bailStyle==="drilled_tab"&&D.bailRotate90&&M.push({cls:"warn",text:"90° Rotated Open Bail Hole runs horizontally (chain-through-side): great for lost-wax/resin casting, but creates an undercut hole in 2-part sand — switch to Solid Bail Tab and drill after casting for Delft clay."})}else{const D=tn();if((B=D==null?void 0:D.existingSprue)!=null&&B.detected&&M.push({cls:"ok",text:`Existing pouring sprue detected (${D.existingSprue.reason}) — extra sprue disabled to prevent double-spruing.`}),w.viewer.includeSprue){const N=((P=v.viewerSprueStyle.selectedOptions[0])==null?void 0:P.textContent)||w.viewer.sprueStyle;M.push({cls:"ok",text:`${N} (${w.viewer.sprueDiameterMm.toFixed(2)} mm neck Ø, ${w.viewer.sprueLengthMm.toFixed(0)} mm long${w.viewer.includeVents?" + 2 air vents":""}) attached on ${w.viewer.sprueSide.toUpperCase()} side and included in STL export.`})}M.push({cls:"tip",text:"Click “Draft Check” in the bottom toolbar and switch Pull Axis (Z/Y/X) to spot red undercuts before pressing into sand."}),M.push({cls:"tip",text:"Tip: Use Cross-Section Slicer (Inspection Tools → Z/Y/X) to slice the STL open and confirm it is solid inside — some jeweler files have hollowed-out backs or thin walls (< 1.5 mm) made for lost-wax casting."}),Math.max(t.sizeX,t.sizeY,t.sizeZ)>90?M.push({cls:"warn",text:"Model exceeds 90 mm — check if it was exported in inches/meters or verify scale before slicing."}):Math.max(t.sizeX,t.sizeY,t.sizeZ)<5?M.push({cls:"warn",text:"Model is smaller than 5 mm — it may have been exported in cm or inches (try 2540% for inches → mm)."}):M.push({cls:"ok",text:`Dimensions (${t.sizeX.toFixed(1)} × ${t.sizeY.toFixed(1)} × ${t.sizeZ.toFixed(1)} mm) look right for millimeter-scale jewelry.`})}v.foundryChecklist.innerHTML=M.map(D=>`<li class="${D.cls}">${D.text}</li>`).join("")}function Pi(i){w.mode=i;const e=i==="creator",t=i==="pendant",n=i==="viewer";if(v.tabCreator.classList.toggle("active",e),v.tabPendant.classList.toggle("active",t),v.tabViewer.classList.toggle("active",n),v.tabCreator.setAttribute("aria-selected",String(e)),v.tabPendant.setAttribute("aria-selected",String(t)),v.tabViewer.setAttribute("aria-selected",String(n)),v.panelCreator.classList.toggle("hidden",!e),v.panelPendant.classList.toggle("hidden",!t),v.panelViewer.classList.toggle("hidden",!n),!n&&w.viewer.caliperActive&&Al(!1),Vi(),t&&!pi&&bt(!1),v.headerExportBtn.textContent=e?"Export Ring STL":t?"Export Pendant STL":"Export STL",v.headerExportBtn.disabled=n&&!w.viewer.activeFileId,n){const s=tn();s&&mi(Tl(s))}else e?mi(w.creator.patternMode==="full"&&w.creator.printOrientation==="upright"?"y":"z"):t&&mi(w.pendant.includeSprue&&w.pendant.printOrientation==="upright"?"y":"z");vt(!1)}function C_(){var e;if(w.mode==="creator")return!!w.creator.includeSprue;if(w.mode==="pendant")return!!w.pendant.includeSprue;const i=tn();return!!(w.viewer.includeSprue||(e=i==null?void 0:i.existingSprue)!=null&&e.detected)}function Gs(){v.noSprueModal.classList.add("hidden")}function Hs(i=!1){const{geometry:e,scale:t}=ps();if(e){if(!i&&!C_()){v.noSprueModal.classList.remove("hidden");return}if(w.mode==="creator"){const n=yl(),s=hs(e,{scale:1,headerText:`Ring Foundry Studio | ${n}`});Nr(s,n)}else if(w.mode==="pendant"){const n=El(),s=hs(e,{scale:1,headerText:`Ring Foundry Studio | ${n}`});Nr(s,n)}else{const n=tn(),s=((n==null?void 0:n.name)||"model.stl").replace(/\.stl$/i,"");let r="";if(w.viewer.scaleMode==="percent")Math.abs(t-1)>5e-4&&(r+=`-scale${(t*100).toFixed(1)}pct`);else{const u=w.viewer.deform;u.sizeTouched&&(r+=`-US${u.targetUsSize}`),u.shrinkPct>0&&(r+=`-shrink${u.shrinkPct.toFixed(1)}pct`),u.widthScalePct!==100&&(r+=`-w${u.widthScalePct}pct`),Math.abs(u.wallDeltaMm)>.01&&(r+=`-wall${u.wallDeltaMm>0?"+":""}${u.wallDeltaMm.toFixed(2)}`),u.bottomTaperPct>0&&(r+=`-taper${u.bottomTaperPct}pct`),u.draftDeg>0&&(r+=`-draft${u.draftDeg}deg`)}const a=w.viewer.includeSprue?`-sprue-${w.viewer.sprueStyle}${w.viewer.includeVents?"-vents":""}`:"",l=`${s}${r}${a}.stl`;if(w.viewer.includeSprue&&Yn){const u=e.clone();u.scale(t,t,t);const d=_i([u,Yn]);w.viewer.standOnSprueBase&&d.applyQuaternion(xl(w.viewer.sprueSide)),d.computeBoundingBox();const h=.5*(d.boundingBox.min.x+d.boundingBox.max.x),c=.5*(d.boundingBox.min.y+d.boundingBox.max.y);d.translate(-h,-c,-d.boundingBox.min.z);const o=hs(d,{scale:1,headerText:`Ring Foundry Studio | ${l}`});u.dispose(),d.dispose(),Nr(o,l)}else{const u=hs(e,{scale:t,headerText:`Ring Foundry Studio | ${l}`});Nr(u,l)}}}}function R_(){var d,h;v.customDiamToggle.checked=w.creator.useCustomDiameter,v.usSizeSlider.value=String(w.creator.usSize),v.shrinkageSlider.value=String(w.creator.shrinkagePct),v.bandWidth.value=String(w.creator.bandWidthMm),v.bottomTaper.value=String(w.creator.bottomTaperPct),v.wallThick.value=String(w.creator.wallThicknessMm),v.comfortFit.value=String(w.creator.comfortFitMm),v.edgeRound.value=String(w.creator.edgeRoundingMm),v.draftAngle.value=String(w.creator.draftAngleDeg),v.signetFaceWidth.value=String(w.creator.signetFaceWidthMm),v.signetTopThick.value=String(w.creator.signetTopThicknessMm),v.includeSprue.checked=w.creator.includeSprue,v.includeVents.checked=w.creator.includeVents,v.creatorSprueStyle.value=w.creator.sprueStyle,v.sprueDiam.value=String(w.creator.sprueDiameterMm),v.sprueLen.value=String(w.creator.sprueLengthMm),v.pendantWidth.value=String(w.pendant.widthMm),v.pendantHeight.value=String(w.pendant.heightMm),v.pendantThick.value=String(w.pendant.thicknessMm),v.pendantBevel.value=String(w.pendant.edgeBevelMm),v.pendantDraft.value=String(w.pendant.draftAngleDeg),v.pendantBailHole.value=String(w.pendant.bailHoleDiamMm),v.pendantBailRotate90.checked=w.pendant.bailRotate90,v.pendantShrinkSlider.value=String(w.pendant.shrinkagePct),v.pendantIncludeSprue.checked=w.pendant.includeSprue,v.pendantSprueStyle.value=w.pendant.sprueStyle,v.pendantSprueDiam.value=String(w.pendant.sprueDiameterMm),v.pendantSprueLen.value=String(w.pendant.sprueLengthMm),v.pendantSprueUpright.checked=w.pendant.printOrientation==="upright",v.pendantIncludeVents.checked=w.pendant.includeVents,v.showBoreGuide.checked=w.viewer.deform.showBoreGuide,v.viewerIncludeSprue.checked=w.viewer.includeSprue,v.viewerSprueOverride.checked=w.viewer.overrideSprueLock,v.viewerSprueStyle.value=w.viewer.sprueStyle,v.viewerSprueDiam.value=String(w.viewer.sprueDiameterMm),v.viewerSprueLen.value=String(w.viewer.sprueLengthMm),v.viewerSprueEmbed.value=String(w.viewer.sprueEmbedMm),v.viewerStandOnSprue.checked=w.viewer.standOnSprueBase,v.viewerIncludeVents.checked=w.viewer.includeVents,v.flaskLenIn.value=String(w.flask.lengthIn),v.flaskWidIn.value=String(w.flask.widthIn),v.flaskDiamIn.value=w.flask.diameterIn.toFixed(2);for(const c of v.flaskShapeGroup.querySelectorAll(".seg-btn"))c.classList.toggle("active",c.dataset.fshape===w.flask.shape);for(const c of qs){const o=document.createElement("option");o.value=c.id,o.textContent=`${c.name} (${c.shrinkagePct.toFixed(1)}%)`,v.alloyPreset.appendChild(o),v.pendantAlloyPreset.appendChild(o.cloneNode(!0))}v.alloyPreset.value=w.creator.alloyId,v.pendantAlloyPreset.value=w.pendant.alloyId,v.alloyNote.textContent=((d=qs.find(c=>c.id===w.creator.alloyId))==null?void 0:d.notes)||"";for(const c of Hc){const o=document.createElement("button");o.type="button",o.className=`profile-btn${c.id===w.creator.profile?" active":""}`,o.dataset.profile=c.id,o.textContent=c.name,o.addEventListener("click",()=>{w.creator.profile=c.id;for(const f of v.profileGrid.querySelectorAll(".profile-btn"))f.classList.toggle("active",f.dataset.profile===c.id);v.profileDesc.textContent=c.description,c.id==="tapered"&&w.creator.bottomTaperPct<10?(w.creator.bottomTaperPct=35,v.bottomTaper.value="35"):c.id==="comfort"&&w.creator.comfortFitMm<.25&&(w.creator.comfortFitMm=.45,v.comfortFit.value="0.45"),_t(!1)}),v.profileGrid.appendChild(o)}v.profileDesc.textContent=Hc[0].description;for(const c of Wc){const o=document.createElement("button");o.type="button",o.className=`shape-btn${c.id===w.creator.signetShape?" active":""}`,o.dataset.shape=c.id,o.textContent=c.name,o.addEventListener("click",()=>{w.creator.signetShape=c.id;for(const f of v.signetShapeGrid.querySelectorAll(".shape-btn"))f.classList.toggle("active",f.dataset.shape===c.id);v.signetShapeDesc.textContent=c.description,_t(!1)}),v.signetShapeGrid.appendChild(o)}v.signetShapeDesc.textContent=Wc[0].description;for(const c of qc){const o=document.createElement("button");o.type="button",o.className=`profile-btn${c.id===w.pendant.shape?" active":""}`,o.dataset.pshape=c.id,o.textContent=c.name,o.addEventListener("click",()=>{w.pendant.shape=c.id;for(const f of v.pendantShapeGrid.querySelectorAll(".profile-btn"))f.classList.toggle("active",f.dataset.pshape===c.id);if(v.pendantShapeDesc.textContent=c.description,c.id==="coin"&&Math.abs(w.pendant.widthMm-w.pendant.heightMm)>.5){const f=Math.round(.5*(w.pendant.widthMm+w.pendant.heightMm));w.pendant.widthMm=f,w.pendant.heightMm=f,v.pendantWidth.value=String(f),v.pendantHeight.value=String(f)}bt(!1)}),v.pendantShapeGrid.appendChild(o)}v.pendantShapeDesc.textContent=qc[0].description;for(const c of Yc){const o=document.createElement("button");o.type="button",o.className=`profile-btn${c.id===w.pendant.profile?" active":""}`,o.dataset.pprof=c.id,o.textContent=c.name,o.addEventListener("click",()=>{w.pendant.profile=c.id;for(const f of v.pendantProfileGrid.querySelectorAll(".profile-btn"))f.classList.toggle("active",f.dataset.pprof===c.id);v.pendantProfileDesc.textContent=c.description,bt(!1)}),v.pendantProfileGrid.appendChild(o)}v.pendantProfileDesc.textContent=Yc[0].description;for(const c of $c){const o=document.createElement("button");o.type="button",o.className=`seg-btn${c.id===w.pendant.bailStyle?" active":""}`,o.dataset.pbail=c.id,o.textContent=c.id==="solid_tab"?"Solid Tab":c.id==="drilled_tab"?"Drafted Hole":"None",o.addEventListener("click",()=>{w.pendant.bailStyle=c.id;for(const f of v.pendantBailGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f.dataset.pbail===c.id);v.pendantBailDesc.textContent=c.description,bt(!1)}),v.pendantBailGroup.appendChild(o)}v.pendantBailDesc.textContent=$c[0].description,v.mobileDrawerTabs.addEventListener("click",c=>{const o=c.target.closest("[data-mpanel]");if(!o)return;const f=o.dataset.mpanel==="specs";v.workspace.classList.toggle("mobile-show-specs",f);for(const m of v.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab")){const _=m===o;m.classList.toggle("active",_),m.setAttribute("aria-selected",String(_))}}),v.mobileExpand3dBtn.addEventListener("click",()=>{const c=v.workspace.classList.toggle("mobile-3d-expanded");v.mobileExpand3dBtn.textContent=c?"⤡ Controls":"⤢ Full 3D",requestAnimationFrame(()=>{Cl(),Gd()})}),Ys(),v.navLegendClose.addEventListener("click",()=>{Qr=!0,Ys()}),v.qnavHelp.addEventListener("click",()=>{Qr=!1,Ys()}),v.qnavZoomIn.addEventListener("click",()=>Qc(.8)),v.qnavZoomOut.addEventListener("click",()=>Qc(1.25)),v.qnavCenter.addEventListener("click",()=>ds("iso")),v.qnavSpin.addEventListener("click",()=>{Qe.autoRotate=!Qe.autoRotate,v.qnavSpin.classList.toggle("active",Qe.autoRotate)});let i=0,e=null,t=null;Zt.domElement.addEventListener("dblclick",()=>{w.viewer.caliperActive||ds("iso")}),Zt.domElement.addEventListener("touchstart",c=>{c.touches.length===1?t={x:c.touches[0].clientX,y:c.touches[0].clientY}:t=null},{passive:!0}),Zt.domElement.addEventListener("touchend",c=>{if(w.viewer.caliperActive||c.touches.length>0||c.changedTouches.length!==1||!t)return;const o=c.changedTouches[0];if(Math.hypot(o.clientX-t.x,o.clientY-t.y)>16)return;const m=Date.now(),_=e?Math.hypot(o.clientX-e.x,o.clientY-e.y):0;m-i<340&&_<44?(c.preventDefault(),ds("iso"),requestAnimationFrame(()=>ds("iso")),i=0,e=null):(i=m,e={x:o.clientX,y:o.clientY})},{passive:!1}),v.tabCreator.addEventListener("click",()=>Pi("creator")),v.tabPendant.addEventListener("click",()=>Pi("pendant")),v.tabViewer.addEventListener("click",()=>Pi("viewer"));const n=c=>{var o;(o=c.target.files)!=null&&o.length&&(ed(c.target.files),c.target.value="")};v.globalStlInput.addEventListener("change",n),v.viewerStlInput.addEventListener("change",n),v.emptyStlInput.addEventListener("change",n);let s=0;if(window.addEventListener("dragenter",c=>{c.preventDefault(),s++,v.dragOverlay.classList.remove("hidden"),v.stlDropBox.classList.add("drag-active")}),window.addEventListener("dragover",c=>{c.preventDefault()}),window.addEventListener("dragleave",c=>{c.preventDefault(),s=Math.max(0,s-1),s===0&&(v.dragOverlay.classList.add("hidden"),v.stlDropBox.classList.remove("drag-active"))}),window.addEventListener("drop",c=>{var o,f;c.preventDefault(),s=0,v.dragOverlay.classList.add("hidden"),v.stlDropBox.classList.remove("drag-active"),(f=(o=c.dataTransfer)==null?void 0:o.files)!=null&&f.length&&ed(c.dataTransfer.files)}),v.customDiamToggle.addEventListener("change",()=>{if(w.creator.useCustomDiameter=v.customDiamToggle.checked,v.usSizeControls.classList.toggle("hidden",w.creator.useCustomDiameter),v.customDiamControls.classList.toggle("hidden",!w.creator.useCustomDiameter),w.creator.useCustomDiameter){const c=la(w.creator.usSize);w.creator.customDiameterMm=Number(c.toFixed(2)),v.customDiamInput.value=c.toFixed(2)}_t(!1)}),v.usSizeSlider.addEventListener("input",()=>{w.creator.usSize=parseFloat(v.usSizeSlider.value),_t(!1)}),v.customDiamInput.addEventListener("input",()=>{w.creator.customDiameterMm=parseFloat(v.customDiamInput.value)||18.95,_t(!1)}),v.alloyPreset.addEventListener("change",()=>{const c=qs.find(o=>o.id===v.alloyPreset.value);c&&(w.creator.alloyId=c.id,w.creator.shrinkagePct=c.shrinkagePct,v.shrinkageSlider.value=String(c.shrinkagePct),v.alloyNote.textContent=c.notes,_t(!1))}),v.shrinkageSlider.addEventListener("input",()=>{w.creator.shrinkagePct=parseFloat(v.shrinkageSlider.value),_t(!1)}),v.signetFaceWidth.addEventListener("input",()=>{w.creator.signetFaceWidthMm=parseFloat(v.signetFaceWidth.value),_t(!1)}),v.signetTopThick.addEventListener("input",()=>{w.creator.signetTopThicknessMm=parseFloat(v.signetTopThick.value),_t(!1)}),v.bandWidth.addEventListener("input",()=>{w.creator.bandWidthMm=parseFloat(v.bandWidth.value),_t(!1)}),v.bottomTaper.addEventListener("input",()=>{w.creator.bottomTaperPct=parseFloat(v.bottomTaper.value),_t(!1)}),v.wallThick.addEventListener("input",()=>{w.creator.wallThicknessMm=parseFloat(v.wallThick.value),_t(!1)}),v.comfortFit.addEventListener("input",()=>{w.creator.comfortFitMm=parseFloat(v.comfortFit.value),_t(!1)}),v.edgeRound.addEventListener("input",()=>{w.creator.edgeRoundingMm=parseFloat(v.edgeRound.value),_t(!1)}),v.draftAngle.addEventListener("input",()=>{w.creator.draftAngleDeg=parseFloat(v.draftAngle.value),_t(!1)}),v.resetDimsBtn.addEventListener("click",()=>{Object.assign(w.creator,Ai),v.bandWidth.value=String(Ai.bandWidthMm),v.bottomTaper.value=String(Ai.bottomTaperPct),v.wallThick.value=String(Ai.wallThicknessMm),v.comfortFit.value=String(Ai.comfortFitMm),v.edgeRound.value=String(Ai.edgeRoundingMm),v.draftAngle.value=String(Ai.draftAngleDeg),_t(!1)}),v.patternModeGroup.addEventListener("click",c=>{const o=c.target.closest("[data-mode]");if(o){w.creator.patternMode=o.dataset.mode;for(const f of v.patternModeGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===o);_t(!0)}}),v.orientationGroup.addEventListener("click",c=>{const o=c.target.closest("[data-orient]");!o||o.disabled||(w.creator.printOrientation=o.dataset.orient,_t(!0))}),v.includeSprue.addEventListener("change",()=>{w.creator.includeSprue=v.includeSprue.checked,w.creator.patternMode==="full"&&(w.creator.printOrientation=w.creator.includeSprue?"upright":"flat"),_t(!0)}),v.creatorSprueStyle.addEventListener("change",()=>{w.creator.sprueStyle=v.creatorSprueStyle.value,_t(!1)}),v.includeVents.addEventListener("change",()=>{w.creator.includeVents=v.includeVents.checked,_t(!1)}),v.sprueDiam.addEventListener("input",()=>{w.creator.sprueDiameterMm=parseFloat(v.sprueDiam.value),_t(!1)}),v.sprueLen.addEventListener("input",()=>{w.creator.sprueLengthMm=parseFloat(v.sprueLen.value),_t(!1)}),v.headerExportBtn.addEventListener("click",()=>Hs(!1)),v.creatorExportBtn.addEventListener("click",()=>Hs(!1)),v.pendantExportBtn.addEventListener("click",()=>Hs(!1)),v.viewerExportBtn.addEventListener("click",()=>Hs(!1)),v.noSprueExportAnywayBtn.addEventListener("click",()=>{Gs(),Hs(!0)}),v.noSprueCancelBtn.addEventListener("click",Gs),v.noSprueModal.addEventListener("click",c=>{c.target===v.noSprueModal&&Gs()}),window.addEventListener("keydown",c=>{c.key==="Escape"&&(v.noSprueModal.classList.contains("hidden")||Gs(),v.channelSwitchModal&&!v.channelSwitchModal.classList.contains("hidden")&&v.channelSwitchModal.classList.add("hidden"))}),v.channelSwitchModal){const c=()=>v.channelSwitchModal.classList.add("hidden");for(const o of document.querySelectorAll("a.channel-toggle"))o.addEventListener("click",f=>{f.preventDefault(),v.channelSwitchModal.classList.remove("hidden")});(h=v.channelCancelBtn)==null||h.addEventListener("click",c),v.channelSwitchModal.addEventListener("click",o=>{o.target===v.channelSwitchModal&&c()})}v.noSprueAddBtn.addEventListener("click",()=>{Gs(),v.workspace.classList.remove("mobile-show-specs");for(const c of v.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab"))c.classList.toggle("active",c.dataset.mpanel==="controls");w.mode==="creator"?(w.creator.includeSprue=!0,v.includeSprue.checked=!0,w.creator.patternMode==="full"&&(w.creator.printOrientation="upright"),_t(!1),v.includeSprue.scrollIntoView({behavior:"smooth",block:"center"})):w.mode==="pendant"?(w.pendant.includeSprue=!0,v.pendantIncludeSprue.checked=!0,bt(!1),v.pendantIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"})):w.mode==="viewer"&&!v.viewerIncludeSprue.disabled&&(w.viewer.includeSprue=!0,v.viewerIncludeSprue.checked=!0,v.viewerSprueOptions.classList.remove("hidden"),vt(!1),v.viewerIncludeSprue.scrollIntoView({behavior:"smooth",block:"center"}))});const r=()=>{if(!Ms)return;const c=yl(),o=hs(Ms,{scale:1});na(c,o,o.byteLength),Pi("viewer")};v.sendToViewerBtn.addEventListener("click",r),v.loadPatternIntoViewer.addEventListener("click",r),v.pendantToViewerBtn.addEventListener("click",()=>{if(pi||bt(!1),!pi)return;const c=El(),o=hs(pi,{scale:1});na(c,o,o.byteLength),Pi("viewer")}),v.pendantBailHole.addEventListener("input",()=>{w.pendant.bailHoleDiamMm=parseFloat(v.pendantBailHole.value),bt(!1)}),v.pendantBailRotate90.addEventListener("change",()=>{w.pendant.bailRotate90=v.pendantBailRotate90.checked,bt(!1)}),v.pendantWidth.addEventListener("input",()=>{w.pendant.widthMm=parseFloat(v.pendantWidth.value),w.pendant.shape==="coin"&&(w.pendant.heightMm=w.pendant.widthMm,v.pendantHeight.value=String(w.pendant.heightMm)),bt(!1)}),v.pendantHeight.addEventListener("input",()=>{w.pendant.heightMm=parseFloat(v.pendantHeight.value),w.pendant.shape==="coin"&&(w.pendant.widthMm=w.pendant.heightMm,v.pendantWidth.value=String(w.pendant.widthMm)),bt(!1)}),v.pendantThick.addEventListener("input",()=>{w.pendant.thicknessMm=parseFloat(v.pendantThick.value),bt(!1)}),v.pendantBevel.addEventListener("input",()=>{w.pendant.edgeBevelMm=parseFloat(v.pendantBevel.value),bt(!1)}),v.pendantDraft.addEventListener("input",()=>{w.pendant.draftAngleDeg=parseFloat(v.pendantDraft.value),bt(!1)}),v.pendantResetDimsBtn.addEventListener("click",()=>{Object.assign(w.pendant,os),v.pendantWidth.value=String(os.widthMm),v.pendantHeight.value=String(os.heightMm),v.pendantThick.value=String(os.thicknessMm),v.pendantBevel.value=String(os.edgeBevelMm),v.pendantDraft.value=String(os.draftAngleDeg),bt(!1)}),v.pendantAlloyPreset.addEventListener("change",()=>{const c=qs.find(o=>o.id===v.pendantAlloyPreset.value);c&&(w.pendant.alloyId=c.id,w.pendant.shrinkagePct=c.shrinkagePct,v.pendantShrinkSlider.value=String(c.shrinkagePct),bt(!1))}),v.pendantShrinkSlider.addEventListener("input",()=>{w.pendant.shrinkagePct=parseFloat(v.pendantShrinkSlider.value),bt(!1)}),v.pendantIncludeSprue.addEventListener("change",()=>{w.pendant.includeSprue=v.pendantIncludeSprue.checked,bt(!0)}),v.pendantSprueStyle.addEventListener("change",()=>{w.pendant.sprueStyle=v.pendantSprueStyle.value,bt(!1)}),v.pendantSprueDiam.addEventListener("input",()=>{w.pendant.sprueDiameterMm=parseFloat(v.pendantSprueDiam.value),bt(!1)}),v.pendantSprueLen.addEventListener("input",()=>{w.pendant.sprueLengthMm=parseFloat(v.pendantSprueLen.value),bt(!1)}),v.pendantSprueUpright.addEventListener("change",()=>{w.pendant.printOrientation=v.pendantSprueUpright.checked?"upright":"flat",bt(!0)}),v.pendantIncludeVents.addEventListener("change",()=>{w.pendant.includeVents=v.pendantIncludeVents.checked,bt(!1)});const a=()=>{w.flask.lengthIn=Math.max(1.5,parseFloat(v.flaskLenIn.value)||4.25),w.flask.widthIn=Math.max(1.5,parseFloat(v.flaskWidIn.value)||2.75),w.flask.diameterIn=Math.max(1.25,parseFloat(v.flaskDiamIn.value)||2.5),Xr();const{geometry:c,scale:o}=ps();c&&ms(c,o)};v.flaskShapeGroup.addEventListener("click",c=>{const o=c.target.closest("[data-fshape]");if(!o)return;w.flask.shape=o.dataset.fshape;for(const _ of v.flaskShapeGroup.querySelectorAll(".seg-btn"))_.classList.toggle("active",_===o);Xr();const{geometry:f,scale:m}=ps();f&&ms(f,m)}),v.flaskLenIn.addEventListener("input",a),v.flaskWidIn.addEventListener("input",a),v.flaskDiamIn.addEventListener("input",a),v.flaskRotateBtn.addEventListener("click",()=>{w.flask.rotated=!w.flask.rotated,Xr();const{geometry:c,scale:o}=ps();c&&ms(c,o)}),v.caliperToggleBtn.addEventListener("click",()=>{Al(!w.viewer.caliperActive)}),v.caliperClearBtn.addEventListener("click",Vi),v.clipAxisGroup.addEventListener("click",c=>{const o=c.target.closest("[data-axis]");if(o){w.viewer.clipAxis=o.dataset.axis;for(const f of v.clipAxisGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===o);v.clipSliderWrap.classList.toggle("hidden",w.viewer.clipAxis==="off"),qo()}}),v.clipSlider.addEventListener("input",()=>{const c=parseFloat(v.clipSlider.value);w.viewer.clipFraction=c/100,v.clipVal.textContent=`${c.toFixed(0)}%`,qo()}),v.viewerRotateGroup.addEventListener("click",c=>{const o=c.target.closest("[data-rot]");if(!o)return;const f=o.dataset.rot;$a(m=>{f==="x"?m.rotateX(Math.PI/2):f==="y"?m.rotateY(Math.PI/2):m.rotateZ(Math.PI/2)})}),v.viewerLayFlatBtn.addEventListener("click",()=>{var f;const c=tn();if(!c)return;const o=((f=c.boreInfo)==null?void 0:f.boreAxis)||"z";o!=="z"&&$a(m=>{o==="y"?m.rotateX(-Math.PI/2):o==="x"&&m.rotateY(Math.PI/2)})}),v.viewerStandUpBtn.addEventListener("click",()=>{var f;const c=tn();if(!c)return;const o=((f=c.boreInfo)==null?void 0:f.boreAxis)||"z";o!=="y"&&$a(m=>{o==="z"?m.rotateX(Math.PI/2):o==="x"&&m.rotateZ(Math.PI/2)})});const l=()=>{ar(),Ii(),w.mode==="viewer"&&vt(!1)};v.viewerResetAdjBtn.addEventListener("click",()=>{ua(),w.mode==="viewer"&&vt(!1)}),v.scaleModeGroup.addEventListener("click",c=>{const o=c.target.closest("[data-smode]");if(!o)return;w.viewer.scaleMode=o.dataset.smode;for(const m of v.scaleModeGroup.querySelectorAll(".seg-btn"))m.classList.toggle("active",m===o);const f=w.viewer.scaleMode==="deform";v.scaleDeformPanel.classList.toggle("hidden",!f),v.scalePercentPanel.classList.toggle("hidden",f),f&&ar(),Ii(),w.mode==="viewer"&&vt(!1)}),v.boreAxisGroup.addEventListener("click",c=>{const o=c.target.closest("[data-baxis]");if(!o)return;w.viewer.deform.forcedBoreAxis=o.dataset.baxis;for(const m of v.boreAxisGroup.querySelectorAll(".seg-btn"))m.classList.toggle("active",m===o);const f=tn();if(f){if(f.boreInfo=ca(f.geometry,w.viewer.deform.forcedBoreAxis),f.existingSprue=da(f.geometry,f.boreInfo),ia(),!w.viewer.deform.sizeTouched){const m=Hd(lr(f.boreInfo.innerDiameterMm));w.viewer.deform.targetUsSize=m,v.deformUsSize.value=String(m)}l()}}),v.showBoreGuide.addEventListener("change",()=>{w.viewer.deform.showBoreGuide=v.showBoreGuide.checked,w.mode==="viewer"&&vt(!1)}),v.deformUsSize.addEventListener("input",()=>{w.viewer.deform.sizeTouched=!0,w.viewer.deform.targetUsSize=parseFloat(v.deformUsSize.value),l()}),v.deformShrinkPct.addEventListener("input",()=>{w.viewer.deform.shrinkPct=parseFloat(v.deformShrinkPct.value),l()}),document.querySelectorAll("[data-deform-shrink]").forEach(c=>{c.addEventListener("click",()=>{const o=parseFloat(c.dataset.deformShrink);v.deformShrinkPct.value=String(o),w.viewer.deform.shrinkPct=o,l()})}),v.deformWidthPct.addEventListener("input",()=>{w.viewer.deform.widthScalePct=parseFloat(v.deformWidthPct.value),l()}),v.deformWallMm.addEventListener("input",()=>{w.viewer.deform.wallDeltaMm=parseFloat(v.deformWallMm.value),l()}),v.deformTaperPct.addEventListener("input",()=>{w.viewer.deform.bottomTaperPct=parseFloat(v.deformTaperPct.value),l()}),v.deformFlipTop.addEventListener("change",()=>{w.viewer.deform.flipTopBottom=v.deformFlipTop.checked,l()}),v.deformComfortMm.addEventListener("input",()=>{w.viewer.deform.comfortFitMm=parseFloat(v.deformComfortMm.value),l()}),v.deformDraftDeg.addEventListener("input",()=>{w.viewer.deform.draftDeg=parseFloat(v.deformDraftDeg.value),l()}),v.viewerScaleSlider.addEventListener("input",()=>{w.viewer.scaleFactor=parseFloat(v.viewerScaleSlider.value)/100,Ii(),w.mode==="viewer"&&vt(!1)}),document.querySelectorAll("[data-quick-scale]").forEach(c=>{c.addEventListener("click",()=>{const o=parseFloat(c.dataset.quickScale);v.viewerScaleSlider.value=String(o),w.viewer.scaleFactor=o/100,Ii(),w.mode==="viewer"&&vt(!1)})});const u=()=>{v.viewerSprueOptions.classList.toggle("hidden",!w.viewer.includeSprue),v.viewerSprueDesc.textContent=Bd[w.viewer.sprueStyle]||"",v.viewerSprueDiamVal.textContent=`${w.viewer.sprueDiameterMm.toFixed(2)} mm`,v.viewerSprueLenVal.textContent=`${w.viewer.sprueLengthMm.toFixed(0)} mm`,v.viewerSprueEmbedVal.textContent=`${w.viewer.sprueEmbedMm.toFixed(1)} mm`};u(),v.viewerSprueOverride.addEventListener("change",()=>{w.viewer.overrideSprueLock=v.viewerSprueOverride.checked,ia(),w.mode==="viewer"&&vt(!1)}),v.viewerIncludeSprue.addEventListener("change",()=>{v.viewerIncludeSprue.disabled||(w.viewer.includeSprue=v.viewerIncludeSprue.checked,u(),w.mode==="viewer"&&vt(!1))}),v.viewerSprueStyle.addEventListener("change",()=>{w.viewer.sprueStyle=v.viewerSprueStyle.value,u(),w.mode==="viewer"&&vt(!1)}),v.viewerSprueSideGroup.addEventListener("click",c=>{const o=c.target.closest("[data-side]");if(o){w.viewer.sprueSide=o.dataset.side;for(const f of v.viewerSprueSideGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===o);w.mode==="viewer"&&vt(!0)}}),v.viewerSprueDiam.addEventListener("input",()=>{w.viewer.sprueDiameterMm=parseFloat(v.viewerSprueDiam.value),u(),w.mode==="viewer"&&vt(!1)}),v.viewerSprueLen.addEventListener("input",()=>{w.viewer.sprueLengthMm=parseFloat(v.viewerSprueLen.value),u(),w.mode==="viewer"&&vt(!1)}),v.viewerSprueEmbed.addEventListener("input",()=>{w.viewer.sprueEmbedMm=parseFloat(v.viewerSprueEmbed.value),u(),w.mode==="viewer"&&vt(!1)}),v.viewerStandOnSprue.addEventListener("change",()=>{w.viewer.standOnSprueBase=v.viewerStandOnSprue.checked,w.mode==="viewer"&&vt(!0)}),v.viewerIncludeVents.addEventListener("change",()=>{w.viewer.includeVents=v.viewerIncludeVents.checked,w.mode==="viewer"&&vt(!1)}),v.materialGroup.addEventListener("click",c=>{const o=c.target.closest("[data-mat]");if(!o)return;w.viewport.materialPreset=o.dataset.mat;for(const m of v.materialGroup.querySelectorAll(".tb-btn"))m.classList.toggle("active",m===o);const f=w.viewport.materialPreset==="draft";v.draftLegend.classList.toggle("hidden",!f),Ys(),vt(!1)}),v.pullAxisGroup.addEventListener("click",c=>{const o=c.target.closest("[data-pull]");if(!o)return;mi(o.dataset.pull);const{geometry:f,scale:m}=ps();f&&(Vd(f,m),ms(f,m))}),v.toggleWireframe.addEventListener("click",()=>{w.viewport.wireframe=!w.viewport.wireframe,v.toggleWireframe.classList.toggle("active",w.viewport.wireframe),vt(!1)}),v.toggleParting.addEventListener("click",()=>{w.viewport.showPartingPlane=!w.viewport.showPartingPlane,v.toggleParting.classList.toggle("active",w.viewport.showPartingPlane),Mn.visible=w.viewport.showPartingPlane}),v.toggleFlask.addEventListener("click",()=>{w.flask.showFlask=!w.flask.showFlask,v.toggleFlask.classList.toggle("active",w.flask.showFlask),vn.visible=w.flask.showFlask}),v.toggleGrid.addEventListener("click",()=>{w.viewport.showGrid=!w.viewport.showGrid,v.toggleGrid.classList.toggle("active",w.viewport.showGrid),Ml.visible=w.viewport.showGrid}),v.cameraGroup.addEventListener("click",c=>{const o=c.target.closest("[data-cam]");o&&ds(o.dataset.cam)})}async function P_(){const i=window.location.hostname;if(!(i!=="127.0.0.1"&&i!=="localhost"))try{const e=await fetch("/api/preloaded");if(!e.ok)return;const t=await e.json();if(!Array.isArray(t)||t.length===0)return;for(const n of t){const s=await fetch(`/api/preloaded/${n.index}`);if(!s.ok)continue;const r=await s.arrayBuffer();na(n.name,r,r.byteLength)}w.viewer.files.length>0&&Pi("viewer")}catch{}}function Cl(){const i=v.viewport.clientWidth,e=v.viewport.clientHeight;i===0||e===0||(Ut.aspect=i/e,Ut.updateProjectionMatrix(),Zt.setSize(i,e,!0),Ys())}const D_=new ResizeObserver(Cl);D_.observe(v.viewport);function Wd(){requestAnimationFrame(Wd),Qe.update(),Zt.render(fn,Ut)}R_();Xr();Ii();Cl();_t(!0);Wd();P_();
