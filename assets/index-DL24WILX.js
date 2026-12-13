(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zo="183",us={ROTATE:0,DOLLY:1,PAN:2},ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hd=0,Ml=1,Wd=2,Pr=1,Xd=2,Bs=3,fi=0,Yt=1,Et=2,qn=0,hs=1,Sl=2,bl=3,yl=4,qd=5,Ti=100,Yd=101,$d=102,Zd=103,jd=104,Kd=200,Jd=201,Qd=202,eu=203,Va=204,Ga=205,tu=206,nu=207,iu=208,su=209,ru=210,au=211,ou=212,lu=213,cu=214,Ha=0,Wa=1,Xa=2,ms=3,qa=4,Ya=5,$a=6,Za=7,ko=0,du=1,uu=2,Dn=0,Wc=1,Xc=2,qc=3,Vo=4,Yc=5,$c=6,Zc=7,jc=300,Ni=301,gs=302,ia=303,sa=304,$r=306,ja=1e3,Wn=1001,Ka=1002,zt=1003,hu=1004,tr=1005,Wt=1006,ra=1007,Pi=1008,on=1009,Kc=1010,Jc=1011,qs=1012,Go=1013,In=1014,bn=1015,$n=1016,Ho=1017,Wo=1018,Ys=1020,Qc=35902,ed=35899,td=1021,nd=1022,yn=1023,Zn=1026,Di=1027,Xo=1028,qo=1029,_s=1030,Yo=1031,$o=1033,Dr=33776,Lr=33777,Ir=33778,Fr=33779,Ja=35840,Qa=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,oo=37490,lo=37491,co=37808,uo=37809,ho=37810,fo=37811,po=37812,mo=37813,go=37814,_o=37815,xo=37816,vo=37817,Mo=37818,So=37819,bo=37820,yo=37821,Eo=36492,wo=36494,To=36495,Ao=36283,Co=36284,Ro=36285,Po=36286,fu=3200,Zo=0,pu=1,oi="",rn="srgb",xs="srgb-linear",Or="linear",ot="srgb",Hi=7680,El=519,mu=512,gu=513,_u=514,jo=515,xu=516,vu=517,Ko=518,Mu=519,wl=35044,Tl="300 es",Pn=2e3,$s=2001;function Su(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bu(){const i=Br("canvas");return i.style.display="block",i}const Al={};function Cl(...i){const e="THREE."+i.shift();console.log(e,...i)}function id(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=id(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=id(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zr(...i){const e=i.join(" ");e in Al||(Al[e]=!0,Ne(...i))}function yu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Eu={[Ha]:Wa,[Xa]:$a,[qa]:Za,[ms]:Ya,[Wa]:Ha,[$a]:Xa,[Za]:qa,[Ya]:ms};class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rl=1234567;const Gs=Math.PI/180,Zs=180/Math.PI;function Ms(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Jo(i,e){return(i%e+e)%e}function wu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tu(i,e,t){return i!==e?(t-i)/(e-i):0}function Hs(i,e,t){return(1-t)*i+t*e}function Au(i,e,t,n){return Hs(i,e,1-Math.exp(-t*n))}function Cu(i,e=1){return e-Math.abs(Jo(i,e*2)-e)}function Ru(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Du(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lu(i,e){return i+Math.random()*(e-i)}function Iu(i){return i*(.5-Math.random())}function Fu(i){i!==void 0&&(Rl=i);let e=Rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uu(i){return i*Gs}function Nu(i){return i*Zs}function Ou(i){return(i&i-1)===0&&i!==0}function Bu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ku(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),d=r((e+n)/2),l=a((e+n)/2),u=r((e-n)/2),c=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*l,h*u,h*c,o*d);break;case"YZY":i.set(h*c,o*l,h*u,o*d);break;case"ZXZ":i.set(h*u,h*c,o*l,o*d);break;case"XZX":i.set(o*l,h*g,h*f,o*d);break;case"YXY":i.set(h*f,o*l,h*g,o*d);break;case"ZYZ":i.set(h*g,h*f,o*l,o*d);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function as(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Fi={DEG2RAD:Gs,RAD2DEG:Zs,generateUUID:Ms,clamp:$e,euclideanModulo:Jo,mapLinear:wu,inverseLerp:Tu,lerp:Hs,damp:Au,pingpong:Cu,smoothstep:Ru,smootherstep:Pu,randInt:Du,randFloat:Lu,randFloatSpread:Iu,seededRandom:Fu,degToRad:Uu,radToDeg:Nu,isPowerOfTwo:Ou,ceilPowerOfTwo:Bu,floorPowerOfTwo:zu,setQuaternionFromProperEuler:ku,normalize:Xt,denormalize:as};class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],d=n[s+1],l=n[s+2],u=n[s+3],c=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||h!==c||d!==f||l!==g){let m=h*c+d*f+l*g+u*_;m<0&&(c=-c,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,o=Math.sin(o*v)/y,h=h*p+c*o,d=d*p+f*o,l=l*p+g*o,u=u*p+_*o}else{h=h*p+c*o,d=d*p+f*o,l=l*p+g*o,u=u*p+_*o;const v=1/Math.sqrt(h*h+d*d+l*l+u*u);h*=v,d*=v,l*=v,u*=v}}e[t]=h,e[t+1]=d,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],h=n[s+1],d=n[s+2],l=n[s+3],u=r[a],c=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+l*u+h*f-d*c,e[t+1]=h*g+l*c+d*u-o*f,e[t+2]=d*g+l*f+o*c-h*u,e[t+3]=l*g-o*u-h*c-d*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,d=o(n/2),l=o(s/2),u=o(r/2),c=h(n/2),f=h(s/2),g=h(r/2);switch(a){case"XYZ":this._x=c*l*u+d*f*g,this._y=d*f*u-c*l*g,this._z=d*l*g+c*f*u,this._w=d*l*u-c*f*g;break;case"YXZ":this._x=c*l*u+d*f*g,this._y=d*f*u-c*l*g,this._z=d*l*g-c*f*u,this._w=d*l*u+c*f*g;break;case"ZXY":this._x=c*l*u-d*f*g,this._y=d*f*u+c*l*g,this._z=d*l*g+c*f*u,this._w=d*l*u-c*f*g;break;case"ZYX":this._x=c*l*u-d*f*g,this._y=d*f*u+c*l*g,this._z=d*l*g-c*f*u,this._w=d*l*u+c*f*g;break;case"YZX":this._x=c*l*u+d*f*g,this._y=d*f*u+c*l*g,this._z=d*l*g-c*f*u,this._w=d*l*u-c*f*g;break;case"XZY":this._x=c*l*u-d*f*g,this._y=d*f*u-c*l*g,this._z=d*l*g+c*f*u,this._w=d*l*u+c*f*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],d=t[2],l=t[6],u=t[10],c=n+o+u;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(l-h)*f,this._y=(r-d)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(l-h)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+d)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-d)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(h+l)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+d)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,d=t._z,l=t._w;return this._x=n*l+a*o+s*d-r*h,this._y=s*l+a*h+r*o-n*d,this._z=r*l+a*d+n*h-s*o,this._w=a*l-n*o-s*h-r*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-t;if(o<.9995){const d=Math.acos(o),l=Math.sin(d);h=Math.sin(h*d)/l,t=Math.sin(t*d)/l,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,d=2*(a*s-o*n),l=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+h*d+a*u-o*l,this.y=n+h*l+o*d-r*u,this.z=s+h*u+r*l-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const aa=new I,Pl=new Fn;class He{constructor(e,t,n,s,r,a,o,h,d){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,d)}set(e,t,n,s,r,a,o,h,d){const l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=h,l[6]=n,l[7]=a,l[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],d=n[1],l=n[4],u=n[7],c=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],M=s[7],T=s[2],w=s[5],C=s[8];return r[0]=a*_+o*v+h*T,r[3]=a*m+o*y+h*w,r[6]=a*p+o*M+h*C,r[1]=d*_+l*v+u*T,r[4]=d*m+l*y+u*w,r[7]=d*p+l*M+u*C,r[2]=c*_+f*v+g*T,r[5]=c*m+f*y+g*w,r[8]=c*p+f*M+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],d=e[7],l=e[8];return t*a*l-t*o*d-n*r*l+n*o*h+s*r*d-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],d=e[7],l=e[8],u=l*a-o*d,c=o*h-l*r,f=d*r-a*h,g=t*u+n*c+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*d-l*n)*_,e[2]=(o*n-s*a)*_,e[3]=c*_,e[4]=(l*t-s*h)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*h-d*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const h=Math.cos(r),d=Math.sin(r);return this.set(n*h,n*d,-n*(h*a+d*o)+a+e,-s*d,s*h,-s*(-d*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oa.makeScale(e,t)),this}rotate(e){return this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oa=new He,Dl=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vu(){const i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:Or,toXYZ:Dl,fromXYZ:Ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Dl,fromXYZ:Ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}const nt=Vu();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wi;class Gu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wi===void 0&&(Wi=Br("canvas")),Wi.width=e.width,Wi.height=e.height;const s=Wi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hu=0;class Qo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(la(s[a].image)):r.push(la(s[a]))}else r=la(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function la(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let Wu=0;const ca=new I;class $t extends Oi{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=Wn,s=Wn,r=Wt,a=Pi,o=yn,h=on,d=$t.DEFAULT_ANISOTROPY,l=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Ms(),this.name="",this.source=new Qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ja:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ja:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=jc;$t.DEFAULT_ANISOTROPY=1;class St{constructor(e=0,t=0,n=0,s=1){St.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,d=h[0],l=h[4],u=h[8],c=h[1],f=h[5],g=h[9],_=h[2],m=h[6],p=h[10];if(Math.abs(l-c)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+c)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(d+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(d+1)/2,M=(f+1)/2,T=(p+1)/2,w=(l+c)/4,C=(u+_)/4,x=(g+m)/4;return y>M&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=C/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=x/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=x/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(c-l)*(c-l));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(c-l)/v,this.w=Math.acos((d+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xu extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new $t(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Xu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sd extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qu extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lt{constructor(e,t,n,s,r,a,o,h,d,l,u,c,f,g,_,m){lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,d,l,u,c,f,g,_,m)}set(e,t,n,s,r,a,o,h,d,l,u,c,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=d,p[6]=l,p[10]=u,p[14]=c,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),d=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const c=a*l,f=a*u,g=o*l,_=o*u;t[0]=h*l,t[4]=-h*u,t[8]=d,t[1]=f+g*d,t[5]=c-_*d,t[9]=-o*h,t[2]=_-c*d,t[6]=g+f*d,t[10]=a*h}else if(e.order==="YXZ"){const c=h*l,f=h*u,g=d*l,_=d*u;t[0]=c+_*o,t[4]=g*o-f,t[8]=a*d,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=f*o-g,t[6]=_+c*o,t[10]=a*h}else if(e.order==="ZXY"){const c=h*l,f=h*u,g=d*l,_=d*u;t[0]=c-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*l,t[9]=_-c*o,t[2]=-a*d,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){const c=a*l,f=a*u,g=o*l,_=o*u;t[0]=h*l,t[4]=g*d-f,t[8]=c*d+_,t[1]=h*u,t[5]=_*d+c,t[9]=f*d-g,t[2]=-d,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){const c=a*h,f=a*d,g=o*h,_=o*d;t[0]=h*l,t[4]=_-c*u,t[8]=g*u+f,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-d*l,t[6]=f*u+g,t[10]=c-_*u}else if(e.order==="XZY"){const c=a*h,f=a*d,g=o*h,_=o*d;t[0]=h*l,t[4]=-u,t[8]=d*l,t[1]=c*u+_,t[5]=a*l,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*l,t[10]=_*u+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yu,e,$u)}lookAt(e,t,n){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Qn.crossVectors(n,nn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Qn.crossVectors(n,nn)),Qn.normalize(),nr.crossVectors(nn,Qn),s[0]=Qn.x,s[4]=nr.x,s[8]=nn.x,s[1]=Qn.y,s[5]=nr.y,s[9]=nn.y,s[2]=Qn.z,s[6]=nr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],d=n[12],l=n[1],u=n[5],c=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],M=n[11],T=n[15],w=s[0],C=s[4],x=s[8],E=s[12],F=s[1],P=s[5],L=s[9],B=s[13],H=s[2],O=s[6],U=s[10],V=s[14],J=s[3],Q=s[7],ne=s[11],ue=s[15];return r[0]=a*w+o*F+h*H+d*J,r[4]=a*C+o*P+h*O+d*Q,r[8]=a*x+o*L+h*U+d*ne,r[12]=a*E+o*B+h*V+d*ue,r[1]=l*w+u*F+c*H+f*J,r[5]=l*C+u*P+c*O+f*Q,r[9]=l*x+u*L+c*U+f*ne,r[13]=l*E+u*B+c*V+f*ue,r[2]=g*w+_*F+m*H+p*J,r[6]=g*C+_*P+m*O+p*Q,r[10]=g*x+_*L+m*U+p*ne,r[14]=g*E+_*B+m*V+p*ue,r[3]=v*w+y*F+M*H+T*J,r[7]=v*C+y*P+M*O+T*Q,r[11]=v*x+y*L+M*U+T*ne,r[15]=v*E+y*B+M*V+T*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],d=e[13],l=e[2],u=e[6],c=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],v=h*f-d*c,y=o*f-d*u,M=o*c-h*u,T=a*f-d*l,w=a*c-h*l,C=a*u-o*l;return t*(_*v-m*y+p*M)-n*(g*v-m*T+p*w)+s*(g*y-_*T+p*C)-r*(g*M-_*w+m*C)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],d=e[7],l=e[8],u=e[9],c=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=t*o-n*a,y=t*h-s*a,M=t*d-r*a,T=n*h-s*o,w=n*d-r*o,C=s*d-r*h,x=l*_-u*g,E=l*m-c*g,F=l*p-f*g,P=u*m-c*_,L=u*p-f*_,B=c*p-f*m,H=v*B-y*L+M*P+T*F-w*E+C*x;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/H;return e[0]=(o*B-h*L+d*P)*O,e[1]=(s*L-n*B-r*P)*O,e[2]=(_*C-m*w+p*T)*O,e[3]=(c*w-u*C-f*T)*O,e[4]=(h*F-a*B-d*E)*O,e[5]=(t*B-s*F+r*E)*O,e[6]=(m*M-g*C-p*y)*O,e[7]=(l*C-c*M+f*y)*O,e[8]=(a*L-o*F+d*x)*O,e[9]=(n*F-t*L-r*x)*O,e[10]=(g*w-_*M+p*v)*O,e[11]=(u*M-l*w-f*v)*O,e[12]=(o*E-a*P-h*x)*O,e[13]=(t*P-n*E+s*x)*O,e[14]=(_*y-g*T-m*v)*O,e[15]=(l*T-u*y+c*v)*O,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,d=r*a,l=r*o;return this.set(d*a+n,d*o-s*h,d*h+s*o,0,d*o+s*h,l*o+n,l*h-s*a,0,d*h-s*o,l*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,d=r+r,l=a+a,u=o+o,c=r*d,f=r*l,g=r*u,_=a*l,m=a*u,p=o*u,v=h*d,y=h*l,M=h*u,T=n.x,w=n.y,C=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+M)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(c+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+y)*C,s[9]=(m-v)*C,s[10]=(1-(c+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xi.set(s[0],s[1],s[2]).length();const o=Xi.set(s[4],s[5],s[6]).length(),h=Xi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);const d=1/a,l=1/o,u=1/h;return mn.elements[0]*=d,mn.elements[1]*=d,mn.elements[2]*=d,mn.elements[4]*=l,mn.elements[5]*=l,mn.elements[6]*=l,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=h,this}makePerspective(e,t,n,s,r,a,o=Pn,h=!1){const d=this.elements,l=2*r/(t-e),u=2*r/(n-s),c=(t+e)/(t-e),f=(n+s)/(n-s);let g,_;if(h)g=r/(a-r),_=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===$s)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return d[0]=l,d[4]=0,d[8]=c,d[12]=0,d[1]=0,d[5]=u,d[9]=f,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=_,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pn,h=!1){const d=this.elements,l=2/(t-e),u=2/(n-s),c=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,_;if(h)g=1/(a-r),_=a/(a-r);else if(o===Pn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===$s)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return d[0]=l,d[4]=0,d[8]=0,d[12]=c,d[1]=0,d[5]=u,d[9]=0,d[13]=f,d[2]=0,d[6]=0,d[10]=g,d[14]=_,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Xi=new I,mn=new lt,Yu=new I(0,0,0),$u=new I(1,1,1),Qn=new I,nr=new I,nn=new I,Il=new lt,Fl=new Fn;class En{constructor(e=0,t=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],d=s[5],l=s[9],u=s[2],c=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,d),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,d),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,d),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Il.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Il,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class el{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zu=0;const Ul=new I,qi=new Fn,On=new lt,ir=new I,As=new I,ju=new I,Ku=new Fn,Nl=new I(1,0,0),Ol=new I(0,1,0),Bl=new I(0,0,1),zl={type:"added"},Ju={type:"removed"},Yi={type:"childadded",child:null},da={type:"childremoved",child:null};class Ut extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ut.DEFAULT_UP.clone();const e=new I,t=new En,n=new Fn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new He}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(Nl,e)}rotateY(e){return this.rotateOnAxis(Ol,e)}rotateZ(e){return this.rotateOnAxis(Bl,e)}translateOnAxis(e,t){return Ul.copy(e).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nl,e)}translateY(e){return this.translateOnAxis(Ol,e)}translateZ(e){return this.translateOnAxis(Bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ir.copy(e):ir.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(As,ir,this.up):On.lookAt(ir,As,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(On),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zl),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ju),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zl),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const h=o.shapes;if(Array.isArray(h))for(let d=0,l=h.length;d<l;d++){const u=h[d];r(e.shapes,u)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let h=0,d=this.material.length;h<d;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){const o=a(e.geometries),h=a(e.materials),d=a(e.textures),l=a(e.images),u=a(e.shapes),c=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),d.length>0&&(n.textures=d),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),c.length>0&&(n.skeletons=c),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const h=[];for(const d in o){const l=o[d];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ut.DEFAULT_UP=new I(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xn extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qu={type:"move"};class ua{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,h=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(d,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],c=l.position.distanceTo(u.position),f=.02,g=.005;d.inputState.pinching&&c>f+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&c<=f-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qu)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},sr={h:0,s:0,l:0};function ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Jo(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ha(a,r,e+1/3),this.g=ha(a,r,e),this.b=ha(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const n=rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return nt.workingToColorSpace(Gt.copy(this),e),Math.round($e(Gt.r*255,0,255))*65536+Math.round($e(Gt.g*255,0,255))*256+Math.round($e(Gt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Gt.copy(this),t);const n=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let h,d;const l=(o+a)/2;if(o===a)h=0,d=0;else{const u=a-o;switch(d=l<=.5?u/(a+o):u/(2-a-o),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return e.h=h,e.s=d,e.l=l,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=rn){nt.workingToColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,s=Gt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(sr);const n=Hs(ei.h,sr.h,t),s=Hs(ei.s,sr.s,t),r=Hs(ei.l,sr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new je;je.NAMES=rd;class ad extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const gn=new I,Bn=new I,fa=new I,zn=new I,$i=new I,Zi=new I,kl=new I,pa=new I,ma=new I,ga=new I,_a=new St,xa=new St,va=new St;class Sn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),Bn.subVectors(n,t),fa.subVectors(e,t);const a=gn.dot(gn),o=gn.dot(Bn),h=gn.dot(fa),d=Bn.dot(Bn),l=Bn.dot(fa),u=a*d-o*o;if(u===0)return r.set(0,0,0),null;const c=1/u,f=(d*h-o*l)*c,g=(a*l-o*h)*c;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,zn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,zn.x),h.addScaledVector(a,zn.y),h.addScaledVector(o,zn.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return _a.setScalar(0),xa.setScalar(0),va.setScalar(0),_a.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),va.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_a,r.x),a.addScaledVector(xa,r.y),a.addScaledVector(va,r.z),a}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),Bn.subVectors(e,t),gn.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),gn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;$i.subVectors(s,n),Zi.subVectors(r,n),pa.subVectors(e,n);const h=$i.dot(pa),d=Zi.dot(pa);if(h<=0&&d<=0)return t.copy(n);ma.subVectors(e,s);const l=$i.dot(ma),u=Zi.dot(ma);if(l>=0&&u<=l)return t.copy(s);const c=h*u-l*d;if(c<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(n).addScaledVector($i,a);ga.subVectors(e,r);const f=$i.dot(ga),g=Zi.dot(ga);if(g>=0&&f<=g)return t.copy(r);const _=f*d-h*g;if(_<=0&&d>=0&&g<=0)return o=d/(d-g),t.copy(n).addScaledVector(Zi,o);const m=l*g-f*u;if(m<=0&&u-l>=0&&f-g>=0)return kl.subVectors(r,s),o=(u-l)/(u-l+(f-g)),t.copy(s).addScaledVector(kl,o);const p=1/(m+_+c);return a=_*p,o=c*p,t.copy(n).addScaledVector($i,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Un{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),ar.subVectors(this.max,Cs),ji.subVectors(e.a,Cs),Ki.subVectors(e.b,Cs),Ji.subVectors(e.c,Cs),ti.subVectors(Ki,ji),ni.subVectors(Ji,Ki),vi.subVectors(ji,Ji);let t=[0,-ti.z,ti.y,0,-ni.z,ni.y,0,-vi.z,vi.y,ti.z,0,-ti.x,ni.z,0,-ni.x,vi.z,0,-vi.x,-ti.y,ti.x,0,-ni.y,ni.x,0,-vi.y,vi.x,0];return!Ma(t,ji,Ki,Ji,ar)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,ji,Ki,Ji,ar))?!1:(or.crossVectors(ti,ni),t=[or.x,or.y,or.z],Ma(t,ji,Ki,Ji,ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new I,new I,new I,new I,new I,new I,new I,new I],_n=new I,rr=new Un,ji=new I,Ki=new I,Ji=new I,ti=new I,ni=new I,vi=new I,Cs=new I,ar=new I,or=new I,Mi=new I;function Ma(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mi.fromArray(i,r);const o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),h=e.dot(Mi),d=t.dot(Mi),l=n.dot(Mi);if(Math.max(-Math.max(h,d,l),Math.min(h,d,l))>o)return!1}return!0}const Tt=new I,lr=new ze;let eh=0;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wl,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=as(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=as(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=as(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=as(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=as(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wl&&(e.usage=this.usage),e}}class od extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ld extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class xt extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const th=new Un,Rs=new I,Sa=new I;class Bi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):th.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);const t=Rs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Sa)),this.expandByPoint(Rs.copy(e.center).sub(Sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let nh=0;const un=new lt,ba=new Ut,Qi=new I,sn=new Un,Ps=new Un,It=new I;class vt extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Su(e)?ld:od)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(sn.min,Ps.min),sn.expandByPoint(It),It.addVectors(sn.max,Ps.max),sn.expandByPoint(It)):(sn.expandByPoint(Ps.min),sn.expandByPoint(Ps.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],h=this.morphTargetsRelative;for(let d=0,l=o.count;d<l;d++)It.fromBufferAttribute(o,d),h&&(Qi.fromBufferAttribute(e,d),It.add(Qi)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],h=[];for(let x=0;x<n.count;x++)o[x]=new I,h[x]=new I;const d=new I,l=new I,u=new I,c=new ze,f=new ze,g=new ze,_=new I,m=new I;function p(x,E,F){d.fromBufferAttribute(n,x),l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,F),c.fromBufferAttribute(r,x),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,F),l.sub(d),u.sub(d),f.sub(c),g.sub(c);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(l).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(l,-g.x).multiplyScalar(P),o[x].add(_),o[E].add(_),o[F].add(_),h[x].add(m),h[E].add(m),h[F].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let x=0,E=v.length;x<E;++x){const F=v[x],P=F.start,L=F.count;for(let B=P,H=P+L;B<H;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const y=new I,M=new I,T=new I,w=new I;function C(x){T.fromBufferAttribute(s,x),w.copy(T);const E=o[x];y.copy(E),y.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(w,E);const P=M.dot(h[x])<0?-1:1;a.setXYZW(x,y.x,y.y,y.z,P)}for(let x=0,E=v.length;x<E;++x){const F=v[x],P=F.start,L=F.count;for(let B=P,H=P+L;B<H;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,f=n.count;c<f;c++)n.setXYZ(c,0,0,0);const s=new I,r=new I,a=new I,o=new I,h=new I,d=new I,l=new I,u=new I;if(e)for(let c=0,f=e.count;c<f;c+=3){const g=e.getX(c+0),_=e.getX(c+1),m=e.getX(c+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,m),o.add(l),h.add(l),d.add(l),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let c=0,f=t.count;c<f;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),a.fromBufferAttribute(t,c+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),n.setXYZ(c+0,l.x,l.y,l.z),n.setXYZ(c+1,l.x,l.y,l.z),n.setXYZ(c+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,h){const d=o.array,l=o.itemSize,u=o.normalized,c=new d.constructor(h.length*l);let f=0,g=0;for(let _=0,m=h.length;_<m;_++){o.isInterleavedBufferAttribute?f=h[_]*o.data.stride+o.offset:f=h[_]*l;for(let p=0;p<l;p++)c[g++]=d[f++]}return new Nt(c,l,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vt,n=this.index.array,s=this.attributes;for(const o in s){const h=s[o],d=e(h,n);t.setAttribute(o,d)}const r=this.morphAttributes;for(const o in r){const h=[],d=r[o];for(let l=0,u=d.length;l<u;l++){const c=d[l],f=e(c,n);h.push(f)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,h=a.length;o<h;o++){const d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const d in h)h[d]!==void 0&&(e[d]=h[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const d=n[h];e.data.attributes[h]=d.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const d=this.morphAttributes[h],l=[];for(let u=0,c=d.length;u<c;u++){const f=d[u];l.push(f.toJSON(e.data))}l.length>0&&(s[h]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const d in s){const l=s[d];this.setAttribute(d,l.clone(t))}const r=e.morphAttributes;for(const d in r){const l=[],u=r[d];for(let c=0,f=u.length;c<f;c++)l.push(u[c].clone(t));this.morphAttributes[d]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,l=a.length;d<l;d++){const u=a[d];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let ih=0;class zi extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=hs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const h=r[o];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Vn=new I,ya=new I,cr=new I,ii=new I,Ea=new I,dr=new I,wa=new I;class Zr{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ya.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),ii.copy(this.origin).sub(ya);const r=e.distanceTo(t)*.5,a=-this.direction.dot(cr),o=ii.dot(this.direction),h=-ii.dot(cr),d=ii.lengthSq(),l=Math.abs(1-a*a);let u,c,f,g;if(l>0)if(u=a*h-o,c=a*o-h,g=r*l,u>=0)if(c>=-g)if(c<=g){const _=1/l;u*=_,c*=_,f=u*(u+a*c+2*o)+c*(a*u+c+2*h)+d}else c=r,u=Math.max(0,-(a*c+o)),f=-u*u+c*(c+2*h)+d;else c=-r,u=Math.max(0,-(a*c+o)),f=-u*u+c*(c+2*h)+d;else c<=-g?(u=Math.max(0,-(-a*r+o)),c=u>0?-r:Math.min(Math.max(-r,-h),r),f=-u*u+c*(c+2*h)+d):c<=g?(u=0,c=Math.min(Math.max(-r,-h),r),f=c*(c+2*h)+d):(u=Math.max(0,-(a*r+o)),c=u>0?r:Math.min(Math.max(-r,-h),r),f=-u*u+c*(c+2*h)+d);else c=a>0?-r:r,u=Math.max(0,-(a*c+o)),f=-u*u+c*(c+2*h)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ya).addScaledVector(cr,c),f}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h;const d=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,c=this.origin;return d>=0?(n=(e.min.x-c.x)*d,s=(e.max.x-c.x)*d):(n=(e.max.x-c.x)*d,s=(e.min.x-c.x)*d),l>=0?(r=(e.min.y-c.y)*l,a=(e.max.y-c.y)*l):(r=(e.max.y-c.y)*l,a=(e.min.y-c.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-c.z)*u,h=(e.max.z-c.z)*u):(o=(e.max.z-c.z)*u,h=(e.min.z-c.z)*u),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){Ea.subVectors(t,e),dr.subVectors(n,e),wa.crossVectors(Ea,dr);let a=this.direction.dot(wa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ii.subVectors(this.origin,e);const h=o*this.direction.dot(dr.crossVectors(ii,dr));if(h<0)return null;const d=o*this.direction.dot(Ea.cross(ii));if(d<0||h+d>a)return null;const l=-o*ii.dot(wa);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nn extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vl=new lt,Si=new Zr,ur=new Bi,Gl=new I,hr=new I,fr=new I,pr=new I,Ta=new I,mr=new I,Hl=new I,gr=new I;class ft extends Ut{constructor(e=new vt,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){mr.set(0,0,0);for(let h=0,d=r.length;h<d;h++){const l=o[h],u=r[h];l!==0&&(Ta.fromBufferAttribute(u,e),a?mr.addScaledVector(Ta,l):mr.addScaledVector(Ta.sub(t),l))}t.add(mr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(ur.containsPoint(Si.origin)===!1&&(Si.intersectSphere(ur,Gl)===null||Si.origin.distanceToSquared(Gl)>(e.far-e.near)**2))&&(Vl.copy(r).invert(),Si.copy(e.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,d=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,c=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=c.length;g<_;g++){const m=c[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,T=y;M<T;M+=3){const w=o.getX(M),C=o.getX(M+1),x=o.getX(M+2);s=_r(this,p,e,n,d,l,u,w,C,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=_r(this,a,e,n,d,l,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,_=c.length;g<_;g++){const m=c[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(h.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,T=y;M<T;M+=3){const w=M,C=M+1,x=M+2;s=_r(this,p,e,n,d,l,u,w,C,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(h.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,y=m+1,M=m+2;s=_r(this,a,e,n,d,l,u,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function sh(i,e,t,n,s,r,a,o){let h;if(e.side===Yt?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===fi,o),h===null)return null;gr.copy(o),gr.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(gr);return d<t.near||d>t.far?null:{distance:d,point:gr.clone(),object:i}}function _r(i,e,t,n,s,r,a,o,h,d){i.getVertexPosition(o,hr),i.getVertexPosition(h,fr),i.getVertexPosition(d,pr);const l=sh(i,e,t,n,hr,fr,pr,Hl);if(l){const u=new I;Sn.getBarycoord(Hl,hr,fr,pr,u),s&&(l.uv=Sn.getInterpolatedAttribute(s,o,h,d,u,new ze)),r&&(l.uv1=Sn.getInterpolatedAttribute(r,o,h,d,u,new ze)),a&&(l.normal=Sn.getInterpolatedAttribute(a,o,h,d,u,new I),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const c={a:o,b:h,c:d,normal:new I,materialIndex:0};Sn.getNormal(hr,fr,pr,c.normal),l.face=c,l.barycoord=u}return l}class cd extends $t{constructor(e=null,t=1,n=1,s,r,a,o,h,d=zt,l=zt,u,c){super(null,a,o,h,d,l,s,r,u,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wl extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const es=new lt,Xl=new lt,xr=[],ql=new Un,rh=new lt,Ds=new ft,Ls=new Bi;class ah extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),ql.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(ql)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),Ls.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),e.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),Xl.multiplyMatrices(n,es),Ds.matrixWorld=Xl,Ds.raycast(e,xr);for(let a=0,o=xr.length;a<o;a++){const h=xr[a];h.instanceId=r,h.object=this,t.push(h)}xr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cd(new Float32Array(s*this.count),s,this.count,Xo,bn));const r=this.morphTexture.source.data.data;let a=0;for(let d=0;d<n.length;d++)a+=n[d];const o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Aa=new I,oh=new I,lh=new He;class Hn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Aa.subVectors(n,t).cross(oh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lh.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bi=new Bi,ch=new ze(.5,.5),vr=new I;class tl{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],d=r[3],l=r[4],u=r[5],c=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(d-a,f-l,p-g,T-v).normalize(),s[1].setComponents(d+a,f+l,p+g,T+v).normalize(),s[2].setComponents(d+o,f+u,p+_,T+y).normalize(),s[3].setComponents(d-o,f-u,p-_,T-y).normalize(),n)s[4].setComponents(h,c,m,M).normalize(),s[5].setComponents(d-h,f-c,p-m,T-M).normalize();else if(s[4].setComponents(d-h,f-c,p-m,T-M).normalize(),t===Pn)s[5].setComponents(d+h,f+c,p+m,T+M).normalize();else if(t===$s)s[5].setComponents(h,c,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);const t=ch.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(vr.x=s.normal.x>0?e.max.x:e.min.x,vr.y=s.normal.y>0?e.max.y:e.min.y,vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ss extends zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const kr=new I,Vr=new I,Yl=new lt,Is=new Zr,Mr=new Bi,Ca=new I,$l=new I;class jr extends Ut{constructor(e=new vt,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)kr.fromBufferAttribute(t,s-1),Vr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=kr.distanceTo(Vr);e.setAttribute("lineDistance",new xt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,e.ray.intersectsSphere(Mr)===!1)return;Yl.copy(s).invert(),Is.copy(e.ray).applyMatrix4(Yl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,d=this.isLineSegments?2:1,l=n.index,c=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=d){const p=l.getX(_),v=l.getX(_+1),y=Sr(this,e,Is,h,p,v,_);y&&t.push(y)}if(this.isLineLoop){const _=l.getX(g-1),m=l.getX(f),p=Sr(this,e,Is,h,_,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=d){const p=Sr(this,e,Is,h,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Sr(this,e,Is,h,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(kr.fromBufferAttribute(o,s),Vr.fromBufferAttribute(o,r),t.distanceSqToSegment(kr,Vr,Ca,$l)>n)return;Ca.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(Ca);if(!(d<e.near||d>e.far))return{distance:d,point:$l.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Zl=new I,jl=new I;class dh extends jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zl.fromBufferAttribute(t,s),jl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zl.distanceTo(jl);e.setAttribute("lineDistance",new xt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uh extends jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class dd extends $t{constructor(e=[],t=Ni,n,s,r,a,o,h,d,l){super(e,t,n,s,r,a,o,h,d,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class js extends $t{constructor(e,t,n=In,s,r,a,o=zt,h=zt,d,l=Zn,u=1){if(l!==Zn&&l!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:u};super(c,s,r,a,o,h,l,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class hh extends js{constructor(e,t=In,n=Ni,s,r,a=zt,o=zt,h,d=Zn){const l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,s,r,a,o,h,d),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ud extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bs extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],d=[],l=[],u=[];let c=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(u,2));function g(_,m,p,v,y,M,T,w,C,x,E){const F=M/C,P=T/x,L=M/2,B=T/2,H=w/2,O=C+1,U=x+1;let V=0,J=0;const Q=new I;for(let ne=0;ne<U;ne++){const ue=ne*P-B;for(let ae=0;ae<O;ae++){const Me=ae*F-L;Q[_]=Me*v,Q[m]=ue*y,Q[p]=H,d.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=w>0?1:-1,l.push(Q.x,Q.y,Q.z),u.push(ae/C),u.push(1-ne/x),V+=1}}for(let ne=0;ne<x;ne++)for(let ue=0;ue<C;ue++){const ae=c+ue+O*ne,Me=c+ue+O*(ne+1),We=c+(ue+1)+O*(ne+1),Ge=c+(ue+1)+O*ne;h.push(ae,Me,Ge),h.push(Me,We,Ge),J+=6}o.addGroup(f,J,E),f+=J,c+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class nl extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};const d=this;s=Math.floor(s),r=Math.floor(r);const l=[],u=[],c=[],f=[];let g=0;const _=[],m=n/2;let p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(f,2));function v(){const M=new I,T=new I;let w=0;const C=(t-e)/n;for(let x=0;x<=r;x++){const E=[],F=x/r,P=F*(t-e)+e;for(let L=0;L<=s;L++){const B=L/s,H=B*h+o,O=Math.sin(H),U=Math.cos(H);T.x=P*O,T.y=-F*n+m,T.z=P*U,u.push(T.x,T.y,T.z),M.set(O,C,U).normalize(),c.push(M.x,M.y,M.z),f.push(B,1-F),E.push(g++)}_.push(E)}for(let x=0;x<s;x++)for(let E=0;E<r;E++){const F=_[E][x],P=_[E+1][x],L=_[E+1][x+1],B=_[E][x+1];(e>0||E!==0)&&(l.push(F,P,B),w+=3),(t>0||E!==r-1)&&(l.push(P,L,B),w+=3)}d.addGroup(p,w,0),p+=w}function y(M){const T=g,w=new ze,C=new I;let x=0;const E=M===!0?e:t,F=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*F,0),c.push(0,F,0),f.push(.5,.5),g++;const P=g;for(let L=0;L<=s;L++){const H=L/s*h+o,O=Math.cos(H),U=Math.sin(H);C.x=E*U,C.y=m*F,C.z=E*O,u.push(C.x,C.y,C.z),c.push(0,F,0),w.x=O*.5+.5,w.y=U*.5*F+.5,f.push(w.x,w.y),g++}for(let L=0;L<s;L++){const B=T+L,H=P+L;M===!0?l.push(H,H+1,B):l.push(H+1,H,B),x+=3}d.addGroup(p,x,M===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ys extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),d=o+1,l=h+1,u=e/o,c=t/h,f=[],g=[],_=[],m=[];for(let p=0;p<l;p++){const v=p*c-a;for(let y=0;y<d;y++){const M=y*u-r;g.push(M,-v,0),_.push(0,0,1),m.push(y/o),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let v=0;v<o;v++){const y=v+d*p,M=v+d*(p+1),T=v+1+d*(p+1),w=v+1+d*p;f.push(y,M,w),f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.width,e.height,e.widthSegments,e.heightSegments)}}class il extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(a+o,Math.PI);let d=0;const l=[],u=new I,c=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],y=p/n;let M=0;p===0&&a===0?M=.5/t:p===n&&h===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){const w=T/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),c.copy(u).normalize(),_.push(c.x,c.y,c.z),m.push(w+M,1-y),v.push(d++)}l.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const y=l[p][v+1],M=l[p][v],T=l[p+1][v],w=l[p+1][v+1];(p!==0||a>0)&&f.push(y,M,w),(p!==n-1||h<Math.PI)&&f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=vs(i[t]);for(const s in n)e[s]=n[s]}return e}function fh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const ph={clone:vs,merge:qt};var mh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mh,this.fragmentShader=gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=fh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _h extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Li extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xh extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vh extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mh extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Sh extends Ss{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Kl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Jl(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Jl(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jl(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class bh{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,h;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return d.push(l,u),this},this.removeHandler=function(l){const u=d.indexOf(l);return u!==-1&&d.splice(u,2),this},this.getHandler=function(l){for(let u=0,c=d.length;u<c;u+=2){const f=d[u],g=d[u+1];if(f.global&&(f.lastIndex=0),f.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const yh=new bh;class sl{constructor(e){this.manager=e!==void 0?e:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}sl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gn={};class Eh extends Error{constructor(e,t){super(e),this.response=t}}class wh extends sl{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Kl.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Gn[e]!==void 0){Gn[e].push({onLoad:t,onProgress:n,onError:s});return}Gn[e]=[],Gn[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,h=this.responseType;fetch(a).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const l=Gn[e],u=d.body.getReader(),c=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),f=c?parseInt(c):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:M})=>{if(y)p.close();else{_+=M.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let w=0,C=l.length;w<C;w++){const x=l[w];x.onProgress&&x.onProgress(T)}p.enqueue(M),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Eh(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(h){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(l=>new DOMParser().parseFromString(l,o));case"json":return d.json();default:if(o==="")return d.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),c=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(c);return d.arrayBuffer().then(g=>f.decode(g))}}}).then(d=>{Kl.add(`file:${e}`,d);const l=Gn[e];delete Gn[e];for(let u=0,c=l.length;u<c;u++){const f=l[u];f.onLoad&&f.onLoad(d)}}).catch(d=>{const l=Gn[e];if(l===void 0)throw this.manager.itemError(e),d;delete Gn[e];for(let u=0,c=l.length;u<c;u++){const f=l[u];f.onError&&f.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class fd extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ra=new lt,Ql=new I,ec=new I;class pd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ql.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ql),ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ec),t.updateMatrixWorld(),Ra.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===$s||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ra)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const br=new I,yr=new Fn,An=new I;class md extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(br,yr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,yr,An.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(br,yr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,yr,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const si=new I,tc=new ze,nc=new ze;class an extends md{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/d,s*=a.width/h,n*=a.height/d}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Th extends pd{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}}class Ah extends fd{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class rl extends md{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,o-=l*this.view.offsetY,h=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ch extends pd{constructor(){super(new rl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class al extends fd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ts=-90,ns=1;class Rh extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(ts,ns,e,t);s.layers=this.layers,this.add(s);const r=new an(ts,ns,e,t);r.layers=this.layers,this.add(r);const a=new an(ts,ns,e,t);a.layers=this.layers,this.add(a);const o=new an(ts,ns,e,t);o.layers=this.layers,this.add(o);const h=new an(ts,ns,e,t);h.layers=this.layers,this.add(h);const d=new an(ts,ns,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(const d of t)this.remove(d);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,h,d,l]=this.children,u=e.getRenderTarget(),c=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,c,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ph extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ic=new lt;class Qs{constructor(e,t,n=0,s=1/0){this.ray=new Zr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new el,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ic.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ic),this}intersectObject(e,t=!0,n=[]){return Do(e,this,n,t),n.sort(sc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Do(e[s],this,n,t);return n.sort(sc),n}}function sc(i,e){return i.distance-e.distance}function Do(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Do(r[a],e,t,!0)}}class rc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=$e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos($e(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gd extends dh{constructor(e=10,t=10,n=4473924,s=8947848){n=new je(n),s=new je(s);const r=t/2,a=e/t,o=e/2,h=[],d=[];for(let c=0,f=0,g=-o;c<=t;c++,g+=a){h.push(-o,0,g,o,0,g),h.push(g,0,-o,g,0,o);const _=c===r?n:s;_.toArray(d,f),f+=3,_.toArray(d,f),f+=3,_.toArray(d,f),f+=3,_.toArray(d,f),f+=3}const l=new vt;l.setAttribute("position",new xt(h,3)),l.setAttribute("color",new xt(d,3));const u=new Ss({vertexColors:!0,toneMapped:!1});super(l,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Dh extends Oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Ne("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function ac(i,e,t,n){const s=Lh(n);switch(t){case td:return i*e;case Xo:return i*e/s.components*s.byteLength;case qo:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case Yo:return i*e*2/s.components*s.byteLength;case nd:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case $o:return i*e*4/s.components*s.byteLength;case Dr:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:case to:return Math.max(i,16)*Math.max(e,8)/4;case Ja:case eo:return Math.max(i,8)*Math.max(e,8)/2;case no:case io:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case oo:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Eo:case wo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ao:case Co:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ro:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lh(i){switch(i){case on:case Kc:return{byteLength:1,components:1};case qs:case Jc:case $n:return{byteLength:2,components:1};case Ho:case Wo:return{byteLength:2,components:4};case In:case Go:case bn:return{byteLength:4,components:1};case Qc:case ed:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zo}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _d(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ih(i){const e=new WeakMap;function t(o,h){const d=o.array,l=o.usage,u=d.byteLength,c=i.createBuffer();i.bindBuffer(h,c),i.bufferData(h,d,l),o.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=i.HALF_FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:c,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,d){const l=h.array,u=h.updateRanges;if(i.bindBuffer(d,o),u.length===0)i.bufferSubData(d,0,l);else{u.sort((f,g)=>f.start-g.start);let c=0;for(let f=1;f<u.length;f++){const g=u[c],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++c,u[c]=_)}u.length=c+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(d,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const d=e.get(o);if(d===void 0)e.set(o,t(o,h));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,h),d.version=o.version}}return{get:s,remove:r,update:a}}var Fh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uh=`#ifdef USE_ALPHAHASH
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
#endif`,Nh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kh=`#ifdef USE_AOMAP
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
#endif`,Vh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gh=`#ifdef USE_BATCHING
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
#endif`,Hh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yh=`#ifdef USE_IRIDESCENCE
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
#endif`,$h=`#ifdef USE_BUMPMAP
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tf=`uniform bool receiveShadow;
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
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lf=`PhysicalMaterial material;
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
#endif`,If=`uniform sampler2D dfgLUT;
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
}`,Ff=`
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wf=`#if defined( USE_POINTS_UV )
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
#endif`,Xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Up=`uniform sampler2D t2D;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Gp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,$p=`#include <common>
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
}`,Zp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Kp=`#define LAMBERT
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
}`,Jp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,em=`#define NORMAL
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
}`,tm=`#define NORMAL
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
}`,nm=`#define PHONG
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
}`,im=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,rm=`#define STANDARD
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
}`,am=`#define TOON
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
}`,om=`#define TOON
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
}`,lm=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,um=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Fh,alphahash_pars_fragment:Uh,alphamap_fragment:Nh,alphamap_pars_fragment:Oh,alphatest_fragment:Bh,alphatest_pars_fragment:zh,aomap_fragment:kh,aomap_pars_fragment:Vh,batching_pars_vertex:Gh,batching_vertex:Hh,begin_vertex:Wh,beginnormal_vertex:Xh,bsdfs:qh,iridescence_fragment:Yh,bumpmap_pars_fragment:$h,clipping_planes_fragment:Zh,clipping_planes_pars_fragment:jh,clipping_planes_pars_vertex:Kh,clipping_planes_vertex:Jh,color_fragment:Qh,color_pars_fragment:ef,color_pars_vertex:tf,color_vertex:nf,common:sf,cube_uv_reflection_fragment:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:df,colorspace_fragment:uf,colorspace_pars_fragment:hf,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Af,envmap_vertex:_f,fog_vertex:xf,fog_pars_vertex:vf,fog_fragment:Mf,fog_pars_fragment:Sf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:yf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:wf,lights_pars_begin:Tf,lights_toon_fragment:Cf,lights_toon_pars_fragment:Rf,lights_phong_fragment:Pf,lights_phong_pars_fragment:Df,lights_physical_fragment:Lf,lights_physical_pars_fragment:If,lights_fragment_begin:Ff,lights_fragment_maps:Uf,lights_fragment_end:Nf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:kf,map_fragment:Vf,map_pars_fragment:Gf,map_particle_fragment:Hf,map_particle_pars_fragment:Wf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:qf,morphinstance_vertex:Yf,morphcolor_vertex:$f,morphnormal_vertex:Zf,morphtarget_pars_vertex:jf,morphtarget_vertex:Kf,normal_fragment_begin:Jf,normal_fragment_maps:Qf,normal_pars_fragment:ep,normal_pars_vertex:tp,normal_vertex:np,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:rp,clearcoat_pars_fragment:ap,iridescence_pars_fragment:op,opaque_fragment:lp,packing:cp,premultiplied_alpha_fragment:dp,project_vertex:up,dithering_fragment:hp,dithering_pars_fragment:fp,roughnessmap_fragment:pp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:_p,shadowmap_vertex:xp,shadowmask_pars_fragment:vp,skinbase_vertex:Mp,skinning_pars_vertex:Sp,skinning_vertex:bp,skinnormal_vertex:yp,specularmap_fragment:Ep,specularmap_pars_fragment:wp,tonemapping_fragment:Tp,tonemapping_pars_fragment:Ap,transmission_fragment:Cp,transmission_pars_fragment:Rp,uv_pars_fragment:Pp,uv_pars_vertex:Dp,uv_vertex:Lp,worldpos_vertex:Ip,background_vert:Fp,background_frag:Up,backgroundCube_vert:Np,backgroundCube_frag:Op,cube_vert:Bp,cube_frag:zp,depth_vert:kp,depth_frag:Vp,distance_vert:Gp,distance_frag:Hp,equirect_vert:Wp,equirect_frag:Xp,linedashed_vert:qp,linedashed_frag:Yp,meshbasic_vert:$p,meshbasic_frag:Zp,meshlambert_vert:jp,meshlambert_frag:Kp,meshmatcap_vert:Jp,meshmatcap_frag:Qp,meshnormal_vert:em,meshnormal_frag:tm,meshphong_vert:nm,meshphong_frag:im,meshphysical_vert:sm,meshphysical_frag:rm,meshtoon_vert:am,meshtoon_frag:om,points_vert:lm,points_frag:cm,shadow_vert:dm,shadow_frag:um,sprite_vert:hm,sprite_frag:fm},he={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Rn={basic:{uniforms:qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:qt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:qt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new je(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:qt([he.points,he.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:qt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:qt([he.common,he.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:qt([he.sprite,he.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:qt([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:qt([he.lights,he.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Rn.physical={uniforms:qt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Er={r:0,b:0,g:0},yi=new En,pm=new lt;function mm(i,e,t,n,s,r){const a=new je(0);let o=s===!0?0:1,h,d,l=null,u=0,c=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const M=v.backgroundBlurriness>0;y=e.get(y,M)}return y}function g(v){let y=!1;const M=f(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,y){const M=f(y);M&&(M.isCubeTexture||M.mapping===$r)?(d===void 0&&(d=new ft(new bs(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:vs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),yi.copy(y.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(yi)),d.material.toneMapped=nt.getTransfer(M.colorSpace)!==ot,(l!==M||u!==M.version||c!==i.toneMapping)&&(d.material.needsUpdate=!0,l=M,u=M.version,c=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new ft(new ys(2,2),new wn({name:"BackgroundMaterial",uniforms:vs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=nt.getTransfer(M.colorSpace)!==ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(l!==M||u!==M.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,l=M,u=M.version,c=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function m(v,y){v.getRGB(Er,hd(i)),t.buffers.color.setClear(Er.r,Er.g,Er.b,y,r)}function p(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:_,dispose:p}}function gm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null);let r=s,a=!1;function o(P,L,B,H,O){let U=!1;const V=u(P,H,B,L);r!==V&&(r=V,d(r.object)),U=f(P,H,B,O),U&&g(P,H,B,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,M(P,L,B,H),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function h(){return i.createVertexArray()}function d(P){return i.bindVertexArray(P)}function l(P){return i.deleteVertexArray(P)}function u(P,L,B,H){const O=H.wireframe===!0;let U=n[L.id];U===void 0&&(U={},n[L.id]=U);const V=P.isInstancedMesh===!0?P.id:0;let J=U[V];J===void 0&&(J={},U[V]=J);let Q=J[B.id];Q===void 0&&(Q={},J[B.id]=Q);let ne=Q[O];return ne===void 0&&(ne=c(h()),Q[O]=ne),ne}function c(P){const L=[],B=[],H=[];for(let O=0;O<t;O++)L[O]=0,B[O]=0,H[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:H,object:P,attributes:{},index:null}}function f(P,L,B,H){const O=r.attributes,U=L.attributes;let V=0;const J=B.getAttributes();for(const Q in J)if(J[Q].location>=0){const ue=O[Q];let ae=U[Q];if(ae===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor)),ue===void 0||ue.attribute!==ae||ae&&ue.data!==ae.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function g(P,L,B,H){const O={},U=L.attributes;let V=0;const J=B.getAttributes();for(const Q in J)if(J[Q].location>=0){let ue=U[Q];ue===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(ue=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(ue=P.instanceColor));const ae={};ae.attribute=ue,ue&&ue.data&&(ae.data=ue.data),O[Q]=ae,V++}r.attributes=O,r.attributesNum=V,r.index=H}function _(){const P=r.newAttributes;for(let L=0,B=P.length;L<B;L++)P[L]=0}function m(P){p(P,0)}function p(P,L){const B=r.newAttributes,H=r.enabledAttributes,O=r.attributeDivisors;B[P]=1,H[P]===0&&(i.enableVertexAttribArray(P),H[P]=1),O[P]!==L&&(i.vertexAttribDivisor(P,L),O[P]=L)}function v(){const P=r.newAttributes,L=r.enabledAttributes;for(let B=0,H=L.length;B<H;B++)L[B]!==P[B]&&(i.disableVertexAttribArray(B),L[B]=0)}function y(P,L,B,H,O,U,V){V===!0?i.vertexAttribIPointer(P,L,B,O,U):i.vertexAttribPointer(P,L,B,H,O,U)}function M(P,L,B,H){_();const O=H.attributes,U=B.getAttributes(),V=L.defaultAttributeValues;for(const J in U){const Q=U[J];if(Q.location>=0){let ne=O[J];if(ne===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor)),ne!==void 0){const ue=ne.normalized,ae=ne.itemSize,Me=e.get(ne);if(Me===void 0)continue;const We=Me.buffer,Ge=Me.type,$=Me.bytesPerElement,te=Ge===i.INT||Ge===i.UNSIGNED_INT||ne.gpuType===Go;if(ne.isInterleavedBufferAttribute){const re=ne.data,Pe=re.stride,ye=ne.offset;if(re.isInstancedInterleavedBuffer){for(let Le=0;Le<Q.locationSize;Le++)p(Q.location+Le,re.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Le=0;Le<Q.locationSize;Le++)m(Q.location+Le);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Le=0;Le<Q.locationSize;Le++)y(Q.location+Le,ae/Q.locationSize,Ge,ue,Pe*$,(ye+ae/Q.locationSize*Le)*$,te)}else{if(ne.isInstancedBufferAttribute){for(let re=0;re<Q.locationSize;re++)p(Q.location+re,ne.meshPerAttribute);P.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let re=0;re<Q.locationSize;re++)m(Q.location+re);i.bindBuffer(i.ARRAY_BUFFER,We);for(let re=0;re<Q.locationSize;re++)y(Q.location+re,ae/Q.locationSize,Ge,ue,ae*$,ae/Q.locationSize*re*$,te)}}else if(V!==void 0){const ue=V[J];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Q.location,ue);break;case 3:i.vertexAttrib3fv(Q.location,ue);break;case 4:i.vertexAttrib4fv(Q.location,ue);break;default:i.vertexAttrib1fv(Q.location,ue)}}}}v()}function T(){E();for(const P in n){const L=n[P];for(const B in L){const H=L[B];for(const O in H){const U=H[O];for(const V in U)l(U[V].object),delete U[V];delete H[O]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;const L=n[P.id];for(const B in L){const H=L[B];for(const O in H){const U=H[O];for(const V in U)l(U[V].object),delete U[V];delete H[O]}}delete n[P.id]}function C(P){for(const L in n){const B=n[L];for(const H in B){const O=B[H];if(O[P.id]===void 0)continue;const U=O[P.id];for(const V in U)l(U[V].object),delete U[V];delete O[P.id]}}}function x(P){for(const L in n){const B=n[L],H=P.isInstancedMesh===!0?P.id:0,O=B[H];if(O!==void 0){for(const U in O){const V=O[U];for(const J in V)l(V[J].object),delete V[J];delete O[U]}delete B[H],Object.keys(B).length===0&&delete n[L]}}}function E(){F(),a=!0,r!==s&&(r=s,d(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:F,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function _m(i,e,t){let n;function s(d){n=d}function r(d,l){i.drawArrays(n,d,l),t.update(l,n,1)}function a(d,l,u){u!==0&&(i.drawArraysInstanced(n,d,l,u),t.update(l,n,u))}function o(d,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,l,0,u);let f=0;for(let g=0;g<u;g++)f+=l[g];t.update(f,n,1)}function h(d,l,u,c){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d.length;g++)a(d[g],l[g],c[g]);else{f.multiDrawArraysInstancedWEBGL(n,d,0,l,0,c,0,u);let g=0;for(let _=0;_<u;_++)g+=l[_]*c[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function xm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const x=C===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==on&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==bn&&!x)}function h(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const l=h(d);l!==d&&(Ne("WebGLRenderer:",d,"not supported, using",l,"instead."),d=l);const u=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:u,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:w}}function vm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Hn,o=new He,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){const f=u.length!==0||c||n!==0||s;return s=c,n=u.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,c){t=l(u,c,0)},this.setState=function(u,c,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?l(null):d();else{const v=r?0:n,y=v*4;let M=p.clippingState||null;h.value=M,M=l(g,c,y,f);for(let T=0;T!==y;++T)M[T]=t[T];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function d(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,c,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=h.value,g!==!0||m===null){const p=f+_*4,v=c.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==_;++y,M+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}const di=4,oc=[.125,.215,.35,.446,.526,.582],Ai=20,Mm=256,Fs=new rl,lc=new je;let Pa=null,Da=0,La=0,Ia=!1;const Sm=new I;class Lo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Sm}=r;Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Pa,Da,La),this._renderer.xr.enabled=Ia,e.scissorTest=!1,is(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ni||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pa=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:$n,format:yn,colorSpace:xs,depthBuffer:!1},s=cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=bm(r)),this._blurMaterial=Em(r,e,t),this._ggxMaterial=ym(r,e,t)}return s}_compileMaterial(e){const t=new ft(new vt,e);this._renderer.compile(t,Fs)}_sceneToCubeUV(e,t,n,s,r){const h=new an(90,1,t,n),d=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,c=u.autoClear,f=u.toneMapping;u.getClearColor(lc),u.toneMapping=Dn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new bs,new Nn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,m=_.material;let p=!1;const v=e.background;v?v.isColor&&(m.color.copy(v),e.background=null,p=!0):(m.color.copy(lc),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(h.up.set(0,d[y],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+l[y],r.y,r.z)):M===1?(h.up.set(0,0,d[y]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+l[y],r.z)):(h.up.set(0,d[y],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+l[y]));const T=this._cubeSize;is(s,M*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(_,h),u.render(e,h)}u.toneMapping=f,u.autoClear=c,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ni||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const h=this._cubeSize;is(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Fs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const h=a.uniforms,d=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(d*d-l*l),c=0+d*1.25,f=u*c,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-di?n-g+di:0),p=4*(this._cubeSize-_);h.envMap.value=e.texture,h.roughness.value=f,h.mipInt.value=g-t,is(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Fs),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=g-n,is(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Fs)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const h=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&tt("blur direction must be either latitudinal or longitudinal!");const l=3,u=this._lodMeshes[s];u.material=d;const c=d.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ai-1),_=r/g,m=isFinite(r)?1+Math.floor(l*_):Ai;m>Ai&&Ne(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const p=[];let v=0;for(let C=0;C<Ai;++C){const x=C/_,E=Math.exp(-x*x/2);p.push(E),C===0?v+=E:C<m&&(v+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;c.envMap.value=e.texture,c.samples.value=m,c.weights.value=p,c.latitudinal.value=a==="latitudinal",o&&(c.poleAxis.value=o);const{_lodMax:y}=this;c.dTheta.value=g,c.mipInt.value=y-n;const M=this._sizeLods[s],T=3*M*(s>y-di?s-y+di:0),w=4*(this._cubeSize-M);is(t,T,w,3*M,2*M),h.setRenderTarget(t),h.render(u,Fs)}}function bm(i){const e=[],t=[],n=[];let s=i;const r=i-di+1+oc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let h=1/o;a>i-di?h=oc[a-i+di-1]:a===0&&(h=0),t.push(h);const d=1/(o-2),l=-d,u=1+d,c=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),y=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,x=w>2?0:-1,E=[C,x,0,C+2/3,x,0,C+2/3,x+1,0,C,x,0,C+2/3,x+1,0,C,x+1,0];v.set(E,_*g*w),y.set(c,m*g*w);const F=[w,w,w,w,w,w];M.set(F,p*g*w)}const T=new vt;T.setAttribute("position",new Nt(v,_)),T.setAttribute("uv",new Nt(y,m)),T.setAttribute("faceIndex",new Nt(M,p)),n.push(new ft(T,null)),s>di&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function cc(i,e,t){const n=new Ln(i,e,t);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function is(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ym(i,e,t){return new wn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Mm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Kr(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Em(i,e,t){const n=new Float32Array(Ai),s=new I(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kr(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function dc(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kr(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function uc(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Kr(){return`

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
	`}class xd extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new dd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:qn});r.uniforms.tEquirect.value=t;const a=new ft(s,r),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Wt),new Rh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function wm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,f=!1){return c==null?null:f?a(c):r(c)}function r(c){if(c&&c.isTexture){const f=c.mapping;if(f===ia||f===sa)if(e.has(c)){const g=e.get(c).texture;return o(g,c.mapping)}else{const g=c.image;if(g&&g.height>0){const _=new xd(g.height);return _.fromEquirectangularTexture(i,c),e.set(c,_),c.addEventListener("dispose",d),o(_.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture){const f=c.mapping,g=f===ia||f===sa,_=f===Ni||f===gs;if(g||_){let m=t.get(c);const p=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return n===null&&(n=new Lo(i)),m=g?n.fromEquirectangular(c,m):n.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),m.texture;if(m!==void 0)return m.texture;{const v=c.image;return g&&v&&v.height>0||_&&v&&h(v)?(n===null&&(n=new Lo(i)),m=g?n.fromEquirectangular(c):n.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,t.set(c,m),c.addEventListener("dispose",l),m.texture):null}}}return c}function o(c,f){return f===ia?c.mapping=Ni:f===sa&&(c.mapping=gs),c}function h(c){let f=0;const g=6;for(let _=0;_<g;_++)c[_]!==void 0&&f++;return f===g}function d(c){const f=c.target;f.removeEventListener("dispose",d);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function l(c){const f=c.target;f.removeEventListener("dispose",l);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Tm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&zr("WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,e,t,n){const s={},r=new WeakMap;function a(u){const c=u.target;c.index!==null&&e.remove(c.index);for(const g in c.attributes)e.remove(c.attributes[g]);c.removeEventListener("dispose",a),delete s[c.id];const f=r.get(c);f&&(e.remove(f),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(u,c){return s[c.id]===!0||(c.addEventListener("dispose",a),s[c.id]=!0,t.memory.geometries++),c}function h(u){const c=u.attributes;for(const f in c)e.update(c[f],i.ARRAY_BUFFER)}function d(u){const c=[],f=u.index,g=u.attributes.position;let _=0;if(g===void 0)return;if(f!==null){const v=f.array;_=f.version;for(let y=0,M=v.length;y<M;y+=3){const T=v[y+0],w=v[y+1],C=v[y+2];c.push(T,w,w,C,C,T)}}else{const v=g.array;_=g.version;for(let y=0,M=v.length/3-1;y<M;y+=3){const T=y+0,w=y+1,C=y+2;c.push(T,w,w,C,C,T)}}const m=new(g.count>=65535?ld:od)(c,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function l(u){const c=r.get(u);if(c){const f=u.index;f!==null&&c.version<f.version&&d(u)}else d(u);return r.get(u)}return{get:o,update:h,getWireframeAttribute:l}}function Cm(i,e,t){let n;function s(c){n=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function h(c,f){i.drawElements(n,f,r,c*a),t.update(f,n,1)}function d(c,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,c*a,g),t.update(f,n,g))}function l(c,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,c,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(c,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)d(c[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,c,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=d,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Rm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Pm(i,e,t){const n=new WeakMap,s=new St;function r(a,o,h){const d=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0;let c=n.get(o);if(c===void 0||c.count!==u){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};var f=F;c!==void 0&&c.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let T=o.attributes.position.count*M,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const C=new Float32Array(T*w*4*u),x=new sd(C,T,w,u);x.type=bn,x.needsUpdate=!0;const E=M*4;for(let P=0;P<u;P++){const L=p[P],B=v[P],H=y[P],O=T*w*4*P;for(let U=0;U<L.count;U++){const V=U*E;g===!0&&(s.fromBufferAttribute(L,U),C[O+V+0]=s.x,C[O+V+1]=s.y,C[O+V+2]=s.z,C[O+V+3]=0),_===!0&&(s.fromBufferAttribute(B,U),C[O+V+4]=s.x,C[O+V+5]=s.y,C[O+V+6]=s.z,C[O+V+7]=0),m===!0&&(s.fromBufferAttribute(H,U),C[O+V+8]=s.x,C[O+V+9]=s.y,C[O+V+10]=s.z,C[O+V+11]=H.itemSize===4?s.w:1)}}c={count:u,texture:x,size:new ze(T,w)},n.set(o,c),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<d.length;m++)g+=d[m];const _=o.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",d)}h.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Dm(i,e,t,n,s){let r=new WeakMap;function a(d){const l=s.render.frame,u=d.geometry,c=e.get(d,u);if(r.get(c)!==l&&(e.update(c),r.set(c,l)),d.isInstancedMesh&&(d.hasEventListener("dispose",h)===!1&&d.addEventListener("dispose",h),r.get(d)!==l&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),r.set(d,l))),d.isSkinnedMesh){const f=d.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return c}function o(){r=new WeakMap}function h(d){const l=d.target;l.removeEventListener("dispose",h),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}const Lm={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Vo]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Zc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function Im(i,e,t,n,s){const r=new Ln(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new Ln(e,t,{type:$n,depthBuffer:!1,stencilBuffer:!1}),o=new vt;o.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new xt([0,2,0,0,2,0],2));const h=new _h({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(o,h),l=new rl(-1,1,1,-1,0,1);let u=null,c=null,f=!1,g,_=null,m=[],p=!1;this.setSize=function(v,y){r.setSize(v,y),a.setSize(v,y);for(let M=0;M<m.length;M++){const T=m[M];T.setSize&&T.setSize(v,y)}},this.setEffects=function(v){m=v,p=m.length>0&&m[0].isRenderPass===!0;const y=r.width,M=r.height;for(let T=0;T<m.length;T++){const w=m[T];w.setSize&&w.setSize(y,M)}},this.begin=function(v,y){if(f||v.toneMapping===Dn&&m.length===0)return!1;if(_=y,y!==null){const M=y.width,T=y.height;(r.width!==M||r.height!==T)&&this.setSize(M,T)}return p===!1&&v.setRenderTarget(r),g=v.toneMapping,v.toneMapping=Dn,!0},this.hasRenderPass=function(){return p},this.end=function(v,y){v.toneMapping=g,f=!0;let M=r,T=a;for(let w=0;w<m.length;w++){const C=m[w];if(C.enabled!==!1&&(C.render(v,T,M,y),C.needsSwap!==!1)){const x=M;M=T,T=x}}if(u!==v.outputColorSpace||c!==v.toneMapping){u=v.outputColorSpace,c=v.toneMapping,h.defines={},nt.getTransfer(u)===ot&&(h.defines.SRGB_TRANSFER="");const w=Lm[c];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(_),v.render(d,l),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),h.dispose()}}const vd=new $t,Io=new js(1,1),Md=new sd,Sd=new qu,bd=new dd,hc=[],fc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function Es(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=hc[s];if(r===void 0&&(r=new Float32Array(s),hc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jr(i,e){let t=fc[e];t===void 0&&(t=new Int32Array(e),fc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function Bm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),Dt(t,n)}}function zm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),Dt(t,n)}}function km(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Pt(t,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),Dt(t,n)}}function Vm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function Wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Xm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function $m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Zm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Io.compareFunction=t.isReversedDepthBuffer()?Ko:jo,r=Io):r=vd,t.setTexture2D(e||r,s)}function jm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sd,s)}function Km(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bd,s)}function Jm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Md,s)}function Qm(i){switch(i){case 5126:return Fm;case 35664:return Um;case 35665:return Nm;case 35666:return Om;case 35674:return Bm;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Hm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Jm}}function eg(i,e){i.uniform1fv(this.addr,e)}function tg(i,e){const t=Es(e,this.size,2);i.uniform2fv(this.addr,t)}function ng(i,e){const t=Es(e,this.size,3);i.uniform3fv(this.addr,t)}function ig(i,e){const t=Es(e,this.size,4);i.uniform4fv(this.addr,t)}function sg(i,e){const t=Es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rg(i,e){const t=Es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ag(i,e){const t=Es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function og(i,e){i.uniform1iv(this.addr,e)}function lg(i,e){i.uniform2iv(this.addr,e)}function cg(i,e){i.uniform3iv(this.addr,e)}function dg(i,e){i.uniform4iv(this.addr,e)}function ug(i,e){i.uniform1uiv(this.addr,e)}function hg(i,e){i.uniform2uiv(this.addr,e)}function fg(i,e){i.uniform3uiv(this.addr,e)}function pg(i,e){i.uniform4uiv(this.addr,e)}function mg(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Io:a=vd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function gg(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sd,r[a])}function _g(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||bd,r[a])}function xg(i,e,t){const n=this.cache,s=e.length,r=Jr(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Md,r[a])}function vg(i){switch(i){case 5126:return eg;case 35664:return tg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return dg;case 5125:return ug;case 36294:return hg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}class Mg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qm(t.type)}}class Sg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vg(t.type)}}class bg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Fa=/(\w+)(\])?(\[|\.)?/g;function _c(i,e){i.seq.push(e),i.map[e.id]=e}function yg(i,e,t){const n=i.name,s=n.length;for(Fa.lastIndex=0;;){const r=Fa.exec(n),a=Fa.lastIndex;let o=r[1];const h=r[2]==="]",d=r[3];if(h&&(o=o|0),d===void 0||d==="["&&a+2===s){_c(t,d===void 0?new Mg(o,i,e):new Sg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bg(o),_c(t,u)),t=u}}}class Ur{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),h=e.getUniformLocation(t,o.name);yg(o,h,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function xc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Eg=37297;let wg=0;function Tg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const vc=new He;function Ag(i){nt._getMatrix(vc,nt.workingColorSpace,i);const e=`mat3( ${vc.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Or:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),o)}else return r}function Cg(i,e){const t=Ag(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Rg={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Vo]:"ACESFilmic",[$c]:"AgX",[Zc]:"Neutral",[Yc]:"Custom"};function Pg(i,e){const t=Rg[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wr=new I;function Dg(){nt.getLuminanceCoefficients(wr);const i=wr.x.toFixed(4),e=wr.y.toFixed(4),t=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function Ig(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zs(i){return i!==""}function Sc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(i){return i.replace(Ug,Og)}const Ng=new Map;function Og(i,e){let t=Xe[e];if(t===void 0){const n=Ng.get(e);if(n!==void 0)t=Xe[n],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fo(t)}const Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yc(i){return i.replace(Bg,zg)}function zg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ec(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const kg={[Pr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function Vg(i){return kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gg={[Ni]:"ENVMAP_TYPE_CUBE",[gs]:"ENVMAP_TYPE_CUBE",[$r]:"ENVMAP_TYPE_CUBE_UV"};function Hg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Gg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Wg={[gs]:"ENVMAP_MODE_REFRACTION"};function Xg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const qg={[ko]:"ENVMAP_BLENDING_MULTIPLY",[du]:"ENVMAP_BLENDING_MIX",[uu]:"ENVMAP_BLENDING_ADD"};function Yg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qg[i.combine]||"ENVMAP_BLENDING_NONE"}function $g(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Zg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const h=Vg(t),d=Hg(t),l=Xg(t),u=Yg(t),c=$g(t),f=Lg(t),g=Ig(r),_=s.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),p=[Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Dn?Pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Cg("linearToOutputTexel",t.outputColorSpace),Dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zs).join(`
`)),a=Fo(a),a=Sc(a,t),a=bc(a,t),o=Fo(o),o=Sc(o,t),o=bc(o,t),a=yc(a),o=yc(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+a,M=v+p+o,T=xc(s,s.VERTEX_SHADER,y),w=xc(s,s.FRAGMENT_SHADER,M);s.attachShader(_,T),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(P){if(i.debug.checkShaderErrors){const L=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(w)||"",O=L.trim(),U=B.trim(),V=H.trim();let J=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,w);else{const ne=Mc(s,T,"vertex"),ue=Mc(s,w,"fragment");tt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+ne+`
`+ue)}else O!==""?Ne("WebGLProgram: Program Info Log:",O):(U===""||V==="")&&(Q=!1);Q&&(P.diagnostics={runnable:J,programLog:O,vertexShader:{log:U,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(T),s.deleteShader(w),x=new Ur(s,_),E=Fg(s,_)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,Eg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let jg=0;class Kg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Jg(e),t.set(e,n)),n}}class Jg{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}}function Qg(i,e,t,n,s,r){const a=new el,o=new Kg,h=new Set,d=[],l=new Map,u=n.logarithmicDepthBuffer;let c=n.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return h.add(x),x===0?"uv":`uv${x}`}function _(x,E,F,P,L){const B=P.fog,H=L.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||O,U),J=V&&V.mapping===$r?V.image.height:null,Q=f[x.type];x.precision!==null&&(c=n.getMaxPrecision(x.precision),c!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",c,"instead."));const ne=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ue=ne!==void 0?ne.length:0;let ae=0;H.morphAttributes.position!==void 0&&(ae=1),H.morphAttributes.normal!==void 0&&(ae=2),H.morphAttributes.color!==void 0&&(ae=3);let Me,We,Ge,$;if(Q){const st=Rn[Q];Me=st.vertexShader,We=st.fragmentShader}else Me=x.vertexShader,We=x.fragmentShader,o.update(x),Ge=o.getVertexShaderID(x),$=o.getFragmentShaderID(x);const te=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Pe=L.isInstancedMesh===!0,ye=L.isBatchedMesh===!0,Le=!!x.map,et=!!x.matcap,Fe=!!V,Ze=!!x.aoMap,Ye=!!x.lightMap,Ue=!!x.bumpMap,at=!!x.normalMap,N=!!x.displacementMap,mt=!!x.emissiveMap,Ke=!!x.metalnessMap,Je=!!x.roughnessMap,_e=x.anisotropy>0,D=x.clearcoat>0,S=x.dispersion>0,G=x.iridescence>0,K=x.sheen>0,ee=x.transmission>0,j=_e&&!!x.anisotropyMap,ge=D&&!!x.clearcoatMap,oe=D&&!!x.clearcoatNormalMap,Ae=D&&!!x.clearcoatRoughnessMap,Ie=G&&!!x.iridescenceMap,ie=G&&!!x.iridescenceThicknessMap,le=K&&!!x.sheenColorMap,Ee=K&&!!x.sheenRoughnessMap,we=!!x.specularMap,fe=!!x.specularColorMap,Be=!!x.specularIntensityMap,z=ee&&!!x.transmissionMap,de=ee&&!!x.thicknessMap,ce=!!x.gradientMap,xe=!!x.alphaMap,se=x.alphaTest>0,Z=!!x.alphaHash,be=!!x.extensions;let Oe=Dn;x.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Oe=i.toneMapping);const ct={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Me,fragmentShader:We,defines:x.defines,customVertexShaderID:Ge,customFragmentShaderID:$,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:c,batching:ye,batchingColor:ye&&L._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:xs,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:et,envMap:Fe,envMapMode:Fe&&V.mapping,envMapCubeUVHeight:J,aoMap:Ze,lightMap:Ye,bumpMap:Ue,normalMap:at,displacementMap:N,emissiveMap:mt,normalMapObjectSpace:at&&x.normalMapType===pu,normalMapTangentSpace:at&&x.normalMapType===Zo,metalnessMap:Ke,roughnessMap:Je,anisotropy:_e,anisotropyMap:j,clearcoat:D,clearcoatMap:ge,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ae,dispersion:S,iridescence:G,iridescenceMap:Ie,iridescenceThicknessMap:ie,sheen:K,sheenColorMap:le,sheenRoughnessMap:Ee,specularMap:we,specularColorMap:fe,specularIntensityMap:Be,transmission:ee,transmissionMap:z,thicknessMap:de,gradientMap:ce,opaque:x.transparent===!1&&x.blending===hs&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:se,alphaHash:Z,combine:x.combine,mapUv:Le&&g(x.map.channel),aoMapUv:Ze&&g(x.aoMap.channel),lightMapUv:Ye&&g(x.lightMap.channel),bumpMapUv:Ue&&g(x.bumpMap.channel),normalMapUv:at&&g(x.normalMap.channel),displacementMapUv:N&&g(x.displacementMap.channel),emissiveMapUv:mt&&g(x.emissiveMap.channel),metalnessMapUv:Ke&&g(x.metalnessMap.channel),roughnessMapUv:Je&&g(x.roughnessMap.channel),anisotropyMapUv:j&&g(x.anisotropyMap.channel),clearcoatMapUv:ge&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:le&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(x.sheenRoughnessMap.channel),specularMapUv:we&&g(x.specularMap.channel),specularColorMapUv:fe&&g(x.specularColorMap.channel),specularIntensityMapUv:Be&&g(x.specularIntensityMap.channel),transmissionMapUv:z&&g(x.transmissionMap.channel),thicknessMapUv:de&&g(x.thicknessMap.channel),alphaMapUv:xe&&g(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(at||_e),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(Le||xe),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&at===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ae,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:mt&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Et,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ct.vertexUv1s=h.has(1),ct.vertexUv2s=h.has(2),ct.vertexUv3s=h.has(3),h.clear(),ct}function m(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)E.push(F),E.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(p(E,x),v(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function v(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){const E=f[x.type];let F;if(E){const P=Rn[E];F=ph.clone(P.uniforms)}else F=x.uniforms;return F}function M(x,E){let F=l.get(E);return F!==void 0?++F.usedTimes:(F=new Zg(i,E,x,s),d.push(F),l.set(E,F)),F}function T(x){if(--x.usedTimes===0){const E=d.indexOf(x);d[E]=d[d.length-1],d.pop(),l.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function C(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:T,releaseShaderCache:w,programs:d,dispose:C}}function e0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function t0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function o(c,f,g,_,m,p){let v=i[e];return v===void 0?(v={id:c.id,object:c,geometry:f,material:g,materialVariant:a(c),groupOrder:_,renderOrder:c.renderOrder,z:m,group:p},i[e]=v):(v.id=c.id,v.object=c,v.geometry=f,v.material=g,v.materialVariant=a(c),v.groupOrder=_,v.renderOrder=c.renderOrder,v.z=m,v.group=p),e++,v}function h(c,f,g,_,m,p){const v=o(c,f,g,_,m,p);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):t.push(v)}function d(c,f,g,_,m,p){const v=o(c,f,g,_,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function l(c,f){t.length>1&&t.sort(c||t0),n.length>1&&n.sort(f||wc),s.length>1&&s.sort(f||wc)}function u(){for(let c=e,f=i.length;c<f;c++){const g=i[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:d,finish:u,sort:l}}function n0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Tc,i.set(n,[a])):s>=r.length?(a=new Tc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function i0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new je};break;case"SpotLight":t={position:new I,direction:new I,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function s0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let r0=0;function a0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function o0(i){const e=new i0,t=s0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new I);const s=new I,r=new lt,a=new lt;function o(d){let l=0,u=0,c=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,y=0,M=0,T=0,w=0,C=0;d.sort(a0);for(let E=0,F=d.length;E<F;E++){const P=d[E],L=P.color,B=P.intensity,H=P.distance;let O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_s?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)l+=L.r*B,u+=L.g*B,c+=L.b*B;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],B);C++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const V=P.shadow,J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=U,f++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(L).multiplyScalar(B),U.distance=H,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[_]=U;const V=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,V.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=V.matrix,P.castShadow){const J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=O,M++}_++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(L).multiplyScalar(B),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=U,m++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const V=P.shadow,J=t.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=U,g++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(B),U.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=c;const x=n.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==_||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==v||x.numPointShadows!==y||x.numSpotShadows!==M||x.numSpotMaps!==T||x.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,x.directionalLength=f,x.pointLength=g,x.spotLength=_,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=v,x.numPointShadows=y,x.numSpotShadows=M,x.numSpotMaps=T,x.numLightProbes=C,n.version=r0++)}function h(d,l){let u=0,c=0,f=0,g=0,_=0;const m=l.matrixWorldInverse;for(let p=0,v=d.length;p<v;p++){const y=d[p];if(y.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(y.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=n.point[c];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),c++}else if(y.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:h,state:n}}function Ac(i){const e=new o0(i),t=[],n=[];function s(l){d.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function h(l){e.setupView(t,l)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function l0(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ac(i),e.set(s,[o])):r>=a.length?(o=new Ac(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const c0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`,u0=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],h0=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Cc=new lt,Us=new I,Ua=new I;function f0(i,e,t){let n=new tl;const s=new ze,r=new ze,a=new St,o=new vh,h=new Mh,d={},l=t.maxTextureSize,u={[fi]:Yt,[Yt]:fi,[Et]:Et},c=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:c0,fragmentShader:d0}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const g=new vt;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ft(g,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let p=this.type;this.render=function(w,C,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Xd&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Pr);const E=i.getRenderTarget(),F=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(qn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const B=p!==this.type;B&&C.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(O=>O.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,O=w.length;H<O;H++){const U=w[H],V=U.shadow;if(V===void 0){Ne("WebGLShadowMap:",U,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));const Q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Bs){if(U.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ln(s.x,s.y,{format:_s,type:$n,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),V.map.texture.name=U.name+".shadowMap",V.map.depthTexture=new js(s.x,s.y,bn),V.map.depthTexture.name=U.name+".shadowMapDepth",V.map.depthTexture.format=Zn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=zt,V.map.depthTexture.magFilter=zt}else U.isPointLight?(V.map=new xd(s.x),V.map.depthTexture=new hh(s.x,In)):(V.map=new Ln(s.x,s.y),V.map.depthTexture=new js(s.x,s.y,In)),V.map.depthTexture.name=U.name+".shadowMap",V.map.depthTexture.format=Zn,this.type===Pr?(V.map.depthTexture.compareFunction=Q?Ko:jo,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=zt,V.map.depthTexture.magFilter=zt);V.camera.updateProjectionMatrix()}const ne=V.map.isWebGLCubeRenderTarget?6:1;for(let ue=0;ue<ne;ue++){if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(V.map),i.clear());const ae=V.getViewport(ue);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),L.viewport(a)}if(U.isPointLight){const ae=V.camera,Me=V.matrix,We=U.distance||ae.far;We!==ae.far&&(ae.far=We,ae.updateProjectionMatrix()),Us.setFromMatrixPosition(U.matrixWorld),ae.position.copy(Us),Ua.copy(ae.position),Ua.add(u0[ue]),ae.up.copy(h0[ue]),ae.lookAt(Ua),ae.updateMatrixWorld(),Me.makeTranslation(-Us.x,-Us.y,-Us.z),Cc.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Cc,ae.coordinateSystem,ae.reversedDepth)}else V.updateMatrices(U);n=V.getFrustum(),M(C,x,V.camera,U,this.type)}V.isPointLightShadow!==!0&&this.type===Bs&&v(V,x),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,F,P)};function v(w,C){const x=e.update(_);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(s.x,s.y,{format:_s,type:$n})),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value=w.mapSize,c.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,x,c,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,x,f,_,null)}function y(w,C,x,E){let F=null;const P=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)F=P;else if(F=x.isPointLight===!0?h:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const L=F.uuid,B=C.uuid;let H=d[L];H===void 0&&(H={},d[L]=H);let O=H[B];O===void 0&&(O=F.clone(),H[B]=O,C.addEventListener("dispose",T)),F=O}if(F.visible=C.visible,F.wireframe=C.wireframe,E===Bs?F.side=C.shadowSide!==null?C.shadowSide:C.side:F.side=C.shadowSide!==null?C.shadowSide:u[C.side],F.alphaMap=C.alphaMap,F.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,F.map=C.map,F.clipShadows=C.clipShadows,F.clippingPlanes=C.clippingPlanes,F.clipIntersection=C.clipIntersection,F.displacementMap=C.displacementMap,F.displacementScale=C.displacementScale,F.displacementBias=C.displacementBias,F.wireframeLinewidth=C.wireframeLinewidth,F.linewidth=C.linewidth,x.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const L=i.properties.get(F);L.light=x}return F}function M(w,C,x,E,F){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===Bs)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);const B=e.update(w),H=w.material;if(Array.isArray(H)){const O=B.groups;for(let U=0,V=O.length;U<V;U++){const J=O[U],Q=H[J.materialIndex];if(Q&&Q.visible){const ne=y(w,Q,E,F);w.onBeforeShadow(i,w,C,x,B,ne,J),i.renderBufferDirect(x,null,B,ne,w,J),w.onAfterShadow(i,w,C,x,B,ne,J)}}}else if(H.visible){const O=y(w,H,E,F);w.onBeforeShadow(i,w,C,x,B,O,null),i.renderBufferDirect(x,null,B,O,w,null),w.onAfterShadow(i,w,C,x,B,O,null)}}const L=w.children;for(let B=0,H=L.length;B<H;B++)M(L[B],C,x,E,F)}function T(w){w.target.removeEventListener("dispose",T);for(const x in d){const E=d[x],F=w.target.uuid;F in E&&(E[F].dispose(),delete E[F])}}}function p0(i,e){function t(){let z=!1;const de=new St;let ce=null;const xe=new St(0,0,0,0);return{setMask:function(se){ce!==se&&!z&&(i.colorMask(se,se,se,se),ce=se)},setLocked:function(se){z=se},setClear:function(se,Z,be,Oe,ct){ct===!0&&(se*=Oe,Z*=Oe,be*=Oe),de.set(se,Z,be,Oe),xe.equals(de)===!1&&(i.clearColor(se,Z,be,Oe),xe.copy(de))},reset:function(){z=!1,ce=null,xe.set(-1,0,0,0)}}}function n(){let z=!1,de=!1,ce=null,xe=null,se=null;return{setReversed:function(Z){if(de!==Z){const be=e.get("EXT_clip_control");Z?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),de=Z;const Oe=se;se=null,this.setClear(Oe)}},getReversed:function(){return de},setTest:function(Z){Z?te(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(Z){ce!==Z&&!z&&(i.depthMask(Z),ce=Z)},setFunc:function(Z){if(de&&(Z=Eu[Z]),xe!==Z){switch(Z){case Ha:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Z}},setLocked:function(Z){z=Z},setClear:function(Z){se!==Z&&(se=Z,de&&(Z=1-Z),i.clearDepth(Z))},reset:function(){z=!1,ce=null,xe=null,se=null,de=!1}}}function s(){let z=!1,de=null,ce=null,xe=null,se=null,Z=null,be=null,Oe=null,ct=null;return{setTest:function(st){z||(st?te(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(st){de!==st&&!z&&(i.stencilMask(st),de=st)},setFunc:function(st,ve,ke){(ce!==st||xe!==ve||se!==ke)&&(i.stencilFunc(st,ve,ke),ce=st,xe=ve,se=ke)},setOp:function(st,ve,ke){(Z!==st||be!==ve||Oe!==ke)&&(i.stencilOp(st,ve,ke),Z=st,be=ve,Oe=ke)},setLocked:function(st){z=st},setClear:function(st){ct!==st&&(i.clearStencil(st),ct=st)},reset:function(){z=!1,de=null,ce=null,xe=null,se=null,Z=null,be=null,Oe=null,ct=null}}}const r=new t,a=new n,o=new s,h=new WeakMap,d=new WeakMap;let l={},u={},c=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,M=null,T=null,w=null,C=new je(0,0,0),x=0,E=!1,F=null,P=null,L=null,B=null,H=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,V=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(J)[1]),U=V>=1):J.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),U=V>=2);let Q=null,ne={};const ue=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),Me=new St().fromArray(ue),We=new St().fromArray(ae);function Ge(z,de,ce,xe){const se=new Uint8Array(4),Z=i.createTexture();i.bindTexture(z,Z),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<ce;be++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(de+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return Z}const $={};$[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(ms),Ue(!1),at(Ml),te(i.CULL_FACE),Ze(qn);function te(z){l[z]!==!0&&(i.enable(z),l[z]=!0)}function re(z){l[z]!==!1&&(i.disable(z),l[z]=!1)}function Pe(z,de){return u[z]!==de?(i.bindFramebuffer(z,de),u[z]=de,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ye(z,de){let ce=f,xe=!1;if(z){ce=c.get(de),ce===void 0&&(ce=[],c.set(de,ce));const se=z.textures;if(ce.length!==se.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,be=se.length;Z<be;Z++)ce[Z]=i.COLOR_ATTACHMENT0+Z;ce.length=se.length,xe=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ce)}function Le(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const et={[Ti]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};et[Zd]=i.MIN,et[jd]=i.MAX;const Fe={[Kd]:i.ZERO,[Jd]:i.ONE,[Qd]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[ru]:i.SRC_ALPHA_SATURATE,[iu]:i.DST_COLOR,[tu]:i.DST_ALPHA,[eu]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[su]:i.ONE_MINUS_DST_COLOR,[nu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[cu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(z,de,ce,xe,se,Z,be,Oe,ct,st){if(z===qn){_===!0&&(re(i.BLEND),_=!1);return}if(_===!1&&(te(i.BLEND),_=!0),z!==qd){if(z!==m||st!==E){if((p!==Ti||M!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,M=Ti),st)switch(z){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFunc(i.ONE,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",z);break}else switch(z){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bl:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yl:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",z);break}v=null,y=null,T=null,w=null,C.set(0,0,0),x=0,m=z,E=st}return}se=se||de,Z=Z||ce,be=be||xe,(de!==p||se!==M)&&(i.blendEquationSeparate(et[de],et[se]),p=de,M=se),(ce!==v||xe!==y||Z!==T||be!==w)&&(i.blendFuncSeparate(Fe[ce],Fe[xe],Fe[Z],Fe[be]),v=ce,y=xe,T=Z,w=be),(Oe.equals(C)===!1||ct!==x)&&(i.blendColor(Oe.r,Oe.g,Oe.b,ct),C.copy(Oe),x=ct),m=z,E=!1}function Ye(z,de){z.side===Et?re(i.CULL_FACE):te(i.CULL_FACE);let ce=z.side===Yt;de&&(ce=!ce),Ue(ce),z.blending===hs&&z.transparent===!1?Ze(qn):Ze(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const xe=z.stencilWrite;o.setTest(xe),xe&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),mt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(z){F!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),F=z)}function at(z){z!==Hd?(te(i.CULL_FACE),z!==P&&(z===Ml?i.cullFace(i.BACK):z===Wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),P=z}function N(z){z!==L&&(U&&i.lineWidth(z),L=z)}function mt(z,de,ce){z?(te(i.POLYGON_OFFSET_FILL),(B!==de||H!==ce)&&(B=de,H=ce,a.getReversed()&&(de=-de),i.polygonOffset(de,ce))):re(i.POLYGON_OFFSET_FILL)}function Ke(z){z?te(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Je(z){z===void 0&&(z=i.TEXTURE0+O-1),Q!==z&&(i.activeTexture(z),Q=z)}function _e(z,de,ce){ce===void 0&&(Q===null?ce=i.TEXTURE0+O-1:ce=Q);let xe=ne[ce];xe===void 0&&(xe={type:void 0,texture:void 0},ne[ce]=xe),(xe.type!==z||xe.texture!==de)&&(Q!==ce&&(i.activeTexture(ce),Q=ce),i.bindTexture(z,de||$[z]),xe.type=z,xe.texture=de)}function D(){const z=ne[Q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function ee(){try{i.texSubImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function oe(){try{i.texStorage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function Ae(){try{i.texStorage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function Ie(){try{i.texImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function ie(){try{i.texImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function le(z){Me.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Me.copy(z))}function Ee(z){We.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),We.copy(z))}function we(z,de){let ce=d.get(de);ce===void 0&&(ce=new WeakMap,d.set(de,ce));let xe=ce.get(z);xe===void 0&&(xe=i.getUniformBlockIndex(de,z.name),ce.set(z,xe))}function fe(z,de){const xe=d.get(de).get(z);h.get(de)!==xe&&(i.uniformBlockBinding(de,xe,z.__bindingPointIndex),h.set(de,xe))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Q=null,ne={},u={},c=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,M=null,T=null,w=null,C=new je(0,0,0),x=0,E=!1,F=null,P=null,L=null,B=null,H=null,Me.set(0,0,i.canvas.width,i.canvas.height),We.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:re,bindFramebuffer:Pe,drawBuffers:ye,useProgram:Le,setBlending:Ze,setMaterial:Ye,setFlipSided:Ue,setCullFace:at,setLineWidth:N,setPolygonOffset:mt,setScissorTest:Ke,activeTexture:Je,bindTexture:_e,unbindTexture:D,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Ie,texImage3D:ie,updateUBOMapping:we,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:Ae,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:j,compressedTexSubImage3D:ge,scissor:le,viewport:Ee,reset:Be}}function m0(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ze,l=new WeakMap;let u;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return f?new OffscreenCanvas(D,S):Br("canvas")}function _(D,S,G){let K=1;const ee=_e(D);if((ee.width>G||ee.height>G)&&(K=G/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const j=Math.floor(K*ee.width),ge=Math.floor(K*ee.height);u===void 0&&(u=g(j,ge));const oe=S?g(j,ge):u;return oe.width=j,oe.height=ge,oe.getContext("2d").drawImage(D,0,0,j,ge),Ne("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+ge+")."),oe}else return"data"in D&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,S,G,K,ee=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=S;if(S===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),S===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){const ge=ee?Or:nt.getTransfer(K);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=ge===ot?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(D,S){let G;return D?S===null||S===In||S===Ys?G=i.DEPTH24_STENCIL8:S===bn?G=i.DEPTH32F_STENCIL8:S===qs&&(G=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===In||S===Ys?G=i.DEPTH_COMPONENT24:S===bn?G=i.DEPTH_COMPONENT32F:S===qs&&(G=i.DEPTH_COMPONENT16),G}function T(D,S){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==zt&&D.minFilter!==Wt?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function w(D){const S=D.target;S.removeEventListener("dispose",w),x(S),S.isVideoTexture&&l.delete(S)}function C(D){const S=D.target;S.removeEventListener("dispose",C),F(S)}function x(D){const S=n.get(D);if(S.__webglInit===void 0)return;const G=D.source,K=c.get(G);if(K){const ee=K[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(D),Object.keys(K).length===0&&c.delete(G)}n.remove(D)}function E(D){const S=n.get(D);i.deleteTexture(S.__webglTexture);const G=D.source,K=c.get(G);delete K[S.__cacheKey],a.memory.textures--}function F(D){const S=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ee=0;ee<S.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=D.textures;for(let K=0,ee=G.length;K<ee;K++){const j=n.get(G[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(G[K])}n.remove(D)}let P=0;function L(){P=0}function B(){const D=P;return D>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function H(D){const S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function O(D,S){const G=n.get(D);if(D.isVideoTexture&&Ke(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const K=D.image;if(K===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,D,S);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function U(D,S){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){$(G,D,S);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function V(D,S){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){$(G,D,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function J(D,S){const G=n.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&G.__version!==D.version){te(G,D,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const Q={[ja]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},ne={[zt]:i.NEAREST,[hu]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[ra]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},ue={[mu]:i.NEVER,[Mu]:i.ALWAYS,[gu]:i.LESS,[jo]:i.LEQUAL,[_u]:i.EQUAL,[Ko]:i.GEQUAL,[xu]:i.GREATER,[vu]:i.NOTEQUAL};function ae(D,S){if(S.type===bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Wt||S.magFilter===ra||S.magFilter===tr||S.magFilter===Pi||S.minFilter===Wt||S.minFilter===ra||S.minFilter===tr||S.minFilter===Pi)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Q[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ne[S.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ne[S.minFilter]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===zt||S.minFilter!==tr&&S.minFilter!==Pi||S.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Me(D,S){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",w));const K=S.source;let ee=c.get(K);ee===void 0&&(ee={},c.set(K,ee));const j=H(S);if(j!==D.__cacheKey){ee[j]===void 0&&(ee[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[j].usedTimes++;const ge=ee[D.__cacheKey];ge!==void 0&&(ee[D.__cacheKey].usedTimes--,ge.usedTimes===0&&E(S)),D.__cacheKey=j,D.__webglTexture=ee[j].texture}return G}function We(D,S,G){return Math.floor(Math.floor(D/G)/S)}function Ge(D,S,G,K){const j=D.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,K,S.data);else{j.sort((ie,le)=>ie.start-le.start);let ge=0;for(let ie=1;ie<j.length;ie++){const le=j[ge],Ee=j[ie],we=le.start+le.count,fe=We(Ee.start,S.width,4),Be=We(le.start,S.width,4);Ee.start<=we+1&&fe===Be&&We(Ee.start+Ee.count-1,S.width,4)===fe?le.count=Math.max(le.count,Ee.start+Ee.count-le.start):(++ge,j[ge]=Ee)}j.length=ge+1;const oe=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ie=0,le=j.length;ie<le;ie++){const Ee=j[ie],we=Math.floor(Ee.start/4),fe=Math.ceil(Ee.count/4),Be=we%S.width,z=Math.floor(we/S.width),de=fe,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Be,z,de,ce,G,K,S.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function $(D,S,G){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);const ee=Me(D,S),j=S.source;t.bindTexture(K,D.__webglTexture,i.TEXTURE0+G);const ge=n.get(j);if(j.version!==ge.__version||ee===!0){t.activeTexture(i.TEXTURE0+G);const oe=nt.getPrimaries(nt.workingColorSpace),Ae=S.colorSpace===oi?null:nt.getPrimaries(S.colorSpace),Ie=S.colorSpace===oi||oe===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ie=_(S.image,!1,s.maxTextureSize);ie=Je(S,ie);const le=r.convert(S.format,S.colorSpace),Ee=r.convert(S.type);let we=y(S.internalFormat,le,Ee,S.colorSpace,S.isVideoTexture);ae(K,S);let fe;const Be=S.mipmaps,z=S.isVideoTexture!==!0,de=ge.__version===void 0||ee===!0,ce=j.dataReady,xe=T(S,ie);if(S.isDepthTexture)we=M(S.format===Di,S.type),de&&(z?t.texStorage2D(i.TEXTURE_2D,1,we,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,we,ie.width,ie.height,0,le,Ee,null));else if(S.isDataTexture)if(Be.length>0){z&&de&&t.texStorage2D(i.TEXTURE_2D,xe,we,Be[0].width,Be[0].height);for(let se=0,Z=Be.length;se<Z;se++)fe=Be[se],z?ce&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,le,Ee,fe.data):t.texImage2D(i.TEXTURE_2D,se,we,fe.width,fe.height,0,le,Ee,fe.data);S.generateMipmaps=!1}else z?(de&&t.texStorage2D(i.TEXTURE_2D,xe,we,ie.width,ie.height),ce&&Ge(S,ie,le,Ee)):t.texImage2D(i.TEXTURE_2D,0,we,ie.width,ie.height,0,le,Ee,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,we,Be[0].width,Be[0].height,ie.depth);for(let se=0,Z=Be.length;se<Z;se++)if(fe=Be[se],S.format!==yn)if(le!==null)if(z){if(ce)if(S.layerUpdates.size>0){const be=ac(fe.width,fe.height,S.format,S.type);for(const Oe of S.layerUpdates){const ct=fe.data.subarray(Oe*be/fe.data.BYTES_PER_ELEMENT,(Oe+1)*be/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Oe,fe.width,fe.height,1,le,ct)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ie.depth,le,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,we,fe.width,fe.height,ie.depth,0,fe.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ie.depth,le,Ee,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,we,fe.width,fe.height,ie.depth,0,le,Ee,fe.data)}else{z&&de&&t.texStorage2D(i.TEXTURE_2D,xe,we,Be[0].width,Be[0].height);for(let se=0,Z=Be.length;se<Z;se++)fe=Be[se],S.format!==yn?le!==null?z?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,le,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,we,fe.width,fe.height,0,fe.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ce&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,le,Ee,fe.data):t.texImage2D(i.TEXTURE_2D,se,we,fe.width,fe.height,0,le,Ee,fe.data)}else if(S.isDataArrayTexture)if(z){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,we,ie.width,ie.height,ie.depth),ce)if(S.layerUpdates.size>0){const se=ac(ie.width,ie.height,S.format,S.type);for(const Z of S.layerUpdates){const be=ie.data.subarray(Z*se/ie.data.BYTES_PER_ELEMENT,(Z+1)*se/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ie.width,ie.height,1,le,Ee,be)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,le,Ee,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,ie.width,ie.height,ie.depth,0,le,Ee,ie.data);else if(S.isData3DTexture)z?(de&&t.texStorage3D(i.TEXTURE_3D,xe,we,ie.width,ie.height,ie.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,le,Ee,ie.data)):t.texImage3D(i.TEXTURE_3D,0,we,ie.width,ie.height,ie.depth,0,le,Ee,ie.data);else if(S.isFramebufferTexture){if(de)if(z)t.texStorage2D(i.TEXTURE_2D,xe,we,ie.width,ie.height);else{let se=ie.width,Z=ie.height;for(let be=0;be<xe;be++)t.texImage2D(i.TEXTURE_2D,be,we,se,Z,0,le,Ee,null),se>>=1,Z>>=1}}else if(Be.length>0){if(z&&de){const se=_e(Be[0]);t.texStorage2D(i.TEXTURE_2D,xe,we,se.width,se.height)}for(let se=0,Z=Be.length;se<Z;se++)fe=Be[se],z?ce&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,le,Ee,fe):t.texImage2D(i.TEXTURE_2D,se,we,le,Ee,fe);S.generateMipmaps=!1}else if(z){if(de){const se=_e(ie);t.texStorage2D(i.TEXTURE_2D,xe,we,se.width,se.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Ee,ie)}else t.texImage2D(i.TEXTURE_2D,0,we,le,Ee,ie);m(S)&&p(K),ge.__version=j.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function te(D,S,G){if(S.image.length!==6)return;const K=Me(D,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);const j=n.get(ee);if(ee.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+G);const ge=nt.getPrimaries(nt.workingColorSpace),oe=S.colorSpace===oi?null:nt.getPrimaries(S.colorSpace),Ae=S.colorSpace===oi||ge===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,ie=S.image[0]&&S.image[0].isDataTexture,le=[];for(let Z=0;Z<6;Z++)!Ie&&!ie?le[Z]=_(S.image[Z],!0,s.maxCubemapSize):le[Z]=ie?S.image[Z].image:S.image[Z],le[Z]=Je(S,le[Z]);const Ee=le[0],we=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),Be=y(S.internalFormat,we,fe,S.colorSpace),z=S.isVideoTexture!==!0,de=j.__version===void 0||K===!0,ce=ee.dataReady;let xe=T(S,Ee);ae(i.TEXTURE_CUBE_MAP,S);let se;if(Ie){z&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Be,Ee.width,Ee.height);for(let Z=0;Z<6;Z++){se=le[Z].mipmaps;for(let be=0;be<se.length;be++){const Oe=se[be];S.format!==yn?we!==null?z?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,0,0,Oe.width,Oe.height,we,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,Be,Oe.width,Oe.height,0,Oe.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,0,0,Oe.width,Oe.height,we,fe,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be,Be,Oe.width,Oe.height,0,we,fe,Oe.data)}}}else{if(se=S.mipmaps,z&&de){se.length>0&&xe++;const Z=_e(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Be,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ie){z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,le[Z].width,le[Z].height,we,fe,le[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Be,le[Z].width,le[Z].height,0,we,fe,le[Z].data);for(let be=0;be<se.length;be++){const ct=se[be].image[Z].image;z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,0,0,ct.width,ct.height,we,fe,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,Be,ct.width,ct.height,0,we,fe,ct.data)}}else{z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,we,fe,le[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Be,we,fe,le[Z]);for(let be=0;be<se.length;be++){const Oe=se[be];z?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,0,0,we,fe,Oe.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,be+1,Be,we,fe,Oe.image[Z])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=ee.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function re(D,S,G,K,ee,j){const ge=r.convert(G.format,G.colorSpace),oe=r.convert(G.type),Ae=y(G.internalFormat,ge,oe,G.colorSpace),Ie=n.get(S),ie=n.get(G);if(ie.__renderTarget=S,!Ie.__hasExternalTextures){const le=Math.max(1,S.width>>j),Ee=Math.max(1,S.height>>j);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,Ae,le,Ee,S.depth,0,ge,oe,null):t.texImage2D(ee,j,Ae,le,Ee,0,ge,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,ie.__webglTexture,0,N(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,ie.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(D,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){const K=S.depthTexture,ee=K&&K.isDepthTexture?K.type:null,j=M(S.stencilBuffer,ee),ge=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(S),j,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(S),j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,D)}else{const K=S.textures;for(let ee=0;ee<K.length;ee++){const j=K[ee],ge=r.convert(j.format,j.colorSpace),oe=r.convert(j.type),Ae=y(j.internalFormat,ge,oe,j.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(S),Ae,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(S),Ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(D,S,G){const K=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(S.depthTexture);if(ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),K){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,S.depthTexture.addEventListener("dispose",w)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),ae(i.TEXTURE_CUBE_MAP,S.depthTexture);const Ie=r.convert(S.depthTexture.format),ie=r.convert(S.depthTexture.type);let le;S.depthTexture.format===Zn?le=i.DEPTH_COMPONENT24:S.depthTexture.format===Di&&(le=i.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,le,S.width,S.height,0,Ie,ie,null)}}else O(S.depthTexture,0);const j=ee.__webglTexture,ge=N(S),oe=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Ae=S.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Zn)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,oe,j,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,oe,j,0);else if(S.depthTexture.format===Di)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,oe,j,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,oe,j,0);else throw new Error("Unknown depthTexture format")}function Le(D){const S=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){const K=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=K}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let K=0;K<6;K++)ye(S.__webglFramebuffer[K],D,K);else{const K=D.texture.mipmaps;K&&K.length>0?ye(S.__webglFramebuffer[0],D,0):ye(S.__webglFramebuffer,D,0)}else if(G){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),Pe(S.__webglDepthbuffer[K],D,!1);else{const ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}else{const K=D.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Pe(S.__webglDepthbuffer,D,!1);else{const ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(D,S,G){const K=n.get(D);S!==void 0&&re(K.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Le(D)}function Fe(D){const S=D.texture,G=n.get(D),K=n.get(S);D.addEventListener("dispose",C);const ee=D.textures,j=D.isWebGLCubeRenderTarget===!0,ge=ee.length>1;if(ge||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[oe]=[];for(let Ae=0;Ae<S.mipmaps.length;Ae++)G.__webglFramebuffer[oe][Ae]=i.createFramebuffer()}else G.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let oe=0;oe<S.mipmaps.length;oe++)G.__webglFramebuffer[oe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ge)for(let oe=0,Ae=ee.length;oe<Ae;oe++){const Ie=n.get(ee[oe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&mt(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let oe=0;oe<ee.length;oe++){const Ae=ee[oe];G.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[oe]);const Ie=r.convert(Ae.format,Ae.colorSpace),ie=r.convert(Ae.type),le=y(Ae.internalFormat,Ie,ie,Ae.colorSpace,D.isXRRenderTarget===!0),Ee=N(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,le,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,G.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ae(i.TEXTURE_CUBE_MAP,S);for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)re(G.__webglFramebuffer[oe][Ae],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ae);else re(G.__webglFramebuffer[oe],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let oe=0,Ae=ee.length;oe<Ae;oe++){const Ie=ee[oe],ie=n.get(Ie);let le=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(le=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,ie.__webglTexture),ae(le,Ie),re(G.__webglFramebuffer,D,Ie,i.COLOR_ATTACHMENT0+oe,le,0),m(Ie)&&p(le)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,K.__webglTexture),ae(oe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ae=0;Ae<S.mipmaps.length;Ae++)re(G.__webglFramebuffer[Ae],D,S,i.COLOR_ATTACHMENT0,oe,Ae);else re(G.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,oe,0);m(S)&&p(oe),t.unbindTexture()}D.depthBuffer&&Le(D)}function Ze(D){const S=D.textures;for(let G=0,K=S.length;G<K;G++){const ee=S[G];if(m(ee)){const j=v(D),ge=n.get(ee).__webglTexture;t.bindTexture(j,ge),p(j),t.unbindTexture()}}}const Ye=[],Ue=[];function at(D){if(D.samples>0){if(mt(D)===!1){const S=D.textures,G=D.width,K=D.height;let ee=i.COLOR_BUFFER_BIT;const j=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(D),oe=S.length>1;if(oe)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);const Ae=D.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ie]);const ie=n.get(S[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,ee,i.NEAREST),h===!0&&(Ye.length=0,Ue.length=0,Ye.push(i.COLOR_ATTACHMENT0+Ie),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ye.push(j),Ue.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Ie]);const ie=n.get(S[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&h){const S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function N(D){return Math.min(s.maxSamples,D.samples)}function mt(D){const S=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ke(D){const S=a.render.frame;l.get(D)!==S&&(l.set(D,S),D.update())}function Je(D,S){const G=D.colorSpace,K=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==xs&&G!==oi&&(nt.getTransfer(G)===ot?(K!==yn||ee!==on)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",G)),S}function _e(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=J,this.rebindTextures=et,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=re,this.useMultisampledRTT=mt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function g0(i,e){function t(n,s=oi){let r;const a=nt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===nd)return i.RGB;if(n===yn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Xo)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===Dr||n===Lr||n===Ir||n===Fr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Qa||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===Mo||n===So||n===bo||n===yo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===wo||n===To)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Eo)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Co||n===Ro||n===Po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const _0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x0=`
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

}`;class v0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ud(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new wn({vertexShader:_0,fragmentShader:x0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M0 extends Oi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",h=1,d=null,l=null,u=null,c=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new v0,p={},v=t.getContextAttributes();let y=null,M=null;const T=[],w=[],C=new ze;let x=null;const E=new an;E.viewport=new St;const F=new an;F.viewport=new St;const P=[E,F],L=new Ph;let B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let te=T[$];return te===void 0&&(te=new ua,T[$]=te),te.getTargetRaySpace()},this.getControllerGrip=function($){let te=T[$];return te===void 0&&(te=new ua,T[$]=te),te.getGripSpace()},this.getHand=function($){let te=T[$];return te===void 0&&(te=new ua,T[$]=te),te.getHandSpace()};function O($){const te=w.indexOf($.inputSource);if(te===-1)return;const re=T[te];re!==void 0&&(re.update($.inputSource,$.frame,d||a),re.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let $=0;$<T.length;$++){const te=w[$];te!==null&&(w[$]=null,T[$].disconnect(te))}B=null,H=null,m.reset();for(const $ in p)delete p[$];e.setRenderTarget(y),f=null,c=null,u=null,s=null,M=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function($){d=$},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Pe=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?Di:Zn,Pe=v.stencil?Ys:In);const Le={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),c=u.createProjectionLayer(Le),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),M=new Ln(c.textureWidth,c.textureHeight,{format:yn,type:on,depthTexture:new js(c.textureWidth,c.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ln(f.framebufferWidth,f.framebufferHeight,{format:yn,type:on,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(h),d=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V($){for(let te=0;te<$.removed.length;te++){const re=$.removed[te],Pe=w.indexOf(re);Pe>=0&&(w[Pe]=null,T[Pe].disconnect(re))}for(let te=0;te<$.added.length;te++){const re=$.added[te];let Pe=w.indexOf(re);if(Pe===-1){for(let Le=0;Le<T.length;Le++)if(Le>=w.length){w.push(re),Pe=Le;break}else if(w[Le]===null){w[Le]=re,Pe=Le;break}if(Pe===-1)break}const ye=T[Pe];ye&&ye.connect(re)}}const J=new I,Q=new I;function ne($,te,re){J.setFromMatrixPosition(te.matrixWorld),Q.setFromMatrixPosition(re.matrixWorld);const Pe=J.distanceTo(Q),ye=te.projectionMatrix.elements,Le=re.projectionMatrix.elements,et=ye[14]/(ye[10]-1),Fe=ye[14]/(ye[10]+1),Ze=(ye[9]+1)/ye[5],Ye=(ye[9]-1)/ye[5],Ue=(ye[8]-1)/ye[0],at=(Le[8]+1)/Le[0],N=et*Ue,mt=et*at,Ke=Pe/(-Ue+at),Je=Ke*-Ue;if(te.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Je),$.translateZ(Ke),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ye[10]===-1)$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const _e=et+Ke,D=Fe+Ke,S=N-Je,G=mt+(Pe-Je),K=Ze*Fe/D*_e,ee=Ye*Fe/D*_e;$.projectionMatrix.makePerspective(S,G,K,ee,_e,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ue($,te){te===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(te.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let te=$.near,re=$.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(re=m.depthFar)),L.near=F.near=E.near=te,L.far=F.far=E.far=re,(B!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=$.layers.mask|6,E.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;const Pe=$.parent,ye=L.cameras;ue(L,Pe);for(let Le=0;Le<ye.length;Le++)ue(ye[Le],Pe);ye.length===2?ne(L,E,F):L.projectionMatrix.copy(E.projectionMatrix),ae($,L,Pe)};function ae($,te,re){re===null?$.matrix.copy(te.matrixWorld):($.matrix.copy(re.matrixWorld),$.matrix.invert(),$.matrix.multiply(te.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(te.projectionMatrix),$.projectionMatrixInverse.copy(te.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(c===null&&f===null))return h},this.setFoveation=function($){h=$,c!==null&&(c.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function($){return p[$]};let Me=null;function We($,te){if(l=te.getViewerPose(d||a),g=te,l!==null){const re=l.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Pe=!1;re.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let Fe=0;Fe<re.length;Fe++){const Ze=re[Fe];let Ye=null;if(f!==null)Ye=f.getViewport(Ze);else{const at=u.getViewSubImage(c,Ze);Ye=at.viewport,Fe===0&&(e.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(M))}let Ue=P[Fe];Ue===void 0&&(Ue=new an,Ue.layers.enable(Fe),Ue.viewport=new St,P[Fe]=Ue),Ue.matrix.fromArray(Ze.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ze.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Fe===0&&(L.matrix.copy(Ue.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(Ue)}const ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Fe=u.getDepthInformation(re[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Fe=0;Fe<re.length;Fe++){const Ze=re[Fe].camera;if(Ze){let Ye=p[Ze];Ye||(Ye=new ud,p[Ze]=Ye);const Ue=u.getCameraImage(Ze);Ye.sourceTexture=Ue}}}}for(let re=0;re<T.length;re++){const Pe=w[re],ye=T[re];Pe!==null&&ye!==void 0&&ye.update(Pe,te,d||a)}Me&&Me($,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const Ge=new _d;Ge.setAnimationLoop(We),this.setAnimationLoop=function($){Me=$},this.dispose=function(){}}}const Ei=new En,S0=new lt;function b0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,M){p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),c(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?h(m,p,v,y):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,Ei.copy(M),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(Ei)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function c(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y0(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(v,y){const M=y.program;n.uniformBlockBinding(v,M)}function d(v,y){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));const T=y.program;n.updateUBOMapping(v,T);const w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){const y=u();v.__bindingPointIndex=y;const M=i.createBuffer(),T=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return tt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(v){const y=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,C=M.length;w<C;w++){const x=Array.isArray(M[w])?M[w]:[M[w]];for(let E=0,F=x.length;E<F;E++){const P=x[E];if(f(P,w,E,T)===!0){const L=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let O=0;O<B.length;O++){const U=B[O],V=_(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,L+H,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,H),H+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,M,T){const w=v.value,C=y+"_"+M;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{const x=T[C];if(typeof w=="number"||typeof w=="boolean"){if(x!==w)return T[C]=w,!0}else if(x.equals(w)===!1)return x.copy(w),!0}return!1}function g(v){const y=v.uniforms;let M=0;const T=16;for(let C=0,x=y.length;C<x;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let F=0,P=E.length;F<P;F++){const L=E[F],B=Array.isArray(L.value)?L.value:[L.value];for(let H=0,O=B.length;H<O;H++){const U=B[H],V=_(U),J=M%T,Q=J%V.boundary,ne=J+Q;M+=Q,ne!==0&&T-ne<V.storage&&(M+=T-ne),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=V.storage}}}const w=M%T;return w>0&&(M+=T-w),v.__size=M,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ne("WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:h,update:d,dispose:p}}const E0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Cn=null;function w0(){return Cn===null&&(Cn=new cd(E0,16,16,_s,$n),Cn.name="DFG_LUT",Cn.minFilter=Wt,Cn.magFilter=Wt,Cn.wrapS=Wn,Cn.wrapT=Wn,Cn.generateMipmaps=!1,Cn.needsUpdate=!0),Cn}class T0{constructor(e={}){const{canvas:t=bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:c=!1,outputBufferType:f=on}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=f,m=new Set([$o,Yo,qo]),p=new Set([on,In,qs,Ys,Ho,Wo]),v=new Uint32Array(4),y=new Int32Array(4);let M=null,T=null;const w=[],C=[];let x=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let F=!1;this._outputColorSpace=rn;let P=0,L=0,B=null,H=-1,O=null;const U=new St,V=new St;let J=null;const Q=new je(0);let ne=0,ue=t.width,ae=t.height,Me=1,We=null,Ge=null;const $=new St(0,0,ue,ae),te=new St(0,0,ue,ae);let re=!1;const Pe=new tl;let ye=!1,Le=!1;const et=new lt,Fe=new I,Ze=new St,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function at(){return B===null?Me:1}let N=n;function mt(R,W){return t.getContext(R,W)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zo}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ct,!1),N===null){const W="webgl2";if(N=mt(W,R),N===null)throw mt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw tt("WebGLRenderer: "+R.message),R}let Ke,Je,_e,D,S,G,K,ee,j,ge,oe,Ae,Ie,ie,le,Ee,we,fe,Be,z,de,ce,xe;function se(){Ke=new Tm(N),Ke.init(),de=new g0(N,Ke),Je=new xm(N,Ke,e,de),_e=new p0(N,Ke),Je.reversedDepthBuffer&&c&&_e.buffers.depth.setReversed(!0),D=new Rm(N),S=new e0,G=new m0(N,Ke,_e,S,Je,de,D),K=new wm(E),ee=new Ih(N),ce=new gm(N,ee),j=new Am(N,ee,D,ce),ge=new Dm(N,j,ee,ce,D),fe=new Pm(N,Je,G),le=new vm(S),oe=new Qg(E,K,Ke,Je,ce,le),Ae=new b0(E,S),Ie=new n0,ie=new l0(Ke),we=new mm(E,K,_e,ge,g,h),Ee=new f0(E,ge,Je),xe=new y0(N,D,Je,_e),Be=new _m(N,Ke,D),z=new Cm(N,Ke,D),D.programs=oe.programs,E.capabilities=Je,E.extensions=Ke,E.properties=S,E.renderLists=Ie,E.shadowMap=Ee,E.state=_e,E.info=D}se(),_!==on&&(x=new Im(_,t.width,t.height,s,r));const Z=new M0(E,N);this.xr=Z,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=Ke.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ke.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(R){R!==void 0&&(Me=R,this.setSize(ue,ae,!1))},this.getSize=function(R){return R.set(ue,ae)},this.setSize=function(R,W,Y=!0){if(Z.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=R,ae=W,t.width=Math.floor(R*Me),t.height=Math.floor(W*Me),Y===!0&&(t.style.width=R+"px",t.style.height=W+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(ue*Me,ae*Me).floor()},this.setDrawingBufferSize=function(R,W,Y){ue=R,ae=W,Me=Y,t.width=Math.floor(R*Y),t.height=Math.floor(W*Y),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(_===on){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(U)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,W,Y,q){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,W,Y,q),_e.viewport(U.copy($).multiplyScalar(Me).round())},this.getScissor=function(R){return R.copy(te)},this.setScissor=function(R,W,Y,q){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,W,Y,q),_e.scissor(V.copy(te).multiplyScalar(Me).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){_e.setScissorTest(re=R)},this.setOpaqueSort=function(R){We=R},this.setTransparentSort=function(R){Ge=R},this.getClearColor=function(R){return R.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,Y=!0){let q=0;if(R){let X=!1;if(B!==null){const pe=B.texture.format;X=m.has(pe)}if(X){const pe=B.texture.type,Se=p.has(pe),me=we.getClearColor(),Te=we.getClearAlpha(),Re=me.r,Ve=me.g,qe=me.b;Se?(v[0]=Re,v[1]=Ve,v[2]=qe,v[3]=Te,N.clearBufferuiv(N.COLOR,0,v)):(y[0]=Re,y[1]=Ve,y[2]=qe,y[3]=Te,N.clearBufferiv(N.COLOR,0,y))}else q|=N.COLOR_BUFFER_BIT}W&&(q|=N.DEPTH_BUFFER_BIT),Y&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),we.dispose(),Ie.dispose(),ie.dispose(),S.dispose(),K.dispose(),ge.dispose(),ce.dispose(),xe.dispose(),oe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",jt),Z.removeEventListener("sessionend",Ct),bt.stop()};function be(R){R.preventDefault(),Cl("WebGLRenderer: Context Lost."),F=!0}function Oe(){Cl("WebGLRenderer: Context Restored."),F=!1;const R=D.autoReset,W=Ee.enabled,Y=Ee.autoUpdate,q=Ee.needsUpdate,X=Ee.type;se(),D.autoReset=R,Ee.enabled=W,Ee.autoUpdate=Y,Ee.needsUpdate=q,Ee.type=X}function ct(R){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function st(R){const W=R.target;W.removeEventListener("dispose",st),ve(W)}function ve(R){ke(R),S.remove(R)}function ke(R){const W=S.get(R).programs;W!==void 0&&(W.forEach(function(Y){oe.releaseProgram(Y)}),R.isShaderMaterial&&oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,Y,q,X,pe){W===null&&(W=Ye);const Se=X.isMesh&&X.matrixWorld.determinant()<0,me=Od(R,W,Y,q,X);_e.setMaterial(q,Se);let Te=Y.index,Re=1;if(q.wireframe===!0){if(Te=j.getWireframeAttribute(Y),Te===void 0)return;Re=2}const Ve=Y.drawRange,qe=Y.attributes.position;let De=Ve.start*Re,dt=(Ve.start+Ve.count)*Re;pe!==null&&(De=Math.max(De,pe.start*Re),dt=Math.min(dt,(pe.start+pe.count)*Re)),Te!==null?(De=Math.max(De,0),dt=Math.min(dt,Te.count)):qe!=null&&(De=Math.max(De,0),dt=Math.min(dt,qe.count));const yt=dt-De;if(yt<0||yt===1/0)return;ce.setup(X,q,me,Y,Te);let Mt,ut=Be;if(Te!==null&&(Mt=ee.get(Te),ut=z,ut.setIndex(Mt)),X.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*at()),ut.setMode(N.LINES)):ut.setMode(N.TRIANGLES);else if(X.isLine){let kt=q.linewidth;kt===void 0&&(kt=1),_e.setLineWidth(kt*at()),X.isLineSegments?ut.setMode(N.LINES):X.isLineLoop?ut.setMode(N.LINE_LOOP):ut.setMode(N.LINE_STRIP)}else X.isPoints?ut.setMode(N.POINTS):X.isSprite&&ut.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)zr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const kt=X._multiDrawStarts,Ce=X._multiDrawCounts,tn=X._multiDrawCount,it=Te?ee.get(Te).bytesPerElement:1,pn=S.get(q).currentProgram.getUniforms();for(let Tn=0;Tn<tn;Tn++)pn.setValue(N,"_gl_DrawID",Tn),ut.render(kt[Tn]/it,Ce[Tn])}else if(X.isInstancedMesh)ut.renderInstances(De,yt,X.count);else if(Y.isInstancedBufferGeometry){const kt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,kt);ut.renderInstances(De,yt,Ce)}else ut.render(De,yt)};function rt(R,W,Y){R.transparent===!0&&R.side===Et&&R.forceSinglePass===!1?(R.side=Yt,R.needsUpdate=!0,jn(R,W,Y),R.side=fi,R.needsUpdate=!0,jn(R,W,Y),R.side=Et):jn(R,W,Y)}this.compile=function(R,W,Y=null){Y===null&&(Y=R),T=ie.get(Y),T.init(W),C.push(T),Y.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),R!==Y&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights();const q=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pe=X.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){const me=pe[Se];rt(me,Y,X),q.add(me)}else rt(pe,Y,X),q.add(pe)}),T=C.pop(),q},this.compileAsync=function(R,W,Y=null){const q=this.compile(R,W,Y);return new Promise(X=>{function pe(){if(q.forEach(function(Se){S.get(Se).currentProgram.isReady()&&q.delete(Se)}),q.size===0){X(R);return}setTimeout(pe,10)}Ke.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let wt=null;function Ot(R){wt&&wt(R)}function jt(){bt.stop()}function Ct(){bt.start()}const bt=new _d;bt.setAnimationLoop(Ot),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(R){wt=R,Z.setAnimationLoop(R),R===null?bt.stop():bt.start()},Z.addEventListener("sessionstart",jt),Z.addEventListener("sessionend",Ct),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;const Y=Z.enabled===!0&&Z.isPresenting===!0,q=x!==null&&(B===null||Y)&&x.begin(E,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(W),W=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,W,B),T=ie.get(R,C.length),T.init(W),C.push(T),et.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Pe.setFromProjectionMatrix(et,Pn,W.reversedDepth),Le=this.localClippingEnabled,ye=le.init(this.clippingPlanes,Le),M=Ie.get(R,w.length),M.init(),w.push(M),Z.enabled===!0&&Z.isPresenting===!0){const Se=E.xr.getDepthSensingMesh();Se!==null&&cn(Se,W,-1/0,E.sortObjects)}cn(R,W,0,E.sortObjects),M.finish(),E.sortObjects===!0&&M.sort(We,Ge),Ue=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Ue&&we.addToRenderList(M,R),this.info.render.frame++,ye===!0&&le.beginShadows();const X=T.state.shadowsArray;if(Ee.render(X,R,W),ye===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset(),(q&&x.hasRenderPass())===!1){const Se=M.opaque,me=M.transmissive;if(T.setupLights(),W.isArrayCamera){const Te=W.cameras;if(me.length>0)for(let Re=0,Ve=Te.length;Re<Ve;Re++){const qe=Te[Re];dn(Se,me,R,qe)}Ue&&we.render(R);for(let Re=0,Ve=Te.length;Re<Ve;Re++){const qe=Te[Re];fn(M,R,qe,qe.viewport)}}else me.length>0&&dn(Se,me,R,W),Ue&&we.render(R),fn(M,R,W)}B!==null&&L===0&&(G.updateMultisampleRenderTarget(B),G.updateRenderTargetMipmap(B)),q&&x.end(E),R.isScene===!0&&R.onAfterRender(E,R,W),ce.resetDefaultState(),H=-1,O=null,C.pop(),C.length>0?(T=C[C.length-1],ye===!0&&le.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,w.pop(),w.length>0?M=w[w.length-1]:M=null};function cn(R,W,Y,q){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Pe.intersectsSprite(R)){q&&Ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(et);const Se=ge.update(R),me=R.material;me.visible&&M.push(R,Se,me,Y,Ze.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Pe.intersectsObject(R))){const Se=ge.update(R),me=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ze.copy(R.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ze.copy(Se.boundingSphere.center)),Ze.applyMatrix4(R.matrixWorld).applyMatrix4(et)),Array.isArray(me)){const Te=Se.groups;for(let Re=0,Ve=Te.length;Re<Ve;Re++){const qe=Te[Re],De=me[qe.materialIndex];De&&De.visible&&M.push(R,Se,De,Y,Ze.z,qe)}}else me.visible&&M.push(R,Se,me,Y,Ze.z,null)}}const pe=R.children;for(let Se=0,me=pe.length;Se<me;Se++)cn(pe[Se],W,Y,q)}function fn(R,W,Y,q){const{opaque:X,transmissive:pe,transparent:Se}=R;T.setupLightsView(Y),ye===!0&&le.setGlobalState(E.clippingPlanes,Y),q&&_e.viewport(U.copy(q)),X.length>0&&Kt(X,W,Y),pe.length>0&&Kt(pe,W,Y),Se.length>0&&Kt(Se,W,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function dn(R,W,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){const De=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new Ln(1,1,{generateMipmaps:!0,type:De?$n:on,minFilter:Pi,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const pe=T.state.transmissionRenderTarget[q.id],Se=q.viewport||U;pe.setSize(Se.z*E.transmissionResolutionScale,Se.w*E.transmissionResolutionScale);const me=E.getRenderTarget(),Te=E.getActiveCubeFace(),Re=E.getActiveMipmapLevel();E.setRenderTarget(pe),E.getClearColor(Q),ne=E.getClearAlpha(),ne<1&&E.setClearColor(16777215,.5),E.clear(),Ue&&we.render(Y);const Ve=E.toneMapping;E.toneMapping=Dn;const qe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),ye===!0&&le.setGlobalState(E.clippingPlanes,q),Kt(R,Y,q),G.updateMultisampleRenderTarget(pe),G.updateRenderTargetMipmap(pe),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let dt=0,yt=W.length;dt<yt;dt++){const Mt=W[dt],{object:ut,geometry:kt,material:Ce,group:tn}=Mt;if(Ce.side===Et&&ut.layers.test(q.layers)){const it=Ce.side;Ce.side=Yt,Ce.needsUpdate=!0,gi(ut,Y,q,kt,Ce,tn),Ce.side=it,Ce.needsUpdate=!0,De=!0}}De===!0&&(G.updateMultisampleRenderTarget(pe),G.updateRenderTargetMipmap(pe))}E.setRenderTarget(me,Te,Re),E.setClearColor(Q,ne),qe!==void 0&&(q.viewport=qe),E.toneMapping=Ve}function Kt(R,W,Y){const q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,pe=R.length;X<pe;X++){const Se=R[X],{object:me,geometry:Te,group:Re}=Se;let Ve=Se.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),me.layers.test(Y.layers)&&gi(me,W,Y,Te,Ve,Re)}}function gi(R,W,Y,q,X,pe){R.onBeforeRender(E,W,Y,q,X,pe),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(E,W,Y,q,R,pe),X.transparent===!0&&X.side===Et&&X.forceSinglePass===!1?(X.side=Yt,X.needsUpdate=!0,E.renderBufferDirect(Y,W,q,X,R,pe),X.side=fi,X.needsUpdate=!0,E.renderBufferDirect(Y,W,q,X,R,pe),X.side=Et):E.renderBufferDirect(Y,W,q,X,R,pe),R.onAfterRender(E,W,Y,q,X,pe)}function jn(R,W,Y){W.isScene!==!0&&(W=Ye);const q=S.get(R),X=T.state.lights,pe=T.state.shadowsArray,Se=X.state.version,me=oe.getParameters(R,X.state,pe,W,Y),Te=oe.getProgramCacheKey(me);let Re=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,q.fog=W.fog;const Ve=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=K.get(R.envMap||q.environment,Ve),q.envMapRotation=q.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Re===void 0&&(R.addEventListener("dispose",st),Re=new Map,q.programs=Re);let qe=Re.get(Te);if(qe!==void 0){if(q.currentProgram===qe&&q.lightsStateVersion===Se)return _i(R,me),qe}else me.uniforms=oe.getUniforms(R),R.onBeforeCompile(me,E),qe=oe.acquireProgram(me,Te),Re.set(Te,qe),q.uniforms=me.uniforms;const De=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(De.clippingPlanes=le.uniform),_i(R,me),q.needsLights=zd(R),q.lightsStateVersion=Se,q.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.lightProbe.value=X.state.probe,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),q.currentProgram=qe,q.uniformsList=null,qe}function Ts(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=Ur.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function _i(R,W){const Y=S.get(R);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.batchingColor=W.batchingColor,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.instancingMorph=W.instancingMorph,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}function Od(R,W,Y,q,X){W.isScene!==!0&&(W=Ye),G.resetTextureUnits();const pe=W.fog,Se=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?W.environment:null,me=B===null?E.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:xs,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Re=K.get(q.envMap||Se,Te),Ve=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qe=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!Y.morphAttributes.position,dt=!!Y.morphAttributes.normal,yt=!!Y.morphAttributes.color;let Mt=Dn;q.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Mt=E.toneMapping);const ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,kt=ut!==void 0?ut.length:0,Ce=S.get(q),tn=T.state.lights;if(ye===!0&&(Le===!0||R!==O)){const Lt=R===O&&q.id===H;le.setState(q,R,Lt)}let it=!1;q.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==tn.state.version||Ce.outputColorSpace!==me||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Re||q.fog===!0&&Ce.fog!==pe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==le.numPlanes||Ce.numIntersection!==le.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==qe||Ce.morphTargets!==De||Ce.morphNormals!==dt||Ce.morphColors!==yt||Ce.toneMapping!==Mt||Ce.morphTargetsCount!==kt)&&(it=!0):(it=!0,Ce.__version=q.version);let pn=Ce.currentProgram;it===!0&&(pn=jn(q,W,X));let Tn=!1,xi=!1,Vi=!1;const pt=pn.getUniforms(),Bt=Ce.uniforms;if(_e.useProgram(pn.program)&&(Tn=!0,xi=!0,Vi=!0),q.id!==H&&(H=q.id,xi=!0),Tn||O!==R){_e.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),pt.setValue(N,"projectionMatrix",R.projectionMatrix),pt.setValue(N,"viewMatrix",R.matrixWorldInverse);const Jn=pt.map.cameraPosition;Jn!==void 0&&Jn.setValue(N,Fe.setFromMatrixPosition(R.matrixWorld)),Je.logarithmicDepthBuffer&&pt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),O!==R&&(O=R,xi=!0,Vi=!0)}if(Ce.needsLights&&(tn.state.directionalShadowMap.length>0&&pt.setValue(N,"directionalShadowMap",tn.state.directionalShadowMap,G),tn.state.spotShadowMap.length>0&&pt.setValue(N,"spotShadowMap",tn.state.spotShadowMap,G),tn.state.pointShadowMap.length>0&&pt.setValue(N,"pointShadowMap",tn.state.pointShadowMap,G)),X.isSkinnedMesh){pt.setOptional(N,X,"bindMatrix"),pt.setOptional(N,X,"bindMatrixInverse");const Lt=X.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),pt.setValue(N,"boneTexture",Lt.boneTexture,G))}X.isBatchedMesh&&(pt.setOptional(N,X,"batchingTexture"),pt.setValue(N,"batchingTexture",X._matricesTexture,G),pt.setOptional(N,X,"batchingIdTexture"),pt.setValue(N,"batchingIdTexture",X._indirectTexture,G),pt.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&pt.setValue(N,"batchingColorTexture",X._colorsTexture,G));const Kn=Y.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&fe.update(X,Y,pn),(xi||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,pt.setValue(N,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&W.environment!==null&&(Bt.envMapIntensity.value=W.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=w0()),xi&&(pt.setValue(N,"toneMappingExposure",E.toneMappingExposure),Ce.needsLights&&Bd(Bt,Vi),pe&&q.fog===!0&&Ae.refreshFogUniforms(Bt,pe),Ae.refreshMaterialUniforms(Bt,q,Me,ae,T.state.transmissionRenderTarget[R.id]),Ur.upload(N,Ts(Ce),Bt,G)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ur.upload(N,Ts(Ce),Bt,G),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(N,"center",X.center),pt.setValue(N,"modelViewMatrix",X.modelViewMatrix),pt.setValue(N,"normalMatrix",X.normalMatrix),pt.setValue(N,"modelMatrix",X.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Lt=q.uniformsGroups;for(let Jn=0,Gi=Lt.length;Jn<Gi;Jn++){const vl=Lt[Jn];xe.update(vl,pn),xe.bind(vl,pn)}}return pn}function Bd(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function zd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,W,Y){const q=S.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),S.get(R.texture).__webglTexture=W,S.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){const Y=S.get(R);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0};const kd=N.createFramebuffer();this.setRenderTarget=function(R,W=0,Y=0){B=R,P=W,L=Y;let q=null,X=!1,pe=!1;if(R){const me=S.get(R);if(me.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(N.FRAMEBUFFER,me.__webglFramebuffer),U.copy(R.viewport),V.copy(R.scissor),J=R.scissorTest,_e.viewport(U),_e.scissor(V),_e.setScissorTest(J),H=-1;return}else if(me.__webglFramebuffer===void 0)G.setupRenderTarget(R);else if(me.__hasExternalTextures)G.rebindTextures(R,S.get(R.texture).__webglTexture,S.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ve=R.depthTexture;if(me.__boundDepthTexture!==Ve){if(Ve!==null&&S.has(Ve)&&(R.width!==Ve.image.width||R.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(R)}}const Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(pe=!0);const Re=S.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Re[W])?q=Re[W][Y]:q=Re[W],X=!0):R.samples>0&&G.useMultisampledRTT(R)===!1?q=S.get(R).__webglMultisampledFramebuffer:Array.isArray(Re)?q=Re[Y]:q=Re,U.copy(R.viewport),V.copy(R.scissor),J=R.scissorTest}else U.copy($).multiplyScalar(Me).floor(),V.copy(te).multiplyScalar(Me).floor(),J=re;if(Y!==0&&(q=kd),_e.bindFramebuffer(N.FRAMEBUFFER,q)&&_e.drawBuffers(R,q),_e.viewport(U),_e.scissor(V),_e.setScissorTest(J),X){const me=S.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,me.__webglTexture,Y)}else if(pe){const me=W;for(let Te=0;Te<R.textures.length;Te++){const Re=S.get(R.textures[Te]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Te,Re.__webglTexture,Y,me)}}else if(R!==null&&Y!==0){const me=S.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,Y)}H=-1},this.readRenderTargetPixels=function(R,W,Y,q,X,pe,Se,me=0){if(!(R&&R.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=S.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te){_e.bindFramebuffer(N.FRAMEBUFFER,Te);try{const Re=R.textures[me],Ve=Re.format,qe=Re.type;if(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+me),!Je.textureFormatReadable(Ve)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(qe)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-q&&Y>=0&&Y<=R.height-X&&N.readPixels(W,Y,q,X,de.convert(Ve),de.convert(qe),pe)}finally{const Re=B!==null?S.get(B).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(R,W,Y,q,X,pe,Se,me=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=S.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te)if(W>=0&&W<=R.width-q&&Y>=0&&Y<=R.height-X){_e.bindFramebuffer(N.FRAMEBUFFER,Te);const Re=R.textures[me],Ve=Re.format,qe=Re.type;if(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+me),!Je.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const De=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,De),N.bufferData(N.PIXEL_PACK_BUFFER,pe.byteLength,N.STREAM_READ),N.readPixels(W,Y,q,X,de.convert(Ve),de.convert(qe),0);const dt=B!==null?S.get(B).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,dt);const yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yu(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,De),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pe),N.deleteBuffer(De),N.deleteSync(yt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,Y=0){const q=Math.pow(2,-Y),X=Math.floor(R.image.width*q),pe=Math.floor(R.image.height*q),Se=W!==null?W.x:0,me=W!==null?W.y:0;G.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Se,me,X,pe),_e.unbindTexture()};const Vd=N.createFramebuffer(),Gd=N.createFramebuffer();this.copyTextureToTexture=function(R,W,Y=null,q=null,X=0,pe=0){let Se,me,Te,Re,Ve,qe,De,dt,yt;const Mt=R.isCompressedTexture?R.mipmaps[pe]:R.image;if(Y!==null)Se=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Re=Y.min.x,Ve=Y.min.y,qe=Y.isBox3?Y.min.z:0;else{const Bt=Math.pow(2,-X);Se=Math.floor(Mt.width*Bt),me=Math.floor(Mt.height*Bt),R.isDataArrayTexture?Te=Mt.depth:R.isData3DTexture?Te=Math.floor(Mt.depth*Bt):Te=1,Re=0,Ve=0,qe=0}q!==null?(De=q.x,dt=q.y,yt=q.z):(De=0,dt=0,yt=0);const ut=de.convert(W.format),kt=de.convert(W.type);let Ce;W.isData3DTexture?(G.setTexture3D(W,0),Ce=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(G.setTexture2DArray(W,0),Ce=N.TEXTURE_2D_ARRAY):(G.setTexture2D(W,0),Ce=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);const tn=N.getParameter(N.UNPACK_ROW_LENGTH),it=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pn=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),xi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Re),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qe);const Vi=R.isDataArrayTexture||R.isData3DTexture,pt=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){const Bt=S.get(R),Kn=S.get(W),Lt=S.get(Bt.__renderTarget),Jn=S.get(Kn.__renderTarget);_e.bindFramebuffer(N.READ_FRAMEBUFFER,Lt.__webglFramebuffer),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Gi=0;Gi<Te;Gi++)Vi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,S.get(R).__webglTexture,X,qe+Gi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,S.get(W).__webglTexture,pe,yt+Gi)),N.blitFramebuffer(Re,Ve,Se,me,De,dt,Se,me,N.DEPTH_BUFFER_BIT,N.NEAREST);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||S.has(R)){const Bt=S.get(R),Kn=S.get(W);_e.bindFramebuffer(N.READ_FRAMEBUFFER,Vd),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Gd);for(let Lt=0;Lt<Te;Lt++)Vi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.__webglTexture,X,qe+Lt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bt.__webglTexture,X),pt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kn.__webglTexture,pe,yt+Lt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Kn.__webglTexture,pe),X!==0?N.blitFramebuffer(Re,Ve,Se,me,De,dt,Se,me,N.COLOR_BUFFER_BIT,N.NEAREST):pt?N.copyTexSubImage3D(Ce,pe,De,dt,yt+Lt,Re,Ve,Se,me):N.copyTexSubImage2D(Ce,pe,De,dt,Re,Ve,Se,me);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else pt?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ce,pe,De,dt,yt,Se,me,Te,ut,kt,Mt.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,pe,De,dt,yt,Se,me,Te,ut,Mt.data):N.texSubImage3D(Ce,pe,De,dt,yt,Se,me,Te,ut,kt,Mt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pe,De,dt,Se,me,ut,kt,Mt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pe,De,dt,Mt.width,Mt.height,ut,Mt.data):N.texSubImage2D(N.TEXTURE_2D,pe,De,dt,Se,me,ut,kt,Mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,tn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,xi),pe===0&&W.generateMipmaps&&N.generateMipmap(Ce),_e.unbindTexture()},this.initRenderTarget=function(R){S.get(R).__webglFramebuffer===void 0&&G.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?G.setTextureCube(R,0):R.isData3DTexture?G.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?G.setTexture2DArray(R,0):G.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){P=0,L=0,B=null,_e.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Rc={type:"change"},ol={type:"start"},yd={type:"end"},Tr=new Zr,Pc=new Hn,A0=Math.cos(70*Fi.DEG2RAD),Rt=new I,Jt=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Na=1e-6;class C0 extends Dh{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:us.ROTATE,MIDDLE:us.DOLLY,RIGHT:us.PAN},this.touches={ONE:ci.ROTATE,TWO:ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Fn,this._lastTargetPosition=new I,this._quat=new Fn().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rc,this._sphericalDelta=new rc,this._scale=1,this._panOffset=new I,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new I,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=P0.bind(this),this._onPointerDown=R0.bind(this),this._onPointerUp=D0.bind(this),this._onContextMenu=B0.bind(this),this._onMouseWheel=F0.bind(this),this._onKeyDown=U0.bind(this),this._onTouchStart=N0.bind(this),this._onTouchMove=O0.bind(this),this._onMouseDown=L0.bind(this),this._onMouseMove=I0.bind(this),this._interceptControlDown=z0.bind(this),this._interceptControlUp=k0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rc),this.update(),this.state=ht.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Jt:n>Math.PI&&(n-=Jt),s<-Math.PI?s+=Jt:s>Math.PI&&(s-=Jt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Rt.length();a=this._clampDistance(o*this._scale);const h=o-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){const o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;const d=new I(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(o),this.object.updateMatrixWorld(),a=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Tr.origin.copy(this.object.position),Tr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tr.direction))<A0?this.object.lookAt(this.target):(Pc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tr.intersectPlane(Pc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Na||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Na||this._lastTargetPosition.distanceToSquared(this.target)>Na?(this.dispatchEvent(Rc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Rt.copy(s).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Jt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function R0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function P0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function D0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yd),this.state=ht.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case us.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ht.DOLLY;break;case us.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}break;case us.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(ol)}function I0(i){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function F0(i){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(i.preventDefault(),this.dispatchEvent(ol),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yd))}function U0(i){this.enabled!==!1&&this._handleKeyDown(i)}function N0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ci.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ht.TOUCH_ROTATE;break;case ci.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ht.TOUCH_DOLLY_PAN;break;case ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(ol)}function O0(i){switch(this._trackPointer(i),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ht.NONE}}function B0(i){this.enabled!==!1&&i.preventDefault()}function z0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class V0 extends ad{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new bs;e.deleteAttribute("uv");const t=new Li({side:Yt}),n=new Li,s=new Ah(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ft(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new ah(e,n,6),o=new Ut;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const h=new ft(e,ss(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const d=new ft(e,ss(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const l=new ft(e,ss(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);const u=new ft(e,ss(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const c=new ft(e,ss(20));c.position.set(3.235,11.486,-12.541),c.scale.set(2.5,2,.1),this.add(c);const f=new ft(e,ss(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ss(i){return new xh({color:0,emissive:16777215,emissiveIntensity:i})}function Qr(i){return 11.63+.8128*i}function er(i){return(i-11.63)/.8128}function G0(i){return Math.PI*i}const Dc=["A","A½","B","B½","C","C½","D","D½","E","E½","F","F½","G","G½","H","H½","I","I½","J","J½","K","K½","L","L½","M","M½","N","N½","O","O½","P","P½","Q","Q½","R","R½","S","S½","T","T½","U","U½","V","V½","W","W½","X","X½","Y","Y½","Z","Z½","Z+1","Z+1½","Z+2","Z+2½","Z+3","Z+3½","Z+4","Z+4½","Z+5","Z+5½","Z+6"];function H0(i){const e=Math.PI*i,t=Math.round((e-37.5)/.625);return t<0?"< A":t>=Dc.length?"> Z+6":Dc[t]}function W0(i){return H0(Qr(i))}function Gr(i){const e=Math.round(i*4)/4,t=Math.floor(e),n=e-t;return n===0?`${t}`:n===.25?`${t}¼`:n===.5?`${t}½`:n===.75?`${t}¾`:e.toFixed(2)}const ks=[{id:"none",name:"No Compensation (Exact)",shortName:"Exact",shrinkagePct:0,densityGcm3:10.36,color:14212320,metalness:.9,roughness:.2,notes:"Exports exact target diameter (use if testing fit or compensating in slicer)."},{id:"silver925",name:"Sterling Silver (925)",shortName:"Silver 925",shrinkagePct:1.8,densityGcm3:10.36,color:15132908,metalness:.95,roughness:.16,notes:"Classic jewelry sand-casting alloy. ~1.5–2.0% solidification shrinkage."},{id:"gold14k",name:"14k Yellow Gold",shortName:"14k Gold",shrinkagePct:1.6,densityGcm3:13.07,color:15057260,metalness:.95,roughness:.17,notes:"Flows cleanly in Delft clay. ~1.5–1.8% shrinkage."},{id:"gold18k",name:"18k Yellow Gold",shortName:"18k Gold",shrinkagePct:1.5,densityGcm3:15.58,color:15778896,metalness:.96,roughness:.15,notes:"High density helps fill fine details cleanly."},{id:"bronze",name:"Silicon / Jewelers Bronze",shortName:"Bronze",shrinkagePct:2,densityGcm3:8.8,color:13208146,metalness:.92,roughness:.22,notes:"Great affordable practice alloy with crisp detail in Delft clay."},{id:"brass",name:"Yellow Brass",shortName:"Brass",shrinkagePct:2,densityGcm3:8.5,color:14268508,metalness:.92,roughness:.22,notes:"Affordable warm-gold look; use good ventilation when melting zinc alloys."},{id:"pewter",name:"Pewter (Lead-Free)",shortName:"Pewter",shrinkagePct:.5,densityGcm3:7.28,color:11383996,metalness:.85,roughness:.28,notes:"Low melting point (~230°C) — ideal for first test pours in a new kit."},{id:"aluminum",name:"Aluminum",shortName:"Aluminum",shrinkagePct:1.5,densityGcm3:2.7,color:13686492,metalness:.88,roughness:.24,notes:"Lightweight practice metal; low hydrostatic pressure needs generous sprues."}],X0=ks.filter(i=>i.id!=="none"),Lc=[{id:"comfort",name:"Comfort Fit (Court)",description:"Rounded inside & outside — releases effortlessly from casting sand."},{id:"halfround",name:"Half-Round (D-Shape)",description:"Domed outer band with adjustable inner Comfort Fit — classic wedding band."},{id:"flat",name:"Flat / Pipe Cut",description:"Clean architectural flat band with edge bevels & sand draft."},{id:"beveled",name:"Beveled Edge",description:"Flat center ridge with crisp 45° chamfered shoulders."},{id:"knife",name:"Knife Edge",description:"Peaked central ridge — natural draft angle for sand release."},{id:"tapered",name:"Tapered Band",description:"Refined band wider on top that tapers gracefully down to the palm shank."},{id:"cathedral",name:"Cathedral",description:"Graceful rising arch shoulders sweeping up to an elevated top crown."},{id:"signet",name:"Signet Ring",description:"Tapered shank flaring to a flat bezel face — 7 classic & geometric shapes."}],Ic=[{id:"oval",name:"Oval",description:"Classic elliptical signet table."},{id:"cushion",name:"Cushion",description:"Softly rounded pillow-square face."},{id:"octagon",name:"Octagon",description:"Crisp 8-sided chamfered geometric table."},{id:"square",name:"Square",description:"Architectural square bezel with eased corners."},{id:"rectangle",name:"Rectangle",description:"Sleek elongated rectangular signet face."},{id:"flattop",name:"Flat Top Plane",description:"Clean edge-to-edge flat plane cut across the top."},{id:"round",name:"Round",description:"Classic circular bezel table."}];function hn(i,e,t){return Math.max(e,Math.min(t,i))}function en(i,e,t){const n=hn((t-i)/(e-i),0,1);return n*n*(3-2*n)}function Oa(i,e,t){if(t<=1e-6)return Math.min(i,e);const n=hn(.5+.5*(e-i)/t,0,1);return e*(1-n)+i*n-t*n*(1-n)}function q0({profile:i,innerRadius:e,wallThickness:t,bandWidth:n,edgeRounding:s,comfortFitMm:r=.35,draftAngleDeg:a,halfOnly:o,profileSamples:h}){const d=n/2,l=Math.max(0,(t-.55)*.45),u=Math.tan(a*Math.PI/180),c=Math.min(d*u,l),f=hn(s,.05,Math.min(d*.48,t*.48)),g=hn(r,0,Math.min(t*.42,1.15));function _(v){const y=hn(Math.abs(v),0,1),M=y*d,T=y*c,w=.05*en(.86,1,y),C=g*Math.pow(y,1.9);let x=e+C+w+T*.48,E=e+t-T;if(i==="comfort"){const F=Math.sqrt(Math.max(0,1-y*y*.94)),P=e+t*.38,L=t*.62;E=P+L*F-T*.45}else if(i==="halfround"){const F=Math.sqrt(Math.max(0,1-y*y*.96));E=e+t*.26+t*.74*F-T*.35}else if(i==="tapered"){const F=Math.sqrt(Math.max(0,1-y*y*.88));E=e+t*.44+t*.56*F-T*.4}else if(i==="beveled"){const F=1-hn(Math.max(f*1.8,t*.42)/d,.12,.45),P=Math.min(t*.36,(1-F)*d*.9);if(y>F){const L=(y-F)/Math.max(1e-5,1-F);E=e+t-P*L-T*.7}else E=e+t-T*.7}else if(i==="knife"){const P=(Math.sqrt(y*y+.015)-Math.sqrt(.015))/(Math.sqrt(1.015)-Math.sqrt(.015)),L=t*.34,B=t*.66;E=e+L+B*(1-P)-T*.25}else if(i==="cathedral"){const F=Math.sqrt(Math.max(0,1-y*y*.92)),P=1-Math.pow(y,1.45),L=.55*F+.45*P;E=e+t*.32+t*.68*L-T*.35}else{const F=hn(f/d,.02,.42),P=en(1-F,1,y),L=f*.65*(1-Math.sqrt(Math.max(0,1-P*P)));E=e+t-L-T}if(E<x+.35){const F=.5*(x+E);x=F-.175,E=F+.175}return{rIn:x,rOut:E,zAbs:M}}const m=[],p=Math.max(8,Math.floor(h/2));if(o){for(let w=0;w<=p;w++){const C=w/p,{rOut:x,zAbs:E}=_(C);m.push([x,E])}const v=_(1),y=4;for(let w=1;w<y;w++){const C=w/y,x=v.rOut*(1-C)+v.rIn*C,E=Math.sin(C*Math.PI)*Math.min(f*.35,.25);m.push([x,d+E])}for(let w=p;w>=0;w--){const C=w/p,{rIn:x,zAbs:E}=_(C);m.push([x,E])}const M=_(0),T=3;for(let w=1;w<T;w++){const C=w/T,x=M.rIn*(1-C)+M.rOut*C;m.push([x,0])}}else{for(let M=-p;M<=p;M++){const T=M/p,{rOut:w,zAbs:C}=_(T);m.push([w,Math.sign(T)*C])}const v=_(1),y=4;for(let M=1;M<y;M++){const T=M/y,w=v.rOut*(1-T)+v.rIn*T,C=Math.sin(T*Math.PI)*Math.min(f*.35,.25);m.push([w,d+C])}for(let M=p;M>=-p;M--){const T=M/p,{rIn:w,zAbs:C}=_(T);m.push([w,Math.sign(T)*C])}for(let M=1;M<y;M++){const T=M/y,w=v.rIn*(1-T)+v.rOut*T,C=Math.sin(T*Math.PI)*Math.min(f*.35,.25);m.push([w,-(d+C)])}}return m}function Y0(i,e,t,n){const s=Math.abs(e),r=Math.abs(t);if(i==="round"){const h=Math.max(1e-4,n*.94);return Math.hypot(s/h,r/h)}if(i==="cushion"){const h=Math.max(1e-4,n*.96),d=Math.max(1e-4,n*.94);return Math.pow(Math.pow(s/h,3.6)+Math.pow(r/d,3.6),1/3.6)}if(i==="square"){const h=Math.max(1e-4,n*.94),d=Math.max(1e-4,n*.94);return Math.pow(Math.pow(s/h,10)+Math.pow(r/d,10),.1)}if(i==="rectangle"){const h=Math.max(1e-4,n*1.28),d=Math.max(1e-4,n*.78);return Math.pow(Math.pow(s/h,10)+Math.pow(r/d,10),.1)}if(i==="octagon"){const h=Math.max(1e-4,n*1.02),d=Math.max(1e-4,n*.95),l=s/h,u=r/d,c=(l+u)/Math.SQRT2,f=14;return Math.pow(Math.pow(l,f)+Math.pow(u,f)+Math.pow(c,f),1/f)}const a=Math.max(1e-4,n*1.15),o=Math.max(1e-4,n*.94);return Math.hypot(s/a,r/o)}function $0(i,e){const{profile:t="comfort",innerDiameterMm:n=18.14,bandWidthMm:s=5,wallThicknessMm:r=2.2,edgeRoundingMm:a=.5,comfortFitMm:o=.35,bottomTaperPct:h=0,draftAngleDeg:d=2.5,signetFaceWidthMm:l=12,signetTopThicknessMm:u=4.2,signetShape:c="oval",radialSegments:f=128,profileSamples:g=24}=i,_=n/2,m=t==="signet",p=t==="cathedral",v=t==="tapered",y=m?c==="flattop"?"flat":"comfort":t,M=[],T=m?Math.max(f,192):p?Math.max(f,160):f,w=m?Math.max(g,32):g,C=hn(h/100,0,.6),x=Math.max(1.8,s*(1-C)),E=Math.max(.8,u-r),F=_+r+E,P=c==="flattop"?Math.min(E*.42+.75,u*.38):Math.min(E*.32+.55,u*.34),L=F-P,B=Math.max(2.2,r*1.15),H=_+r+B-.55;for(let ne=0;ne<T;ne++){const ue=ne/T*Math.PI*2,ae=Math.cos(ue),Me=Math.sin(ue),We=.5*(1+Me);let Ge=x+(s-x)*Math.pow(We,1.15),$=r;if(v)$=r*(.94+.22*Math.pow(We,1.4));else if(p){const Pe=Math.pow(en(.32,1,We),1.85);$=r+B*Pe;const ye=en(.55,1,We)*.22;Ge=Math.max(1.9,Ge*(1-ye))}else if(m){const ye=Math.pow(We,c==="square"||c==="cushion"||c==="octagon"?1.32:c==="rectangle"||c==="flattop"?1.25:c==="round"?1.75:1.5),Le=Math.pow(We,1.9),et=Math.max(s,l);Ge=x+(et-x)*ye,$=r+E*Le}const te=q0({profile:y,innerRadius:_,wallThickness:$,bandWidth:Ge,edgeRounding:a,comfortFitMm:o,draftAngleDeg:d,halfOnly:e,profileSamples:w}),re=[];for(let Pe=0;Pe<te.length;Pe++){let[ye,Le]=te[Pe],et=ye*ae,Fe=ye*Me;if(p&&Me>.72){if(ye>_+r*.45){const Ye=Oa(Fe,H,.35);Ye<Fe&&(Fe=Math.max(_*Me+1,Ye))}}else if(m&&Me>.12&&ye>_+r*.42)if(c==="flattop"){const Ye=hn(a*.55,.12,.48),Ue=Oa(Fe,L,Ye);if(Ue<Fe){const at=_*Me+.9;Fe=Math.max(at,Ue)}}else{const Ye=Math.max(s*.52,l*.5),Ue=Y0(c,et,Le,Ye),at=en(.3,.88,Me),N=c==="octagon"||c==="square"||c==="rectangle",mt=N?en(1.16,.92,Ue):en(1.18,.78,Ue);ye+=mt*(N?1.45:1.05)*at,et=ye*ae,Fe=ye*Me;const Je=N?hn(a*.5,.12,.45):hn(a*.8,.18,.75),_e=Oa(Fe,L,Je);if(_e<Fe){const D=_*Me+.9;Fe=Math.max(D,_e)}}re.push([et,Fe,Le])}M.push(re)}const O=M[0].length,U=new Float32Array(T*O*3),V=[];for(let ne=0;ne<T;ne++)for(let ue=0;ue<O;ue++){const ae=(ne*O+ue)*3,Me=M[ne][ue];U[ae]=Me[0],U[ae+1]=Me[1],U[ae+2]=Me[2]}for(let ne=0;ne<T;ne++){const ue=(ne+1)%T;for(let ae=0;ae<O;ae++){const Me=(ae+1)%O,We=ne*O+ae,Ge=ue*O+ae,$=ue*O+Me,te=ne*O+Me;V.push(We,Ge,$),V.push(We,$,te)}}const J=new vt;J.setAttribute("position",new Nt(U,3)),J.setIndex(V),J.computeBoundingBox();const Q=J.boundingBox.min.z;return Math.abs(Q)>1e-6&&J.translate(0,0,-Q),J.computeVertexNormals(),J}function Ns({baseCenter:i,uAxis:e,dirIn:t,wAxis:n,totalLength:s,evalCrossSection:r,evalTopArch:a=null,halfOnly:o=!1,lengthSteps:h=28,radialSteps:d=36}){const l=[],u=[],c=o?Math.max(16,Math.floor(d/2)):d,f=new I,g=[];for(let v=0;v<=h;v++){const y=v/h,{rx:M,rz:T,uOffset:w=0}=r(y),C=l.length/3;g.push(C);const x=y*y*y,E=y*s,F=o?c+1:c;for(let P=0;P<F;P++){const L=o?P/c*Math.PI:P/c*Math.PI*2,B=w+M*Math.cos(L),H=T*Math.sin(L),O=a?x*a(B):0,U=E+O;f.copy(i).addScaledVector(e,B).addScaledVector(n,H).addScaledVector(t,U),l.push(f.x,f.y,f.z)}}for(let v=0;v<h;v++){const y=g[v],M=g[v+1];if(o){for(let E=0;E<c;E++){const F=y+E,P=M+E,L=M+E+1,B=y+E+1;u.push(F,P,L),u.push(F,L,B)}const T=y,w=y+c,C=M,x=M+c;u.push(T,w,x),u.push(T,x,C)}else for(let T=0;T<c;T++){const w=(T+1)%c,C=y+T,x=M+T,E=M+w,F=y+w;u.push(C,x,E),u.push(C,E,F)}}const _=g[0];if(o)for(let v=1;v<c;v++)u.push(_,_+v,_+v+1);else{const v=r(0),y=l.length/3;f.copy(i).addScaledVector(e,v.uOffset||0),l.push(f.x,f.y,f.z);for(let M=0;M<c;M++){const T=(M+1)%c;u.push(y,_+M,_+T)}}const m=g[h];if(o)for(let v=1;v<c;v++)u.push(m,m+v+1,m+v);else{const v=r(1),y=a?a(v.uOffset||0):0,M=l.length/3;f.copy(i).addScaledVector(e,v.uOffset||0).addScaledVector(t,s+y),l.push(f.x,f.y,f.z);for(let T=0;T<c;T++){const w=(T+1)%c;u.push(M,m+w,m+T)}}const p=new vt;return p.setAttribute("position",new xt(l,3)),p.setIndex(u),p.computeVertexNormals(),p}function Ed({style:i="bell",contactPoint:e,outDir:t,uAxis:n,wAxis:s,sprueDiameterMm:r=3.5,sprueLengthMm:a=14,embedMm:o=1,ringOuterRadiusMm:h=11.5,maxBandHalfWidthMm:d=4,halfOnly:l=!1}){const u=t.clone().normalize().negate(),c=n.clone().normalize(),f=new I().crossVectors(c,u).normalize();c.crossVectors(u,f).normalize(),f.dot(s)<0&&(c.negate(),f.negate());const g=r*.5,_=a+o,m=e.clone().addScaledVector(u,-a),p=Math.max(6,h),v=w=>{const C=Math.min(Math.abs(w),p*.72);return p-Math.sqrt(Math.max(.01,p*p-C*C))};if(i==="cone"){const w=g*1.7,C=g;return Ns({baseCenter:m,uAxis:c,dirIn:u,wAxis:f,totalLength:_,evalCrossSection:x=>{const E=w*(1-x)+C*x;return{rx:E,rz:E,uOffset:0}},evalTopArch:null,halfOnly:l,lengthSteps:12,radialSteps:36})}if(i==="fan"){const w=g*1.95,C=g*2.35,x=Math.min(g*.62,d*.72);return Ns({baseCenter:m,uAxis:c,dirIn:u,wAxis:f,totalLength:_,evalCrossSection:E=>{const F=Math.pow(1-en(0,.36,E),2.1),P=en(.45,.96,E),L=g+(w-g)*F+(C-g)*P,B=g+(w-g)*F+(x-g)*P;return{rx:L,rz:B,uOffset:0}},evalTopArch:E=>v(E)*.92,halfOnly:l,lengthSteps:28,radialSteps:40})}if(i==="ybranch"){const w=g*2.15,C=.44,x=_*(C+.06),E=Ns({baseCenter:m,uAxis:c,dirIn:u,wAxis:f,totalLength:x,evalCrossSection:J=>{const Q=Math.pow(1-en(0,.72,J),2.1),ne=g*1.05+(w-g*1.05)*Q;return{rx:ne,rz:ne,uOffset:0}},evalTopArch:null,halfOnly:l,lengthSteps:16,radialSteps:36}),F=m.clone().addScaledVector(u,_*(C-.04)),P=_*(1-C+.04),L=Math.min(p*.56,Math.max(g*2.8,5.5)),B=Math.max(.95,g*.78),H=Math.min(B,d*.88),O=v(L),U=[E];for(const J of[-1,1]){const Q=Ns({baseCenter:F,uAxis:c,dirIn:u,wAxis:f,totalLength:P+O,evalCrossSection:ne=>{const ue=en(0,1,ne),ae=en(.75,1,ne)*.25;return{rx:B*(1.05-.1*ne+ae),rz:H*(1-.05*ne),uOffset:J*L*ue}},evalTopArch:null,halfOnly:l,lengthSteps:22,radialSteps:28});U.push(Q)}const V=pi(U);return U.forEach(J=>J.dispose()),V}const y=g*2.35,M=Math.min(g*2.2,p*.68),T=Math.min(g*1.12,d*.94);return Ns({baseCenter:m,uAxis:c,dirIn:u,wAxis:f,totalLength:_,evalCrossSection:w=>{const C=Math.pow(1-en(0,.44,w),2.35),x=en(.5,.96,w),E=Math.pow(x,1.15),F=g+(y-g)*C+(M-g)*E,P=g+(y-g)*C+(T-g)*E;return{rx:F,rz:P,uOffset:0}},evalTopArch:w=>v(w)*.95,halfOnly:l,lengthSteps:34,radialSteps:44})}function Z0(i,e){const{innerDiameterMm:t=18.14,wallThicknessMm:n=2.2,bandWidthMm:s=5.5,bottomTaperPct:r=0,sprueStyle:a="bell",sprueDiameterMm:o=3.5,sprueLengthMm:h=14,patternMode:d="full"}=i;e.computeBoundingBox();const l=d!=="full",u=l?0:.5*(e.boundingBox.min.z+e.boundingBox.max.z),c=t/2+n,f=Math.max(1.8,s*(1-hn(r/100,0,.6)));return Ed({style:a,contactPoint:new I(0,-c,u),outDir:new I(0,-1,0),uAxis:new I(1,0,0),wAxis:new I(0,0,1),sprueDiameterMm:o,sprueLengthMm:h,embedMm:Math.min(1,n*.52),ringOuterRadiusMm:c,maxBandHalfWidthMm:f*.5,halfOnly:l})}function pi(i){let e=0,t=0;const n=i.map(d=>{const l=d.getAttribute("position"),u=d.getIndex(),c=l.count,f=u?u.count:c;return e+=c,t+=f,{pos:l,idx:u,vCount:c,iCount:f}}),s=new Float32Array(e*3),r=new Uint32Array(t);let a=0,o=0;for(const d of n){if(s.set(d.pos.array,a*3),d.idx){const l=d.idx.array;for(let u=0;u<l.length;u++)r[o+u]=l[u]+a}else for(let l=0;l<d.vCount;l++)r[o+l]=l+a;a+=d.vCount,o+=d.iCount}const h=new vt;return h.setAttribute("position",new Nt(s,3)),h.setIndex(new Nt(r,1)),h.computeVertexNormals(),h}function wd(i,e,t,n,s,r,a=32){const o=s+r,h=new nl(t,n,o,a,1,!1),d=e.clone().normalize(),l=new Fn().setFromUnitVectors(new I(0,-1,0),d);h.applyQuaternion(l);const u=i.clone().addScaledVector(d,(s-r)*.5);return h.translate(u.x,u.y,u.z),h}function Td(i,e=1,t={}){const{attachSide:n="-y",sprueStyle:s="bell",sprueDiameterMm:r=3.5,sprueLengthMm:a=14,embedMm:o=1.2,includeVents:h=!1}=t;i.computeBoundingBox();const d=i.boundingBox.clone();d.min.multiplyScalar(e),d.max.multiplyScalar(e);const l=d.getCenter(new I),u=d.getSize(new I),c=Math.max(u.x,u.y,u.z,10),f={"-y":new I(0,-1,0),"+y":new I(0,1,0),"-x":new I(-1,0,0),"+x":new I(1,0,0),"-z":new I(0,0,-1)},g=(f[n]||f["-y"]).clone();let _,m,p,v,y;n==="-y"||n==="+y"?(y=u.y,u.x>=u.z?(_=new I(1,0,0),m=new I(0,0,1),p=u.x,v=u.z):(_=new I(0,0,1),m=new I(1,0,0),p=u.z,v=u.x)):n==="-x"||n==="+x"?(y=u.x,u.y>=u.z?(_=new I(0,1,0),m=new I(0,0,1),p=u.y,v=u.z):(_=new I(0,0,1),m=new I(0,1,0),p=u.z,v=u.y)):(y=u.z,u.x>=u.y?(_=new I(1,0,0),m=new I(0,1,0),p=u.x,v=u.y):(_=new I(0,1,0),m=new I(1,0,0),p=u.y,v=u.x));const M=new Nn({side:Et}),T=new ft(i,M);T.scale.setScalar(e),T.updateMatrixWorld(!0);const w=new Qs,C=L=>{const B=L.clone().normalize(),H=l.clone().addScaledVector(B,c+10);w.set(H,B.clone().negate());const O=w.intersectObject(T,!1);return O.length>0?O[0].point.clone():new I(l.x+B.x*u.x*.5,l.y+B.y*u.y*.5,l.z+B.z*u.z*.5)},x=[],E=C(g),F=Math.max(7,.5*Math.min(p,y));if(x.push(Ed({style:s,contactPoint:E,outDir:g,uAxis:_,wAxis:m,sprueDiameterMm:r,sprueLengthMm:a,embedMm:o,ringOuterRadiusMm:F,maxBandHalfWidthMm:Math.max(1.2,v*.5),halfOnly:!1})),h){const L=g.clone().negate(),B=42*Math.PI/180;for(const H of[-1,1]){const O=L.clone().applyAxisAngle(m,H*B).normalize(),U=C(O);x.push(wd(U,O,.65,.9,12,.9,20))}}if(M.dispose(),x.length===1)return x[0];const P=pi(x);return x.forEach(L=>L.dispose()),P}function ll(i="-y"){const e={"-y":new I(0,-1,0),"+y":new I(0,1,0),"-x":new I(-1,0,0),"+x":new I(1,0,0),"-z":new I(0,0,-1)},t=e[i]||e["-y"],n=new I(0,0,-1);return new Fn().setFromUnitVectors(t,n)}function j0(i){const{patternMode:e="full",includeSprue:t=!1,includeVents:n=!1,printOrientation:s="flat"}=i,r=e!=="full",a=$0(i,r),o=[a];if(t&&o.push(Z0(i,a)),t&&n){a.computeBoundingBox();const c=r?0:.5*(a.boundingBox.min.z+a.boundingBox.max.z),f=new Nn({side:Et}),g=new ft(a,f);g.updateMatrixWorld(!0);const _=new Qs;for(const m of[52,128]){const p=m*Math.PI/180,v=new I(Math.cos(p),Math.sin(p),0),y=new I(v.x*60,v.y*60,Math.max(.5,c));_.set(y,v.clone().negate());const M=_.intersectObject(g,!1),T=M.length?new I(M[0].point.x,M[0].point.y,r?.65:c):new I(v.x*(i.innerDiameterMm/2+i.wallThicknessMm),v.y*(i.innerDiameterMm/2+i.wallThicknessMm),r?.65:c);o.push(wd(T,v,.65,.9,11,.9,18))}f.dispose()}let h=o.length===1?a:pi(o);o.length>1&&o.forEach(c=>c.dispose()),!r&&s==="upright"&&h.rotateX(Math.PI/2),h.computeBoundingBox();const d=.5*(h.boundingBox.min.x+h.boundingBox.max.x),l=.5*(h.boundingBox.min.y+h.boundingBox.max.y),u=h.boundingBox.min.z;if(h.translate(-d,-l,-u),h.computeBoundingBox(),e==="split_pair"){const f=(h.boundingBox.max.x-h.boundingBox.min.x)*.5+3,g=h.clone();g.translate(-f,0,0);const _=h.clone();_.translate(f,0,0);const m=pi([g,_]);return h.dispose(),g.dispose(),_.dispose(),m}return h}function Ui(i,e,t){return Math.max(e,Math.min(t,i))}function Fc(i,e,t){const n=Ui((t-i)/(e-i),0,1);return n*n*(3-2*n)}const Uc=[{id:"coin",name:"Coin / Medallion",description:"Classic circular medallion — timeless for sand textures or stamping."},{id:"oval",name:"Oval Medallion",description:"Elegant vertical oval silhouette with smooth uniform draft."},{id:"teardrop",name:"Teardrop / Pear",description:"Organic tapered teardrop with a sand-friendly rounded tip."},{id:"dogtag",name:"Dog Tag / Bar",description:"Clean rounded rectangle / vertical bar pendant."},{id:"shield",name:"Shield / Crest",description:"Bold heraldic crest silhouette — great for statement castings."},{id:"hexagon",name:"Hexagon",description:"6-sided geometric medallion with softened corners."},{id:"octagon",name:"Octagon",description:"8-sided chamfered geometric medallion."},{id:"diamond",name:"Diamond / Kite",description:"Sharp faceted kite/diamond silhouette with eased points."},{id:"heart",name:"Heart",description:"Softly sculpted heart with castable top cleft and full draft."}],Nc=[{id:"flat_bevel",name:"Flat-Back Beveled",description:"Flat back on Z = 0, drafted sides & beveled top — 1-sided mold, prints support-free."},{id:"flat_dome",name:"Flat-Back Domed",description:"Flat back on Z = 0 with smooth cabochon dome — releases effortlessly from sand."},{id:"coin_rim",name:"Raised Coin Rim",description:"Flat back with drafted outer border rim and gently recessed center field (0% undercuts)."},{id:"double_sided",name:"Double-Sided Pillow",description:"Symmetrical across mid-plane for 2-part cope & drag molds with full draft both ways."}],Oc=[{id:"solid_tab",name:"Solid Tab (Drill Later)",description:"Tapered top bail tab with no fragile sand hole — drill cleanly after casting."},{id:"drilled_tab",name:"Tab w/ Drafted Hole",description:"Integrated bail eyelet with a generous drafted through-hole."},{id:"none",name:"No Bail (Plain)",description:"Clean silhouette — drill into top edge or solder a jump ring after casting."}];function Bc(i,e,t=0,n=.04){const s=2*Math.PI/e,r=((i-t)%s+s)%s-s*.5,a=Math.cos(s*.5)/Math.max(.1,Math.cos(r));return 1/Math.pow(Math.pow(1/a,1/(1-n*8))+n*.15,1-n*8)}function K0(i,e,t,n=96){const s=e*.5,r=t*.5,a=[];if(i==="coin"){const o=Math.min(s,r);for(let h=0;h<n;h++){const d=h/n*Math.PI*2;a.push([o*Math.cos(d),o*Math.sin(d)])}return a}if(i==="oval"){for(let o=0;o<n;o++){const h=o/n*Math.PI*2;a.push([s*Math.cos(h),r*Math.sin(h)])}return a}if(i==="dogtag"){const o=Math.min(s,r)*.34,h=Math.max(.5,s-o),d=Math.max(.5,r-o),l=Math.max(6,Math.floor(n/8)),u=Math.max(4,Math.floor(n/8)),c=[{cx:h,cy:d,a0:0,a1:Math.PI*.5},{cx:-h,cy:d,a0:Math.PI*.5,a1:Math.PI},{cx:-h,cy:-d,a0:Math.PI,a1:Math.PI*1.5},{cx:h,cy:-d,a0:Math.PI*1.5,a1:Math.PI*2}];for(let f=0;f<4;f++){const g=c[f],_=c[(f+1)%4];for(let M=0;M<l;M++){const T=g.a0+M/l*(g.a1-g.a0);a.push([g.cx+o*Math.cos(T),g.cy+o*Math.sin(T)])}const m=g.cx+o*Math.cos(g.a1),p=g.cy+o*Math.sin(g.a1),v=_.cx+o*Math.cos(_.a0),y=_.cy+o*Math.sin(_.a0);for(let M=0;M<u;M++){const T=M/u;a.push([m+(v-m)*T,p+(y-p)*T])}}return a}if(i==="teardrop"){for(let h=0;h<n;h++){const d=h/n*Math.PI*2,l=Math.sin(d),u=Math.cos(d),c=.5*(1+l),f=Math.pow(1-.72*Math.pow(c,1.35),.75),g=s*u*(.28+.88*f),_=r*l;a.push([g,_])}let o=0;for(const h of a)o=Math.max(o,Math.abs(h[0]));if(o>1e-4){const h=s/o;for(const d of a)d[0]*=h}return a}if(i==="shield"){for(let h=0;h<n;h++){const d=h/n*Math.PI*2,l=Math.cos(d),u=Math.sin(d);let c,f;if(u>=.42)Math.min(1,Math.abs(l)/Math.max(.01,u*1.12))<.92?(c=s*(l/Math.max(.42,u))*.92,c=Ui(c,-s,s),f=r*(.94+.06*Math.cos(c/s*Math.PI*.5))):(c=Math.sign(l)*s,f=r*.94);else{const g=Ui((.42-u)/1.42,0,1),_=Math.pow(1-Math.pow(g,1.85),.72);c=Math.sign(l)*s*Math.max(0,_)*Math.min(1,Math.abs(l)*1.35+.15*(1-g)),f=r*(.94-1.94*Math.pow(g,.95))}a.push([c,f])}const o=[];for(let h=0;h<n;h++){const d=a[(h-1+n)%n],l=a[h],u=a[(h+1)%n];o.push([.22*d[0]+.56*l[0]+.22*u[0],.22*d[1]+.56*l[1]+.22*u[1]])}return Os(o,s,r)}if(i==="hexagon"){for(let o=0;o<n;o++){const h=o/n*Math.PI*2,d=Bc(h,6,Math.PI/6,.04);a.push([s*d*Math.cos(h),r*d*Math.sin(h)])}return Os(a,s,r)}if(i==="octagon"){for(let o=0;o<n;o++){const h=o/n*Math.PI*2,d=Bc(h,8,Math.PI/8,.035);a.push([s*d*Math.cos(h),r*d*Math.sin(h)])}return Os(a,s,r)}if(i==="diamond"){const o=[[0,r],[-s,r*.14],[0,-r],[s,r*.14]],h=Math.max(8,Math.floor(n/4)),d=[];for(let u=0;u<4;u++){const c=o[u],f=o[(u+1)%4];for(let g=0;g<h;g++){const _=g/h;d.push([c[0]+(f[0]-c[0])*_,c[1]+(f[1]-c[1])*_])}}let l=d;for(let u=0;u<3;u++){const c=[],f=l.length;for(let g=0;g<f;g++){const _=l[(g-1+f)%f],m=l[g],p=l[(g+1)%f];c.push([.25*_[0]+.5*m[0]+.25*p[0],.25*_[1]+.5*m[1]+.25*p[1]])}l=c}return Os(l,s,r)}if(i==="heart"){for(let o=0;o<n;o++){const h=(1-o/n)*Math.PI*2,d=16*Math.pow(Math.sin(h),3),l=13*Math.cos(h)-4.6*Math.cos(2*h)-1.6*Math.cos(3*h)-.45*Math.cos(4*h);a.push([d,l])}return Os(a,s,r)}for(let o=0;o<n;o++){const h=o/n*Math.PI*2;a.push([s*Math.cos(h),r*Math.sin(h)])}return a}function Os(i,e,t){let n=1/0,s=-1/0,r=1/0,a=-1/0;for(const f of i)f[0]<n&&(n=f[0]),f[0]>s&&(s=f[0]),f[1]<r&&(r=f[1]),f[1]>a&&(a=f[1]);const o=.5*(n+s),h=.5*(r+a),d=2*e/Math.max(1e-4,s-n),l=2*t/Math.max(1e-4,a-r),u=i.map(([f,g])=>[(f-o)*d,(g-h)*l]);let c=0;for(let f=0;f<u.length;f++){const g=u[f],_=u[(f+1)%u.length];c+=g[0]*_[1]-_[0]*g[1]}return c<0&&u.reverse(),u}function J0(i,e,t,n){const s=i.length,r=e.length,a=[],o=[];for(let c=0;c<r;c++){const{scale:f,z:g}=e[c];for(let _=0;_<s;_++)a.push(i[_][0]*f,i[_][1]*f,g)}for(let c=0;c<r-1;c++){const f=c*s,g=(c+1)*s;for(let _=0;_<s;_++){const m=(_+1)%s,p=f+_,v=f+m,y=g+m,M=g+_;o.push(p,v,y),o.push(p,y,M)}}const h=a.length/3;a.push(0,0,t);for(let c=0;c<s;c++){const f=(c+1)%s;o.push(h,f,c)}const d=a.length/3;a.push(0,0,n);const l=(r-1)*s;for(let c=0;c<s;c++){const f=(c+1)%s;o.push(d,l+c,l+f)}const u=new vt;return u.setAttribute("position",new xt(a,3)),u.setIndex(o),u.computeVertexNormals(),u}function Uo(i){const{shape:e="coin",profile:t="flat_bevel",widthMm:n=22,heightMm:s=28,thicknessMm:r=3.2,edgeBevelMm:a=.65,draftAngleDeg:o=4}=i,h=K0(e,n,s,96),d=.25*(n+s),l=Math.tan(Ui(o,1,14)*Math.PI/180),u=Ui(a,.12,Math.min(r*.45,d*.35)),c=[];let f=0,g=r;if(t==="flat_dome"){const m=Math.min(.18,r*l/Math.max(2,d));for(let p=0;p<=16;p++){const y=p/16*Math.PI*.5,M=Math.cos(y),T=Math.max(.03,M*(1-m*Math.sin(y)*.45)),w=r*Math.sin(y);p<16&&c.push({scale:T,z:w})}f=0,g=r}else if(t==="double_sided"){const _=r*.5,m=Math.min(.22,_*l/Math.max(2,d)),p=Math.min(.22,u/Math.max(2,d)),v=Math.max(.15,_-u*.7),y=6;for(let M=y;M>=1;M--){const T=M/y,w=Fc(.5,1,T),C=1-m*T-p*(1-Math.sqrt(Math.max(0,1-w*w))),x=_-(v*Math.min(1,T*1.25)+(_-v)*w);c.push({scale:Math.max(.15,C),z:Math.max(0,x)})}c.push({scale:1,z:_});for(let M=1;M<=y;M++){const T=M/y,w=Fc(.5,1,T),C=1-m*T-p*(1-Math.sqrt(Math.max(0,1-w*w))),x=_+(v*Math.min(1,T*1.25)+(_-v)*w);c.push({scale:Math.max(.15,C),z:Math.min(r,x)})}f=0,g=r}else if(t==="coin_rim"){const _=Math.min(.22,r*l/Math.max(2,d)),m=Math.max(.75,1-_-.04),p=Ui(1.8/Math.max(4,d),.1,.22),v=Math.max(.45,m-p),y=Math.min(r*.36,1.15),M=Math.max(1.1,r-y),T=Math.max(.06,y*.75/Math.max(3,d)),w=Math.max(.25,v-T);c.push({scale:1,z:0}),c.push({scale:1-_*.55,z:r*.55}),c.push({scale:1-_*.9,z:r-u*.45}),c.push({scale:m,z:r}),c.push({scale:v,z:r}),c.push({scale:.5*(v+w),z:.5*(r+M)}),c.push({scale:w,z:M}),f=0,g=M}else{const _=Math.max(.3,r-u),m=Math.min(.24,_*l/Math.max(2,d)),p=Math.min(.24,u/Math.max(2,d));c.push({scale:1,z:0}),c.push({scale:1-m*.5,z:_*.5}),c.push({scale:1-m,z:_});const v=5;for(let y=1;y<=v;y++){const T=y/v*Math.PI*.5,w=1-m-p*(1-Math.cos(T)),C=_+u*Math.sin(T);c.push({scale:Math.max(.15,w),z:C})}f=0,g=r}return J0(h,c,f,g)}function Q0(i,e){i.computeBoundingBox();const t=i.boundingBox.max.y,n=new Nn({side:Et}),s=new ft(i,n);s.updateMatrixWorld(!0);const a=new Qs(new I(0,t+10,e),new I(0,-1,0)).intersectObject(s,!1);return n.dispose(),a.length>0?a[0].point.y:t}function e_(i,e){const{bailStyle:t="solid_tab",bailHoleDiamMm:n=3.6,thicknessMm:s=3.2,draftAngleDeg:r=4,profile:a="flat_bevel"}=i;if(t==="none")return null;e.computeBoundingBox();const o=e.boundingBox.max.y,h=Math.min(s,Math.max(2,s*.85)),d=a==="double_sided",l=d?.5*(s-h):0,u=d?s*.5:Math.min(.35,h*.25),c=Q0(e,u),f=Math.max(0,o-c);if(t==="solid_tab"){const F=Math.max(5.5,n+3.2),P=Math.max(6.2,n+3.8),B=c-2.2,H=Math.max(c+P*.72,o+P*.52),O=H-B,U=Uo({shape:"oval",profile:d?"double_sided":"flat_bevel",widthMm:F,heightMm:O,thicknessMm:h,edgeBevelMm:Math.min(.45,h*.2),draftAngleDeg:Math.max(3.5,r)});return U.translate(0,.5*(B+H),l),U}const g=Math.max(1.3,n*.5),_=Math.max(1.6,n*.48),m=g+_,p=Math.tan(Ui(Math.max(4,r),2,14)*Math.PI/180),v=48,y=[];if(d){const F=h*.5,P=Math.min(F*p,_*.3),L=Math.min(.35,_*.22);y.push([m-P-L*.5,-F]),y.push([m,0]),y.push([m-P-L*.5,F]),y.push([g+P+L*.4,F]),y.push([g,0]),y.push([g+P+L*.4,-F])}else{const F=Math.min(h*p,_*.34),P=Math.min(.35,_*.22);y.push([m,0]),y.push([m-F,h-P]),y.push([m-F-P*.6,h]),y.push([g+F+P*.5,h]),y.push([g+F,h-P]),y.push([g,0])}const M=y.length,T=new Float32Array(v*M*3),w=[];for(let F=0;F<v;F++){const P=F/v*Math.PI*2,L=Math.cos(P),B=Math.sin(P);for(let H=0;H<M;H++){const O=(F*M+H)*3,[U,V]=y[H];T[O]=U*L,T[O+1]=U*B,T[O+2]=V+(d?h*.5:0)}}for(let F=0;F<v;F++){const P=(F+1)%v;for(let L=0;L<M;L++){const B=(L+1)%M,H=F*M+L,O=P*M+L,U=P*M+B,V=F*M+B;w.push(H,O,U),w.push(H,U,V)}}const C=new vt;C.setAttribute("position",new Nt(T,3)),C.setIndex(w);const x=f>.6?Math.max(c+g+_*.45,o+g*.25):c+g+_*.25;if(C.translate(0,x,l),C.computeVertexNormals(),x-m>c-1){const F=c-2.2,P=x-g-_*.2,L=Math.max(2.5,P-F),B=Math.max(3.6,_*2.15),H=Uo({shape:"dogtag",profile:d?"double_sided":"flat_bevel",widthMm:B,heightMm:L,thicknessMm:h,edgeBevelMm:Math.min(.4,h*.18),draftAngleDeg:Math.max(3.5,r)});H.translate(0,.5*(F+P),l);const O=pi([C,H]);return C.dispose(),H.dispose(),O}return C}function t_(i){const{shrinkagePct:e=0,includeSprue:t=!1,includeVents:n=!1,sprueStyle:s="bell",sprueDiameterMm:r=3.5,sprueLengthMm:a=14,printOrientation:o="flat"}=i,h=1+e/100,d={...i,widthMm:i.widthMm*h,heightMm:i.heightMm*h,thicknessMm:i.thicknessMm*h,bailHoleDiamMm:(i.bailHoleDiamMm||3.6)*h},l=Uo(d),u=[l],c=e_(d,l);c&&u.push(c);let f=u.length===1?l:pi(u);if(u.length>1&&u.forEach(p=>p.dispose()),t){const p=Td(f,1,{attachSide:"-y",sprueStyle:s,sprueDiameterMm:r,sprueLengthMm:a,embedMm:1.2,includeVents:n}),v=pi([f,p]);f.dispose(),p.dispose(),f=v}t&&o==="upright"&&f.applyQuaternion(ll("-y")),f.computeBoundingBox();const g=.5*(f.boundingBox.min.x+f.boundingBox.max.x),_=.5*(f.boundingBox.min.y+f.boundingBox.max.y),m=f.boundingBox.min.z;return f.translate(-g,-_,-m),f.computeBoundingBox(),f.computeBoundingSphere(),f}function ls(i,e,t){return Math.max(e,Math.min(t,i))}function Ba(i,e,t){const n=ls((t-i)/(e-i),0,1);return n*n*(3-2*n)}function zc(i="z"){return i==="y"?{boreName:"y",boreIdx:1,uIdx:0,vIdx:2,boreVec:new I(0,1,0),uVec:new I(1,0,0),vVec:new I(0,0,1)}:i==="x"?{boreName:"x",boreIdx:0,uIdx:1,vIdx:2,boreVec:new I(1,0,0),uVec:new I(0,1,0),vVec:new I(0,0,1)}:{boreName:"z",boreIdx:2,uIdx:0,vIdx:1,boreVec:new I(0,0,1),uVec:new I(1,0,0),vVec:new I(0,1,0)}}function n_(i,e,t,n,s,r){const a=Math.max(1,Math.ceil(Math.hypot(s-t,r-n)*2));for(let o=0;o<=a;o++){const h=o/a,d=Math.round(t+(s-t)*h),l=Math.round(n+(r-n)*h);for(let u=-1;u<=1;u++){const c=l+u;if(!(c<0||c>=e))for(let f=-1;f<=1;f++){const g=d+f;g>=0&&g<e&&(i[c*e+g]=1)}}}}function ea(i,e="auto"){i.computeBoundingBox();const t=i.boundingBox,n=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z];let s;e==="x"||e==="y"||e==="z"?s=[e]:s=["x","y","z"].sort((p,v)=>{const y={x:0,y:1,z:2};return n[y[p]]-n[y[v]]});const r=i.getAttribute("position"),a=i.getIndex(),o=Math.floor(a?a.count/3:r.count/3),h=(m,p)=>p===0?r.getX(m):p===1?r.getY(m):r.getZ(m);function d(m){const p=zc(m),v=[t.min.x,t.min.y,t.min.z][p.boreIdx],y=[t.max.x,t.max.y,t.max.z][p.boreIdx],M=[t.min.x,t.min.y,t.min.z][p.uIdx],T=[t.max.x,t.max.y,t.max.z][p.uIdx],w=[t.min.x,t.min.y,t.min.z][p.vIdx],C=[t.max.x,t.max.y,t.max.z][p.vIdx],x=y-v,E=T-M,F=C-w,P=.5*(v+y);if(x<.5||E<5||F<5)return null;const L=96,B=2,H=L-B*2-1,O=Math.max(E,F),U=O/H,V=M-.5*(O-E)-B*U,J=w-.5*(O-F)-B*U,Q=ve=>(ve-V)/U,ne=ve=>(ve-J)/U,ue=new Uint8Array(L*L),ae=[P-x*.12,P-x*.06,P,P+x*.06,P+x*.12],Me=ae[0],We=ae[ae.length-1],Ge=[0,0,0],$=[0,0,0],te=[0,0,0];for(let ve=0;ve<o;ve++){const ke=a?a.getX(ve*3):ve*3,rt=a?a.getX(ve*3+1):ve*3+1,wt=a?a.getX(ve*3+2):ve*3+2;te[0]=h(ke,p.boreIdx),te[1]=h(rt,p.boreIdx),te[2]=h(wt,p.boreIdx);const Ot=Math.min(te[0],te[1],te[2]),jt=Math.max(te[0],te[1],te[2]);if(!(jt<Me||Ot>We)){Ge[0]=h(ke,p.uIdx),Ge[1]=h(rt,p.uIdx),Ge[2]=h(wt,p.uIdx),$[0]=h(ke,p.vIdx),$[1]=h(rt,p.vIdx),$[2]=h(wt,p.vIdx);for(const Ct of ae){if(Ot>Ct||jt<Ct)continue;const bt=[],cn=[];for(let fn=0;fn<3;fn++){const dn=fn,Kt=(fn+1)%3,gi=te[dn]-Ct,jn=te[Kt]-Ct;if(gi<=0&&jn>=0||gi>=0&&jn<=0){const Ts=jn-gi;if(Math.abs(Ts)>1e-8){const _i=-gi/Ts;_i>=0&&_i<=1&&(bt.push(Ge[dn]+(Ge[Kt]-Ge[dn])*_i),cn.push($[dn]+($[Kt]-$[dn])*_i))}}}bt.length>=2&&n_(ue,L,Q(bt[0]),ne(cn[0]),Q(bt[1]),ne(cn[1]))}}}const re=new Uint8Array(L*L),Pe=new Int32Array(L*L);let ye=0,Le=0;const et=(ve,ke)=>{const rt=ke*L+ve;!re[rt]&&!ue[rt]&&(re[rt]=1,Pe[Le++]=rt)};for(let ve=0;ve<L;ve++)et(ve,0),et(ve,L-1),et(0,ve),et(L-1,ve);for(;ye<Le;){const ve=Pe[ye++],ke=ve%L,rt=(ve-ke)/L;ke>0&&et(ke-1,rt),ke<L-1&&et(ke+1,rt),rt>0&&et(ke,rt-1),rt<L-1&&et(ke,rt+1)}const Fe=new Int32Array(L*L);let Ze=[],Ye=0;for(let ve=1;ve<L-1;ve++)for(let ke=1;ke<L-1;ke++){const rt=ve*L+ke;if(re[rt]||ue[rt]||Fe[rt])continue;Ye++;const wt=[];let Ot=0,jt=0;for(Fe[rt]=Ye,Pe[jt++]=rt;Ot<jt;){const Ct=Pe[Ot++];wt.push(Ct);const bt=Ct%L,cn=(Ct-bt)/L;for(const[fn,dn]of[[bt-1,cn],[bt+1,cn],[bt,cn-1],[bt,cn+1]]){if(fn<=0||fn>=L-1||dn<=0||dn>=L-1)continue;const Kt=dn*L+fn;!re[Kt]&&!ue[Kt]&&!Fe[Kt]&&(Fe[Kt]=Ye,Pe[jt++]=Kt)}}wt.length>Ze.length&&(Ze=wt)}if(Ze.length<25)return null;const Ue=[];for(let ve=0;ve<L;ve++)for(let ke=0;ke<L;ke++)ue[ve*L+ke]&&Ue.push([ke,ve]);let at=-1,N=0,mt=0;for(const ve of Ze){const ke=ve%L,rt=(ve-ke)/L;let wt=1/0;for(let Ot=0;Ot<Ue.length;Ot++){const jt=ke-Ue[Ot][0],Ct=rt-Ue[Ot][1],bt=jt*jt+Ct*Ct;bt<wt&&(wt=bt)}wt>at&&(at=wt,N=ke,mt=rt)}const Ke=Math.sqrt(at)*U;if(Ke<3.5)return null;let Je=V+N*U,_e=J+mt*U;const D=new I,S=[0,0,0];S[p.uIdx]=Je,S[p.vIdx]=_e,S[p.boreIdx]=v-5,D.set(S[0],S[1],S[2]);const G=new Nn({side:Et}),K=new ft(i,G);K.updateMatrixWorld(!0);const j=new Qs(D,p.boreVec.clone()).intersectObject(K,!1);if(G.dispose(),j.length>0)return null;const ge=36,oe=new Float64Array(ge).fill(1/0),Ae=new Float64Array(ge),Ie=new Float64Array(ge),ie=Math.max(.4,x*.28);for(let ve=0;ve<r.count;ve++){const ke=h(ve,p.boreIdx);if(Math.abs(ke-P)>ie)continue;const rt=h(ve,p.uIdx),wt=h(ve,p.vIdx),Ot=Math.hypot(rt-Je,wt-_e);if(Ot<Ke*.55||Ot>Ke*1.45)continue;const jt=Math.atan2(wt-_e,rt-Je),Ct=Math.floor((jt+Math.PI)/(2*Math.PI)*ge)%ge;Ot<oe[Ct]&&(oe[Ct]=Ot,Ae[Ct]=rt,Ie[Ct]=wt)}const le=[];let Ee=0,we=0,fe=0;for(let ve=0;ve<ge;ve++)if(Number.isFinite(oe[ve])){le.push(oe[ve]);const ke=(ve+ge/2)%ge;Number.isFinite(oe[ke])&&(Ee+=.5*(Ae[ve]+Ae[ke]),we+=.5*(Ie[ve]+Ie[ke]),fe++)}fe>=8&&(Je=Ee/fe,_e=we/fe);const Be=[];for(let ve=0;ve<ge;ve++)Number.isFinite(oe[ve])&&Be.push(Math.hypot(Ae[ve]-Je,Ie[ve]-_e));Be.sort((ve,ke)=>ve-ke);const z=Be.length>=8?Be[Math.floor(Be.length*.5)]:Ke,de=Ze.length*U*U,ce=Math.PI*z*z,xe=Math.min(de,ce)/Math.max(de,ce,1e-4),se=new I,Z=[0,0,0];Z[p.uIdx]=Je,Z[p.vIdx]=_e,Z[p.boreIdx]=P,se.set(Z[0],Z[1],Z[2]);const be=z*2,Oe=be>=10&&be<=28?1.25:.7,ct=x<=Math.min(E,F)*1.05?1.2:.75,st=xe*Oe*ct*Math.min(1,le.length/24);return{detected:!0,boreAxis:m,basis:p,center:se,centerU:Je,centerV:_e,midW:P,spanW:x,innerRadiusMm:z,innerDiameterMm:be,circularity:xe,score:st}}let l=null;for(const m of s){const p=d(m);p&&(!l||p.score>l.score)&&(l=p)}if(l)return l;const u=s[0],c=zc(u),f=t.getCenter(new I),g=n[c.boreIdx],_=Math.max(5,Math.min(n[c.uIdx],n[c.vIdx])*.36);return{detected:!1,boreAxis:u,basis:c,center:f,centerU:[f.x,f.y,f.z][c.uIdx],centerV:[f.x,f.y,f.z][c.vIdx],midW:[f.x,f.y,f.z][c.boreIdx],spanW:g,innerRadiusMm:_,innerDiameterMm:_*2,circularity:0,score:0}}function i_(i,e,t={}){const{targetInnerDiamMm:n=e.innerDiameterMm,widthScalePct:s=100,wallDeltaMm:r=0,bottomTaperPct:a=0,comfortFitMm:o=0,draftDeg:h=0,flipTopBottom:d=!1}=t,l=i.clone(),u=l.getAttribute("position"),{basis:c,centerU:f,centerV:g,midW:_,spanW:m,innerRadiusMm:p}=e,v=Math.max(4,n*.5),y=v-p,M=ls(s/100,.4,2.5),T=ls(a/100,0,.55),w=Math.tan(ls(h,0,12)*Math.PI/180),C=Math.max(.5,m*.5),x=d?-1:1;if(Math.abs(y)<1e-4&&Math.abs(M-1)<1e-4&&Math.abs(r)<1e-4&&T<1e-4&&o<1e-4&&w<1e-5)return l.userData.boreCenter=e.center.clone(),l.userData.boreRadius=e.innerRadiusMm,l;const F=[0,0,0];for(let O=0;O<u.count;O++){F[0]=u.getX(O),F[1]=u.getY(O),F[2]=u.getZ(O);const U=F[c.uIdx]-f,V=F[c.vIdx]-g,J=F[c.boreIdx]-_,Q=Math.hypot(U,V),ne=Q>1e-6?1/Q:0,ue=U*ne,ae=V*ne;let Me=Q+y;if(Math.abs(r)>1e-4){const $=Ba(p+.15,p+1.35,Q);Me+=r*$}let We=J*M;if(T>1e-4){const $=.5*(1+ae*x),te=1-T+T*Math.pow($,1.25);We*=te}const Ge=ls(Math.abs(J)/C,0,1);if(o>1e-4){const $=Ba(p+1.15,p+.12,Q);Me+=o*Math.pow(Ge,2)*$}if(w>1e-5){const $=Math.abs(We),te=Math.min($*w,.85),re=Ba(p+.35,p+1.4,Q),Pe=1-re;Me+=te*(.55*Pe-.9*re)}Me=Math.max(.5,Me),F[c.uIdx]=f+Me*ue,F[c.vIdx]=g+Me*ae,F[c.boreIdx]=_+We,u.setXYZ(O,F[0],F[1],F[2])}u.needsUpdate=!0,l.computeBoundingBox();const P=l.boundingBox,L=.5*(P.min.x+P.max.x),B=.5*(P.min.y+P.max.y),H=P.min.z;return l.translate(-L,-B,-H),l.computeBoundingBox(),l.computeBoundingSphere(),l.computeVertexNormals(),l.userData.boreCenter=new I(e.center.x-L,e.center.y-B,e.center.z-H),l.userData.boreRadius=v,l}function ta(i,e){i.computeBoundingBox();const t=i.boundingBox,n=i.getAttribute("position"),s=u=>{const c=Math.abs(u.x),f=Math.abs(u.y),g=Math.abs(u.z);return g>=c&&g>=f?u.z>=0?"+Z":"-Z":f>=c&&f>=g?u.y>=0?"+Y":"-Y":u.x>=0?"+X":"-X"};if(e&&e.detected){const{basis:u,centerU:c,centerV:f}=e,g=36,_=new Float64Array(g).fill(0),m=[0,0,0];for(let M=0;M<n.count;M++){m[0]=n.getX(M),m[1]=n.getY(M),m[2]=n.getZ(M);const T=m[u.uIdx]-c,w=m[u.vIdx]-f,C=Math.hypot(T,w),x=Math.atan2(w,T),E=Math.floor((x+Math.PI)/(2*Math.PI)*g)%g;C>_[E]&&(_[E]=C)}const p=[];let v=0,y=0;for(let M=0;M<g;M++)_[M]>0&&(p.push(_[M]),_[M]>y&&(y=_[M],v=M));if(p.length>=12){p.sort((w,C)=>w-C);const M=p[Math.floor(p.length*.4)],T=y-M;if(T>=6.8){const w=(v+.5)/g*2*Math.PI-Math.PI,C=Math.cos(w),x=Math.sin(w),E=M+Math.max(2,T*.25),F=M+T*.72;let P=1/0,L=-1/0,B=0;for(let O=0;O<n.count;O++){m[0]=n.getX(O),m[1]=n.getY(O),m[2]=n.getZ(O);const U=m[u.uIdx]-c,V=m[u.vIdx]-f,J=U*C+V*x;if(J>=E&&J<=F){const Q=-U*x+V*C;Q<P&&(P=Q),Q>L&&(L=Q),B++}}const H=B>=6?L-P:1/0;if(B>=6&&H<M*1.55){const O=new I().addScaledVector(u.uVec,C).addScaledVector(u.vVec,x).normalize();return{detected:!0,lengthMm:T,side:s(O),reason:`Stalk extending ~${T.toFixed(1)} mm on ${s(O)}`}}}}return{detected:!1,lengthMm:0,side:null,reason:null}}const r=[t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z],a=[0,1,2].sort((u,c)=>r[c]-r[u]),o=a[0],h=a[1],d=r[o],l=r[h];if(d>=26&&l>=10){const c=[t.min.x,t.min.y,t.min.z][o],f=new Float64Array(24).fill(1/0),g=new Float64Array(24).fill(-1/0),_=[0,0,0];for(let T=0;T<n.count;T++){_[0]=n.getX(T),_[1]=n.getY(T),_[2]=n.getZ(T);const w=ls(Math.floor((_[o]-c)/d*24),0,23),C=_[h];C<f[w]&&(f[w]=C),C>g[w]&&(g[w]=C)}const m=Array.from({length:24},(T,w)=>Number.isFinite(f[w])?g[w]-f[w]:0),p=d/24,v=T=>{const w=Math.floor(12),C=[];for(let U=0;U<w;U++){const V=T?U:23-U;C.push(m[V])}const x=C[0],E=C[1];let F=-1,P=1/0;for(let U=2;U<Math.min(C.length,10);U++){const V=C[U];V>.5&&V<P&&(P=V,F=U)}let L=0,B=0;for(let U=0;U<C.length;U++){const V=C[U];if(V<l*.45&&V>.5)B++,L=U+1;else if(U<=4&&V<l*.72)L=U+1;else break}const H=L*p;if(F>=2&&P<l*.44&&x>=E*.92&&x>P*1.18&&H>=8.5&&B>=2||H>=11.5&&B>=5){const U=new I;return U.setComponent(o,T?-1:1),{detected:!0,lengthMm:H,side:s(U),reason:`Stalk extending ~${H.toFixed(1)} mm on ${s(U)}`}}return null},y=v(!0);if(y)return y;const M=v(!1);if(M)return M}return{detected:!1,lengthMm:0,side:null,reason:null}}class s_ extends sl{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new wh(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(h){s?s(h):console.error(h),r.manager.itemError(e)}},n,s)}parse(e){function t(d){const l=new DataView(d),u=32/8*3+32/8*3*3+16/8,c=l.getUint32(80,!0);if(80+32/8+c*u===l.byteLength)return!0;const g=[115,111,108,105,100];for(let _=0;_<5;_++)if(n(g,l,_))return!1;return!0}function n(d,l,u){for(let c=0,f=d.length;c<f;c++)if(d[c]!==l.getUint8(u+c))return!1;return!0}function s(d){const l=new DataView(d),u=l.getUint32(80,!0);let c,f,g,_=!1,m,p,v,y,M;for(let P=0;P<70;P++)l.getUint32(P,!1)==1129270351&&l.getUint8(P+4)==82&&l.getUint8(P+5)==61&&(_=!0,m=new Float32Array(u*3*3),p=l.getUint8(P+6)/255,v=l.getUint8(P+7)/255,y=l.getUint8(P+8)/255,M=l.getUint8(P+9)/255);const T=84,w=50,C=new vt,x=new Float32Array(u*3*3),E=new Float32Array(u*3*3),F=new je;for(let P=0;P<u;P++){const L=T+P*w,B=l.getFloat32(L,!0),H=l.getFloat32(L+4,!0),O=l.getFloat32(L+8,!0);if(_){const U=l.getUint16(L+48,!0);(U&32768)===0?(c=(U&31)/31,f=(U>>5&31)/31,g=(U>>10&31)/31):(c=p,f=v,g=y)}for(let U=1;U<=3;U++){const V=L+U*12,J=P*3*3+(U-1)*3;x[J]=l.getFloat32(V,!0),x[J+1]=l.getFloat32(V+4,!0),x[J+2]=l.getFloat32(V+8,!0),E[J]=B,E[J+1]=H,E[J+2]=O,_&&(F.setRGB(c,f,g,rn),m[J]=F.r,m[J+1]=F.g,m[J+2]=F.b)}}return C.setAttribute("position",new Nt(x,3)),C.setAttribute("normal",new Nt(E,3)),_&&(C.setAttribute("color",new Nt(m,3)),C.hasColors=!0,C.alpha=M),C}function r(d){const l=new vt,u=/solid([\s\S]*?)endsolid/g,c=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/;let g=0;const _=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,m=new RegExp("vertex"+_+_+_,"g"),p=new RegExp("normal"+_+_+_,"g"),v=[],y=[],M=[],T=new I;let w,C=0,x=0,E=0;for(;(w=u.exec(d))!==null;){x=E;const F=w[0],P=(w=f.exec(F))!==null?w[1]:"";for(M.push(P);(w=c.exec(F))!==null;){let H=0,O=0;const U=w[0];for(;(w=p.exec(U))!==null;)T.x=parseFloat(w[1]),T.y=parseFloat(w[2]),T.z=parseFloat(w[3]),O++;for(;(w=m.exec(U))!==null;)v.push(parseFloat(w[1]),parseFloat(w[2]),parseFloat(w[3])),y.push(T.x,T.y,T.z),H++,E++;O!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+g),H!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+g),g++}const L=x,B=E-x;l.userData.groupNames=M,l.addGroup(L,B,C),C++}return l.setAttribute("position",new xt(v,3)),l.setAttribute("normal",new xt(y,3)),l}function a(d){return typeof d!="string"?new TextDecoder().decode(d):d}function o(d){if(typeof d=="string"){const l=new Uint8Array(d.length);for(let u=0;u<d.length;u++)l[u]=d.charCodeAt(u)&255;return l.buffer||l}else return d}const h=o(e);return t(h)?s(h):r(a(e))}}const r_=new s_;function a_(i){const e=r_.parse(i);e.computeBoundingBox();const t=e.boundingBox,n=.5*(t.min.x+t.max.x),s=.5*(t.min.y+t.max.y),r=t.min.z;return e.translate(-n,-s,-r),e.computeBoundingBox(),e.computeBoundingSphere(),e.getAttribute("normal")||e.computeVertexNormals(),e}function o_(i,e=1){const t=i.getAttribute("position"),n=i.getIndex(),s=n?n.count/3:t.count/3,r=new I,a=new I,o=new I,h=new I,d=new I;let l=0,u=0;for(let v=0;v<s;v++){const y=n?n.getX(v*3):v*3,M=n?n.getX(v*3+1):v*3+1,T=n?n.getX(v*3+2):v*3+2;r.fromBufferAttribute(t,y).multiplyScalar(e),a.fromBufferAttribute(t,M).multiplyScalar(e),o.fromBufferAttribute(t,T).multiplyScalar(e),h.crossVectors(a,o),l+=r.dot(h)/6,d.subVectors(a,r),h.subVectors(o,r),u+=.5*d.cross(h).length()}i.computeBoundingBox();const c=i.boundingBox,f=(c.max.x-c.min.x)*e,g=(c.max.y-c.min.y)*e,_=(c.max.z-c.min.z)*e,m=Math.abs(l),p=m/1e3;return{triangleCount:Math.round(s),signedVolumeMm3:l,volumeMm3:m,volumeCm3:p,surfaceAreaMm2:u,sizeX:f,sizeY:g,sizeZ:_,invertedNormals:l<0}}function No(i,e={}){const{pullAxis:t="z",partingCoord:n=null,singleSided:s=!1,toleranceDeg:r=1.2}=e;i.computeBoundingBox();const a=i.boundingBox,o=t==="x"?0:t==="y"?1:2,h=[a.min.x,a.min.y,a.min.z][o],d=[a.max.x,a.max.y,a.max.z][o],l=n!==null?n:s?h:.5*(h+d),u=i.getAttribute("position"),c=i.getIndex(),f=Math.floor(c?c.count/3:u.count/3),g=new I,_=new I,m=new I,p=new I,v=new I,y=new I,M=-Math.sin(r*Math.PI/180),T=Math.sin(r*Math.PI/180);let w=0,C=0,x=0;for(let E=0;E<f;E++){const F=c?c.getX(E*3):E*3,P=c?c.getX(E*3+1):E*3+1,L=c?c.getX(E*3+2):E*3+2;g.fromBufferAttribute(u,F),_.fromBufferAttribute(u,P),m.fromBufferAttribute(u,L),p.subVectors(_,g),v.subVectors(m,g),y.crossVectors(p,v);const B=.5*y.length();if(B<1e-8)continue;y.normalize();const H=o===0?(g.x+_.x+m.x)/3:o===1?(g.y+_.y+m.y)/3:(g.z+_.z+m.z)/3;if(Math.abs(H-l)<.08)continue;const O=s||H>=l?1:-1,V=(o===0?y.x:o===1?y.y:y.z)*O;w+=B,V<M?C+=B:V<T&&(x+=B)}return{undercutPct:w>0?C/w*100:0,verticalPct:w>0?x/w*100:0,cleanRelease:w>0?C/w<.005:!0}}function cs(i,e={}){const{scale:t=1,headerText:n="Ring Foundry Studio - Sand Casting Pattern (mm)"}=e,s=i.getAttribute("position"),r=i.getIndex(),a=Math.floor(r?r.count/3:s.count/3);i.computeBoundingBox();const o=-i.boundingBox.min.z*t,h=84+a*50,d=new ArrayBuffer(h),l=new DataView(d),c=new TextEncoder().encode(n.slice(0,79));for(let M=0;M<80;M++)l.setUint8(M,M<c.length?c[M]:32);l.setUint32(80,a,!0);const f=new I,g=new I,_=new I,m=new I,p=new I,v=new I;let y=84;for(let M=0;M<a;M++){const T=r?r.getX(M*3):M*3,w=r?r.getX(M*3+1):M*3+1,C=r?r.getX(M*3+2):M*3+2;f.fromBufferAttribute(s,T).multiplyScalar(t),g.fromBufferAttribute(s,w).multiplyScalar(t),_.fromBufferAttribute(s,C).multiplyScalar(t),f.z+=o,g.z+=o,_.z+=o,m.subVectors(g,f),p.subVectors(_,f),v.crossVectors(m,p),v.lengthSq()>1e-18?v.normalize():v.set(0,0,1),l.setFloat32(y,v.x,!0),y+=4,l.setFloat32(y,v.y,!0),y+=4,l.setFloat32(y,v.z,!0),y+=4,l.setFloat32(y,f.x,!0),y+=4,l.setFloat32(y,f.y,!0),y+=4,l.setFloat32(y,f.z,!0),y+=4,l.setFloat32(y,g.x,!0),y+=4,l.setFloat32(y,g.y,!0),y+=4,l.setFloat32(y,g.z,!0),y+=4,l.setFloat32(y,_.x,!0),y+=4,l.setFloat32(y,_.y,!0),y+=4,l.setFloat32(y,_.z,!0),y+=4,l.setUint16(y,0,!0),y+=2}return d}function Ar(i,e){const t=new Blob([i],{type:"application/octet-stream"}),n=URL.createObjectURL(t),s=document.createElement("a");s.href=n,s.download=e,document.body.appendChild(s),s.click(),document.body.removeChild(s),setTimeout(()=>URL.revokeObjectURL(n),1500)}function l_({pullAxis:i=new I(0,0,1),partingPlaneCoord:e=0,minDraftDeg:t=1.5,clippingPlanes:n=[]}={}){return new wn({clipping:!0,clippingPlanes:n,side:Et,uniforms:{uPullAxis:{value:i.clone().normalize()},uPartingCoord:{value:e},uMinSin:{value:Math.sin(t*Math.PI/180)},uLightDir1:{value:new I(.55,.75,.35).normalize()},uLightDir2:{value:new I(-.6,-.3,.7).normalize()}},vertexShader:`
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
    `})}const wi={bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5},rs={widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4},Ad={bell:"Flared trumpet pouring cup, waisted neck, and curved oval gate hugging the shank (matches jeweler casting sprues).",cone:"Classic straight conical taper from pouring cup to ring shank — fast and simple to pack.",fan:"Thin wide fishtail ribbon gate — feeds wide bands evenly and files off cleanly.",ybranch:"Shared pouring cup splitting into two angled feeder arms — great for heavy signet rings."},A={mode:"creator",creator:{useCustomDiameter:!1,usSize:9,customDiameterMm:18.95,alloyId:"silver925",shrinkagePct:1.8,profile:"comfort",bandWidthMm:5.5,bottomTaperPct:0,wallThicknessMm:2.2,comfortFitMm:.4,edgeRoundingMm:.45,draftAngleDeg:2.5,signetShape:"oval",signetFaceWidthMm:12,signetTopThicknessMm:4.4,patternMode:"full",printOrientation:"flat",includeSprue:!1,includeVents:!1,sprueStyle:"bell",sprueDiameterMm:3.5,sprueLengthMm:14},pendant:{shape:"coin",profile:"flat_bevel",bailStyle:"solid_tab",bailHoleDiamMm:3.6,widthMm:22,heightMm:28,thicknessMm:3.2,edgeBevelMm:.65,draftAngleDeg:4,alloyId:"silver925",shrinkagePct:1.8,includeSprue:!1,overrideSprueLock:!1,sprueStyle:"bell",sprueDiameterMm:3.5,sprueLengthMm:14,printOrientation:"flat",includeVents:!1},flask:{lengthIn:4.25,widthIn:2.75,rotated:!1,safeMarginMm:12,showFlask:!0},viewer:{files:[],activeFileId:null,scaleMode:"deform",scaleFactor:1,deform:{forcedBoreAxis:"auto",showBoreGuide:!0,sizeTouched:!1,targetUsSize:9,shrinkPct:0,widthScalePct:100,wallDeltaMm:0,bottomTaperPct:0,flipTopBottom:!1,comfortFitMm:0,draftDeg:0},includeSprue:!1,overrideSprueLock:!1,sprueStyle:"bell",sprueSide:"-y",sprueDiameterMm:3.5,sprueLengthMm:14,sprueEmbedMm:1.2,standOnSprueBase:!0,includeVents:!1,clipAxis:"off",clipFraction:.5,caliperActive:!1,caliperPoints:[],lastCaliperMm:null},viewport:{materialPreset:"silver",pullAxis:"z",wireframe:!1,showPartingPlane:!1,showGrid:!0}},k=i=>document.getElementById(i),b={workspace:k("workspace"),mobileExpand3dBtn:k("mobile-expand-3d-btn"),mobileDrawerTabs:k("mobile-drawer-tabs"),tabCreator:k("tab-creator"),tabPendant:k("tab-pendant"),tabViewer:k("tab-viewer"),loadedCountBadge:k("loaded-count-badge"),panelCreator:k("panel-creator"),panelPendant:k("panel-pendant"),panelViewer:k("panel-viewer"),globalStlInput:k("global-stl-input"),viewerStlInput:k("viewer-stl-input"),emptyStlInput:k("empty-stl-input"),headerExportBtn:k("header-export-btn"),customDiamToggle:k("custom-diam-toggle"),usSizeControls:k("us-size-controls"),customDiamControls:k("custom-diam-controls"),usSizeSlider:k("us-size-slider"),usSizeReadout:k("us-size-readout"),customDiamInput:k("custom-diam-input"),convDiam:k("conv-diam"),convEu:k("conv-eu"),convUk:k("conv-uk"),printedDiamBadge:k("printed-diam-badge"),alloyPreset:k("alloy-preset"),shrinkageSlider:k("shrinkage-slider"),shrinkageReadout:k("shrinkage-readout"),alloyNote:k("alloy-note"),profileGrid:k("profile-grid"),profileDesc:k("profile-desc"),signetOptions:k("signet-options"),signetShapeGrid:k("signet-shape-grid"),signetShapeDesc:k("signet-shape-desc"),signetFaceWidth:k("signet-face-width"),signetFaceWidthVal:k("signet-face-width-val"),signetTopThick:k("signet-top-thick"),signetTopThickVal:k("signet-top-thick-val"),bandWidth:k("band-width"),bandWidthVal:k("band-width-val"),bottomTaper:k("bottom-taper"),bottomTaperVal:k("bottom-taper-val"),wallThick:k("wall-thick"),wallThickVal:k("wall-thick-val"),thinWallWarn:k("thin-wall-warn"),comfortFit:k("comfort-fit"),comfortFitVal:k("comfort-fit-val"),edgeRound:k("edge-round"),edgeRoundVal:k("edge-round-val"),draftAngle:k("draft-angle"),draftAngleVal:k("draft-angle-val"),resetDimsBtn:k("reset-dims-btn"),patternModeGroup:k("pattern-mode-group"),splitModeHint:k("split-mode-hint"),orientationGroup:k("orientation-group"),orientationHint:k("orientation-hint"),includeSprue:k("include-sprue"),includeVents:k("include-vents"),sprueOptions:k("sprue-options"),creatorSprueStyle:k("creator-sprue-style"),creatorSprueDesc:k("creator-sprue-desc"),sprueDiam:k("sprue-diam"),sprueDiamVal:k("sprue-diam-val"),sprueLen:k("sprue-len"),sprueLenVal:k("sprue-len-val"),creatorExportBtn:k("creator-export-btn"),sendToViewerBtn:k("send-to-viewer-btn"),exportFilenamePreview:k("export-filename-preview"),pendantShapeGrid:k("pendant-shape-grid"),pendantShapeDesc:k("pendant-shape-desc"),pendantProfileGrid:k("pendant-profile-grid"),pendantProfileDesc:k("pendant-profile-desc"),pendantBailGroup:k("pendant-bail-group"),pendantBailDesc:k("pendant-bail-desc"),pendantBailSizeWrap:k("pendant-bail-size-wrap"),pendantBailHole:k("pendant-bail-hole"),pendantBailHoleVal:k("pendant-bail-hole-val"),pendantResetDimsBtn:k("pendant-reset-dims-btn"),pendantWidth:k("pendant-width"),pendantWidthVal:k("pendant-width-val"),pendantHeight:k("pendant-height"),pendantHeightVal:k("pendant-height-val"),pendantThick:k("pendant-thick"),pendantThickVal:k("pendant-thick-val"),pendantThinWarn:k("pendant-thin-warn"),pendantBevel:k("pendant-bevel"),pendantBevelVal:k("pendant-bevel-val"),pendantDraft:k("pendant-draft"),pendantDraftVal:k("pendant-draft-val"),pendantAlloyPreset:k("pendant-alloy-preset"),pendantShrinkSlider:k("pendant-shrink-slider"),pendantShrinkVal:k("pendant-shrink-val"),pendantIncludeSprue:k("pendant-include-sprue"),pendantSprueOptions:k("pendant-sprue-options"),pendantSprueStyle:k("pendant-sprue-style"),pendantSprueDiam:k("pendant-sprue-diam"),pendantSprueDiamVal:k("pendant-sprue-diam-val"),pendantSprueLen:k("pendant-sprue-len"),pendantSprueLenVal:k("pendant-sprue-len-val"),pendantSprueUpright:k("pendant-sprue-upright"),pendantIncludeVents:k("pendant-include-vents"),pendantExportBtn:k("pendant-export-btn"),pendantToViewerBtn:k("pendant-to-viewer-btn"),pendantFilenamePreview:k("pendant-filename-preview"),stlDropBox:k("stl-drop-box"),stlFileList:k("stl-file-list"),caliperToggleBtn:k("caliper-toggle-btn"),caliperResult:k("caliper-result"),caliperDistMm:k("caliper-dist-mm"),caliperUsSize:k("caliper-us-size"),caliperClearBtn:k("caliper-clear-btn"),caliperBanner:k("caliper-banner"),clipAxisGroup:k("clip-axis-group"),clipSliderWrap:k("clip-slider-wrap"),clipSlider:k("clip-slider"),clipVal:k("clip-val"),viewerRotateGroup:k("viewer-rotate-group"),viewerLayFlatBtn:k("viewer-lay-flat-btn"),viewerStandUpBtn:k("viewer-stand-up-btn"),viewerResetAdjBtn:k("viewer-reset-adj-btn"),scaleModeGroup:k("scale-mode-group"),scaleDeformPanel:k("scale-deform-panel"),scalePercentPanel:k("scale-percent-panel"),boreDetectedVal:k("bore-detected-val"),boreAxisGroup:k("bore-axis-group"),showBoreGuide:k("show-bore-guide"),deformUsSize:k("deform-us-size"),deformUsVal:k("deform-us-val"),deformShrinkPct:k("deform-shrink-pct"),deformShrinkVal:k("deform-shrink-val"),deformWidthPct:k("deform-width-pct"),deformWidthVal:k("deform-width-val"),deformWallMm:k("deform-wall-mm"),deformWallVal:k("deform-wall-val"),deformTaperPct:k("deform-taper-pct"),deformTaperVal:k("deform-taper-val"),deformFlipTop:k("deform-flip-top"),deformComfortMm:k("deform-comfort-mm"),deformComfortVal:k("deform-comfort-val"),deformDraftDeg:k("deform-draft-deg"),deformDraftVal:k("deform-draft-val"),viewerScaleSlider:k("viewer-scale-slider"),viewerScaleVal:k("viewer-scale-val"),viewerSprueDetectedBanner:k("viewer-sprue-detected-banner"),viewerSprueDetectedMsg:k("viewer-sprue-detected-msg"),viewerSprueOverride:k("viewer-sprue-override"),viewerSprueToggleRow:k("viewer-sprue-toggle-row"),viewerIncludeSprue:k("viewer-include-sprue"),viewerSprueOptions:k("viewer-sprue-options"),viewerSprueStyle:k("viewer-sprue-style"),viewerSprueDesc:k("viewer-sprue-desc"),viewerSprueSideGroup:k("viewer-sprue-side-group"),viewerSprueDiam:k("viewer-sprue-diam"),viewerSprueDiamVal:k("viewer-sprue-diam-val"),viewerSprueLen:k("viewer-sprue-len"),viewerSprueLenVal:k("viewer-sprue-len-val"),viewerSprueEmbed:k("viewer-sprue-embed"),viewerSprueEmbedVal:k("viewer-sprue-embed-val"),viewerStandOnSprue:k("viewer-stand-on-sprue"),viewerIncludeVents:k("viewer-include-vents"),viewerExportBtn:k("viewer-export-btn"),viewportWrap:k("viewport-wrap"),viewport:k("viewport"),navLegend:k("nav-legend"),navLegendText:k("nav-legend-text"),navLegendClose:k("nav-legend-close"),qnavZoomIn:k("qnav-zoom-in"),qnavZoomOut:k("qnav-zoom-out"),qnavCenter:k("qnav-center"),qnavSpin:k("qnav-spin"),qnavHelp:k("qnav-help"),dragOverlay:k("drag-overlay"),draftLegend:k("draft-legend"),pullAxisGroup:k("pull-axis-group"),viewerEmptyState:k("viewer-empty-state"),loadPatternIntoViewer:k("load-pattern-into-viewer"),materialGroup:k("material-group"),toggleWireframe:k("toggle-wireframe"),toggleParting:k("toggle-parting"),toggleFlask:k("toggle-flask"),toggleGrid:k("toggle-grid"),cameraGroup:k("camera-group"),flaskFitBadge:k("flask-fit-badge"),flaskLenIn:k("flask-len-in"),flaskWidIn:k("flask-wid-in"),flaskMmReadout:k("flask-mm-readout"),flaskRotateBtn:k("flask-rotate-btn"),activeSourceBadge:k("active-source-badge"),statX:k("stat-x"),statY:k("stat-y"),statZ:k("stat-z"),statVol:k("stat-vol"),statTris:k("stat-tris"),statNormals:k("stat-normals"),weightTbody:k("weight-tbody"),foundryChecklist:k("foundry-checklist")},mi=new ad,Ft=new an(40,1,.1,2e3);Ft.position.set(34,30,38);const Zt=new T0({antialias:!0,alpha:!0});Zt.setPixelRatio(Math.min(window.devicePixelRatio,2));Zt.toneMapping=Vo;Zt.toneMappingExposure=1.15;Zt.localClippingEnabled=!0;b.viewport.appendChild(Zt.domElement);const c_=new Lo(Zt);mi.environment=c_.fromScene(new V0,.04).texture;const Cd=new al(16774890,1.35);Cd.position.set(45,70,50);mi.add(Cd);const Rd=new al(12177653,.55);Rd.position.set(-55,25,-40);mi.add(Rd);const Pd=new al(16172924,.45);Pd.position.set(0,-35,-50);mi.add(Pd);const cl=()=>window.matchMedia("(max-width: 900px)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0,Qe=new C0(Ft,Zt.domElement);Qe.enableDamping=!0;Qe.dampingFactor=.08;Qe.rotateSpeed=cl()?.72:.9;Qe.zoomSpeed=.95;Qe.panSpeed=.85;Qe.enablePan=!cl();Qe.zoomToCursor=!1;Qe.minDistance=8;Qe.maxDistance=400;Qe.autoRotate=!1;Qe.autoRotateSpeed=2;Qe.touches={ONE:ci.ROTATE,TWO:ci.DOLLY_PAN};Qe.target.set(0,3,0);let Hr=!1;function Vs(){const i=A.viewport.materialPreset==="draft",e=!Hr&&!i,t=cl();Qe.enablePan=!t,Qe.rotateSpeed=t?.72:.9,b.navLegend.classList.toggle("hidden",!e),b.qnavHelp.classList.toggle("hidden",!Hr||i),b.navLegendText.textContent=t?"1-finger: Rotate · 2-finger pinch: Zoom · Double-tap: Center":"Drag: Rotate · Scroll: Zoom · Right-drag: Pan · Double-click: Center"}const dl=new Xn,d_=new gd(140,14,4937064,2633533),Dd=new gd(140,140,2106931,1843242);Dd.position.y=-.02;dl.add(d_,Dd);mi.add(dl);const ws=new Xn;ws.rotation.x=-Math.PI/2;mi.add(ws);const ai=new Xn;ws.add(ai);function Oo(){var d,l;for(;ai.children.length;){const u=ai.children.pop();(d=u.geometry)==null||d.dispose(),(l=u.material)==null||l.dispose()}ai.visible=A.flask.showFlask;const i=Math.max(25,(Number(A.flask.lengthIn)||4.25)*25.4),e=Math.max(25,(Number(A.flask.widthIn)||2.75)*25.4),t=A.flask.rotated?i:e,n=A.flask.rotated?e:i,s=A.flask.safeMarginMm,r=(u,c,f,g,_=!1)=>{const m=u*.5,p=c*.5,v=[new I(-m,-p,f),new I(m,-p,f),new I(m,p,f),new I(-m,p,f),new I(-m,-p,f)],y=new vt().setFromPoints(v),M=_?new Sh({color:g,dashSize:3,gapSize:2,transparent:!0,opacity:.72}):new Ss({color:g,transparent:!0,opacity:.92}),T=new jr(y,M);return _&&T.computeLineDistances(),T};ai.add(r(t,n,.12,15051084,!1));const a=Math.max(4,t-s*2),o=Math.max(4,n-s*2);ai.add(r(a,o,.14,3458939,!0));const h=new ft(new ys(a,o),new Nn({color:3458939,transparent:!0,opacity:.04,side:Et,depthWrite:!1}));h.position.z=.06,ai.add(h),b.flaskMmReadout.textContent=`${t.toFixed(1)} × ${n.toFixed(1)} mm (${s} mm safe wall)`}const Qt=new Xn;ws.add(Qt);const Cr=new Hn(new I(0,-1,0),1e3),li=[],u_=new ys(60,60),h_=new Nn({color:15051084,transparent:!0,opacity:.16,side:Et,depthWrite:!1}),xn=new ft(u_,h_);xn.visible=!1;ws.add(xn);const Ks=new Xn;mi.add(Ks);const kc={silver:new Li({color:15265008,metalness:.94,roughness:.17,side:Et}),gold:new Li({color:15713115,metalness:.95,roughness:.16,side:Et}),bronze:new Li({color:13207630,metalness:.91,roughness:.23,side:Et}),pla:new Li({color:5215689,metalness:.06,roughness:.52,side:Et})},Wr=l_({pullAxis:new I(0,0,1),partingPlaneCoord:0,minDraftDeg:1.5});let ps=null,ui=null,ds=null,Ci=null,Ht=null,Mn=null,ri=null,vn=null;const f_=new Li({color:15047500,metalness:.72,roughness:.28,side:Et});function p_(){const i=A.viewport.materialPreset==="draft"?Wr:kc[A.viewport.materialPreset]||kc.silver;return i.clippingPlanes=li,i.needsUpdate=!0,i}function ln(){return A.viewer.files.find(i=>i.id===A.viewer.activeFileId)||null}function Ld(i){const e=A.viewer.deform;return!e.sizeTouched&&e.shrinkPct===0?i.innerDiameterMm:(e.sizeTouched?Qr(e.targetUsSize):i.innerDiameterMm)*(1+e.shrinkPct/100)}function Js(){ds&&(ds.dispose(),ds=null);const i=ln();if(!i||A.viewer.scaleMode!=="deform")return;const e=A.viewer.deform,t=Ld(i.boreInfo);ds=i_(i.geometry,i.boreInfo,{targetInnerDiamMm:t,widthScalePct:e.widthScalePct,wallDeltaMm:e.wallDeltaMm,bottomTaperPct:e.bottomTaperPct,comfortFitMm:e.comfortFitMm,draftDeg:e.draftDeg,flipTopBottom:e.flipTopBottom})}function Ws(){if(A.mode==="creator")return{geometry:ps,scale:1};if(A.mode==="pendant")return{geometry:ui,scale:1};const i=ln();return i?A.viewer.scaleMode==="deform"?(ds||Js(),{geometry:ds||i.geometry,scale:1}):{geometry:i.geometry,scale:A.viewer.scaleFactor}:{geometry:null,scale:1}}function _t(i=!1){Ht&&(Qt.remove(Ht),Ht=null),Mn&&(Qt.remove(Mn),Mn=null),Ci&&(Ci.dispose(),Ci=null),vn&&(Qt.remove(vn),vn.geometry.dispose(),vn.material.dispose(),vn=null),ri&&(Qt.remove(ri),ri.geometry.dispose(),ri.material.dispose(),ri=null),Qt.position.set(0,0,0),Qt.quaternion.identity();const{geometry:e,scale:t}=Ws();if(b.viewerEmptyState.classList.toggle("hidden",!(A.mode==="viewer"&&!e)),!e){Xs(null,1);return}const n=p_();if(Ht=new ft(e,n),Ht.scale.setScalar(t),Qt.add(Ht),A.mode==="viewer"&&A.viewer.includeSprue){Ci=Td(e,t,{attachSide:A.viewer.sprueSide,sprueStyle:A.viewer.sprueStyle,sprueDiameterMm:A.viewer.sprueDiameterMm,sprueLengthMm:A.viewer.sprueLengthMm,embedMm:A.viewer.sprueEmbedMm,includeVents:A.viewer.includeVents});const s=A.viewport.materialPreset==="draft"?Wr:f_;s.clippingPlanes=li,s.needsUpdate=!0,Mn=new ft(Ci,s),Qt.add(Mn),A.viewer.standOnSprueBase&&Qt.quaternion.copy(ll(A.viewer.sprueSide)),Qt.updateMatrixWorld(!0);const r=new lt().copy(ws.matrixWorld).invert(),a=new Un;for(const d of[Ht,Mn]){d.geometry.computeBoundingBox();const l=d.geometry.boundingBox.clone(),u=new lt().multiplyMatrices(r,d.matrixWorld);l.applyMatrix4(u),a.union(l)}const o=.5*(a.min.x+a.max.x),h=.5*(a.min.y+a.max.y);Qt.position.set(-o,-h,-a.min.z)}if(A.viewport.wireframe){const s=new Nn({color:724242,wireframe:!0,transparent:!0,opacity:.35,clippingPlanes:li});vn=new ft(e.clone(),s),vn.scale.setScalar(t*1.001),Qt.add(vn)}if(A.mode==="viewer"&&A.viewer.scaleMode==="deform"&&A.viewer.deform.showBoreGuide){const s=ln();if(s!=null&&s.boreInfo){const r=e.userData.boreCenter||s.boreInfo.center,a=e.userData.boreRadius||s.boreInfo.innerRadiusMm,{uVec:o,vVec:h}=s.boreInfo.basis,d=[],l=72;for(let f=0;f<l;f++){const g=f/l*Math.PI*2;d.push(r.clone().addScaledVector(o,Math.cos(g)*a).addScaledVector(h,Math.sin(g)*a))}const u=new vt().setFromPoints(d),c=new Ss({color:s.boreInfo.detected?3458939:15772984,transparent:!0,opacity:.85,depthTest:!1});ri=new uh(u,c),ri.renderOrder=950,Qt.add(ri)}}Id(e,t),Bo(),Xs(e,t),i?os():Fd()}function Id(i,e){i.computeBoundingBox();const t=i.boundingBox,n=(t.max.x-t.min.x)*e,s=(t.max.y-t.min.y)*e,r=(t.max.z-t.min.z)*e,a=Math.max(n,s,r,24),o=A.viewport.pullAxis;let h=new I(0,0,1),d=0;o==="z"?(h.set(0,0,1),d=A.mode==="creator"&&A.creator.patternMode!=="full"||A.mode==="pendant"&&A.pendant.profile!=="double_sided"?t.min.z:.5*(t.min.z+t.max.z),xn.rotation.set(0,0,0),xn.position.set(.5*(t.min.x+t.max.x)*e,.5*(t.min.y+t.max.y)*e,d*e)):o==="y"?(h.set(0,1,0),d=.5*(t.min.y+t.max.y),xn.rotation.set(Math.PI/2,0,0),xn.position.set(.5*(t.min.x+t.max.x)*e,d*e,.5*(t.min.z+t.max.z)*e)):(h.set(1,0,0),d=.5*(t.min.x+t.max.x),xn.rotation.set(0,Math.PI/2,0),xn.position.set(d*e,.5*(t.min.y+t.max.y)*e,.5*(t.min.z+t.max.z)*e)),xn.scale.setScalar(a*1.45/60),xn.visible=A.viewport.showPartingPlane,Wr.uniforms.uPullAxis.value.copy(h),Wr.uniforms.uPartingCoord.value=d}function Bo(){if(li.length=0,A.mode==="viewer"&&A.viewer.clipAxis!=="off"&&Ht){const i=new Un().setFromObject(Ht),e=A.viewer.clipFraction;if(A.viewer.clipAxis==="z"){const t=Fi.lerp(i.min.y,i.max.y,e);Cr.set(new I(0,-1,0),t)}else if(A.viewer.clipAxis==="x"){const t=Fi.lerp(i.min.x,i.max.x,e);Cr.set(new I(-1,0,0),t)}else if(A.viewer.clipAxis==="y"){const t=Fi.lerp(i.max.z,i.min.z,e);Cr.set(new I(0,0,1),-t)}li.push(Cr)}Ht&&(Ht.material.clippingPlanes=li,Ht.material.needsUpdate=!0),Mn&&(Mn.material.clippingPlanes=li,Mn.material.needsUpdate=!0),vn&&(vn.material.clippingPlanes=li,vn.material.needsUpdate=!0)}function ul(){if(!Ht)return null;const i=new Un().setFromObject(Ht);Mn&&i.expandByObject(Mn);const e=i.getBoundingSphere(new Bi),t=i.getSize(new I),n=i.getCenter(new I);return{worldBox:i,sphere:e,size:t,center:n}}function Xr(){const i=Qe.enableDamping;Qe.enableDamping=!1,Qe.update(),Qe.enableDamping=i}function Fd(){const i=ul();if(!i)return;const e=i.center.clone(),t=Ft.position.clone().sub(Qe.target);Qe.target.copy(e),Ft.position.copy(e).add(t),Xr()}function os(i="iso"){const e=ul();if(!e)return;const{sphere:t,size:n,center:s}=e,r=window.matchMedia("(max-width: 900px)").matches,a=Math.max(t.radius,8),o=Fi.degToRad(Ft.fov),h=2*Math.atan(Math.tan(o*.5)*Math.max(.4,Ft.aspect)),d=Math.min(o,h)*.5,l=r?2.45:1.75,u=Math.max(24,a/Math.sin(d)*l),c=s.clone();if(Qe.target.copy(c),i==="top")Ft.position.set(c.x,c.y+u,c.z+.01);else if(i==="front")Ft.position.set(c.x,c.y+Math.max(n.y,8)*.12,c.z+u);else if(i==="side")Ft.position.set(c.x+u,c.y+Math.max(n.y,8)*.12,c.z);else{const f=new I(-.23,.56,.8).normalize();Ft.position.copy(c).addScaledVector(f,u)}Xr()}function Vc(i){const e=ul();if(e){const s=Ft.position.clone().sub(Qe.target),r=Fi.clamp(s.length()*i,Qe.minDistance,Qe.maxDistance);s.setLength(r),Qe.target.copy(e.center),Ft.position.copy(e.center).add(s),Xr();return}const t=Ft.position.clone().sub(Qe.target),n=Fi.clamp(t.length()*i,Qe.minDistance,Qe.maxDistance);t.setLength(n),Ft.position.copy(Qe.target).add(t),Xr()}function hl(){return A.creator.useCustomDiameter?Math.max(10,Math.min(32,Number(A.creator.customDiameterMm)||18.95)):Qr(A.creator.usSize)}function m_(){return hl()*(1+A.creator.shrinkagePct/100)}function fl(){const i=A.creator,e=hl(),t=i.useCustomDiameter?`${e.toFixed(2)}mm`:`US${i.usSize}`,n=i.patternMode==="split_half"?"-half":i.patternMode==="split_pair"?"-splitpair":"",s=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"",r=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",a=i.profile==="signet"?`-${i.signetShape}`:"";return`ring-${i.profile}${a}-${t}${r}${n}${s}.stl`}function gt(i=!1){const e=A.creator,t=hl(),n=m_(),s=e.useCustomDiameter?er(t):e.usSize;b.usSizeReadout.textContent=`US ${Gr(e.usSize)}`,b.convDiam.textContent=`${t.toFixed(2)} mm`,b.convEu.textContent=`${G0(t).toFixed(1)}`,b.convUk.textContent=W0(s),b.printedDiamBadge.textContent=`Print Ø ${n.toFixed(2)} mm`,b.shrinkageReadout.textContent=`${e.shrinkagePct.toFixed(1)}%`,b.bandWidthVal.textContent=`${e.bandWidthMm.toFixed(2)} mm`;const r=Math.max(1.8,e.bandWidthMm*(1-e.bottomTaperPct/100));b.bottomTaperVal.textContent=e.bottomTaperPct>0?`${e.bottomTaperPct.toFixed(0)}% (${r.toFixed(2)} mm)`:`0% (${e.bandWidthMm.toFixed(2)} mm)`,b.wallThickVal.textContent=`${e.wallThicknessMm.toFixed(1)} mm`,b.thinWallWarn.classList.toggle("hidden",e.wallThicknessMm>=1.5),b.comfortFitVal.textContent=`${e.comfortFitMm.toFixed(2)} mm`,b.edgeRoundVal.textContent=`${e.edgeRoundingMm.toFixed(2)} mm`,b.draftAngleVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,b.signetFaceWidthVal.textContent=`${e.signetFaceWidthMm.toFixed(1)} mm`,b.signetTopThickVal.textContent=`${e.signetTopThicknessMm.toFixed(1)} mm`,b.sprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,b.sprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,b.signetOptions.classList.toggle("hidden",e.profile!=="signet"),b.sprueOptions.classList.toggle("hidden",!e.includeSprue),b.creatorSprueDesc.textContent=Ad[e.sprueStyle]||"",b.exportFilenamePreview.textContent=fl();const a={full:"1-piece pattern pressed halfway into drag sand, then cope packed on top.",split_half:"Flat-backed half ring (Z = 0) — prints support-free on FDM. Print 2 copies to press cope & drag.",split_pair:"Both flat-backed halves side-by-side on Z = 0 — ready to slice & print with zero supports."};b.splitModeHint.textContent=a[e.patternMode];const o=e.patternMode!=="full",h=o?"flat":e.printOrientation;for(const d of b.orientationGroup.querySelectorAll(".seg-btn"))d.classList.toggle("active",d.dataset.orient===h),d.dataset.orient==="upright"&&(d.disabled=o);b.orientationHint.textContent=o?"Split halves always lie flat on their Z = 0 parting plane for support-free printing.":h==="upright"?e.includeSprue?"Flat pouring cup end of the sprue sits squarely on the build plate (Z = 0).":"Ring stands upright on the bottom shank (Z = 0).":"Ring lies flat on the build plate (Z = 0).",ps&&ps.dispose(),ps=j0({profile:e.profile,innerDiameterMm:n,bandWidthMm:e.bandWidthMm,bottomTaperPct:e.bottomTaperPct,wallThicknessMm:e.wallThicknessMm,comfortFitMm:e.comfortFitMm,edgeRoundingMm:e.edgeRoundingMm,draftAngleDeg:e.draftAngleDeg,signetFaceWidthMm:Math.max(e.signetFaceWidthMm,e.bandWidthMm+1),signetTopThicknessMm:Math.max(e.signetTopThicknessMm,e.wallThicknessMm+.8),signetShape:e.signetShape,patternMode:e.patternMode,printOrientation:h,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm}),A.mode==="creator"&&(hi(!o&&h==="upright"?"y":"z"),_t(i))}function pl(){const i=A.pendant,e=i.bailStyle==="none"?"":`-${i.bailStyle}`,t=i.shrinkagePct>0?`-shrink${i.shrinkagePct.toFixed(1)}pct`:"",n=i.includeSprue?`-sprue-${i.sprueStyle}${i.includeVents?"-vents":""}`:"";return`pendant-${i.shape}-${i.profile}-${i.widthMm.toFixed(0)}x${i.heightMm.toFixed(0)}mm${e}${t}${n}.stl`}function At(i=!1){const e=A.pendant;b.pendantWidthVal.textContent=`${e.widthMm.toFixed(1)} mm`,b.pendantHeightVal.textContent=`${e.heightMm.toFixed(1)} mm`,b.pendantThickVal.textContent=`${e.thicknessMm.toFixed(1)} mm`,b.pendantThinWarn.classList.toggle("hidden",e.thicknessMm>=2),b.pendantBevelVal.textContent=`${e.edgeBevelMm.toFixed(2)} mm`,b.pendantDraftVal.textContent=`${e.draftAngleDeg.toFixed(1)}°`,b.pendantBailHoleVal.textContent=`${e.bailHoleDiamMm.toFixed(1)} mm`,b.pendantBailSizeWrap.classList.toggle("hidden",e.bailStyle==="none"),b.pendantShrinkVal.textContent=`${e.shrinkagePct.toFixed(1)}%`,b.pendantSprueOptions.classList.toggle("hidden",!e.includeSprue),b.pendantSprueDiamVal.textContent=`${e.sprueDiameterMm.toFixed(2)} mm`,b.pendantSprueLenVal.textContent=`${e.sprueLengthMm.toFixed(0)} mm`,b.pendantFilenamePreview.textContent=pl(),ui&&ui.dispose(),ui=t_({shape:e.shape,profile:e.profile,bailStyle:e.bailStyle,bailHoleDiamMm:e.bailHoleDiamMm,widthMm:e.widthMm,heightMm:e.heightMm,thicknessMm:e.thicknessMm,edgeBevelMm:e.edgeBevelMm,draftAngleDeg:e.draftAngleDeg,shrinkagePct:e.shrinkagePct,includeSprue:e.includeSprue,includeVents:e.includeVents,sprueStyle:e.sprueStyle,sprueDiameterMm:e.sprueDiameterMm,sprueLengthMm:e.sprueLengthMm,printOrientation:e.printOrientation}),A.mode==="pendant"&&(hi(e.includeSprue&&e.printOrientation==="upright"?"y":"z"),_t(i))}let g_=1;async function Gc(i){const e=Array.from(i).filter(t=>t.name.toLowerCase().endsWith(".stl"));if(e.length){for(const t of e)try{const n=await t.arrayBuffer();qr(t.name,n,t.size)}catch(n){console.error("Failed to parse STL:",t.name,n),alert(`Could not read "${t.name}": ${n.message}`)}Ri("viewer")}}function qr(i,e,t=e.byteLength){const n=a_(e),s=ea(n,"auto"),r=ta(n,s),a=`stl-${g_++}`;A.viewer.files.push({id:a,name:i,geometry:n,sizeBytes:t,boreInfo:s,existingSprue:r}),A.viewer.activeFileId=a,na(),ki(),ml()}function __(i){A.viewer.activeFileId=i,na(),ki(),ml(),A.mode==="viewer"&&_t(!0)}function x_(i){var t;const e=A.viewer.files.findIndex(n=>n.id===i);e!==-1&&(A.viewer.files[e].geometry.dispose(),A.viewer.files.splice(e,1),A.viewer.activeFileId===i&&(A.viewer.activeFileId=((t=A.viewer.files[0])==null?void 0:t.id)||null,na(),ki()),ml(),A.mode==="viewer"&&_t(!0))}function ml(){const i=A.viewer.files.length;b.loadedCountBadge.textContent=String(i),b.loadedCountBadge.classList.toggle("hidden",i===0),b.viewerExportBtn.disabled=!A.viewer.activeFileId,b.stlFileList.innerHTML="";for(const e of A.viewer.files){const t=document.createElement("li");t.className=`file-item${e.id===A.viewer.activeFileId?" active":""}`;const n=document.createElement("div");n.style.minWidth="0";const s=document.createElement("div");s.className="file-item-name",s.textContent=e.name,s.title=e.name;const r=Math.max(1,Math.round(e.sizeBytes/1024)),a=document.createElement("div");a.className="file-item-meta",a.textContent=`${r.toLocaleString()} KB`,n.append(s,a);const o=document.createElement("button");o.type="button",o.className="file-remove-btn",o.title="Remove from list",o.textContent="×",o.addEventListener("click",h=>{h.stopPropagation(),x_(e.id)}),t.append(n,o),t.addEventListener("click",()=>__(e.id)),b.stlFileList.appendChild(t)}}function hi(i){A.viewport.pullAxis=i;for(const e of b.pullAxisGroup.querySelectorAll(".seg-btn"))e.classList.toggle("active",e.dataset.pull===i)}function gl(i){var n;if(!i)return"z";if((n=i.boreInfo)!=null&&n.detected)return i.boreInfo.boreAxis;let e="z",t=1/0;for(const s of["z","y","x"]){const r=No(i.geometry,{pullAxis:s,singleSided:!1});r.undercutPct<t&&(t=r.undercutPct,e=s)}return e}function za(i){const e=ln();if(!e)return;i(e.geometry),e.geometry.computeBoundingBox();const t=e.geometry.boundingBox,n=.5*(t.min.x+t.max.x),s=.5*(t.min.y+t.max.y);e.geometry.translate(-n,-s,-t.min.z),e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere(),e.geometry.computeVertexNormals(),e.boreInfo=ea(e.geometry,"auto"),e.existingSprue=ta(e.geometry,e.boreInfo),A.viewer.deform.forcedBoreAxis="auto";for(const r of b.boreAxisGroup.querySelectorAll(".seg-btn"))r.classList.toggle("active",r.dataset.baxis==="auto");hi(gl(e)),Yr(),ki(),Js(),Ii(),_t(!1)}function na(){A.viewer.scaleFactor=1,b.viewerScaleSlider.value="100";const i=ln(),e=A.viewer.deform;if(A.viewer.overrideSprueLock=!1,b.viewerSprueOverride.checked=!1,e.forcedBoreAxis="auto",e.sizeTouched=!1,e.shrinkPct=0,e.widthScalePct=100,e.wallDeltaMm=0,e.bottomTaperPct=0,e.flipTopBottom=!1,e.comfortFitMm=0,e.draftDeg=0,i){i.boreInfo=ea(i.geometry,"auto"),i.existingSprue=ta(i.geometry,i.boreInfo),hi(gl(i));const t=Ud(er(i.boreInfo.innerDiameterMm));e.targetUsSize=t,b.deformUsSize.value=String(t)}for(const t of b.boreAxisGroup.querySelectorAll(".seg-btn"))t.classList.toggle("active",t.dataset.baxis==="auto");b.deformShrinkPct.value="0",b.deformWidthPct.value="100",b.deformWallMm.value="0",b.deformTaperPct.value="0",b.deformFlipTop.checked=!1,b.deformComfortMm.value="0",b.deformDraftDeg.value="0",Yr(),Js(),Ii()}function Yr(){const i=ln(),e=i==null?void 0:i.existingSprue,t=!!(e!=null&&e.detected),n=t&&!A.viewer.overrideSprueLock;b.viewerSprueDetectedBanner.classList.toggle("hidden",!t),t&&(b.viewerSprueDetectedMsg.textContent=A.viewer.overrideSprueLock?`${e.reason} (manual override enabled).`:`${e.reason} — adding an extra sprue is disabled.`),b.viewerIncludeSprue.disabled=n,b.viewerSprueToggleRow.classList.toggle("disabled",n),n&&(A.viewer.includeSprue=!1,b.viewerIncludeSprue.checked=!1,b.viewerSprueOptions.classList.add("hidden"))}function Ud(i){const e=Math.round(i*4)/4;return Math.max(3,Math.min(15,e))}function Ii(){const i=A.viewer.scaleFactor*100;b.viewerScaleVal.textContent=`${i.toFixed(1)}%`;const e=ln(),t=A.viewer.deform;if(!e)b.boreDetectedVal.textContent="—",b.deformUsVal.textContent="—";else{const s=e.boreInfo,r=er(s.innerDiameterMm),a=s.boreAxis.toUpperCase();b.boreDetectedVal.textContent=s.detected?`Ø ${s.innerDiameterMm.toFixed(2)} mm · US ${Gr(r)} (${a})`:`No bore found (${a} fallback)`,b.boreDetectedVal.style.color=s.detected?"var(--good)":"var(--warn)";const o=Ld(s);!t.sizeTouched&&t.shrinkPct===0?b.deformUsVal.textContent=`Original (${s.innerDiameterMm.toFixed(2)} mm)`:t.sizeTouched?b.deformUsVal.textContent=`US ${Gr(t.targetUsSize)} → Ø ${o.toFixed(2)} mm`:b.deformUsVal.textContent=`Ø ${o.toFixed(2)} mm (+${t.shrinkPct.toFixed(1)}%)`}b.deformShrinkVal.textContent=`${t.shrinkPct.toFixed(1)}%`,b.deformWidthVal.textContent=`${t.widthScalePct.toFixed(0)}%`;const n=t.wallDeltaMm>0?"+":"";b.deformWallVal.textContent=`${n}${t.wallDeltaMm.toFixed(2)} mm`,b.deformTaperVal.textContent=`${t.bottomTaperPct.toFixed(0)}%`,b.deformComfortVal.textContent=`${t.comfortFitMm.toFixed(2)} mm`,b.deformDraftVal.textContent=`${t.draftDeg.toFixed(1)}°`}const Hc=new Qs,ka=new ze;let Nr=null;function _l(i){A.viewer.caliperActive=i,b.caliperToggleBtn.textContent=i?"Disable Caliper":"Enable Caliper",b.caliperToggleBtn.classList.toggle("btn-primary",i),b.caliperToggleBtn.classList.toggle("btn-secondary",!i),b.caliperBanner.classList.toggle("hidden",!i),b.viewport.style.cursor=i?"crosshair":"default"}function ki(){var i,e;for(A.viewer.caliperPoints=[],A.viewer.lastCaliperMm=null;Ks.children.length;){const t=Ks.children.pop();(i=t.geometry)==null||i.dispose(),(e=t.material)==null||e.dispose()}b.caliperResult.classList.add("hidden")}function v_(i){A.viewer.caliperPoints.length>=2&&ki(),A.viewer.caliperPoints.push(i.clone());const e=new il(.45,16,16),t=new Nn({color:16762967,depthTest:!1}),n=new ft(e,t);if(n.position.copy(i),n.renderOrder=999,Ks.add(n),A.viewer.caliperPoints.length===2){const[s,r]=A.viewer.caliperPoints,a=new vt().setFromPoints([s,r]),o=new Ss({color:16762967,depthTest:!1}),h=new jr(a,o);h.renderOrder=998,Ks.add(h);const d=s.distanceTo(r);if(A.viewer.lastCaliperMm=d,b.caliperDistMm.textContent=`${d.toFixed(2)} mm`,d>=12.5&&d<=26){const l=er(d);b.caliperUsSize.textContent=`US ${Gr(l)}`}else b.caliperUsSize.textContent="n/a";b.caliperResult.classList.remove("hidden")}}Zt.domElement.addEventListener("pointerdown",i=>{Nr={x:i.clientX,y:i.clientY}});Zt.domElement.addEventListener("pointerup",i=>{if(!A.viewer.caliperActive||!Ht||!Nr||Math.hypot(i.clientX-Nr.x,i.clientY-Nr.y)>4)return;const t=Zt.domElement.getBoundingClientRect();ka.x=(i.clientX-t.left)/t.width*2-1,ka.y=-((i.clientY-t.top)/t.height)*2+1,Hc.setFromCamera(ka,Ft);const n=Hc.intersectObject(Ht,!1);n.length>0&&v_(n[0].point)});window.addEventListener("keydown",i=>{i.key==="Escape"&&A.viewer.caliperActive&&_l(!1)});function Xs(i,e){var M,T,w;if(!i){b.activeSourceBadge.textContent="Empty",b.statX.textContent="—",b.statY.textContent="—",b.statZ.textContent="—",b.statVol.textContent="—",b.statTris.textContent="—",b.statNormals.textContent="—",b.weightTbody.innerHTML="",b.foundryChecklist.innerHTML='<li class="tip">Load an STL file or switch to Ring Pattern Creator to analyze geometry and metal weight.</li>';return}const t=o_(i,e),n=A.mode==="creator"?"Ring Creator":A.mode==="pendant"?"Pendant Creator":((M=A.viewer.files.find(C=>C.id===A.viewer.activeFileId))==null?void 0:M.name)||"STL";b.activeSourceBadge.textContent=n,b.activeSourceBadge.title=n,b.statX.textContent=`${t.sizeX.toFixed(2)} mm`,b.statY.textContent=`${t.sizeY.toFixed(2)} mm`,b.statZ.textContent=`${t.sizeZ.toFixed(2)} mm`,b.statVol.textContent=`${t.volumeCm3.toFixed(3)} cm³`,b.statTris.textContent=t.triangleCount.toLocaleString(),b.statNormals.textContent=t.invertedNormals?"Check normals":"Outward ✓",b.statNormals.style.color=t.invertedNormals?"var(--warn)":"var(--good)";const s=Math.max(25,(Number(A.flask.lengthIn)||4.25)*25.4),r=Math.max(25,(Number(A.flask.widthIn)||2.75)*25.4),a=Math.max(s,r),o=Math.min(s,r),h=A.flask.safeMarginMm,d=[t.sizeX,t.sizeY,t.sizeZ].sort((C,x)=>x-C),l=d[0],u=d[1],c=l<=a&&u<=o,f=l<=a-h*2&&u<=o-h*2;b.flaskFitBadge.classList.remove("good-pill","warn-pill","bad-pill"),f?(b.flaskFitBadge.textContent="Safe Fit ✓",b.flaskFitBadge.classList.add("good-pill")):c?(b.flaskFitBadge.textContent="Tight Wall",b.flaskFitBadge.classList.add("warn-pill")):(b.flaskFitBadge.textContent="Too Large!",b.flaskFitBadge.classList.add("bad-pill"));const g=A.mode==="creator"&&A.creator.patternMode==="split_half"?t.volumeCm3*2:t.volumeCm3,_=A.mode==="pendant"?A.pendant.alloyId:A.mode==="creator"?A.creator.alloyId:null;b.weightTbody.innerHTML="";for(const C of X0){const x=g*C.densityGcm3,E=x*1.4,F=document.createElement("tr");_&&_===C.id&&(F.className="highlight"),F.innerHTML=`
      <td>${C.shortName}</td>
      <td class="num">${x.toFixed(1)} g</td>
      <td class="num">${E.toFixed(1)} g</td>
    `,b.weightTbody.appendChild(F)}const m=[];let p=A.viewport.pullAxis,v=!1;A.mode==="creator"?(p=A.creator.patternMode==="full"&&A.creator.printOrientation==="upright"?"y":"z",v=A.creator.patternMode!=="full"):A.mode==="pendant"&&(p=A.pendant.includeSprue&&A.pendant.printOrientation==="upright"?"y":"z",v=A.pendant.profile!=="double_sided"&&p==="z");const y=No(i,{pullAxis:p,singleSided:v});if(y.cleanRelease)m.push({cls:"ok",text:`Undercut audit: ${y.undercutPct.toFixed(1)}% along ${p.toUpperCase()} — clean sand pull ✓`});else{let C="";if(A.mode==="viewer"){let x=p,E=y.undercutPct;for(const F of["z","y","x"]){if(F===p)continue;const P=No(i,{pullAxis:F,singleSided:!1});P.undercutPct<E-1&&(E=P.undercutPct,x=F)}x!==p&&(C=` (${x.toUpperCase()} axis is cleaner at ${E.toFixed(1)}%)`)}m.push({cls:"warn",text:`Undercut audit: ${y.undercutPct.toFixed(1)}% overhang along ${p.toUpperCase()}${C} — inspect with “Draft Check” or rotate pull axis.`})}if(c?f?m.push({cls:"ok",text:`Fits inside your ${A.flask.lengthIn}" × ${A.flask.widthIn}" flask with ≥ ${h} mm safe sand wall clearance.`}):m.push({cls:"warn",text:`Fits inside ${A.flask.lengthIn}" × ${A.flask.widthIn}" flask, but leaves < ${h} mm of packed sand clearance near the wall.`}):m.push({cls:"warn",text:`Pattern footprint (${l.toFixed(1)} × ${u.toFixed(1)} mm) exceeds your ${A.flask.lengthIn}" × ${A.flask.widthIn}" flask interior (${a.toFixed(1)} × ${o.toFixed(1)} mm).`}),A.mode==="creator"){const C=A.creator;C.wallThicknessMm<1.5?m.push({cls:"warn",text:`Wall thickness (${C.wallThicknessMm.toFixed(1)} mm) is thin for gravity sand casting. Aim for ≥ 1.8 mm so molten metal fills cleanly.`}):m.push({cls:"ok",text:`Wall thickness (${C.wallThicknessMm.toFixed(1)} mm) is solid for Delft clay / Petrobond flow.`}),C.draftAngleDeg>=1.5?m.push({cls:"ok",text:`Draft taper (${C.draftAngleDeg.toFixed(1)}°) helps pull the pattern out without tearing the central sand core.`}):m.push({cls:"warn",text:`Draft taper is ${C.draftAngleDeg.toFixed(1)}°. Adding 2–3° draft prevents vertical walls from dragging sand.`}),C.patternMode==="full"?m.push({cls:"tip",text:"Using an FDM printer? Try “Split Pair ×2” to print flat-backed halves with zero supports, then sand lightly before pressing."}):m.push({cls:"ok",text:"Flat-backed split pattern sits flush on Z = 0 — prints support-free and aligns cleanly on the flask parting line."}),C.shrinkagePct>0?m.push({cls:"ok",text:`Oversized +${C.shrinkagePct.toFixed(1)}% so the cooled metal ring finishes close to target size.`}):m.push({cls:"tip",text:"Shrinkage is 0%. Silver/gold/bronze typically shrink 1.5–2.0% when cooling."})}else if(A.mode==="pendant"){const C=A.pendant;C.thicknessMm<2?m.push({cls:"warn",text:`Thickness (${C.thicknessMm.toFixed(1)} mm) is thin for wide sand-cast pendants — aim for ≥ 2.4 mm to prevent cold shuts.`}):m.push({cls:"ok",text:`Thickness (${C.thicknessMm.toFixed(1)} mm) & ${C.draftAngleDeg.toFixed(1)}° draft are well suited for clean Delft clay impressions.`}),C.profile==="double_sided"?m.push({cls:"tip",text:"Double-Sided Pillow parts along the mid-plane — press halfway into drag sand, dust parting powder, then ram the cope."}):m.push({cls:"ok",text:"Flat-back pendant rests flush on Z = 0 — prints support-free and forms a clean 1-sided drag impression."}),C.bailStyle==="solid_tab"&&m.push({cls:"ok",text:"Solid Bail Tab avoids fragile sand cores — simply drill your jump-ring hole after casting."})}else{const C=ln();if((T=C==null?void 0:C.existingSprue)!=null&&T.detected&&m.push({cls:"ok",text:`Existing pouring sprue detected (${C.existingSprue.reason}) — extra sprue disabled to prevent double-spruing.`}),A.viewer.includeSprue){const x=((w=b.viewerSprueStyle.selectedOptions[0])==null?void 0:w.textContent)||A.viewer.sprueStyle;m.push({cls:"ok",text:`${x} (${A.viewer.sprueDiameterMm.toFixed(2)} mm neck Ø, ${A.viewer.sprueLengthMm.toFixed(0)} mm long${A.viewer.includeVents?" + 2 air vents":""}) attached on ${A.viewer.sprueSide.toUpperCase()} side and included in STL export.`})}m.push({cls:"tip",text:"Click “Draft Check” in the bottom toolbar and switch Pull Axis (Z/Y/X) to spot red undercuts before pressing into sand."}),m.push({cls:"tip",text:"Tip: Use Cross-Section Slicer (Inspection Tools → Z/Y/X) to slice the STL open and confirm it is solid inside — some jeweler files have hollowed-out backs or thin walls (< 1.5 mm) made for lost-wax casting."}),Math.max(t.sizeX,t.sizeY,t.sizeZ)>90?m.push({cls:"warn",text:"Model exceeds 90 mm — check if it was exported in inches/meters or verify scale before slicing."}):Math.max(t.sizeX,t.sizeY,t.sizeZ)<5?m.push({cls:"warn",text:"Model is smaller than 5 mm — it may have been exported in cm or inches (try 2540% for inches → mm)."}):m.push({cls:"ok",text:`Dimensions (${t.sizeX.toFixed(1)} × ${t.sizeY.toFixed(1)} × ${t.sizeZ.toFixed(1)} mm) look right for millimeter-scale jewelry.`})}b.foundryChecklist.innerHTML=m.map(C=>`<li class="${C.cls}">${C.text}</li>`).join("")}function Ri(i){A.mode=i;const e=i==="creator",t=i==="pendant",n=i==="viewer";if(b.tabCreator.classList.toggle("active",e),b.tabPendant.classList.toggle("active",t),b.tabViewer.classList.toggle("active",n),b.tabCreator.setAttribute("aria-selected",String(e)),b.tabPendant.setAttribute("aria-selected",String(t)),b.tabViewer.setAttribute("aria-selected",String(n)),b.panelCreator.classList.toggle("hidden",!e),b.panelPendant.classList.toggle("hidden",!t),b.panelViewer.classList.toggle("hidden",!n),!n&&A.viewer.caliperActive&&_l(!1),ki(),t&&!ui&&At(!1),b.headerExportBtn.textContent=e?"Export Ring STL":t?"Export Pendant STL":"Export STL",b.headerExportBtn.disabled=n&&!A.viewer.activeFileId,n){const s=ln();s&&hi(gl(s))}else e?hi(A.creator.patternMode==="full"&&A.creator.printOrientation==="upright"?"y":"z"):t&&hi(A.pendant.includeSprue&&A.pendant.printOrientation==="upright"?"y":"z");_t(!1)}function Rr(){const{geometry:i,scale:e}=Ws();if(i)if(A.mode==="creator"){const t=fl(),n=cs(i,{scale:1,headerText:`Ring Foundry Studio | ${t}`});Ar(n,t)}else if(A.mode==="pendant"){const t=pl(),n=cs(i,{scale:1,headerText:`Ring Foundry Studio | ${t}`});Ar(n,t)}else{const t=ln(),n=((t==null?void 0:t.name)||"model.stl").replace(/\.stl$/i,"");let s="";if(A.viewer.scaleMode==="percent")Math.abs(e-1)>5e-4&&(s+=`-scale${(e*100).toFixed(1)}pct`);else{const o=A.viewer.deform;o.sizeTouched&&(s+=`-US${o.targetUsSize}`),o.shrinkPct>0&&(s+=`-shrink${o.shrinkPct.toFixed(1)}pct`),o.widthScalePct!==100&&(s+=`-w${o.widthScalePct}pct`),Math.abs(o.wallDeltaMm)>.01&&(s+=`-wall${o.wallDeltaMm>0?"+":""}${o.wallDeltaMm.toFixed(2)}`),o.bottomTaperPct>0&&(s+=`-taper${o.bottomTaperPct}pct`),o.draftDeg>0&&(s+=`-draft${o.draftDeg}deg`)}const r=A.viewer.includeSprue?`-sprue-${A.viewer.sprueStyle}${A.viewer.includeVents?"-vents":""}`:"",a=`${n}${s}${r}.stl`;if(A.viewer.includeSprue&&Ci){const o=i.clone();o.scale(e,e,e);const h=pi([o,Ci]);A.viewer.standOnSprueBase&&h.applyQuaternion(ll(A.viewer.sprueSide)),h.computeBoundingBox();const d=.5*(h.boundingBox.min.x+h.boundingBox.max.x),l=.5*(h.boundingBox.min.y+h.boundingBox.max.y);h.translate(-d,-l,-h.boundingBox.min.z);const u=cs(h,{scale:1,headerText:`Ring Foundry Studio | ${a}`});o.dispose(),h.dispose(),Ar(u,a)}else{const o=cs(i,{scale:e,headerText:`Ring Foundry Studio | ${a}`});Ar(o,a)}}}function M_(){var d;b.customDiamToggle.checked=A.creator.useCustomDiameter,b.usSizeSlider.value=String(A.creator.usSize),b.shrinkageSlider.value=String(A.creator.shrinkagePct),b.bandWidth.value=String(A.creator.bandWidthMm),b.bottomTaper.value=String(A.creator.bottomTaperPct),b.wallThick.value=String(A.creator.wallThicknessMm),b.comfortFit.value=String(A.creator.comfortFitMm),b.edgeRound.value=String(A.creator.edgeRoundingMm),b.draftAngle.value=String(A.creator.draftAngleDeg),b.signetFaceWidth.value=String(A.creator.signetFaceWidthMm),b.signetTopThick.value=String(A.creator.signetTopThicknessMm),b.includeSprue.checked=A.creator.includeSprue,b.includeVents.checked=A.creator.includeVents,b.creatorSprueStyle.value=A.creator.sprueStyle,b.sprueDiam.value=String(A.creator.sprueDiameterMm),b.sprueLen.value=String(A.creator.sprueLengthMm),b.pendantWidth.value=String(A.pendant.widthMm),b.pendantHeight.value=String(A.pendant.heightMm),b.pendantThick.value=String(A.pendant.thicknessMm),b.pendantBevel.value=String(A.pendant.edgeBevelMm),b.pendantDraft.value=String(A.pendant.draftAngleDeg),b.pendantBailHole.value=String(A.pendant.bailHoleDiamMm),b.pendantShrinkSlider.value=String(A.pendant.shrinkagePct),b.pendantIncludeSprue.checked=A.pendant.includeSprue,b.pendantSprueStyle.value=A.pendant.sprueStyle,b.pendantSprueDiam.value=String(A.pendant.sprueDiameterMm),b.pendantSprueLen.value=String(A.pendant.sprueLengthMm),b.pendantSprueUpright.checked=A.pendant.printOrientation==="upright",b.pendantIncludeVents.checked=A.pendant.includeVents,b.showBoreGuide.checked=A.viewer.deform.showBoreGuide,b.viewerIncludeSprue.checked=A.viewer.includeSprue,b.viewerSprueOverride.checked=A.viewer.overrideSprueLock,b.viewerSprueStyle.value=A.viewer.sprueStyle,b.viewerSprueDiam.value=String(A.viewer.sprueDiameterMm),b.viewerSprueLen.value=String(A.viewer.sprueLengthMm),b.viewerSprueEmbed.value=String(A.viewer.sprueEmbedMm),b.viewerStandOnSprue.checked=A.viewer.standOnSprueBase,b.viewerIncludeVents.checked=A.viewer.includeVents,b.flaskLenIn.value=String(A.flask.lengthIn),b.flaskWidIn.value=String(A.flask.widthIn);for(const l of ks){const u=document.createElement("option");u.value=l.id,u.textContent=`${l.name} (${l.shrinkagePct.toFixed(1)}%)`,b.alloyPreset.appendChild(u),b.pendantAlloyPreset.appendChild(u.cloneNode(!0))}b.alloyPreset.value=A.creator.alloyId,b.pendantAlloyPreset.value=A.pendant.alloyId,b.alloyNote.textContent=((d=ks.find(l=>l.id===A.creator.alloyId))==null?void 0:d.notes)||"";for(const l of Lc){const u=document.createElement("button");u.type="button",u.className=`profile-btn${l.id===A.creator.profile?" active":""}`,u.dataset.profile=l.id,u.textContent=l.name,u.addEventListener("click",()=>{A.creator.profile=l.id;for(const c of b.profileGrid.querySelectorAll(".profile-btn"))c.classList.toggle("active",c.dataset.profile===l.id);b.profileDesc.textContent=l.description,l.id==="tapered"&&A.creator.bottomTaperPct<10?(A.creator.bottomTaperPct=35,b.bottomTaper.value="35"):l.id==="comfort"&&A.creator.comfortFitMm<.25&&(A.creator.comfortFitMm=.45,b.comfortFit.value="0.45"),gt(!1)}),b.profileGrid.appendChild(u)}b.profileDesc.textContent=Lc[0].description;for(const l of Ic){const u=document.createElement("button");u.type="button",u.className=`shape-btn${l.id===A.creator.signetShape?" active":""}`,u.dataset.shape=l.id,u.textContent=l.name,u.addEventListener("click",()=>{A.creator.signetShape=l.id;for(const c of b.signetShapeGrid.querySelectorAll(".shape-btn"))c.classList.toggle("active",c.dataset.shape===l.id);b.signetShapeDesc.textContent=l.description,gt(!1)}),b.signetShapeGrid.appendChild(u)}b.signetShapeDesc.textContent=Ic[0].description;for(const l of Uc){const u=document.createElement("button");u.type="button",u.className=`profile-btn${l.id===A.pendant.shape?" active":""}`,u.dataset.pshape=l.id,u.textContent=l.name,u.addEventListener("click",()=>{A.pendant.shape=l.id;for(const c of b.pendantShapeGrid.querySelectorAll(".profile-btn"))c.classList.toggle("active",c.dataset.pshape===l.id);if(b.pendantShapeDesc.textContent=l.description,l.id==="coin"&&Math.abs(A.pendant.widthMm-A.pendant.heightMm)>.5){const c=Math.round(.5*(A.pendant.widthMm+A.pendant.heightMm));A.pendant.widthMm=c,A.pendant.heightMm=c,b.pendantWidth.value=String(c),b.pendantHeight.value=String(c)}At(!1)}),b.pendantShapeGrid.appendChild(u)}b.pendantShapeDesc.textContent=Uc[0].description;for(const l of Nc){const u=document.createElement("button");u.type="button",u.className=`profile-btn${l.id===A.pendant.profile?" active":""}`,u.dataset.pprof=l.id,u.textContent=l.name,u.addEventListener("click",()=>{A.pendant.profile=l.id;for(const c of b.pendantProfileGrid.querySelectorAll(".profile-btn"))c.classList.toggle("active",c.dataset.pprof===l.id);b.pendantProfileDesc.textContent=l.description,At(!1)}),b.pendantProfileGrid.appendChild(u)}b.pendantProfileDesc.textContent=Nc[0].description;for(const l of Oc){const u=document.createElement("button");u.type="button",u.className=`seg-btn${l.id===A.pendant.bailStyle?" active":""}`,u.dataset.pbail=l.id,u.textContent=l.id==="solid_tab"?"Solid Tab":l.id==="drilled_tab"?"Drafted Hole":"None",u.addEventListener("click",()=>{A.pendant.bailStyle=l.id;for(const c of b.pendantBailGroup.querySelectorAll(".seg-btn"))c.classList.toggle("active",c.dataset.pbail===l.id);b.pendantBailDesc.textContent=l.description,At(!1)}),b.pendantBailGroup.appendChild(u)}b.pendantBailDesc.textContent=Oc[0].description,b.mobileDrawerTabs.addEventListener("click",l=>{const u=l.target.closest("[data-mpanel]");if(!u)return;const c=u.dataset.mpanel==="specs";b.workspace.classList.toggle("mobile-show-specs",c);for(const f of b.mobileDrawerTabs.querySelectorAll(".mobile-drawer-tab")){const g=f===u;f.classList.toggle("active",g),f.setAttribute("aria-selected",String(g))}}),b.mobileExpand3dBtn.addEventListener("click",()=>{const l=b.workspace.classList.toggle("mobile-3d-expanded");b.mobileExpand3dBtn.textContent=l?"⤡ Controls":"⤢ Full 3D",requestAnimationFrame(()=>{xl(),Fd()})}),Vs(),b.navLegendClose.addEventListener("click",()=>{Hr=!0,Vs()}),b.qnavHelp.addEventListener("click",()=>{Hr=!1,Vs()}),b.qnavZoomIn.addEventListener("click",()=>Vc(.8)),b.qnavZoomOut.addEventListener("click",()=>Vc(1.25)),b.qnavCenter.addEventListener("click",()=>os("iso")),b.qnavSpin.addEventListener("click",()=>{Qe.autoRotate=!Qe.autoRotate,b.qnavSpin.classList.toggle("active",Qe.autoRotate)});let i=0,e=null,t=null;Zt.domElement.addEventListener("dblclick",()=>{A.viewer.caliperActive||os("iso")}),Zt.domElement.addEventListener("touchstart",l=>{l.touches.length===1?t={x:l.touches[0].clientX,y:l.touches[0].clientY}:t=null},{passive:!0}),Zt.domElement.addEventListener("touchend",l=>{if(A.viewer.caliperActive||l.touches.length>0||l.changedTouches.length!==1||!t)return;const u=l.changedTouches[0];if(Math.hypot(u.clientX-t.x,u.clientY-t.y)>16)return;const f=Date.now(),g=e?Math.hypot(u.clientX-e.x,u.clientY-e.y):0;f-i<340&&g<44?(l.preventDefault(),os("iso"),requestAnimationFrame(()=>os("iso")),i=0,e=null):(i=f,e={x:u.clientX,y:u.clientY})},{passive:!1}),b.tabCreator.addEventListener("click",()=>Ri("creator")),b.tabPendant.addEventListener("click",()=>Ri("pendant")),b.tabViewer.addEventListener("click",()=>Ri("viewer"));const n=l=>{var u;(u=l.target.files)!=null&&u.length&&(Gc(l.target.files),l.target.value="")};b.globalStlInput.addEventListener("change",n),b.viewerStlInput.addEventListener("change",n),b.emptyStlInput.addEventListener("change",n);let s=0;window.addEventListener("dragenter",l=>{l.preventDefault(),s++,b.dragOverlay.classList.remove("hidden"),b.stlDropBox.classList.add("drag-active")}),window.addEventListener("dragover",l=>{l.preventDefault()}),window.addEventListener("dragleave",l=>{l.preventDefault(),s=Math.max(0,s-1),s===0&&(b.dragOverlay.classList.add("hidden"),b.stlDropBox.classList.remove("drag-active"))}),window.addEventListener("drop",l=>{var u,c;l.preventDefault(),s=0,b.dragOverlay.classList.add("hidden"),b.stlDropBox.classList.remove("drag-active"),(c=(u=l.dataTransfer)==null?void 0:u.files)!=null&&c.length&&Gc(l.dataTransfer.files)}),b.customDiamToggle.addEventListener("change",()=>{if(A.creator.useCustomDiameter=b.customDiamToggle.checked,b.usSizeControls.classList.toggle("hidden",A.creator.useCustomDiameter),b.customDiamControls.classList.toggle("hidden",!A.creator.useCustomDiameter),A.creator.useCustomDiameter){const l=Qr(A.creator.usSize);A.creator.customDiameterMm=Number(l.toFixed(2)),b.customDiamInput.value=l.toFixed(2)}gt(!1)}),b.usSizeSlider.addEventListener("input",()=>{A.creator.usSize=parseFloat(b.usSizeSlider.value),gt(!1)}),b.customDiamInput.addEventListener("input",()=>{A.creator.customDiameterMm=parseFloat(b.customDiamInput.value)||18.95,gt(!1)}),b.alloyPreset.addEventListener("change",()=>{const l=ks.find(u=>u.id===b.alloyPreset.value);l&&(A.creator.alloyId=l.id,A.creator.shrinkagePct=l.shrinkagePct,b.shrinkageSlider.value=String(l.shrinkagePct),b.alloyNote.textContent=l.notes,gt(!1))}),b.shrinkageSlider.addEventListener("input",()=>{A.creator.shrinkagePct=parseFloat(b.shrinkageSlider.value),gt(!1)}),b.signetFaceWidth.addEventListener("input",()=>{A.creator.signetFaceWidthMm=parseFloat(b.signetFaceWidth.value),gt(!1)}),b.signetTopThick.addEventListener("input",()=>{A.creator.signetTopThicknessMm=parseFloat(b.signetTopThick.value),gt(!1)}),b.bandWidth.addEventListener("input",()=>{A.creator.bandWidthMm=parseFloat(b.bandWidth.value),gt(!1)}),b.bottomTaper.addEventListener("input",()=>{A.creator.bottomTaperPct=parseFloat(b.bottomTaper.value),gt(!1)}),b.wallThick.addEventListener("input",()=>{A.creator.wallThicknessMm=parseFloat(b.wallThick.value),gt(!1)}),b.comfortFit.addEventListener("input",()=>{A.creator.comfortFitMm=parseFloat(b.comfortFit.value),gt(!1)}),b.edgeRound.addEventListener("input",()=>{A.creator.edgeRoundingMm=parseFloat(b.edgeRound.value),gt(!1)}),b.draftAngle.addEventListener("input",()=>{A.creator.draftAngleDeg=parseFloat(b.draftAngle.value),gt(!1)}),b.resetDimsBtn.addEventListener("click",()=>{Object.assign(A.creator,wi),b.bandWidth.value=String(wi.bandWidthMm),b.bottomTaper.value=String(wi.bottomTaperPct),b.wallThick.value=String(wi.wallThicknessMm),b.comfortFit.value=String(wi.comfortFitMm),b.edgeRound.value=String(wi.edgeRoundingMm),b.draftAngle.value=String(wi.draftAngleDeg),gt(!1)}),b.patternModeGroup.addEventListener("click",l=>{const u=l.target.closest("[data-mode]");if(u){A.creator.patternMode=u.dataset.mode;for(const c of b.patternModeGroup.querySelectorAll(".seg-btn"))c.classList.toggle("active",c===u);gt(!0)}}),b.orientationGroup.addEventListener("click",l=>{const u=l.target.closest("[data-orient]");!u||u.disabled||(A.creator.printOrientation=u.dataset.orient,gt(!0))}),b.includeSprue.addEventListener("change",()=>{A.creator.includeSprue=b.includeSprue.checked,A.creator.patternMode==="full"&&(A.creator.printOrientation=A.creator.includeSprue?"upright":"flat"),gt(!0)}),b.creatorSprueStyle.addEventListener("change",()=>{A.creator.sprueStyle=b.creatorSprueStyle.value,gt(!1)}),b.includeVents.addEventListener("change",()=>{A.creator.includeVents=b.includeVents.checked,gt(!1)}),b.sprueDiam.addEventListener("input",()=>{A.creator.sprueDiameterMm=parseFloat(b.sprueDiam.value),gt(!1)}),b.sprueLen.addEventListener("input",()=>{A.creator.sprueLengthMm=parseFloat(b.sprueLen.value),gt(!1)}),b.headerExportBtn.addEventListener("click",Rr),b.creatorExportBtn.addEventListener("click",Rr),b.pendantExportBtn.addEventListener("click",Rr),b.viewerExportBtn.addEventListener("click",Rr);const r=()=>{if(!ps)return;const l=fl(),u=cs(ps,{scale:1});qr(l,u,u.byteLength),Ri("viewer")};b.sendToViewerBtn.addEventListener("click",r),b.loadPatternIntoViewer.addEventListener("click",r),b.pendantToViewerBtn.addEventListener("click",()=>{if(ui||At(!1),!ui)return;const l=pl(),u=cs(ui,{scale:1});qr(l,u,u.byteLength),Ri("viewer")}),b.pendantBailHole.addEventListener("input",()=>{A.pendant.bailHoleDiamMm=parseFloat(b.pendantBailHole.value),At(!1)}),b.pendantWidth.addEventListener("input",()=>{A.pendant.widthMm=parseFloat(b.pendantWidth.value),A.pendant.shape==="coin"&&(A.pendant.heightMm=A.pendant.widthMm,b.pendantHeight.value=String(A.pendant.heightMm)),At(!1)}),b.pendantHeight.addEventListener("input",()=>{A.pendant.heightMm=parseFloat(b.pendantHeight.value),A.pendant.shape==="coin"&&(A.pendant.widthMm=A.pendant.heightMm,b.pendantWidth.value=String(A.pendant.widthMm)),At(!1)}),b.pendantThick.addEventListener("input",()=>{A.pendant.thicknessMm=parseFloat(b.pendantThick.value),At(!1)}),b.pendantBevel.addEventListener("input",()=>{A.pendant.edgeBevelMm=parseFloat(b.pendantBevel.value),At(!1)}),b.pendantDraft.addEventListener("input",()=>{A.pendant.draftAngleDeg=parseFloat(b.pendantDraft.value),At(!1)}),b.pendantResetDimsBtn.addEventListener("click",()=>{Object.assign(A.pendant,rs),b.pendantWidth.value=String(rs.widthMm),b.pendantHeight.value=String(rs.heightMm),b.pendantThick.value=String(rs.thicknessMm),b.pendantBevel.value=String(rs.edgeBevelMm),b.pendantDraft.value=String(rs.draftAngleDeg),At(!1)}),b.pendantAlloyPreset.addEventListener("change",()=>{const l=ks.find(u=>u.id===b.pendantAlloyPreset.value);l&&(A.pendant.alloyId=l.id,A.pendant.shrinkagePct=l.shrinkagePct,b.pendantShrinkSlider.value=String(l.shrinkagePct),At(!1))}),b.pendantShrinkSlider.addEventListener("input",()=>{A.pendant.shrinkagePct=parseFloat(b.pendantShrinkSlider.value),At(!1)}),b.pendantIncludeSprue.addEventListener("change",()=>{A.pendant.includeSprue=b.pendantIncludeSprue.checked,At(!0)}),b.pendantSprueStyle.addEventListener("change",()=>{A.pendant.sprueStyle=b.pendantSprueStyle.value,At(!1)}),b.pendantSprueDiam.addEventListener("input",()=>{A.pendant.sprueDiameterMm=parseFloat(b.pendantSprueDiam.value),At(!1)}),b.pendantSprueLen.addEventListener("input",()=>{A.pendant.sprueLengthMm=parseFloat(b.pendantSprueLen.value),At(!1)}),b.pendantSprueUpright.addEventListener("change",()=>{A.pendant.printOrientation=b.pendantSprueUpright.checked?"upright":"flat",At(!0)}),b.pendantIncludeVents.addEventListener("change",()=>{A.pendant.includeVents=b.pendantIncludeVents.checked,At(!1)});const a=()=>{A.flask.lengthIn=Math.max(1.5,parseFloat(b.flaskLenIn.value)||4.25),A.flask.widthIn=Math.max(1.5,parseFloat(b.flaskWidIn.value)||2.75),Oo();const{geometry:l,scale:u}=Ws();l&&Xs(l,u)};b.flaskLenIn.addEventListener("input",a),b.flaskWidIn.addEventListener("input",a),b.flaskRotateBtn.addEventListener("click",()=>{A.flask.rotated=!A.flask.rotated,Oo();const{geometry:l,scale:u}=Ws();l&&Xs(l,u)}),b.caliperToggleBtn.addEventListener("click",()=>{_l(!A.viewer.caliperActive)}),b.caliperClearBtn.addEventListener("click",ki),b.clipAxisGroup.addEventListener("click",l=>{const u=l.target.closest("[data-axis]");if(u){A.viewer.clipAxis=u.dataset.axis;for(const c of b.clipAxisGroup.querySelectorAll(".seg-btn"))c.classList.toggle("active",c===u);b.clipSliderWrap.classList.toggle("hidden",A.viewer.clipAxis==="off"),Bo()}}),b.clipSlider.addEventListener("input",()=>{const l=parseFloat(b.clipSlider.value);A.viewer.clipFraction=l/100,b.clipVal.textContent=`${l.toFixed(0)}%`,Bo()}),b.viewerRotateGroup.addEventListener("click",l=>{const u=l.target.closest("[data-rot]");if(!u)return;const c=u.dataset.rot;za(f=>{c==="x"?f.rotateX(Math.PI/2):c==="y"?f.rotateY(Math.PI/2):f.rotateZ(Math.PI/2)})}),b.viewerLayFlatBtn.addEventListener("click",()=>{var c;const l=ln();if(!l)return;const u=((c=l.boreInfo)==null?void 0:c.boreAxis)||"z";u!=="z"&&za(f=>{u==="y"?f.rotateX(-Math.PI/2):u==="x"&&f.rotateY(Math.PI/2)})}),b.viewerStandUpBtn.addEventListener("click",()=>{var c;const l=ln();if(!l)return;const u=((c=l.boreInfo)==null?void 0:c.boreAxis)||"z";u!=="y"&&za(f=>{u==="z"?f.rotateX(Math.PI/2):u==="x"&&f.rotateZ(Math.PI/2)})});const o=()=>{Js(),Ii(),A.mode==="viewer"&&_t(!1)};b.viewerResetAdjBtn.addEventListener("click",()=>{na(),A.mode==="viewer"&&_t(!1)}),b.scaleModeGroup.addEventListener("click",l=>{const u=l.target.closest("[data-smode]");if(!u)return;A.viewer.scaleMode=u.dataset.smode;for(const f of b.scaleModeGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===u);const c=A.viewer.scaleMode==="deform";b.scaleDeformPanel.classList.toggle("hidden",!c),b.scalePercentPanel.classList.toggle("hidden",c),c&&Js(),Ii(),A.mode==="viewer"&&_t(!1)}),b.boreAxisGroup.addEventListener("click",l=>{const u=l.target.closest("[data-baxis]");if(!u)return;A.viewer.deform.forcedBoreAxis=u.dataset.baxis;for(const f of b.boreAxisGroup.querySelectorAll(".seg-btn"))f.classList.toggle("active",f===u);const c=ln();if(c){if(c.boreInfo=ea(c.geometry,A.viewer.deform.forcedBoreAxis),c.existingSprue=ta(c.geometry,c.boreInfo),Yr(),!A.viewer.deform.sizeTouched){const f=Ud(er(c.boreInfo.innerDiameterMm));A.viewer.deform.targetUsSize=f,b.deformUsSize.value=String(f)}o()}}),b.showBoreGuide.addEventListener("change",()=>{A.viewer.deform.showBoreGuide=b.showBoreGuide.checked,A.mode==="viewer"&&_t(!1)}),b.deformUsSize.addEventListener("input",()=>{A.viewer.deform.sizeTouched=!0,A.viewer.deform.targetUsSize=parseFloat(b.deformUsSize.value),o()}),b.deformShrinkPct.addEventListener("input",()=>{A.viewer.deform.shrinkPct=parseFloat(b.deformShrinkPct.value),o()}),document.querySelectorAll("[data-deform-shrink]").forEach(l=>{l.addEventListener("click",()=>{const u=parseFloat(l.dataset.deformShrink);b.deformShrinkPct.value=String(u),A.viewer.deform.shrinkPct=u,o()})}),b.deformWidthPct.addEventListener("input",()=>{A.viewer.deform.widthScalePct=parseFloat(b.deformWidthPct.value),o()}),b.deformWallMm.addEventListener("input",()=>{A.viewer.deform.wallDeltaMm=parseFloat(b.deformWallMm.value),o()}),b.deformTaperPct.addEventListener("input",()=>{A.viewer.deform.bottomTaperPct=parseFloat(b.deformTaperPct.value),o()}),b.deformFlipTop.addEventListener("change",()=>{A.viewer.deform.flipTopBottom=b.deformFlipTop.checked,o()}),b.deformComfortMm.addEventListener("input",()=>{A.viewer.deform.comfortFitMm=parseFloat(b.deformComfortMm.value),o()}),b.deformDraftDeg.addEventListener("input",()=>{A.viewer.deform.draftDeg=parseFloat(b.deformDraftDeg.value),o()}),b.viewerScaleSlider.addEventListener("input",()=>{A.viewer.scaleFactor=parseFloat(b.viewerScaleSlider.value)/100,Ii(),A.mode==="viewer"&&_t(!1)}),document.querySelectorAll("[data-quick-scale]").forEach(l=>{l.addEventListener("click",()=>{const u=parseFloat(l.dataset.quickScale);b.viewerScaleSlider.value=String(u),A.viewer.scaleFactor=u/100,Ii(),A.mode==="viewer"&&_t(!1)})});const h=()=>{b.viewerSprueOptions.classList.toggle("hidden",!A.viewer.includeSprue),b.viewerSprueDesc.textContent=Ad[A.viewer.sprueStyle]||"",b.viewerSprueDiamVal.textContent=`${A.viewer.sprueDiameterMm.toFixed(2)} mm`,b.viewerSprueLenVal.textContent=`${A.viewer.sprueLengthMm.toFixed(0)} mm`,b.viewerSprueEmbedVal.textContent=`${A.viewer.sprueEmbedMm.toFixed(1)} mm`};h(),b.viewerSprueOverride.addEventListener("change",()=>{A.viewer.overrideSprueLock=b.viewerSprueOverride.checked,Yr(),A.mode==="viewer"&&_t(!1)}),b.viewerIncludeSprue.addEventListener("change",()=>{b.viewerIncludeSprue.disabled||(A.viewer.includeSprue=b.viewerIncludeSprue.checked,h(),A.mode==="viewer"&&_t(!1))}),b.viewerSprueStyle.addEventListener("change",()=>{A.viewer.sprueStyle=b.viewerSprueStyle.value,h(),A.mode==="viewer"&&_t(!1)}),b.viewerSprueSideGroup.addEventListener("click",l=>{const u=l.target.closest("[data-side]");if(u){A.viewer.sprueSide=u.dataset.side;for(const c of b.viewerSprueSideGroup.querySelectorAll(".seg-btn"))c.classList.toggle("active",c===u);A.mode==="viewer"&&_t(!0)}}),b.viewerSprueDiam.addEventListener("input",()=>{A.viewer.sprueDiameterMm=parseFloat(b.viewerSprueDiam.value),h(),A.mode==="viewer"&&_t(!1)}),b.viewerSprueLen.addEventListener("input",()=>{A.viewer.sprueLengthMm=parseFloat(b.viewerSprueLen.value),h(),A.mode==="viewer"&&_t(!1)}),b.viewerSprueEmbed.addEventListener("input",()=>{A.viewer.sprueEmbedMm=parseFloat(b.viewerSprueEmbed.value),h(),A.mode==="viewer"&&_t(!1)}),b.viewerStandOnSprue.addEventListener("change",()=>{A.viewer.standOnSprueBase=b.viewerStandOnSprue.checked,A.mode==="viewer"&&_t(!0)}),b.viewerIncludeVents.addEventListener("change",()=>{A.viewer.includeVents=b.viewerIncludeVents.checked,A.mode==="viewer"&&_t(!1)}),b.materialGroup.addEventListener("click",l=>{const u=l.target.closest("[data-mat]");if(!u)return;A.viewport.materialPreset=u.dataset.mat;for(const f of b.materialGroup.querySelectorAll(".tb-btn"))f.classList.toggle("active",f===u);const c=A.viewport.materialPreset==="draft";b.draftLegend.classList.toggle("hidden",!c),Vs(),_t(!1)}),b.pullAxisGroup.addEventListener("click",l=>{const u=l.target.closest("[data-pull]");if(!u)return;hi(u.dataset.pull);const{geometry:c,scale:f}=Ws();c&&(Id(c,f),Xs(c,f))}),b.toggleWireframe.addEventListener("click",()=>{A.viewport.wireframe=!A.viewport.wireframe,b.toggleWireframe.classList.toggle("active",A.viewport.wireframe),_t(!1)}),b.toggleParting.addEventListener("click",()=>{A.viewport.showPartingPlane=!A.viewport.showPartingPlane,b.toggleParting.classList.toggle("active",A.viewport.showPartingPlane),xn.visible=A.viewport.showPartingPlane}),b.toggleFlask.addEventListener("click",()=>{A.flask.showFlask=!A.flask.showFlask,b.toggleFlask.classList.toggle("active",A.flask.showFlask),ai.visible=A.flask.showFlask}),b.toggleGrid.addEventListener("click",()=>{A.viewport.showGrid=!A.viewport.showGrid,b.toggleGrid.classList.toggle("active",A.viewport.showGrid),dl.visible=A.viewport.showGrid}),b.cameraGroup.addEventListener("click",l=>{const u=l.target.closest("[data-cam]");u&&os(u.dataset.cam)})}async function S_(){const i=window.location.hostname;if(!(i!=="127.0.0.1"&&i!=="localhost"))try{const e=await fetch("/api/preloaded");if(!e.ok)return;const t=await e.json();if(!Array.isArray(t)||t.length===0)return;for(const n of t){const s=await fetch(`/api/preloaded/${n.index}`);if(!s.ok)continue;const r=await s.arrayBuffer();qr(n.name,r,r.byteLength)}A.viewer.files.length>0&&Ri("viewer")}catch{}}function xl(){const i=b.viewport.clientWidth,e=b.viewport.clientHeight;i===0||e===0||(Ft.aspect=i/e,Ft.updateProjectionMatrix(),Zt.setSize(i,e,!0),Vs())}const b_=new ResizeObserver(xl);b_.observe(b.viewport);function Nd(){requestAnimationFrame(Nd),Qe.update(),Zt.render(mi,Ft)}M_();Oo();Ii();xl();gt(!0);Nd();S_();
