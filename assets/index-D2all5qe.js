(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rc="181",$n={ROTATE:0,DOLLY:1,PAN:2},ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hd=0,Wc=1,ud=2,Ou=1,zu=2,jn=3,_i=0,Ze=1,Qe=2,On=0,Ms=1,el=2,Xc=3,qc=4,fd=5,Li=100,dd=101,pd=102,md=103,xd=104,gd=200,_d=201,vd=202,bd=203,nl=204,il=205,yd=206,Md=207,Sd=208,wd=209,Ed=210,Td=211,Ad=212,Cd=213,Rd=214,sl=0,rl=1,ol=2,Es=3,al=4,ll=5,cl=6,hl=7,Bu=0,Pd=1,Dd=2,gi=0,ku=1,Vu=2,Hu=3,oc=4,Gu=5,Wu=6,Xu=7,qu=300,Ts=301,As=302,ul=303,fl=304,zo=306,rr=1e3,Kn=1001,dl=1002,nn=1003,Ld=1004,Er=1005,fn=1006,ia=1007,fi=1008,Bn=1009,Yu=1010,ju=1011,or=1012,ac=1013,Vi=1014,Nn=1015,zn=1016,lc=1017,cc=1018,ar=1020,Zu=35902,Ku=35899,Ju=1021,$u=1022,xn=1023,lr=1026,cr=1027,hc=1028,uc=1029,fc=1030,dc=1031,pc=1033,ho=33776,uo=33777,fo=33778,po=33779,pl=35840,ml=35841,xl=35842,gl=35843,_l=36196,vl=37492,bl=37496,yl=37808,Ml=37809,Sl=37810,wl=37811,El=37812,Tl=37813,Al=37814,Cl=37815,Rl=37816,Pl=37817,Dl=37818,Ll=37819,Il=37820,Ul=37821,Nl=36492,Fl=36494,Ol=36495,zl=36283,Bl=36284,kl=36285,Vl=36286,Id=3200,Ud=3201,Qu=0,Nd=1,Un="",Ve="srgb",Cs="srgb-linear",yo="linear",ue="srgb",$i=7680,Yc=519,Fd=512,Od=513,zd=514,tf=515,Bd=516,kd=517,Vd=518,Hd=519,jc=35044,Gd=35048,Zc="300 es",Fn=2e3,Mo=2001;function ef(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){const i=hr("canvas");return i.style.display="block",i}const Kc={};function Jc(...i){const t="THREE."+i.shift();console.log(t,...i)}function Zt(...i){const t="THREE."+i.shift();console.warn(t,...i)}function Me(...i){const t="THREE."+i.shift();console.error(t,...i)}function ur(...i){const t=i.join(" ");t in Kc||(Kc[t]=!0,Zt(...i))}function Xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}class Wi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $c=1234567;const $s=Math.PI/180,fr=180/Math.PI;function Xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function mc(i,t){return(i%t+t)%t}function qd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yd(i,t,e){return i!==t?(e-i)/(t-i):0}function Qs(i,t,e){return(1-e)*i+e*t}function jd(i,t,e,n){return Qs(i,t,1-Math.exp(-e*n))}function Zd(i,t=1){return t-Math.abs(mc(i,t*2)-t)}function Kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $d(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qd(i,t){return i+Math.random()*(t-i)}function tp(i){return i*(.5-Math.random())}function ep(i){i!==void 0&&($c=i);let t=$c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function np(i){return i*$s}function ip(i){return i*fr}function sp(i){return(i&i-1)===0&&i!==0}function rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function op(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ap(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _s(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const $t={DEG2RAD:$s,RAD2DEG:fr,generateUUID:Xi,clamp:Jt,euclideanModulo:mc,mapLinear:qd,inverseLerp:Yd,lerp:Qs,damp:jd,pingpong:Zd,smoothstep:Kd,smootherstep:Jd,randInt:$d,randFloat:Qd,randFloatSpread:tp,seededRandom:ep,degToRad:np,radToDeg:ip,isPowerOfTwo:sp,ceilPowerOfTwo:rp,floorPowerOfTwo:op,setQuaternionFromProperEuler:ap,normalize:qe,denormalize:_s};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],g=r[o+3];if(a<=0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a>=1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(f!==g||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*g;m<0&&(u=-u,d=-d,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){const v=Math.acos(m),_=Math.sin(v);x=Math.sin(x*v)/_,a=Math.sin(a*v)/_,l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+g*a}else{l=l*x+u*a,c=c*x+d*a,h=h*x+p*a,f=f*x+g*a;const v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){const d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new C,Qc=new vn;class ee{constructor(t,e,n,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],g=s[0],m=s[3],x=s[6],v=s[1],_=s[4],M=s[7],S=s[2],y=s[5],E=s[8];return r[0]=o*g+a*v+l*S,r[3]=o*m+a*_+l*y,r[6]=o*x+a*M+l*E,r[1]=c*g+h*v+f*S,r[4]=c*m+h*_+f*y,r[7]=c*x+h*M+f*E,r[2]=u*g+d*v+p*S,r[5]=u*m+d*_+p*y,r[8]=u*x+d*M+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ra.makeScale(t,e)),this}rotate(t){return this.premultiply(ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ra=new ee,th=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){const i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ur("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ur("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:yo,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}const oe=lp();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class cp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qi===void 0&&(Qi=hr("canvas")),Qi.width=t.width,Qi.height=t.height;const s=Qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=hr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hp=0;class xc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oa(s[o].image)):r.push(oa(s[o]))}else r=oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let up=0;const aa=new C;class He extends Wi{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Kn,s=Kn,r=fn,o=fi,a=xn,l=Bn,c=He.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Xi(),this.name="",this.source=new xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=qu;He.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,M=(d+1)/2,S=(x+1)/2,y=(h+u)/4,E=(f+g)/4,A=(p+m)/4;return _>M&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=y/n,r=E/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=A/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-g)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fp extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new He(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new xc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends fp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nf extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cn{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Ar.subVectors(this.max,zs),ts.subVectors(t.a,zs),es.subVectors(t.b,zs),ns.subVectors(t.c,zs),ri.subVectors(es,ts),oi.subVectors(ns,es),Ti.subVectors(ts,ns);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-Ti.z,Ti.y,ri.z,0,-ri.x,oi.z,0,-oi.x,Ti.z,0,-Ti.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-Ti.y,Ti.x,0];return!la(e,ts,es,ns,Ar)||(e=[1,0,0,0,1,0,0,0,1],!la(e,ts,es,ns,Ar))?!1:(Cr.crossVectors(ri,oi),e=[Cr.x,Cr.y,Cr.z],la(e,ts,es,ns,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Hn=[new C,new C,new C,new C,new C,new C,new C,new C],Mn=new C,Tr=new Cn,ts=new C,es=new C,ns=new C,ri=new C,oi=new C,Ti=new C,zs=new C,Ar=new C,Cr=new C,Ai=new C;function la(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ai.fromArray(i,r);const a=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const pp=new Cn,Bs=new C,ca=new C;class qi{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(ca)),this.expandByPoint(Bs.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Gn=new C,ha=new C,Rr=new C,ai=new C,ua=new C,Pr=new C,fa=new C;class br{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ha.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(ha);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Rr),a=ai.dot(this.direction),l=-ai.dot(Rr),c=ai.lengthSq(),h=Math.abs(1-o*o);let f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){const g=1/h;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ha).addScaledVector(Rr,u),d}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){ua.subVectors(e,t),Pr.subVectors(n,t),fa.crossVectors(ua,Pr);let o=this.direction.dot(fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ai.subVectors(this.origin,t);const l=a*this.direction.dot(Pr.crossVectors(ai,Pr));if(l<0)return null;const c=a*this.direction.dot(ua.cross(ai));if(c<0||l+c>o)return null;const h=-a*ai.dot(fa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,g,m){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,g,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,g,m){const x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),o=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,d=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u+g*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u-g*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,d=o*f,p=a*h,g=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=g-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-g*f}else if(t.order==="XZY"){const u=o*l,d=o*c,p=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mp,t,xp)}lookAt(t,e,n){const s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),li.crossVectors(n,an),li.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),li.crossVectors(n,an)),li.normalize(),Dr.crossVectors(an,li),s[0]=li.x,s[4]=Dr.x,s[8]=an.x,s[1]=li.y,s[5]=Dr.y,s[9]=an.y,s[2]=li.z,s[6]=Dr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],g=n[6],m=n[10],x=n[14],v=n[3],_=n[7],M=n[11],S=n[15],y=s[0],E=s[4],A=s[8],b=s[12],w=s[1],R=s[5],O=s[9],U=s[13],I=s[2],D=s[6],z=s[10],G=s[14],F=s[3],V=s[7],k=s[11],q=s[15];return r[0]=o*y+a*w+l*I+c*F,r[4]=o*E+a*R+l*D+c*V,r[8]=o*A+a*O+l*z+c*k,r[12]=o*b+a*U+l*G+c*q,r[1]=h*y+f*w+u*I+d*F,r[5]=h*E+f*R+u*D+d*V,r[9]=h*A+f*O+u*z+d*k,r[13]=h*b+f*U+u*G+d*q,r[2]=p*y+g*w+m*I+x*F,r[6]=p*E+g*R+m*D+x*V,r[10]=p*A+g*O+m*z+x*k,r[14]=p*b+g*U+m*G+x*q,r[3]=v*y+_*w+M*I+S*F,r[7]=v*E+_*R+M*D+S*V,r[11]=v*A+_*O+M*z+S*k,r[15]=v*b+_*U+M*G+S*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],g=t[7],m=t[11],x=t[15];return p*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+g*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+x*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],g=t[13],m=t[14],x=t[15],v=f*m*c-g*u*c+g*l*d-a*m*d-f*l*x+a*u*x,_=p*u*c-h*m*c-p*l*d+o*m*d+h*l*x-o*u*x,M=h*g*c-p*f*c+p*a*d-o*g*d-h*a*x+o*f*x,S=p*f*l-h*g*l-p*a*u+o*g*u+h*a*m-o*f*m,y=e*v+n*_+s*M+r*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return t[0]=v*E,t[1]=(g*u*r-f*m*r-g*s*d+n*m*d+f*s*x-n*u*x)*E,t[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*x+n*l*x)*E,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*E,t[4]=_*E,t[5]=(h*m*r-p*u*r+p*s*d-e*m*d-h*s*x+e*u*x)*E,t[6]=(p*l*r-o*m*r-p*s*c+e*m*c+o*s*x-e*l*x)*E,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*E,t[8]=M*E,t[9]=(p*f*r-h*g*r-p*n*d+e*g*d+h*n*x-e*f*x)*E,t[10]=(o*g*r-p*a*r+p*n*c-e*g*c-o*n*x+e*a*x)*E,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*E,t[12]=S*E,t[13]=(h*g*s-p*f*s+p*n*u-e*g*u-h*n*m+e*f*m)*E,t[14]=(p*a*s-o*g*s-p*n*l+e*g*l+o*n*m-e*a*m)*E,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,g=o*h,m=o*f,x=a*f,v=l*c,_=l*h,M=l*f,S=n.x,y=n.y,E=n.z;return s[0]=(1-(g+x))*S,s[1]=(d+M)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(u+x))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+_)*E,s[9]=(m-v)*E,s[10]=(1-(u+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=is.set(s[0],s[1],s[2]).length();const o=is.set(s[4],s[5],s[6]).length(),a=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);const c=1/r,h=1/o,f=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,e.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Fn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===Fn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Mo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===Fn)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===Mo)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const is=new C,Sn=new ne,mp=new C(0,0,0),xp=new C(1,1,1),li=new C,Dr=new C,an=new C,nh=new ne,ih=new vn;class Pn{constructor(t=0,e=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class gc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gp=0;const sh=new C,ss=new vn,Wn=new ne,Lr=new C,ks=new C,_p=new C,vp=new vn,rh=new C(1,0,0),oh=new C(0,1,0),ah=new C(0,0,1),lh={type:"added"},bp={type:"removed"},rs={type:"childadded",child:null},da={type:"childremoved",child:null};class Ce extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new C,e=new Pn,n=new vn,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new ee}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(ks,Lr,this.up):Wn.lookAt(Lr,ks,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Wn),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),rs.child=t,this.dispatchEvent(rs),rs.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),da.child=t,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,_p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new C(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new C,Xn=new C,pa=new C,qn=new C,os=new C,as=new C,ch=new C,ma=new C,xa=new C,ga=new C,_a=new he,va=new he,ba=new he;class mn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Xn.subVectors(n,e),pa.subVectors(t,e);const o=wn.dot(wn),a=wn.dot(Xn),l=wn.dot(pa),c=Xn.dot(Xn),h=Xn.dot(pa),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return _a.setScalar(0),va.setScalar(0),ba.setScalar(0),_a.fromBufferAttribute(t,e),va.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_a,r.x),o.addScaledVector(va,r.y),o.addScaledVector(ba,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Xn.subVectors(t,e),wn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),wn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;os.subVectors(s,n),as.subVectors(r,n),ma.subVectors(t,n);const l=os.dot(ma),c=as.dot(ma);if(l<=0&&c<=0)return e.copy(n);xa.subVectors(t,s);const h=os.dot(xa),f=as.dot(xa);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(os,o);ga.subVectors(t,r);const d=os.dot(ga),p=as.dot(ga);if(p>=0&&d<=p)return e.copy(r);const g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(as,a);const m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return ch.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(ch,a);const x=1/(m+g+u);return o=g*x,a=u*x,e.copy(n).addScaledVector(os,o).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=mc(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ya(o,r,t+1/3),this.g=ya(o,r,t),this.b=ya(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return oe.workingToColorSpace(Be.copy(this),t),Math.round(Jt(Be.r*255,0,255))*65536+Math.round(Jt(Be.g*255,0,255))*256+Math.round(Jt(Be.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ve){oe.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Ir);const n=Qs(ci.h,Ir.h,e),s=Qs(ci.s,Ir.s,e),r=Qs(ci.l,Ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new It;It.NAMES=sf;let yp=0;class Yi extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Ms,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class _c extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new C,Ur=new ct;let Mp=0;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_s(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_s(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_s(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jc&&(t.usage=this.usage),t}}class rf extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class of extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Rt extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Sp=0;const pn=new ne,Ma=new Ce,ls=new C,ln=new Cn,Vs=new Cn,Ie=new C;class ie extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ef(t)?of:rf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Ma.lookAt(t),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(ln.min,Vs.min),ln.expandByPoint(Ie),Ie.addVectors(ln.max,Vs.max),ln.expandByPoint(Ie)):(ln.expandByPoint(Vs.min),ln.expandByPoint(Vs.max))}ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(ls.fromBufferAttribute(t,c),Ie.add(ls)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new C,l[A]=new C;const c=new C,h=new C,f=new C,u=new ct,d=new ct,p=new ct,g=new C,m=new C;function x(A,b,w){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,w),u.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,w),h.sub(c),f.sub(c),d.sub(u),p.sub(u);const R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[A].add(g),a[b].add(g),a[w].add(g),l[A].add(m),l[b].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,b=v.length;A<b;++A){const w=v[A],R=w.start,O=w.count;for(let U=R,I=R+O;U<I;U+=3)x(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const _=new C,M=new C,S=new C,y=new C;function E(A){S.fromBufferAttribute(s,A),y.copy(S);const b=a[A];_.copy(b),_.sub(S.multiplyScalar(S.dot(b))).normalize(),M.crossVectors(y,b);const R=M.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,b=v.length;A<b;++A){const w=v[A],R=w.start,O=w.count;for(let U=R,I=R+O;U<I;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,f=new C;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let d=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let x=0;x<h;x++)u[p++]=c[d++]}return new Oe(u,h,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ie,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hh=new ne,Ci=new br,Nr=new qi,uh=new C,Fr=new C,Or=new C,zr=new C,Sa=new C,Br=new C,fh=new C,kr=new C;class Te extends Ce{constructor(t=new ie,e=new _c){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Sa.fromBufferAttribute(f,t),o?Br.addScaledVector(Sa,h):Br.addScaledVector(Sa.sub(e),h))}e.add(Br)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ci.copy(t.ray).recast(t.near),!(Nr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Nr,uh)===null||Ci.origin.distanceToSquared(uh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),Ci.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){const m=u[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){const y=a.getX(M),E=a.getX(M+1),A=a.getX(M+2);s=Vr(this,x,t,n,c,h,f,y,E,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){const v=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);s=Vr(this,o,t,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=u.length;p<g;p++){const m=u[p],x=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,S=_;M<S;M+=3){const y=M,E=M+1,A=M+2;s=Vr(this,x,t,n,c,h,f,y,E,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,x=g;m<x;m+=3){const v=m,_=m+1,M=m+2;s=Vr(this,o,t,n,c,h,f,v,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function wp(i,t,e,n,s,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===_i,a),l===null)return null;kr.copy(a),kr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(kr);return c<e.near||c>e.far?null:{distance:c,point:kr.clone(),object:i}}function Vr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Fr),i.getVertexPosition(l,Or),i.getVertexPosition(c,zr);const h=wp(i,t,e,n,Fr,Or,zr,fh);if(h){const f=new C;mn.getBarycoord(fh,Fr,Or,zr,f),s&&(h.uv=mn.getInterpolatedAttribute(s,a,l,c,f,new ct)),r&&(h.uv1=mn.getInterpolatedAttribute(r,a,l,c,f,new ct)),o&&(h.normal=mn.getInterpolatedAttribute(o,a,l,c,f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new C,materialIndex:0};mn.getNormal(Fr,Or,zr,u.normal),h.face=u,h.barycoord=f}return h}class tn extends ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(f,2));function p(g,m,x,v,_,M,S,y,E,A,b){const w=M/E,R=S/A,O=M/2,U=S/2,I=y/2,D=E+1,z=A+1;let G=0,F=0;const V=new C;for(let k=0;k<z;k++){const q=k*R-U;for(let lt=0;lt<D;lt++){const it=lt*w-O;V[g]=it*v,V[m]=q*_,V[x]=I,c.push(V.x,V.y,V.z),V[g]=0,V[m]=0,V[x]=y>0?1:-1,h.push(V.x,V.y,V.z),f.push(lt/E),f.push(1-k/A),G+=1}}for(let k=0;k<A;k++)for(let q=0;q<E;q++){const lt=u+q+D*k,it=u+q+D*(k+1),gt=u+(q+1)+D*(k+1),vt=u+(q+1)+D*k;l.push(lt,it,vt),l.push(it,gt,vt),F+=6}a.addGroup(d,F,b),d+=F,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){const t={};for(let e=0;e<i.length;e++){const n=Rs(i[e]);for(const s in n)t[s]=n[s]}return t}function Ep(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function af(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const dr={clone:Rs,merge:Ye};var Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class lf extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new C,dh=new ct,ph=new ct;class hn extends lf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,dh,ph),e.subVectors(ph,dh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cs=-90,hs=1;class Cp extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(cs,hs,t,e);s.layers=this.layers,this.add(s);const r=new hn(cs,hs,t,e);r.layers=this.layers,this.add(r);const o=new hn(cs,hs,t,e);o.layers=this.layers,this.add(o);const a=new hn(cs,hs,t,e);a.layers=this.layers,this.add(a);const l=new hn(cs,hs,t,e);l.layers=this.layers,this.add(l);const c=new hn(cs,hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class cf extends He{constructor(t=[],e=Ts,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rp extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:On});r.uniforms.tEquirect.value=e;const o=new Te(s,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=fn),new Cp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Jn extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pp={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class vc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new vc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dp extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bo extends He{constructor(t=null,e=1,n=1,s,r,o,a,l,c=nn,h=nn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mh extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const us=new ne,xh=new ne,Hr=[],gh=new Cn,Lp=new ne,Hs=new Te,Gs=new qi;class hf extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),gh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(gh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Gs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),xh.multiplyMatrices(n,us),Hs.matrixWorld=xh,Hs.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){const l=Hr[o];l.instanceId=r,l.object=this,e.push(l)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(s*this.count),s,this.count,hc,Nn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ea=new C,Ip=new C,Up=new ee;class Zn{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ea.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ea),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Up.getNormalMatrix(t),s=this.coplanarPoint(Ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new qi,Np=new ct(.5,.5),Gr=new C;class bc{constructor(t=new Zn,e=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],g=r[9],m=r[10],x=r[11],v=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,x-p,S-v).normalize(),s[1].setComponents(c+o,d+h,x+p,S+v).normalize(),s[2].setComponents(c+a,d+f,x+g,S+_).normalize(),s[3].setComponents(c-a,d-f,x-g,S-_).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,x-m,S-M).normalize();else if(s[4].setComponents(c-l,d-u,x-m,S-M).normalize(),e===Fn)s[5].setComponents(c+l,d+u,x+m,S+M).normalize();else if(e===Mo)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=Np.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ko extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const So=new C,wo=new C,_h=new ne,Ws=new br,Wr=new qi,Ta=new C,vh=new C;class uf extends Ce{constructor(t=new ie,e=new ko){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)So.fromBufferAttribute(e,s-1),wo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=So.distanceTo(wo);t.setAttribute("lineDistance",new Rt(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,t.ray.intersectsSphere(Wr)===!1)return;_h.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(_h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){const x=h.getX(g),v=h.getX(g+1),_=Xr(this,t,Ws,l,x,v,g);_&&e.push(_)}if(this.isLineLoop){const g=h.getX(p-1),m=h.getX(d),x=Xr(this,t,Ws,l,g,m,p-1);x&&e.push(x)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,m=p-1;g<m;g+=c){const x=Xr(this,t,Ws,l,g,g+1,g);x&&e.push(x)}if(this.isLineLoop){const g=Xr(this,t,Ws,l,p-1,d,p-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xr(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(So.fromBufferAttribute(a,s),wo.fromBufferAttribute(a,r),e.distanceSqToSegment(So,wo,Ta,vh)>n)return;Ta.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ta);if(!(c<t.near||c>t.far))return{distance:c,point:vh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const bh=new C,yh=new C;class yc extends uf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bh.fromBufferAttribute(e,s),yh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bh.distanceTo(yh);t.setAttribute("lineDistance",new Rt(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Fp extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Mh=new ne,Hl=new br,qr=new qi,Yr=new C;class Op extends Ce{constructor(t=new ie,e=new Fp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;Mh.copy(s).invert(),Hl.copy(t.ray).applyMatrix4(Mh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,g=d;p<g;p++){const m=c.getX(p);Yr.fromBufferAttribute(f,m),Sh(Yr,m,l,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,g=d;p<g;p++)Yr.fromBufferAttribute(f,p),Sh(Yr,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Sh(i,t,e,n,s,r,o){const a=Hl.distanceSqToPoint(i);if(a<e){const l=new C;Hl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ff extends He{constructor(t,e,n=Vi,s,r,o,a=nn,l=nn,c,h=lr,f=1){if(h!==lr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class df extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class zi extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new C,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ni extends ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const g=[],m=n/2;let x=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function v(){const M=new C,S=new C;let y=0;const E=(e-t)/n;for(let A=0;A<=r;A++){const b=[],w=A/r,R=w*(e-t)+t;for(let O=0;O<=s;O++){const U=O/s,I=U*l+a,D=Math.sin(I),z=Math.cos(I);S.x=R*D,S.y=-w*n+m,S.z=R*z,f.push(S.x,S.y,S.z),M.set(D,E,z).normalize(),u.push(M.x,M.y,M.z),d.push(U,1-w),b.push(p++)}g.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){const w=g[b][A],R=g[b+1][A],O=g[b+1][A+1],U=g[b][A+1];(t>0||b!==0)&&(h.push(w,R,U),y+=3),(e>0||b!==r-1)&&(h.push(R,O,U),y+=3)}c.addGroup(x,y,0),x+=y}function _(M){const S=p,y=new ct,E=new C;let A=0;const b=M===!0?t:e,w=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*w,0),u.push(0,w,0),d.push(.5,.5),p++;const R=p;for(let O=0;O<=s;O++){const I=O/s*l+a,D=Math.cos(I),z=Math.sin(I);E.x=b*z,E.y=m*w,E.z=b*D,f.push(E.x,E.y,E.z),u.push(0,w,0),y.x=D*.5+.5,y.y=z*.5*w+.5,d.push(y.x,y.y),p++}for(let O=0;O<s;O++){const U=S+O,I=R+O;M===!0?h.push(I,I+1,U):h.push(I+1,I,U),A+=3}c.addGroup(x,A,M===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ji extends ni{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mc extends ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const _=new C,M=new C,S=new C;for(let y=0;y<e.length;y+=3)d(e[y+0],_),d(e[y+1],M),d(e[y+2],S),l(_,M,S,v)}function l(v,_,M,S){const y=S+1,E=[];for(let A=0;A<=y;A++){E[A]=[];const b=v.clone().lerp(M,A/y),w=_.clone().lerp(M,A/y),R=y-A;for(let O=0;O<=R;O++)O===0&&A===y?E[A][O]=b:E[A][O]=b.clone().lerp(w,O/R)}for(let A=0;A<y;A++)for(let b=0;b<2*(y-A)-1;b++){const w=Math.floor(b/2);b%2===0?(u(E[A][w+1]),u(E[A+1][w]),u(E[A][w])):(u(E[A][w+1]),u(E[A+1][w+1]),u(E[A+1][w]))}}function c(v){const _=new C;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){const v=new C;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];const M=m(v)/2/Math.PI+.5,S=x(v)/Math.PI+.5;o.push(M,1-S)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){const _=o[v+0],M=o[v+2],S=o[v+4],y=Math.max(_,M,S),E=Math.min(_,M,S);y>.9&&E<.1&&(_<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,_){const M=v*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){const v=new C,_=new C,M=new C,S=new C,y=new ct,E=new ct,A=new ct;for(let b=0,w=0;b<r.length;b+=9,w+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),y.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),S.copy(v).add(_).add(M).divideScalar(3);const R=m(S);g(y,w+0,v,R),g(E,w+2,_,R),g(A,w+4,M,R)}}function g(v,_,M,S){S<0&&v.x===1&&(o[_]=v.x-1),M.x===0&&M.z===0&&(o[_]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mc(t.vertices,t.indices,t.radius,t.details)}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,s=[],r=[],o=[],a=new C,l=new ne;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sc extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zp extends Sc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function wc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const jr=new C,Aa=new wc,Ca=new wc,Ra=new wc;class Vo extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jr.subVectors(s[0],s[1]).add(s[0]),c=jr);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Aa.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,g,m),Ca.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,g,m),Ra.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ca.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ra.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Aa.calc(l),Ca.calc(l),Ra.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Bp(i,t){const e=1-i;return e*e*t}function kp(i,t){return 2*(1-i)*i*t}function Vp(i,t){return i*i*t}function tr(i,t,e,n){return Bp(i,t)+kp(i,e)+Vp(i,n)}function Hp(i,t){const e=1-i;return e*e*e*t}function Gp(i,t){const e=1-i;return 3*e*e*i*t}function Wp(i,t){return 3*(1-i)*i*i*t}function Xp(i,t){return i*i*i*t}function er(i,t,e,n,s){return Hp(i,t)+Gp(i,e)+Wp(i,n)+Xp(i,s)}class pf extends Vn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qp extends Vn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(er(t,s.x,r.x,o.x,a.x),er(t,s.y,r.y,o.y,a.y),er(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mf extends Vn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yp extends Vn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xf extends Vn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gf extends Vn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(tr(t,s.x,r.x,o.x),tr(t,s.y,r.y,o.y),tr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _f extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(wh(a,l.x,c.x,h.x,f.x),wh(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Eo=Object.freeze({__proto__:null,ArcCurve:zp,CatmullRomCurve3:Vo,CubicBezierCurve:pf,CubicBezierCurve3:qp,EllipseCurve:Sc,LineCurve:mf,LineCurve3:Yp,QuadraticBezierCurve:xf,QuadraticBezierCurve3:gf,SplineCurve:_f});class jp extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Eo[s.type]().fromJSON(s))}return this}}class Eh extends jp{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new mf(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new xf(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new pf(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _f(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Sc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class yi extends Eh{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Eh().fromJSON(s))}return this}}function Zp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=vf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=t0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){const d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return pr(r,o,e,a,l,c,0),o}function vf(i,t,e,n,s){let r;if(s===u0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Th(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Th(o/n|0,i[o],i[o+1],r);return r&&Ps(r,r.next)&&(xr(r),r=r.next),r}function Hi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ps(e,e.next)||Se(e.prev,e,e.next)===0)){if(xr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&r0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Jp(i,n,s,r):Kp(i)){t.push(l.i,i.i,c.i),xr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$p(Hi(i),t),pr(i,t,e,n,s,r,2)):o===2&&Qp(i,t,e,n,s,r):pr(Hi(i),t,e,n,s,r,1);break}}}function Kp(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Zs(s,a,r,l,o,c,p.x,p.y)&&Se(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Jp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),g=Math.max(a,l,c),m=Math.max(h,f,u),x=Gl(d,p,t,e,n),v=Gl(g,m,t,e,n);let _=i.prevZ,M=i.nextZ;for(;_&&_.z>=x&&M&&M.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Zs(a,h,l,f,c,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Zs(a,h,l,f,c,u,M.x,M.y)&&Se(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=x;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&Zs(a,h,l,f,c,u,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Zs(a,h,l,f,c,u,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $p(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ps(n,s)&&yf(n,e,e.next,s)&&mr(n,s)&&mr(s,n)&&(t.push(n.i,e.i,s.i),xr(e),xr(e.next),e=i=s),e=e.next}while(e!==i);return Hi(e)}function Qp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&l0(o,a)){let l=Mf(o,a);o=Hi(o,o.next),l=Hi(l,l.next),pr(o,t,e,n,s,r,0),pr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function t0(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=vf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(a0(c))}s.sort(e0);for(let r=0;r<s.length;r++)e=n0(s[r],e);return e}function e0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function n0(i,t){const e=i0(i,t);if(!e)return t;const n=Mf(e,i);return Hi(n,n.next),Hi(e,e.next)}function i0(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ps(i,e))return e;do{if(Ps(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&bf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);mr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&s0(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function s0(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function r0(i,t,e,n){let s=i;do s.z===0&&(s.z=Gl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,o0(s)}function o0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Gl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function a0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&bf(i,t,e,n,s,r,o,a)}function l0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!c0(i,t)&&(mr(i,t)&&mr(t,i)&&h0(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Ps(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ps(i,t){return i.x===t.x&&i.y===t.y}function yf(i,t,e,n){const s=Kr(Se(i,t,e)),r=Kr(Se(i,t,n)),o=Kr(Se(e,n,i)),a=Kr(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&Zr(i,e,t)||r===0&&Zr(i,n,t)||o===0&&Zr(e,i,n)||a===0&&Zr(e,t,n))}function Zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Kr(i){return i>0?1:i<0?-1:0}function c0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function mr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function h0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mf(i,t){const e=Wl(i.i,i.x,i.y),n=Wl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Th(i,t,e,n){const s=Wl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class f0{static triangulate(t,e,n=2){return Zp(t,e,n)}}class en{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return en.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ah(t),Ch(n,t);let o=t.length;e.forEach(Ah);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ch(n,e[l]);const a=f0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Ah(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Us extends ie{constructor(t=new yi([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:d0;let _,M=!1,S,y,E,A;x&&(_=x.getSpacedPoints(h),M=!0,u=!1,S=x.computeFrenetFrames(h,!1),y=new C,E=new C,A=new C),u||(m=0,d=0,p=0,g=0);const b=a.extractPoints(c);let w=b.shape;const R=b.holes;if(!en.isClockWise(w)){w=w.reverse();for(let et=0,L=R.length;et<L;et++){const ot=R[et];en.isClockWise(ot)&&(R[et]=ot.reverse())}}function U(et){const ot=10000000000000001e-36;let st=et[0];for(let rt=1;rt<=et.length;rt++){const at=rt%et.length,St=et[at],Mt=St.x-st.x,Lt=St.y-st.y,N=Mt*Mt+Lt*Lt,T=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(st.x),Math.abs(st.y)),Z=ot*T*T;if(N<=Z){et.splice(at,1),rt--;continue}st=St}}U(w),R.forEach(U);const I=R.length,D=w;for(let et=0;et<I;et++){const L=R[et];w=w.concat(L)}function z(et,L,ot){return L||Me("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(L,ot)}const G=w.length;function F(et,L,ot){let st,rt,at;const St=et.x-L.x,Mt=et.y-L.y,Lt=ot.x-et.x,N=ot.y-et.y,T=St*St+Mt*Mt,Z=St*N-Mt*Lt;if(Math.abs(Z)>Number.EPSILON){const nt=Math.sqrt(T),ft=Math.sqrt(Lt*Lt+N*N),Q=L.x-Mt/nt,kt=L.y+St/nt,Tt=ot.x-N/ft,Ht=ot.y+Lt/ft,Bt=((Tt-Q)*N-(Ht-kt)*Lt)/(St*N-Mt*Lt);st=Q+St*Bt-et.x,rt=kt+Mt*Bt-et.y;const dt=st*st+rt*rt;if(dt<=2)return new ct(st,rt);at=Math.sqrt(dt/2)}else{let nt=!1;St>Number.EPSILON?Lt>Number.EPSILON&&(nt=!0):St<-Number.EPSILON?Lt<-Number.EPSILON&&(nt=!0):Math.sign(Mt)===Math.sign(N)&&(nt=!0),nt?(st=-Mt,rt=St,at=Math.sqrt(T)):(st=St,rt=Mt,at=Math.sqrt(T/2))}return new ct(st/at,rt/at)}const V=[];for(let et=0,L=D.length,ot=L-1,st=et+1;et<L;et++,ot++,st++)ot===L&&(ot=0),st===L&&(st=0),V[et]=F(D[et],D[ot],D[st]);const k=[];let q,lt=V.concat();for(let et=0,L=I;et<L;et++){const ot=R[et];q=[];for(let st=0,rt=ot.length,at=rt-1,St=st+1;st<rt;st++,at++,St++)at===rt&&(at=0),St===rt&&(St=0),q[st]=F(ot[st],ot[at],ot[St]);k.push(q),lt=lt.concat(q)}let it;if(m===0)it=en.triangulateShape(D,R);else{const et=[],L=[];for(let ot=0;ot<m;ot++){const st=ot/m,rt=d*Math.cos(st*Math.PI/2),at=p*Math.sin(st*Math.PI/2)+g;for(let St=0,Mt=D.length;St<Mt;St++){const Lt=z(D[St],V[St],at);tt(Lt.x,Lt.y,-rt),st===0&&et.push(Lt)}for(let St=0,Mt=I;St<Mt;St++){const Lt=R[St];q=k[St];const N=[];for(let T=0,Z=Lt.length;T<Z;T++){const nt=z(Lt[T],q[T],at);tt(nt.x,nt.y,-rt),st===0&&N.push(nt)}st===0&&L.push(N)}}it=en.triangulateShape(et,L)}const gt=it.length,vt=p+g;for(let et=0;et<G;et++){const L=u?z(w[et],lt[et],vt):w[et];M?(E.copy(S.normals[0]).multiplyScalar(L.x),y.copy(S.binormals[0]).multiplyScalar(L.y),A.copy(_[0]).add(E).add(y),tt(A.x,A.y,A.z)):tt(L.x,L.y,0)}for(let et=1;et<=h;et++)for(let L=0;L<G;L++){const ot=u?z(w[L],lt[L],vt):w[L];M?(E.copy(S.normals[et]).multiplyScalar(ot.x),y.copy(S.binormals[et]).multiplyScalar(ot.y),A.copy(_[et]).add(E).add(y),tt(A.x,A.y,A.z)):tt(ot.x,ot.y,f/h*et)}for(let et=m-1;et>=0;et--){const L=et/m,ot=d*Math.cos(L*Math.PI/2),st=p*Math.sin(L*Math.PI/2)+g;for(let rt=0,at=D.length;rt<at;rt++){const St=z(D[rt],V[rt],st);tt(St.x,St.y,f+ot)}for(let rt=0,at=R.length;rt<at;rt++){const St=R[rt];q=k[rt];for(let Mt=0,Lt=St.length;Mt<Lt;Mt++){const N=z(St[Mt],q[Mt],st);M?tt(N.x,N.y+_[h-1].y,_[h-1].x+ot):tt(N.x,N.y,f+ot)}}}W(),X();function W(){const et=s.length/3;if(u){let L=0,ot=G*L;for(let st=0;st<gt;st++){const rt=it[st];ut(rt[2]+ot,rt[1]+ot,rt[0]+ot)}L=h+m*2,ot=G*L;for(let st=0;st<gt;st++){const rt=it[st];ut(rt[0]+ot,rt[1]+ot,rt[2]+ot)}}else{for(let L=0;L<gt;L++){const ot=it[L];ut(ot[2],ot[1],ot[0])}for(let L=0;L<gt;L++){const ot=it[L];ut(ot[0]+G*h,ot[1]+G*h,ot[2]+G*h)}}n.addGroup(et,s.length/3-et,0)}function X(){const et=s.length/3;let L=0;J(D,L),L+=D.length;for(let ot=0,st=R.length;ot<st;ot++){const rt=R[ot];J(rt,L),L+=rt.length}n.addGroup(et,s.length/3-et,1)}function J(et,L){let ot=et.length;for(;--ot>=0;){const st=ot;let rt=ot-1;rt<0&&(rt=et.length-1);for(let at=0,St=h+m*2;at<St;at++){const Mt=G*at,Lt=G*(at+1),N=L+st+Mt,T=L+rt+Mt,Z=L+rt+Lt,nt=L+st+Lt;mt(N,T,Z,nt)}}}function tt(et,L,ot){l.push(et),l.push(L),l.push(ot)}function ut(et,L,ot){Ut(et),Ut(L),Ut(ot);const st=s.length/3,rt=v.generateTopUV(n,s,st-3,st-2,st-1);yt(rt[0]),yt(rt[1]),yt(rt[2])}function mt(et,L,ot,st){Ut(et),Ut(L),Ut(st),Ut(L),Ut(ot),Ut(st);const rt=s.length/3,at=v.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);yt(at[0]),yt(at[1]),yt(at[3]),yt(at[1]),yt(at[2]),yt(at[3])}function Ut(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return p0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Eo[s.type]().fromJSON(s)),new Us(n,t.options)}}const d0={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],g=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-f),new ct(u,1-p),new ct(g,1-x)]:[new ct(a,1-l),new ct(h,1-f),new ct(d,1-p),new ct(m,1-x)]}};function p0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ho extends Mc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ho(t.radius,t.detail)}}class Zi extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],g=[],m=[];for(let x=0;x<h;x++){const v=x*u-o;for(let _=0;_<c;_++){const M=_*f-r;p.push(M,-v,0),g.push(0,0,1),m.push(_/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){const _=v+c*x,M=v+c*(x+1),S=v+1+c*(x+1),y=v+1+c*x;d.push(_,M,y),d.push(M,S,y)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(g,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Go extends ie{constructor(t=new yi([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(o,2));function c(h){const f=s.length/3,u=h.extractPoints(e);let d=u.shape;const p=u.holes;en.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){const v=p[m];en.isClockWise(v)===!0&&(p[m]=v.reverse())}const g=en.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){const v=p[m];d=d.concat(v)}for(let m=0,x=d.length;m<x;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,x=g.length;m<x;m++){const v=g[m],_=v[0]+f,M=v[1]+f,S=v[2]+f;n.push(_,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return m0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Go(n,t.curveSegments)}}function m0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class ii extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new C,u=new C,d=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){const v=[],_=x/n;let M=0;x===0&&o===0?M=.5/e:x===n&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){const y=S/e;f.x=-t*Math.cos(s+y*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+y*r)*Math.sin(o+_*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(y+M,1-_),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){const _=h[x][v+1],M=h[x][v],S=h[x+1][v],y=h[x+1][v+1];(x!==0||o>0)&&d.push(_,M,y),(x!==n-1||l<Math.PI)&&d.push(M,S,y)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(g,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vi extends ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new C,f=new C,u=new C;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const g=p/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const g=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,x=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(g,m,v),o.push(m,x,v)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ec extends ie{constructor(t=new gf(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new ct;let h=new C;const f=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(d,2));function g(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),v(),x()}function m(_){h=t.getPointAt(_/e,h);const M=o.normals[_],S=o.binormals[_];for(let y=0;y<=s;y++){const E=y/s*Math.PI*2,A=Math.sin(E),b=-Math.cos(E);l.x=b*M.x+A*S.x,l.y=b*M.y+A*S.y,l.z=b*M.z+A*S.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let _=1;_<=e;_++)for(let M=1;M<=s;M++){const S=(s+1)*(_-1)+(M-1),y=(s+1)*_+(M-1),E=(s+1)*_+M,A=(s+1)*(_-1)+M;p.push(S,y,A),p.push(y,E,A)}}function v(){for(let _=0;_<=e;_++)for(let M=0;M<=s;M++)c.x=_/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ec(new Eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class x0 extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fe extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class g0 extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _0 extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Pa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class v0{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const b0=new v0;class Tc{constructor(t){this.manager=t!==void 0?t:b0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";const fs=new WeakMap;class y0 extends Tc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Pa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=fs.get(o);f===void 0&&(f=[],fs.set(o,f)),f.push({onLoad:e,onError:s})}return o}const a=hr("img");function l(){h(),e&&e(this);const f=fs.get(this)||[];for(let u=0;u<f.length;u++){const d=f[u];d.onLoad&&d.onLoad(this)}fs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Pa.remove(`image:${t}`);const u=fs.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onError&&p.onError(f)}fs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Sf extends Tc{constructor(t){super(t)}load(t,e,n,s){const r=new He,o=new y0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ac extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class M0 extends Ac{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Da=new ne,Rh=new C,Ph=new C;class wf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ph),e.updateMatrixWorld(),Da.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Da,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Dh=new ne,Xs=new C,La=new C;class S0 extends wf{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),La.copy(n.position),La.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(La),n.updateMatrixWorld(),s.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh,n.coordinateSystem,n.reversedDepth)}}class Wo extends Ac{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new S0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xo extends lf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class w0 extends wf{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lh extends Ac{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new w0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class E0 extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class T0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Ih=new ne;class qo{constructor(t,e,n=0,s=1/0){this.ray=new br(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ih.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(t,e=!0,n=[]){return Xl(t,this,n,e),n.sort(Uh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xl(t[s],this,n,e);return n.sort(Uh),n}}function Uh(i,t){return i.distance-t.distance}function Xl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],t,e,!0)}}class ql{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Nh=new C,Jr=new C,ds=new C,ps=new C,Ia=new C,A0=new C,C0=new C;class R0{constructor(t=new C,e=new C){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Nh.subVectors(t,this.start),Jr.subVectors(this.end,this.start);const n=Jr.dot(Jr);let r=Jr.dot(Nh)/n;return e&&(r=Jt(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=A0,n=C0){const s=10000000000000001e-32;let r,o;const a=this.start,l=t.start,c=this.end,h=t.end;ds.subVectors(c,a),ps.subVectors(h,l),Ia.subVectors(a,l);const f=ds.dot(ds),u=ps.dot(ps),d=ps.dot(Ia);if(f<=s&&u<=s)return e.copy(a),n.copy(l),e.sub(n),e.dot(e);if(f<=s)r=0,o=d/u,o=Jt(o,0,1);else{const p=ds.dot(Ia);if(u<=s)o=0,r=Jt(-p/f,0,1);else{const g=ds.dot(ps),m=f*u-g*g;m!==0?r=Jt((g*d-p*u)/m,0,1):r=0,o=(g*r+d)/u,o<0?(o=0,r=Jt(-p/f,0,1)):o>1&&(o=1,r=Jt((g-p)/f,0,1))}}return e.copy(a).add(ds.multiplyScalar(r)),n.copy(l).add(ps.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class P0 extends Wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){Zt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Fh(i,t,e,n){const s=D0(n);switch(e){case Ju:return i*t;case hc:return i*t/s.components*s.byteLength;case uc:return i*t/s.components*s.byteLength;case fc:return i*t*2/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case $u:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case pc:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:case gl:return Math.max(i,16)*Math.max(t,8)/4;case pl:case xl:return Math.max(i,8)*Math.max(t,8)/2;case _l:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nl:case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D0(i){switch(i){case Bn:case Yu:return{byteLength:1,components:1};case or:case ju:case zn:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case Vi:case ac:case Nn:return{byteLength:4,components:1};case Zu:case Ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ef(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function L0(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){const p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){const g=f[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,nm=`#define PI 3.141592653589793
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
} // validated`,im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Dm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gx=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tx=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Kx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Qx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tg=`#define PHONG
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
}`,eg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,og=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:I0,alphahash_pars_fragment:U0,alphamap_fragment:N0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:z0,aomap_fragment:B0,aomap_pars_fragment:k0,batching_pars_vertex:V0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:J0,color_fragment:$0,color_pars_fragment:Q0,color_pars_vertex:tm,color_vertex:em,common:nm,cube_uv_reflection_fragment:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Em,envmap_vertex:mm,fog_vertex:xm,fog_pars_vertex:gm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:bm,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:wm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Am,lights_phong_fragment:Cm,lights_phong_pars_fragment:Rm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Lm,lights_fragment_maps:Im,lights_fragment_end:Um,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:zm,map_fragment:Bm,map_pars_fragment:km,map_particle_fragment:Vm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:jm,morphtarget_vertex:Zm,normal_fragment_begin:Km,normal_fragment_maps:Jm,normal_pars_fragment:$m,normal_pars_vertex:Qm,normal_vertex:tx,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:xx,shadowmask_pars_fragment:gx,skinbase_vertex:_x,skinning_pars_vertex:vx,skinning_vertex:bx,skinnormal_vertex:yx,specularmap_fragment:Mx,specularmap_pars_fragment:Sx,tonemapping_fragment:wx,tonemapping_pars_fragment:Ex,transmission_fragment:Tx,transmission_pars_fragment:Ax,uv_pars_fragment:Cx,uv_pars_vertex:Rx,uv_vertex:Px,worldpos_vertex:Dx,background_vert:Lx,background_frag:Ix,backgroundCube_vert:Ux,backgroundCube_frag:Nx,cube_vert:Fx,cube_frag:Ox,depth_vert:zx,depth_frag:Bx,distanceRGBA_vert:kx,distanceRGBA_frag:Vx,equirect_vert:Hx,equirect_frag:Gx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:jx,meshlambert_frag:Zx,meshmatcap_vert:Kx,meshmatcap_frag:Jx,meshnormal_vert:$x,meshnormal_frag:Qx,meshphong_vert:tg,meshphong_frag:eg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:ug},At={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},In={basic:{uniforms:Ye([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ye([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new It(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ye([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ye([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ye([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new It(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ye([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ye([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ye([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ye([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ye([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ye([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Ye([At.common,At.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Ye([At.lights,At.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};In.physical={uniforms:Ye([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const $r={r:0,b:0,g:0},Pi=new Pn,fg=new ne;function dg(i,t,e,n,s,r,o){const a=new It(0);let l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function g(_){let M=!1;const S=p(_);S===null?x(a,l):S&&S.isColor&&(x(S,1),M=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,M){const S=p(M);S&&(S.isCubeTexture||S.mapping===zo)?(h===void 0&&(h=new Te(new tn(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Rs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Pi.copy(M.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Pi)),h.material.toneMapped=oe.getTransfer(S.colorSpace)!==ue,(f!==S||u!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=S,u=S.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Te(new Zi(2,2),new Pe({name:"BackgroundMaterial",uniforms:Rs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(S.colorSpace)!==ue,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=S,u=S.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function x(_,M){_.getRGB($r,af(i)),n.buffers.color.setClear($r.r,$r.g,$r.b,M,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,x(a,l)},render:g,addToRenderList:m,dispose:v}}function pg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(w,R,O,U,I){let D=!1;const z=f(U,O,R);r!==z&&(r=z,c(r.object)),D=d(w,U,O,I),D&&p(w,U,O,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,M(w,R,O,U),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,R,O){const U=O.wireframe===!0;let I=n[w.id];I===void 0&&(I={},n[w.id]=I);let D=I[R.id];D===void 0&&(D={},I[R.id]=D);let z=D[U];return z===void 0&&(z=u(l()),D[U]=z),z}function u(w){const R=[],O=[],U=[];for(let I=0;I<e;I++)R[I]=0,O[I]=0,U[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:O,attributeDivisors:U,object:w,attributes:{},index:null}}function d(w,R,O,U){const I=r.attributes,D=R.attributes;let z=0;const G=O.getAttributes();for(const F in G)if(G[F].location>=0){const k=I[F];let q=D[F];if(q===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),k===void 0||k.attribute!==q||q&&k.data!==q.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function p(w,R,O,U){const I={},D=R.attributes;let z=0;const G=O.getAttributes();for(const F in G)if(G[F].location>=0){let k=D[F];k===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(k=w.instanceColor));const q={};q.attribute=k,k&&k.data&&(q.data=k.data),I[F]=q,z++}r.attributes=I,r.attributesNum=z,r.index=U}function g(){const w=r.newAttributes;for(let R=0,O=w.length;R<O;R++)w[R]=0}function m(w){x(w,0)}function x(w,R){const O=r.newAttributes,U=r.enabledAttributes,I=r.attributeDivisors;O[w]=1,U[w]===0&&(i.enableVertexAttribArray(w),U[w]=1),I[w]!==R&&(i.vertexAttribDivisor(w,R),I[w]=R)}function v(){const w=r.newAttributes,R=r.enabledAttributes;for(let O=0,U=R.length;O<U;O++)R[O]!==w[O]&&(i.disableVertexAttribArray(O),R[O]=0)}function _(w,R,O,U,I,D,z){z===!0?i.vertexAttribIPointer(w,R,O,I,D):i.vertexAttribPointer(w,R,O,U,I,D)}function M(w,R,O,U){g();const I=U.attributes,D=O.getAttributes(),z=R.defaultAttributeValues;for(const G in D){const F=D[G];if(F.location>=0){let V=I[G];if(V===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),V!==void 0){const k=V.normalized,q=V.itemSize,lt=t.get(V);if(lt===void 0)continue;const it=lt.buffer,gt=lt.type,vt=lt.bytesPerElement,W=gt===i.INT||gt===i.UNSIGNED_INT||V.gpuType===ac;if(V.isInterleavedBufferAttribute){const X=V.data,J=X.stride,tt=V.offset;if(X.isInstancedInterleavedBuffer){for(let ut=0;ut<F.locationSize;ut++)x(F.location+ut,X.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ut=0;ut<F.locationSize;ut++)m(F.location+ut);i.bindBuffer(i.ARRAY_BUFFER,it);for(let ut=0;ut<F.locationSize;ut++)_(F.location+ut,q/F.locationSize,gt,k,J*vt,(tt+q/F.locationSize*ut)*vt,W)}else{if(V.isInstancedBufferAttribute){for(let X=0;X<F.locationSize;X++)x(F.location+X,V.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let X=0;X<F.locationSize;X++)m(F.location+X);i.bindBuffer(i.ARRAY_BUFFER,it);for(let X=0;X<F.locationSize;X++)_(F.location+X,q/F.locationSize,gt,k,q*vt,q/F.locationSize*X*vt,W)}}else if(z!==void 0){const k=z[G];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(F.location,k);break;case 3:i.vertexAttrib3fv(F.location,k);break;case 4:i.vertexAttrib4fv(F.location,k);break;default:i.vertexAttrib1fv(F.location,k)}}}}v()}function S(){A();for(const w in n){const R=n[w];for(const O in R){const U=R[O];for(const I in U)h(U[I].object),delete U[I];delete R[O]}delete n[w]}}function y(w){if(n[w.id]===void 0)return;const R=n[w.id];for(const O in R){const U=R[O];for(const I in U)h(U[I].object),delete U[I];delete R[O]}delete n[w.id]}function E(w){for(const R in n){const O=n[R];if(O[w.id]===void 0)continue;const U=O[w.id];for(const I in U)h(U[I].object),delete U[I];delete O[w.id]}}function A(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function mg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g]*u[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==xn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Nn&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:S,maxSamples:y}}function gg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Zn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const v=r?0:n,_=v*4;let M=x.clippingState||null;l.value=M,M=h(p,u,_,d);for(let S=0;S!==_;++S)M[S]=e[S];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=l.value,p!==!0||m===null){const x=d+g*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let _=0,M=d;_!==g;++_,M+=4)o.copy(f[_]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function _g(i){let t=new WeakMap;function e(o,a){return a===ul?o.mapping=Ts:a===fl&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ul||a===fl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Rp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const di=4,Oh=[.125,.215,.35,.446,.526,.582],Ii=20,vg=256,qs=new Xo,zh=new It;let Ua=null,Na=0,Fa=0,Oa=!1;const bg=new C;class Bh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=bg}=r;Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ua,Na,Fa),this._renderer.xr.enabled=Oa,t.scissorTest=!1,ms(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Fa=this._renderer.getActiveMipmapLevel(),Oa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:zn,format:xn,colorSpace:Cs,depthBuffer:!1},s=kh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=yg(r)),this._blurMaterial=Sg(r,t,e),this._ggxMaterial=Mg(r,t,e)}return s}_compileMaterial(t){const e=new Te(new ie,t);this._renderer.compile(e,qs)}_sceneToCubeUV(t,e,n,s,r){const l=new hn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(zh),f.toneMapping=gi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Te(new tn,new _c({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,m=g.material;let x=!1;const v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,x=!0):(m.color.copy(zh),x=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));const S=this._cubeSize;ms(s,M*S,_>2?S:0,S,S),f.setRenderTarget(s),x&&f.render(g,l),f.render(t,l)}f.toneMapping=d,f.autoClear=u,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ts||t.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ms(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,qs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const l=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=.05+c*.95,d=f*u,{_lodMax:p}=this,g=this._sizeLods[n],m=3*g*(n>p-di?n-p+di:0),x=4*(this._cubeSize-g);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=p-e,ms(r,m,x,3*g,2*g),s.setRenderTarget(r),s.render(a,qs),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,ms(t,m,x,3*g,2*g),s.setRenderTarget(t),s.render(a,qs)}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Me("blur direction must be either latitudinal or longitudinal!");const h=3,f=this._lodMeshes[s];f.material=c;const u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ii-1),g=r/p,m=isFinite(r)?1+Math.floor(h*g):Ii;m>Ii&&Zt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ii}`);const x=[];let v=0;for(let E=0;E<Ii;++E){const A=E/g,b=Math.exp(-A*A/2);x.push(b),E===0?v+=b:E<m&&(v+=2*b)}for(let E=0;E<x.length;E++)x[E]=x[E]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=x,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;const M=this._sizeLods[s],S=3*M*(s>_-di?s-_+di:0),y=4*(this._cubeSize-M);ms(e,S,y,3*M,2*M),l.setRenderTarget(e),l.render(f,qs)}}function yg(i){const t=[],e=[],n=[];let s=i;const r=i-di+1+Oh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-di?l=Oh[o-i+di-1]:o===0&&(l=0),e.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,g=3,m=2,x=1,v=new Float32Array(g*p*d),_=new Float32Array(m*p*d),M=new Float32Array(x*p*d);for(let y=0;y<d;y++){const E=y%3*2/3-1,A=y>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];v.set(b,g*p*y),_.set(u,m*p*y);const w=[y,y,y,y,y,y];M.set(w,x*p*y)}const S=new ie;S.setAttribute("position",new Oe(v,g)),S.setAttribute("uv",new Oe(_,m)),S.setAttribute("faceIndex",new Oe(M,x)),n.push(new Te(S,null)),s>di&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function kh(i,t,e){const n=new An(i,t,e);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ms(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mg(i,t,e){return new Pe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yo(),fragmentShader:`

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

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Sg(i,t,e){const n=new Float32Array(Ii),s=new C(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Vh(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Hh(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Yo(){return`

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
	`}function wg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ul||l===fl,h=l===Ts||l===As;if(c||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Bh(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Bh(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Eg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ur("WebGLRenderer: "+n+" extension not supported."),s}}}function Tg(i,t,e,n){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){const u=[],d=f.index,p=f.attributes.position;let g=0;if(d!==null){const v=d.array;g=d.version;for(let _=0,M=v.length;_<M;_+=3){const S=v[_+0],y=v[_+1],E=v[_+2];u.push(S,y,y,E,E,S)}}else if(p!==void 0){const v=p.array;g=p.version;for(let _=0,M=v.length/3-1;_<M;_+=3){const S=_+0,y=_+1,E=_+2;u.push(S,y,y,E,E,S)}}else return;const m=new(ef(u)?of:rf)(u,1);m.version=g;const x=r.get(f);x&&t.remove(x),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Ag(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x];e.update(m,n,1)}function f(u,d,p,g){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<u.length;x++)c(u[x]/o,d[x],g[x]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,p);let x=0;for(let v=0;v<p;v++)x+=d[v]*g[v];e.update(x,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Cg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Me("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rg(i,t,e){const n=new WeakMap,s=new he;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),m===!0&&(M=3);let S=a.attributes.position.count*M,y=1;S>t.maxTextureSize&&(y=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const E=new Float32Array(S*y*4*f),A=new nf(E,S,y,f);A.type=Nn,A.needsUpdate=!0;const b=M*4;for(let R=0;R<f;R++){const O=x[R],U=v[R],I=_[R],D=S*y*4*R;for(let z=0;z<O.count;z++){const G=z*b;p===!0&&(s.fromBufferAttribute(O,z),E[D+G+0]=s.x,E[D+G+1]=s.y,E[D+G+2]=s.z,E[D+G+3]=0),g===!0&&(s.fromBufferAttribute(U,z),E[D+G+4]=s.x,E[D+G+5]=s.y,E[D+G+6]=s.z,E[D+G+7]=0),m===!0&&(s.fromBufferAttribute(I,z),E[D+G+8]=s.x,E[D+G+9]=s.y,E[D+G+10]=s.z,E[D+G+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new ct(S,y)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Pg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Tf=new He,Gh=new ff(1,1),Af=new nf,Cf=new dp,Rf=new cf,Wh=[],Xh=[],qh=new Float32Array(16),Yh=new Float32Array(9),jh=new Float32Array(4);function Ns(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jo(i,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;jh.set(n),i.uniformMatrix2fv(this.addr,!1,jh),Le(e,n)}}function Fg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Yh.set(n),i.uniformMatrix3fv(this.addr,!1,Yh),Le(e,n)}}function Og(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),Le(e,n)}}function zg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function kg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function Wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function qg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gh.compareFunction=tf,r=Gh):r=Tf,e.setTexture2D(t||r,s)}function Yg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cf,s)}function jg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rf,s)}function Zg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Af,s)}function Kg(i){switch(i){case 5126:return Dg;case 35664:return Lg;case 35665:return Ig;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return zg;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Jg(i,t){i.uniform1fv(this.addr,t)}function $g(i,t){const e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function Qg(i,t){const e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function t1(i,t){const e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function e1(i,t){const e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n1(i,t){const e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i1(i,t){const e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s1(i,t){i.uniform1iv(this.addr,t)}function r1(i,t){i.uniform2iv(this.addr,t)}function o1(i,t){i.uniform3iv(this.addr,t)}function a1(i,t){i.uniform4iv(this.addr,t)}function l1(i,t){i.uniform1uiv(this.addr,t)}function c1(i,t){i.uniform2uiv(this.addr,t)}function h1(i,t){i.uniform3uiv(this.addr,t)}function u1(i,t){i.uniform4uiv(this.addr,t)}function f1(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Tf,r[o])}function d1(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cf,r[o])}function p1(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Rf,r[o])}function m1(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Af,r[o])}function x1(i){switch(i){case 5126:return Jg;case 35664:return $g;case 35665:return Qg;case 35666:return t1;case 35674:return e1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return l1;case 36294:return c1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}class g1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}}class _1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x1(e.type)}}class v1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const za=/(\w+)(\])?(\[|\.)?/g;function Zh(i,t){i.seq.push(t),i.map[t.id]=t}function b1(i,t,e){const n=i.name,s=n.length;for(za.lastIndex=0;;){const r=za.exec(n),o=za.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zh(e,c===void 0?new g1(a,i,t):new _1(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new v1(a),Zh(e,f)),e=f}}}class mo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);b1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Kh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const y1=37297;let M1=0;function S1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Jh=new ee;function w1(i){oe._getMatrix(Jh,oe.workingColorSpace,i);const t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case yo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $h(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+S1(i.getShaderSource(t),a)}else return r}function E1(i,t){const e=w1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T1(i,t){let e;switch(t){case ku:e="Linear";break;case Vu:e="Reinhard";break;case Hu:e="Cineon";break;case oc:e="ACESFilmic";break;case Wu:e="AgX";break;case Xu:e="Neutral";break;case Gu:e="Custom";break;default:Zt("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qr=new C;function A1(){oe.getLuminanceCoefficients(Qr);const i=Qr.x.toFixed(4),t=Qr.y.toFixed(4),e=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function R1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function P1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ks(i){return i!==""}function Qh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(D1,I1)}const L1=new Map;function I1(i,t){let e=se[t];if(e===void 0){const n=L1.get(t);if(n!==void 0)e=se[n],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yl(e)}const U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(U1,N1)}function N1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function O1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case As:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case As:t="ENVMAP_MODE_REFRACTION";break}return t}function B1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bu:t="ENVMAP_BLENDING_MULTIPLY";break;case Pd:t="ENVMAP_BLENDING_MIX";break;case Dd:t="ENVMAP_BLENDING_ADD";break}return t}function k1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function V1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=F1(e),c=O1(e),h=z1(e),f=B1(e),u=k1(e),d=C1(e),p=R1(r),g=s.createProgram();let m,x,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ks).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ks).join(`
`),x.length>0&&(x+=`
`)):(m=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),x=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?se.tonemapping_pars_fragment:"",e.toneMapping!==gi?T1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,E1("linearToOutputTexel",e.outputColorSpace),A1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=Yl(o),o=Qh(o,e),o=tu(o,e),a=Yl(a),a=Qh(a,e),a=tu(a,e),o=eu(o),a=eu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const _=v+m+o,M=v+x+a,S=Kh(s,s.VERTEX_SHADER,_),y=Kh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,S),s.attachShader(g,y),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(y)||"",D=O.trim(),z=U.trim(),G=I.trim();let F=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,y);else{const k=$h(s,S,"vertex"),q=$h(s,y,"fragment");Me("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+k+`
`+q)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(z===""||G==="")&&(V=!1);V&&(R.diagnostics={runnable:F,programLog:D,vertexShader:{log:z,prefix:m},fragmentShader:{log:G,prefix:x}})}s.deleteShader(S),s.deleteShader(y),A=new mo(s,g),b=P1(s,g)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,y1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=y,this}let H1=0;class G1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new W1(t),e.set(t,n)),n}}class W1{constructor(t){this.id=H1++,this.code=t,this.usedTimes=0}}function X1(i,t,e,n,s,r,o){const a=new gc,l=new G1,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,R,O,U){const I=O.fog,D=U.geometry,z=b.isMeshStandardMaterial?O.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),F=G&&G.mapping===zo?G.image.height:null,V=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&Zt("WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const k=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=k!==void 0?k.length:0;let lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let it,gt,vt,W;if(V){const fe=In[V];it=fe.vertexShader,gt=fe.fragmentShader}else it=b.vertexShader,gt=b.fragmentShader,l.update(b),vt=l.getVertexShaderID(b),W=l.getFragmentShaderID(b);const X=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),tt=U.isInstancedMesh===!0,ut=U.isBatchedMesh===!0,mt=!!b.map,Ut=!!b.matcap,yt=!!G,et=!!b.aoMap,L=!!b.lightMap,ot=!!b.bumpMap,st=!!b.normalMap,rt=!!b.displacementMap,at=!!b.emissiveMap,St=!!b.metalnessMap,Mt=!!b.roughnessMap,Lt=b.anisotropy>0,N=b.clearcoat>0,T=b.dispersion>0,Z=b.iridescence>0,nt=b.sheen>0,ft=b.transmission>0,Q=Lt&&!!b.anisotropyMap,kt=N&&!!b.clearcoatMap,Tt=N&&!!b.clearcoatNormalMap,Ht=N&&!!b.clearcoatRoughnessMap,Bt=Z&&!!b.iridescenceMap,dt=Z&&!!b.iridescenceThicknessMap,bt=nt&&!!b.sheenColorMap,Yt=nt&&!!b.sheenRoughnessMap,Xt=!!b.specularMap,Dt=!!b.specularColorMap,Kt=!!b.specularIntensityMap,H=ft&&!!b.transmissionMap,Ct=ft&&!!b.thicknessMap,wt=!!b.gradientMap,Et=!!b.alphaMap,xt=b.alphaTest>0,ht=!!b.alphaHash,Ot=!!b.extensions;let Qt=gi;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const ge={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:it,fragmentShader:gt,defines:b.defines,customVertexShaderID:vt,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:ut,batchingColor:ut&&U._colorsTexture!==null,instancing:tt,instancingColor:tt&&U.instanceColor!==null,instancingMorph:tt&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Cs,alphaToCoverage:!!b.alphaToCoverage,map:mt,matcap:Ut,envMap:yt,envMapMode:yt&&G.mapping,envMapCubeUVHeight:F,aoMap:et,lightMap:L,bumpMap:ot,normalMap:st,displacementMap:u&&rt,emissiveMap:at,normalMapObjectSpace:st&&b.normalMapType===Nd,normalMapTangentSpace:st&&b.normalMapType===Qu,metalnessMap:St,roughnessMap:Mt,anisotropy:Lt,anisotropyMap:Q,clearcoat:N,clearcoatMap:kt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:Ht,dispersion:T,iridescence:Z,iridescenceMap:Bt,iridescenceThicknessMap:dt,sheen:nt,sheenColorMap:bt,sheenRoughnessMap:Yt,specularMap:Xt,specularColorMap:Dt,specularIntensityMap:Kt,transmission:ft,transmissionMap:H,thicknessMap:Ct,gradientMap:wt,opaque:b.transparent===!1&&b.blending===Ms&&b.alphaToCoverage===!1,alphaMap:Et,alphaTest:xt,alphaHash:ht,combine:b.combine,mapUv:mt&&g(b.map.channel),aoMapUv:et&&g(b.aoMap.channel),lightMapUv:L&&g(b.lightMap.channel),bumpMapUv:ot&&g(b.bumpMap.channel),normalMapUv:st&&g(b.normalMap.channel),displacementMapUv:rt&&g(b.displacementMap.channel),emissiveMapUv:at&&g(b.emissiveMap.channel),metalnessMapUv:St&&g(b.metalnessMap.channel),roughnessMapUv:Mt&&g(b.roughnessMap.channel),anisotropyMapUv:Q&&g(b.anisotropyMap.channel),clearcoatMapUv:kt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ht&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&g(b.sheenRoughnessMap.channel),specularMapUv:Xt&&g(b.specularMap.channel),specularColorMapUv:Dt&&g(b.specularColorMap.channel),specularIntensityMapUv:Kt&&g(b.specularIntensityMap.channel),transmissionMapUv:H&&g(b.transmissionMap.channel),thicknessMapUv:Ct&&g(b.thicknessMap.channel),alphaMapUv:Et&&g(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(st||Lt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!D.attributes.uv&&(mt||Et),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:U.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:lt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:at&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qe,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function x(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(v(w,b),_(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const w=p[b.type];let R;if(w){const O=In[w];R=dr.clone(O.uniforms)}else R=b.uniforms;return R}function S(b,w){let R;for(let O=0,U=h.length;O<U;O++){const I=h[O];if(I.cacheKey===w){R=I,++R.usedTimes;break}}return R===void 0&&(R=new V1(i,w,b,r),h.push(R)),R}function y(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:h,dispose:A}}function q1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function su(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,p,g,m){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:g,group:m},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=d,x.groupOrder=p,x.renderOrder=f.renderOrder,x.z=g,x.group=m),t++,x}function a(f,u,d,p,g,m){const x=o(f,u,d,p,g,m);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function l(f,u,d,p,g,m){const x=o(f,u,d,p,g,m);d.transmission>0?n.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function c(f,u){e.length>1&&e.sort(f||Y1),n.length>1&&n.sort(u||iu),s.length>1&&s.sort(u||iu)}function h(){for(let f=t,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function j1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new su,i.set(n,[o])):s>=r.length?(o=new su,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new It};break;case"SpotLight":e={position:new C,direction:new C,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function K1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let J1=0;function $1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Q1(i){const t=new Z1,e=K1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,r=new ne,o=new ne;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,g=0,m=0,x=0,v=0,_=0,M=0,S=0,y=0,E=0;c.sort($1);for(let b=0,w=c.length;b<w;b++){const R=c[b],O=R.color,U=R.intensity,I=R.distance,D=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=O.r*U,f+=O.g*U,u+=O.b*U;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],U);E++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,F=e.get(R);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=R.shadow.matrix,v++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(O).multiplyScalar(U),z.distance=I,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[g]=z;const G=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,G.updateMatrices(R),R.castShadow&&y++),n.spotLightMatrix[g]=G.matrix,R.castShadow){const F=e.get(R);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=D,M++}g++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(O).multiplyScalar(U),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const G=R.shadow,F=e.get(R);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=R.shadow.matrix,_++}n.point[p]=z,p++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(U),z.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[x]=z,x++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==x||A.numDirectionalShadows!==v||A.numPointShadows!==_||A.numSpotShadows!==M||A.numSpotMaps!==S||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+S-y,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,A.directionalLength=d,A.pointLength=p,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=x,A.numDirectionalShadows=v,A.numPointShadows=_,A.numSpotShadows=M,A.numSpotMaps=S,A.numLightProbes=E,n.version=J1++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0;const m=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){const _=c[x];if(_.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(_.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const M=n.rectArea[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function ru(i){const t=new Q1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function t_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ru(i),t.set(s,[a])):r>=o.length?(a=new ru(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function i_(i,t,e){let n=new bc;const s=new ct,r=new ct,o=new he,a=new g0({depthPacking:Ud}),l=new _0,c={},h=e.maxTextureSize,f={[_i]:Ze,[Ze]:_i,[Qe]:Qe},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new ie;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Te(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let x=this.type;this.render=function(y,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(On),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const U=x!==jn&&this.type===jn,I=x===jn&&this.type!==jn;for(let D=0,z=y.length;D<z;D++){const G=y[D],F=G.shadow;if(F===void 0){Zt("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const V=F.getFrameExtents();if(s.multiply(V),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,F.mapSize.y=r.y)),F.map===null||U===!0||I===!0){const q=this.type!==jn?{minFilter:nn,magFilter:nn}:{};F.map!==null&&F.map.dispose(),F.map=new An(s.x,s.y,q),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const k=F.getViewportCount();for(let q=0;q<k;q++){const lt=F.getViewport(q);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),O.viewport(o),F.updateMatrices(G,q),n=F.getFrustum(),M(E,A,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===jn&&v(F,A),F.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(b,w,R)};function v(y,E){const A=t.update(g);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new An(s.x,s.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(E,null,A,u,g,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(E,null,A,d,g,null)}function _(y,E,A,b){let w=null;const R=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)w=R;else if(w=A.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const O=w.uuid,U=E.uuid;let I=c[O];I===void 0&&(I={},c[O]=I);let D=I[U];D===void 0&&(D=w.clone(),I[U]=D,E.addEventListener("dispose",S)),w=D}if(w.visible=E.visible,w.wireframe=E.wireframe,b===jn?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:f[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const O=i.properties.get(w);O.light=A}return w}function M(y,E,A,b,w){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&w===jn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);const U=t.update(y),I=y.material;if(Array.isArray(I)){const D=U.groups;for(let z=0,G=D.length;z<G;z++){const F=D[z],V=I[F.materialIndex];if(V&&V.visible){const k=_(y,V,b,w);y.onBeforeShadow(i,y,E,A,U,k,F),i.renderBufferDirect(A,null,U,k,y,F),y.onAfterShadow(i,y,E,A,U,k,F)}}}else if(I.visible){const D=_(y,I,b,w);y.onBeforeShadow(i,y,E,A,U,D,null),i.renderBufferDirect(A,null,U,D,y,null),y.onAfterShadow(i,y,E,A,U,D,null)}}const O=y.children;for(let U=0,I=O.length;U<I;U++)M(O[U],E,A,b,w)}function S(y){y.target.removeEventListener("dispose",S);for(const A in c){const b=c[A],w=y.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const s_={[sl]:rl,[ol]:cl,[al]:hl,[Es]:ll,[rl]:sl,[cl]:ol,[hl]:al,[ll]:Es};function r_(i,t){function e(){let H=!1;const Ct=new he;let wt=null;const Et=new he(0,0,0,0);return{setMask:function(xt){wt!==xt&&!H&&(i.colorMask(xt,xt,xt,xt),wt=xt)},setLocked:function(xt){H=xt},setClear:function(xt,ht,Ot,Qt,ge){ge===!0&&(xt*=Qt,ht*=Qt,Ot*=Qt),Ct.set(xt,ht,Ot,Qt),Et.equals(Ct)===!1&&(i.clearColor(xt,ht,Ot,Qt),Et.copy(Ct))},reset:function(){H=!1,wt=null,Et.set(-1,0,0,0)}}}function n(){let H=!1,Ct=!1,wt=null,Et=null,xt=null;return{setReversed:function(ht){if(Ct!==ht){const Ot=t.get("EXT_clip_control");ht?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Ct=ht;const Qt=xt;xt=null,this.setClear(Qt)}},getReversed:function(){return Ct},setTest:function(ht){ht?X(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(ht){wt!==ht&&!H&&(i.depthMask(ht),wt=ht)},setFunc:function(ht){if(Ct&&(ht=s_[ht]),Et!==ht){switch(ht){case sl:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case ol:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ll:i.depthFunc(i.GEQUAL);break;case cl:i.depthFunc(i.GREATER);break;case hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=ht}},setLocked:function(ht){H=ht},setClear:function(ht){xt!==ht&&(Ct&&(ht=1-ht),i.clearDepth(ht),xt=ht)},reset:function(){H=!1,wt=null,Et=null,xt=null,Ct=!1}}}function s(){let H=!1,Ct=null,wt=null,Et=null,xt=null,ht=null,Ot=null,Qt=null,ge=null;return{setTest:function(fe){H||(fe?X(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(fe){Ct!==fe&&!H&&(i.stencilMask(fe),Ct=fe)},setFunc:function(fe,Dn,yn){(wt!==fe||Et!==Dn||xt!==yn)&&(i.stencilFunc(fe,Dn,yn),wt=fe,Et=Dn,xt=yn)},setOp:function(fe,Dn,yn){(ht!==fe||Ot!==Dn||Qt!==yn)&&(i.stencilOp(fe,Dn,yn),ht=fe,Ot=Dn,Qt=yn)},setLocked:function(fe){H=fe},setClear:function(fe){ge!==fe&&(i.clearStencil(fe),ge=fe)},reset:function(){H=!1,Ct=null,wt=null,Et=null,xt=null,ht=null,Ot=null,Qt=null,ge=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,d=[],p=null,g=!1,m=null,x=null,v=null,_=null,M=null,S=null,y=null,E=new It(0,0,0),A=0,b=!1,w=null,R=null,O=null,U=null,I=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,G=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=G>=2);let V=null,k={};const q=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),it=new he().fromArray(q),gt=new he().fromArray(lt);function vt(H,Ct,wt,Et){const xt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(H,ht),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<wt;Ot++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Ct+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return ht}const W={};W[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(Es),ot(!1),st(Wc),X(i.CULL_FACE),et(On);function X(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function J(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function tt(H,Ct){return f[H]!==Ct?(i.bindFramebuffer(H,Ct),f[H]=Ct,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ct),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function ut(H,Ct){let wt=d,Et=!1;if(H){wt=u.get(Ct),wt===void 0&&(wt=[],u.set(Ct,wt));const xt=H.textures;if(wt.length!==xt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Ot=xt.length;ht<Ot;ht++)wt[ht]=i.COLOR_ATTACHMENT0+ht;wt.length=xt.length,Et=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(wt)}function mt(H){return p!==H?(i.useProgram(H),p=H,!0):!1}const Ut={[Li]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};Ut[md]=i.MIN,Ut[xd]=i.MAX;const yt={[gd]:i.ZERO,[_d]:i.ONE,[vd]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[yd]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Rd]:i.ONE_MINUS_CONSTANT_ALPHA};function et(H,Ct,wt,Et,xt,ht,Ot,Qt,ge,fe){if(H===On){g===!0&&(J(i.BLEND),g=!1);return}if(g===!1&&(X(i.BLEND),g=!0),H!==fd){if(H!==m||fe!==b){if((x!==Li||M!==Li)&&(i.blendEquation(i.FUNC_ADD),x=Li,M=Li),fe)switch(H){case Ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",H);break}else switch(H){case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",H);break}v=null,_=null,S=null,y=null,E.set(0,0,0),A=0,m=H,b=fe}return}xt=xt||Ct,ht=ht||wt,Ot=Ot||Et,(Ct!==x||xt!==M)&&(i.blendEquationSeparate(Ut[Ct],Ut[xt]),x=Ct,M=xt),(wt!==v||Et!==_||ht!==S||Ot!==y)&&(i.blendFuncSeparate(yt[wt],yt[Et],yt[ht],yt[Ot]),v=wt,_=Et,S=ht,y=Ot),(Qt.equals(E)===!1||ge!==A)&&(i.blendColor(Qt.r,Qt.g,Qt.b,ge),E.copy(Qt),A=ge),m=H,b=!1}function L(H,Ct){H.side===Qe?J(i.CULL_FACE):X(i.CULL_FACE);let wt=H.side===Ze;Ct&&(wt=!wt),ot(wt),H.blending===Ms&&H.transparent===!1?et(On):et(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Et=H.stencilWrite;a.setTest(Et),Et&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),at(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(H){w!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),w=H)}function st(H){H!==hd?(X(i.CULL_FACE),H!==R&&(H===Wc?i.cullFace(i.BACK):H===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),R=H}function rt(H){H!==O&&(z&&i.lineWidth(H),O=H)}function at(H,Ct,wt){H?(X(i.POLYGON_OFFSET_FILL),(U!==Ct||I!==wt)&&(i.polygonOffset(Ct,wt),U=Ct,I=wt)):J(i.POLYGON_OFFSET_FILL)}function St(H){H?X(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Mt(H){H===void 0&&(H=i.TEXTURE0+D-1),V!==H&&(i.activeTexture(H),V=H)}function Lt(H,Ct,wt){wt===void 0&&(V===null?wt=i.TEXTURE0+D-1:wt=V);let Et=k[wt];Et===void 0&&(Et={type:void 0,texture:void 0},k[wt]=Et),(Et.type!==H||Et.texture!==Ct)&&(V!==wt&&(i.activeTexture(wt),V=wt),i.bindTexture(H,Ct||W[H]),Et.type=H,Et.texture=Ct)}function N(){const H=k[V];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function nt(){try{i.texSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function ft(){try{i.texSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Tt(){try{i.texStorage2D(...arguments)}catch(H){H("WebGLState:",H)}}function Ht(){try{i.texStorage3D(...arguments)}catch(H){H("WebGLState:",H)}}function Bt(){try{i.texImage2D(...arguments)}catch(H){H("WebGLState:",H)}}function dt(){try{i.texImage3D(...arguments)}catch(H){H("WebGLState:",H)}}function bt(H){it.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),it.copy(H))}function Yt(H){gt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),gt.copy(H))}function Xt(H,Ct){let wt=c.get(Ct);wt===void 0&&(wt=new WeakMap,c.set(Ct,wt));let Et=wt.get(H);Et===void 0&&(Et=i.getUniformBlockIndex(Ct,H.name),wt.set(H,Et))}function Dt(H,Ct){const Et=c.get(Ct).get(H);l.get(Ct)!==Et&&(i.uniformBlockBinding(Ct,Et,H.__bindingPointIndex),l.set(Ct,Et))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,k={},f={},u=new WeakMap,d=[],p=null,g=!1,m=null,x=null,v=null,_=null,M=null,S=null,y=null,E=new It(0,0,0),A=0,b=!1,w=null,R=null,O=null,U=null,I=null,it.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:J,bindFramebuffer:tt,drawBuffers:ut,useProgram:mt,setBlending:et,setMaterial:L,setFlipSided:ot,setCullFace:st,setLineWidth:rt,setPolygonOffset:at,setScissorTest:St,activeTexture:Mt,bindTexture:Lt,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:Z,texImage2D:Bt,texImage3D:dt,updateUBOMapping:Xt,uniformBlockBinding:Dt,texStorage2D:Tt,texStorage3D:Ht,texSubImage2D:nt,texSubImage3D:ft,compressedTexSubImage2D:Q,compressedTexSubImage3D:kt,scissor:bt,viewport:Yt,reset:Kt}}function o_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,T){return d?new OffscreenCanvas(N,T):hr("canvas")}function g(N,T,Z){let nt=1;const ft=Lt(N);if((ft.width>Z||ft.height>Z)&&(nt=Z/Math.max(ft.width,ft.height)),nt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Q=Math.floor(nt*ft.width),kt=Math.floor(nt*ft.height);f===void 0&&(f=p(Q,kt));const Tt=T?p(Q,kt):f;return Tt.width=Q,Tt.height=kt,Tt.getContext("2d").drawImage(N,0,0,Q,kt),Zt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Q+"x"+kt+")."),Tt}else return"data"in N&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),N;return N}function m(N){return N.generateMipmaps}function x(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,T,Z,nt,ft=!1){if(N!==null){if(i[N]!==void 0)return i[N];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Q=T;if(T===i.RED&&(Z===i.FLOAT&&(Q=i.R32F),Z===i.HALF_FLOAT&&(Q=i.R16F),Z===i.UNSIGNED_BYTE&&(Q=i.R8)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.R8UI),Z===i.UNSIGNED_SHORT&&(Q=i.R16UI),Z===i.UNSIGNED_INT&&(Q=i.R32UI),Z===i.BYTE&&(Q=i.R8I),Z===i.SHORT&&(Q=i.R16I),Z===i.INT&&(Q=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(Q=i.RG32F),Z===i.HALF_FLOAT&&(Q=i.RG16F),Z===i.UNSIGNED_BYTE&&(Q=i.RG8)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),Z===i.UNSIGNED_INT&&(Q=i.RG32UI),Z===i.BYTE&&(Q=i.RG8I),Z===i.SHORT&&(Q=i.RG16I),Z===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),Z===i.UNSIGNED_INT&&(Q=i.RGB32UI),Z===i.BYTE&&(Q=i.RGB8I),Z===i.SHORT&&(Q=i.RGB16I),Z===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),Z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),Z===i.BYTE&&(Q=i.RGBA8I),Z===i.SHORT&&(Q=i.RGBA16I),Z===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){const kt=ft?yo:oe.getTransfer(nt);Z===i.FLOAT&&(Q=i.RGBA32F),Z===i.HALF_FLOAT&&(Q=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(Q=kt===ue?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(N,T){let Z;return N?T===null||T===Vi||T===ar?Z=i.DEPTH24_STENCIL8:T===Nn?Z=i.DEPTH32F_STENCIL8:T===or&&(Z=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vi||T===ar?Z=i.DEPTH_COMPONENT24:T===Nn?Z=i.DEPTH_COMPONENT32F:T===or&&(Z=i.DEPTH_COMPONENT16),Z}function S(N,T){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==nn&&N.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function y(N){const T=N.target;T.removeEventListener("dispose",y),A(T),T.isVideoTexture&&h.delete(T)}function E(N){const T=N.target;T.removeEventListener("dispose",E),w(T)}function A(N){const T=n.get(N);if(T.__webglInit===void 0)return;const Z=N.source,nt=u.get(Z);if(nt){const ft=nt[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(N),Object.keys(nt).length===0&&u.delete(Z)}n.remove(N)}function b(N){const T=n.get(N);i.deleteTexture(T.__webglTexture);const Z=N.source,nt=u.get(Z);delete nt[T.__cacheKey],o.memory.textures--}function w(N){const T=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let ft=0;ft<T.__webglFramebuffer[nt].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[nt][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=N.textures;for(let nt=0,ft=Z.length;nt<ft;nt++){const Q=n.get(Z[nt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(Z[nt])}n.remove(N)}let R=0;function O(){R=0}function U(){const N=R;return N>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),R+=1,N}function I(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function D(N,T){const Z=n.get(N);if(N.isVideoTexture&&St(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){const nt=N.image;if(nt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{W(Z,N,T);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function z(N,T){const Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){W(Z,N,T);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function G(N,T){const Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){W(Z,N,T);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function F(N,T){const Z=n.get(N);if(N.version>0&&Z.__version!==N.version){X(Z,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}const V={[rr]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[dl]:i.MIRRORED_REPEAT},k={[nn]:i.NEAREST,[Ld]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},q={[Fd]:i.NEVER,[Hd]:i.ALWAYS,[Od]:i.LESS,[tf]:i.LEQUAL,[zd]:i.EQUAL,[Vd]:i.GEQUAL,[Bd]:i.GREATER,[kd]:i.NOTEQUAL};function lt(N,T){if(T.type===Nn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===ia||T.magFilter===Er||T.magFilter===fi||T.minFilter===fn||T.minFilter===ia||T.minFilter===Er||T.minFilter===fi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,V[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,V[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,V[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,k[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,k[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,q[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==Er&&T.minFilter!==fi||T.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function it(N,T){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",y));const nt=T.source;let ft=u.get(nt);ft===void 0&&(ft={},u.set(nt,ft));const Q=I(T);if(Q!==N.__cacheKey){ft[Q]===void 0&&(ft[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ft[Q].usedTimes++;const kt=ft[N.__cacheKey];kt!==void 0&&(ft[N.__cacheKey].usedTimes--,kt.usedTimes===0&&b(T)),N.__cacheKey=Q,N.__webglTexture=ft[Q].texture}return Z}function gt(N,T,Z){return Math.floor(Math.floor(N/Z)/T)}function vt(N,T,Z,nt){const Q=N.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,nt,T.data);else{Q.sort((dt,bt)=>dt.start-bt.start);let kt=0;for(let dt=1;dt<Q.length;dt++){const bt=Q[kt],Yt=Q[dt],Xt=bt.start+bt.count,Dt=gt(Yt.start,T.width,4),Kt=gt(bt.start,T.width,4);Yt.start<=Xt+1&&Dt===Kt&&gt(Yt.start+Yt.count-1,T.width,4)===Dt?bt.count=Math.max(bt.count,Yt.start+Yt.count-bt.start):(++kt,Q[kt]=Yt)}Q.length=kt+1;const Tt=i.getParameter(i.UNPACK_ROW_LENGTH),Ht=i.getParameter(i.UNPACK_SKIP_PIXELS),Bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let dt=0,bt=Q.length;dt<bt;dt++){const Yt=Q[dt],Xt=Math.floor(Yt.start/4),Dt=Math.ceil(Yt.count/4),Kt=Xt%T.width,H=Math.floor(Xt/T.width),Ct=Dt,wt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,Kt,H,Ct,wt,Z,nt,T.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function W(N,T,Z){let nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=i.TEXTURE_3D);const ft=it(N,T),Q=T.source;e.bindTexture(nt,N.__webglTexture,i.TEXTURE0+Z);const kt=n.get(Q);if(Q.version!==kt.__version||ft===!0){e.activeTexture(i.TEXTURE0+Z);const Tt=oe.getPrimaries(oe.workingColorSpace),Ht=T.colorSpace===Un?null:oe.getPrimaries(T.colorSpace),Bt=T.colorSpace===Un||Tt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let dt=g(T.image,!1,s.maxTextureSize);dt=Mt(T,dt);const bt=r.convert(T.format,T.colorSpace),Yt=r.convert(T.type);let Xt=_(T.internalFormat,bt,Yt,T.colorSpace,T.isVideoTexture);lt(nt,T);let Dt;const Kt=T.mipmaps,H=T.isVideoTexture!==!0,Ct=kt.__version===void 0||ft===!0,wt=Q.dataReady,Et=S(T,dt);if(T.isDepthTexture)Xt=M(T.format===cr,T.type),Ct&&(H?e.texStorage2D(i.TEXTURE_2D,1,Xt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,dt.width,dt.height,0,bt,Yt,null));else if(T.isDataTexture)if(Kt.length>0){H&&Ct&&e.texStorage2D(i.TEXTURE_2D,Et,Xt,Kt[0].width,Kt[0].height);for(let xt=0,ht=Kt.length;xt<ht;xt++)Dt=Kt[xt],H?wt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Dt.width,Dt.height,bt,Yt,Dt.data):e.texImage2D(i.TEXTURE_2D,xt,Xt,Dt.width,Dt.height,0,bt,Yt,Dt.data);T.generateMipmaps=!1}else H?(Ct&&e.texStorage2D(i.TEXTURE_2D,Et,Xt,dt.width,dt.height),wt&&vt(T,dt,bt,Yt)):e.texImage2D(i.TEXTURE_2D,0,Xt,dt.width,dt.height,0,bt,Yt,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){H&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Xt,Kt[0].width,Kt[0].height,dt.depth);for(let xt=0,ht=Kt.length;xt<ht;xt++)if(Dt=Kt[xt],T.format!==xn)if(bt!==null)if(H){if(wt)if(T.layerUpdates.size>0){const Ot=Fh(Dt.width,Dt.height,T.format,T.type);for(const Qt of T.layerUpdates){const ge=Dt.data.subarray(Qt*Ot/Dt.data.BYTES_PER_ELEMENT,(Qt+1)*Ot/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Qt,Dt.width,Dt.height,1,bt,ge)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Dt.width,Dt.height,dt.depth,bt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Xt,Dt.width,Dt.height,dt.depth,0,Dt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Dt.width,Dt.height,dt.depth,bt,Yt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Xt,Dt.width,Dt.height,dt.depth,0,bt,Yt,Dt.data)}else{H&&Ct&&e.texStorage2D(i.TEXTURE_2D,Et,Xt,Kt[0].width,Kt[0].height);for(let xt=0,ht=Kt.length;xt<ht;xt++)Dt=Kt[xt],T.format!==xn?bt!==null?H?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Dt.width,Dt.height,bt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Xt,Dt.width,Dt.height,0,Dt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?wt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Dt.width,Dt.height,bt,Yt,Dt.data):e.texImage2D(i.TEXTURE_2D,xt,Xt,Dt.width,Dt.height,0,bt,Yt,Dt.data)}else if(T.isDataArrayTexture)if(H){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Xt,dt.width,dt.height,dt.depth),wt)if(T.layerUpdates.size>0){const xt=Fh(dt.width,dt.height,T.format,T.type);for(const ht of T.layerUpdates){const Ot=dt.data.subarray(ht*xt/dt.data.BYTES_PER_ELEMENT,(ht+1)*xt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,dt.width,dt.height,1,bt,Yt,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,bt,Yt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,dt.width,dt.height,dt.depth,0,bt,Yt,dt.data);else if(T.isData3DTexture)H?(Ct&&e.texStorage3D(i.TEXTURE_3D,Et,Xt,dt.width,dt.height,dt.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,bt,Yt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,dt.width,dt.height,dt.depth,0,bt,Yt,dt.data);else if(T.isFramebufferTexture){if(Ct)if(H)e.texStorage2D(i.TEXTURE_2D,Et,Xt,dt.width,dt.height);else{let xt=dt.width,ht=dt.height;for(let Ot=0;Ot<Et;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,Xt,xt,ht,0,bt,Yt,null),xt>>=1,ht>>=1}}else if(Kt.length>0){if(H&&Ct){const xt=Lt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Et,Xt,xt.width,xt.height)}for(let xt=0,ht=Kt.length;xt<ht;xt++)Dt=Kt[xt],H?wt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,bt,Yt,Dt):e.texImage2D(i.TEXTURE_2D,xt,Xt,bt,Yt,Dt);T.generateMipmaps=!1}else if(H){if(Ct){const xt=Lt(dt);e.texStorage2D(i.TEXTURE_2D,Et,Xt,xt.width,xt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Yt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,bt,Yt,dt);m(T)&&x(nt),kt.__version=Q.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function X(N,T,Z){if(T.image.length!==6)return;const nt=it(N,T),ft=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Z);const Q=n.get(ft);if(ft.version!==Q.__version||nt===!0){e.activeTexture(i.TEXTURE0+Z);const kt=oe.getPrimaries(oe.workingColorSpace),Tt=T.colorSpace===Un?null:oe.getPrimaries(T.colorSpace),Ht=T.colorSpace===Un||kt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);const Bt=T.isCompressedTexture||T.image[0].isCompressedTexture,dt=T.image[0]&&T.image[0].isDataTexture,bt=[];for(let ht=0;ht<6;ht++)!Bt&&!dt?bt[ht]=g(T.image[ht],!0,s.maxCubemapSize):bt[ht]=dt?T.image[ht].image:T.image[ht],bt[ht]=Mt(T,bt[ht]);const Yt=bt[0],Xt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),Kt=_(T.internalFormat,Xt,Dt,T.colorSpace),H=T.isVideoTexture!==!0,Ct=Q.__version===void 0||nt===!0,wt=ft.dataReady;let Et=S(T,Yt);lt(i.TEXTURE_CUBE_MAP,T);let xt;if(Bt){H&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Kt,Yt.width,Yt.height);for(let ht=0;ht<6;ht++){xt=bt[ht].mipmaps;for(let Ot=0;Ot<xt.length;Ot++){const Qt=xt[Ot];T.format!==xn?Xt!==null?H?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot,0,0,Qt.width,Qt.height,Xt,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot,Kt,Qt.width,Qt.height,0,Qt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot,0,0,Qt.width,Qt.height,Xt,Dt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot,Kt,Qt.width,Qt.height,0,Xt,Dt,Qt.data)}}}else{if(xt=T.mipmaps,H&&Ct){xt.length>0&&Et++;const ht=Lt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Kt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(dt){H?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,bt[ht].width,bt[ht].height,Xt,Dt,bt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Kt,bt[ht].width,bt[ht].height,0,Xt,Dt,bt[ht].data);for(let Ot=0;Ot<xt.length;Ot++){const ge=xt[Ot].image[ht].image;H?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot+1,0,0,ge.width,ge.height,Xt,Dt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot+1,Kt,ge.width,ge.height,0,Xt,Dt,ge.data)}}else{H?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Xt,Dt,bt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Kt,Xt,Dt,bt[ht]);for(let Ot=0;Ot<xt.length;Ot++){const Qt=xt[Ot];H?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot+1,0,0,Xt,Dt,Qt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ot+1,Kt,Xt,Dt,Qt.image[ht])}}}m(T)&&x(i.TEXTURE_CUBE_MAP),Q.__version=ft.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function J(N,T,Z,nt,ft,Q){const kt=r.convert(Z.format,Z.colorSpace),Tt=r.convert(Z.type),Ht=_(Z.internalFormat,kt,Tt,Z.colorSpace),Bt=n.get(T),dt=n.get(Z);if(dt.__renderTarget=T,!Bt.__hasExternalTextures){const bt=Math.max(1,T.width>>Q),Yt=Math.max(1,T.height>>Q);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Q,Ht,bt,Yt,T.depth,0,kt,Tt,null):e.texImage2D(ft,Q,Ht,bt,Yt,0,kt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),at(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ft,dt.__webglTexture,0,rt(T)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ft,dt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(N,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){const nt=T.depthTexture,ft=nt&&nt.isDepthTexture?nt.type:null,Q=M(T.stencilBuffer,ft),kt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=rt(T);at(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,Q,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,N)}else{const nt=T.textures;for(let ft=0;ft<nt.length;ft++){const Q=nt[ft],kt=r.convert(Q.format,Q.colorSpace),Tt=r.convert(Q.type),Ht=_(Q.internalFormat,kt,Tt,Q.colorSpace),Bt=rt(T);Z&&at(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Ht,T.width,T.height):at(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,Ht,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ht,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(T.depthTexture);nt.__renderTarget=T,(!nt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);const ft=nt.__webglTexture,Q=rt(T);if(T.depthTexture.format===lr)at(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(T.depthTexture.format===cr)at(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function mt(N){const T=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const nt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){const ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",ft)};nt.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=nt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const nt=N.texture.mipmaps;nt&&nt.length>0?ut(T.__webglFramebuffer[0],N):ut(T.__webglFramebuffer,N)}else if(Z){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=i.createRenderbuffer(),tt(T.__webglDepthbuffer[nt],N,!1);else{const ft=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Q)}}else{const nt=N.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),tt(T.__webglDepthbuffer,N,!1);else{const ft=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(N,T,Z){const nt=n.get(N);T!==void 0&&J(nt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&mt(N)}function yt(N){const T=N.texture,Z=n.get(N),nt=n.get(T);N.addEventListener("dispose",E);const ft=N.textures,Q=N.isWebGLCubeRenderTarget===!0,kt=ft.length>1;if(kt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=T.version,o.memory.textures++),Q){Z.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[Tt]=[];for(let Ht=0;Ht<T.mipmaps.length;Ht++)Z.__webglFramebuffer[Tt][Ht]=i.createFramebuffer()}else Z.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)Z.__webglFramebuffer[Tt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Tt=0,Ht=ft.length;Tt<Ht;Tt++){const Bt=n.get(ft[Tt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&at(N)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ft.length;Tt++){const Ht=ft[Tt];Z.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Tt]);const Bt=r.convert(Ht.format,Ht.colorSpace),dt=r.convert(Ht.type),bt=_(Ht.internalFormat,Bt,dt,Ht.colorSpace,N.isXRRenderTarget===!0),Yt=rt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,bt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(Z.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),lt(i.TEXTURE_CUBE_MAP,T);for(let Tt=0;Tt<6;Tt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ht=0;Ht<T.mipmaps.length;Ht++)J(Z.__webglFramebuffer[Tt][Ht],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht);else J(Z.__webglFramebuffer[Tt],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(T)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Tt=0,Ht=ft.length;Tt<Ht;Tt++){const Bt=ft[Tt],dt=n.get(Bt);let bt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,dt.__webglTexture),lt(bt,Bt),J(Z.__webglFramebuffer,N,Bt,i.COLOR_ATTACHMENT0+Tt,bt,0),m(Bt)&&x(bt)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Tt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,nt.__webglTexture),lt(Tt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ht=0;Ht<T.mipmaps.length;Ht++)J(Z.__webglFramebuffer[Ht],N,T,i.COLOR_ATTACHMENT0,Tt,Ht);else J(Z.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,Tt,0);m(T)&&x(Tt),e.unbindTexture()}N.depthBuffer&&mt(N)}function et(N){const T=N.textures;for(let Z=0,nt=T.length;Z<nt;Z++){const ft=T[Z];if(m(ft)){const Q=v(N),kt=n.get(ft).__webglTexture;e.bindTexture(Q,kt),x(Q),e.unbindTexture()}}}const L=[],ot=[];function st(N){if(N.samples>0){if(at(N)===!1){const T=N.textures,Z=N.width,nt=N.height;let ft=i.COLOR_BUFFER_BIT;const Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(N),Tt=T.length>1;if(Tt)for(let Bt=0;Bt<T.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const Ht=N.texture.mipmaps;Ht&&Ht.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Bt=0;Bt<T.length;Bt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Bt]);const dt=n.get(T[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,ft,i.NEAREST),l===!0&&(L.length=0,ot.length=0,L.push(i.COLOR_ATTACHMENT0+Bt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(L.push(Q),ot.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Bt=0;Bt<T.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Bt]);const dt=n.get(T[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function rt(N){return Math.min(s.maxSamples,N.samples)}function at(N){const T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(N){const T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function Mt(N,T){const Z=N.colorSpace,nt=N.format,ft=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==Cs&&Z!==Un&&(oe.getTransfer(Z)===ue?(nt!==xn||ft!==Bn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",Z)),T}function Lt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=D,this.setTexture2DArray=z,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=Ut,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=at}function a_(i,t){function e(n,s=Un){let r;const o=oe.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yu)return i.BYTE;if(n===ju)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===Ju)return i.ALPHA;if(n===$u)return i.RGB;if(n===xn)return i.RGBA;if(n===lr)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===fc)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===xl||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===vl||n===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===vl)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===Ml||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Dl||n===Ll||n===Il||n===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Al)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Fl||n===Ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Bl||n===kl||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new df(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pe({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends Wi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null;const g=typeof XRWebGLBinding<"u",m=new h_,x={},v=e.getContextAttributes();let _=null,M=null;const S=[],y=[],E=new ct;let A=null;const b=new hn;b.viewport=new he;const w=new hn;w.viewport=new he;const R=[b,w],O=new E0;let U=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let X=S[W];return X===void 0&&(X=new wa,S[W]=X),X.getTargetRaySpace()},this.getControllerGrip=function(W){let X=S[W];return X===void 0&&(X=new wa,S[W]=X),X.getGripSpace()},this.getHand=function(W){let X=S[W];return X===void 0&&(X=new wa,S[W]=X),X.getHandSpace()};function D(W){const X=y.indexOf(W.inputSource);if(X===-1)return;const J=S[X];J!==void 0&&(J.update(W.inputSource,W.frame,c||o),J.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",G);for(let W=0;W<S.length;W++){const X=y[W];X!==null&&(y[W]=null,S[W].disconnect(X))}U=null,I=null,m.reset();for(const W in x)delete x[W];t.setRenderTarget(_),d=null,u=null,f=null,s=null,M=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,tt=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=v.stencil?cr:lr,tt=v.stencil?ar:Vi);const mt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new An(u.textureWidth,u.textureHeight,{format:xn,type:Bn,depthTexture:new ff(u.textureWidth,u.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new An(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(W){for(let X=0;X<W.removed.length;X++){const J=W.removed[X],tt=y.indexOf(J);tt>=0&&(y[tt]=null,S[tt].disconnect(J))}for(let X=0;X<W.added.length;X++){const J=W.added[X];let tt=y.indexOf(J);if(tt===-1){for(let mt=0;mt<S.length;mt++)if(mt>=y.length){y.push(J),tt=mt;break}else if(y[mt]===null){y[mt]=J,tt=mt;break}if(tt===-1)break}const ut=S[tt];ut&&ut.connect(J)}}const F=new C,V=new C;function k(W,X,J){F.setFromMatrixPosition(X.matrixWorld),V.setFromMatrixPosition(J.matrixWorld);const tt=F.distanceTo(V),ut=X.projectionMatrix.elements,mt=J.projectionMatrix.elements,Ut=ut[14]/(ut[10]-1),yt=ut[14]/(ut[10]+1),et=(ut[9]+1)/ut[5],L=(ut[9]-1)/ut[5],ot=(ut[8]-1)/ut[0],st=(mt[8]+1)/mt[0],rt=Ut*ot,at=Ut*st,St=tt/(-ot+st),Mt=St*-ot;if(X.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Mt),W.translateZ(St),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ut[10]===-1)W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const Lt=Ut+St,N=yt+St,T=rt-Mt,Z=at+(tt-Mt),nt=et*yt/N*Lt,ft=L*yt/N*Lt;W.projectionMatrix.makePerspective(T,Z,nt,ft,Lt,N),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,X){X===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(X.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let X=W.near,J=W.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(J=m.depthFar)),O.near=w.near=b.near=X,O.far=w.far=b.far=J,(U!==O.near||I!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,I=O.far),O.layers.mask=W.layers.mask|6,b.layers.mask=O.layers.mask&3,w.layers.mask=O.layers.mask&5;const tt=W.parent,ut=O.cameras;q(O,tt);for(let mt=0;mt<ut.length;mt++)q(ut[mt],tt);ut.length===2?k(O,b,w):O.projectionMatrix.copy(b.projectionMatrix),lt(W,O,tt)};function lt(W,X,J){J===null?W.matrix.copy(X.matrixWorld):(W.matrix.copy(J.matrixWorld),W.matrix.invert(),W.matrix.multiply(X.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=fr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(W){return x[W]};let it=null;function gt(W,X){if(h=X.getViewerPose(c||o),p=X,h!==null){const J=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let tt=!1;J.length!==O.cameras.length&&(O.cameras.length=0,tt=!0);for(let yt=0;yt<J.length;yt++){const et=J[yt];let L=null;if(d!==null)L=d.getViewport(et);else{const st=f.getViewSubImage(u,et);L=st.viewport,yt===0&&(t.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(M))}let ot=R[yt];ot===void 0&&(ot=new hn,ot.layers.enable(yt),ot.viewport=new he,R[yt]=ot),ot.matrix.fromArray(et.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(et.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(L.x,L.y,L.width,L.height),yt===0&&(O.matrix.copy(ot.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),tt===!0&&O.cameras.push(ot)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const yt=f.getDepthInformation(J[0]);yt&&yt.isValid&&yt.texture&&m.init(yt,s.renderState)}if(ut&&ut.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let yt=0;yt<J.length;yt++){const et=J[yt].camera;if(et){let L=x[et];L||(L=new df,x[et]=L);const ot=f.getCameraImage(et);L.sourceTexture=ot}}}}for(let J=0;J<S.length;J++){const tt=y[J],ut=S[J];tt!==null&&ut!==void 0&&ut.update(tt,X,c||o)}it&&it(W,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),p=null}const vt=new Ef;vt.setAnimationLoop(gt),this.setAnimationLoop=function(W){it=W},this.dispose=function(){}}}const Di=new Pn,f_=new ne;function d_(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,af(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,_,M){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(m,x):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),g(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,_):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Ze&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Ze&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);const v=t.get(x),_=v.envMap,M=v.envMapRotation;_&&(m.envMap.value=_,Di.copy(M),Di.x*=-1,Di.y*=-1,Di.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(Di)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,_){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=_*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,v){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Ze&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){const v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){const M=_.program;n.uniformBlockBinding(v,M)}function c(v,_){let M=s[v.id];M===void 0&&(p(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",m));const S=_.program;n.updateUBOMapping(v,S);const y=t.render.frame;r[v.id]!==y&&(u(v),r[v.id]=y)}function h(v){const _=f();v.__bindingPointIndex=_;const M=i.createBuffer(),S=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Me("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const _=s[v.id],M=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,E=M.length;y<E;y++){const A=Array.isArray(M[y])?M[y]:[M[y]];for(let b=0,w=A.length;b<w;b++){const R=A[b];if(d(R,y,b,S)===!0){const O=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let I=0;for(let D=0;D<U.length;D++){const z=U[D],G=g(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+I,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,I),I+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,M,S){const y=v.value,E=_+"_"+M;if(S[E]===void 0)return typeof y=="number"||typeof y=="boolean"?S[E]=y:S[E]=y.clone(),!0;{const A=S[E];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[E]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function p(v){const _=v.uniforms;let M=0;const S=16;for(let E=0,A=_.length;E<A;E++){const b=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,R=b.length;w<R;w++){const O=b[w],U=Array.isArray(O.value)?O.value:[O.value];for(let I=0,D=U.length;I<D;I++){const z=U[I],G=g(z),F=M%S,V=F%G.boundary,k=F+V;M+=V,k!==0&&S-k<G.storage&&(M+=S-k),O.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=G.storage}}}const y=M%S;return y>0&&(M+=S-y),v.__size=M,v.__cache={},this}function g(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Zt("WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){const _=v.target;_.removeEventListener("dispose",m);const M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function x(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:x}}const m_=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Yn=null;function x_(){return Yn===null&&(Yn=new Bo(m_,32,32,fc,zn),Yn.minFilter=fn,Yn.magFilter=fn,Yn.wrapS=Kn,Yn.wrapT=Kn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}class g_{constructor(t={}){const{canvas:e=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Set([pc,dc,uc]),g=new Set([Bn,Vi,or,ar,lc,cc]),m=new Uint32Array(4),x=new Int32Array(4);let v=null,_=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let E=!1;this._outputColorSpace=Ve;let A=0,b=0,w=null,R=-1,O=null;const U=new he,I=new he;let D=null;const z=new It(0);let G=0,F=e.width,V=e.height,k=1,q=null,lt=null;const it=new he(0,0,F,V),gt=new he(0,0,F,V);let vt=!1;const W=new bc;let X=!1,J=!1;const tt=new ne,ut=new C,mt=new he,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function et(){return w===null?k:1}let L=n;function ot(P,Y){return e.getContext(P,Y)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rc}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),L===null){const Y="webgl2";if(L=ot(Y,P),L===null)throw ot(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw P("WebGLRenderer: "+P.message),P}let st,rt,at,St,Mt,Lt,N,T,Z,nt,ft,Q,kt,Tt,Ht,Bt,dt,bt,Yt,Xt,Dt,Kt,H,Ct;function wt(){st=new Eg(L),st.init(),Kt=new a_(L,st),rt=new xg(L,st,t,Kt),at=new r_(L,st),rt.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),St=new Cg(L),Mt=new q1,Lt=new o_(L,st,at,Mt,rt,Kt,St),N=new _g(y),T=new wg(y),Z=new L0(L),H=new pg(L,Z),nt=new Tg(L,Z,St,H),ft=new Pg(L,nt,Z,St),Yt=new Rg(L,rt,Lt),Bt=new gg(Mt),Q=new X1(y,N,T,st,rt,H,Bt),kt=new d_(y,Mt),Tt=new j1,Ht=new t_(st),bt=new dg(y,N,T,at,ft,d,l),dt=new i_(y,ft,rt),Ct=new p_(L,St,rt,at),Xt=new mg(L,st,St),Dt=new Ag(L,st,St),St.programs=Q.programs,y.capabilities=rt,y.extensions=st,y.properties=Mt,y.renderLists=Tt,y.shadowMap=dt,y.state=at,y.info=St}wt();const Et=new u_(y,L);this.xr=Et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const P=st.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=st.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(F,V,!1))},this.getSize=function(P){return P.set(F,V)},this.setSize=function(P,Y,K=!0){if(Et.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,V=Y,e.width=Math.floor(P*k),e.height=Math.floor(Y*k),K===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(F*k,V*k).floor()},this.setDrawingBufferSize=function(P,Y,K){F=P,V=Y,k=K,e.width=Math.floor(P*K),e.height=Math.floor(Y*K),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(U)},this.getViewport=function(P){return P.copy(it)},this.setViewport=function(P,Y,K,$){P.isVector4?it.set(P.x,P.y,P.z,P.w):it.set(P,Y,K,$),at.viewport(U.copy(it).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(gt)},this.setScissor=function(P,Y,K,$){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,Y,K,$),at.scissor(I.copy(gt).multiplyScalar(k).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(P){at.setScissorTest(vt=P)},this.setOpaqueSort=function(P){q=P},this.setTransparentSort=function(P){lt=P},this.getClearColor=function(P){return P.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,K=!0){let $=0;if(P){let j=!1;if(w!==null){const _t=w.texture.format;j=p.has(_t)}if(j){const _t=w.texture.type,Pt=g.has(_t),zt=bt.getClearColor(),Nt=bt.getClearAlpha(),qt=zt.r,jt=zt.g,Gt=zt.b;Pt?(m[0]=qt,m[1]=jt,m[2]=Gt,m[3]=Nt,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=qt,x[1]=jt,x[2]=Gt,x[3]=Nt,L.clearBufferiv(L.COLOR,0,x))}else $|=L.COLOR_BUFFER_BIT}Y&&($|=L.DEPTH_BUFFER_BIT),K&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),bt.dispose(),Tt.dispose(),Ht.dispose(),Mt.dispose(),N.dispose(),T.dispose(),ft.dispose(),H.dispose(),Ct.dispose(),Q.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Oc),Et.removeEventListener("sessionend",zc),wi.stop()};function xt(P){P.preventDefault(),Jc("WebGLRenderer: Context Lost."),E=!0}function ht(){Jc("WebGLRenderer: Context Restored."),E=!1;const P=St.autoReset,Y=dt.enabled,K=dt.autoUpdate,$=dt.needsUpdate,j=dt.type;wt(),St.autoReset=P,dt.enabled=Y,dt.autoUpdate=K,dt.needsUpdate=$,dt.type=j}function Ot(P){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Qt(P){const Y=P.target;Y.removeEventListener("dispose",Qt),ge(Y)}function ge(P){fe(P),Mt.remove(P)}function fe(P){const Y=Mt.get(P).programs;Y!==void 0&&(Y.forEach(function(K){Q.releaseProgram(K)}),P.isShaderMaterial&&Q.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,K,$,j,_t){Y===null&&(Y=Ut);const Pt=j.isMesh&&j.matrixWorld.determinant()<0,zt=sd(P,Y,K,$,j);at.setMaterial($,Pt);let Nt=K.index,qt=1;if($.wireframe===!0){if(Nt=nt.getWireframeAttribute(K),Nt===void 0)return;qt=2}const jt=K.drawRange,Gt=K.attributes.position;let re=jt.start*qt,de=(jt.start+jt.count)*qt;_t!==null&&(re=Math.max(re,_t.start*qt),de=Math.min(de,(_t.start+_t.count)*qt)),Nt!==null?(re=Math.max(re,0),de=Math.min(de,Nt.count)):Gt!=null&&(re=Math.max(re,0),de=Math.min(de,Gt.count));const we=de-re;if(we<0||we===1/0)return;H.setup(j,$,zt,K,Nt);let Ee,xe=Xt;if(Nt!==null&&(Ee=Z.get(Nt),xe=Dt,xe.setIndex(Ee)),j.isMesh)$.wireframe===!0?(at.setLineWidth($.wireframeLinewidth*et()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(j.isLine){let Wt=$.linewidth;Wt===void 0&&(Wt=1),at.setLineWidth(Wt*et()),j.isLineSegments?xe.setMode(L.LINES):j.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else j.isPoints?xe.setMode(L.POINTS):j.isSprite&&xe.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ur("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))xe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Wt=j._multiDrawStarts,be=j._multiDrawCounts,ae=j._multiDrawCount,rn=Nt?Z.get(Nt).bytesPerElement:1,Ji=Mt.get($).currentProgram.getUniforms();for(let on=0;on<ae;on++)Ji.setValue(L,"_gl_DrawID",on),xe.render(Wt[on]/rn,be[on])}else if(j.isInstancedMesh)xe.renderInstances(re,we,j.count);else if(K.isInstancedBufferGeometry){const Wt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,be=Math.min(K.instanceCount,Wt);xe.renderInstances(re,we,be)}else xe.render(re,we)};function Dn(P,Y,K){P.transparent===!0&&P.side===Qe&&P.forceSinglePass===!1?(P.side=Ze,P.needsUpdate=!0,wr(P,Y,K),P.side=_i,P.needsUpdate=!0,wr(P,Y,K),P.side=Qe):wr(P,Y,K)}this.compile=function(P,Y,K=null){K===null&&(K=P),_=Ht.get(K),_.init(Y),S.push(_),K.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),P!==K&&P.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),_.setupLights();const $=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const _t=j.material;if(_t)if(Array.isArray(_t))for(let Pt=0;Pt<_t.length;Pt++){const zt=_t[Pt];Dn(zt,K,j),$.add(zt)}else Dn(_t,K,j),$.add(_t)}),_=S.pop(),$},this.compileAsync=function(P,Y,K=null){const $=this.compile(P,Y,K);return new Promise(j=>{function _t(){if($.forEach(function(Pt){Mt.get(Pt).currentProgram.isReady()&&$.delete(Pt)}),$.size===0){j(P);return}setTimeout(_t,10)}st.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let yn=null;function id(P){yn&&yn(P)}function Oc(){wi.stop()}function zc(){wi.start()}const wi=new Ef;wi.setAnimationLoop(id),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(P){yn=P,Et.setAnimationLoop(P),P===null?wi.stop():wi.start()},Et.addEventListener("sessionstart",Oc),Et.addEventListener("sessionend",zc),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(Y),Y=Et.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,Y,w),_=Ht.get(P,S.length),_.init(Y),S.push(_),tt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),W.setFromProjectionMatrix(tt,Fn,Y.reversedDepth),J=this.localClippingEnabled,X=Bt.init(this.clippingPlanes,J),v=Tt.get(P,M.length),v.init(),M.push(v),Et.enabled===!0&&Et.isPresenting===!0){const _t=y.xr.getDepthSensingMesh();_t!==null&&ea(_t,Y,-1/0,y.sortObjects)}ea(P,Y,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(q,lt),yt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,yt&&bt.addToRenderList(v,P),this.info.render.frame++,X===!0&&Bt.beginShadows();const K=_.state.shadowsArray;dt.render(K,P,Y),X===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=v.opaque,j=v.transmissive;if(_.setupLights(),Y.isArrayCamera){const _t=Y.cameras;if(j.length>0)for(let Pt=0,zt=_t.length;Pt<zt;Pt++){const Nt=_t[Pt];kc($,j,P,Nt)}yt&&bt.render(P);for(let Pt=0,zt=_t.length;Pt<zt;Pt++){const Nt=_t[Pt];Bc(v,P,Nt,Nt.viewport)}}else j.length>0&&kc($,j,P,Y),yt&&bt.render(P),Bc(v,P,Y);w!==null&&b===0&&(Lt.updateMultisampleRenderTarget(w),Lt.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(y,P,Y),H.resetDefaultState(),R=-1,O=null,S.pop(),S.length>0?(_=S[S.length-1],X===!0&&Bt.setGlobalState(y.clippingPlanes,_.state.camera)):_=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function ea(P,Y,K,$){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)_.pushLight(P),P.castShadow&&_.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||W.intersectsSprite(P)){$&&mt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(tt);const Pt=ft.update(P),zt=P.material;zt.visible&&v.push(P,Pt,zt,K,mt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||W.intersectsObject(P))){const Pt=ft.update(P),zt=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),mt.copy(P.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),mt.copy(Pt.boundingSphere.center)),mt.applyMatrix4(P.matrixWorld).applyMatrix4(tt)),Array.isArray(zt)){const Nt=Pt.groups;for(let qt=0,jt=Nt.length;qt<jt;qt++){const Gt=Nt[qt],re=zt[Gt.materialIndex];re&&re.visible&&v.push(P,Pt,re,K,mt.z,Gt)}}else zt.visible&&v.push(P,Pt,zt,K,mt.z,null)}}const _t=P.children;for(let Pt=0,zt=_t.length;Pt<zt;Pt++)ea(_t[Pt],Y,K,$)}function Bc(P,Y,K,$){const{opaque:j,transmissive:_t,transparent:Pt}=P;_.setupLightsView(K),X===!0&&Bt.setGlobalState(y.clippingPlanes,K),$&&at.viewport(U.copy($)),j.length>0&&Sr(j,Y,K),_t.length>0&&Sr(_t,Y,K),Pt.length>0&&Sr(Pt,Y,K),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function kc(P,Y,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[$.id]===void 0&&(_.state.transmissionRenderTarget[$.id]=new An(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?zn:Bn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const _t=_.state.transmissionRenderTarget[$.id],Pt=$.viewport||U;_t.setSize(Pt.z*y.transmissionResolutionScale,Pt.w*y.transmissionResolutionScale);const zt=y.getRenderTarget(),Nt=y.getActiveCubeFace(),qt=y.getActiveMipmapLevel();y.setRenderTarget(_t),y.getClearColor(z),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),yt&&bt.render(K);const jt=y.toneMapping;y.toneMapping=gi;const Gt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),_.setupLightsView($),X===!0&&Bt.setGlobalState(y.clippingPlanes,$),Sr(P,K,$),Lt.updateMultisampleRenderTarget(_t),Lt.updateRenderTargetMipmap(_t),st.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let de=0,we=Y.length;de<we;de++){const Ee=Y[de],{object:xe,geometry:Wt,material:be,group:ae}=Ee;if(be.side===Qe&&xe.layers.test($.layers)){const rn=be.side;be.side=Ze,be.needsUpdate=!0,Vc(xe,K,$,Wt,be,ae),be.side=rn,be.needsUpdate=!0,re=!0}}re===!0&&(Lt.updateMultisampleRenderTarget(_t),Lt.updateRenderTargetMipmap(_t))}y.setRenderTarget(zt,Nt,qt),y.setClearColor(z,G),Gt!==void 0&&($.viewport=Gt),y.toneMapping=jt}function Sr(P,Y,K){const $=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,_t=P.length;j<_t;j++){const Pt=P[j],{object:zt,geometry:Nt,group:qt}=Pt;let jt=Pt.material;jt.allowOverride===!0&&$!==null&&(jt=$),zt.layers.test(K.layers)&&Vc(zt,Y,K,Nt,jt,qt)}}function Vc(P,Y,K,$,j,_t){P.onBeforeRender(y,Y,K,$,j,_t),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(y,Y,K,$,P,_t),j.transparent===!0&&j.side===Qe&&j.forceSinglePass===!1?(j.side=Ze,j.needsUpdate=!0,y.renderBufferDirect(K,Y,$,j,P,_t),j.side=_i,j.needsUpdate=!0,y.renderBufferDirect(K,Y,$,j,P,_t),j.side=Qe):y.renderBufferDirect(K,Y,$,j,P,_t),P.onAfterRender(y,Y,K,$,j,_t)}function wr(P,Y,K){Y.isScene!==!0&&(Y=Ut);const $=Mt.get(P),j=_.state.lights,_t=_.state.shadowsArray,Pt=j.state.version,zt=Q.getParameters(P,j.state,_t,Y,K),Nt=Q.getProgramCacheKey(zt);let qt=$.programs;$.environment=P.isMeshStandardMaterial?Y.environment:null,$.fog=Y.fog,$.envMap=(P.isMeshStandardMaterial?T:N).get(P.envMap||$.environment),$.envMapRotation=$.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,qt===void 0&&(P.addEventListener("dispose",Qt),qt=new Map,$.programs=qt);let jt=qt.get(Nt);if(jt!==void 0){if($.currentProgram===jt&&$.lightsStateVersion===Pt)return Gc(P,zt),jt}else zt.uniforms=Q.getUniforms(P),P.onBeforeCompile(zt,y),jt=Q.acquireProgram(zt,Nt),qt.set(Nt,jt),$.uniforms=zt.uniforms;const Gt=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Gt.clippingPlanes=Bt.uniform),Gc(P,zt),$.needsLights=od(P),$.lightsStateVersion=Pt,$.needsLights&&(Gt.ambientLightColor.value=j.state.ambient,Gt.lightProbe.value=j.state.probe,Gt.directionalLights.value=j.state.directional,Gt.directionalLightShadows.value=j.state.directionalShadow,Gt.spotLights.value=j.state.spot,Gt.spotLightShadows.value=j.state.spotShadow,Gt.rectAreaLights.value=j.state.rectArea,Gt.ltc_1.value=j.state.rectAreaLTC1,Gt.ltc_2.value=j.state.rectAreaLTC2,Gt.pointLights.value=j.state.point,Gt.pointLightShadows.value=j.state.pointShadow,Gt.hemisphereLights.value=j.state.hemi,Gt.directionalShadowMap.value=j.state.directionalShadowMap,Gt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Gt.spotShadowMap.value=j.state.spotShadowMap,Gt.spotLightMatrix.value=j.state.spotLightMatrix,Gt.spotLightMap.value=j.state.spotLightMap,Gt.pointShadowMap.value=j.state.pointShadowMap,Gt.pointShadowMatrix.value=j.state.pointShadowMatrix),$.currentProgram=jt,$.uniformsList=null,jt}function Hc(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=mo.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Gc(P,Y){const K=Mt.get(P);K.outputColorSpace=Y.outputColorSpace,K.batching=Y.batching,K.batchingColor=Y.batchingColor,K.instancing=Y.instancing,K.instancingColor=Y.instancingColor,K.instancingMorph=Y.instancingMorph,K.skinning=Y.skinning,K.morphTargets=Y.morphTargets,K.morphNormals=Y.morphNormals,K.morphColors=Y.morphColors,K.morphTargetsCount=Y.morphTargetsCount,K.numClippingPlanes=Y.numClippingPlanes,K.numIntersection=Y.numClipIntersection,K.vertexAlphas=Y.vertexAlphas,K.vertexTangents=Y.vertexTangents,K.toneMapping=Y.toneMapping}function sd(P,Y,K,$,j){Y.isScene!==!0&&(Y=Ut),Lt.resetTextureUnits();const _t=Y.fog,Pt=$.isMeshStandardMaterial?Y.environment:null,zt=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Cs,Nt=($.isMeshStandardMaterial?T:N).get($.envMap||Pt),qt=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Gt=!!K.morphAttributes.position,re=!!K.morphAttributes.normal,de=!!K.morphAttributes.color;let we=gi;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(we=y.toneMapping);const Ee=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xe=Ee!==void 0?Ee.length:0,Wt=Mt.get($),be=_.state.lights;if(X===!0&&(J===!0||P!==O)){const Ge=P===O&&$.id===R;Bt.setState($,P,Ge)}let ae=!1;$.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==be.state.version||Wt.outputColorSpace!==zt||j.isBatchedMesh&&Wt.batching===!1||!j.isBatchedMesh&&Wt.batching===!0||j.isBatchedMesh&&Wt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Wt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Wt.instancing===!1||!j.isInstancedMesh&&Wt.instancing===!0||j.isSkinnedMesh&&Wt.skinning===!1||!j.isSkinnedMesh&&Wt.skinning===!0||j.isInstancedMesh&&Wt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Wt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Wt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Wt.instancingMorph===!1&&j.morphTexture!==null||Wt.envMap!==Nt||$.fog===!0&&Wt.fog!==_t||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Bt.numPlanes||Wt.numIntersection!==Bt.numIntersection)||Wt.vertexAlphas!==qt||Wt.vertexTangents!==jt||Wt.morphTargets!==Gt||Wt.morphNormals!==re||Wt.morphColors!==de||Wt.toneMapping!==we||Wt.morphTargetsCount!==xe)&&(ae=!0):(ae=!0,Wt.__version=$.version);let rn=Wt.currentProgram;ae===!0&&(rn=wr($,Y,j));let Ji=!1,on=!1,Os=!1;const ye=rn.getUniforms(),Ke=Wt.uniforms;if(at.useProgram(rn.program)&&(Ji=!0,on=!0,Os=!0),$.id!==R&&(R=$.id,on=!0),Ji||O!==P){at.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ye.setValue(L,"projectionMatrix",P.projectionMatrix),ye.setValue(L,"viewMatrix",P.matrixWorldInverse);const Je=ye.map.cameraPosition;Je!==void 0&&Je.setValue(L,ut.setFromMatrixPosition(P.matrixWorld)),rt.logarithmicDepthBuffer&&ye.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ye.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),O!==P&&(O=P,on=!0,Os=!0)}if(j.isSkinnedMesh){ye.setOptional(L,j,"bindMatrix"),ye.setOptional(L,j,"bindMatrixInverse");const Ge=j.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ye.setValue(L,"boneTexture",Ge.boneTexture,Lt))}j.isBatchedMesh&&(ye.setOptional(L,j,"batchingTexture"),ye.setValue(L,"batchingTexture",j._matricesTexture,Lt),ye.setOptional(L,j,"batchingIdTexture"),ye.setValue(L,"batchingIdTexture",j._indirectTexture,Lt),ye.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&ye.setValue(L,"batchingColorTexture",j._colorsTexture,Lt));const dn=K.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&Yt.update(j,K,rn),(on||Wt.receiveShadow!==j.receiveShadow)&&(Wt.receiveShadow=j.receiveShadow,ye.setValue(L,"receiveShadow",j.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Ke.envMap.value=Nt,Ke.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&Y.environment!==null&&(Ke.envMapIntensity.value=Y.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=x_()),on&&(ye.setValue(L,"toneMappingExposure",y.toneMappingExposure),Wt.needsLights&&rd(Ke,Os),_t&&$.fog===!0&&kt.refreshFogUniforms(Ke,_t),kt.refreshMaterialUniforms(Ke,$,k,V,_.state.transmissionRenderTarget[P.id]),mo.upload(L,Hc(Wt),Ke,Lt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(mo.upload(L,Hc(Wt),Ke,Lt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ye.setValue(L,"center",j.center),ye.setValue(L,"modelViewMatrix",j.modelViewMatrix),ye.setValue(L,"normalMatrix",j.normalMatrix),ye.setValue(L,"modelMatrix",j.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ge=$.uniformsGroups;for(let Je=0,na=Ge.length;Je<na;Je++){const Ei=Ge[Je];Ct.update(Ei,rn),Ct.bind(Ei,rn)}}return rn}function rd(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function od(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,Y,K){const $=Mt.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Mt.get(P.texture).__webglTexture=Y,Mt.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){const K=Mt.get(P);K.__webglFramebuffer=Y,K.__useDefaultFramebuffer=Y===void 0};const ad=L.createFramebuffer();this.setRenderTarget=function(P,Y=0,K=0){w=P,A=Y,b=K;let $=!0,j=null,_t=!1,Pt=!1;if(P){const Nt=Mt.get(P);if(Nt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Nt.__webglFramebuffer===void 0)Lt.setupRenderTarget(P);else if(Nt.__hasExternalTextures)Lt.rebindTextures(P,Mt.get(P.texture).__webglTexture,Mt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Gt=P.depthTexture;if(Nt.__boundDepthTexture!==Gt){if(Gt!==null&&Mt.has(Gt)&&(P.width!==Gt.image.width||P.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(P)}}const qt=P.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Pt=!0);const jt=Mt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(jt[Y])?j=jt[Y][K]:j=jt[Y],_t=!0):P.samples>0&&Lt.useMultisampledRTT(P)===!1?j=Mt.get(P).__webglMultisampledFramebuffer:Array.isArray(jt)?j=jt[K]:j=jt,U.copy(P.viewport),I.copy(P.scissor),D=P.scissorTest}else U.copy(it).multiplyScalar(k).floor(),I.copy(gt).multiplyScalar(k).floor(),D=vt;if(K!==0&&(j=ad),at.bindFramebuffer(L.FRAMEBUFFER,j)&&$&&at.drawBuffers(P,j),at.viewport(U),at.scissor(I),at.setScissorTest(D),_t){const Nt=Mt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Nt.__webglTexture,K)}else if(Pt){const Nt=Y;for(let qt=0;qt<P.textures.length;qt++){const jt=Mt.get(P.textures[qt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qt,jt.__webglTexture,K,Nt)}}else if(P!==null&&K!==0){const Nt=Mt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Nt.__webglTexture,K)}R=-1},this.readRenderTargetPixels=function(P,Y,K,$,j,_t,Pt,zt=0){if(!(P&&P.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Mt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){at.bindFramebuffer(L.FRAMEBUFFER,Nt);try{const qt=P.textures[zt],jt=qt.format,Gt=qt.type;if(!rt.textureFormatReadable(jt)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Gt)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-$&&K>=0&&K<=P.height-j&&(P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+zt),L.readPixels(Y,K,$,j,Kt.convert(jt),Kt.convert(Gt),_t))}finally{const qt=w!==null?Mt.get(w).__webglFramebuffer:null;at.bindFramebuffer(L.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(P,Y,K,$,j,_t,Pt,zt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Mt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt)if(Y>=0&&Y<=P.width-$&&K>=0&&K<=P.height-j){at.bindFramebuffer(L.FRAMEBUFFER,Nt);const qt=P.textures[zt],jt=qt.format,Gt=qt.type;if(!rt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+zt),L.readPixels(Y,K,$,j,Kt.convert(jt),Kt.convert(Gt),0);const de=w!==null?Mt.get(w).__webglFramebuffer:null;at.bindFramebuffer(L.FRAMEBUFFER,de);const we=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Xd(L,we,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.deleteBuffer(re),L.deleteSync(we),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,K=0){const $=Math.pow(2,-K),j=Math.floor(P.image.width*$),_t=Math.floor(P.image.height*$),Pt=Y!==null?Y.x:0,zt=Y!==null?Y.y:0;Lt.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,Pt,zt,j,_t),at.unbindTexture()};const ld=L.createFramebuffer(),cd=L.createFramebuffer();this.copyTextureToTexture=function(P,Y,K=null,$=null,j=0,_t=null){_t===null&&(j!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=j,j=0):_t=0);let Pt,zt,Nt,qt,jt,Gt,re,de,we;const Ee=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(K!==null)Pt=K.max.x-K.min.x,zt=K.max.y-K.min.y,Nt=K.isBox3?K.max.z-K.min.z:1,qt=K.min.x,jt=K.min.y,Gt=K.isBox3?K.min.z:0;else{const dn=Math.pow(2,-j);Pt=Math.floor(Ee.width*dn),zt=Math.floor(Ee.height*dn),P.isDataArrayTexture?Nt=Ee.depth:P.isData3DTexture?Nt=Math.floor(Ee.depth*dn):Nt=1,qt=0,jt=0,Gt=0}$!==null?(re=$.x,de=$.y,we=$.z):(re=0,de=0,we=0);const xe=Kt.convert(Y.format),Wt=Kt.convert(Y.type);let be;Y.isData3DTexture?(Lt.setTexture3D(Y,0),be=L.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Lt.setTexture2DArray(Y,0),be=L.TEXTURE_2D_ARRAY):(Lt.setTexture2D(Y,0),be=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment);const ae=L.getParameter(L.UNPACK_ROW_LENGTH),rn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ji=L.getParameter(L.UNPACK_SKIP_PIXELS),on=L.getParameter(L.UNPACK_SKIP_ROWS),Os=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qt),L.pixelStorei(L.UNPACK_SKIP_ROWS,jt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gt);const ye=P.isDataArrayTexture||P.isData3DTexture,Ke=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){const dn=Mt.get(P),Ge=Mt.get(Y),Je=Mt.get(dn.__renderTarget),na=Mt.get(Ge.__renderTarget);at.bindFramebuffer(L.READ_FRAMEBUFFER,Je.__webglFramebuffer),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let Ei=0;Ei<Nt;Ei++)ye&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(P).__webglTexture,j,Gt+Ei),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(Y).__webglTexture,_t,we+Ei)),L.blitFramebuffer(qt,jt,Pt,zt,re,de,Pt,zt,L.DEPTH_BUFFER_BIT,L.NEAREST);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||Mt.has(P)){const dn=Mt.get(P),Ge=Mt.get(Y);at.bindFramebuffer(L.READ_FRAMEBUFFER,ld),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,cd);for(let Je=0;Je<Nt;Je++)ye?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,j,Gt+Je):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,j),Ke?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ge.__webglTexture,_t,we+Je):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ge.__webglTexture,_t),j!==0?L.blitFramebuffer(qt,jt,Pt,zt,re,de,Pt,zt,L.COLOR_BUFFER_BIT,L.NEAREST):Ke?L.copyTexSubImage3D(be,_t,re,de,we+Je,qt,jt,Pt,zt):L.copyTexSubImage2D(be,_t,re,de,qt,jt,Pt,zt);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ke?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(be,_t,re,de,we,Pt,zt,Nt,xe,Wt,Ee.data):Y.isCompressedArrayTexture?L.compressedTexSubImage3D(be,_t,re,de,we,Pt,zt,Nt,xe,Ee.data):L.texSubImage3D(be,_t,re,de,we,Pt,zt,Nt,xe,Wt,Ee):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_t,re,de,Pt,zt,xe,Wt,Ee.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_t,re,de,Ee.width,Ee.height,xe,Ee.data):L.texSubImage2D(L.TEXTURE_2D,_t,re,de,Pt,zt,xe,Wt,Ee);L.pixelStorei(L.UNPACK_ROW_LENGTH,ae),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ji),L.pixelStorei(L.UNPACK_SKIP_ROWS,on),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Os),_t===0&&Y.generateMipmaps&&L.generateMipmap(be),at.unbindTexture()},this.initRenderTarget=function(P){Mt.get(P).__webglFramebuffer===void 0&&Lt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Lt.setTextureCube(P,0):P.isData3DTexture?Lt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Lt.setTexture2DArray(P,0):Lt.setTexture2D(P,0),at.unbindTexture()},this.resetState=function(){A=0,b=0,w=null,at.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Cc={"zh-Hant":{title:"霓虹香港漂流島",eyebrow:"以霓虹想像香港",district:"霓虹街區",base:"底座",description:"霓虹香港漂流島：唐樓、街坊、海濱電車與碼頭渡輪。",footer:"緊湊街坊 · 海濱電車 · 碼頭渡輪",baseFooter:"不規則巖岸 · 鋪地與台階 · 東北高地",free:"自由漫遊",return:"返回全島",reset:"重設視角",zoomIn:"放大模型",zoomOut:"縮小模型",cameraTools:"模型視角控制",orbitHint:"拖動旋轉 · 滾輪縮放 · WASD漫遊",fixedHint:"固定檢查視角",freeHint:"WASD移動 · 拖動環顧 · Q/E升降",roamLine1:"WASD 移動 · 拖動滑鼠環顧 · Q/E 升降",roamLine2:"Shift 加速 · Esc 返回全島",canvasOrbit:"霓虹香港漂流島：拖動旋轉，滾輪縮放，WASD進入漫遊。",canvasFree:"自由鏡頭：WASD移動，拖動環顧，Q/E升降，Shift加速，Esc返回全島。",canvasFixed:"固定檢查視角的霓虹香港漂流島模型",loading:"正在搭建霓虹街區",errorTitle:"模型暫時無法顯示",errorHelp:"請使用支援 WebGL 2 的瀏覽器，並開啟圖形加速後重新載入。",errorPrefix:"載入模型時遇到問題：",webglUnavailable:"瀏覽器的圖形渲染後端目前不可用，無法顯示3D場景。",contextLost:"繪圖環境已中斷，請重新載入。",environment:"時光與天氣",environmentLabel:"時間和天氣設定",time:"場景時間",timeRange:"24小時時間",presets:"時間預設",dawn:"凌晨",sunrise:"日出",noon:"正午",sunset:"日落",night:"夜晚",weather:"天氣",clear:"晴天",drizzle:"小雨",rain:"大雨",storm:"雷暴",snow:"飄雪",play:"播放晝夜",pause:"暫停晝夜",lightning:"閃電",caption:"手動設定島上的此刻",phaseDawn:"晨曦",phaseDay:"白晝",language:"語言",signLoading:"正在切換招牌…",signError:"招牌未能載入，請再試一次。"},en:{title:"Neon Drifting Island",eyebrow:"IMAGINING HONG KONG THROUGH NEON",district:"Neon neighbourhood",base:"Island base",description:"A neon Hong Kong island with tong lau, wandering neighbours, a coastal tram and a harbour ferry.",footer:"Tong lau · Coastal tram · Harbour ferry",baseFooter:"Rocky shore · Paving and steps · Northeast hill",free:"Free roam",return:"Island view",reset:"Reset view",zoomIn:"Zoom in",zoomOut:"Zoom out",cameraTools:"Camera controls",orbitHint:"Drag to orbit · Scroll to zoom · WASD to roam",fixedHint:"Fixed inspection view",freeHint:"WASD move · Drag to look · Q/E rise and fall",roamLine1:"WASD move · Drag to look · Q/E rise and fall",roamLine2:"Shift faster · Esc returns to island view",canvasOrbit:"Neon Drifting Island: drag to orbit, scroll to zoom, WASD to enter free roam.",canvasFree:"Free camera: WASD move, drag to look, Q/E rise and fall, Shift faster, Esc returns to island view.",canvasFixed:"Fixed inspection view of Neon Drifting Island",loading:"Building the neon neighbourhood",errorTitle:"The scene cannot be displayed",errorHelp:"Use a browser with WebGL 2 and enable graphics acceleration, then reload.",errorPrefix:"Unable to load the scene: ",webglUnavailable:"The browser graphics backend is unavailable. The 3D scene cannot be displayed.",contextLost:"The graphics context was interrupted. Please reload.",environment:"Time & weather",environmentLabel:"Time and weather settings",time:"Scene time",timeRange:"24-hour time",presets:"Time presets",dawn:"Late night",sunrise:"Sunrise",noon:"Noon",sunset:"Sunset",night:"Night",weather:"Weather",clear:"Clear",drizzle:"Light rain",rain:"Heavy rain",storm:"Thunderstorm",snow:"Snow",play:"Play day cycle",pause:"Pause day cycle",lightning:"Lightning",caption:"Set this moment on the island",phaseDawn:"Dawn",phaseDay:"Daytime",language:"Language",signLoading:"Changing signs…",signError:"Signs could not load. Please try again."}};let Ds="zh-Hant";var Fu;try{const i=(Fu=globalThis.localStorage)==null?void 0:Fu.getItem("neon-language-v1");Cc[i]&&(Ds=i)}catch{}const jl=new Set,Pf=()=>Ds,pe=i=>Cc[Ds][i]||i;function __(i){var t;if(Cc[i]){Ds=i,globalThis.document&&(document.documentElement.lang=i);try{(t=globalThis.localStorage)==null||t.setItem("neon-language-v1",i)}catch{}for(const e of jl)e(i)}}function Zo(i){return jl.add(i),()=>jl.delete(i)}function To(i=document){for(const t of i.querySelectorAll("[data-i18n]"))t.textContent=pe(t.dataset.i18n);for(const t of i.querySelectorAll("[data-i18n-label]"))t.setAttribute("aria-label",pe(t.dataset.i18nLabel));for(const t of i.querySelectorAll("[data-i18n-title]"))t.title=pe(t.dataset.i18nTitle)}function v_(i){i.innerHTML='<button type="button" data-language="zh-Hant" lang="zh-Hant">繁中</button><button type="button" data-language="en" lang="en">English</button><span id="language-status" role="status" hidden></span>';for(const e of i.querySelectorAll("button"))e.addEventListener("click",()=>__(e.dataset.language));function t(){i.setAttribute("aria-label",pe("language"));for(const e of i.querySelectorAll("button"))e.setAttribute("aria-pressed",String(e.dataset.language===Ds))}Zo(t),t(),document.documentElement.lang=Ds,i.addEventListener("keydown",e=>e.stopPropagation())}const Ko=[["B01","milk-tea","奶茶","#71e4d7"],["B02","vinyl","唱片","#ef8bbd"],["B03","goods","百貨","#f3c47e"],["B04","provisions","辦館","#71e4d7"],["B05","books","書局","#ef8bbd"],["B06","medicine","藥房","#90e4bd"],["B07","home","安居","#ed929f"],["B08","sea-view","海景","#7ad4e2"],["B10","store","士多","#f3c47e"],["B11","tailor","裁縫","#ef8bbd"],["B12","shoe-repair","修鞋","#f3c47e"],["B13","groceries","雜貨","#71e4d7"],["B14","electric","電器","#ef8bbd"]].map(([i,t,e,n])=>({asset:i,id:t,label:e,color:n,texture:"neon-"+t})),ou=["cafe-sign","records-sign","emporium-sign","general-sign","books-sign","pharmacy-sign","mei-wah-store-sign","wing-on-sign","sun-kee-sign","shun-fat-sign","kam-wah-sign","wing-shun-photo-sign","community-note","cafe-menu","tram-destination","tram-stops","ferry-name","poster-0","poster-1","poster-2",...Ko.map(i=>i.texture)];function b_(i,t,{loader:e=new Sf,status:n=document.querySelector("#language-status")}={}){let s,r=0;const o=[];i.traverse(l=>{var c;if(l.isMesh)for(const h of Array.isArray(l.material)?l.material:[l.material])for(const f of["map","emissiveMap"])ou.includes((c=h==null?void 0:h[f])==null?void 0:c.name)&&o.push({material:h,slot:f,key:h[f].name})});async function a(l=Pf()){const c=++r;try{n&&(n.hidden=!1,n.textContent=pe("signLoading"));let h=t;if(l==="en"&&(s??(s=Promise.all(ou.map(async f=>{const u=await e.loadAsync("/textures/town/en/"+f+".png");return u.colorSpace=Ve,u.anisotropy=4,u.name=f,[f,u]})).then(f=>Object.fromEntries(f)).catch(f=>{throw s=null,f})),h=await s),c!==r)return!1;for(const{material:f,slot:u,key:d}of o)f[u]=h[d],f.needsUpdate=!0;return n&&(n.hidden=!0),!0}catch(h){return c===r&&n&&(n.hidden=!1,n.textContent=pe("signError")),console.error("Scene language texture load failed",h),!1}}return{apply:a,targets:o}}function vs(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2246822519);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function xs(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o);return $t.lerp($t.lerp(vs(n,s,e),vs(n+1,s,e),a),$t.lerp(vs(n,s+1,e),vs(n+1,s+1,e),a),l)}function to(i,t,e=!1){const n=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let o=0;o<i;o++){const a=t(o,r),l=Array.isArray(a)?a:[a,a,a],c=(r*i+o)*4;for(let h=0;h<3;h++)n[c+h]=Math.round($t.clamp(l[h],0,1)*255);n[c+3]=255}const s=new Bo(n,i,i);return s.wrapS=s.wrapT=rr,s.magFilter=fn,s.minFilter=fi,s.generateMipmaps=!0,s.anisotropy=4,s.colorSpace=e?Ve:Un,s.needsUpdate=!0,s}function y_(){const i=to(128,(s,r)=>{const o=.93+.035*(xs(s/15,r/15,88)-.5)+.018*(vs(s,r,17)-.5);return[o*.994,o*.996,o]},!0),t=to(256,(s,r)=>{const o=xs(s/39,r/39,123),a=Math.max(0,1-Math.abs(o-.48)/.015);return .49+.055*(xs(s/8,r/8,126)-.5)-.16*a}),e=to(128,(s,r)=>.48+.11*(xs(s/7,r/7,31)-.5)+.055*(vs(s,r,51)-.5));function n(s,r){const o=to(128,(a,l)=>{const c=xs(a/33,l/33,r)+.18*xs(a/10,l/10,r+1),h=$t.smoothstep(c,.58,.78);return .96-s*h});return o.repeat.set(.35,.35),o}return{grain:i,relief:e,rockRelief:t,wetStreet:n(.52,77),dampCourt:n(.29,81),dryRock:n(.08,91)}}function M_(){const{grain:i,relief:t,rockRelief:e,wetStreet:n,dampCourt:s,dryRock:r}=y_(),o=(a,l={})=>new Fe({color:a,roughness:.9,map:i,bumpMap:t,bumpScale:.014,...l});return{rock:new Fe({color:"#ffffff",vertexColors:!0,map:i,bumpMap:e,bumpScale:.02,flatShading:!0,roughness:.98,roughnessMap:r,side:Qe}),ground:o("#76696c"),stairBody:o("#89767c"),streetSurface:new Fe({color:"#ffffff",vertexColors:!0,map:i,bumpMap:t,bumpScale:.016,roughness:.52,roughnessMap:n}),pavingSurface:new Fe({color:"#ffffff",vertexColors:!0,map:i,bumpMap:t,bumpScale:.018,roughness:.86,roughnessMap:s}),retaining:["#81747a","#8d777b","#927d7e","#807078"].map(a=>o(a)),lots:["#8c7c7a","#867779","#93817e","#8a7b7d","#95837e","#82767a"].map(a=>o(a)),street:o("#65575b",{roughness:.52,roughnessMap:n}),streetTiles:["#796965","#806b65","#79686b","#746569","#866f68","#78696b"].map(a=>o(a,{roughness:.52,roughnessMap:n})),curb:[o("#b29b8d"),o("#95837f"),o("#a88e84")],wall:[o("#977c70"),o("#a58c7b"),o("#8e776f"),o("#b19a82")],darkMortar:o("#675f56"),slate:o("#938775")}}const ti=11102230246251565e-32,ke=134217729,S_=(3+8*ti)*ti;function Ba(i,t,e,n,s){let r,o,a,l,c=t[0],h=n[0],f=0,u=0;h>c==h>-c?(r=c,c=t[++f]):(r=h,h=n[++u]);let d=0;if(f<i&&u<e)for(h>c==h>-c?(o=c+r,a=r-(o-c),c=t[++f]):(o=h+r,a=r-(o-h),h=n[++u]),r=o,a!==0&&(s[d++]=a);f<i&&u<e;)h>c==h>-c?(o=r+c,l=o-r,a=r-(o-l)+(c-l),c=t[++f]):(o=r+h,l=o-r,a=r-(o-l)+(h-l),h=n[++u]),r=o,a!==0&&(s[d++]=a);for(;f<i;)o=r+c,l=o-r,a=r-(o-l)+(c-l),c=t[++f],r=o,a!==0&&(s[d++]=a);for(;u<e;)o=r+h,l=o-r,a=r-(o-l)+(h-l),h=n[++u],r=o,a!==0&&(s[d++]=a);return(r!==0||d===0)&&(s[d++]=r),d}function w_(i,t){let e=t[0];for(let n=1;n<i;n++)e+=t[n];return e}function pt(i){return new Float64Array(i)}const E_=(3+16*ti)*ti,T_=(2+12*ti)*ti,A_=(9+64*ti)*ti*ti,gs=pt(4),au=pt(8),lu=pt(12),cu=pt(16),We=pt(4);function C_(i,t,e,n,s,r,o){let a,l,c,h,f,u,d,p,g,m,x,v,_,M,S,y,E,A;const b=i-s,w=e-s,R=t-r,O=n-r;M=b*O,u=ke*b,d=u-(u-b),p=b-d,u=ke*O,g=u-(u-O),m=O-g,S=p*m-(M-d*g-p*g-d*m),y=R*w,u=ke*R,d=u-(u-R),p=R-d,u=ke*w,g=u-(u-w),m=w-g,E=p*m-(y-d*g-p*g-d*m),x=S-E,f=S-x,gs[0]=S-(x+f)+(f-E),v=M+x,f=v-M,_=M-(v-f)+(x-f),x=_-y,f=_-x,gs[1]=_-(x+f)+(f-y),A=v+x,f=A-v,gs[2]=v-(A-f)+(x-f),gs[3]=A;let U=w_(4,gs),I=T_*o;if(U>=I||-U>=I||(f=i-b,a=i-(b+f)+(f-s),f=e-w,c=e-(w+f)+(f-s),f=t-R,l=t-(R+f)+(f-r),f=n-O,h=n-(O+f)+(f-r),a===0&&l===0&&c===0&&h===0)||(I=A_*o+S_*Math.abs(U),U+=b*h+O*a-(R*c+w*l),U>=I||-U>=I))return U;M=a*O,u=ke*a,d=u-(u-a),p=a-d,u=ke*O,g=u-(u-O),m=O-g,S=p*m-(M-d*g-p*g-d*m),y=l*w,u=ke*l,d=u-(u-l),p=l-d,u=ke*w,g=u-(u-w),m=w-g,E=p*m-(y-d*g-p*g-d*m),x=S-E,f=S-x,We[0]=S-(x+f)+(f-E),v=M+x,f=v-M,_=M-(v-f)+(x-f),x=_-y,f=_-x,We[1]=_-(x+f)+(f-y),A=v+x,f=A-v,We[2]=v-(A-f)+(x-f),We[3]=A;const D=Ba(4,gs,4,We,au);M=b*h,u=ke*b,d=u-(u-b),p=b-d,u=ke*h,g=u-(u-h),m=h-g,S=p*m-(M-d*g-p*g-d*m),y=R*c,u=ke*R,d=u-(u-R),p=R-d,u=ke*c,g=u-(u-c),m=c-g,E=p*m-(y-d*g-p*g-d*m),x=S-E,f=S-x,We[0]=S-(x+f)+(f-E),v=M+x,f=v-M,_=M-(v-f)+(x-f),x=_-y,f=_-x,We[1]=_-(x+f)+(f-y),A=v+x,f=A-v,We[2]=v-(A-f)+(x-f),We[3]=A;const z=Ba(D,au,4,We,lu);M=a*h,u=ke*a,d=u-(u-a),p=a-d,u=ke*h,g=u-(u-h),m=h-g,S=p*m-(M-d*g-p*g-d*m),y=l*c,u=ke*l,d=u-(u-l),p=l-d,u=ke*c,g=u-(u-c),m=c-g,E=p*m-(y-d*g-p*g-d*m),x=S-E,f=S-x,We[0]=S-(x+f)+(f-E),v=M+x,f=v-M,_=M-(v-f)+(x-f),x=_-y,f=_-x,We[1]=_-(x+f)+(f-y),A=v+x,f=A-v,We[2]=v-(A-f)+(x-f),We[3]=A;const G=Ba(z,lu,4,We,cu);return cu[G-1]}function eo(i,t,e,n,s,r){const o=(t-r)*(e-s),a=(i-s)*(n-r),l=o-a,c=Math.abs(o+a);return Math.abs(l)>=E_*c?l:-C_(i,t,e,n,s,r,c)}pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(8);pt(8);pt(8);pt(4);pt(8);pt(8);pt(16);pt(12);pt(192);pt(192);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(8);pt(8);pt(8);pt(8);pt(8);pt(8);pt(8);pt(8);pt(8);pt(4);pt(4);pt(4);pt(8);pt(16);pt(16);pt(16);pt(32);pt(32);pt(48);pt(64);pt(1152);pt(1152);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(4);pt(24);pt(24);pt(24);pt(24);pt(24);pt(24);pt(24);pt(24);pt(24);pt(24);pt(1152);pt(1152);pt(1152);pt(1152);pt(1152);pt(2304);pt(2304);pt(3456);pt(5760);pt(8);pt(8);pt(8);pt(16);pt(24);pt(48);pt(48);pt(96);pt(192);pt(384);pt(384);pt(384);pt(768);pt(96);pt(96);pt(96);pt(1152);const hu=Math.pow(2,-52),no=new Uint32Array(512);class yr{static from(t,e=I_,n=U_){const s=t.length,r=new Float64Array(s*2);for(let o=0;o<s;o++){const a=t[o];r[2*o]=e(a),r[2*o+1]=n(a)}return new yr(r)}constructor(t){const e=t.length>>1;if(e>0&&typeof t[0]!="number")throw new Error("Expected coords to contain numbers.");this.coords=t;const n=Math.max(2*e-5,0);this._triangles=new Uint32Array(n*3),this._halfedges=new Int32Array(n*3),this._hashSize=Math.ceil(Math.sqrt(e)),this._hullPrev=new Uint32Array(e),this._hullNext=new Uint32Array(e),this._hullTri=new Uint32Array(e),this._hullHash=new Int32Array(this._hashSize),this._ids=new Uint32Array(e),this._dists=new Float64Array(e),this.update()}update(){const{coords:t,_hullPrev:e,_hullNext:n,_hullTri:s,_hullHash:r}=this,o=t.length>>1;let a=1/0,l=1/0,c=-1/0,h=-1/0;for(let b=0;b<o;b++){const w=t[2*b],R=t[2*b+1];w<a&&(a=w),R<l&&(l=R),w>c&&(c=w),R>h&&(h=R),this._ids[b]=b}const f=(a+c)/2,u=(l+h)/2;let d,p,g;for(let b=0,w=1/0;b<o;b++){const R=ka(f,u,t[2*b],t[2*b+1]);R<w&&(d=b,w=R)}const m=t[2*d],x=t[2*d+1];for(let b=0,w=1/0;b<o;b++){if(b===d)continue;const R=ka(m,x,t[2*b],t[2*b+1]);R<w&&R>0&&(p=b,w=R)}let v=t[2*p],_=t[2*p+1],M=1/0;for(let b=0;b<o;b++){if(b===d||b===p)continue;const w=D_(m,x,v,_,t[2*b],t[2*b+1]);w<M&&(g=b,M=w)}let S=t[2*g],y=t[2*g+1];if(M===1/0){for(let R=0;R<o;R++)this._dists[R]=t[2*R]-t[0]||t[2*R+1]-t[1];bs(this._ids,this._dists,0,o-1);const b=new Uint32Array(o);let w=0;for(let R=0,O=-1/0;R<o;R++){const U=this._ids[R],I=this._dists[U];I>O&&(b[w++]=U,O=I)}this.hull=b.subarray(0,w),this.triangles=new Uint32Array(0),this.halfedges=new Uint32Array(0);return}if(eo(m,x,v,_,S,y)<0){const b=p,w=v,R=_;p=g,v=S,_=y,g=b,S=w,y=R}const E=L_(m,x,v,_,S,y);this._cx=E.x,this._cy=E.y;for(let b=0;b<o;b++)this._dists[b]=ka(t[2*b],t[2*b+1],E.x,E.y);bs(this._ids,this._dists,0,o-1),this._hullStart=d;let A=3;n[d]=e[g]=p,n[p]=e[d]=g,n[g]=e[p]=d,s[d]=0,s[p]=1,s[g]=2,r.fill(-1),r[this._hashKey(m,x)]=d,r[this._hashKey(v,_)]=p,r[this._hashKey(S,y)]=g,this.trianglesLen=0,this._addTriangle(d,p,g,-1,-1,-1);for(let b=0,w,R;b<this._ids.length;b++){const O=this._ids[b],U=t[2*O],I=t[2*O+1];if(b>0&&Math.abs(U-w)<=hu&&Math.abs(I-R)<=hu||(w=U,R=I,O===d||O===p||O===g))continue;let D=0;for(let k=0,q=this._hashKey(U,I);k<this._hashSize&&(D=r[(q+k)%this._hashSize],!(D!==-1&&D!==n[D]));k++);D=e[D];let z=D,G;for(;G=n[z],eo(U,I,t[2*z],t[2*z+1],t[2*G],t[2*G+1])>=0;)if(z=G,z===D){z=-1;break}if(z===-1)continue;let F=this._addTriangle(z,O,n[z],-1,-1,s[z]);s[O]=this._legalize(F+2),s[z]=F,A++;let V=n[z];for(;G=n[V],eo(U,I,t[2*V],t[2*V+1],t[2*G],t[2*G+1])<0;)F=this._addTriangle(V,O,G,s[O],-1,s[V]),s[O]=this._legalize(F+2),n[V]=V,A--,V=G;if(z===D)for(;G=e[z],eo(U,I,t[2*G],t[2*G+1],t[2*z],t[2*z+1])<0;)F=this._addTriangle(G,O,z,-1,s[z],s[G]),this._legalize(F+2),s[G]=F,n[z]=z,A--,z=G;this._hullStart=e[O]=z,n[z]=e[V]=O,n[O]=V,r[this._hashKey(U,I)]=O,r[this._hashKey(t[2*z],t[2*z+1])]=z}this.hull=new Uint32Array(A);for(let b=0,w=this._hullStart;b<A;b++)this.hull[b]=w,w=n[w];this.triangles=this._triangles.subarray(0,this.trianglesLen),this.halfedges=this._halfedges.subarray(0,this.trianglesLen)}_hashKey(t,e){return Math.floor(R_(t-this._cx,e-this._cy)*this._hashSize)%this._hashSize}_legalize(t){const{_triangles:e,_halfedges:n,coords:s}=this;let r=0,o=0;for(;;){const a=n[t],l=t-t%3;if(o=l+(t+2)%3,a===-1){if(r===0)break;t=no[--r];continue}const c=a-a%3,h=l+(t+1)%3,f=c+(a+2)%3,u=e[o],d=e[t],p=e[h],g=e[f];if(P_(s[2*u],s[2*u+1],s[2*d],s[2*d+1],s[2*p],s[2*p+1],s[2*g],s[2*g+1])){e[t]=g,e[a]=u;const x=n[f];if(x===-1){let _=this._hullStart;do{if(this._hullTri[_]===f){this._hullTri[_]=t;break}_=this._hullPrev[_]}while(_!==this._hullStart)}this._link(t,x),this._link(a,n[o]),this._link(o,f);const v=c+(a+1)%3;r<no.length&&(no[r++]=v)}else{if(r===0)break;t=no[--r]}}return o}_link(t,e){this._halfedges[t]=e,e!==-1&&(this._halfedges[e]=t)}_addTriangle(t,e,n,s,r,o){const a=this.trianglesLen;return this._triangles[a]=t,this._triangles[a+1]=e,this._triangles[a+2]=n,this._link(a,s),this._link(a+1,r),this._link(a+2,o),this.trianglesLen+=3,a}}function R_(i,t){const e=i/(Math.abs(i)+Math.abs(t));return(t>0?3-e:1+e)/4}function ka(i,t,e,n){const s=i-e,r=t-n;return s*s+r*r}function P_(i,t,e,n,s,r,o,a){const l=i-o,c=t-a,h=e-o,f=n-a,u=s-o,d=r-a,p=l*l+c*c,g=h*h+f*f,m=u*u+d*d;return l*(f*m-g*d)-c*(h*m-g*u)+p*(h*d-f*u)<0}function D_(i,t,e,n,s,r){const o=e-i,a=n-t,l=s-i,c=r-t,h=o*o+a*a,f=l*l+c*c,u=.5/(o*c-a*l),d=(c*h-a*f)*u,p=(o*f-l*h)*u;return d*d+p*p}function L_(i,t,e,n,s,r){const o=e-i,a=n-t,l=s-i,c=r-t,h=o*o+a*a,f=l*l+c*c,u=.5/(o*c-a*l),d=i+(c*h-a*f)*u,p=t+(o*f-l*h)*u;return{x:d,y:p}}function bs(i,t,e,n){if(n-e<=20)for(let s=e+1;s<=n;s++){const r=i[s],o=t[r];let a=s-1;for(;a>=e&&t[i[a]]>o;)i[a+1]=i[a--];i[a+1]=r}else{const s=e+n>>1;let r=e+1,o=n;Ys(i,s,r),t[i[e]]>t[i[n]]&&Ys(i,e,n),t[i[r]]>t[i[n]]&&Ys(i,r,n),t[i[e]]>t[i[r]]&&Ys(i,e,r);const a=i[r],l=t[a];for(;;){do r++;while(t[i[r]]<l);do o--;while(t[i[o]]>l);if(o<r)break;Ys(i,r,o)}i[e+1]=i[o],i[o]=a,n-r+1>=o-e?(bs(i,t,r,n),bs(i,t,e,o-1)):(bs(i,t,e,o-1),bs(i,t,r,n))}}function Ys(i,t,e){const n=i[t];i[t]=i[e],i[e]=n}function I_(i){return i[0]}function U_(i){return i[1]}const ce={deckY:3.22,railY:3.32,wireY:8.29,bedWidth:2.6,reservationWidth:3.4,gauge:1.12,points:[[-22.7,3.22,-7],[-21.1,3.22,-.5],[-21.4,3.22,7],[-19.6,3.22,14],[-17,3.22,20],[-14.8,3.22,25.2],[-9.8,3.22,26.3],[-5,3.22,25.3],[-1.7,3.22,21.7],[2,3.22,21.1],[7.8,3.22,21.2]],stops:[{id:"west",name:"西岸站",target:[-21.8,-3.5],side:1},{id:"cafe",name:"海風站",target:[-5.5,25.3],side:-1},{id:"pier",name:"碼頭站",target:[6.5,21.4],side:-1}]},ve=new Vo(ce.points.map(i=>new C(...i)),!1,"centripetal");ve.arcLengthDivisions=1e3;const Bi=ve.getLength(),bn=ce.stops.map(i=>{let t=1/0,e=0;for(let a=0;a<=1e3;a++){const l=ve.getPointAt(a/1e3),c=Math.hypot(l.x-i.target[0],l.z-i.target[1]);c<t&&(t=c,e=a/1e3)}const n=$t.clamp(e*Bi,3.1,Bi-3.1);e=n/Bi;const s=ve.getPointAt(e),r=ve.getTangentAt(e).setY(0).normalize(),o=new C(-r.z,0,r.x);return{...i,u:e,distance:n,position:s,tangent:r,normal:o}}),uu=57*Math.PI/180;function Df([i,t],e=3.12){return[(i-768)/19.2,((t-520)/19.2+e*Math.cos(uu))/Math.sin(uu)]}const fu=(i,t)=>i.map(e=>Df(e,t)),Mi=(i,t,e)=>({knots:i.map((n,s)=>s/(i.length-1)),front:fu(i,e),back:fu(t,e)}),Ln=Mi([[626,680],[611,588],[596,518]],[[424,706],[399,598],[374,490]],11.52),gn={knots:[0,1],vKnots:[0,.5,1],front:[Ln.back[0],Ln.front[0]],back:[Ln.back.at(-1),Ln.front.at(-1)],rows:[[Ln.back.at(-1),Ln.front.at(-1)],[Ln.back[1],Ln.front[1]],[Ln.back[0],Ln.front[0]]]},Jo=Mi([[596,518],[580,413],[565,345],[557,327],[554,309]],[[374,490],[344,375],[320,304],[402,304],[402,213]],11.52);Jo.knots=[0,.45,.75,.83,1];const Rc=Mi([[537,284],[595,249]],[[441,160],[500,130]],14.45),Pc=Mi([[595,249],[658,184]],[[500,130],[565,90]],14.45),Dc=Mi([[731,228],[852,174]],[[649,90],[750,40]],14.45);for(const i of[Rc,Pc,Dc])for(const t of[i.front,i.back])for(const e of t)e[1]-=1.15;const Gi=Mi([[840,328],[840,500]],[[985,328],[985,500]],14.55),Rn=Mi([[840,500],[866,616],[880,689]],[[985,500],[996,616],[1007,689]],11.75);Rn.front[0]=[...Gi.front.at(-1)];Rn.back[0]=[...Gi.back.at(-1)];const Ne=Mi([[1007,689],[1217,679]],[[985,473],[1181,482]],11.75);Ne.front[0]=[...Rn.back.at(-1)];const Ni=Rn.back[0],Zl=Rn.back.at(-1),Kl=Ne.back[0][1];Ne.back[0]=[Ni[0],Kl];const Lf=(Ni[1]-Kl)/(Zl[1]-Kl),N_=Ne.back[1].map((i,t)=>i+(Ne.front[1][t]-i)*Lf);Ne.vKnots=[0,Lf,1];Ne.rows=[Ne.back,[[...Ni],N_],Ne.front];for(let i=1;i<Rn.back.length-1;i++){const t=(Rn.back[i][1]-Ni[1])/(Zl[1]-Ni[1]);Rn.back[i][0]=Ni[0]+(Zl[0]-Ni[0])*t}const F_=new Set([Gi,Rn,Ne].flatMap(i=>[...i.front,...i.back,...(i.rows||[]).flat()]));for(const i of F_)i[0]=3.75+(i[0]-3.75)*.75,i[1]=18+(i[1]-18)*.78;const gr=[...gn.back[0]],_r=[...gn.back[1]],du=Math.hypot(_r[0]-gr[0],_r[1]-gr[1]),ys=[(_r[0]-gr[0])/du,(_r[1]-gr[1])/du],io=[-ys[1],ys[0]],so=gr.map((i,t)=>(i+_r[t])/2),O_=new Set([gn,Jo].flatMap(i=>[...i.front,...i.back,...(i.rows||[]).flat()]));for(const i of O_){const t=i[0]-so[0],e=i[1]-so[1],n=(t*ys[0]+e*ys[1])*.72,s=t*io[0]+e*io[1],r=s*(s>=0?.72:.5);i[0]=so[0]+1.4+ys[0]*n+io[0]*r,i[1]=so[1]+ys[1]*n+io[1]*r}const If=[-(gn.front[0][1]-gn.back[0][1]),gn.front[0][0]-gn.back[0][0]],z_=Math.hypot(...If),Ao=i=>i.map((t,e)=>t+If[e]/z_*2.6),pu=gn.back[0],Co=gn.rows[1][0],mu=gn.front[0],Uf={knots:[0,1],front:[Ao(pu),Ao(Co)],back:[pu,Co]},Nf={knots:[0,1],front:[Ao(Co),Ao(mu)],back:[Co,mu]},Ff={knots:[0,1],front:[[-12.1,22.3],[-12.5,18.4]],back:[[-16.6,22.3],[-17,18.4]]},Of={knots:[0,1],front:[[3.75,-1.6],Gi.front[0]],back:[[9.4140625,-1.6],Gi.back[0]]},xu=i=>Ne.back[0][1]+(Ne.back[1][1]-Ne.back[0][1])*(i-Ne.back[0][0])/(Ne.back[1][0]-Ne.back[0][0]),zf={knots:[0,1],front:[[13.8,2.02969309107816],[9.4140625,2.02969309107816]],back:[[13.8,xu(13.8)],[9.4140625,xu(9.4140625)]]},Bf={knots:[0,.64,1],front:[[-19,-9.5],[-18.6,-6.42],[-18.5,-4.8]],back:[[-13.45,-9.5],[-11.45,-6.42],[-11.45,-4.8]]},B_={B15:Bf,B10:Ff,B11:Uf,B12:Nf,B13:Of,B14:zf},Ro={B01:gn,B02:Ne,B03:Jo,B04:Pc,B05:Gi,B06:Rn,B07:Rc,B08:Dc,...B_},Va={west:4,east:-2.4,northwest:1.4};for(const[i,t]of[[["B01","B03","B10","B11","B12"],Va.west],[["B02","B05","B06","B13","B14"],Va.east],[["B04","B07"],Va.northwest]]){const e=new Set(i.flatMap(n=>{const s=Ro[n];return[...s.front,...s.back,...(s.rows||[]).flat()]}));for(const n of e)n[0]+=t}function pi(i){return i.rows?[...i.front,...i.rows.slice(1,-1).reverse().map(t=>t.at(-1)),...[...i.back].reverse(),...i.rows.slice(1,-1).map(t=>t[0])]:[...i.front,...[...i.back].reverse()]}function k_(i){const t=Ro[i.id];if(!t)return{...i,w:7.4,d:5.8,y:i.id==="B09"?13.3:i.y};const e=pi(t),n=e.reduce((f,u)=>f+u[0],0)/e.length,s=e.reduce((f,u)=>f+u[1],0)/e.length,r=t.front[0],o=t.front.at(-1),a=Math.atan2(r[1]-o[1],o[0]-r[0]),l=f=>f.slice(1).reduce((u,d,p)=>u+Math.hypot(d[0]-f[p][0],d[1]-f[p][1]),0),c=(l(t.front)+l(t.back))/2,h=t.front.reduce((f,u,d)=>f+Math.hypot(u[0]-t.back[d][0],u[1]-t.back[d][1]),0)/t.front.length;return{...i,x:n,z:s,w:c,d:h,rotation:a,y:["B04","B07","B08"].includes(i.id)?3.25:i.y,form:t,partySides:{B01:[2,3],B03:[3],B04:[3],B07:[1],B05:[1,2,3],B06:[2,3],B02:[2,3],B10:[],B11:[1,2],B12:[2,3],B13:[1],B14:[1,2]}[i.id]||[],escapeSide:i.id==="B03"?2:void 0}}const V_=[[716,853],[738,780],[737,707],[720,630],[714,548],[729,465],[760,390],[797,355],[817,334]],Jl=V_.map(i=>{const[t,e]=Df(i,3);return[t+.4,e]});function Ha(i){const t=[...i].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),e=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[],s=[];for(const r of t){for(;n.length>1&&e(n.at(-2),n.at(-1),r)<=0;)n.pop();n.push(r)}for(const r of[...t].reverse()){for(;s.length>1&&e(s.at(-2),s.at(-1),r)<=0;)s.pop();s.push(r)}return[...n.slice(0,-1),...s.slice(0,-1)]}function ro(i,t){const e=i.reduce((s,r)=>s+r[0],0)/i.length,n=i.reduce((s,r)=>s+r[1],0)/i.length;return i.map(([s,r])=>{const o=Math.hypot(s-e,r-n);return[s+(s-e)/o*t,r+(r-n)/o*t]})}const Ga={"south-west":ro(Ha([gn,Jo,Ff,Uf,Nf].flatMap(pi)),.42),"north-west":ro(Ha([Rc,Pc,Dc].flatMap(pi)),.4),"north-west-infill":ro(pi(Bf),.3),"east-court":ro(Ha([Gi,Rn,Ne,Of,zf].flatMap(pi)),.42)},H_={origin:[732,680],pixelsPerUnit:8.8,elevation:57*Math.PI/180};function kn(i,t){const e=H_;return[(i[0]-e.origin[0])/e.pixelsPerUnit,((i[1]-e.origin[1])/e.pixelsPerUnit+t*Math.cos(e.elevation))/Math.sin(e.elevation)]}const Xe=(i,t,e,n,s,r,o,a,l,c={})=>{const[h,f]=kn(e,n);return{id:i,name:t,pixel:e,x:h,z:f,y:n,w:s,d:r,floors:o,rotation:a,style:l,floorHeight:2.8,...c}},Po=[Xe("B01","海風茶餐廳",[626,802],3.12,6.4,7,3,Math.PI/2,"cafe",{court:"south-west",wall:"cream",tank:!1,balconies:[[2,-.05,.8]],shop:!0}),Xe("B02","星海唱片",[838,762],3.35,6.2,7,3,-Math.PI/2,"records",{court:"east-court",wall:"cream",tank:!0,balconies:[[2,0,.9]],shop:!0}),Xe("B03","永昌百貨",[605,728],3.12,6.4,6.2,3,Math.PI/2,"emporium",{court:"south-west",wall:"cream",tank:!0,balconies:[[2,.18,.73]],shop:!0,fireEscape:!0}),Xe("B04","萬和行",[594,617],7.4,7,3.6,4,Math.PI/2,"general",{court:"north-west",wall:"sage",referenceFront:"east",tank:!1,balconies:[[3,.08,.82],[2,.4,.4]],shop:!0}),Xe("B05","大同書局",[789,699],3.35,6.2,7.4,4,-Math.PI/2,"books",{court:"east-court",wall:"pink",referenceFront:"west",shopHeight:4.55,tank:!1,balconies:[[3,-.24,.44],[3,.27,.42],[2,.25,.43]],shop:!0}),Xe("B06","德興藥行",[864,678],3.35,6,6.2,3,-Math.PI/2,"pharmacy",{court:"east-court",wall:"sage",referenceFront:"west",tank:!0,balconies:[[2,0,.88]],shop:!0}),Xe("B07","粉紅住宅",[593,563],7.4,6.6,6.1,4,0,"rose",{court:"north-west",wall:"pink",tank:!1,balconies:[[2,-.25,.42],[2,.25,.42]],shop:!1}),Xe("B08","青綠住宅",[669,552],7.4,7.3,6,4,0,"seafoam",{court:"north-west",wall:"seafoam",tank:!0,balconies:[[1,0,.34],[2,0,.34],[3,0,.34]],shop:!1,oriel:!0}),Xe("B09","東北高地小屋",[894,513],11.3,6,4.4,1,0,"cottage",{court:"highland",wall:"cream",tank:!0,balconies:[],shop:!1,floorHeight:3.2}),Xe("B10","美華士多",[626,802],3.12,4,4,1,0,"general",{court:"south-west",wall:"cream",referenceId:"B03",floorHeight:3.2,signKey:"mei-wah-store",signY:3.12,canopyY:2.63,shop:!0,infill:!0}),Xe("B11","永安裁縫",[626,802],3.12,4,4,3,0,"general",{court:"south-west",wall:"pink",referenceId:"B03",signKey:"wing-on",signY:3.12,canopyY:2.63,shop:!0,infill:!0}),Xe("B12","新記修鞋",[626,802],3.12,4,4,2,0,"general",{court:"south-west",wall:"sage",referenceId:"B03",signKey:"sun-kee",signY:3.12,canopyY:2.63,shop:!0,infill:!0}),Xe("B13","順發辦館",[789,699],3.35,4,4,3,0,"general",{court:"east-court",wall:"cream",referenceId:"B03",signKey:"shun-fat",signY:3.12,canopyY:2.63,shop:!0,infill:!0}),Xe("B15","永順照相館",[626,802],3.12,4.8,6.5,3,0,"general",{court:"north-west-infill",wall:"seafoam",referenceId:"B03",signKey:"wing-shun-photo",signY:3.12,canopyY:2.63,shop:!0,infill:!0}),Xe("B14","金華電器",[789,699],3.35,4,4,3,0,"general",{court:"east-court",wall:"seafoam",referenceId:"B03",signKey:"kam-wah",signY:3.12,canopyY:2.63,shop:!0,infill:!0})].map(k_),[G_,W_]=kn([849,827],3),Ue={id:"S02",name:"東南小碼頭",attachment:[G_,3,W_],width:7.3,depth:8.2,deckY:1.05,stairRun:3.8,yaw:.2},X_="T15-harbour-ferry-neighbours",q_={overview:{position:[45,54,89],target:[0,10,3],fov:38},east:{position:[113,47,3],target:[0,10,3],fov:38},south:{position:[0,43,117],target:[0,10,3],fov:38},west:{position:[-113,47,3],target:[0,10,3],fov:38},north:{position:[0,48,-113],target:[0,10,3],fov:38},top:{position:[0,132,3],target:[0,0,3],fov:38}},xo={id:"pier-access-stair",from:Ue.attachment,to:[Ue.attachment[0]+Math.sin(Ue.yaw)*Ue.stairRun,Ue.deckY,Ue.attachment[2]+Math.cos(Ue.yaw)*Ue.stairRun],width:2.4,steps:10},Y_=2106;[["B01",-5,15,9,7,3,2,0,"tea"],["B02",11,10,8,7,3,2,0,"records"],["B03",-8,4,7,8,5,2,0,""],["B04",10,-1,8,7,4,2,0,"books"],["B05",-10,-7,7,8,4,2,0,""],["B06",8,-11,8,7,4,2,0,""],["B07",-15,15,7,7,3,2,0,""],["B08",-18,5,8,8,4,2,0,""],["B09",-20,-7,7,8,3,2,0,""],["B10",-17,-16,7,6,3,3,0,""],["B11",-7,-17,6,6,4,3,0,""],["B12",7,-20,6,5,3,3.5,0,""],["B13",18,-9,7,8,4,2,0,""],["B14",21,2,7,8,3,2,0,""],["B15",20,12,7,6,2,2,0,"warehouse"],["B16",17,-18,5,4,1,5,0,"hut"]].map(([i,t,e,n,s,r,o,a,l])=>({id:i,x:t,z:e,w:n,d:s,floors:r,y:o,rotation:a,shop:l}));function Ki(i=Y_){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}}const Ls=Object.freeze({seaY:0,groundY:3,northWestY:3.25,northEastY:3.35,highlandY:13.3,mainStreetWidth:3.8,minimumClearStreetWidth:3,alleyWidth:2.1,seaSize:600,revision:"A00-R15"}),j_=[[615,910,0],[584,906,0],[553,888,0],[535,863,0],[515,815,1],[500,777,1.8],[488,733,2.5],[479,685,3],[475,640,4.8],[478,599,5.7],[484,563,7],[496,534,8],[514,509,8],[540,492,9],[567,474,9.6],[596,478,9.6],[626,481,9.6],[655,464,9.6],[679,454,10],[702,464,10],[726,457,10.2],[752,468,10.2],[779,472,8.7],[804,462,11],[827,450,11.5],[850,459,11.5],[873,464,11.5],[901,458,11],[931,467,10.6],[953,484,10.3],[975,514,9.5],[978,548,8.5],[985,579,7.6],[997,610,6.4],[987,641,5.8],[982,674,4.5],[976,706,3],[967,741,2.5],[956,778,1.8],[943,812,1],[919,840,.3],[895,858,0],[877,866,0],[855,853,0],[836,850,0],[814,850,0],[788,850,0],[753,850,0],[753,837,3],[715,837,3],[715,859,0],[694,864,0],[680,877,0],[666,891,0],[644,904,0]],Ui=(i,t)=>i.map(e=>kn(e,t)),je=j_.map(([i,t,e])=>kn([i,t],e)),kf=Jl;function $l(i,t,e,n){const[s,r]=kn(i,e),[o,a]=kn(t,e),l=o-s,c=a-r,h=Math.hypot(l,c),f=-c/h*n/2,u=l/h*n/2;return[[s+f,r+u],[o+f,a+u],[o-f,a-u],[s-f,r-u]]}const Z_=[{id:"north-west",y:7.4,type:"masonry",outline:Ui([[539.5,646.5],[539.5,583.5],[558.5,583.5],[561.5,531.5],[621.5,531.5],[664,513],[696,516.5],[736.5,551.5],[699.5,579],[654.5,608],[627,645],[586.5,646.5]],7.4)},{id:"west-landing",y:7.4,type:"masonry",outline:Ui([[514,578],[539.5,578],[539.5,585],[514,585]],7.4)},{id:"south-west",y:3.12,type:"masonry",outline:Ui([[548,668],[624,668],[651,652],[653,700],[666,752],[680,791],[675,815],[663,831],[639,836],[584,837],[575,821],[563,771],[553,713]],3.12)},{id:"east-court",y:3.35,type:"masonry",outline:Ui([[741.5,655],[779.5,634.5],[865.5,633],[894,642.5],[895,671],[914.5,676],[920,717.5],[901.5,732.5],[901.5,773],[878.5,789],[764,789.5],[751,784.5],[740,756],[731,716.5],[735,676.5]],3.35)},{id:"highland-mid-landing",y:5.9,type:"masonry",outline:$l([816,605],[821,603],5.9,2.15)},{id:"highland-upper-landing",y:8.7,type:"masonry",outline:$l([852,576],[879,568],8.7,2.15)},{id:"highland",y:11.3,type:"rock",outline:Ui([[848.5,476],[927.5,476],[941.5,486.5],[942,537],[926,549],[851,548.5],[846.5,536],[847.5,485.5]],11.3)}],gu={id:"highland-mid-landing",y:6.4,type:"masonry",outline:[[10.7,-5.9],[12.85,-5.9],[12.85,-3.5],[10.7,-3.5]]},_u={id:"highland-upper-landing",y:9.85,type:"masonry",outline:[[19.1,-6],[22.65,-6],[22.65,-3],[19.1,-3]]},si=[...Z_.map(i=>Ga[i.id]?{...i,y:i.id==="north-west"?3.25:i.y,outline:Ga[i.id]}:i.id==="highland"?{...i,y:13.3}:i.id===gu.id?gu:i.id===_u.id?_u:i.id==="west-landing"?{...i,y:3.25,outline:$l([499,584],[499,577],3.25,2.1)}:i),{id:"north-west-infill",y:3.12,type:"masonry",outline:Ga["north-west-infill"]}],Tn=(i,t)=>{const[e,n]=kn(i,t);return[e,t,n]},un=[{id:"west-coastal-stair",from:Tn([574,830],3.12),to:Tn([499,584],3.25),width:2.1,steps:8},{id:"highland-lower-stair",from:[5.4,3,-4.7],to:[10.7,6.4,-4.7],width:2.15,steps:18},{id:"highland-middle-stair",from:[12.85,6.4,-4.7],to:[19.5,9.85,-4.7],width:2.15,steps:19},{id:"highland-upper-stair",from:[21.35,9.85,-5.8],to:[21.35,13.3,-10.9],width:2.15,steps:18},{id:"quay-attachment-stair",from:Tn([734,839],3),to:Tn([733,883],.15),width:3.4,steps:8}],ei={id:"continuous-lower-ground",y:2.975,outline:Ui([[522,585],[540,585],[540,645],[630,646],[666,608],[740,564],[791,549],[800,566],[797,591],[789,612],[814,626],[868,627],[902,646],[914,676],[920,716],[902,734],[902,773],[878,798],[849,827],[811,839],[750,843],[749,837],[719,837],[719,850],[675,864],[642,870],[601,869],[581,858],[569,836],[550,781],[541,736],[531,682],[522,627]],2.975)},Do=[{id:"highland-footpath",width:2.4,points:[[Jl.at(-1)[0],3,Jl.at(-1)[1]],[3.9,3,-7.1],[4.2,3,-4.7],[5.4,3,-4.7]]},{id:"south-promenade",width:3.2,points:[Tn([594,851],3),Tn([627,854],3),Tn([676,849],3),Tn([734,823],3),Tn([790,819],3),Tn([836,807],3),Tn([861,791],3)]}],K_={overview:{position:[39,52,83],target:[0,4,0],fov:38},east:{position:[105,36,0],target:[0,4,0],fov:38},south:{position:[0,35,105],target:[0,4,0],fov:38},west:{position:[-105,36,0],target:[0,4,0],fov:38},north:{position:[0,35,-105],target:[0,4,0],fov:38},top:{position:[0,120,0],target:[0,0,0],fov:38}},J_=[[581,858],[601,869],[642,870],[675,864],[719,850],[719,843],[749,843],[788,843],[811,839],[849,827],[878,798]],$_=Ui(J_,3),Q_=[["N01","north",.125,.142,.095,.08,5.7,-.4,15,"slab",0],["N02","north",.185,.095,.105,.086,6.25,-.6,-22,"ridge",2],["N03","north",.265,.094,.078,.07,6.1,.4,12,"wedge",1],["N04","north",.335,.096,.104,.075,6.45,.7,-15,"slab",3],["N05","north",.415,.067,.083,.095,6.8,.6,26,"ridge",2],["N06","north",.49,.062,.095,.07,6.75,.4,-10,"wedge",0],["N07","north",.564,.06,.095,.08,7.15,.4,17,"ridge",4],["N08","north",.642,.043,.09,.08,7.6,.2,-18,"ridge",1],["N09","north",.714,.047,.075,.08,7.85,.7,20,"wedge",3],["N10","north",.791,.052,.085,.08,7.95,1,-8,"slab",2],["N11","north",.87,.081,.08,.075,7.7,.2,28,"ridge",0],["N12","north",.937,.132,.078,.08,7.1,-.4,-18,"wedge",4],["W01","west",.083,.224,.085,.105,5.5,-.6,25,"ridge",2],["W02","west",.056,.323,.09,.105,5.1,-.8,-17,"slab",0],["W03","west",.054,.429,.085,.107,4.7,-1,12,"wedge",3],["W04","west",.06,.537,.087,.11,4.45,-.7,-10,"ridge",1],["W05","west",.079,.645,.102,.102,4.2,-.9,27,"slab",4],["W06","west",.114,.746,.11,.105,4.05,-.8,-24,"wedge",2],["W07","west",.165,.838,.112,.098,3.85,-1,16,"ridge",0],["W08","west",.236,.901,.12,.092,3.65,-.9,-18,"slab",3],["E01","east",.963,.226,.082,.098,7.4,-.8,-20,"ridge",2],["E02","east",.948,.326,.113,.11,6.65,-1,16,"slab",4],["E03","east",.964,.438,.095,.11,5.55,-.8,-10,"wedge",0],["E04","east",.961,.551,.102,.108,4.7,-1,20,"ridge",3],["E05","east",.933,.663,.113,.11,4.2,-.9,-24,"slab",1],["E06","east",.906,.775,.105,.11,4.05,-.8,14,"wedge",4],["E07","east",.855,.867,.12,.1,3.8,-1,-18,"ridge",2],["S01","south",.322,.944,.112,.082,3.55,-1,10,"slab",1],["S02","south",.412,.944,.082,.082,3.45,-.9,-15,"wedge",3],["S04","south",.704,.931,.11,.09,3.6,-.8,-15,"slab",4],["S05","south",.785,.906,.092,.09,3.7,-.7,18,"wedge",2],["I01","north-inner",.455,.17,.115,.092,6.5,2,-12,"slab",1],["I02","north-inner",.551,.174,.105,.092,7.05,2.4,19,"wedge",3],["I03","north-inner",.632,.147,.098,.11,7.8,2.7,-25,"ridge",0],["I04","north-inner",.685,.211,.082,.12,8.1,3,15,"ridge",4],["H01","north-east-hill",.715,.282,.095,.105,7.1,2.9,24,"wedge",2],["H02","north-east-hill",.802,.295,.118,.105,7.25,2.6,-18,"slab",1],["H03","north-east-hill",.864,.36,.115,.105,6.2,2.8,13,"ridge",3],["H04","north-east-hill",.799,.401,.112,.08,5.25,2.7,-15,"wedge",0],["H05","north-east-hill",.703,.4,.104,.082,4.65,2.7,18,"slab",4],["H06","north-east-hill",.667,.315,.08,.1,5.8,2.8,-20,"ridge",2],["F01","west-inner",.147,.205,.075,.068,5.3,2,-8,"wedge",1],["F02","west-inner",.119,.384,.056,.075,4.7,1.9,22,"slab",3],["F03","east-inner",.905,.457,.055,.078,4.8,2,-16,"ridge",2],["F04","south-inner",.854,.803,.06,.075,3.8,1.5,18,"wedge",0]],vu={N01:[526,505],N02:[566,476],N03:[608,481],N04:[654,477],N05:[679,460],N06:[723,459],N07:[765,475],N08:[809,463],N09:[827,448],N10:[859,463],N11:[900,461],N12:[935,471],W01:[503,542],W02:[491,587],W03:[490,641],W04:[499,691],W05:[506,739],W06:[520,786],W07:[550,843],W08:[582,874],E01:[964,521],E02:[975,567],E03:[970,615],E04:[967,668],E05:[955,718],E06:[937,765],E07:[909,817],S01:[617,893],S02:[664,887],S03:[796,860],S04:[849,855],S05:[881,841],I01:[700,519],I02:[747,505],I03:[789,506],I04:[813,534],H01:[828,557],H02:[893,582],H03:[928,620],H04:[879,612],H05:[834,622],H06:[806,579],F01:[545,533],F02:[523,631],F03:[940,663],F04:[907,790]};function tv(i,t){return t==="north"||t==="north-inner"?1.9:t==="north-east-hill"?2.4:t==="west"?[1.9,1.6,1.3,.9,.5,.3,.15,.1][Number(i.slice(1))-1]:t==="east"?[2,1.75,1.25,.9,.6,.4,.3][Number(i.slice(1))-1]:t==="west-inner"?1.6:t==="east-inner"?.6:0}const Vf=Q_.map(([i,t,e,n,s,r,o,a,l,c,h])=>{const f=o+tv(i,t),u=a+(f-a)*(c==="slab"?.99:1),[d,p]=kn(vu[i],u);return Object.freeze({id:i,region:t,referenceCrestPixel:vu[i],referenceCrestY:u,crestWorld:[d,u,p],top:f,bottom:a,tone:h})}),Hf={N01:[[504,511],[526,496],[550,500],[552,518],[538,538],[512,532]],N02:[[548,489],[562,467],[578,464],[593,482],[586,509],[565,523],[548,511]],N03:[[588,484],[607,474],[624,480],[636,494],[622,514],[602,525],[584,511]],N04:[[628,488],[646,473],[659,479],[672,501],[660,525],[640,537],[623,516]],N05:[[654,474],[675,452],[688,449],[701,468],[698,490],[680,507],[664,495]],N06:[[696,466],[716,451],[733,454],[750,476],[742,497],[726,509],[704,495]],N07:[[743,480],[761,466],[777,469],[789,489],[779,513],[760,523],[742,509]],N08:[[783,470],[800,456],[816,459],[826,478],[817,496],[798,512],[781,496]],N09:[[808,461],[818,443],[834,444],[847,461],[840,479],[822,493],[807,480]],N10:[[839,466],[855,451],[872,458],[884,477],[873,496],[853,505],[837,487]],N11:[[878,467],[894,451],[911,456],[926,474],[920,492],[900,501],[880,486]],N12:[[914,477],[932,461],[947,466],[959,490],[947,509],[930,512],[914,497]],W01:[[485,539],[501,523],[519,529],[527,550],[517,576],[495,589],[482,573]],W02:[[477,583],[489,569],[505,575],[514,598],[504,626],[487,634],[474,617]],W03:[[479,631],[490,617],[509,628],[517,649],[506,675],[488,685],[475,666]],W04:[[482,681],[499,665],[515,673],[528,695],[516,719],[499,731],[483,716]],W05:[[491,732],[506,717],[521,725],[535,745],[523,770],[506,783],[493,768]],W06:[[505,780],[520,766],[537,778],[552,803],[541,824],[523,835],[508,815]],W07:[[526,829],[546,820],[563,833],[573,853],[558,875],[538,880],[525,856]],W08:[[553,867],[579,851],[600,861],[607,885],[590,905],[567,902],[551,886]],E01:[[945,499],[963,507],[976,522],[980,545],[964,565],[945,551],[936,529]],E02:[[957,550],[976,555],[987,578],[983,602],[963,613],[947,598],[948,573]],E03:[[943,604],[963,594],[983,607],[992,629],[977,651],[954,659],[939,642]],E04:[[951,650],[969,651],[980,672],[978,696],[963,714],[945,701],[937,677]],E05:[[940,706],[955,701],[970,721],[966,745],[950,768],[934,754],[927,729]],E06:[[923,755],[940,746],[955,767],[948,792],[934,812],[916,798],[912,775]],E07:[[898,803],[914,798],[935,815],[926,838],[908,854],[889,840],[887,820]],S01:[[589,884],[610,875],[632,882],[649,896],[635,913],[609,914],[591,904]],S02:[[640,880],[660,870],[680,878],[686,892],[667,904],[646,899]],S04:[[832,846],[848,836],[867,842],[879,859],[861,874],[844,868],[831,859]],S05:[[864,830],[882,823],[898,834],[909,851],[890,864],[873,855]],I01:[[672,521],[693,507],[713,511],[725,532],[712,552],[690,559],[672,544]],I02:[[713,512],[736,496],[755,502],[771,521],[758,541],[738,550],[718,537]],I03:[[762,512],[783,493],[802,501],[818,522],[801,546],[782,553],[762,536]],I04:[[791,537],[810,525],[827,537],[840,558],[822,580],[801,584],[787,563]],H01:[[804,557],[824,544],[840,550],[854,569],[840,586],[824,599],[804,585]],H02:[[860,572],[884,558],[906,568],[923,590],[906,612],[880,621],[861,603]],H03:[[901,609],[922,594],[944,601],[962,623],[950,648],[926,657],[902,639]],H04:[[851,603],[875,590],[891,601],[901,624],[881,640],[858,637],[845,619]],H05:[[807,616],[829,607],[849,618],[858,638],[839,652],[818,644],[802,630]],H06:[[782,582],[801,566],[818,573],[828,592],[814,610],[797,614],[781,601]],F01:[[528,526],[544,517],[560,527],[561,544],[546,560],[531,550]],F02:[[512,616],[527,612],[537,630],[532,650],[518,653],[508,638]],F03:[[925,650],[941,647],[953,663],[946,682],[930,680],[922,665]],F04:[[893,777],[909,775],[920,789],[914,807],[900,810],[889,793]]};function bu(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const o=e[s],a=e[r];o[1]>t!=a[1]>t&&i<(a[0]-o[0])*(t-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n}function Wa(i,t){const[e,n]=kn(i,t);return[e,t,n]}function ev(i){const t=Hf[i.id],e=t.reduce((p,g)=>p+g[0],0)/t.length,n=t.reduce((p,g)=>p+g[1],0)/t.length,s=[...t],r=[],o=i.top-i.bottom;for(let p=0;p<t.length;p++){const g=t[p];let m=.62+p%3*.035;i.region==="north"&&(m=g[1]<n?.73:.62),i.region==="west"&&(m=g[0]<e?.055:.65),i.region==="east"&&(m=g[0]>e?.055:.66),i.region==="south"&&(m=g[1]>n?.025:.66),r.push(Wa(g,i.bottom+o*m))}const a=i.referenceCrestPixel,l=[[a,i.referenceCrestY],[[a[0]*.56+e*.44,a[1]*.56+n*.44],i.bottom+o*.9],[[e*.72+a[0]*.28,n*.72+a[1]*.28+3],i.bottom+o*.81]];for(const p of[2,5]){const g=t[p%t.length];l.push([[g[0]*.44+e*.56,g[1]*.44+n*.56],i.bottom+o*.94])}for(const[p,g]of l)bu(...p,t)&&(s.push(p),r.push(Wa(p,g)));const c=yr.from(s).triangles,h=[];for(let p=0;p<c.length;p+=3){const g=c[p],m=c[p+1],x=c[p+2],v=(s[g][0]+s[m][0]+s[x][0])/3,_=(s[g][1]+s[m][1]+s[x][1])/3;bu(v,_,t)&&h.push([r[g],r[m],r[x]])}const f=t.map(p=>Wa(p,i.bottom-.08)),u=[...h];for(let p=0;p<t.length;p++){const g=(p+1)%t.length;u.push([r[p],f[p],f[g]],[r[p],f[g],r[g]])}const d=nv(t);for(const[p,g,m]of d)u.push([f[p],f[m],f[g]]);return{id:i.id,top:h,closed:u}}function nv(i){const t=yr.from(i).triangles,e=[];for(let n=0;n<t.length;n+=3)e.push([t[n],t[n+1],t[n+2]]);return e}const Gf=Vf.map(ev),iv=Gf.flatMap(i=>i.top.map(t=>({points:t,minX:Math.min(...t.map(e=>e[0])),maxX:Math.max(...t.map(e=>e[0])),minZ:Math.min(...t.map(e=>e[2])),maxZ:Math.max(...t.map(e=>e[2]))})));function Wf(i,t){let e=-1/0;for(const n of iv){if(i<n.minX||i>n.maxX||t<n.minZ||t>n.maxZ)continue;const[s,r,o]=n.points,a=(r[2]-o[2])*(s[0]-o[0])+(o[0]-r[0])*(s[2]-o[2]);if(Math.abs(a)<1e-9)continue;const l=((r[2]-o[2])*(i-o[0])+(o[0]-r[0])*(t-o[2]))/a,c=((o[2]-s[2])*(i-o[0])+(s[0]-o[0])*(t-o[2]))/a,h=1-l-c;l>=-1e-8&&c>=-1e-8&&h>=-1e-8&&(e=Math.max(e,s[1]*l+r[1]*c+o[1]*h))}return e}function _n(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const o=e[s],a=e[r];o[1]>t!=a[1]>t&&i<(a[0]-o[0])*(t-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n}function Ql(i,t,e,n,s=null){const r=new yi;i.forEach(([f,u],d)=>d?r.lineTo(f,-u):r.moveTo(f,-u)),r.closePath();const o=new Go(r);o.rotateX(-Math.PI/2);const a=o.getAttribute("position"),l=o.getAttribute("uv");for(let f=0;f<a.count;f++)l.setXY(f,a.getX(f)/8,a.getZ(f)/8);let c=o;if(s){const f=[],u=[],d=o.index;for(let p=0;p<((d==null?void 0:d.count)??a.count);p+=3){const g=[0,1,2].map(m=>{const x=d?d.getX(p+m):p+m;return new C(a.getX(x),t,a.getZ(x))});for(const m of s(g))for(const x of m)f.push(x.x,x.y,x.z),u.push(x.x/8,x.z/8)}c=new ie,c.setAttribute("position",new Rt(f,3)),c.setAttribute("uv",new Rt(u,2)),c.computeVertexNormals(),o.dispose()}const h=new Te(c,e);return s||(h.position.y=t),h.name=n,h.receiveShadow=!0,h}class ws{constructor(t=null){this.pos=[],this.col=[],this.uv=[],this.cut=t}triangle(t,e,n,s){const r=this.cut?this.cut([t,e,n].map(a=>new C(...a))).map(a=>a.map(l=>l.toArray())):[[t,e,n]],o=new It(s);for(const a of r){this.pos.push(...a[0],...a[1],...a[2]);for(const l of a)this.col.push(o.r,o.g,o.b),this.uv.push(l[0]/3,l[1]/3+l[2]/3)}}quad(t,e,n,s,r,o=r){this.triangle(t,e,n,r),this.triangle(t,n,s,o)}mesh(t,e){const n=new ie;n.setAttribute("position",new Rt(this.pos,3)),n.setAttribute("color",new Rt(this.col,3)),n.setAttribute("uv",new Rt(this.uv,2)),n.computeVertexNormals();const s=new Te(n,t);return s.name=e,s.castShadow=!0,s.receiveShadow=!0,s}}class sv{constructor(t){this.root=t,this.groups=new Map,this.unit=new tn(1,1,1),this.object=new Ce}add(t,e,n,s,r,o,a,l=0){this.groups.has(t)||this.groups.set(t,[]),this.groups.get(t).push([e,n,s,r,o,a,l])}finish(){let t=0;for(const[e,n]of this.groups){const s=new hf(this.unit,e,n.length);n.forEach(([r,o,a,l,c,h,f],u)=>{this.object.position.set(r,o,a),this.object.rotation.set(0,f,0),this.object.scale.set(l,c,h),this.object.updateMatrix(),s.setMatrixAt(u,this.object.matrix)}),s.name="Paving and structural stone · "+n.length,s.castShadow=!0,s.receiveShadow=!0,s.userData.structural=!0,this.root.add(s),t+=n.length}return this.groups.clear(),t}}function Xa(i,t=2.3){const e=[];return i.forEach(([n,s],r)=>{const[o,a]=i[(r+1)%i.length],l=Math.ceil(Math.hypot(o-n,a-s)/t);for(let c=0;c<l;c++){const h=c/l;e.push([n+(o-n)*h,s+(a-s)*h])}}),e}function vr(i){return new Vo(i.map(t=>new C(...t)),!1,"centripetal")}function rv(i,t,e,n,s,r=120,o=null){const a=[],l=[],c=[];for(let d=0;d<=r;d++){const p=d/r,g=t.getPoint(p),m=t.getTangent(p),x=Math.hypot(m.x,m.z)||1;for(const v of[-1,1])a.push(g.x-m.z/x*v*e/2,g.y,g.z+m.x/x*v*e/2),l.push((v+1)*.5,p*t.getLength()/8);if(d<r){const v=d*2;c.push(v,v+1,v+2,v+1,v+3,v+2)}}const h=new ie;h.setAttribute("position",new Rt(a,3)),h.setAttribute("uv",new Rt(l,2)),h.setIndex(c),h.computeVertexNormals();let f=h;if(o){const d=[],p=[];for(let g=0;g<c.length;g+=3){const m=[0,1,2].map(x=>new C(...a.slice(c[g+x]*3,c[g+x]*3+3)));for(const x of o(m))for(const v of x)d.push(v.x,v.y,v.z),p.push(v.x/8,v.z/8)}f=new ie,f.setAttribute("position",new Rt(d,3)),f.setAttribute("uv",new Rt(p,2)),f.computeVertexNormals(),h.dispose()}const u=new Te(f,n);return u.name=s,u.receiveShadow=!0,i.add(u),u}const mi=vr(kf.map(([i,t])=>[i,Ls.groundY,t])),ov=[{width:ce.reservationWidth,points:ve.getPoints(220)},{width:Ls.mainStreetWidth,points:mi.getPoints(180)},...Do.map(i=>({width:i.width,points:vr(i.points).getPoints(90)}))];function xi(i,t,e,n){const s=n[0]-e[0],r=n[2]-e[2],o=Math.max(0,Math.min(1,((i-e[0])*s+(t-e[2])*r)/(s*s+r*r)));return{distance:Math.hypot(i-e[0]-s*o,t-e[2]-r*o),t:o}}function av(i,t){let e=1/0;for(let n=0;n<je.length;n++){const s=je[n],r=je[(n+1)%je.length],o=r[0]-s[0],a=r[1]-s[1],l=$t.clamp(((i-s[0])*o+(t-s[1])*a)/(o*o+a*a),0,1);e=Math.min(e,Math.hypot(i-s[0]-o*l,t-s[1]-a*l))}return e}function Xf(i,t){let e=1/0,n=6.1;for(const s of ov)for(const r of s.points){const o=Math.hypot(i-r.x,t-r.z);o<e&&(e=o,n=s.width)}return{distance:e,width:n}}function js(i,t){if(_n(i,t,ei.outline))return 2.89;const e=av(i,t);let n=3.4;t<-15&&(n=4.85),i>20&&t<-6&&(n=5.75),i<-21&&t<2&&(n=3.65);const s=.22*Math.sin(i*.87+t*.39)+.17*Math.cos(t*.77-i*.36),r=Math.max(0,1-e/7);let o=3+Math.max(0,n-3+Math.max(0,s))*Math.pow(r,.48);const a=Math.hypot((i-20)/13,(t+18)/14);a<1&&(o=Math.max(o,3+9.3*Math.pow(1-a,.58)));const l=Wf(i,t);Number.isFinite(l)&&(o=Math.min(o,l-.18));const c=Xf(i,t);c.distance<c.width*.5+.35&&(o=2.92);for(const h of un){const{distance:f,t:u}=xi(i,t,h.from,h.to);if(f<h.width*.5+.7){const d=h.from[1]+(h.to[1]-h.from[1])*u-.22;o=Math.min(o,d)}}for(const h of si)_n(i,t,h.outline)&&(o=Math.min(o,h.y-.09));return o}function Mr(i,t){let e=0;for(let s=0;s<i.length;s++){const r=i[s],o=i[(s+1)%i.length];e+=r[0]*o[1]-o[0]*r[1]}e<0&&(i=[...i].reverse());const n=[];for(let s=0;s<i.length;s++){const r=i[s],o=i[(s+1)%i.length],a=o[0]-r[0],l=o[1]-r[1];n.push([-l,0,a,l*r[0]-a*r[1]])}return n.push(t),{planes:n,minX:Math.min(...i.map(s=>s[0])),maxX:Math.max(...i.map(s=>s[0])),minZ:Math.min(...i.map(s=>s[1])),maxZ:Math.max(...i.map(s=>s[1]))}}function $o(i,t,e,n,s=.18){const r=t.x-i.x,o=t.z-i.z,a=Math.hypot(r,o)||1,l=-o/a*(e/2+.12),c=r/a*(e/2+.12),h=r/a*s,f=o/a*s;return Mr([[i.x-h+l,i.z-f+c],[t.x+h+l,t.z+f+c],[t.x+h-l,t.z+f-c],[i.x-h-l,i.z-f-c]],[0,1,0,-n+.14])}const Si=[],Lc=[];for(const[i,t]of[[mi,Ls.mainStreetWidth],...Do.map(e=>[vr(e.points),e.width])]){const e=Math.ceil(i.getLength()/1.15);for(let n=0;n<e;n++)Si.push($o(i.getPointAt(n/e),i.getPointAt((n+1)/e),t,3))}for(let i=0;i<60;i++)Si.push($o(ve.getPointAt(i/60),ve.getPointAt((i+1)/60),ce.reservationWidth,ce.deckY));for(const i of bn){const t=i.position.clone().addScaledVector(i.tangent,-2.3).addScaledVector(i.normal,i.side*1.95),e=i.position.clone().addScaledVector(i.tangent,2.3).addScaledVector(i.normal,i.side*1.95);Si.push($o(t,e,1.3,ce.deckY))}for(const i of[...un,xo]){const t=new C(...i.from),e=new C(...i.to),n=e.x-t.x,s=e.z-t.z,r=e.y-t.y,o=n*n+s*s,a=$o(t,e,i.width,0,-.005);a.planes[a.planes.length-1]=[-r*n/o,1,-r*s/o,-t.y+r*(n*t.x+s*t.z)/o+.2],Si.push(a),Lc.push(a)}for(const i of si){const t=i.outline.map(([e,n])=>new ct(e,n));for(const e of en.triangulateShape(t,[]))Si.push(Mr(e.map(n=>i.outline[n]),[0,1,0,-i.y+.14]))}const lv=[...Si];for(const i of en.triangulateShape(ei.outline.map(([t,e])=>new ct(t,e)),[]))Si.push(Mr(i.map(t=>ei.outline[t]),[0,1,0,-ei.y+.14]));function qf(i,t){const e=[],n=[],s=r=>r.x*t[0]+r.y*t[1]+r.z*t[2]+t[3];for(let r=0;r<i.length;r++){const o=i[r],a=i[(r+1)%i.length],l=s(o),c=s(a),h=l>=-1e-8,f=c>=-1e-8;if((h?e:n).push(o),h!==f){const u=l/(l-c),d=o.clone().lerp(a,u);e.push(d),n.push(d)}}return{inside:e,outside:n}}function cv(i,t){let e=i;const n=[];for(const s of t.planes){const r=qf(e,s);if(r.outside.length>=3&&n.push(r.outside),e=r.inside,e.length<3)break}return n}function Qo(i,t){let e=[i];const n=i.map(h=>h.x),s=i.map(h=>h.z),r=Math.min(...n),o=Math.max(...n),a=Math.min(...s),l=Math.max(...s);for(const h of t){if(h.maxX<r||h.minX>o||h.maxZ<a||h.minZ>l)continue;const f=[];for(const u of e)f.push(...cv(u,h));if(e=f,!e.length)break}const c=[];for(const h of e)for(let f=1;f<h.length-1;f++){const u=h[0],d=h[f],p=h[f+1];new C().subVectors(d,u).cross(new C().subVectors(p,u)).lengthSq()>1e-12&&c.push([u,d,p])}return c}const tc=i=>Qo(i,Si),hv=i=>Qo(i,lv),go=i=>Qo(i,Lc),uv=en.triangulateShape(ei.outline.map(i=>new ct(...i)),[]).map(i=>Mr(i.map(t=>ei.outline[t]),[0,1,0,1e3])),fv=si.flatMap(i=>en.triangulateShape(i.outline.map(t=>new ct(...t)),[]).map(t=>Mr(t.map(e=>i.outline[e]),[0,1,0,1e3])));function yu(i){const t=[];for(const n of uv){let s=i;for(const r of n.planes)if(s=qf(s,r).inside,s.length<3)break;s.length>=3&&t.push(s)}const e=[];for(const n of t)for(let s=1;s<n.length-1;s++)e.push(...Qo([n[0],n[s],n[s+1]],[...fv,...Lc]));return e}const Lo=1e-7,dv=i=>i==="north-east-hill"?.14:i==="north"||i==="north-inner"?.13:i==="south"?.1:.11,ec=i=>[i.x,i.y,i.z].map(t=>Math.round(t*1e6)).join(":");function Io(i){return[...new Map(i.map(t=>[ec(t),t])).values()]}function pv(i,t){const e=i.reduce((o,a)=>o.add(a),new C).multiplyScalar(1/i.length),n=Math.abs(t.y)<.9?new C(0,1,0):new C(1,0,0),s=new C().crossVectors(t,n).normalize(),r=new C().crossVectors(t,s);return i.map(o=>({p:o,x:o.clone().sub(e).dot(s),y:o.clone().sub(e).dot(r)})).sort((o,a)=>Math.atan2(o.y,o.x)-Math.atan2(a.y,a.x)).map(o=>o.p)}function mv(i,t){const e=i[0],n=Math.abs(t.y)<.9?new C(0,1,0):new C(1,0,0),s=new C().crossVectors(t,n).normalize(),r=new C().crossVectors(t,s),o=Io(i).map(h=>({p:h,x:h.clone().sub(e).dot(s),y:h.clone().sub(e).dot(r)})).sort((h,f)=>h.x-f.x||h.y-f.y),a=(h,f,u)=>(f.x-h.x)*(u.y-h.y)-(f.y-h.y)*(u.x-h.x),l=[],c=[];for(const h of o){for(;l.length>1&&a(l.at(-2),l.at(-1),h)<-Lo;)l.pop();l.push(h)}for(const h of[...o].reverse()){for(;c.length>1&&a(c.at(-2),c.at(-1),h)<-Lo;)c.pop();c.push(h)}return Io([...l.slice(0,-1),...c.slice(0,-1)].map(h=>h.p))}function xv(i,t){const e=[],n=[];let s=!1;for(const o of i){const a=[],l=o.points;for(let h=0;h<l.length;h++){const f=l[h],u=l[(h+1)%l.length],d=t.normal.dot(f)-t.constant,p=t.normal.dot(u)-t.constant,g=d<=Lo,m=p<=Lo;if(g?a.push(f):s=!0,g!==m){const x=f.clone().lerp(u,d/(d-p));a.push(x),n.push(x)}}const c=Io(a);c.length>=3&&e.push({...o,points:c})}const r=Io(n);return s&&r.length>=3&&e.push({points:pv(r,t.normal),normal:t.normal,constant:t.constant,bevel:!0}),e}function Yf(i,t=.085){const e=i.attributes.position,n=[];for(let a=0;a<e.count;a+=3){const l=[0,1,2].map(u=>new C().fromBufferAttribute(e,a+u)),c=new C().subVectors(l[1],l[0]).cross(new C().subVectors(l[2],l[0])).normalize(),h=c.dot(l[0]);let f=n.find(u=>u.normal.dot(c)>1-1e-6&&Math.abs(u.constant-h)<1e-4);f||(f={normal:c,constant:h,points:[],bevel:!1},n.push(f)),f.points.push(...l)}let s=n.map(a=>({...a,points:mv(a.points,a.normal)}));const r=new Map;for(const a of s)for(let l=0;l<a.points.length;l++){const c=a.points[l],h=a.points[(l+1)%a.points.length],f=[ec(c),ec(h)].sort().join("|");r.has(f)||r.set(f,{a:c,b:h,faces:[]}),r.get(f).faces.push(a)}let o=0;for(const a of r.values()){if(a.faces.length!==2||Math.max(a.a.y,a.b.y)<.05)continue;const[l,c]=a.faces,h=$t.clamp(l.normal.dot(c.normal),-1,1);if(h>.94||h<-.94)continue;const f=l.normal.clone().add(c.normal).normalize(),u=t*Math.sqrt((1-h)/2),d=f.dot(a.a)-u;s=xv(s,{normal:f,constant:d}),o++}return{faces:s,originalPlanes:n.map(a=>({normal:a.normal,constant:a.constant})),beveledEdges:o}}function jf(i){const t=[];for(const e of i){const n=e.points.reduce((s,r)=>s.add(r),new C).multiplyScalar(1/e.points.length);for(let s=0;s<e.points.length;s++){const r=e.points[s],o=e.points[(s+1)%e.points.length];new C().subVectors(r,n).cross(new C().subVectors(o,n)).lengthSq()<1e-14||t.push({points:[n,r,o],normal:e.normal,bevel:e.bevel})}}return t}const gv={N01:{shadow:"#4b3a41",body:"#6f5054",light:"#95666b"},N02:{shadow:"#47373c",body:"#705054",light:"#916063"},N03:{shadow:"#44363a",body:"#5f474d",light:"#93605d"},N04:{shadow:"#48383a",body:"#644b4b",light:"#976464"},N05:{shadow:"#483b44",body:"#6d4f56",light:"#916567"},N06:{shadow:"#42353b",body:"#59444b",light:"#7a585f"},N07:{shadow:"#47383f",body:"#674d56",light:"#92656a"},N08:{shadow:"#44363f",body:"#5e4753",light:"#946467"},N09:{shadow:"#45373f",body:"#5c454e",light:"#79555c"},N10:{shadow:"#503e46",body:"#745356",light:"#9c6e6e"},N11:{shadow:"#513f48",body:"#7c5656",light:"#a36f6b"},N12:{shadow:"#59434a",body:"#8a5e5a",light:"#b67c72"},W01:{shadow:"#47383e",body:"#64494e",light:"#906165"},W02:{shadow:"#483840",body:"#644950",light:"#895f64"},W03:{shadow:"#44373e",body:"#664c54",light:"#8e6263"},W04:{shadow:"#463a42",body:"#6b4e54",light:"#916364"},W05:{shadow:"#3f353c",body:"#5f464b",light:"#8c6469"},W06:{shadow:"#41363c",body:"#6f5053",light:"#a06b6b"},W07:{shadow:"#372f37",body:"#5b474b",light:"#956a69"},W08:{shadow:"#3e343c",body:"#62494e",light:"#a57471"},E01:{shadow:"#43353e",body:"#63484f",light:"#8d626a"},E02:{shadow:"#44363f",body:"#624952",light:"#906166"},E03:{shadow:"#473841",body:"#654c53",light:"#936267"},E04:{shadow:"#3c3037",body:"#543f45",light:"#805c5f"},E05:{shadow:"#43363e",body:"#61484e",light:"#8d6568"},E06:{shadow:"#3b3137",body:"#544148",light:"#93686a"},E07:{shadow:"#403339",body:"#5f454a",light:"#906467"},S01:{shadow:"#443439",body:"#5c454a",light:"#956865"},S02:{shadow:"#392f30",body:"#584242",light:"#a16b69"},S04:{shadow:"#413436",body:"#654a4c",light:"#9f6a69"},S05:{shadow:"#3b3036",body:"#4a3b41",light:"#8a5e5d"},I01:{shadow:"#59463f",body:"#7d5e57",light:"#916b6a"},I02:{shadow:"#4a3a3a",body:"#614a4a",light:"#8f6464"},I03:{shadow:"#3d3236",body:"#533e42",light:"#79545a"},I04:{shadow:"#403337",body:"#574145",light:"#785352"},H01:{shadow:"#413337",body:"#553f42",light:"#6f4e4d"},H02:{shadow:"#4c3a3f",body:"#6a4b4c",light:"#b77563"},H03:{shadow:"#4f3c42",body:"#7e575b",light:"#9f6767"},H04:{shadow:"#413439",body:"#564043",light:"#765153"},H05:{shadow:"#413735",body:"#594745",light:"#735754"},H06:{shadow:"#5d4443",body:"#835750",light:"#ae725f"},F01:{shadow:"#3a3034",body:"#56423e",light:"#6c5549"},F02:{shadow:"#684643",body:"#905c51",light:"#d28563"},F03:{shadow:"#41333a",body:"#543f44",light:"#775356"},F04:{shadow:"#604347",body:"#7d5456",light:"#a66a65"}},_o=0,_v=1,vv=new C,Mu=new R0,qa=new Zn,Su=new C,oo=new mn;class bv{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new wu,this.unassigned=new wu,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new yv(t[e]));this._compute()}return this}setFromObject(t){const e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){const s=n.geometry;if(s!==void 0){const r=s.attributes.position;if(r!==void 0)for(let o=0,a=r.count;o<a;o++){const l=new C;l.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(l)}}}),this.setFromPoints(e)}containsPoint(t){const e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){const n=this.faces;let s=-1/0,r=1/0;for(let o=0,a=n.length;o<a;o++){const l=n[o],c=l.distanceToPoint(t.origin),h=l.normal.dot(t.direction);if(c>0&&h>=0)return null;const f=h!==0?-c/h:0;if(!(f<=0)&&(h>0?r=Math.min(f,r):s=Math.max(f,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,vv)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}_removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}_removeAllVerticesFromFace(t){if(t.outside!==null){const e=t.outside;let n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}_deleteFaceVertices(t,e){const n=this._removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{const r=s.next;e.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{const n=e.next;let s=this.tolerance,r=null;for(let o=0;o<t.length;o++){const a=t[o];if(a.mark===_o){const l=a.distanceToPoint(e.point);if(l>s&&(s=l,r=a),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(e,r),e=n}while(e!==null)}return this}_computeExtremes(){const t=new C,e=new C,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){const a=this.vertices[r],l=a.point;for(let c=0;c<3;c++)l.getComponent(c)<t.getComponent(c)&&(t.setComponent(c,l.getComponent(c)),n[c]=a);for(let c=0;c<3;c++)l.getComponent(c)>e.getComponent(c)&&(e.setComponent(c,l.getComponent(c)),s[c]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}_computeInitialHull(){const t=this.vertices,e=this._computeExtremes(),n=e.min,s=e.max;let r=0,o=0;for(let u=0;u<3;u++){const d=s[u].point.getComponent(u)-n[u].point.getComponent(u);d>r&&(r=d,o=u)}const a=n[o],l=s[o];let c,h;r=0,Mu.set(a.point,l.point);for(let u=0,d=this.vertices.length;u<d;u++){const p=t[u];if(p!==a&&p!==l){Mu.closestPointToPoint(p.point,!0,Su);const g=Su.distanceToSquared(p.point);g>r&&(r=g,c=p)}}r=-1,qa.setFromCoplanarPoints(a.point,l.point,c.point);for(let u=0,d=this.vertices.length;u<d;u++){const p=t[u];if(p!==a&&p!==l&&p!==c){const g=Math.abs(qa.distanceToPoint(p.point));g>r&&(r=g,h=p)}}const f=[];if(qa.distanceToPoint(h.point)<0){f.push(En.create(a,l,c),En.create(h,l,a),En.create(h,c,l),En.create(h,a,c));for(let u=0;u<3;u++){const d=(u+1)%3;f[u+1].getEdge(2).setTwin(f[0].getEdge(d)),f[u+1].getEdge(1).setTwin(f[d+1].getEdge(0))}}else{f.push(En.create(a,c,l),En.create(h,a,l),En.create(h,l,c),En.create(h,c,a));for(let u=0;u<3;u++){const d=(u+1)%3;f[u+1].getEdge(2).setTwin(f[0].getEdge((3-u)%3)),f[u+1].getEdge(0).setTwin(f[d+1].getEdge(1))}}for(let u=0;u<4;u++)this.faces.push(f[u]);for(let u=0,d=t.length;u<d;u++){const p=t[u];if(p!==a&&p!==l&&p!==c&&p!==h){r=this.tolerance;let g=null;for(let m=0;m<4;m++){const x=this.faces[m].distanceToPoint(p.point);x>r&&(r=x,g=this.faces[m])}g!==null&&this._addVertexToFace(p,g)}}return this}_reindexFaces(){const t=[];for(let e=0;e<this.faces.length;e++){const n=this.faces[e];n.mark===_o&&t.push(n)}return this.faces=t,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0;const n=this.assigned.first().face;let s=n.outside;do{const r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}_computeHorizon(t,e,n,s){this._deleteFaceVertices(n),n.mark=_v;let r;e===null?r=e=n.getEdge(0):r=e.next;do{const o=r.twin,a=o.face;a.mark===_o&&(a.distanceToPoint(t)>this.tolerance?this._computeHorizon(t,o,a,s):s.push(r)),r=r.next}while(r!==e);return this}_addAdjoiningFace(t,e){const n=En.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}_addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){const o=e[r],a=this._addAdjoiningFace(t,o);n===null?n=a:a.next.setTwin(s),this.newFaces.push(a.face),s=a}return n.next.setTwin(s),this}_addVertexToHull(t){const e=[];return this.unassigned.clear(),this._removeVertexFromFace(t,t.face),this._computeHorizon(t.point,null,t.face,e),this._addNewFaces(t,e),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let t;for(this._computeInitialHull();(t=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(t);return this._reindexFaces(),this._cleanup(),this}}class En{constructor(){this.normal=new C,this.midpoint=new C,this.area=0,this.constant=0,this.outside=null,this.mark=_o,this.edge=null}static create(t,e,n){const s=new En,r=new Ya(t,s),o=new Ya(e,s),a=new Ya(n,s);return r.next=a.prev=o,o.next=r.prev=a,a.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){const t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return oo.set(t.point,e.point,n.point),oo.getNormal(this.normal),oo.getMidpoint(this.midpoint),this.area=oo.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}}class Ya{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){const t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}}class yv{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}}class wu{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}}class Zf extends ie{constructor(t=[]){super();const e=[],n=[],r=new bv().setFromPoints(t).faces;for(let o=0;o<r.length;o++){const a=r[o];let l=a.edge;do{const c=l.head().point;e.push(c.x,c.y,c.z),n.push(a.normal.x,a.normal.y,a.normal.z),l=l.next}while(l!==a.edge)}this.setAttribute("position",new Rt(e,3)),this.setAttribute("normal",new Rt(n,3))}}const Mv=["#726270","#826971","#8e7278","#6a6071","#927980"];function Sv(i,t){const e=new Map,n=[];for(const s of Vf){const r=Gf.find(_=>_.id===s.id),o=new Map;for(const _ of r.closed.flat())o.set(_.map(M=>M.toFixed(6)).join(":"),new C(..._));const a=new Zf([...o.values()]),l=Yf(a,dv(s.region)),c=jf(l.faces);a.dispose();const h=[],f=[],u=[],d=[],p=gv[s.id],g=new It(Mv[s.tone]).lerp(new It(p.body),.24);let m=0,x=0;for(const _ of l.faces)for(const M of _.points)for(const S of l.originalPlanes)x=Math.max(x,S.normal.dot(M)-S.constant);for(const _ of c){const M=_.points,S=_.normal,y=.95+Math.max(0,S.y)*.045+Math.sin(m++*.67)*.025,E=g.clone().multiplyScalar(y);Math.abs(S.y)<.65&&S.x>.15&&E.lerp(new It("#53596d"),.24),S.y>.6&&E.lerp(new It(p.light),.18),S.y<.1&&E.lerp(new It(p.shadow),.1),_.bevel&&E.lerp(new It(p.light),.35).multiplyScalar(1.08);for(const A of tc(M))for(const b of A)h.push(b.x,b.y,b.z),f.push(S.x,S.y,S.z),u.push(E.r,E.g,E.b),d.push(b.x/3.4,b.z/3.4+b.y/8)}const v=new ie;v.setAttribute("position",new Rt(h,3)),v.setAttribute("normal",new Rt(f,3)),v.setAttribute("color",new Rt(u,3)),v.setAttribute("uv",new Rt(d,2)),v.computeBoundingBox(),e.has(s.region)||e.set(s.region,[]),e.get(s.region).push(v),n.push({id:s.id,region:s.region,referenceContourPixels:Hf[s.id],referenceCrestPixel:s.referenceCrestPixel,crestWorld:s.crestWorld,bounds:{min:v.boundingBox.min.toArray(),max:v.boundingBox.max.toArray()},top:s.top,bottom:s.bottom,triangleCount:h.length/9,beveledEdges:l.beveledEdges,maxEnvelopeError:x,source:"Beveled convex 3D envelope of individually traced visible contour and crest interpretation of A00 TOP; depth and hidden faces inferred"})}for(const[s,r]of e){const o=[],a=[],l=[],c=[];for(const u of r)o.push(...u.attributes.position.array),a.push(...u.attributes.normal.array),l.push(...u.attributes.color.array),c.push(...u.attributes.uv.array),u.dispose();const h=new ie;h.setAttribute("position",new Rt(o,3)),h.setAttribute("normal",new Rt(a,3)),h.setAttribute("color",new Rt(l,3)),h.setAttribute("uv",new Rt(c,2));const f=new Te(h,t);f.name="Reference rock units · "+s,f.userData.rockIds=n.filter(u=>u.region===s).map(u=>u.id),f.castShadow=!0,f.receiveShadow=!0,i.add(f)}return i.userData.referenceRockUnits=n,n}function Ic(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ie;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Eu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][u]);const p=Eu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Eu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Oe(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const g=h.getComponent(u,p);a.setComponent(u+f,p,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const wv=[["FW01","west-recess",-21.7,-9.5,2.25,2.6,5.5,.12],["FW02","west-recess",-23.4,-11.1,1.7,1.9,4.8,-.24],["FW03","west-recess",-22.9,-7,1.5,1.35,4.35,.2],["FW04","west-recess",-28,-9,1.6,2.2,4.9,.17],["FW05","west-recess",-27.5,-4.7,1.9,2.5,4.65,-.2],["FW06","west-recess",-26.2,-.5,2,2.7,4.3,.22],["FH01","hill-foot",14.55,3.9,2.1,2.25,5.9,-.1],["FH02","hill-foot",18,4.25,2.4,2.5,6.4,.18],["FH03","hill-foot",21.1,3.3,2.5,2.9,7.6,-.22],["FH04","hill-foot",24,0,2.8,3.5,8.8,.14],["FH05","hill-foot",16,-.6,2.65,3.1,8.4,-.16],["FH06","hill-foot",24.1,-5,2.6,3,10.8,.15],["FH07","hill-foot",17.4,-7,3.4,2.8,11.6,-.12],["FH08","hill-foot",12.8,-8.1,2.2,2.6,8.5,.26]],Ev=wv.map(([i,t,e,n,s,r,o,a],l)=>({id:i,region:t,x:e,z:n,rx:s,rz:r,top:o,yaw:a,bottom:["FW04","FW05","FW06"].includes(i)?-.65:2.76,tone:l%4})),Tv=["#75606b","#806a71","#6b5b65","#77616b"];function Av(i){const t=[],e=Math.cos(i.yaw),n=Math.sin(i.yaw),s=(o,a,l)=>new C(i.x+e*o-n*l,a,i.z+n*o+e*l),r=i.top-i.bottom;for(let o=0;o<7;o++){const a=o*Math.PI*2/7,l=1+.09*Math.sin(o*2.7+i.tone),c=Math.cos(a)*i.rx*l,h=Math.sin(a)*i.rz*l;t.push(s(c,i.bottom,h)),t.push(s(c*.83,i.bottom+r*(.42+.13*Math.sin(o*1.7+i.tone)),h*.83))}return t.push(s(-i.rx*.18,i.top,-i.rz*.13),s(i.rx*.28,i.top-r*.12,i.rz*.19)),t}function Cv(i,t){const e=new Map,n=[];for(const s of Ev){const r=new Zf(Av(s)),o=Yf(r,.075),a=[],l=[],c=[],h=[];r.dispose();let f=0;for(const d of jf(o.faces)){const p=.93+.07*Math.max(0,d.normal.y)+Math.sin(f++*.79)*.025,g=new It(Tv[s.tone]).multiplyScalar(p);d.bevel&&g.multiplyScalar(1.08);for(const m of hv(d.points))for(const x of m)a.push(x.x,x.y,x.z),l.push(d.normal.x,d.normal.y,d.normal.z),c.push(g.r,g.g,g.b),h.push(x.x/3.4,x.z/3.4+x.y/8)}if(!a.length)throw new Error("Rock infill has no visible geometry: "+s.id);const u=new ie;u.setAttribute("position",new Rt(a,3)),u.setAttribute("normal",new Rt(l,3)),u.setAttribute("color",new Rt(c,3)),u.setAttribute("uv",new Rt(h,2)),u.computeBoundingBox(),e.has(s.region)||e.set(s.region,[]),e.get(s.region).push(u),n.push({id:s.id,region:s.region,top:s.top,bounds:{min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()},triangles:a.length/9,source:"User screenshot T06 rock infill, not original A00 contour"})}for(const[s,r]of e){const o=new Te(Ic(r),t);r.forEach(a=>a.dispose()),o.name="Rock infill · "+s,o.castShadow=o.receiveShadow=!0,i.add(o)}return i.userData.infillRocks=n,n}const Tu=["#5c515b","#695965","#75606b","#806a71","#675a64","#856d72","#6b5b65","#77616b"];function Rv(i,t,e){const n=Ki(2106),s=()=>Tu[Math.floor(n()*Tu.length)],r=Xa(je,1.55).map(([g,m],x)=>{const v=Math.hypot(g,m)||1,_=Math.sin(x*.67)*.55+Math.sin(x*1.39)*.32;return Math.abs(g)<3&&m>20?[g,m]:[g+g/v*_,m+m/v*_]});i.add(Ql(je,-1.35,t.ground,"Solid island subgrade"));const o=[],a=new Set;function l(g,m){const x=Math.round(g*1e3)+":"+Math.round(m*1e3);a.has(x)||(a.add(x),o.push([g,m]))}r.forEach(g=>l(...g));for(let g=-26;g<27;g+=2.2)for(let m=-30;m<31;m+=2.2){const x=m+(n()-.5)*.5,v=g+(n()-.5)*.5;_n(x,v,r)&&l(x,v)}for(const g of si)for(const m of Xa(g.outline,1.1))l(...m);for(const g of un){const[m,,x]=g.from,[v,,_]=g.to,M=Math.ceil(Math.hypot(v-m,_-x)/.7),S=v-m,y=_-x,E=Math.hypot(S,y);for(let A=0;A<=M;A++){const b=A/M;for(const w of[-1,1])l(m+S*b-y/E*w*(g.width*.5+.5),x+y*b+S/E*w*(g.width*.5+.5))}}const c=yr.from(o).triangles,h=new ws;for(let g=0;g<c.length;g+=3){const m=[o[c[g]],o[c[g+1]],o[c[g+2]]],x=(m[0][0]+m[1][0]+m[2][0])/3,v=(m[0][1]+m[1][1]+m[2][1])/3;if(!_n(x,v,r))continue;const _=m.map(([S,y])=>[S,js(S,y),y]),M=["#5d4c57","#62505c","#685561"][Math.abs(Math.round(x*.15+v*.11))%3];for(const S of tc(_.map(y=>new C(...y))))h.triangle(...S.map(y=>y.toArray()),M)}i.add(h.mesh(t.rock,"Continuous faceted terrain and northeastern hill"));const f=new ws(tc),u=r.map(([g,m])=>{const x=Math.hypot(g,m)||1;let v=js(g,m);return Math.abs(g)<2.3&&m>20&&(v=Math.min(v,2.9)),[[g,v,m],[g+g/x*(.25+n()*.75),.8+(n()-.5)*.9,m+m/x*(.25+n()*.75)],[g*.995,-1.2-n()*.3,m*.995]]});for(let g=0;g<u.length;g++){const m=(g+1)%u.length;for(let x=0;x<2;x++)f.quad(u[g][x],u[m][x],u[m][x+1],u[g][x+1],s(),s())}i.add(f.mesh(t.rock,"Thick irregular shoreline cliffs"));const d=Sv(i,t.rock),p=Cv(i,t.rock);for(const g of si){i.add(Ql(g.outline,g.y-.065,t.ground,"Terrace "+g.id,go));const m=new ws(go),x=Xa(g.outline,1.3);if(g.type==="rock"){const _=g.outline.reduce((y,E)=>y+E[0],0)/g.outline.length,M=g.outline.reduce((y,E)=>y+E[1],0)/g.outline.length,S=x.map(([y,E],A)=>{const b=y-_,w=E-M,R=Math.hypot(b,w)||1,O=2.5+.25*Math.sin(A*1.3),U=y+b/R*O,I=E+w/R*O,D=Math.min(g.y-.7,js(U,I)-.1);return[[y,g.y-.035,E],[y+b/R*.9,D+(g.y-D)*.6,E+w/R*.9],[U,D,I]]});for(let y=0;y<S.length;y++){const E=(y+1)%S.length;for(let A=0;A<2;A++)for(const b of[[S[y][A],S[E][A],S[E][A+1]],[S[y][A],S[E][A+1],S[y][A+1]]])for(const w of go(b.map(R=>new C(...R))))m.triangle(...w.map(R=>R.toArray()),["#786471","#8c7078","#6d6172","#937a81"][(y+A)%4])}}else for(let _=0;_<x.length;_++){const M=x[_],S=x[(_+1)%x.length];let y=g.id==="highland"?Math.min(g.y-.2,js(M[0],M[1])-.1):2.9,E=g.id==="highland"?Math.min(g.y-.2,js(S[0],S[1])-.1):2.9;m.quad([M[0],g.y-.035,M[1]],[S[0],g.y-.035,S[1]],[S[0],E,S[1]],[M[0],y,M[1]],g.type==="rock"?s():"#867278",g.type==="rock"?s():"#8f7b7d")}if(i.add(m.mesh(t.rock,"Retaining walls "+g.id)),g.type==="masonry"&&g.y>3.7){const _=g.outline;for(let M=0;M<_.length;M++){const S=_[M],y=_[(M+1)%_.length],E=y[0]-S[0],A=y[1]-S[1],b=Math.hypot(E,A),w=Math.atan2(E,A),R=3,O=Math.ceil((g.y-R)/.62),U=(g.y-R)/O;for(let I=0;I<O;I++){const D=Math.ceil(b/1.8),z=b/D,G=I%2?z/2:0;for(let F=-G;F<b;F+=z){const V=Math.max(.015,F),k=Math.min(b-.015,F+z-.025);if(k<=V)continue;const q=(V+k)/2/b,lt=S[0]+E*q,it=S[1]+A*q,gt=R+(I+.5)*U;un.some(vt=>xi(lt,it,vt.from,vt.to).distance<vt.width*.5+.12)||e.add(t.retaining[(I+M)%t.retaining.length],lt,gt,it,.16,U-.025,k-V,w)}}}}if(g.id==="north-west")for(let _=0;_<g.outline.length;_++){const M=g.outline[_],S=g.outline[(_+1)%g.outline.length],y=Math.hypot(S[0]-M[0],S[1]-M[1]),E=Math.ceil(y/.9),A=Math.atan2(S[0]-M[0],S[1]-M[1]);for(let b=0;b<E;b++){const w=(b+.5)/E,R=M[0]+(S[0]-M[0])*w,O=M[1]+(S[1]-M[1])*w;un.some(U=>xi(R,O,U.from,U.to).distance<U.width/2+.2)||e.add(t.curb[(_+b)%3],R,3.08,O,.42,.16,y/E-.025,A)}}const v=g.outline;for(let _=0;_<v.length;_++){const M=v[_],S=v[(_+1)%v.length],y=Math.hypot(S[0]-M[0],S[1]-M[1]),E=Math.ceil(y/.8),A=Math.atan2(S[0]-M[0],S[1]-M[1]);for(let b=0;b<E;b++){const w=(b+.5)/E,R=M[0]+(S[0]-M[0])*w,O=M[1]+(S[1]-M[1])*w;un.some(I=>Math.abs(g.y-I.to[1])<.2&&xi(R,O,I.from,I.to).distance<I.width*.5+.28)||un.some(I=>Math.abs(g.y-I.from[1])<.2&&xi(R,O,I.from,I.to).distance<I.width*.5+.28)||e.add(t.curb[(_+b)%3],R,g.y+.09,O,.28,.18,y/E-.024,A)}}}return{shore:r,cliffRings:u,referenceRocks:d,infillRocks:p}}function Pv(i,t,e=t){const n=ce.deckY,s=2.68,r=new ws,o=[];for(let l=0;l<220;l++){const c=ve.getPointAt(l/220),h=ve.getPointAt((l+1)/220);l===0&&c.addScaledVector(ve.getTangentAt(0),-.08),l===219&&h.addScaledVector(ve.getTangentAt(1),.08);const f=ve.getTangentAt(l/220),u=ve.getTangentAt((l+1)/220),d=new C(-f.z,0,f.x).normalize(),p=new C(-u.z,0,u.x).normalize(),g=ce.bedWidth/2,m=(S,y,E,A)=>[S.x+y.x*E*g,A,S.z+y.z*E*g],x=m(c,d,-1,n),v=m(c,d,1,n),_=m(h,p,-1,n),M=m(h,p,1,n);r.quad(v,M,_,x,"#8d817f"),r.quad(x,_,m(h,p,-1,s),m(c,d,-1,s),"#736864"),r.quad(m(c,d,1,s),m(h,p,1,s),M,v,"#736864"),r.quad(m(c,d,-1,s),m(h,p,-1,s),m(h,p,1,s),m(c,d,1,s),"#736864"),l===0&&r.quad(m(c,d,1,s),v,x,m(c,d,-1,s),"#736864"),l===219&&r.quad(m(h,p,-1,s),_,M,m(h,p,1,s),"#736864")}const a=r.mesh(t,"Continuous coastal tram foundation");a.material=t,i.add(a);for(const l of bn){const c=l.position.clone().addScaledVector(l.normal,l.side*1.95),h=new tn(1.05,n-s,4.4),f=new Te(h,e);f.position.set(c.x,(n+s)/2,c.z),f.rotation.y=Math.atan2(l.tangent.x,l.tangent.z),f.name="Tram stop foundation "+l.id,f.receiveShadow=!0,f.castShadow=!0,i.add(f),o.push({id:l.id,x:c.x,z:c.z,y:n})}return o}function Dv(i,t){const[e,n,s]=i.from,[r,o,a]=i.to,l=r-e,c=a-s,h=Math.hypot(l,c),f=h/i.steps,u=(o-n)/i.steps,d=i.id==="quay-attachment-stair"?-1.4:i.id.startsWith("highland-")?2.7:Math.min(n,o)-.25,p=new yi;p.moveTo(0,d),p.lineTo(h,d),p.lineTo(h,o-.055);for(let v=i.steps-1;v>=0;v--)p.lineTo(v*f,n+u*(v+1)-.055),v>0&&p.lineTo(v*f,n+u*v-.055);p.closePath();const g=new Us(p,{depth:i.width,steps:1,bevelEnabled:!1,curveSegments:1});g.translate(0,0,-i.width/2);const m=new ne().makeBasis(new C(l/h,0,c/h),new C(0,1,0),new C(-c/h,0,l/h));m.setPosition(e,0,s),g.applyMatrix4(m),g.computeBoundingBox();const x=new Te(g,t);return x.name="Solid stone stair flight · "+i.id,x.castShadow=!0,x.receiveShadow=!0,x.userData.structural=!0,x.userData.steps=i.steps,x}function Lv(i,t,e){const n=Ki(31415),s=new Set;let r=0;const o=[{name:"Reference-traced S street",width:Ls.mainStreetWidth,samples:mi.getPoints(150)},...Do.map(u=>({name:u.id,width:u.width,samples:vr(u.points).getPoints(90)}))];function a(u,d,p){const g=[],m=x=>(p[0]-d[0])*(x[1]-d[1])-(p[1]-d[1])*(x[0]-d[0]);for(let x=0;x<u.length;x++){const v=u[x],_=u[(x+1)%u.length],M=m(v),S=m(_),y=M>=-1e-8,E=S>=-1e-8;if(y&&g.push(v),y!==E){const A=M/(M-S);g.push([v[0]+(_[0]-v[0])*A,v[1]+(_[1]-v[1])*A])}}return g}function l(u){const p=u.outline,g=p.map(_=>_[0]),m=p.map(_=>_[1]),x=new ws(go),v=en.triangulateShape(p.map(_=>new ct(..._)),[]);for(let _=Math.floor(Math.min(...m)/1.05);_<=Math.ceil(Math.max(...m)/1.05);_++)for(let M=Math.floor(Math.min(...g)/1.05)-1;M<=Math.ceil(Math.max(...g)/1.05)+1;M++){const S=(M+.5)*1.05,y=(_+.5)*1.05,E=u.y+":"+_+":"+M,A=(1.05-.055)/2;if(s.has(E))continue;const b=.035+n()*.025,w=[[S-A+b,y-A],[S+A-b,y-A],[S+A,y-A+b],[S+A,y+A-b],[S+A-b,y+A],[S-A+b,y+A],[S-A,y+A-b],[S-A,y-A+b]],R=[];for(const z of v){let G=w;const F=z.map(V=>p[V]);(F[1][0]-F[0][0])*(F[2][1]-F[0][1])-(F[1][1]-F[0][1])*(F[2][0]-F[0][0])<0&&F.reverse();for(let V=0;V<3&&G.length;V++)G=a(G,F[V],F[(V+1)%3]);G.length>=3&&R.push(G)}if(!R.length)continue;const O=n(),U=.92+.045*Math.sin(S*.21)+.04*Math.cos(y*.25)+O*.055,I=new It("#9a8b90").multiplyScalar(U),D=Math.sin(S*.81+Math.sin(y*.64)*1.2)+Math.cos(y*.91-S*.37);D>1.15&&I.lerp(new It("#686b56"),Math.min(.46,(D-1.15)*.6));for(const z of R)for(let G=1;G<z.length-1;G++)x.triangle([z[0][0],u.y-.006,z[0][1]],[z[G+1][0],u.y-.006,z[G+1][1]],[z[G][0],u.y-.006,z[G][1]],I);s.add(E),r++}i.add(x.mesh(t.pavingSurface,"Clipped paving "+u.id))}i.add(Ql(ei.outline,ei.y-.04,t.ground,"Continuous paved ground subgrade")),l(ei),si.forEach(l);function c(u,d,p,g=!0){rv(i,u,d,t.street,p,160,yu);const m=new ws,x=u.getLength(),v=Math.ceil(x/.62),_=Math.round(d/.83);for(let M=0;M<v;M++){const S=(M+.5)/v,y=u.getPointAt(S),E=u.getTangentAt(S),A=Math.hypot(E.x,E.z),b=-E.z/A,w=E.x/A,R=Math.atan2(E.x,E.z);for(let O=0;O<_;O++){const U=(O-(_-1)/2)*d/_,I=y.x+b*U,D=y.z+w*U;if(!_n(I,D,je))continue;const z=t.streetTiles[Math.floor(n()*t.streetTiles.length)].color,G=(d/_-.03)/2,F=(x/v-.036)/2,V=[[-G,-F],[G,-F],[G,F],[-G,F]].map(([k,q])=>new C(I+b*k+E.x/A*q,y.y+.024,D+w*k+E.z/A*q));for(const k of[[0,1,2],[0,2,3]]){const q=k.map(lt=>V[lt]);new C().subVectors(q[1],q[0]).cross(new C().subVectors(q[2],q[0])).y<0&&q.reverse();for(const lt of yu(q))m.triangle(...lt.map(it=>it.toArray()),z)}}if(g)for(const O of[-1,1]){const U=y.x+b*O*(d/2+.13),I=y.z+w*O*(d/2+.13),D=o.some(G=>G.name!==p&&G.samples.some(F=>Math.hypot(F.x-U,F.z-I)<G.width*.5+.32)),z=un.some(G=>{const F=xi(U,I,G.from,G.to);return F.distance<G.width*.5+.32&&y.y+.2>G.from[1]+(G.to[1]-G.from[1])*F.t-.15});_n(U,I,je)&&!D&&!z&&e.add(t.curb[M%3],U,y.y+.095,I,.28,.19,x/v-.022,R)}}i.add(m.mesh(t.streetSurface,"Clipped street stones "+p))}c(mi,Ls.mainStreetWidth,"Reference-traced S street",!1),Do.forEach(u=>c(vr(u.points),u.width,u.id,!1));for(const u of un){i.add(Dv(u,t.stairBody));const[d,p,g]=u.from,[m,x,v]=u.to,_=m-d,M=v-g,S=Math.hypot(_,M),y=Math.atan2(_,M),E=(x-p)/u.steps,A=S/u.steps;for(let b=0;b<u.steps;b++){const w=(b+.5)/u.steps,R=p+E*(b+1);e.add(t.curb[b%3],d+_*w,R-.028,g+M*w,u.width+.025,.056,A-.008,y)}}const h=$_,f=[];for(let u=0;u<h.length-1;u++){const d=h[u],p=h[u+1],g=p[0]-d[0],m=p[1]-d[1],x=Math.hypot(g,m),v=Math.ceil(x/.95),_=Math.atan2(g,m);for(let M=0;M<v;M++){const S=(M+.5)/v,y=d[0]+g*S,E=d[1]+m*S;if(Math.abs(y)<2.2||xi(y,E,xo.from,xo.to).distance<xo.width/2+.2)continue;const A=-.08,b=3.15,w=(b-A)/5;e.add(t.stairBody,y,(A+b)/2,E,.5,b-A,x/v+.02,_);for(let R=0;R<5;R++)e.add(t.wall[(R+M)%4],y,A+(R+.5)*w,E,.56,w-.02,x/v-.02,_);e.add(t.curb[M%3],y,3.26,E,.69,.22,x/v-.025,_),f.push({x:y,z:E,bottom:b,width:.69,length:x/v-.025,angle:_})}}return i.userData.seaEdgeCaps=f,{mainCurve:mi,mainSamples:mi.getPoints(180),tileCount:r,seaEdgeCaps:f}}function Iv(i){const t=new Jn;t.name="A00 · island base only",t.userData.scope="terrain, paved ground, structural stairs; no buildings or props";const e=M_(),n=new sv(t),s=Rv(t,e,n),r=Lv(t,e,n),o=n.finish(),a=Pv(t,e.streetSurface,e.street);return i.add(t),t.userData.spec={...Ls,shoreXZ:je,mainStreetXZ:kf,terraces:si.map(l=>({id:l.id,y:l.y})),stairs:un.map(l=>({id:l.id,from:l.from,to:l.to}))},{root:t,...s,...r,instances:o,materials:e,tramPads:a}}const Uo={clear:{label:"晴天",cloud:.12,rain:0,snow:0,speed:0,length:0,wet:.12,fog:.0022,wind:0},drizzle:{label:"小雨",cloud:.56,rain:1300,snow:0,speed:14,length:.65,wet:.65,fog:.0034,wind:.5},rain:{label:"大雨",cloud:.82,rain:4800,snow:0,speed:25,length:1.25,wet:1,fog:.005,wind:1.5},storm:{label:"雷暴",cloud:1,rain:6e3,snow:0,speed:31,length:1.65,wet:1,fog:.0064,wind:3},snow:{label:"飄雪",cloud:.68,rain:0,snow:2400,speed:1.9,length:0,wet:.1,fog:.0046,wind:.35}},Uv=(i,t,e)=>Math.min(e,Math.max(t,i)),ja=(i,t,e)=>{const n=Uv((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Za(i){const t=(Math.round(i)%1440+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}function Nv(i,t="clear"){const e=(i/60%24+24)%24,n=(e-6)*Math.PI/12,s=Math.sin(n),r=ja(-.08,.28,s),o=Math.exp(-Math.pow(s/.23,2)),a=1-r,l=Uo[t]||Uo.clear;return{minute:e*60,hour:e,day:r,night:a,twilight:o,cloud:l.cloud,weather:l,sunDirection:[Math.cos(n)*.84,s,.38],moonDirection:[-Math.cos(n)*.84,-s,-.38],skyIntensity:(.7+r*1.05)*(1-l.cloud*.28),keyIntensity:(.7+r*2.4)*(1-l.cloud*.76),rimIntensity:.24+r*.12,lamps:Math.max(l.cloud*.24,.06+.94*(1-ja(.03,.7,r))),neon:Math.max(l.cloud*.3,.16+.84*(1-ja(.05,.85,r))),fogDensity:l.fog,exposure:1.08-r*.13,bloom:.25-r*.14}}function Fv(i,t=!0){if(!t)return 0;const e=((i-2.2)%18+18)%18,n=(s,r,o)=>Math.max(0,1-Math.abs(e-s-r*.5)/(r*.5))*o;return n(0,.15,.65)+n(.3,.23,.42)}function Ov(i={}){let t=1260,e="clear",n=!1,s=!0;const r=new Set,o={get minute(){return t},get weather(){return e},get playing(){return n},get lightning(){return s},get snapshot(){return{minute:t,weather:e,playing:n,lightning:s}},set(a,{silent:l=!1}={}){if(a.minute!==void 0&&Number.isFinite(Number(a.minute))&&(t=(Number(a.minute)%1440+1440)%1440),a.weather!==void 0&&Uo[a.weather]&&(e=a.weather),a.playing!==void 0&&(n=!!a.playing),a.lightning!==void 0&&(s=!!a.lightning),!l)for(const c of r)c(o.snapshot);return o.snapshot},advance(a){n&&Number.isFinite(a)&&a>0&&o.set({minute:t+Math.min(a,.1)*6})},subscribe(a){return r.add(a),()=>r.delete(a)}};return o.set(i,{silent:!0}),o}function zv(i,t,{storage:e,reducedMotion:n=(s=>(s=globalThis.matchMedia)==null?void 0:s.call(globalThis,"(prefers-reduced-motion: reduce)").matches)()||!1}={}){let r;try{e??(e=globalThis.localStorage),r=JSON.parse((e==null?void 0:e.getItem("neon-environment-v1"))||"null")}catch{e=null}t.set({...r&&typeof r=="object"?r:{},playing:!1,...n?{lightning:!1}:{}},{silent:!0}),i.innerHTML=`<details class="environment-card"><summary><span data-i18n="environment"></span><span class="environment-summary"></span></summary><div class="environment-content"><div class="environment-clock"><label for="scene-time" data-i18n="time"></label><output id="scene-time-value" for="scene-time"></output></div><input id="scene-time" type="range" min="0" max="1439" step="1" data-i18n-label="timeRange"><div class="time-ticks" aria-hidden="true"><span>00:00</span><span>12:00</span><span>24:00</span></div><div class="time-presets" data-i18n-label="presets">${[[180,"dawn"],[375,"sunrise"],[720,"noon"],[1080,"sunset"],[1260,"night"]].map(([_,M])=>`<button type="button" data-minute="${_}" data-i18n="${M}"></button>`).join("")}</div><div class="environment-select"><label for="scene-weather" data-i18n="weather"></label><select id="scene-weather">${Object.keys(Uo).map(_=>`<option value="${_}" data-i18n="${_}"></option>`).join("")}</select></div><div class="environment-actions"><button type="button" id="time-play" aria-pressed="false"></button><label class="lightning-toggle" hidden><input id="scene-lightning" type="checkbox"><span data-i18n="lightning"></span></label></div><p class="environment-caption" data-i18n="caption"></p></div></details>`;const o=i.querySelector("details"),a=i.querySelector("#scene-time"),l=i.querySelector("output"),c=i.querySelector("select"),h=i.querySelector("#time-play"),f=i.querySelector("#scene-lightning"),u=i.querySelector(".environment-summary"),d=i.querySelector(".lightning-toggle"),p=[...i.querySelectorAll("[data-minute]")];o.open=(globalThis.innerWidth||1e3)>760;function g(_){const M=Math.floor(_.minute),S=M/60;a.value=String(M),a.setAttribute("aria-valuetext",Za(M)+" "+pe(S<5?"dawn":S<7.5?"phaseDawn":S<16.5?"phaseDay":S<19.5?"sunset":"night")),l.textContent=Za(M),c.value=_.weather,h.textContent=pe(_.playing?"pause":"play"),h.setAttribute("aria-pressed",String(_.playing)),f.checked=_.lightning,d.hidden=_.weather!=="storm",u.textContent=Za(M)+" · "+pe(_.weather);for(const y of p)y.setAttribute("aria-pressed",String(Math.abs(Number(y.dataset.minute)-_.minute)<20))}function m(){try{const{minute:_,weather:M,lightning:S}=t.snapshot;e==null||e.setItem("neon-environment-v1",JSON.stringify({minute:_,weather:M,lightning:S}))}catch{}}a.addEventListener("input",()=>t.set({minute:Number(a.value),playing:!1})),a.addEventListener("change",m),c.addEventListener("change",()=>{t.set({weather:c.value}),m()}),h.addEventListener("click",()=>t.set({playing:!t.playing})),f.addEventListener("change",()=>{t.set({lightning:f.checked}),m()});for(const _ of p)_.addEventListener("click",()=>{t.set({minute:Number(_.dataset.minute),playing:!1}),m()});i.addEventListener("keydown",_=>{_.key==="Escape"&&(o.open=!1),_.stopPropagation()}),i.addEventListener("pointerdown",_=>_.stopPropagation());const x=t.subscribe(g),v=Zo(()=>{To(i),g(t.snapshot)});return To(i),g(t.snapshot),{dispose(){x(),v()},render:g}}const cn={minX:-48,minZ:-44,width:96,depth:88,height:40,size:128},Bv=Po.map(i=>({c:i,poly:i.form?pi(i.form):[[-i.w/2,-i.d/2],[i.w/2,-i.d/2],[i.w/2,i.d/2],[-i.w/2,i.d/2]].map(([t,e])=>[i.x+Math.cos(i.rotation)*t+Math.sin(i.rotation)*e,i.z-Math.sin(i.rotation)*t+Math.cos(i.rotation)*e])}));function kv(i,t){let e=_n(i,t,je)?3:0;for(const{c:s,poly:r}of Bv)if(_n(i,t,r)){if(s.style==="cottage"){const o=Math.sin(s.rotation)*(i-s.x)+Math.cos(s.rotation)*(t-s.z);return s.y+3.24+.92*(1-Math.min(1,Math.abs(o)/(s.d/2)))}return s.y+s.floors*s.floorHeight+.22}for(const s of si)if(_n(i,t,s.outline))return s.y;for(const s of un){const r=s.to[0]-s.from[0],o=s.to[2]-s.from[2],a=Math.max(0,Math.min(1,((i-s.from[0])*r+(t-s.from[2])*o)/(r*r+o*o)));if(Math.hypot(i-s.from[0]-r*a,t-s.from[2]-o*a)<s.width/2+.1)return s.from[1]+(s.to[1]-s.from[1])*a}const n=Wf(i,t);return Number.isFinite(n)&&(e=Math.max(e,n)),e}function Vv(i=null){const t=cn,e=new Uint8Array(t.size*t.size*4),n=new Float32Array(t.size*t.size);let s=0;if(i){let u=function(d,p){const g=d.geometry.attributes.position,m=d.geometry.index,x=m?m.count:g.count;for(let v=0;v<x;v+=3){a.fromBufferAttribute(g,m?m.getX(v):v).applyMatrix4(p),l.fromBufferAttribute(g,m?m.getX(v+1):v+1).applyMatrix4(p),c.fromBufferAttribute(g,m?m.getX(v+2):v+2).applyMatrix4(p);const _=(l.z-c.z)*(a.x-c.x)+(c.x-l.x)*(a.z-c.z);if(Math.abs(_)<1e-8)continue;s++;const M=Math.max(0,Math.ceil((Math.min(a.x,l.x,c.x)-t.minX)/t.width*t.size-.5)),S=Math.min(t.size-1,Math.floor((Math.max(a.x,l.x,c.x)-t.minX)/t.width*t.size-.5)),y=Math.max(0,Math.ceil((Math.min(a.z,l.z,c.z)-t.minZ)/t.depth*t.size-.5)),E=Math.min(t.size-1,Math.floor((Math.max(a.z,l.z,c.z)-t.minZ)/t.depth*t.size-.5));for(let A=y;A<=E;A++)for(let b=M;b<=S;b++){const w=t.minX+(b+.5)*t.width/t.size,R=t.minZ+(A+.5)*t.depth/t.size,O=((l.z-c.z)*(w-c.x)+(c.x-l.x)*(R-c.z))/_,U=((c.z-a.z)*(w-c.x)+(a.x-c.x)*(R-c.z))/_,I=1-O-U;O>=-1e-6&&U>=-1e-6&&I>=-1e-6&&(n[A*t.size+b]=Math.max(n[A*t.size+b],a.y*O+l.y*U+c.y*I))}}};var o=u;i.updateMatrixWorld(!0);const a=new C,l=new C,c=new C,h=new ne,f=new ne;i.traverse(d=>{if(d.isMesh){for(let p=d;p;p=p.parent)if(p.userData.assetId==="T01-car"||p.userData.dynamic)return;if(d.isInstancedMesh)for(let p=0;p<d.count;p++)d.getMatrixAt(p,h),f.multiplyMatrices(d.matrixWorld,h),u(d,f);else u(d,d.matrixWorld)}})}else for(let a=0;a<t.size;a++)for(let l=0;l<t.size;l++)n[a*t.size+l]=kv(t.minX+(l+.5)*t.width/t.size,t.minZ+(a+.5)*t.depth/t.size);for(let a=0;a<n.length;a++)e[a*4]=Math.round(Math.min(t.height,Math.max(0,n[a]))/t.height*255),e[a*4+3]=255;const r=new Bo(e,t.size,t.size,xn);return r.minFilter=r.magFilter=nn,r.needsUpdate=!0,r.name="Static roofs and terrain precipitation cover",r.userData={rasterizedTriangles:s},r}const Hv="varying vec3 vDirection;void main(){vDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Gv=`
precision highp float;varying vec3 vDirection;
uniform vec3 uZenith,uHorizon,uSun,uMoon;uniform float uDay,uTwilight,uCloud,uTime,uFlash;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
void main(){
 vec3 d=normalize(vDirection);float h=max(0.,d.y);vec3 col=mix(uHorizon,uZenith,pow(h,.58));
 float sunDot=dot(d,normalize(uSun)),moonDot=dot(d,normalize(uMoon));
 col+=vec3(1.,.39,.13)*pow(max(0.,sunDot),18.)*uTwilight*(1.-uCloud*.9)*.45;
 col+=vec3(1.,.80,.48)*smoothstep(.9992,.99965,sunDot)*uDay*(1.-uCloud*.85)*1.5;
 col+=vec3(.67,.76,.88)*smoothstep(.9996,.99985,moonDot)*(1.-uDay)*(1.-uCloud*.95)*.7;
 vec2 starCell=floor(vec2(atan(d.z,d.x)*170.,asin(d.y)*170.));float star=step(.995,hash(starCell));
 col+=vec3(.30,.38,.53)*star*smoothstep(.05,.35,d.y)*(1.-uDay)*(1.-uCloud);
 vec2 q=d.xz/max(.2,d.y+.28)*2.3+vec2(uTime*.007,-uTime*.004);
 float clouds=noise(q)*.60+noise(q*2.1)*.27+noise(q*4.3)*.13;
 float mask=smoothstep(.63-uCloud*.4,.83-uCloud*.35,clouds)*smoothstep(-.15,.18,d.y);
 vec3 cloudColor=mix(vec3(.032,.043,.060),vec3(.57,.63,.67),uDay)*(1.-uCloud*.38);
 col=mix(col,cloudColor,mask*(.20+uCloud*.76));col+=uFlash*vec3(.22,.25,.34);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,Kf="uniform sampler2D uCover;uniform vec4 uBounds;float surfaceAt(vec2 p){vec2 uv=(p-uBounds.xy)/uBounds.zw;return texture2D(uCover,clamp(uv,0.,1.)).r*40.;}",Wv=`attribute vec4 aSeed;attribute float aTip;uniform float uTime,uSpeed,uLength,uWind;varying float vAlpha;${Kf}
void main(){vec3 p=position;p.y=mod(aSeed.z*56.-uTime*uSpeed,56.);p.x+=uWind*(56.-p.y)*.03;p.z+=uWind*(56.-p.y)*.01;p.y+=aTip*uLength;p.x-=aTip*uWind*.05;vAlpha=step(surfaceAt(p.xz)+.12,p.y)*(.40+aSeed.w*.6);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,Xv=`attribute vec4 aSeed;uniform float uTime,uWind,uPixelRatio;varying float vAlpha;${Kf}
void main(){vec3 p=position;p.y=mod(aSeed.z*48.-uTime*(1.3+aSeed.w*.9),48.);p.x+=sin(uTime*.6+aSeed.w*22.)*.8+uWind*(48.-p.y)*.02;p.z+=cos(uTime*.4+aSeed.w*31.)*.5;vAlpha=step(surfaceAt(p.xz)+.12,p.y)*(.45+aSeed.w*.55);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=clamp(uPixelRatio*(3.+aSeed.w*2.)*100./max(6.,-mv.z),1.,14.);gl_Position=projectionMatrix*mv;}`,qv=`uniform vec3 uColor;uniform float uOpacity;varying float vAlpha;void main(){if(vAlpha<.01)discard;gl_FragColor=vec4(uColor,uOpacity*vAlpha);#include <tonemapping_fragment>
#include <colorspace_fragment>}`.replace(";#include",`;
#include`),Yv=`uniform vec3 uColor;uniform float uOpacity;varying float vAlpha;void main(){float r=length(gl_PointCoord-.5);if(r>.5||vAlpha<.01)discard;gl_FragColor=vec4(uColor,uOpacity*vAlpha*(1.-smoothstep(.10,.5,r)));#include <tonemapping_fragment>
#include <colorspace_fragment>}`.replace(";#include",`;
#include`);function Au(i,t,e){const n=Ki(i==="rain"?241101:241102),s=new Float32Array(t*(i==="rain"?2:1)*3),r=new Float32Array(t*(i==="rain"?2:1)*4),o=new Float32Array(t*2),a=i==="rain"?2:1;for(let u=0;u<t;u++){const d=cn.minX+n()*cn.width,p=cn.minZ+n()*cn.depth,g=n(),m=n();for(let x=0;x<a;x++){const v=u*a+x;s.set([d,0,p],v*3),r.set([d,p,g,m],v*4),i==="rain"&&(o[v]=x)}}const l=new ie;l.setAttribute("position",new Oe(s,3)),l.setAttribute("aSeed",new Oe(r,4)),i==="rain"&&l.setAttribute("aTip",new Oe(o,1));const c={uTime:{value:0},uSpeed:{value:14},uLength:{value:.65},uWind:{value:0},uCover:{value:e},uBounds:{value:new he(cn.minX,cn.minZ,cn.width,cn.depth)},uPixelRatio:{value:1},uColor:{value:new It(i==="rain"?"#b3ccdc":"#f1f6ff")},uOpacity:{value:i==="rain"?.38:.85}},h=new Pe({uniforms:c,vertexShader:i==="rain"?Wv:Xv,fragmentShader:i==="rain"?qv:Yv,transparent:!0,depthWrite:!1}),f=i==="rain"?new yc(l,h):new Op(l,h);return f.name="Weather · "+i,f.frustumCulled=!1,f.renderOrder=10,f.visible=!1,{object:f,uniforms:c,geometry:l,max:t}}function jv(i,t){const e={uWeatherSnow:{value:0},uWeatherWet:{value:.12},uWeatherCover:{value:t},uWeatherBounds:{value:new he(cn.minX,cn.minZ,cn.width,cn.depth)}},n=[],s=new Set;return i.traverse(r=>{var o;if(r.isMesh){for(let a=r;a;a=a.parent)if(a.userData.weatherSurface===!1)return;for(const a of Array.isArray(r.material)?r.material:[r.material]){if(!(a!=null&&a.isMeshStandardMaterial)||s.has(a)||a.transparent||a.emissiveIntensity>0&&((o=a.emissive)==null?void 0:o.getHex())>0)continue;s.add(a);const l=a.onBeforeCompile,c=a.customProgramCacheKey,h=c.call(a);n.push({m:a,oldHook:l,oldKey:c}),a.onBeforeCompile=f=>{l.call(a,f),Object.assign(f.uniforms,e),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWeatherPosition; varying float vWeatherUp;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vWeatherUp = inverseTransformDirection(transformedNormal, viewMatrix).y;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 weatherPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
weatherPosition=instanceMatrix*weatherPosition;
#endif
vWeatherPosition=(modelMatrix*weatherPosition).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWeatherPosition;varying float vWeatherUp;uniform float uWeatherSnow,uWeatherWet;uniform sampler2D uWeatherCover;uniform vec4 uWeatherBounds;
float weatherExposure(){vec2 uv=(vWeatherPosition.xz-uWeatherBounds.xy)/uWeatherBounds.zw;float roof=texture2D(uWeatherCover,clamp(uv,0.,1.)).r*40.;return smoothstep(roof-.65,roof-.15,vWeatherPosition.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
if(uWeatherSnow>.001){float snowCover=pow(max(0.,vWeatherUp),3.)*weatherExposure()*uWeatherSnow;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.84,.88),snowCover*.9);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(uWeatherWet>.001){float wetCover=max(0.,vWeatherUp)*weatherExposure()*uWeatherWet;roughnessFactor=mix(roughnessFactor,max(.19,roughnessFactor*.48),wetCover); }`)},a.customProgramCacheKey=()=>h+"|neon-environment-v1",a.needsUpdate=!0}}}),{uniforms:e,materials:s,dispose(){for(const{m:r,oldHook:o,oldKey:a}of n)r.onBeforeCompile=o,r.customProgramCacheKey=a,r.needsUpdate=!0}}}function Zv(i,t,e,n,{water:s=null,reducedMotion:r=!1}={}){const o=new Jn;o.name="Time and weather";const a=Vv(i),l=jv(i,a),c=Au("rain",6e3,a),h=Au("snow",2400,a),f={uZenith:{value:new It("#050b16")},uHorizon:{value:new It("#0d1b28")},uSun:{value:new C},uMoon:{value:new C},uDay:{value:0},uTwilight:{value:0},uCloud:{value:.12},uTime:{value:0},uFlash:{value:0}},u=new Te(new ii(280,32,16),new Pe({uniforms:f,vertexShader:Hv,fragmentShader:Gv,side:Ze,depthWrite:!1,fog:!1}));u.name="Procedural day-night sky",u.renderOrder=-1e3,u.frustumCulled=!1,o.add(u,c.object,h.object);const d=new Float32Array(45),p=Ki(210642);for(let X=0;X<15;X++){const J=X/14;d.set([-10+J*8+(p()-.5)*4,52-J*29,-31+(p()-.5)*3],X*3)}const g=new ie;g.setAttribute("position",new Oe(d,3));const m=new uf(g,new ko({color:"#d9e3ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));m.name="Distant lightning",m.visible=!1,o.add(m),i.add(o);const x=[],v=[],_=new Set;i.traverse(X=>{if(X.isPointLight&&v.push({light:X,intensity:X.intensity}),X.isMesh)for(const J of Array.isArray(X.material)?X.material:[X.material])(J==null?void 0:J.emissiveIntensity)>0&&!_.has(J)&&(_.add(J),x.push({material:J,intensity:J.emissiveIntensity}))});const M=new It("#c4deeb"),{sky:S,key:y,rim:E}=e.lights,A=new It,b=new It("#5e9fbf"),w=new It("#050b16"),R=new It("#c0d7dc"),O=new It("#0c1625"),U=new It("#d18a6b"),I=new It("#667783"),D=new It("#a9b9d6"),z=new It("#fff1d4"),G=new It("#ffbd85");let F=n.weather,V=0,k=0,q=0,lt=.12,it=0,gt=.12,vt=!1;function W(X,J){var L,ot,st,rt;if(vt)return;X=Math.max(0,Math.min(.1,X)),n.advance(X),n.weather!==F?(F=n.weather,V=0):V+=X;const tt=Nv(n.minute,n.weather),ut=tt.weather,mt=1-Math.exp(-X*4),Ut=X===0;gt=Ut?ut.cloud:$t.lerp(gt,ut.cloud,mt),k=Ut?ut.rain:$t.lerp(k,ut.rain,mt),q=Ut?ut.snow:$t.lerp(q,ut.snow,mt),lt=Ut?ut.wet:$t.lerp(lt,ut.wet,mt),it=Ut?ut.snow?1:0:$t.lerp(it,ut.snow?1:0,1-Math.exp(-X*.6));const yt=n.weather==="storm"&&n.lightning?Fv(V):0;u.position.copy(t.position),f.uSun.value.set(...tt.sunDirection),f.uMoon.value.set(...tt.moonDirection),f.uDay.value=tt.day,f.uTwilight.value=tt.twilight,f.uTime.value=J,f.uCloud.value=gt,f.uFlash.value=yt,f.uZenith.value.copy(w).lerp(b,tt.day).lerp(I,gt*.56*tt.day),f.uHorizon.value.copy(O).lerp(R,tt.day).lerp(U,tt.twilight*(1-gt)*.72).lerp(I,gt*.54*tt.day),(L=i.background)==null||L.copy(f.uHorizon.value),i.fog.color.copy(f.uHorizon.value),i.fog.density=Ut?tt.fogDensity:$t.lerp(i.fog.density,tt.fogDensity,mt),S.intensity=tt.skyIntensity+yt*.8,S.color.copy(D).lerp(M,tt.day),S.groundColor.set(tt.day>.5?"#918c80":"#4f4650");const et=tt.day>.05?tt.sunDirection:tt.moonDirection;y.position.set(et[0]*58,Math.max(12,et[1]*65),et[2]*70),y.color.copy(D).lerp(A.copy(G).lerp(z,Math.max(0,tt.sunDirection[1])),tt.day),y.intensity=tt.keyIntensity+yt*2,E.intensity=tt.rimIntensity;for(const{light:at,intensity:St}of v)at.intensity=St*tt.lamps;for(const{material:at,intensity:St}of x)at.emissiveIntensity=St*((ot=at.name)!=null&&ot.includes("Neon")||(st=at.name)!=null&&st.includes("sign")?tt.neon:Math.max(.12,tt.lamps));return e.renderer.toneMappingExposure=tt.exposure,e.bloom.strength=tt.bloom,c.object.visible=k>.5,c.geometry.setDrawRange(0,Math.round(k)*2),h.object.visible=q>.5,h.geometry.setDrawRange(0,Math.round(q)),c.uniforms.uTime.value=J,c.uniforms.uSpeed.value=ut.speed||18,c.uniforms.uLength.value=ut.length||.8,c.uniforms.uWind.value=ut.wind,c.uniforms.uOpacity.value=n.weather==="drizzle"?.25:.42,h.uniforms.uTime.value=J,h.uniforms.uWind.value=ut.wind,h.uniforms.uPixelRatio.value=e.renderer.getPixelRatio(),l.uniforms.uWeatherSnow.value=it,l.uniforms.uWeatherWet.value=lt,m.visible=yt>.01,m.material.opacity=yt,(rt=s==null?void 0:s.setEnvironment)==null||rt.call(s,{day:tt.day,night:tt.night,cloud:gt,wet:lt,flash:yt}),tt}return W(0,0),{root:o,rain:c,snow:h,cover:a,surfaces:l,sky:u,bolt:m,update:W,get stats(){return{rain:Math.round(k),snow:Math.round(q),wet:lt,frost:it,cloud:gt,emissiveMaterials:x.length,localLights:v.length}},dispose(){vt=!0;for(const{light:X,intensity:J}of v)X.intensity=J;for(const{material:X,intensity:J}of x)X.emissiveIntensity=J;l.dispose(),i.remove(o),o.traverse(X=>{var J;(J=X.geometry)==null||J.dispose(),X.material&&X.material.dispose()}),a.dispose()}}}const Kv=new tn(1,1,1),Ka=new Map;function Vt(i,t={}){const e=i+JSON.stringify(t);return Ka.has(e)||Ka.set(e,new Fe({color:i,roughness:.84,...t})),Ka.get(e)}const B={trim:Vt("#b7aa91"),green:Vt("#47675a"),darkGreen:Vt("#304c41"),iron:Vt("#4c5650",{roughness:.72,metalness:.18}),pipe:Vt("#71766b",{metalness:.28}),wood:Vt("#76523c"),honey:Vt("#a77a4b"),brass:Vt("#99805b",{metalness:.36}),red:Vt("#a44f4d"),cream:Vt("#dccbb1"),tile:Vt("#698b7a"),glass:Vt("#243d3a",{roughness:.36,metalness:.1}),warm:Vt("#ffffff",{emissive:"#fff1d3",emissiveIntensity:.55,roughness:.5}),bulb:Vt("#ffd28d",{emissive:"#ffbd65",emissiveIntensity:2.1}),black:Vt("#242b2c"),roof:Vt("#687b88",{roughness:.66,metalness:.22}),leaf:Vt("#61784a"),leafLight:Vt("#83934d"),pot:Vt("#9c633c")};class bi{constructor(t,e){this.root=new Jn,this.root.name=t+" · "+e,this.root.userData.assetId=t,this.parts=new Map,this.features={windows:0,balconies:0,airConditioners:0,lamps:0}}add(t,e,n=[0,0,0],s=[0,0,0],r=[1,1,1]){const o=t.clone(),a=new ne().compose(new C(...n),new vn().setFromEuler(new Pn(...s)),new C(...r));if(o.applyMatrix4(a),o.index){const l=o.toNonIndexed();return o.dispose(),this.store(l,e)}return this.store(o,e)}store(t,e){return t.deleteAttribute("color"),t.attributes.uv||t.setAttribute("uv",new Rt(new Float32Array(t.attributes.position.count*2),2)),t.attributes.normal||t.computeVertexNormals(),this.parts.has(e)||this.parts.set(e,[]),this.parts.get(e).push(t),this}box(t,e,n,s,r,o,a=B.trim,l=0,c=0,h=0){return this.add(Kv,a,[t,e,n],[l,c,h],[s,r,o])}cyl(t,e,n,s,r,o=B.pipe,a=8){const l=new ni(s,s,r,a);return this.add(l,o,[t,e,n]),l.dispose(),this}beam(t,e,n,s=B.iron,r=5){const o=new C(...e).sub(new C(...t)),a=new ni(n,n,o.length(),r),l=new vn().setFromUnitVectors(new C(0,1,0),o.clone().normalize());a.applyQuaternion(l),this.add(a,s,new C(...t).add(new C(...e)).multiplyScalar(.5).toArray()),a.dispose()}plane(t,e,n,s,r,o,a=0){const l=new Zi(s,r);this.add(l,o,[t,e,n],[0,a,0]),l.dispose()}rigid(t,e,n){const s=new Map([...this.parts].map(([r,o])=>[r,o.length]));n();for(const[r,o]of this.parts)for(let a=s.get(r)||0;a<o.length;a++)o[a].userData.rigid={id:t,anchor:[...e]}}finish(){for(const[t,e]of this.parts){let n=0;const s=[];for(const a of e)a.userData.rigid&&s.push({...a.userData.rigid,start:n,count:a.attributes.position.count}),n+=a.attributes.position.count;const r=Ic(e,!1);if(!r)throw new Error("Merge failed for "+this.root.name);r.computeBoundingSphere();const o=new Te(r,t);o.userData.rigidRanges=s,o.castShadow=!0,o.receiveShadow=!0,o.name=this.root.name+" · "+(t.name||t.color.getHexString()),this.root.add(o),e.forEach(a=>a.dispose())}return this.parts.clear(),this.root.userData.features={...this.features},this.root}}function sn(i,t,e,n,s,r=0){return e===0?[n,s,t/2+r]:e===1?[i/2+r,s,-n]:e===2?[-n,s,-t/2-r]:[-i/2-r,s,n]}function le(i,t,e,n,s,r,o,a,l,c,h){const f=sn(t,e,n,s,r,o);i.box(...f,a,l,c,h,0,n*Math.PI/2)}function Jf(i,t,e,n,s,r,o,a,l,c){const h=sn(t,e,n,s,r,o);i.plane(...h,a,l,c,n*Math.PI/2)}function ki(i,t,e,n=.9,s=B.green){for(const o of[.08,n])i.beam([t[0],t[1]+o,t[2]],[e[0],e[1]+o,e[2]],.035,s);const r=Math.ceil(Math.hypot(e[0]-t[0],e[2]-t[2])/.29);for(let o=0;o<=r;o++){const a=o/r,l=$t.lerp(t[0],e[0],a),c=$t.lerp(t[2],e[2],a),h=$t.lerp(t[1],e[1],a);i.box(l,h+n/2,c,.045,n,.045,s)}}function nr(i,t,e,n,s,r,o=1.3,a=1.5,l=!1,c=!0,h=null,f=0,u=B.green){var m;const d=(...x)=>{x[2]+=f,le(i,t,e,n,...x)},p=h||Math.max(2,Math.min(8,Math.round(o/.62)));i.features.windows++;for(const x of[-1,1])d(s+x*(o/2+.06),r,.015,.12,a+.24,.1,B.trim),d(s+x*(o/2-.035),r,-.04,.07,a,.18,B.green);for(const x of[-1,1])d(s,r+x*(a/2+.06),.015,o,.12,.1,B.trim),d(s,r+x*(a/2-.035),-.04,o,.07,.18,B.green);const g=o/p;for(let x=0;x<p;x++){const v=s-o/2+(x+.5)*g,_=l===!0?x===Math.floor(p/2):l==="center"?Math.abs(x-(p-1)*.5)<1:l==="left"?x<Math.ceil(p*.38):l==="right"?x>=Math.floor(p*.65):!1;if(d(v,r,-.125,g-.025,a-.12,.028,_?B.warm:B.glass),_)for(const M of[-1,1])d(v+M*g*.32,r-.13,-.102,g*.11,a*.75,.015,B.cream)}for(let x=1;x<p;x++)d(s-o/2+x*g,r,-.015,.05,a,.09,B.green);if(d(s,r+a*.25,-.005,o,.05,.1,B.green),d(s,r-a/2-.14,.1,o+.38,.13,.38,B.trim),c){const x=o>2.5?.48:.24,v=[[-o/2-.2,r+a/2+.2,.02],[o/2+.2,r+a/2+.2,.02],[o/2+.2,r+a/2+.1,x],[-o/2-.2,r+a/2+.1,x]].map(([M,S,y])=>sn(t,e,n,s+M,S,y+f)),_=new ie;_.setAttribute("position",new Rt([0,2,1,0,3,2].flatMap(M=>v[M]),3)),_.computeVertexNormals(),i.add(_,u),_.dispose(),d(s,r+a/2+.06,x,o+.4,.09,.04,u);for(let M=0;M<=Math.ceil(o/.22);M++){const S=s-o/2+M*o/Math.ceil(o/.22);i.beam(sn(t,e,n,S,r+a/2+.21,.02+f),sn(t,e,n,S,r+a/2+.11,x+.01+f),.012,B.brass,4)}}(m=i.root.userData).openings??(m.openings=[]),i.root.userData.openings.push({side:n,u:s,y:r,width:o,height:a,panes:p,recessDepth:.125,depthOffset:f})}function Jv(i,t,e,n,s,r,o,a=.72,l=!1){i.features.balconies++;const c=(h,f,u)=>sn(t,e,n,s+h,f,u);if(le(i,t,e,n,s,r+.03,a/2,o,.16,a+.16,B.trim),ki(i,c(-o/2,r+.13,a),c(o/2,r+.13,a)),ki(i,c(-o/2,r+.13,.02),c(-o/2,r+.13,a)),ki(i,c(o/2,r+.13,.02),c(o/2,r+.13,a)),l)for(let h=0;h<2;h++){const f=s+(h-.5)*.65,u=.58,d=.77,p=[],g=[];for(let x=0;x<6;x++){const v=f-u/2+x*u/6,_=v+u/6,M=a+.055+.05*Math.sin(x*1.9),S=a+.055+.05*Math.sin((x+1)*1.9),y=[c(v-s,r+.96,M),c(_-s,r+.96,S),c(_-s,r+.96-d,S),c(v-s,r+.96-d,M)];for(const E of[0,1,2,0,2,3])p.push(...y[E]),g.push(0,0)}const m=new ie;m.setAttribute("position",new Rt(p,3)),m.setAttribute("uv",new Rt(g,2)),m.computeVertexNormals(),i.add(m,Vt(h?"#b77c82":"#d5bc9b",{side:Qe})),m.dispose()}}function $v(i,t,e,n,s,r){i.features.airConditioners++,le(i,t,e,n,s,r,.35,.9,.57,.58,B.cream),le(i,t,e,n,s-.14,r,.66,.42,.4,.02,B.black);const o=new zi(.18,12);i.add(o,B.pipe,sn(t,e,n,s-.14,r,.674),[0,n*Math.PI/2,0]),o.dispose();for(let a=0;a<6;a++)le(i,t,e,n,s-.14,r-.17+a*.066,.69,.39,.015,.025,B.iron);for(let a=0;a<4;a++)le(i,t,e,n,s+.27,r-.15+a*.095,.67,.18,.025,.025,B.pipe);for(const a of[-.3,.3])le(i,t,e,n,s+a,r-.4,.31,.065,.23,.4,B.iron)}function $f(i,t,e,n,s,r,o=0){const a=(c,h)=>sn(t,e,n,c,h,.2),l=[a(s,.15),a(s,r*.26),a(s+o,r*.29),a(s+o,r*.62),a(s,r*.65),a(s,r+.45)];for(let c=0;c<l.length-1;c++)i.beam(l[c],l[c+1],.055,B.pipe,6);for(let c=.6;c<r;c+=1.6)le(i,t,e,n,s,c,.2,.16,.045,.14,B.iron)}function Qf(i,t,e,n,s=.72){const r=new Map([...i.parts].map(([h,f])=>[h,f.length]));i.features.waterTanks=(i.features.waterTanks||0)+1;const o=s*.76;for(const h of[-o,o])for(const f of[-o,o])i.box(t+h,e+.57,n+f,.085,1.14,.085,B.wood);for(const h of[-o,o])i.beam([t-o,e+.08,n+h],[t+o,e+1.08,n+h],.043,B.wood),i.beam([t+o,e+.08,n+h],[t-o,e+1.08,n+h],.043,B.wood);i.box(t,e+1.12,n,s*2+.12,.14,s*2+.12,B.wood),i.cyl(t,e+1.85,n,s,1.35,B.pipe,10);for(const h of[1.26,1.88,2.49]){const f=new vi(s+.015,.022,3,10);i.add(f,B.brass,[t,e+h,n],[Math.PI/2,0,0]),f.dispose()}const a=new ji(s+.08,.23,10);i.add(a,B.pipe,[t,e+2.64,n]),a.dispose();for(let h=0;h<10;h++){const f=h*Math.PI/5;i.beam([t+Math.cos(f)*s,e+1.25,n+Math.sin(f)*s],[t+Math.cos(f)*s,e+2.5,n+Math.sin(f)*s],.012,B.brass,4)}const l=s/.64*.8,c=new ne().makeTranslation(0,e,0).multiply(new ne().makeScale(1,l,1)).multiply(new ne().makeTranslation(0,-e,0));for(const[h,f]of i.parts)for(let u=r.get(h)||0;u<f.length;u++)f[u].applyMatrix4(c)}function Qv(i,t,e,n){i.beam([t,e,n],[t,e+2.3,n],.022,B.pipe,5);for(let s=0;s<3;s++){const r=e+1.2+s*.36,o=1.45-s*.27;i.beam([t-o/2,r,n],[t+o/2,r,n],.018,B.pipe,4);for(const a of[-.35,0,.35])i.beam([t+a*o,r,n-.16],[t+a*o,r,n+.16],.012,B.pipe,4)}}function No(i,t,e,n,s=.65){const r=new ni(s*.34,s*.24,s*.55,8);i.add(r,B.pot,[t,e+s*.275,n]),r.dispose(),i.cyl(t,e+s*.56,n,s*.31,.035,B.wood);for(let o=0;o<7;o++){const a=o*2.4,l=Math.cos(a),c=Math.sin(a),h=[t,e+s*.55,n],f=[t+l*s*.6,e+s*(1.25+o%2*.2),n+c*s*.6],u=[t+l*s*.42,e+s*1.1,n+c*s*.42],d=[h,[u[0]-c*s*.12,u[1],u[2]+l*s*.12],f,[u[0]+c*s*.12,u[1],u[2]-l*s*.12]],p=new ie;p.setAttribute("position",new Rt([0,1,2,0,2,3].flatMap(g=>d[g]),3)),p.computeVertexNormals(),i.add(p,Vt(o%2?"#6e8649":"#899c4f",{side:Qe})),p.dispose()}}function nc(i,t,e,n,s,r){const o=(c,h)=>sn(t,e,n,s,c,h);i.features.lamps++,i.beam(o(r+.28,.08),o(r+.44,.48),.028,B.iron),i.beam(o(r+.44,.48),o(r+.18,.52),.028,B.iron);const a=new ji(.24,.16,10);i.add(a,B.brass,o(r+.12,.52)),a.dispose();const l=new ii(.12,8,5);i.add(l,B.bulb,o(r-.03,.52)),l.dispose()}const ao={lamps:[[-4.3,20.2],[-4.6,-5.2],[4.8,-7],[12.5,20.5]],bins:[[-6.4,21.2],[-5.8,-6],[14.5,19.6]],bollards:[[10,20.8],[11,20.8],[12,20.8]],newspapers:[[-6.5,-7.1]]};function t2(i,t){t.updateMatrixWorld(!0);const e=new bi("N02","Street lamps and neighborhood objects"),n=new qo,s=[],r=[];function o(f,u){n.set(new C(f,42,u),new C(0,-1,0));const d=n.intersectObject(t,!0)[0];if(!d)throw new Error("Street object has no footing");return d.point.y}const a=Vt("#4b6157",{metalness:.3,roughness:.65}),l=Vt("#b57542"),c=Vt("#c9c5ac");for(const[f,u]of ao.lamps){const d=o(f,u),p=3.65;s.push({type:"street-lamp",x:f,z:u,y:d,radius:.18}),e.cyl(f,d+.07,u,.18,.14,B.trim,10),e.cyl(f,d+p/2,u,.055,p,a,8),e.cyl(f,d+.32,u,.095,.42,a,8),e.beam([f,d+3.45,u],[f+.22,d+3.75,u],.038,a,6),e.beam([f+.22,d+3.75,u],[f+.56,d+3.66,u],.038,a,6);const g=new ji(.24,.16,10);e.add(g,a,[f+.56,d+3.56,u]),g.dispose();const m=new ii(.13,8,6);e.add(m,B.bulb,[f+.56,d+3.43,u]),m.dispose();const x=new Wo("#ffd19a",13,8,2);x.position.set(f+.56,d+3.38,u),x.name="Automatic street lamp",i.add(x),r.push(x)}for(const[f,[u,d]]of ao.bins.entries()){const p=o(u,d),g=f===2?l:a;s.push({type:"litter-bin",x:u,z:d,y:p,radius:.29}),e.cyl(u,p+.41,d,.25,.82,g,12),e.cyl(u,p+.045,d,.27,.09,B.iron,12),e.cyl(u,p+.84,d,.28,.09,g,12),e.box(u,p+.72,d+.247,.29,.13,.025,B.black),e.box(u,p+.47,d+.253,.2,.16,.02,B.cream);for(const m of[-1,1])e.box(u+m*.25,p+.7,d,.04,.14,.12,B.iron)}for(const[f,u]of ao.bollards){const d=o(f,u);s.push({type:"bollard",x:f,z:u,y:d,radius:.11}),e.cyl(f,d+.39,u,.075,.78,a,8),e.cyl(f,d+.77,u,.095,.07,B.brass,8),e.cyl(f,d+.035,u,.11,.07,B.trim,8)}for(const[f,u]of ao.newspapers){const d=o(f,u);s.push({type:"newspaper-crate",x:f,z:u,y:d,radius:.45}),e.box(f,d+.17,u,.7,.34,.48,B.wood);for(let p=0;p<5;p++){e.box(f,d+.38+p*.025,u,.59,.022,.4,c);for(let g=0;g<4;g++)e.box(f-.2+g*.13,d+.493,u,.075,.004,.27,B.pipe)}e.box(f,d+.5,u,.04,.015,.44,B.brass)}const h=e.finish();return h.userData.roots=s,i.add(h),{root:h,roots:s,lights:r}}const e2={id:"F01",name:"海光渡輪",length:17.6,beam:4.5,deckY:1.05,roofY:4.55,gap:.85},Js=[[-.32,-8.8],[-1.3,-8.05],[-2.05,-6.6],[-2.25,-4.8],[-2.25,4.8],[-2.05,6.6],[-1.3,8.05],[-.32,8.8],[.32,8.8],[1.3,8.05],[2.05,6.6],[2.25,4.8],[2.25,-4.8],[2.05,-6.6],[1.3,-8.05],[.32,-8.8]];function ir(i,t,e,n,s){const r=new yi;Js.forEach(([a,l],c)=>c?r.lineTo(a*n,l*n):r.moveTo(a*n,l*n)),r.closePath();const o=new Us(r,{depth:e,bevelEnabled:!1,steps:1});o.rotateX(Math.PI/2),i.add(o,s,[0,t+e,0]),o.dispose()}function n2(i,t,e){const n=[[-.86,.6],[.02,.9],[.92,1]],s=[];for(let o=0;o<n.length-1;o++)for(let a=0;a<Js.length;a++){const l=(a+1)%Js.length,c=Js[a],h=Js[l],[f,u]=n[o],[d,p]=n[o+1],g=[[c[0]*u,f,c[1]*u],[h[0]*u,f,h[1]*u],[h[0]*p,d,h[1]*p],[c[0]*p,d,c[1]*p]];for(const m of[0,1,2,0,2,3])s.push(...g[m])}const r=new ie;r.setAttribute("position",new Rt(s,3)),r.computeVertexNormals(),i.add(r,t),r.dispose(),ir(i,-.88,.08,.6,e),ir(i,.88,.13,1,B.wood)}function i2(i,t={}){const e=e2,n=new bi(e.id,e.name),s=Vt("#2e624c",{roughness:.69}),r=Vt("#dfddc8"),o=Vt("#202b2a"),a=Vt("#987650"),l=Vt("#223c3c",{roughness:.35,metalness:.12}),c=Vt("#d2c5a1",{emissive:"#ffdc96",emissiveIntensity:.24});n2(n,s,o),ir(n,1,.1,1.015,r),ir(n,2.69,.15,1.02,r),ir(n,4.48,.15,1.02,r);for(const y of[-1,1]){for(const[A,b,w]of[[1.32,.43,s],[2.88,.28,s],[4.3,.28,r]])n.box(y*2.14,A,0,.13,b,12.8,w);for(let A=-8;A<=8;A++){const b=A*.76;for(const w of[2.02,3.68])n.box(y*2.13,w,b,.09,1.14,.075,w<3?s:r),(Math.abs(b)>3.6||Math.abs(b)<1)&&n.box(y*2.08,w,b+.35,.035,.94,.6,(A+y)%5===0?c:l)}for(const A of[-3.2,-1.6,1.6,3.2]){const b=new vi(.235,.062,5,14);n.add(b,r,[y*2.25,3.06,A],[0,Math.PI/2,0]),b.dispose();for(const w of[-.19,.19])n.box(y*2.258,3.06+w,A,.03,.07,.12,B.red)}for(const A of[-5.3,-2.4,2.4,5.3]){const b=new vi(.25,.09,5,12);n.add(b,o,[y*2.25,.55,A],[0,Math.PI/2,0]),b.dispose(),n.beam([y*2.14,1.25,A],[y*2.26,.82,A],.016,B.brass,4)}for(const A of[-2.4,-1.2,1.2,2.4])for(const b of[1.08,2.86]){n.box(y*1.4,b+.37,A,.55,.08,.83,a),n.box(y*1.66,b+.64,A,.055,.54,.83,a);for(const w of[-.28,.28])n.box(y*1.4,b+.18,A+w,.08,.36,.06,s)}const E=new Fe({map:t["ferry-name"]||null,color:"#e8ddb4",roughness:.8});E.name="Ferry name",n.plane(y*2.222,1.34,4.7,1.5,.26,E,y*Math.PI/2)}for(const y of[-1,1]){n.box(0,3.58,y*6.65,2.7,1.34,1.18,r),n.box(0,3.7,y*7.25,2.35,.72,.035,l);for(const A of[-1.18,0,1.18])n.box(A,3.7,y*7.28,.055,.85,.04,r);n.box(0,4.35,y*6.65,2.95,.14,1.45,r);for(const A of[-1,1]){n.beam([A*1.95,1.55,y*6.65],[A*.35,1.55,y*8.55],.027,s,6),n.beam([A*1.95,2.22,y*6.65],[A*.35,2.22,y*8.55],.025,s,6);for(let b=0;b<5;b++){const w=b/4;n.beam([A*$t.lerp(1.95,.35,w),1.12,y*$t.lerp(6.65,8.55,w)],[A*$t.lerp(1.95,.35,w),2.22,y*$t.lerp(6.65,8.55,w)],.023,s,5)}}n.cyl(0,4.96,y*6.4,.035,1.25,r,6),n.beam([-.55,5.33,y*6.4],[.55,5.33,y*6.4],.022,r,5),n.beam([0,5.52,y*6.4],[0,4.57,y*3.8],.009,B.iron,4);const E=Vt(y===1?"#d65042":"#73ae83",{emissive:y===1?"#c6382e":"#4b9a62",emissiveIntensity:.6});n.cyl(y*.7,4.57,y*6.65,.06,.12,E,6)}n.cyl(0,4.92,0,.55,.75,r,12),n.cyl(0,5.35,0,.57,.24,o,12),n.cyl(0,5.14,0,.56,.09,o,12);for(const y of[-1,1]){const E=new yi;for(let b=0;b<10;b++){const w=Math.PI/2+b*Math.PI/5,R=b%2?.075:.17,O=Math.cos(w)*R,U=Math.sin(w)*R;b?E.lineTo(O,U):E.moveTo(O,U)}E.closePath();const A=new Go(E);n.add(A,o,[y*.557,4.92,0],[0,y*Math.PI/2,0]),A.dispose()}for(const y of[-4.5,-2.3,2.3,4.5]){n.box(0,4.76,y,1.45,.2,.62,r);for(const E of[-.6,.6])n.box(E,4.79,y,.07,.28,.7,B.red)}const h=n.finish(),f=Ue.stairRun+Ue.depth,u=f+e.beam/2+e.gap,d=new C(0,0,u).applyAxisAngle(new C(0,1,0),Ue.yaw).add(new C(Ue.attachment[0],0,Ue.attachment[2]));h.position.copy(d),h.rotation.y=Ue.yaw+Math.PI/2,h.userData.dynamic=!0,h.userData.weatherSurface=!1,h.userData.spec={...e};const p=new Map;h.traverse(y=>{y.isMesh&&(p.has(y.material)||p.set(y.material,y.material.clone()),y.material=p.get(y.material))}),i.add(h);const g=new ie,m=new Float32Array(192);g.setAttribute("position",new Oe(m,3));const x=new yc(g,new ko({color:"#998565"}));x.name="Ferry mooring ropes",x.frustumCulled=!1,i.add(x);const v=new C,_=new C,M=new C(0,1,0);function S(y,{weather:E="clear",reducedMotion:A=!1}={}){const b=A?0:y,w=E==="storm"?1.45:1;h.position.y=Math.sin(b*.83)*.035*w,h.rotation.z=Math.sin(b*.64)*.004*w,h.rotation.x=Math.sin(b*.51)*.003*w,h.updateMatrixWorld(!0);for(let R=0;R<2;R++){v.set(2.28,.93,(R?1:-1)*2.7).applyMatrix4(h.matrixWorld),_.set(R?-2.95:2.95,1.34,f-.5).applyAxisAngle(M,Ue.yaw).add(new C(Ue.attachment[0],0,Ue.attachment[2]));for(let O=0;O<16;O++)for(let U=0;U<2;U++){const I=(O+U)/16,D=(R*32+O*2+U)*3;m[D]=$t.lerp(v.x,_.x,I),m[D+1]=$t.lerp(v.y,_.y,I)-Math.sin(I*Math.PI)*.22,m[D+2]=$t.lerp(v.z,_.z,I)}}g.attributes.position.needsUpdate=!0}return S(0),{root:h,moorings:x,spec:e,anchor:d,update:S}}function s2(i,t){const h=new Float32Array(10500).fill(-1/0),f=new Uint8Array(10500),u=new C,d=new C,p=new C,g=new ne,m=new ne;let x=0;const v=(F,V)=>V*100+F,_=F=>({x:-26+F%100*.55,z:-25+Math.floor(F/100)*.55,y:h[F]});function M(F,V){F.updateMatrixWorld(!0),F.traverse(k=>{if(!k.isMesh||!k.visible)return;const q=k.geometry.attributes.position,lt=k.geometry.index,it=lt?lt.count:q.count;function gt(vt){for(let W=0;W<it;W+=3)u.fromBufferAttribute(q,lt?lt.getX(W):W).applyMatrix4(vt),d.fromBufferAttribute(q,lt?lt.getX(W+1):W+1).applyMatrix4(vt),p.fromBufferAttribute(q,lt?lt.getX(W+2):W+2).applyMatrix4(vt),V(u,d,p),x++}if(k.isInstancedMesh)for(let vt=0;vt<k.count;vt++)k.getMatrixAt(vt,g),m.multiplyMatrices(k.matrixWorld,g),gt(m);else gt(k.matrixWorld)})}function S(F,V,k,q=0){return[Math.max(0,Math.ceil((Math.min(F.x,V.x,k.x)-q- -26)/.55)),Math.min(99,Math.floor((Math.max(F.x,V.x,k.x)+q- -26)/.55)),Math.max(0,Math.ceil((Math.min(F.z,V.z,k.z)-q- -25)/.55)),Math.min(104,Math.floor((Math.max(F.z,V.z,k.z)+q- -25)/.55))]}M(i,(F,V,k)=>{const q=(V.z-k.z)*(F.x-k.x)+(k.x-V.x)*(F.z-k.z);if(Math.abs(q)<1e-9)return;const[lt,it,gt,vt]=S(F,V,k);for(let W=gt;W<=vt;W++)for(let X=lt;X<=it;X++){const J=-26+X*.55,tt=-25+W*.55,ut=((V.z-k.z)*(J-k.x)+(k.x-V.x)*(tt-k.z))/q,mt=((k.z-F.z)*(J-k.x)+(F.x-k.x)*(tt-k.z))/q,Ut=1-ut-mt;if(ut>=-1e-5&&mt>=-1e-5&&Ut>=-1e-5){const yt=v(X,W);h[yt]=Math.max(h[yt],F.y*ut+V.y*mt+k.y*Ut)}}});for(let F=0;F<10500;F++)f[F]=h[F]>=2.85&&h[F]<=3.5?1:0;const y=(F,V,k,q)=>{const lt=q.x-k.x,it=q.z-k.z,gt=$t.clamp(((F-k.x)*lt+(V-k.z)*it)/(lt*lt+it*it||1),0,1);return Math.hypot(F-k.x-lt*gt,V-k.z-it*gt)};for(const F of t.filter(Boolean))M(F,(V,k,q)=>{const lt=Math.min(V.y,k.y,q.y),it=Math.max(V.y,k.y,q.y);if(it<2.99||lt>5.27)return;const[gt,vt,W,X]=S(V,k,q,.36+.55*.71),J=(k.z-q.z)*(V.x-q.x)+(q.x-k.x)*(V.z-q.z);for(let tt=W;tt<=X;tt++)for(let ut=gt;ut<=vt;ut++){const mt=v(ut,tt);if(!f[mt]||lt>h[mt]+1.76||it<=h[mt]+.15)continue;const Ut=-26+ut*.55,yt=-25+tt*.55,et=((k.z-q.z)*(Ut-q.x)+(q.x-k.x)*(yt-q.z))/(J||1),L=((q.z-V.z)*(Ut-q.x)+(V.x-q.x)*(yt-q.z))/(J||1);(Math.abs(J)>1e-9&&et>=0&&L>=0&&et+L<=1||Math.min(y(Ut,yt,V,k),y(Ut,yt,k,q),y(Ut,yt,q,V))<.36+.55*.71)&&(f[mt]=0)}});const E=Array.from({length:181},(F,V)=>{const k=ve.getPointAt(V/180),q=ve.getTangentAt(V/180).setY(0).normalize();return{p:k,t:q}});for(let F=0;F<10500;F++)if(f[F]){const V=_(F);for(const k of E){const q=V.x-k.p.x,lt=V.z-k.p.z,it=q*k.t.x+lt*k.t.z,gt=-q*k.t.z+lt*k.t.x;if(Math.abs(it)<2.92&&Math.abs(gt)<1.28){f[F]=0;break}}}for(let F=1;F<104;F++)for(let V=1;V<99;V++){const k=v(V,F);f[k]&&[k-1,k+1,k-100,k+100].some(q=>!Number.isFinite(h[q])||Math.abs(h[q]-h[k])>.2)&&(f[k]=0)}function A(F){const V=F%100,k=Math.floor(F/100),q=[];for(const[lt,it]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const gt=V+lt,vt=k+it;if(gt<1||gt>=99||vt<1||vt>=104)continue;const W=v(gt,vt);!f[W]||Math.abs(h[W]-h[F])>.17||lt&&it&&(!f[v(V+lt,k)]||!f[v(V,k+it)])||q.push(W)}return q}const b=new Uint8Array(10500),w=[];for(let F=0;F<10500;F++)if(f[F]&&!b[F]){const V=[F];b[F]=1;for(let k=0;k<V.length;k++)for(const q of A(V[k]))b[q]||(b[q]=1,V.push(q));w.push(V)}w.sort((F,V)=>V.length-F.length);const R=w[0]||[],O=new Set(R);for(let F=0;F<10500;F++)O.has(F)||(f[F]=0);function U(F,V){const k=Math.round((F- -26)/.55),q=Math.round((V- -25)/.55);return k>=0&&k<100&&q>=0&&q<105?v(k,q):-1}function I(F,V){const k=U(F,V);if(k<0||!f[k])return!1;const q=_(k);return Math.abs(F-q.x)<=.55*.51&&Math.abs(V-q.z)<=.55*.51}function D(F,V){const k=Math.hypot(V.x-F.x,V.z-F.z),q=Math.ceil(k/(.55*.24));for(let lt=0;lt<=q;lt++){const it=q?lt/q:0;if(!I(F.x+(V.x-F.x)*it,F.z+(V.z-F.z)*it))return!1}return!0}function z(F,V){let k=-1,q=1/0;for(const lt of R){const it=_(lt),gt=(it.x-F)**2+(it.z-V)**2;gt<q&&(q=gt,k=lt)}return k}function G(F,V){if(!f[F]||!f[V])return[];const k=[F],q=new Float32Array(10500).fill(1/0),lt=new Int32Array(10500).fill(-1),it=new Uint8Array(10500),gt=_(V);for(q[F]=0;k.length;){let X=0,J=1/0;for(let ut=0;ut<k.length;ut++){const mt=_(k[ut]),Ut=q[k[ut]]+Math.hypot(mt.x-gt.x,mt.z-gt.z);Ut<J&&(J=Ut,X=ut)}const tt=k.splice(X,1)[0];if(tt===V)break;if(!it[tt]){it[tt]=1;for(const ut of A(tt)){const mt=_(ut),Ut=_(tt),yt=q[tt]+Math.hypot(mt.x-Ut.x,mt.z-Ut.z);yt<q[ut]&&(q[ut]=yt,lt[ut]=tt,k.push(ut))}}}if(F!==V&&lt[V]<0)return[];const vt=[V];for(;vt[0]!==F;)vt.unshift(lt[vt[0]]);const W=[_(F)];for(let X=0;X<vt.length-1;){let J=X+1;for(;J+1<vt.length&&D(_(vt[X]),_(vt[J+1]));)J++;W.push(_(vt[J])),X=J}return W}return{cell:.55,radius:.36,height:1.76,nodes:R,ys:h,safe:f,nx:100,nz:105,minX:-26,minZ:-25,triangles:x,point:_,index:U,valid:I,line:D,nearest:z,route:G,heightAt(F,V){const k=U(F,V);return k<0?NaN:h[k]}}}function r2(i,{ground:t,obstacles:e,count:n=14,reducedMotion:s=!1}={}){const r=s2(t,e);if(r.nodes.length<50)throw new Error("Pedestrian navigation has insufficient clear street area");const o=new Jn;o.name="P01 · Wandering neighbours",o.userData.dynamic=!0,o.userData.weatherSurface=!1,i.add(o);const a=Ki(210615),l=[],c={},h=new Fe({color:"#ffffff",roughness:.95,flatShading:!0}),f={head:new ii(1,8,6),hair:new ii(1,8,5),torso:new ni(.19,.17,.48,5),hip:new tn(.32,.2,.2),arm:new tn(.105,.57,.11),leg:new tn(.12,.64,.14),shoe:new tn(.14,.1,.24)};for(const[I,D]of Object.entries(f)){const z=new hf(D,h,n*(I==="arm"||I==="leg"||I==="shoe"?2:1));z.name="Neighbours · "+I,z.instanceMatrix.setUsage(Gd),z.castShadow=!0,z.receiveShadow=!0,z.frustumCulled=!1,o.add(z),c[I]=z}const u=["#8e5d51","#557e7a","#b49b66","#6a7763","#846a82","#c3b99d","#60758a"],d=["#394c48","#535b67","#65574c","#424949"],p=["#b58a68","#ca9c77","#a87957"],g=["#2c3029","#434034","#646052"],m=["#30352f","#514333"],x=new It,v=new ne,_=new vn,M=new vn,S=new C,y=new C,E=new C(0,1,0),A=new C(1,0,0),b=new C;for(let I=0;I<n;I++){let D=-1;for(let F=0;F<400;F++){D=r.nodes[Math.floor(a()*r.nodes.length)];const V=r.point(D);if(l.every(k=>Math.hypot(k.x-V.x,k.z-V.z)>1.15))break}const z=r.point(D),G={id:I,x:z.x,y:z.y,z:z.z,yaw:a()*Math.PI*2,scale:.91+a()*.13,speed:.58+a()*.28,phase:a()*6.28,walk:0,moved:0,pause:a()*2,path:[],waypoint:1,blocked:0,shirt:u[I%u.length],pants:d[I%d.length],skin:p[I%p.length],hair:g[I%g.length]};l.push(G);for(const[F,V]of Object.entries(c)){const k=F==="arm"||F==="leg"||F==="shoe"?2:1;for(let q=0;q<k;q++)V.setColorAt(I*k+q,x.set(F==="head"?G.skin:F==="hair"?G.hair:F==="torso"||F==="arm"?G.shirt:F==="shoe"?m[I%2]:G.pants))}}function w(I){const D=r.nearest(I.x,I.z);for(let z=0;z<20;z++){const G=r.nodes[Math.floor(a()*r.nodes.length)],F=r.point(G);if(Math.hypot(F.x-I.x,F.z-I.z)<4)continue;const V=r.route(D,G);if(V.length>1){if(V[0]={x:I.x,y:I.y,z:I.z},!r.line(V[0],V[1]))continue;I.path=V,I.waypoint=1,I.blocked=0;return}}I.pause=.7,I.path=[]}function R(I,D,z){return r.valid(D,z)&&r.line(I,{x:D,z})&&l.every(G=>G===I||Math.hypot(G.x-D,G.z-z)>.76)}function O(I){const D=I.scale,z=I.yaw,G=Math.sin(I.walk)*.48*Math.min(1,I.moved*25),F=Math.abs(Math.sin(I.walk))*I.moved*.3;function V(k,q,lt,it,gt,vt,W,X,J=0){b.set(lt*D,(it+F)*D,gt*D).applyAxisAngle(E,z),S.set(I.x+b.x,I.y+b.y,I.z+b.z),_.setFromAxisAngle(E,z),M.setFromAxisAngle(A,J),_.multiply(M),y.set(vt*D,W*D,X*D),v.compose(S,_,y),c[k].setMatrixAt(q,v)}V("torso",I.id,0,1.1,0,1,1,1),V("hip",I.id,0,.77,0,1,1,1),V("head",I.id,0,1.51,.01,.14,.18,.14),V("hair",I.id,0,1.6,-.015,.146,.1,.143);for(let k=0;k<2;k++){const q=k?1:-1,lt=q*G,it=I.id*2+k;V("arm",it,q*.245,1.04,-Math.sin(lt)*.26,1,1,1,lt),V("leg",it,q*.095,.4,Math.sin(lt)*.25,1,1,1,-lt),V("shoe",it,q*.095,.065,Math.sin(lt)*.48+.045,1,1,1,-lt*.2)}}function U(I){I=Math.max(0,Math.min(I,.05));for(const D of l){if(D.moved=0,!s&&I>0)if(D.pause>0)D.pause-=I;else{D.path.length||w(D);const z=D.path[D.waypoint];if(z){let G=z.x-D.x,F=z.z-D.z,V=Math.hypot(G,F);if(V<.13)D.waypoint++,D.waypoint>=D.path.length&&(D.path=[],D.pause=.8+a()*3);else{const k=Math.min(V,D.speed*I),q=G/V,lt=F/V;let it=D.x+q*k,gt=D.z+lt*k;if(R(D,it,gt))D.blocked=0;else{D.blocked+=I;const vt=D.id%2?1:-1,W=D.x+(q*.15-lt*vt)*k,X=D.z+(lt*.15+q*vt)*k;R(D,W,X)?(it=W,gt=X):(it=D.x,gt=D.z),D.blocked>1.8&&(D.path=[],D.pause=.2+a()*.4)}if(D.moved=Math.hypot(it-D.x,gt-D.z),D.moved>0){const vt=Math.atan2(it-D.x,gt-D.z),W=Math.atan2(Math.sin(vt-D.yaw),Math.cos(vt-D.yaw));D.yaw+=W*Math.min(1,I*9),D.x=it,D.z=gt,D.y=r.heightAt(it,gt),D.walk+=D.moved*9}}}}O(D)}for(const D of Object.values(c))D.instanceMatrix.needsUpdate=!0}return U(0),{root:o,people:l,parts:c,nav:r,update:U,get stats(){return{count:l.length,navigationNodes:r.nodes.length,drawBatches:Object.keys(c).length}}}}const sr=[];let Fi=0;function ta(i,t,e){const n=Math.max(4,Math.abs(t-i)/1);sr.push({start:Fi,seconds:n,from:i,to:t}),Fi+=n,sr.push({start:Fi,seconds:e,from:t,to:t}),Fi+=e}ta(bn[0].distance,bn[1].distance,3);ta(bn[1].distance,bn[2].distance,4);ta(bn[2].distance,bn[1].distance,3);ta(bn[1].distance,bn[0].distance,4);function o2(i,t={}){const e=((i+sr[0].seconds*.91)%Fi+Fi)%Fi,n=sr.find(o=>e<o.start+o.seconds)||sr.at(-1),s=$t.clamp((e-n.start)/n.seconds,0,1),r=s*s*(3-2*s);return t.distance=$t.lerp(n.from,n.to,r),t.direction=Math.sign(n.to-n.from),t.stopped=n.from===n.to,t.u=t.distance/Bi,t}function a2(i,t={},e=null){const n=new bi("T01-track","Coastal tram rails, wire and stops"),s=Vt("#8b8c83",{metalness:.7,roughness:.43}),r=Vt("#655e4e",{metalness:.4}),o=Vt("#53776b"),a=Vt("#d3c6a4"),l={poles:[],stops:[]},c=new C,h=new C,f=new C;function u(U){ve.getPointAt(U,c),ve.getTangentAt(U,h).setY(0).normalize(),f.set(-h.z,0,h.x)}const d=Math.ceil(Bi/.66);for(let U=0;U<=d;U++)u(U/d),n.box(c.x,ce.deckY+.025,c.z,1.65,.05,.13,B.wood,0,Math.atan2(h.x,h.z));for(let U=0;U<220;U++){const I=ve.getPointAt(U/220),D=ve.getPointAt((U+1)/220),z=ve.getTangentAt(U/220).setY(0).normalize(),G=ve.getTangentAt((U+1)/220).setY(0).normalize(),F=new C(-z.z,0,z.x),V=new C(-G.z,0,G.x);for(const k of[-1,1]){const q=I.clone().addScaledVector(F,k*ce.gauge/2),lt=D.clone().addScaledVector(V,k*ce.gauge/2),it=q.clone().add(lt).multiplyScalar(.5),gt=lt.clone().sub(q);n.box(it.x,ce.railY-.028,it.z,.05,.056,gt.length()+.015,s,0,Math.atan2(gt.x,gt.z))}n.beam([I.x,ce.wireY,I.z],[D.x,ce.wireY,D.z],.015,r,4)}for(const U of[0,1]){u(U);const I=Math.atan2(h.x,h.z);n.box(c.x,ce.deckY+.37,c.z,1.5,.14,.15,o,0,I);for(const D of[-.52,.52])n.box(c.x+f.x*D,ce.deckY+.19,c.z+f.z*D,.1,.38,.1,B.iron)}const p=new qo;e==null||e.updateMatrixWorld(!0);const g=Math.ceil(Bi/8);for(let U=0;U<=g;U++){u((U+.25)/(g+1));const I=c.x-f.x*1.65,D=c.z-f.z*1.65;let z=ce.deckY;if(e){p.set(new C(I,40,D),new C(0,-1,0));const G=p.intersectObject(e,!0)[0];if(!G)throw new Error("Tram pole lacks ground");z=G.point.y}n.beam([I,z,D],[I,ce.wireY+.12,D],.045,B.iron,5),n.beam([I,ce.wireY,D],[c.x,ce.wireY,c.z],.03,B.iron,4),n.box(I,z+.08,D,.21,.16,.21,B.trim),l.poles.push({x:I,z:D,y:z})}const m=new Fe({map:t["tram-stops"]||null,color:"#fff3c9",emissive:"#ffe4ba",emissiveMap:t["tram-stops"]||null,emissiveIntensity:.35,roughness:.9});m.name="Coastal tram stop sign";for(const U of bn){const I=U.position.clone().addScaledVector(U.normal,U.side*1.95),D=Math.atan2(U.tangent.x,U.tangent.z);n.box(I.x,ce.deckY+.045,I.z,1.05,.09,4.4,B.trim,0,D);const z=I.clone().addScaledVector(U.tangent,-1.6);n.beam([z.x,ce.deckY,z.z],[z.x,ce.deckY+2.5,z.z],.038,o,6),n.box(z.x,ce.deckY+2.22,z.z,.66,.61,.12,o,0,D-Math.PI/2);const G=new Zi(.6,.55);n.add(G,m,[z.x+U.normal.x*.067,ce.deckY+2.22,z.z+U.normal.z*.067],[0,D-Math.PI/2,0]),G.dispose(),n.box(I.x,ce.deckY+.48,I.z,.55,.1,1.9,B.wood,0,D);for(const F of[-1,1]){const V=I.clone().addScaledVector(U.tangent,F*.65);n.box(V.x,ce.deckY+.24,V.z,.12,.48,.12,o)}l.stops.push({id:U.id,name:U.name,x:I.x,z:I.z,distance:U.distance})}for(let U=0;U<6;U++)n.box(-2+U%2*1.15,ce.deckY+.008,21.7+Math.floor(U/2)*.65,.85,.012,.3,B.cream);const x=n.finish();i.add(x);const v=new bi("T01-car","Fictional double-deck green tram"),_=Vt("#283633",{roughness:.6}),M=Vt("#283e3a",{metalness:.15,roughness:.32}),S=Vt("#cfccb1",{emissive:"#e9d4a3",emissiveIntensity:.24});v.box(0,.25,0,1.42,.24,4.2,_),v.box(0,.47,0,1.62,.16,4.8,a);for(const U of[-1.55,1.55])for(const I of[-.75,.75]){const D=new ni(.21,.21,.15,10);v.add(D,_,[I,.21,U],[0,0,Math.PI/2]),D.dispose()}for(const U of[-1,1]){v.box(U*.78,.88,0,.12,.68,4.64,o),v.box(U*.79,2.05,0,.13,.22,4.7,a),v.box(U*.79,2.34,0,.12,.34,4.64,o),v.box(U*.79,3.53,0,.12,.14,4.7,a);for(let I=0;I<7;I++){const D=(I-3)*.62;for(const z of[1.45,2.96])v.box(U*.762,z,D,.028,.91,.52,I%3===1?S:M),v.box(U*.82,z,D-.29,.05,1.05,.045,a);v.box(U*.51,2.24,D,.39,.12,.42,B.wood)}for(const I of[-2.27,2.27])v.box(U*.79,2.05,I,.1,3,.12,a);v.box(U*.83,.88,0,.015,.22,2.5,a)}const y=new Fe({map:t["tram-destination"]||null,color:"#fff5d5",emissive:"#ffe6aa",emissiveMap:t["tram-destination"]||null,emissiveIntensity:.45,roughness:.8});y.name="Fictional tram destination";for(const U of[-1,1]){v.box(0,.93,U*2.34,1.59,.75,.12,o),v.box(0,1.5,U*2.34,1.28,.85,.08,M),v.box(0,2.13,U*2.34,1.6,.34,.12,a),v.box(0,2.95,U*2.34,1.29,.92,.08,M);for(const I of[-.75,0,.75])v.box(I,2,U*2.36,.06,2.85,.1,a);v.box(0,3.59,U*2.36,1.49,.32,.1,o),v.plane(0,3.59,U*2.417,1.38,.25,y,U===1?0:Math.PI),v.box(0,.37,U*2.47,1.4,.12,.15,_);for(const I of[-.48,.48]){const D=new zi(.09,10);v.add(D,B.bulb,[I,.86,U*2.413],[0,U===1?0:Math.PI,0]),D.dispose()}}v.box(0,2.16,0,1.55,.12,4.64,B.wood),v.box(0,3.78,0,1.77,.18,4.96,o),v.box(0,3.9,0,1.56,.09,4.65,o);const E=ce.wireY-ce.railY;v.beam([0,3.95,-.7],[0,E,.85],.032,r,5),v.box(0,E,.85,.2,.04,.24,_);const A=v.finish();i.add(A);const b={},w=new C,R=new C;function O(U){o2(U,b),ve.getPointAt(b.u,w),ve.getTangentAt(b.u,R),A.position.set(w.x,ce.railY,w.z),A.rotation.y=Math.atan2(R.x,R.z)}return O(12),{track:x,vehicle:A,curve:ve,stops:bn,records:l,state:b,update:O,length:Bi}}function l2(i,t,e={}){t.updateMatrixWorld(!0);const n=new bi("N01","Street-side rest corners"),s=new qo,r=Ki(210609),o=[],a=[],l=Vt("#65523b",{roughness:1}),c=["#455d38","#637742","#7c884b","#93984f"].map(W=>Vt(W,{flatShading:!0,roughness:1}));function h(W,X){s.set(new C(W,48,X),new C(0,-1,0));const J=s.intersectObject(t,!0)[0];if(!J)throw new Error("Amenity has no ground "+W+","+X);return J.point.y}function f(W,X,J=1.9,tt=0,ut=!1){const mt=Math.cos(tt),Ut=Math.sin(tt),yt=(rt,at)=>[W+mt*rt+Ut*at,X-Ut*rt+mt*at],et=[[-J*.35,-.2],[J*.35,-.2],[-J*.35,.2],[J*.35,.2]].map(([rt,at])=>{const[St,Mt]=yt(rt,at);return{x:St,z:Mt,y:h(St,Mt)}}),L=Math.min(...et.map(rt=>rt.y)),ot=Math.max(...et.map(rt=>rt.y)),st=(ut?L:ot)+.48;if(st-L>.72||st-ot<.1)throw new Error("Bench crosses uneven rock "+W+","+X);for(const rt of et)n.box(rt.x,(rt.y+st)/2,rt.z,.065,st-rt.y,.065,B.iron,0,tt),o.push({...rt,type:"bench-leg"});for(let rt=0;rt<4;rt++){const[at,St]=yt(0,(rt-1.5)*.14);n.box(at,st+.035,St,J,.065,.12,B.wood,0,tt)}for(let rt=0;rt<3;rt++){const[at,St]=yt(0,-.29);n.box(at,st+.24+rt*.16,St,J,.12,.07,B.wood,0,tt)}for(const rt of[-1,1]){const[at,St]=yt(rt*J*.35,-.29);n.box(at,st+.27,St,.055,.63,.055,B.iron,0,tt)}a.push({x:W,z:X,length:J,yaw:tt,seatY:st,feet:et})}const u=6,d=-8.8,p=h(u,d);o.push({type:"large-tree",x:u,y:p,z:d}),n.cyl(u,p+.025,d,.87,.05,Vt("#5a5141"),16);const g=new vi(.96,.075,4,16);n.add(g,B.trim,[u,p+.05,d],[Math.PI/2,0,0]),g.dispose(),n.cyl(u,p+2.2,d,.24,4.4,l,7);for(let W=0;W<6;W++){const X=W*Math.PI/3;n.beam([u,p+.7,d],[u+Math.cos(X)*.72,p+.05,d+Math.sin(X)*.72],.09,l,5)}for(let W=0;W<7;W++){const X=W*2.399,J=Math.cos(X)*(1.05+W%2*.35),tt=Math.sin(X)*1,ut=[u+J,p+4.2+W%3*.35,d+tt];n.beam([u,p+2.5,d],ut,.1,l,5);for(let mt=0;mt<2;mt++){const Ut=new Ho(mt?1.1:1.48,0);n.add(Ut,c[(W+mt)%c.length],[ut[0]+J*mt*.35,ut[1]+.65+mt*.55,ut[2]+tt*mt*.35],[r()*.25,r()*3,.1],[1.12,.8,.94]),Ut.dispose()}}f(5.1,-10.45,1.8,0),f(6.1,-6.8,1.5,-Math.PI/2);const m=Ro.B03.back.at(-1),x=Ro.B03.front.at(-1),v=Math.hypot(x[0]-m[0],x[1]-m[1]),_=[(x[1]-m[1])/v,-(x[0]-m[0])/v],M={x:m[0]+(x[0]-m[0])*.28+_[0]*.46,z:m[1]+(x[1]-m[1])*.28+_[1]*.46,yaw:Math.atan2(_[0],_[1]),wall:"B03",offset:.46};f(M.x,M.z,2,M.yaw,!0);const S=-10.8,y=-3.9,E=h(S,y);Vt("#c7b998",{roughness:.9});for(const W of[-.8,.8]){const X=h(S+W,y);n.box(S+W,X+1,y,.08,2,.08,B.iron),o.push({type:"notice-post",x:S+W,y:X,z:y})}n.box(S,E+1.55,y,1.85,1.16,.13,B.green);const A=new Fe({map:e["community-note"]||null,color:"#fff4d4",roughness:.95});A.name="Community notice",n.plane(S,E+1.55,y+.071,1.69,1,A),n.box(S,E+2.2,y+.08,2.03,.07,.43,B.green);const b=-12.2,w=-3.9,R=h(b,w),O=Vt("#a84e47");o.push({type:"letter-box",x:b,y:R,z:w}),n.box(b,R+.41,w,.12,.82,.12,B.iron),n.box(b,R+1.03,w,.43,.58,.31,O),n.box(b,R+1.14,w+.17,.29,.055,.018,B.black),n.box(b,R+.95,w+.17,.21,.13,.02,B.cream);const U=-12.8,I=-3.6,D=h(U,I),z=Vt("#739387",{metalness:.3,roughness:.7});for(const W of[U-.55,U+.55]){const X=new vi(.36,.035,4,12);n.add(X,B.iron,[W,D+.39,I]),X.dispose()}const G=[U-.55,D+.39,I],F=[U+.55,D+.39,I],V=[U,D+.35,I],k=[U-.13,D+.89,I],q=[U+.34,D+.96,I];for(const[W,X]of[[G,V],[V,F],[G,k],[k,q],[q,V],[k,V],[q,F]])n.beam(W,X,.025,z,5);n.box(k[0],k[1]+.06,I,.27,.06,.14,B.wood),n.beam([q[0],q[1],I-.16],[q[0],q[1],I+.16],.025,B.iron,5),o.push({type:"bicycle",x:U,y:D,z:I});const lt=[],it=[];function gt(W,X,J){const tt=Math.atan2(J.x-W,J.z-X),ut=Math.cos(tt),mt=Math.sin(tt),Ut=(st,rt)=>[W+ut*st+mt*rt,X-mt*st+ut*rt],yt=[];for(const st of[-.18,.18])for(const rt of[-.18,.18]){const[at,St]=Ut(st,rt);yt.push({x:at,z:St,y:h(at,St)})}const et=Math.max(...yt.map(st=>st.y))+.43;for(const st of yt)n.box(st.x,(st.y+et)/2,st.z,.035,et-st.y,.035,B.green),o.push({...st,type:"cafe-chair"});n.box(W,et+.025,X,.49,.05,.46,B.wood,0,tt);const[L,ot]=Ut(0,-.22);n.rigid("cafe-chair-back-"+it.length,[W,et,X],()=>n.box(L,et+.28,ot,.48,.47,.045,B.green,0,tt)),it.push({x:W,z:X,seatY:et,yaw:tt,table:{...J},back:{x:L,z:ot},feet:yt})}for(const[W,X]of[[-5.7,17.4],[-5.4,19.5]]){const J=h(W,X);n.cyl(W,J+.04,X,.28,.08,B.iron,10),n.cyl(W,J+.37,X,.045,.7,B.iron,8),n.cyl(W,J+.73,X,.46,.075,B.cream,16),o.push({x:W,y:J,z:X,type:"cafe-table"});for(const tt of[-1,1])gt(W,X+tt*.78,{x:W,z:X});for(const tt of[-.17,.17])n.cyl(W+tt,J+.83,X,.055,.12,B.honey,8);lt.push({x:W,y:J,z:X,radius:.46})}const vt=n.finish();return vt.userData.roots=o,vt.userData.benches=a,vt.userData.tables=lt,vt.userData.chairs=it,vt.userData.wallBench=M,vt.userData.scope="User comments7/8: neighborhood corner, large tree and benches",i.add(vt),{root:vt,roots:o,benches:a,tables:lt,chairs:it,wallBench:M,largeTree:{x:u,y:p,z:d}}}const c2=[[-27,1,1.2],[-25.5,-15.5,1.12],[-22.5,-21,.94],[12,-21.1,1.1],[15.2,-20.5,1.3],[24,-19,.92],[26.1,-5.8,.85]],Cu=[[-25,11.5],[-23.3,18.2],[-20.1,23],[-16.2,26.2],[-10.4,28],[-5,27.8],[3.7,25.4],[9,23.3],[25.3,12.8],[27.2,7.5],[27.6,2.2],[27.5,-3.2],[26.4,-10.6],[24.9,-15.8],[24.1,-23.4],[18.7,-25],[11,-25.9],[4.2,-26.3],[-3.2,-25.6],[-11.7,-25],[-18.7,-22],[-25.2,-17],[-27.2,-11.5],[-27.3,-3.4],[-26.1,3.8],[11.3,-14.7],[12.4,-9.1],[24.4,-11.1]],Ru=["#435e36","#617443","#7b8747","#919449"].map(i=>Vt(i,{flatShading:!0,roughness:1})),Pu=Vt("#61503a",{flatShading:!0}),h2=Vt("#718447",{side:Qe,roughness:1}),u2=Vt("#919249",{side:Qe,roughness:1});function f2(i){return i.form?pi(i.form):[[i.x-i.w/2,i.z-i.d/2],[i.x+i.w/2,i.z-i.d/2],[i.x+i.w/2,i.z+i.d/2],[i.x-i.w/2,i.z+i.d/2]]}function d2(i,t,e){let n=1/0;for(let s=0;s<e.length;s++){const r=e[s],o=e[(s+1)%e.length],a=o[0]-r[0],l=o[1]-r[1],c=$t.clamp(((i-r[0])*a+(t-r[1])*l)/(a*a+l*l),0,1);n=Math.min(n,Math.hypot(i-r[0]-a*c,t-r[1]-l*c))}return _n(i,t,e)?0:n}function p2(i,t){t.updateMatrixWorld(!0);const e=new bi("V01","Concept trees and rock-edge undergrowth"),n=Ki(3262106),s=new qo,r=[],o=[];function a(h,f,u,d=!1){if(!_n(h,f,je)||un.some(m=>xi(h,f,m.from,m.to).distance<m.width/2+u)||Po.some(m=>d2(h,f,f2(m))<u))return null;const p=Xf(h,f);if(p.distance<p.width/2+u*.5||!d&&si.some(m=>m.type==="masonry"&&_n(h,f,m.outline)))return null;s.set(new C(h,48,f),new C(0,-1,0));const g=s.intersectObject(t,!0)[0];return!g||g.point.y<.3||g.face.normal.y<.12||/^(Paving and structural stone|Clipped paving|Clipped street|Solid stair)/.test(g.object.name)?null:{y:g.point.y,surface:g.object.name}}function l(h,f,u,d,p){const g=new Ho(d,0);e.add(g,Ru[p%Ru.length],[h,f,u],[n()*.25,n()*Math.PI,n()*.25],[1.05,.74+n()*.2,.85+n()*.25]),g.dispose()}for(const[h,f,u]of c2){const d=a(h,f,1.7*u,!0);if(!d){o.push({type:"tree",x:h,z:f});continue}const p=d.y-.06,g=2.8*u;e.beam([h,p,f],[h+.09*u,p+g,f],.14*u,Pu,6);for(let m=0;m<4;m++){const x=m*2.1,v=Math.cos(x)*.93*u,_=Math.sin(x)*.72*u,M=[h+v,p+g*(.75+m%2*.14),f+_];e.beam([h,p+g*.52,f],M,.073*u,Pu,5),l(M[0],M[1]+.5*u,M[2],1.1*u,m),l(M[0]+v*.34,M[1]+.85*u,M[2]+_*.2,.76*u,m+1)}l(h,p+g+1*u,f,.9*u,1),r.push({type:"tree",x:h,y:d.y,z:f,scale:u,surface:d.surface})}for(let h=0;h<Cu.length;h++){const[f,u]=Cu[h],d=h%3===0?3:2;for(let p=0;p<d;p++){const g=f+(n()-.5)*1.05,m=u+(n()-.5)*1.05,x=a(g,m,.48);if(!x)continue;const v=.5+n()*.34,_=x.y-.055;for(let M=0;M<3;M++){const S=M*2.3+n()*.3;l(g+Math.cos(S)*v*.47,_+v*(.3+n()*.2),m+Math.sin(S)*v*.47,v*(.48+n()*.17),h+M)}for(let M=0;M<10;M++){const S=n()*Math.PI*2,y=Math.cos(S),E=Math.sin(S),A=v*(.6+n()*.7),b=[g+(n()-.5)*v,_,m+(n()-.5)*v],w=[b[0]+y*v*.28,_+A*.65,b[2]+E*v*.28],R=[b[0]+y*v*.56,_+A,b[2]+E*v*.56],O=v*.075,U=new ie,I=[[b[0]-E*O,b[1],b[2]+y*O],[b[0]+E*O,b[1],b[2]-y*O],[w[0]+E*O*.6,w[1],w[2]-y*O*.6],[w[0]-E*O*.6,w[1],w[2]+y*O*.6],R];U.setAttribute("position",new Rt([0,1,2,0,2,3,3,2,4].flatMap(D=>I[D]),3)),U.computeVertexNormals(),e.add(U,M%3?h2:u2),U.dispose()}r.push({type:"rock-edge-clump",x:g,y:x.y,z:m,scale:v,surface:x.surface})}}const c=e.finish();return c.userData.records=r,c.userData.skipped=o,c.userData.reference="design/original-island/hero.png and roof-plan.png",i.add(c),{root:c,records:r,skipped:o}}const Ja=(i,t,e,n,s)=>{const[r,o]=kn(t,e);return{id:i,color:"#ffad6b",position:[r,n,o],intensity:s,distance:32,decay:2}},Oi={skyIntensity:.7,keyIntensity:1.1,rimIntensity:.4,pools:[Ja("south-street",[710,780],3,5,76),Ja("north-bend",[745,630],3,5.8,91),Ja("hilltop",[878,532],11.3,16,48)]},$a=[{position:[-24,0,15],color:"#f17780",strength:.033,width:3.8,length:8},{position:[-13,0,29],color:"#edbc79",strength:.025,width:4.2,length:7},{position:[16,0,25],color:"#90c58c",strength:.024,width:4,length:6.5},{position:[30,0,4],color:"#bc899a",strength:.022,width:3.3,length:7.5}];function m2(i){const t={uTime:{value:0},uDay:{value:0},uNight:{value:1},uCloud:{value:0},uWet:{value:.12},uFlash:{value:0},uPoolPositions:{value:Oi.pools.map(c=>new C(...c.position))},uPoolColors:{value:Oi.pools.map(c=>new It(c.color))},uPoolPowers:{value:Oi.pools.map(c=>c.intensity)},uGlintPositions:{value:$a.map(c=>new C(...c.position))},uGlintColors:{value:$a.map(c=>new It(c.color))},uGlintShapes:{value:$a.map(c=>new C(c.width,c.length,c.strength))}},e=new Zi(600,600,96,96);e.rotateX(-Math.PI/2);const n=new Pe({uniforms:t,vertexShader:"uniform float uTime,uWet; varying vec3 vWorld; void main(){vec3 p=position;p.y=(1.+uWet*.7)*.035*sin(p.x*.55+p.z*.18+uTime*.38)+.021*sin(p.z*.8-p.x*.2+uTime*.26);vWorld=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;uniform float uTime,uDay,uNight,uCloud,uWet,uFlash;uniform vec3 uPoolPositions[3];uniform vec3 uPoolColors[3];uniform float uPoolPowers[3];uniform vec3 uGlintPositions[4];uniform vec3 uGlintColors[4];uniform vec3 uGlintShapes[4];varying vec3 vWorld;void main(){vec2 p=vWorld.xz;float wave=pow(max(0.,sin(p.y*5.3+sin(p.x*.37)*.9+uTime*.34)),24.)*pow(max(0.,sin(p.x*.75+p.y*.13+sin(p.x*.17)*1.2)),5.);float r=length(p);vec3 col=vec3(.006,.012,.020)+wave*vec3(.010,.017,.024)*exp(-r*.022);col=mix(col,vec3(.035,.102,.137)+wave*vec3(.018,.035,.041),uDay*(1.-uCloud*.40));col+=uFlash*vec3(.05,.065,.09);float moon=exp(-pow((p.x-8.+sin(p.y*.9)*2.)/15.,2.))*pow(max(0.,sin(p.y*4.5+uTime*.3)),15.)*.014;col+=vec3(moon*.65,moon*.8,moon)*uNight;vec3 V=normalize(cameraPosition-vWorld);vec3 N=normalize(vec3(-.09*cos(p.x*.55+p.y*.18+uTime*.38),1.,-.10*cos(p.y*.8-p.x*.2+uTime*.26)));for(int i=0;i<3;i++){vec3 delta=uPoolPositions[i]-vWorld;float d2=max(dot(delta,delta),1.);vec3 L=normalize(delta);vec3 H=normalize(L+V);float shine=pow(max(dot(N,H),0.),125.);float broken=.35+.65*pow(max(sin(p.y*4.1+sin(p.x*1.7)+uTime*.3),0.),3.);col+=uPoolColors[i]*uPoolPowers[i]/d2*shine*broken*.9*max(.10,uNight);}for(int j=0;j<4;j++){vec2 q=p-uGlintPositions[j].xz;vec3 shape=uGlintShapes[j];float trail=exp(-pow((q.x+sin(p.y*.71+uTime*.21)*.43)/shape.x,2.)-pow(q.y/shape.y,2.));float streak=pow(max(0.,sin(p.y*5.7+sin(p.x*1.8)+uTime*.31)),17.);float gaps=.25+.75*pow(max(0.,sin(p.x*2.2-p.y*.18)),3.);col+=uGlintColors[j]*shape.z*trail*streak*gaps*max(.10,uNight);}col=mix(vec3(.0015,.0033,.008),col,exp(-r*.003));gl_FragColor=vec4(col,1.);#include <tonemapping_fragment>
#include <colorspace_fragment>}`.replace(";#include",`;
#include`)}),s=new Te(e,n);s.name="Black-blue sea · 600 × 600",i.add(s);const r=[];for(let c=0;c<je.length;c++){if(c%3===1)continue;const h=je[c],f=je[(c+1)%je.length];for(let u=0;u<5;u++){let d=.15+u*.12,p=h[0]+(f[0]-h[0])*d,g=h[1]+(f[1]-h[1])*d,m=Math.hypot(p,g);r.push(p+p/m*.25,.095,g+g/m*.25,p+(f[0]-h[0])*.05+p/m*.3,.095,g+(f[1]-h[1])*.05+g/m*.3)}}const o=new ie;o.setAttribute("position",new Rt(r,3));const a=new yc(o,new ko({color:"#739396",transparent:!0,opacity:.18,depthWrite:!1}));a.name="Sparse coast contact foam",i.add(a);const l=c=>t.uTime.value=c;return l.setEnvironment=({day:c,night:h,cloud:f,wet:u,flash:d})=>{t.uDay.value=c,t.uNight.value=h,t.uCloud.value=f,t.uWet.value=u,t.uFlash.value=d,a.material.opacity=.16+u*.08},l}const x2=[{name:"preferred",attributes:{antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}},{name:"default-adapter",attributes:{antialias:!0,alpha:!1,powerPreference:"default",preserveDrawingBuffer:!1}},{name:"compatible",attributes:{antialias:!1,alpha:!1,powerPreference:"default",preserveDrawingBuffer:!1}}];function g2(i=()=>document.createElement("canvas")){const t=[];for(const s of x2){const r=i(),o=[],a=h=>o.push(h.statusMessage||"No creation status provided");r.addEventListener("webglcontextcreationerror",a);let l=null,c=null;try{l=r.getContext("webgl2",s.attributes)}catch(h){c=String(h)}finally{r.removeEventListener("webglcontextcreationerror",a)}if(t.push({profile:s.name,attributes:{...s.attributes},statusMessages:o,exception:c,created:!!l}),l)return{canvas:r,context:l,attributes:s.attributes,profile:s.name,attempts:t}}const e=t.some(s=>s.statusMessages.some(r=>/GL_RENDERER\s*=\s*Disabled|GL_VENDOR\s*=\s*Disabled/i.test(r))),n=new Error(e?"瀏覽器的圖形渲染後端當前不可用，無法顯示3D場景。":"此瀏覽器無法建立WebGL 2繪圖環境，兼容參數重試也未成功。");throw n.code="WEBGL_UNAVAILABLE",n.reason=e?"GRAPHICS_BACKEND_UNAVAILABLE":"CONTEXT_CREATION_FAILED",n.creationAttempts=t,n}const vo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _2=new Xo(-1,1,1,-1,0,1);class v2 extends ie{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}}const b2=new v2;class Uc{constructor(t){this._mesh=new Te(b2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,_2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class y2 extends Fs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=dr.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Uc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Du extends Fs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class M2 extends Fs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class S2{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new y2(vo),this.copyPass.material.blending=On,this.clock=new T0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Du!==void 0&&(o instanceof Du?n=!0:o instanceof M2&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class w2 extends Fs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const E2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Is extends Fs{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new An(r,o,{type:zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new An(r,o,{type:zn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new An(r,o,{type:zn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}const a=E2;this.highPassUniforms=dr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ct(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dr.clone(vo.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:vo.vertexShader,fragmentShader:vo.fragmentShader,blending:el,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new _c,this._fsQuad=new Uc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(n*n))/n);return new Pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Is.BlurDirectionX=new ct(1,0);Is.BlurDirectionY=new ct(0,1);const lo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class T2 extends Fs{constructor(){super(),this.uniforms=dr.clone(lo.uniforms),this.material=new x0({name:lo.name,uniforms:this.uniforms,vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader}),this._fsQuad=new Uc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ku?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function A2(i,t,e){const{canvas:n,context:s,attributes:r,profile:o,attempts:a}=g2(),l=new g_({canvas:n,context:s,...r});l.info.autoReset=!1,l.setClearColor("#050b16"),l.outputColorSpace=Ve,l.toneMapping=oc,l.toneMappingExposure=1.08,l.shadowMap.enabled=!0,l.shadowMap.type=zu,i.appendChild(l.domElement);const c=new S2(l),h=new w2(t,e);c.addPass(h);const f=new Is(new ct(innerWidth,innerHeight),.22,.28,1.1);c.addPass(f),c.addPass(new T2);const u=new M0("#a4b3c7","#4f4650",Oi.skyIntensity);u.name="Cool environmental fill",t.add(u);const d=new Lh("#e4c2a5",Oi.keyIntensity);d.position.set(-25,45,35),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-44,right:44,top:44,bottom:-44,near:1,far:120}),d.shadow.bias=-35e-5,d.shadow.normalBias=.025,d.name="Soft neutral-warm inspection light",t.add(d);const p=new Lh("#829dc4",Oi.rimIntensity);p.position.set(25,20,-30),t.add(p);for(const m of Oi.pools){const x=new Wo(m.color,m.intensity,m.distance,m.decay);x.position.set(...m.position),x.name="Base illumination · "+m.id,t.add(x)}function g(){l.setPixelRatio(Math.min(devicePixelRatio,1.5)),l.setSize(innerWidth,innerHeight),c.setPixelRatio(l.getPixelRatio()),c.setSize(innerWidth,innerHeight),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix()}return g(),addEventListener("resize",g),{renderer:l,composer:c,resize:g,bloom:f,lights:{sky:u,key:d,rim:p},contextProfile:o,contextAttempts:a}}function Fo(i,t){if(!i.form)return[...t];const e=t[0]/i.w+.5,n=t[2]/i.d+.5,s=i.form;let r=0;for(;r<s.knots.length-2&&e>s.knots[r+1];)r++;const o=(e-s.knots[r])/(s.knots[r+1]-s.knots[r]),a=g=>g[r].map((m,x)=>$t.lerp(m,g[r+1][x],o));let l,c,h=n;if(s.rows){let g=0;for(;g<s.vKnots.length-2&&n>s.vKnots[g+1];)g++;c=a(s.rows[g]),l=a(s.rows[g+1]),h=(n-s.vKnots[g])/(s.vKnots[g+1]-s.vKnots[g])}else l=a(s.front),c=a(s.back);const f=$t.lerp(c[0],l[0],h)-i.x,u=$t.lerp(c[1],l[1],h)-i.z,d=Math.cos(i.rotation),p=Math.sin(i.rotation);return[d*f-p*u,t[1],p*f+d*u]}function C2(i,t,e){const n=Fo(i,e),s=Fo(i,[e[0]+.001,e[1],e[2]]),r=Math.hypot(s[0]-n[0],s[2]-n[2]),o=(s[0]-n[0])/r,a=(s[2]-n[2])/r,l=t[0]-e[0],c=t[2]-e[2];return[n[0]+o*l-a*c,t[1],n[2]+a*l+o*c]}function R2(i,t,e,n=0){const s=[];for(let r=0;r<i.length;r++){const o=i[r],a=i[(r+1)%i.length],l=(o.p[n]-t)*(e?1:-1),c=(a.p[n]-t)*(e?1:-1),h=l>=-1e-7,f=c>=-1e-7;if(h&&s.push(o),h!==f){const u=l/(l-c);s.push({p:o.p.map((d,p)=>$t.lerp(d,a.p[p],u)),uv:o.uv.map((d,p)=>$t.lerp(d,a.uv[p],u))})}}return s}function P2(i,t){if(!t.form)return;const e=[...t.form.knots.slice(1,-1).map(n=>({axis:0,value:(n-.5)*t.w})),...(t.form.vKnots||[]).slice(1,-1).map(n=>({axis:2,value:(n-.5)*t.d}))];for(const n of i.children){if(!n.isMesh)continue;const s=n.geometry.index?n.geometry.toNonIndexed():n.geometry,r=s.attributes.position,o=s.attributes.uv,a=[],l=[],c=[];let h=0;const f=n.userData.rigidRanges||[];for(let d=0;d<r.count;d+=3){for(;h<f.length&&d>=f[h].start+f[h].count;)h++;const p=f[h];if(p&&d>=p.start&&d<p.start+p.count){d===p.start&&c.push({...p,sourceStart:p.start,start:a.length/3});for(let m=0;m<3;m++)a.push(...C2(t,[r.getX(d+m),r.getY(d+m),r.getZ(d+m)],p.anchor)),l.push(o.getX(d+m),o.getY(d+m));continue}let g=[[0,1,2].map(m=>({p:[r.getX(d+m),r.getY(d+m),r.getZ(d+m)],uv:[o.getX(d+m),o.getY(d+m)]}))];for(const{axis:m,value:x}of e){const v=[];for(const _ of g){if(_.every(M=>M.p[m]<=x+1e-7)||_.every(M=>M.p[m]>=x-1e-7)){v.push(_);continue}for(const M of[!1,!0]){const S=R2(_,x,M,m);S.length>=3&&v.push(S)}}g=v}for(const m of g)for(let x=1;x<m.length-1;x++)for(const v of[m[0],m[x],m[x+1]])a.push(...Fo(t,v.p)),l.push(...v.uv)}const u=new ie;u.setAttribute("position",new Rt(a,3)),u.setAttribute("uv",new Rt(l,2)),u.computeVertexNormals(),u.computeBoundingSphere(),n.userData.rigidOutputRanges=c,n.geometry.dispose(),s!==n.geometry&&s.dispose(),n.geometry=u}i.userData.footprint=pi(t.form),i.userData.form="authored street-following solid"}function td(i,t,{id:e,width:n,height:s,y:r,u:o,textureMaterial:a,color:l,standOff:c=1.3,bracketFraction:h=.43}){var g;const f=[o,r,t.d/2],u=t.d/2+c+n/2,d=.16,p=Vt(l,{emissive:l,emissiveIntensity:2.5,roughness:.55});i.rigid("blade-"+e,f,()=>{i.box(o,r,u,d,s+.12,n+.12,B.darkGreen);for(const m of[-1,1]){i.plane(o+m*(d/2+.006),r,u,n,s,a,m*Math.PI/2);const x=o+m*(d/2+.018),v=u-n/2,_=u+n/2;for(const M of[r-s/2,r+s/2])i.beam([x,M,v],[x,M,_],.014,p,4);for(const M of[v,_])i.beam([x,r-s/2,M],[x,r+s/2,M],.014,p,4)}for(const m of[r-s*h,r+s*h])i.beam([o,m,t.d/2+.05],[o,m,u-n/2+.1],.035,B.iron,4),i.beam([o,m+.28,t.d/2+.05],[o,m,u-n/2+.1],.026,B.iron,4),i.box(o,m,t.d/2+.05,.14,.34,.08,B.iron)}),(g=i.root.userData).signs??(g.signs=[]),i.root.userData.signs.push({id:e,kind:"perpendicular-double-sided-blade",anchor:f,center:[o,r,u],width:n,height:s,thickness:d,standOff:c,color:l}),i.features.projectingSigns=(i.features.projectingSigns||0)+1}const Ft=(i,t,e,n=!1,s=1.48,r=null)=>({floor:i,u:t,width:e,lit:n,height:s,panes:r}),te=(i,t=!1,e=!1,n=.27)=>[Ft(i,-.24,n,t),Ft(i,.24,n,e)],_e=(i,t,e,n,s=!1,r=.67)=>({side:i,floor:t,u:e,width:n,laundry:s,depth:r}),ic={B15:{faces:[[...te(1,"left",!1,.28),Ft(2,0,.76,"center",1.5,5)],[Ft(1,-.12,.25,!1),Ft(2,-.12,.25,!0)],[Ft(1,.15,.23,!1),Ft(2,.15,.23,!1)],[Ft(1,.15,.25,!0),Ft(2,.15,.25,!1)]],balconies:[_e(0,2,0,.7,!0,.6)],ac:[[3,.15,3.7]],pipes:[[1,-.4,.12]],roof:{}},B01:{faces:[[Ft(2,-.04,.78,"center",1.45,8)],[Ft(1,.04,.78,"center",2.3,8),Ft(2,.04,.78,"center",1.45,8)],[...te(1,!0,!1),...te(2,!1,!1)],[...te(1,!0,!1),...te(2,!1,!0)]],balconies:[_e(0,2,.16,.63,!0),_e(1,1,-.1,.62,!1),_e(1,2,-.1,.62,!0)],ac:[[0,-.26,6.03],[3,-.24,3.9]],pipes:[[1,.44,0],[2,.4,-.1],[3,-.43,.12]],roof:{boxes:[[-.12,-.1,.27,.24,1.46,"brown"],[.13,.07,.23,.19,1.03,"brown"],[.32,-.3,.15,.17,.5]],aerial:null,tank:null}},B02:{faces:[[Ft(2,0,.9,"center",1.5,8)],[Ft(2,-.31,.21,!1),Ft(2,.12,.39,"right",1.48,4)],[...te(1,!1,!0,.23),Ft(2,-.27,.18,!0),Ft(2,.25,.28,!1)],[...te(1,!0,!1,.25),...te(2,!1,!0,.26)]],balconies:[_e(0,2,.12,.7,!0),_e(1,2,.12,.42,!0)],ac:[[2,.24,3.65]],pipes:[[2,-.36,.43],[3,.43,0]],roof:{hut:[-.18,.1,.2,.22,1.1],boxes:[[-.31,-.28,.13,.13,.62]],aerial:[-.27,-.31],tank:[.3,-.29,.66]}},B03:{faces:[[...te(1,!0,!1,.3),Ft(2,0,.84,"left",1.5,7)],[...te(1,!1,!1,.25),...te(2,!0,!1,.25),Ft(0,-.24,.26,!1)],[Ft(2,-.3,.14,!1),Ft(2,.26,.23,!0),Ft(1,-.3,.14,!1),Ft(1,.26,.23,!1)],[Ft(2,-.25,.24,!0),Ft(1,.25,.24,!1)]],balconies:[_e(0,2,.16,.62,!0)],ac:[[1,.25,3.55],[3,-.25,5.95]],pipes:[[1,-.42,.23],[2,.4,-.35]],roof:{hut:[.05,-.26,.25,.28,1.1],boxes:[[-.32,.18,.13,.14,.38],[.31,.12,.12,.13,.42]],aerial:[.31,-.27],tank:[-.3,-.3,.65]}},B04:{faces:[[Ft(3,.09,.74,"right",1.49,7),Ft(3,-.4,.12,!1,1.1),Ft(2,-.06,.54,!1,1.44,5),Ft(2,-.38,.16,!0),Ft(1,-.05,.55,"left",1.38,5),Ft(1,-.38,.16,!1)],[...te(1,!1,!0,.25),...te(2,!1,!1,.25),...te(3,!1,!0,.25)],[...te(1,!0,!1,.23),...te(2,!1,!0,.23),...te(3,!1,!0,.23)],[Ft(1,0,.22,!1,1.13),Ft(2,0,.55,"right",1.46,4),Ft(3,0,.55,"right",1.46,4)]],doors:[[0,.37,6.57,.17,1.82]],balconies:[_e(0,3,.09,.77,!0),_e(0,2,.37,.3,!1),_e(3,2,0,.64,!0),_e(3,3,0,.64,!1)],ac:[[0,-.37,5.7],[1,-.25,6.05],[2,.24,6]],pipes:[[1,-.42,.24],[2,-.4,-.12]],roof:{hut:[.08,-.14,.25,.24,.96],boxes:[[-.29,.27,.13,.13,.39]],aerial:null,tank:null}},B05:{faces:[[Ft(3,-.2,.52,!1,1.49,4),Ft(3,.31,.22,!0),Ft(2,-.18,.52,"right",1.44,4)],[...te(1,!0,!1,.3),...te(2,!0,!1,.35),...te(3,!1,!0,.35)],[...te(1,!0,!1,.24),...te(2,!0,!1,.24),...te(3,!1,!1,.24)],[...te(1,!1,!1,.24),...te(2,!1,!1,.24),...te(3,!1,!0,.24)]],doors:[[0,.31,6.8,.19,1.88]],balconies:[_e(0,3,-.2,.54,!0),_e(0,2,.31,.3,!1),_e(1,3,-.24,.4,!0),_e(1,3,.24,.4,!1),_e(1,2,-.24,.4,!1),_e(1,2,.24,.4,!0)],ac:[[2,.27,3.1],[2,-.22,5.9],[2,.27,9.45]],pipes:[[2,-.41,0],[2,.16,.3],[3,.42,-.1]],roof:{boxes:[[-.15,-.28,.22,.22,.76],[.2,-.3,.21,.2,.93]],aerial:null,tank:null}},B06:{faces:[[Ft(2,-.15,.59,!1,1.47,5),Ft(2,.33,.21,!0),Ft(1,-.22,.41,!1,1.44,4),Ft(1,.29,.25,!0)],[...te(0,!1,!0,.31),...te(1,"right",!1,.31),Ft(2,-.12,.59,!1,1.49,5),Ft(2,.33,.23,!0)],[...te(1,!0,!1,.24),...te(2,!1,!0,.24)],[Ft(1,-.27,.15,!1),Ft(1,.24,.23,!1),Ft(2,-.27,.15,!1),Ft(2,.24,.23,!0)]],balconies:[_e(0,2,.24,.43,!1),_e(1,1,0,.81,!0),_e(1,2,0,.81,!1)],ac:[[2,-.16,3.55],[2,-.16,1.45],[3,.27,6],[3,-.21,3]],pipes:[[1,-.43,0],[2,.32,0],[3,-.39,.24]],roof:{hut:[-.15,-.18,.24,.24,1.05],boxes:[[.12,.28,.16,.13,.44]],aerial:[-.33,-.3],tank:[.29,-.29,.66]}},B07:{faces:[[...te(0,!1,!1,.25),...te(1,!1,!1,.31),...te(2,!1,!1,.34),...te(3,!1,!0,.27)],[Ft(3,0,.29,!0),Ft(2,0,.29,!1),Ft(1,0,.29,!1)],[Ft(3,0,.2,!1,1.15),Ft(2,0,.25,!1),Ft(1,0,.25,!1)],[Ft(3,.04,.3,!0),Ft(2,.04,.3,!1),Ft(1,.04,.3,!1)]],balconies:[_e(0,2,-.24,.41,!0),_e(0,2,.24,.41,!1)],ac:[[3,.06,4.9],[3,.06,8.1]],pipes:[[0,-.45,0],[1,.27,0],[2,.37,-.16],[3,-.29,.22]],roof:{hut:[.25,-.27,.32,.3,1.14],boxes:[[-.2,.17,.19,.18,.51],[.17,.2,.19,.18,.51]],aerial:[-.32,-.31],tank:null}},B08:{faces:[[0,1,2,3].flatMap(i=>[Ft(i,-.31,.23,i===2),...i?[Ft(i,0,.25,!1)]:[],Ft(i,.31,.23,i===3)]),[Ft(0,0,.18,!1,1.17),Ft(1,0,.18,!1,1.17),Ft(2,0,.18,!1,1.17)],[...te(0,!1,!1,.19),...te(1,!1,!1,.22),...te(2,!1,!1,.22),...te(3,!1,!1,.22)],[Ft(0,0,.16,!1,1.12),...te(1,!1,!1,.22),...te(2,!1,!0,.22),...te(3,!1,!1,.22)]],balconies:[_e(0,1,0,.34,!1),_e(0,2,0,.34,!0),_e(0,3,0,.34,!1)],oriel:{side:1,floor:3,u:-.1,width:.65},ac:[[2,-.24,5.9],[3,.26,6]],pipes:[[2,.4,0],[3,-.35,0]],roof:{hut:[-.29,-.24,.32,.34,1.14],boxes:[[-.04,.08,.14,.13,.45],[.2,.23,.14,.13,.45]],aerial:[.1,-.34],tank:[.29,-.27,.66]}}};function sc(i,t,e,n,s,r=0){const o=e%2?t.d:t.w,a=t.floors*t.floorHeight,l=.22;let c=-o/2,h=o/2;t.style==="cafe"&&e===0&&(h-=.66),t.style==="cafe"&&e===1&&(c+=.66);const f=n.map(p=>({x0:Math.max(c,p.u-p.width/2-.035),x1:Math.min(h,p.u+p.width/2+.035),y0:Math.max(r,p.y-p.height/2-.035),y1:Math.min(a,p.y+p.height/2+.035)})).filter(p=>p.x1>p.x0&&p.y1>p.y0),u=[r,a,...f.flatMap(p=>[p.y0,p.y1])].sort((p,g)=>p-g).filter((p,g,m)=>!g||p-m[g-1]>1e-6);for(let p=0;p<u.length-1;p++){let M=function(S,y){if(y-S<1e-5)return;const E=(S+y)/2,A=(g+m)/2,b=new tn(y-S,m-g,l),w=b.attributes.position,R=b.attributes.uv;for(let O=0;O<w.count;O++)R.setXY(O,(w.getX(O)+E)/o+.5,(w.getY(O)+A)/a);i.add(b,s,sn(t.w,t.d,e,E,A,-l/2),[0,e*Math.PI/2,0]),b.dispose()};var d=M;const g=u[p],m=u[p+1],x=(g+m)/2,v=f.filter(S=>x>S.y0&&x<S.y1).sort((S,y)=>S.x0-y.x0);let _=c;for(const S of v)S.x0>_&&M(_,S.x0),_=Math.max(_,S.x1);M(_,h)}i.features.wallApertures=(i.features.wallApertures||0)+f.length}function D2(i,t,e,n){const s=t.w/2-.66,r=t.d/2-.66,o=t.floors*t.floorHeight,a=[],l=[];for(let h=0;h<8;h++){const f=h*Math.PI/16,u=(h+1)*Math.PI/16,d=[[s+.66*Math.sin(f),n,r+.66*Math.cos(f)],[s+.66*Math.sin(u),n,r+.66*Math.cos(u)],[s+.66*Math.sin(u),o,r+.66*Math.cos(u)],[s+.66*Math.sin(f),o,r+.66*Math.cos(f)]];for(const p of[0,1,2,0,2,3])a.push(...d[p]),l.push(h/8,(d[p][1]-n)/(o-n))}const c=new ie;c.setAttribute("position",new Rt(a,3)),c.setAttribute("uv",new Rt(l,2)),c.computeVertexNormals(),i.add(c,e),c.dispose()}const L2=["cream","pink","sage","seafoam","cafe-sign","records-sign","emporium-sign","general-sign","books-sign","pharmacy-sign","poster-0","poster-1","poster-2","window-warm","cafe-menu","roof-tiles","wall-relief","wall-roughness","mei-wah-store-sign","wing-on-sign","sun-kee-sign","shun-fat-sign","kam-wah-sign","community-note","wing-shun-photo-sign","tram-destination","tram-stops","ferry-name",...Ko.map(i=>i.texture)];async function I2(){const i=new Sf,t=await Promise.all(L2.map(async e=>{const n=await i.loadAsync("/textures/town/"+e+".png");return n.colorSpace=e.startsWith("wall-")?Un:Ve,n.anisotropy=4,e==="roof-tiles"&&(n.wrapS=n.wrapT=rr),n.name=e,[e,n]}));return Object.fromEntries(t)}function U2(i={}){i["window-warm"]&&(B.warm.map=i["window-warm"],B.warm.emissiveMap=i["window-warm"],B.warm.needsUpdate=!0),i["roof-tiles"]&&(B.roofDeck??(B.roofDeck=new Fe({color:"#ffffff",roughness:.94})),B.roofDeck.map=i["roof-tiles"],B.roofDeck.needsUpdate=!0);const t={};for(const r of["cream","pink","sage","seafoam"])t[r]=new Fe({color:"#ffffff",map:i[r]||null,roughness:.96,bumpMap:i["wall-relief"]||null,bumpScale:.012,roughnessMap:i["wall-roughness"]||null}),t[r].name="Worn plaster · "+r,i[r]||t[r].color.set({cream:"#bea08d",pink:"#b16f74",sage:"#98a591",seafoam:"#87a399"}[r]);const e={};for(const r of["cafe","records","emporium","general","books","pharmacy"])e[r]=new Fe({map:i[r+"-sign"]||null,color:"#ffffff",emissive:"#fff0cd",emissiveMap:i[r+"-sign"]||null,emissiveIntensity:["emporium","general","pharmacy"].includes(r)?1.2:.32,roughness:.62}),e[r].name=r+" · sign";for(const r of["mei-wah-store","wing-on","sun-kee","shun-fat","kam-wah","wing-shun-photo"])e[r]=new Fe({map:i[r+"-sign"]||null,color:"#ffffff",emissive:"#ffe5bd",emissiveMap:i[r+"-sign"]||null,emissiveIntensity:.42,roughness:.7}),e[r].name=r+" · sign";const n={};for(const r of Ko){const o=i[r.texture]||null;n[r.id]=new Fe({color:"#ffffff",map:o,emissive:"#ffffff",emissiveMap:o,emissiveIntensity:2,transparent:!0,alphaTest:.03,roughness:.6}),n[r.id].name="Neon tube text · "+r.id}const s=[0,1,2].map(r=>new Fe({map:i["poster-"+r]||null,roughness:1}));return{walls:t,signs:e,neon:n,posters:s,menu:new Fe({map:i["cafe-menu"]||null,roughness:1})}}function Oo(i,t,e,n,s,r,o,a=!1,l=B.green,c=0){const h=Math.ceil(s/.37);for(let f=0;f<h;f++){const u=c+(f-(h-1)/2)*s/h,d=a?f%2?B.cream:B.red:l,p=s/h/2-.004,g=[[u-p,r+.13,0],[u+p,r+.13,0],[u+p,r-.13,o],[u-p,r-.13,o]].map(([x,v,_])=>sn(t,e,n,x,v,_)),m=new ie;m.setAttribute("position",new Rt([0,2,1,0,3,2].flatMap(x=>g[x]),3)),m.computeVertexNormals(),i.add(m,d),m.dispose(),le(i,t,e,n,u,r-.24,o,s/h-.008,.24,.07,d),i.beam(g[0],g[3],.013,B.brass,4)}}function Lu(i,t,e,n,s,r){const a=new yi;a.moveTo(-t/2,e/2),a.lineTo(t/2,e/2),a.lineTo(t/2,-e/2+.66),a.quadraticCurveTo(t/2,-e/2,t/2-.66,-e/2),a.lineTo(-t/2,-e/2),a.closePath();const l=new Us(a,{depth:n,bevelEnabled:!1,curveSegments:8});l.rotateX(-Math.PI/2);const c=l.attributes.position,h=l.attributes.normal,f=l.attributes.uv;for(let u=0;u<c.count;u++){const d=Math.abs(h.getX(u))>.6;f.setXY(u,n<.25?s===B.roofDeck?c.getX(u)/3.6:c.getX(u)/t+.5:(d?c.getZ(u)/e:c.getX(u)/t)+.5,n<.25?s===B.roofDeck?c.getZ(u)/3.6:c.getZ(u)/e+.5:c.getY(u)/n)}i.add(l,s,[0,r,0]),l.dispose()}function N2(i,t,e,n,s=!0){if(Oo(i,t,e,0,t-.66,n,1.08,!0,B.red,-.66/2),s&&Oo(i,t,e,1,e-.66,n,1.08,!0,B.red,.66/2),!s)return;const a=t/2-.66,l=e/2-.66,c=7;for(let h=0;h<c;h++){const f=h*Math.PI/2/c,u=(h+1)*Math.PI/2/c,d=[[a+Math.sin(f)*.66,n+.13,l+Math.cos(f)*.66],[a+Math.sin(u)*.66,n+.13,l+Math.cos(u)*.66],[a+Math.sin(u)*(.66+1.08),n-.13,l+Math.cos(u)*(.66+1.08)],[a+Math.sin(f)*(.66+1.08),n-.13,l+Math.cos(f)*(.66+1.08)]],p=new ie;p.setAttribute("position",new Rt([0,2,1,0,3,2].flatMap(m=>d[m]),3)),p.computeVertexNormals(),i.add(p,h%2?B.cream:B.red),p.dispose(),i.beam(d[0],d[3],.013,B.brass,4);const g=(f+u)/2;i.box(a+Math.sin(g)*(.66+1.08),n-.24,l+Math.cos(g)*(.66+1.08),(.66+1.08)*Math.PI/2/c,.24,.07,h%2?B.cream:B.red,0,g)}}function F2(i,t,e,n=0){const s=["emporium","books","pharmacy"].includes(t.style),r={cafe:[t.w*.86,.88,4.48],records:[Math.min(t.w*.86,6),1.3,4.3],emporium:[.91,3.52,6.45],general:[t.w*.55,1.08,5.93],books:[.98,4.35,7.35],pharmacy:[1.08,3.65,6.45]},[o,a,l]=t.infill?[Math.min(t.w*.86,4),.65,t.signY||3.12]:r[t.style],c=s?-t.w/2-.6:t.style==="general"?-.06*t.w:0,h=s?.45:.21;if(s){td(i,t,{id:"primary-"+t.id,width:o,height:a,y:l,u:-t.w*.49,textureMaterial:e.signs[t.signKey||t.style],color:t.style==="emporium"?"#fa9297":t.style==="pharmacy"?"#a6e8ae":"#f3ce84"});return}le(i,t.w,t.d,n,c,l,h,o+.14,a+.14,.22,B.wood),Jf(i,t.w,t.d,n,c,l,h+.125,o,a,e.signs[t.signKey||t.style]);const f=["emporium","general","pharmacy"].includes(t.style),u=f?Vt(t.style==="emporium"?"#fc9a94":"#bee9a7",{emissive:t.style==="emporium"?"#ff5f65":"#91db8f",emissiveIntensity:2.1}):B.brass;for(const d of[-1,1])le(i,t.w,t.d,n,c+d*o/2,l,h+.15,.025,a,.035,u);for(const d of[-1,1])le(i,t.w,t.d,n,c,l+d*a/2,h+.15,o,.025,.035,u);if(s)for(const d of[l-a*.4,l+a*.4]){const p=sn(t.w,t.d,n,-t.w/2+.03,d,.06),g=sn(t.w,t.d,n,c+o/2,d,.38);i.beam(p,g,.035,B.iron),i.beam(p,sn(t.w,t.d,n,c+o/2,d+.35,.38),.023,B.iron)}}function O2(i,t,e,n,s,r=.84,o=[]){const a=Math.floor(s/.28),l=Math.ceil(r/.25);for(let c=0;c<a;c++)for(let h=0;h<l;h++){const f=(c-(a-1)/2)*s/a;o.some(u=>Math.abs(u.u-f)<u.width/2+.04)||le(i,t,e,n,f,(h+.5)*r/l,.085,s/a-.015,r/l-.013,.045,(c+h)%5===0?B.cream:B.tile)}}function z2(i,t,e){const n=new Map([...i.parts].map(([u,d])=>[u,d.length])),{w:s,d:r,style:o}=t,a=o==="cafe",l=o==="records",c=a?1:o==="general"?3:null,h=B.darkGreen;i.box(0,.045,0,s,.09,r,B.wood),i.box(0,2.74,0,s,.16,r,B.cream);for(const u of(c===null?[0]:[0,c]).filter(d=>{var p;return!((p=t.partySides)!=null&&p.includes(d))})){const d=u===0?s:r,p=a?4:3;for(let g=0;g<=p;g++)le(i,s,r,u,-d/2+g*d/p,1.34,.12,.1,2.62,.16,h);le(i,s,r,u,0,2.47,.13,d,.1,.16,h);for(let g=0;g<p;g++){const m=(g-(p-1)/2)*d/p;if(g!==Math.floor(p/2)||u===1){if(le(i,s,r,u,m,.44,.08,d/p-.12,.8,.16,h),a)for(let x=0;x<4;x++)for(let v=0;v<3;v++)le(i,s,r,u,m+(x-1.5)*(d/p-.15)/4,.1+v*.24,.18,(d/p-.17)/4-.015,.22,.025,(x+v)%2?B.tile:B.cream)}else le(i,s,r,u,m,1.3,.16,.055,2.4,.1,h),le(i,s,r,u,m+.23,1.2,.24,.025,.32,.025,B.brass);le(i,s,r,u,m,2.27,.1,d/p-.15,.22,.06,B.warm)}}const f=["#d1b078","#9a6551","#6c8e7f","#b79283","#6d7586","#ba9b58"].map(u=>Vt(u));if(!a&&t.id!=="B15")for(let u=0;u<3;u++){i.box(0,.68+u*.56,-r/2+.55,s-.4,.09,.55,B.wood);for(let d=0;d<12;d++){const p=-s/2+.5+d*(s-1)/11;if(l){i.box(p,.94+u*.56,-r/2+.54,.38,.38,.07,f[(d+u)%6]);const g=new zi(.1,10);i.add(g,B.black,[p,.94+u*.56,-r/2+.588]),g.dispose()}else i.box(p,.9+u*.56,-r/2+.5,a?.19:.12,.36,.28,f[(d+u)%6])}}if(a){for(const u of[-s*.29,0,s*.29])i.box(u,1.78,-r/2+.27,1.23,.96,.03,B.wood),i.plane(u,1.78,-r/2+.29,1.16,.89,e.menu);for(let u=0;u<16;u++)for(let d=0;d<2;d++)i.box(-s/2+.25+u*(s-.5)/15,.28+d*.35,-r/2+.265,(s-.5)/16-.015,.33,.025,(u+d)%2?B.tile:B.cream);for(const u of[-s*.28,s*.28]){i.box(u,.5,-.15,1.45,.4,.65,B.red),i.box(u,.98,-.44,1.45,.75,.15,B.red),i.cyl(u,.99,.67,.68,.1,B.cream,12),i.cyl(u,.52,.67,.055,.94,B.iron);for(const d of[-.27,.27])i.cyl(u+d,1.09,.62,.075,.14,B.cream),i.cyl(u+d,1.165,.62,.061,.015,B.wood)}i.box(-s*.31,.73,-r*.25,1.3,1.4,.7,B.wood),i.box(-s*.31,1.48,-r*.25,1.4,.12,.8,B.cream)}else if(i.box(s*.16,.62,.45,s*.56,1.18,.72,B.wood),t.id!=="B15")for(let u=0;u<10;u++)i.box(-s*.1+u*.19,1.32,.45,.045,.32,.45,f[u%6]);if(t.id==="B15"){for(let d=0;d<4;d++){const p=(d-1.5)*s*.2,g=-r/2+.18;i.box(p,1.62,g,s*.17,.94,.08,B.wood),i.box(p,1.62,g+.048,s*.145,.8,.015,B.cream);const m=new zi(.12,12);i.add(m,B.pipe,[p,1.72,g+.061]),m.dispose(),i.box(p,1.43,g+.07,.26,.22,.025,B.pipe)}const u=[s*.16,1.36,.45];i.rigid("photo-camera",u,()=>{i.box(...u,.46,.28,.24,B.black),i.box(u[0]-.11,1.53,.45,.16,.08,.2,B.pipe);const d=new ni(.115,.115,.19,12);i.add(d,B.iron,[u[0],1.36,.64],[Math.PI/2,0,0]),d.dispose();const p=new zi(.085,12);i.add(p,B.glass,[u[0],1.36,.74]),p.dispose()});for(let d=0;d<3;d++)i.box(-s*.28+d*.35,1.25,.46,.27,.06,.38,B.cream);i.features.photoStudio=!0}if(t.id==="B10"){for(let u=0;u<3;u++)for(let d=0;d<8;d++){const p=-s*.34+d*s*.68/7;i.cyl(p,.85+u*.5,-r/2+.83,.07,.24,f[(d+u)%6],6)}i.box(-s*.35,.28,r/2+.28,.52,.56,.48,B.wood);for(let u=0;u<4;u++)i.cyl(-s*.5+.18+u*.12,.64,r/2+.28,.045,.15,B.honey,5)}for(const u of[-s*.28,s*.28]){i.beam([u,2.65,1],[u,2.28,1],.017,B.iron);const d=new ji(.24,.18,10);i.add(d,B.brass,[u,2.24,1]),d.dispose();const p=new ii(.1,8,5);i.add(p,B.bulb,[u,2.13,1]),p.dispose()}if(t.shopHeight){const u=new ne().makeScale(1,t.shopHeight/2.8,1);for(const[d,p]of i.parts)for(let g=n.get(d)||0;g<p.length;g++)p[g].applyMatrix4(u)}}function Iu(i,t){const e=-t.w/2-.69,n=t.d*.34,s=t.floorHeight;for(let r=1;r<t.floors;r++){const o=r%2?n:-n;i.box(e,r*s+.02,o,1.15,.12,1,B.iron),ki(i,[e-.57,r*s+.1,o-.48],[e-.57,r*s+.1,o+.48],.9,B.iron)}for(let r=0;r<t.floors-1;r++){const o=r%2?n:-n,a=-o,l=13;for(let c=0;c<l;c++){const h=(c+.5)/l;i.box(e,r*s+(c+1)*s/l,o+(a-o)*h,1.1,.07,Math.abs(a-o)/l+.02,B.iron)}for(const c of[e-.54,e+.54])i.beam([c,r*s+.02,o],[c,(r+1)*s+.02,a],.045,B.iron),ki(i,[c,r*s+.12,o],[c,(r+1)*s+.12,a],.9,B.iron)}i.features.externalStairFlights=t.floors-1}function B2(i,t,e){var c;const{w:n,d:s,floors:r,floorHeight:o}=t,a=r*o;if(t.style==="cafe")Lu(i,n+.3,s+.3,.18,B.trim,a-.01),Lu(i,n-.25,s-.25,.04,B.roofDeck||Vt("#797c79"),a+.165);else{i.box(0,a+.08,0,n+.3,.18,s+.3,B.trim);const h=new tn(n-.25,.04,s-.25),f=h.attributes.position,u=h.attributes.uv;for(let d=0;d<f.count;d++)u.setXY(d,f.getX(d)/3.6,f.getZ(d)/3.6);i.add(h,B.roofDeck||Vt("#797c79"),[0,a+.185,0]),h.dispose()}for(const h of[-1,1]){const f=t.style==="cafe"&&h===1,u=f?.66:0;i.box(-u/2,a+.37,h*(s/2-.06),n-u,.43,.17,e),i.box(h*(n/2-.06),a+.37,-u/2,.17,.43,s-u,e),i.box(-u/2,a+.61,h*(s/2-.06),n-u+.12,.1,.24,B.trim),i.box(h*(n/2-.06),a+.61,-u/2,.24,.1,s-u+.12,B.trim)}if(t.style==="cafe")for(let h=0;h<8;h++){const f=(h+.5)*Math.PI/16,u=n/2-.66+Math.sin(f)*.6,d=s/2-.66+Math.cos(f)*.6;i.box(u,a+.37,d,.13,.43,.18,e,0,f),i.box(u,a+.61,d,.16,.1,.24,B.trim,0,f)}const l=t.infill?{hut:[.14,-.08,.24,.28,.88],boxes:[[-.25,.2,.15,.15,.35]],aerial:t.id==="B14"?[-.27,-.28]:null}:(c=ic[t.referenceId||t.id])==null?void 0:c.roof;if(l){const h=Math.min(n,7.4),f=Math.min(s,7);if(l.hut){const[u,d,p,g,m]=l.hut,x=u*n,v=d*s,_=Math.min(2.1,p*h),M=Math.min(2.15,g*f);i.rigid("roof-hut",[x,a+.2,v],()=>{i.box(x,a+.2+m/2,v,_,m,M,e),i.box(x,a+.24+m,v,_+.16,.1,M+.16,B.trim),i.box(x,a+.2+m*.47,v+M/2+.025,_*.36,m*.83,.05,B.green)})}for(const[u,[d,p,g,m,x,v]]of(l.boxes||[]).entries()){const _=d*n,M=p*s,S=v==="brown"?B.wood:B.trim,y=Math.min(v==="brown"?1.7:1.5,g*h),E=Math.min(1.5,m*f),A=v==="brown"?Math.min(x,1.06):x;i.rigid("roof-box-"+u,[_,a+.2,M],()=>{i.box(_,a+.2+A/2,M,y,A,E,S),i.box(_,a+.23+A,M,y+.06,.07,E+.06,B.trim);for(let b=1;b<4;b++)i.box(_+(b-2)*y/4,a+.2+A/2,M+E/2+.01,.012,A,.018,B.brass)})}if(l.tank){const[u,d,p]=l.tank,g={B02:.86,B03:.94,B06:.79,B08:.85}[t.id]||p;i.rigid("roof-tank",[u*n,a+.2,d*s],()=>Qf(i,u*n,a+.2,d*s,g))}if(l.aerial){const u=l.aerial[0]*n,d=l.aerial[1]*s;i.rigid("roof-aerial",[u,a+.22,d],()=>Qv(i,u,a+.22,d))}}for(let h=0;h<Math.floor(n/.4);h++)i.box((h-(Math.floor(n/.4)-1)/2)*.4,a+.665,s/2-.06,.012,.008,.23,B.pipe)}function k2(i,t,e){const{w:n,d:s}=t,r=[[{u:-n*.24,y:1.88,width:1.14,height:1.25},{u:n*.2,y:1.28,width:.88,height:2.4}],[{u:0,y:1.8,width:1.1,height:1.25}],[],[{u:0,y:2.1,width:1.05,height:.55}]];for(let d=0;d<4;d++)sc(i,t,d,r[d],e);i.box(0,.21,0,n+.02,.42,s+.02,B.trim);const o=new yi;o.moveTo(-s/2,0),o.lineTo(s/2,0),o.lineTo(0,.92),o.closePath();const a=new Us(o,{depth:n,bevelEnabled:!1});a.rotateY(Math.PI/2),i.add(a,e,[-n/2,3.2,0]),a.dispose();for(const d of[-1,1]){const p=Math.atan2(.92,s/2+.3);i.box(0,3.66,d*(s/4+.07),n+.68,.09,Math.hypot(s/2+.35,.92),B.roof,d*p);for(let g=0;g<22;g++)i.box((g-10.5)*(n+.65)/22,3.71,d*(s/4+.07),.024,.05,Math.hypot(s/2+.35,.92),B.brass,d*p)}i.beam([-n/2-.34,4.13,0],[n/2+.34,4.13,0],.045,B.brass,6),nr(i,n,s,0,-n*.24,1.88,1.14,1.25,!0),nr(i,n,s,1,0,1.8,1.1,1.25,!0),nr(i,n,s,3,0,2.1,1.05,.55,!1),le(i,n,s,0,n*.2,1.28,.1,.88,2.4,.1,B.green);for(let d=0;d<3;d++)le(i,n,s,0,n*.2+(d-1)*.24,1.3,.17,.025,2.2,.03,B.pipe);nc(i,n,s,0,n*.2,2.78);for(const d of[1,3])$f(i,n,s,d,-s*.43,3.25);for(let d=0;d<6;d++)le(i,n,s,2,-n*.25,2.06+d*.09,.1,.82,.025,.04,B.pipe);le(i,n,s,2,n*.2,1.8,.05,.98,1.12,.09,B.trim),Qf(i,-n*.3,3.72,-s*.19,.58),i.cyl(n*.32,4.1,-s*.23,.16,.85,B.pipe),i.cyl(n*.32,4.55,-s*.23,.22,.1,B.pipe),No(i,-.8,0,s/2+.6,.7),No(i,-1.7,0,s/2+.65,.65);const l=un.find(d=>d.id==="highland-upper-stair"),c=l.to[0]-t.x,h=l.width/2+.1,f=-n/2-.32,u=n/2+.32;c-h>f&&ki(i,[f,.05,s/2+1.05],[Math.min(u,c-h),.05,s/2+1.05],.9,B.pipe),c+h<u&&ki(i,[Math.max(f,c+h),.05,s/2+1.05],[u,.05,s/2+1.05],.9,B.pipe),i.features.porchEntryWidth=l.width,i.box(0,-.035,.4,n+.8,.09,s+1.4,B.trim),i.features.gabledCorrugatedRoof=!0}function V2(i,t,{deform:e=!0}={}){var f,u;const n=new bi(i.id,i.name),s=t.walls[i.wall],{w:r,d:o,floors:a,floorHeight:l}=i,c=a*l;if(i.style==="cottage")k2(n,i,s);else{const d=ic[i.id]||ic[i.referenceId];if(!d||d.faces.length!==4)throw new Error("Missing four-face layout for "+i.id);i.shop&&z2(n,i,t);for(let g=0;g<4;g++){const m=g%2?o:r;if((f=i.partySides)!=null&&f.includes(g)){sc(n,i,g,[],s,0);continue}const x=d.faces[g].filter(S=>S.floor<a).flatMap(S=>{const y=S.width*m,E=Math.ceil(y/4.2),A=y/E;return Array.from({length:E},(b,w)=>({...S,u:S.u*m+(w-(E-1)/2)*A,width:A-(E>1?.19:0),y:S.floor*l+1.42,panes:E>1?Math.max(2,Math.round((A-.19)/.55)):S.panes,lit:E===1?S.lit:S.lit==="left"?w===0?"left":!1:S.lit==="right"?w===E-1?"right":!1:S.lit&&w===Math.floor(E/2)?"center":!1}))}),v=(d.doors||[]).filter(S=>S[0]===g&&S[2]+S[4]/2<c).map(([,S,y,E,A])=>({u:S*m,y,width:E*m,height:A,door:!0})),_=g===2?{u:m*.12,y:1.02,width:.76,height:1.98,door:!0}:!i.shop&&g===0?{u:0,y:1.02,width:.88,height:1.98,door:!0}:null,M=i.shop&&g===0?{u:0,y:(i.shopHeight||2.7)/2,width:m-.3,height:i.shopHeight||2.7}:i.style==="cafe"&&g===1?{u:0,y:(i.shopHeight||2.7)/2,width:m-.3,height:i.shopHeight||2.7}:i.style==="general"&&g===3?{u:0,y:(i.shopHeight||2.7)/2,width:m-.3,height:i.shopHeight||2.7}:null;sc(n,i,g,[...x,...v,..._?[_]:[],...M?[M]:[]],s,0);for(const S of x){const y=!(i.style==="seafoam"||i.style==="rose"&&(S.floor===0||S.floor===3)),E=i.style==="rose"||i.style==="books"&&S.floor<3?B.red:B.green;nr(n,r,o,g,S.u,S.y,S.width,S.height,S.lit,y,S.panes,0,E)}for(const S of[...v,..._?[_]:[]]){le(n,r,o,g,S.u,S.y,-.08,S.width,S.height,.06,B.green);for(let y=0;y<3;y++)le(n,r,o,g,S.u+(y-1)*S.width*.28,S.y,-.035,.027,S.height*.9,.02,B.pipe);le(n,r,o,g,S.u+S.width*.27,S.y,.02,.04,.11,.04,B.brass),nc(n,r,o,g,S.u,S.y+S.height/2+.3)}for(const S of[-m/2+.08,m/2-.08])le(n,r,o,g,S,c/2,.035,.15,c,.1,B.trim);for(let S=1;S<=a;S++)g===0&&S===1&&["cafe","records","books"].includes(i.style)||le(n,r,o,g,0,S*l,.055,m+.12,.12,.2,B.trim);(g!==0||!i.shop)&&O2(n,r,o,g,m,.61,_?[_]:[])}i.style==="cafe"&&D2(n,i,s,2.8);for(const g of d.balconies.filter(m=>{var x;return m.floor<a&&!((x=i.partySides)!=null&&x.includes(m.side))})){const m=g.side%2?o:r;Jv(n,r,o,g.side,g.u*m,g.floor*l,g.width*m,g.depth,g.laundry)}for(const[g,m,x]of(d.ac||[]).filter(v=>{var _;return v[2]<c-.25&&!((_=i.partySides)!=null&&_.includes(v[0]))}))$v(n,r,o,g,m*(g%2?o:r),x);for(const[g,m,x]of(d.pipes||[]).filter(v=>{var _;return!((_=i.partySides)!=null&&_.includes(v[0]))}))$f(n,r,o,g,m*(g%2?o:r),c,x);if(d.oriel){const g=d.oriel,m=g.side%2?o:r,x=g.u*m,v=g.floor*l+1.42,_=g.width*m;for(const M of[-1,1])le(n,r,o,g.side,x+M*(_/2-.06),v,.35,.12,1.76,.7,B.green);for(const M of[-1,1])le(n,r,o,g.side,x,v+M*.82,.35,_,.12,.7,B.green);nr(n,r,o,g.side,x,v,_-.22,1.44,"center",!0,7,.72),n.features.orielWindow=!0}i.style==="cafe"?(N2(n,r,o,2.54,!((u=i.partySides)!=null&&u.includes(1))),n.features.cafeGroundCanopyY=2.54,Oo(n,r,o,0,r+.25,l*2-.08,.44,!1,B.red)):i.shop&&Oo(n,r,o,0,r+.2,i.canopyY||(i.shopHeight||2.8)+.12,1.03,i.style==="general",i.style==="books"?B.red:B.green),i.shop&&F2(n,i,t);const p=Ko.find(g=>g.asset===i.id);if(p&&td(n,i,{id:p.id,width:i.id==="B10"?.55:.68,height:i.id==="B10"?1.05:1.4,y:i.id==="B10"?2.7:4.5,u:i.w*(i.id==="B13"?.4:.47),textureMaterial:t.neon[p.id],color:p.color,standOff:1.35,bracketFraction:.28}),i.style==="records")for(let g=0;g<3;g++){const m=Math.min(2.25,o*.23),x=-o*.12+(g-1)*(m+.18);le(n,r,o,1,x,3.1,.1,m,3.6,.08,B.trim),Jf(n,r,o,1,x,3.1,.151,m-.07,3.53,t.posters[g])}if(i.fireEscape)if(i.escapeSide===2){const g=new Map([...n.parts].map(([x,v])=>[x,v.length]));Iu(n,{...i,w:i.d,d:i.w});const m=new ne().makeRotationY(-Math.PI/2);for(const[x,v]of n.parts)for(let _=g.get(x)||0;_<v.length;_++)v[_].applyMatrix4(m)}else Iu(n,i);B2(n,i,s),nc(n,r,o,0,-r*.42,2.54),i.style!=="rose"&&i.id!=="B15"&&(No(n,-r*.45,0,o/2+.46,.59),No(n,r*.46,0,o/2+.4,.67))}i.style!=="cottage"&&n.box(0,-.055,0,r+(i.form?.04:.56),.11,o+(i.form?.04:.56),B.trim);const h=n.finish();return e&&P2(h,i),h.position.set(i.x,i.y,i.z),h.rotation.y=i.rotation,h.userData.spec={...i},h.userData.concept="design/references/"+(i.referenceId||i.id)+".png",h.userData.referenceRole=i.infill?"New infill derived from existing architecture vocabulary, without an original individual sheet":"Original asset interpretation",h.userData.referenceViews=["east","south","west","north","top"],h.userData.modelStatus="constructed; visual acceptance pending",h}function Qa(i,t,e,n,s,r,o,a=B.honey){i.box(t,e+r/2,n,s,r,o,a);for(const l of[-1,1]){for(let c=0;c<5;c++)i.box(t+(c-2)*s/5,e+r/2,n+l*(o/2+.01),.015,r,.012,B.wood);for(const c of[.07,r-.07])i.box(t,e+c,n+l*(o/2+.025),s,.1,.06,B.wood);for(const c of[-s/2+.05,s/2-.05])i.box(t+c,e+r/2,n+l*(o/2+.035),.09,r,.05,B.wood)}for(let l=0;l<5;l++)i.box(t+(l-2)*s/5,e+r+.01,n,.013,.02,o,B.wood)}function H2(i){const t=Ue,e=new bi(t.id,t.name),n=t.deckY-t.attachment[1],s=t.stairRun,r=s+t.depth,o=(s+r)/2,a=n;e.box(0,a-.27,o,t.width,.54,t.depth,B.trim);const l=12,c=14;for(let S=0;S<l;S++)for(let y=0;y<c;y++)e.box(-7.3/2+(S+.5)*t.width/l,a+.018,s+(y+.5)*t.depth/c,t.width/l-.018,.04,t.depth/c-.018,(S+y)%4?B.trim:Vt("#a98c79"));for(const S of[-7.3/2+.25,0,t.width/2-.25])for(let y=0;y<5;y++){const E=s+.25+y*(t.depth-.5)/4,A=-t.attachment[1]-1.2;e.box(S,(a-.5+A)/2,E,.43,a-.5-A,.43,Vt("#857761"));for(let b=0;b<5;b++)e.box(S,A+(b+.5)*(a-.5-A)/5,E,.46,.018,.46,B.wood)}const h=10;for(let S=0;S<h;S++){const y=$t.lerp(0,n,(S+1)/h);e.box(0,(n-.55+y)/2,(S+.5)*t.stairRun/h,2.4,y-n+.55,t.stairRun/h+.006,B.trim)}for(const S of[-1.34,1.34]){for(let y=0;y<h;y++){const E=$t.lerp(0,n,(y+1)/h)+.72;e.box(S,(n-.5+E)/2,(y+.5)*t.stairRun/h,.27,E-n+.5,t.stairRun/h+.01,B.trim)}e.box(S,.2,0,.4,.43,.5,B.trim)}for(const S of[-1,1])e.box(S*(t.width/4+.72),a+.42,s+.12,t.width/2-1.5,.84,.26,B.trim);for(const S of[-7.3/2+.55,0,t.width/2-.55]){e.cyl(S,a+.27,r-.5,.16,.54,B.iron),e.cyl(S,a+.57,r-.5,.25,.08,B.iron);const y=new vi(.44,.13,6,16);e.add(y,B.black,[S,a-.52,r+.12]),y.dispose(),e.beam([S,a+.03,r-.18],[S,a-.22,r+.17],.027,B.brass,5)}for(const S of[-7.3/2+.45,t.width/2-.45])e.cyl(S,a+.25,o,.15,.5,B.iron),e.cyl(S,a+.53,o,.24,.07,B.iron);Qa(e,-2.35,a,s+1.4,1.1,1.4,1.05),Qa(e,-1.48,a,s+1.2,.65,.88,.75),Qa(e,-2.3,a,s+2.5,.94,.7,.76,B.green);const f=2.3,u=r-1.7;e.box(f,a+.43,u,1.05,.11,.43,B.honey);for(const S of[-.4,.4])e.box(f+S,a+.2,u,.08,.4,.32,B.wood);const d=t.width/2-.65,p=s+2.1;e.cyl(d,a+1.8,p,.06,3.6,B.brass),e.cyl(d,a+.12,p,.14,.24,B.iron);const g=new Vo([new C(d,a+3.5,p),new C(d-.1,a+3.9,p),new C(d-.55,a+4.03,p),new C(d-.8,a+3.7,p)]),m=new Ec(g,12,.045,6,!1);e.add(m,B.brass),m.dispose();const x=new ji(.3,.18,12);e.add(x,B.brass,[d-.8,a+3.61,p]),x.dispose();const v=new ii(.16,8,6);e.add(v,B.bulb,[d-.8,a+3.46,p]),v.dispose();const _=e.finish();_.position.set(...t.attachment),_.rotation.y=t.yaw,_.userData.spec={...t},_.userData.concept="design/references/S02.png";const M=new Wo("#ffc581",32,16,2);return M.position.set(d-.8,a+3.35,p),_.add(M),i.add(_),_}function G2(i){return[H2(i)]}function W2(i,t={},e=null){var o,a;const n=new Jn;n.name="Concept-built island architecture",n.userData.revision=X_;const s=U2(t),r=[];for(const l of Po){if(e&&e!==l.id)continue;const c=V2(l,s);n.add(c),r.push(c)}if(!e||e.startsWith("S")){const l=G2(n);if(e)for(const c of l)c.userData.assetId!==e&&n.remove(c);r.push(...l.filter(c=>!e||c.userData.assetId===e))}if(!e){n.updateMatrixWorld(!0);const l=new Map;for(const c of r){c.userData.worldBounds=((a=(o=new Cn().setFromObject(c)).toJSON)==null?void 0:a.call(o))||{min:new Cn().setFromObject(c).min.toArray(),max:new Cn().setFromObject(c).max.toArray()};for(const h of[...c.children])if(h.isMesh){const f=h.geometry.clone().applyMatrix4(h.matrixWorld);l.has(h.material)||l.set(h.material,{geometries:[],ranges:[],offset:0});const u=l.get(h.material);u.geometries.push(f),u.ranges.push({assetId:c.userData.assetId,start:u.offset,count:f.attributes.position.count}),u.offset+=f.attributes.position.count,c.remove(h),h.geometry.dispose()}}for(const[c,h]of l){const f=Ic(h.geometries,!1),u=new Te(f,c);u.name="Town · "+(c.name||c.color.getHexString()),u.castShadow=u.receiveShadow=!0,u.userData.assetRanges=h.ranges,n.add(u),h.geometries.forEach(d=>d.dispose())}}for(const l of["B01","B02","B03","B05","B06","B10","B13","B15"]){const c=Po.find(u=>u.id===l),h=r.find(u=>u.userData.assetId===l);if(!h)continue;const f=new Wo(l==="B06"?"#d0dba0":"#ffc581",l==="B01"?64:c.infill?16:42,13,2);f.position.set(...Fo(c,[0,(c.shopHeight||2.8)*.75,c.d/2+.35])),h.add(f)}return i.add(n),{root:n,assets:r,materials:s}}function X2(i,t,{orbit:e,spawn:n,onModeChange:s=()=>{},inputTarget:r=window,documentTarget:o=document}){const a=new Set,l=new C,c=new C,h=new C,f={position:new C,quaternion:new vn,target:new C,zoom:1};let u=!1,d=0,p=0,g=null,m=!1;const x=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"]),v=D=>{var z,G;return((z=D.target)==null?void 0:z.isContentEditable)||["INPUT","TEXTAREA","SELECT"].includes((G=D.target)==null?void 0:G.tagName)},_=D=>{var z;return D.code||{w:"KeyW",a:"KeyA",s:"KeyS",d:"KeyD",q:"KeyQ",e:"KeyE",Shift:"ShiftLeft"}[((z=D.key)==null?void 0:z.length)===1?D.key.toLowerCase():D.key]};function M(){a.clear(),l.set(0,0,0),g=null,m=!1}function S(){i.rotation.set(p,d,0,"YXZ")}function y(){if(u||!i.isPerspectiveCamera)return;const D=e.enableDamping;e.enableDamping=!1,e.update(),e.enableDamping=D,f.position.copy(i.position),f.quaternion.copy(i.quaternion),f.target.copy(e.target),f.zoom=i.zoom,e.enabled=!1,M(),n&&(i.position.copy(n.position),i.lookAt(n.target)),i.getWorldDirection(h),d=Math.atan2(-h.x,-h.z),p=Math.asin($t.clamp(h.y,-1,1)),i.up.set(0,1,0),i.zoom=1,i.updateProjectionMatrix(),S(),u=!0,t.focus({preventScroll:!0}),s(!0)}function E(){u&&(u=!1,M(),i.position.copy(f.position),i.quaternion.copy(f.quaternion),i.zoom=f.zoom,i.updateProjectionMatrix(),e.target.copy(f.target),e.enabled=!0,e.update(),s(!1))}function A(D){if(v(D)||D.ctrlKey||D.altKey||D.metaKey)return;if(u&&(D.key==="Escape"||D.key==="Home")){D.preventDefault(),E();return}const z=_(D);x.has(z)&&(!u&&!["KeyW","KeyA","KeyS","KeyD"].includes(z)||(u||y(),u&&(D.preventDefault(),a.add(z),m=!!D.shiftKey||z.startsWith("Shift"))))}function b(D){const z=_(D);a.delete(z),(z!=null&&z.startsWith("Shift")||!D.shiftKey)&&(m=!1)}function w(D){var z;u&&(g={id:D.pointerId,x:D.clientX,y:D.clientY},(z=t.setPointerCapture)==null||z.call(t,D.pointerId),t.focus({preventScroll:!0}))}function R(D){if(!u||!g||D.pointerId!==g.id)return;const z=D.clientX-g.x,G=D.clientY-g.y;g.x=D.clientX,g.y=D.clientY,d-=z*.0035,p=$t.clamp(p-G*.0035,-Math.PI*.47,Math.PI*.47),S()}function O(D){var z;(g==null?void 0:g.id)===D.pointerId&&((z=t.hasPointerCapture)!=null&&z.call(t,D.pointerId)&&t.releasePointerCapture(D.pointerId),g=null)}function U(D){u&&D.preventDefault()}function I(){o.hidden&&M()}return r.addEventListener("keydown",A),r.addEventListener("keyup",b),r.addEventListener("blur",M),o.addEventListener("visibilitychange",I),t.addEventListener("pointerdown",w),t.addEventListener("pointermove",R),t.addEventListener("pointerup",O),t.addEventListener("pointercancel",O),t.addEventListener("contextmenu",U),{enter:y,exit:E,toggle(){u?E():y()},get active(){return u},update(D){if(!u)return;D=$t.clamp(D,0,.05);const z=Number(a.has("KeyW"))-Number(a.has("KeyS")),G=Number(a.has("KeyD"))-Number(a.has("KeyA")),F=Number(a.has("KeyE"))-Number(a.has("KeyQ"));c.set(-Math.sin(d)*z+Math.cos(d)*G,F,-Math.cos(d)*z-Math.sin(d)*G),c.lengthSq()&&c.normalize().multiplyScalar(m?10:3.8),l.lerp(c,1-Math.exp(-18*D)),i.position.addScaledVector(l,D),i.position.x=$t.clamp(i.position.x,-140,140),i.position.z=$t.clamp(i.position.z,-140,140),i.position.y=$t.clamp(i.position.y,.7,120),S()},dispose(){E(),r.removeEventListener("keydown",A),r.removeEventListener("keyup",b),r.removeEventListener("blur",M),o.removeEventListener("visibilitychange",I),t.removeEventListener("pointerdown",w),t.removeEventListener("pointermove",R),t.removeEventListener("pointerup",O),t.removeEventListener("pointercancel",O),t.removeEventListener("contextmenu",U)}}}const Uu={type:"change"},Nc={type:"start"},ed={type:"end"},co=new br,Nu=new Zn,q2=Math.cos(70*$t.DEG2RAD),Re=new C,$e=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tl=1e-6;class Y2 extends P0{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},this.touches={ONE:ui.ROTATE,TWO:ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new vn,this._lastTargetPosition=new C,this._quat=new vn().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ql,this._sphericalDelta=new ql,this._scale=1,this._panOffset=new C,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new C,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Z2.bind(this),this._onPointerDown=j2.bind(this),this._onPointerUp=K2.bind(this),this._onContextMenu=i3.bind(this),this._onMouseWheel=Q2.bind(this),this._onKeyDown=t3.bind(this),this._onTouchStart=e3.bind(this),this._onTouchMove=n3.bind(this),this._onMouseDown=J2.bind(this),this._onMouseMove=$2.bind(this),this._interceptControlDown=s3.bind(this),this._interceptControlUp=r3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Uu),this.update(),this.state=me.NONE}update(t=null){const e=this.object.position;Re.copy(e).sub(this.target),Re.applyQuaternion(this._quat),this._spherical.setFromVector3(Re),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=$e:n>Math.PI&&(n-=$e),s<-Math.PI?s+=$e:s>Math.PI&&(s-=$e),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Re.setFromSpherical(this._spherical),Re.applyQuaternion(this._quatInverse),e.copy(this.target).add(Re),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Re.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Re.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(co.origin.copy(this.object.position),co.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(co.direction))<q2?this.object.lookAt(this.target):(Nu.setFromNormalAndCoplanarPoint(this.object.up,this.target),co.intersectPlane(Nu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>tl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tl||this._lastTargetPosition.distanceToSquared(this.target)>tl?(this.dispatchEvent(Uu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$e/60*this.autoRotateSpeed*t:$e/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Re.setFromMatrixColumn(e,0),Re.multiplyScalar(-t),this._panOffset.add(Re)}_panUp(t,e){this.screenSpacePanning===!0?Re.setFromMatrixColumn(e,1):(Re.setFromMatrixColumn(e,0),Re.crossVectors(this.object.up,Re)),Re.multiplyScalar(t),this._panOffset.add(Re)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Re.copy(s).sub(this.target);let r=Re.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp($e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-$e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft($e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-$e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function j2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Z2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function K2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ed),this.state=me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function J2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $n.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=me.DOLLY;break;case $n.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}break;case $n.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Nc)}function $2(i){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Q2(i){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(i.preventDefault(),this.dispatchEvent(Nc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ed))}function t3(i){this.enabled!==!1&&this._handleKeyDown(i)}function e3(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ui.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=me.TOUCH_ROTATE;break;case ui.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=me.TOUCH_DOLLY_PAN;break;case ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Nc)}function n3(i){switch(this._trackPointer(i),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=me.NONE}}function i3(i){this.enabled!==!1&&i.preventDefault()}function s3(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function r3(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o3(i,t,{target:e,home:n,enabled:s=!0,onChange:r=()=>{}}){i.up.set(0,1,0);const o=new Y2(i,t);o.enabled=s,o.target.copy(e),o.enablePan=!1,o.enableDamping=!0,o.dampingFactor=.09,o.rotateSpeed=.65,o.zoomSpeed=.8,o.minPolarAngle=.02,o.maxPolarAngle=Math.PI*.49,o.minDistance=32,o.maxDistance=Math.max(230,i.position.distanceTo(e)*1.2),o.minZoom=.55,o.maxZoom=4,o.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.ROTATE},o.touches={ONE:ui.ROTATE,TWO:ui.DOLLY_ROTATE},o.update(),o.saveState(),t.tabIndex=0,t.setAttribute("aria-label","霓虹香港漂流島。拖動旋轉，滾輪或雙指縮放；方向鍵旋轉，加減號縮放，Home重置視角。");function a(f){if(!(!s||!o.enabled)){if(i.isOrthographicCamera)i.zoom=$t.clamp(i.zoom*f,o.minZoom,o.maxZoom),i.updateProjectionMatrix();else{const u=i.position.clone().sub(o.target),d=$t.clamp(u.length()/f,o.minDistance,o.maxDistance);i.position.copy(o.target).add(u.setLength(d))}o.update(),r()}}function l(){!s||!o.enabled||(o.enableDamping=!1,o.update(),o.enableDamping=!0,o.target.copy(e),i.position.copy(n()),i.up.set(0,1,0),i.zoom=1,i.updateProjectionMatrix(),o.update(),r())}function c(f){if(!s||!o.enabled||f.altKey||f.ctrlKey||f.metaKey)return;const u=f.key;if(u==="+"||u==="=")f.preventDefault(),a(1.2);else if(u==="-"||u==="_")f.preventDefault(),a(1/1.2);else if(u==="Home"||u.toLowerCase()==="r")f.preventDefault(),l();else if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(u)){f.preventDefault();const d=i.position.clone().sub(o.target),p=new ql().setFromVector3(d),g=.1;p.theta+=u==="ArrowLeft"?g:u==="ArrowRight"?-g:0,p.phi=$t.clamp(p.phi+(u==="ArrowUp"?-g:u==="ArrowDown"?g:0),o.minPolarAngle,o.maxPolarAngle),i.position.copy(o.target).add(d.setFromSpherical(p)),o.update(),r()}}const h=()=>t.focus({preventScroll:!0});return t.addEventListener("pointerdown",h),t.addEventListener("keydown",c),o.addEventListener("change",r),{controls:o,zoom:a,reset:l,update:()=>o.update(),dispose(){o.dispose(),t.removeEventListener("pointerdown",h),t.removeEventListener("keydown",c)}}}let bo=null;function Fc(i){bo=i,document.querySelector("#loading").hidden=!0,document.querySelector("#error").hidden=!1,document.querySelector("#error-detail").textContent=i.code==="WEBGL_UNAVAILABLE"?pe("webglUnavailable"):pe("errorPrefix")+i.message,i.creationAttempts&&console.error("WebGL context creation attempts",i.creationAttempts),console.error(i)}window.addEventListener("unhandledrejection",i=>Fc(i.reason));async function a3(){const i=new Dp;i.background=new It("#050b16"),i.fog=new vc("#050b16",.0022);const t=new URLSearchParams(location.search),e=t.get("view"),n=t.get("stage")==="base",s=t.get("asset"),r=n?K_:q_,o=r[e]||r.overview,a=s?new Xo(-10,10,10,-10,.1,650):new hn(o.fov,innerWidth/innerHeight,.1,650);let l=10;a.position.set(...o.position),e==="top"&&a.up.set(0,0,-1),a.lookAt(new C(...o.target));const c=A2(document.querySelector("#scene"),i,a),h=n?{}:await I2(),f=s?null:Iv(i),u=n?null:W2(i,h,s),d=!s&&!n?p2(i,f.root):null,p=!s&&!n?l2(i,f.root,h):null,g=!s&&!n?a2(i,h,f.root):null,m=!s&&!n?t2(i,f.root):null,x=s?()=>{}:m2(i);if(s&&(u!=null&&u.assets.length)){i.updateMatrixWorld(!0);const mt=u.assets[0],Ut=new Cn().setFromObject(mt),yt=Ut.getCenter(new C),et=Ut.getSize(new C),L=Math.max(et.x,et.y,et.z)*3,ot=mt.userData.spec.referenceFront||"south",st=mt.rotation.y-({south:0,east:Math.PI/2,north:Math.PI,west:-Math.PI/2}[ot]||0),rt=new C(...e==="top"?[0,L,0]:e==="north"?[0,0,-L]:e==="east"?[L,0,0]:e==="west"?[-L,0,0]:e==="south"?[0,0,L]:[L*.72,L*.6,L]).applyAxisAngle(new C(0,1,0),st);l=Math.max(et.y,et.x,et.z)*.64,a.position.copy(yt).add(rt),e==="top"&&a.up.set(-Math.sin(st),0,-Math.cos(st)),o.target=yt.toArray(),a.lookAt(yt)}const v=Ov(),_=document.querySelector("#environment-controls"),M=matchMedia("(prefers-reduced-motion: reduce)").matches,S=!s&&!n?zv(_,v,{reducedMotion:M}):null,y={};t.has("hour")&&(y.minute=Number(t.get("hour"))*60),t.has("weather")&&(y.weather=t.get("weather")),v.set(y);const E=!s&&!n?i2(i,h):null,A=!s&&!n?r2(i,{ground:f.root,obstacles:[u.root,d.root,p.root,m.root,g.track],reducedMotion:M}):null,b=!s&&!n?Zv(i,a,c,v,{water:x,reducedMotion:M}):null;_.hidden=!b||t.get("still")==="1",document.querySelector("h1 span").textContent=n?pe("base"):s||pe("district"),document.querySelector("footer p").textContent=pe(n?"baseFooter":"footer");const w=a.position.clone(),R=new C(...o.target);function O(){const mt=innerWidth/innerHeight<1?.91/(innerWidth/innerHeight):1;return w.clone().sub(R).multiplyScalar(Math.max(1,mt)).add(R)}function U(){s&&(a.left=-l*innerWidth/innerHeight,a.right=-a.left,a.top=l,a.bottom=-l),c.resize()}a.position.copy(O()),a.lookAt(R),U(),addEventListener("resize",U);const I=t.get("still")!=="1",D=document.querySelector("#camera-tools"),z=I?o3(a,c.renderer.domElement,{target:R,home:O}):null;D.hidden=!I,document.querySelector("#zoom-in").addEventListener("click",()=>z==null?void 0:z.zoom(1.25)),document.querySelector("#zoom-out").addEventListener("click",()=>z==null?void 0:z.zoom(.8)),document.querySelector("#reset-view").addEventListener("click",()=>{it==null||it.exit(),z==null||z.reset()}),document.querySelector("#view-name").textContent=I?"拖動旋轉 · 滾輪 / 雙指縮放":"固定檢查視角",document.querySelector("#scene").setAttribute("aria-label",I?"可旋轉縮放的霓虹香港漂流島模型":"固定檢查視角的霓虹香港漂流島模型");const G=document.querySelector("#free-camera"),F=document.querySelector("#roam-hint"),V=c.renderer.domElement,k=mi.getPointAt(.12),q=mi.getPointAt(.2);k.y+=1.7,q.y=k.y;function lt(mt){G.textContent=pe(mt?"return":"free"),G.setAttribute("aria-pressed",String(mt)),F.hidden=!mt,document.querySelector("#zoom-in").hidden=mt,document.querySelector("#zoom-out").hidden=mt,document.querySelector("#view-name").textContent=pe(mt?"freeHint":"orbitHint"),V.setAttribute("aria-label",pe(mt?"canvasFree":"canvasOrbit")),document.body.dataset.cameraMode=mt?"free":"orbit"}const it=I&&!s?X2(a,V,{orbit:z.controls,spawn:{position:k,target:q},onModeChange:lt}):null;G.hidden=!it,G.addEventListener("click",()=>it==null?void 0:it.toggle());const gt=u?b_(i,h):null;function vt(){To(),document.querySelector("h1 span").textContent=n?pe("base"):s||pe("district"),document.querySelector("footer p").textContent=pe(n?"baseFooter":"footer"),document.querySelector("#view-name").textContent=pe(I?it!=null&&it.active?"freeHint":"orbitHint":"fixedHint"),G.textContent=pe(it!=null&&it.active?"return":"free"),V.setAttribute("aria-label",pe(I?it!=null&&it.active?"canvasFree":"canvasOrbit":"canvasFixed"))}Zo(()=>{vt(),gt==null||gt.apply()}),vt(),Pf()==="en"&&await(gt==null?void 0:gt.apply());let W=0,X=performance.now(),J=0;const tt=new URLSearchParams(location.search).get("still")==="1";function ut(mt){if(requestAnimationFrame(ut),document.hidden){X=mt;return}const Ut=Math.min((mt-X)/1e3,.05);W+=Ut,X=mt,it!=null&&it.active?it.update(Ut):z==null||z.update(),x(tt?12:W),g==null||g.update(tt?12:W),E==null||E.update(tt?12:W,{weather:v.weather,reducedMotion:M}),A==null||A.update(tt?0:Ut),b==null||b.update(tt?0:Ut,tt?12:W),c.renderer.info.reset(),c.composer.render(),J++,(J===1||J%120===0)&&(document.body.dataset.sceneMetrics=JSON.stringify({frames:J,drawCalls:c.renderer.info.render.calls,triangles:c.renderer.info.render.triangles,geometries:c.renderer.info.memory.geometries,textures:c.renderer.info.memory.textures,assets:(u==null?void 0:u.assets.length)||0,cameraInteraction:I}))}c.renderer.domElement.addEventListener("webglcontextlost",mt=>{mt.preventDefault(),Fc(new Error(pe("contextLost")))}),window.__base={scene:i,camera:a,base:f,town:u,vegetation:d,amenities:p,tram:g,streetProps:m,ferry:E,pedestrians:A,environment:b,environmentState:v,environmentControls:S,renderer:c.renderer,cameraController:z,freeCamera:it,getMetrics:()=>({frames:J,elapsed:W,drawCalls:c.renderer.info.render.calls,triangles:c.renderer.info.render.triangles,geometries:c.renderer.info.memory.geometries,textures:c.renderer.info.memory.textures,instances:(f==null?void 0:f.instances)||0,cameraPosition:a.position.toArray(),cameraMode:it!=null&&it.active?"free":"orbit"})},ut(performance.now()),document.querySelector("#loading").hidden=!0,document.body.dataset.ready="true"}v_(document.querySelector("#language-controls"));function nd(){To(),document.title=pe("title"),document.querySelector("meta[name=description]").content=pe("description"),bo&&(document.querySelector("#error-detail").textContent=bo.code==="WEBGL_UNAVAILABLE"?pe("webglUnavailable"):pe("errorPrefix")+bo.message)}Zo(nd);nd();a3().catch(Fc);
