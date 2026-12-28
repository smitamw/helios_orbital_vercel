(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cl="172",ai={ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fd=0,ec=1,Ud=2,kh=1,Od=2,ii=3,Wn=0,nn=1,De=2,bi=0,As=1,mn=2,nc=3,ic=4,kd=5,zi=100,Bd=101,zd=102,Hd=103,Gd=104,Wd=200,Vd=201,Kd=202,Xd=203,Nr=204,Fr=205,qd=206,$d=207,Yd=208,jd=209,Qd=210,Zd=211,Jd=212,tu=213,eu=214,Ur=0,Or=1,kr=2,Cs=3,Br=4,zr=5,Hr=6,Gr=7,Ro=0,nu=1,iu=2,Si=0,su=1,au=2,ou=3,Bh=4,ru=5,lu=6,cu=7,zh=300,Rs=301,Is=302,Wr=303,Vr=304,Io=306,Dn=1e3,xi=1001,Kr=1002,An=1003,hu=1004,Ma=1005,Yn=1006,Bo=1007,Wi=1008,ri=1009,Hh=1010,Gh=1011,ha=1012,Rl=1013,Xi=1014,jn=1015,va=1016,Il=1017,Ll=1018,Ls=1020,Wh=35902,Vh=1021,Kh=1022,Gn=1023,Xh=1024,qh=1025,Ts=1026,Ds=1027,Dl=1028,Nl=1029,$h=1030,Fl=1031,Ul=1033,so=33776,ao=33777,oo=33778,ro=33779,Xr=35840,qr=35841,$r=35842,Yr=35843,jr=36196,Qr=37492,Zr=37496,Jr=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,al=37814,ol=37815,rl=37816,ll=37817,cl=37818,hl=37819,dl=37820,ul=37821,lo=36492,pl=36494,fl=36495,Yh=36283,ml=36284,gl=36285,vl=36286,du=3200,uu=3201,Lo=0,pu=1,Mi="",Ce="srgb",Ns="srgb-linear",yo="linear",ye="srgb",is=7680,sc=519,fu=512,mu=513,gu=514,jh=515,vu=516,yu=517,Mu=518,xu=519,ac=35044,oc="300 es",si=2e3,Mo=2001;class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,o=i.length;a<o;a++)i[a].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rc=1234567;const aa=Math.PI/180,da=180/Math.PI;function Qi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Ol(s,t){return(s%t+t)%t}function _u(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function bu(s,t,e){return s!==t?(e-s)/(t-s):0}function oa(s,t,e){return(1-e)*s+e*t}function Su(s,t,e,n){return oa(s,t,1-Math.exp(-e*n))}function wu(s,t=1){return t-Math.abs(Ol(s,t*2)-t)}function Eu(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Au(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Tu(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Pu(s,t){return s+Math.random()*(t-s)}function Cu(s){return s*(.5-Math.random())}function Ru(s){s!==void 0&&(rc=s);let t=rc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Iu(s){return s*aa}function Lu(s){return s*da}function Du(s){return(s&s-1)===0&&s!==0}function Nu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Fu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Uu(s,t,e,n,i){const a=Math.cos,o=Math.sin,r=a(e/2),l=o(e/2),h=a((t+n)/2),c=o((t+n)/2),d=a((t-n)/2),p=o((t-n)/2),u=a((n-t)/2),f=o((n-t)/2);switch(i){case"XYX":s.set(r*c,l*d,l*p,r*h);break;case"YZY":s.set(l*p,r*c,l*d,r*h);break;case"ZXZ":s.set(l*d,l*p,r*c,r*h);break;case"XZX":s.set(r*c,l*f,l*u,r*h);break;case"YXY":s.set(l*u,r*c,l*f,r*h);break;case"ZYZ":s.set(l*f,l*u,r*c,r*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ms(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function dn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const co={DEG2RAD:aa,RAD2DEG:da,generateUUID:Qi,clamp:ie,euclideanModulo:Ol,mapLinear:_u,inverseLerp:bu,lerp:oa,damp:Su,pingpong:wu,smoothstep:Eu,smootherstep:Au,randInt:Tu,randFloat:Pu,randFloatSpread:Cu,seededRandom:Ru,degToRad:Iu,radToDeg:Lu,isPowerOfTwo:Du,ceilPowerOfTwo:Nu,floorPowerOfTwo:Fu,setQuaternionFromProperEuler:Uu,normalize:dn,denormalize:Ms};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*i+t.x,this.y=a*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,n,i,a,o,r,l,h){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,h)}set(t,e,n,i,a,o,r,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=r,c[3]=e,c[4]=a,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],h=n[1],c=n[4],d=n[7],p=n[2],u=n[5],f=n[8],M=i[0],g=i[3],m=i[6],y=i[1],S=i[4],v=i[7],w=i[2],A=i[5],T=i[8];return a[0]=o*M+r*y+l*w,a[3]=o*g+r*S+l*A,a[6]=o*m+r*v+l*T,a[1]=h*M+c*y+d*w,a[4]=h*g+c*S+d*A,a[7]=h*m+c*v+d*T,a[2]=p*M+u*y+f*w,a[5]=p*g+u*S+f*A,a[8]=p*m+u*v+f*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*r*h-n*a*c+n*r*l+i*a*h-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],h=t[7],c=t[8],d=c*o-r*h,p=r*l-c*a,u=h*a-o*l,f=e*d+n*p+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/f;return t[0]=d*M,t[1]=(i*h-c*n)*M,t[2]=(r*n-i*o)*M,t[3]=p*M,t[4]=(c*e-i*l)*M,t[5]=(i*a-r*e)*M,t[6]=u*M,t[7]=(n*l-h*e)*M,t[8]=(o*e-n*a)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,o,r){const l=Math.cos(a),h=Math.sin(a);return this.set(n*l,n*h,-n*(l*o+h*r)+o+t,-i*h,i*l,-i*(-h*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(zo.makeScale(t,e)),this}rotate(t){return this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zo=new ne;function Qh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ua(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ou(){const s=ua("canvas");return s.style.display="block",s}const lc={};function xs(s){s in lc||(lc[s]=!0,console.warn(s))}function ku(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function Bu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const cc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hu(){const s={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(i,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===ye&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(i.r=Ps(i.r),i.g=Ps(i.g),i.b=Ps(i.b))),i},fromWorkingColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},toWorkingColorSpace:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?yo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,o){return i.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ns]:{primaries:t,whitePoint:n,transfer:yo,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),s}const fe=Hu();function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ss;class Gu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=ua("canvas")),ss.width=t.width,ss.height=t.height;const n=ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ua("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let o=0;o<a.length;o++)a[o]=oi(a[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wu=0;class Zh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?a.push(Ho(i[o].image)):a.push(Ho(i[o]))}else a=Ho(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ho(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vu=0;class sn extends ji{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=xi,i=xi,a=Yn,o=Wi,r=Gn,l=ri,h=sn.DEFAULT_ANISOTROPY,c=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Qi(),this.name="",this.source=new Zh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=h,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=zh;sn.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,i=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,h=l[0],c=l[4],d=l[8],p=l[1],u=l[5],f=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(c-p)<.01&&Math.abs(d-M)<.01&&Math.abs(f-g)<.01){if(Math.abs(c+p)<.1&&Math.abs(d+M)<.1&&Math.abs(f+g)<.1&&Math.abs(h+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(h+1)/2,v=(u+1)/2,w=(m+1)/2,A=(c+p)/4,T=(d+M)/4,_=(f+g)/4;return S>v&&S>w?S<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(S),i=A/n,a=T/n):v>w?v<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(v),n=A/i,a=_/i):w<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(w),n=T/a,i=_/a),this.set(n,i,a,e),this}let y=Math.sqrt((g-f)*(g-f)+(d-M)*(d-M)+(p-c)*(p-c));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(d-M)/y,this.z=(p-c)/y,this.w=Math.acos((h+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ku extends ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Zh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends Ku{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jh extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xu extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=An,this.minFilter=An,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kt{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,o,r){let l=n[i+0],h=n[i+1],c=n[i+2],d=n[i+3];const p=a[o+0],u=a[o+1],f=a[o+2],M=a[o+3];if(r===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(r===1){t[e+0]=p,t[e+1]=u,t[e+2]=f,t[e+3]=M;return}if(d!==M||l!==p||h!==u||c!==f){let g=1-r;const m=l*p+h*u+c*f+d*M,y=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const w=Math.sqrt(S),A=Math.atan2(w,m*y);g=Math.sin(g*A)/w,r=Math.sin(r*A)/w}const v=r*y;if(l=l*g+p*v,h=h*g+u*v,c=c*g+f*v,d=d*g+M*v,g===1-r){const w=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=w,h*=w,c*=w,d*=w}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,a,o){const r=n[i],l=n[i+1],h=n[i+2],c=n[i+3],d=a[o],p=a[o+1],u=a[o+2],f=a[o+3];return t[e]=r*f+c*d+l*u-h*p,t[e+1]=l*f+c*p+h*d-r*u,t[e+2]=h*f+c*u+r*p-l*d,t[e+3]=c*f-r*d-l*p-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,h=r(n/2),c=r(i/2),d=r(a/2),p=l(n/2),u=l(i/2),f=l(a/2);switch(o){case"XYZ":this._x=p*c*d+h*u*f,this._y=h*u*d-p*c*f,this._z=h*c*f+p*u*d,this._w=h*c*d-p*u*f;break;case"YXZ":this._x=p*c*d+h*u*f,this._y=h*u*d-p*c*f,this._z=h*c*f-p*u*d,this._w=h*c*d+p*u*f;break;case"ZXY":this._x=p*c*d-h*u*f,this._y=h*u*d+p*c*f,this._z=h*c*f+p*u*d,this._w=h*c*d-p*u*f;break;case"ZYX":this._x=p*c*d-h*u*f,this._y=h*u*d+p*c*f,this._z=h*c*f-p*u*d,this._w=h*c*d+p*u*f;break;case"YZX":this._x=p*c*d+h*u*f,this._y=h*u*d+p*c*f,this._z=h*c*f-p*u*d,this._w=h*c*d-p*u*f;break;case"XZY":this._x=p*c*d-h*u*f,this._y=h*u*d-p*c*f,this._z=h*c*f+p*u*d,this._w=h*c*d+p*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],o=e[1],r=e[5],l=e[9],h=e[2],c=e[6],d=e[10],p=n+r+d;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(c-l)*u,this._y=(a-h)*u,this._z=(o-i)*u}else if(n>r&&n>d){const u=2*Math.sqrt(1+n-r-d);this._w=(c-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(a+h)/u}else if(r>d){const u=2*Math.sqrt(1+r-n-d);this._w=(a-h)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+c)/u}else{const u=2*Math.sqrt(1+d-n-r);this._w=(o-i)/u,this._x=(a+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,o=t._w,r=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*r+i*h-a*l,this._y=i*c+o*l+a*r-n*h,this._z=a*c+o*h+n*l-i*r,this._w=o*c-n*r-i*l-a*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+i*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=i,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*a+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,r),d=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,o=t.y,r=t.z,l=t.w,h=2*(o*i-r*n),c=2*(r*e-a*i),d=2*(a*n-o*e);return this.x=e+l*h+o*d-r*c,this.y=n+l*c+r*h-a*d,this.z=i+l*d+a*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=i*l-a*r,this.y=a*o-n*l,this.z=n*r-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Go=new P,dc=new Kt;class Zi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(a,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}const i=t.children;for(let a=0,o=i.length;a<o;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),_a.subVectors(this.max,Bs),as.subVectors(t.a,Bs),os.subVectors(t.b,Bs),rs.subVectors(t.c,Bs),hi.subVectors(os,as),di.subVectors(rs,os),Pi.subVectors(as,rs);let e=[0,-hi.z,hi.y,0,-di.z,di.y,0,-Pi.z,Pi.y,hi.z,0,-hi.x,di.z,0,-di.x,Pi.z,0,-Pi.x,-hi.y,hi.x,0,-di.y,di.x,0,-Pi.y,Pi.x,0];return!Wo(e,as,os,rs,_a)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,as,os,rs,_a))?!1:(ba.crossVectors(hi,di),e=[ba.x,ba.y,ba.z],Wo(e,as,os,rs,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Zn=[new P,new P,new P,new P,new P,new P,new P,new P],On=new P,xa=new Zi,as=new P,os=new P,rs=new P,hi=new P,di=new P,Pi=new P,Bs=new P,_a=new P,ba=new P,Ci=new P;function Wo(s,t,e,n,i){for(let a=0,o=s.length-3;a<=o;a+=3){Ci.fromArray(s,a);const r=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),l=t.dot(Ci),h=e.dot(Ci),c=n.dot(Ci);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>r)return!1}return!0}const qu=new Zi,zs=new P,Vo=new P;class Ji{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):qu.setFromPoints(t).getCenter(n);let i=0;for(let a=0,o=t.length;a<o;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Vo)),this.expandByPoint(zs.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Jn=new P,Ko=new P,Sa=new P,ui=new P,Xo=new P,wa=new P,qo=new P;class ya{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ko.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(Ko);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Sa),r=ui.dot(this.direction),l=-ui.dot(Sa),h=ui.lengthSq(),c=Math.abs(1-o*o);let d,p,u,f;if(c>0)if(d=o*l-r,p=o*r-l,f=a*c,d>=0)if(p>=-f)if(p<=f){const M=1/c;d*=M,p*=M,u=d*(d+o*p+2*r)+p*(o*d+p+2*l)+h}else p=a,d=Math.max(0,-(o*p+r)),u=-d*d+p*(p+2*l)+h;else p=-a,d=Math.max(0,-(o*p+r)),u=-d*d+p*(p+2*l)+h;else p<=-f?(d=Math.max(0,-(-o*a+r)),p=d>0?-a:Math.min(Math.max(-a,-l),a),u=-d*d+p*(p+2*l)+h):p<=f?(d=0,p=Math.min(Math.max(-a,-l),a),u=p*(p+2*l)+h):(d=Math.max(0,-(o*a+r)),p=d>0?a:Math.min(Math.max(-a,-l),a),u=-d*d+p*(p+2*l)+h);else p=o>0?-a:a,d=Math.max(0,-(o*p+r)),u=-d*d+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ko).addScaledVector(Sa,p),u}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,a=t.radius*t.radius;if(i>a)return null;const o=Math.sqrt(a-i),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,o,r,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,i=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,i=(t.min.x-p.x)*h),c>=0?(a=(t.min.y-p.y)*c,o=(t.max.y-p.y)*c):(a=(t.max.y-p.y)*c,o=(t.min.y-p.y)*c),n>o||a>i||((a>n||isNaN(n))&&(n=a),(o<i||isNaN(i))&&(i=o),d>=0?(r=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(r=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,i,a){Xo.subVectors(e,t),wa.subVectors(n,t),qo.crossVectors(Xo,wa);let o=this.direction.dot(qo),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;ui.subVectors(this.origin,t);const l=r*this.direction.dot(wa.crossVectors(ui,wa));if(l<0)return null;const h=r*this.direction.dot(Xo.cross(ui));if(h<0||l+h>o)return null;const c=-r*ui.dot(qo);return c<0?null:this.at(c/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,i,a,o,r,l,h,c,d,p,u,f,M,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,o,r,l,h,c,d,p,u,f,M,g)}set(t,e,n,i,a,o,r,l,h,c,d,p,u,f,M,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=a,m[5]=o,m[9]=r,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=p,m[3]=u,m[7]=f,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ls.setFromMatrixColumn(t,0).length(),a=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const p=o*c,u=o*d,f=r*c,M=r*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=u+f*h,e[5]=p-M*h,e[9]=-r*l,e[2]=M-p*h,e[6]=f+u*h,e[10]=o*l}else if(t.order==="YXZ"){const p=l*c,u=l*d,f=h*c,M=h*d;e[0]=p+M*r,e[4]=f*r-u,e[8]=o*h,e[1]=o*d,e[5]=o*c,e[9]=-r,e[2]=u*r-f,e[6]=M+p*r,e[10]=o*l}else if(t.order==="ZXY"){const p=l*c,u=l*d,f=h*c,M=h*d;e[0]=p-M*r,e[4]=-o*d,e[8]=f+u*r,e[1]=u+f*r,e[5]=o*c,e[9]=M-p*r,e[2]=-o*h,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const p=o*c,u=o*d,f=r*c,M=r*d;e[0]=l*c,e[4]=f*h-u,e[8]=p*h+M,e[1]=l*d,e[5]=M*h+p,e[9]=u*h-f,e[2]=-h,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,u=o*h,f=r*l,M=r*h;e[0]=l*c,e[4]=M-p*d,e[8]=f*d+u,e[1]=d,e[5]=o*c,e[9]=-r*c,e[2]=-h*c,e[6]=u*d+f,e[10]=p-M*d}else if(t.order==="XZY"){const p=o*l,u=o*h,f=r*l,M=r*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=p*d+M,e[5]=o*c,e[9]=u*d-f,e[2]=f*d-u,e[6]=r*c,e[10]=M*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($u,t,Yu)}lookAt(t,e,n){const i=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),pi.crossVectors(n,Sn),pi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),pi.crossVectors(n,Sn)),pi.normalize(),Ea.crossVectors(Sn,pi),i[0]=pi.x,i[4]=Ea.x,i[8]=Sn.x,i[1]=pi.y,i[5]=Ea.y,i[9]=Sn.y,i[2]=pi.z,i[6]=Ea.z,i[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],h=n[12],c=n[1],d=n[5],p=n[9],u=n[13],f=n[2],M=n[6],g=n[10],m=n[14],y=n[3],S=n[7],v=n[11],w=n[15],A=i[0],T=i[4],_=i[8],x=i[12],b=i[1],E=i[5],N=i[9],R=i[13],C=i[2],L=i[6],O=i[10],H=i[14],B=i[3],G=i[7],X=i[11],nt=i[15];return a[0]=o*A+r*b+l*C+h*B,a[4]=o*T+r*E+l*L+h*G,a[8]=o*_+r*N+l*O+h*X,a[12]=o*x+r*R+l*H+h*nt,a[1]=c*A+d*b+p*C+u*B,a[5]=c*T+d*E+p*L+u*G,a[9]=c*_+d*N+p*O+u*X,a[13]=c*x+d*R+p*H+u*nt,a[2]=f*A+M*b+g*C+m*B,a[6]=f*T+M*E+g*L+m*G,a[10]=f*_+M*N+g*O+m*X,a[14]=f*x+M*R+g*H+m*nt,a[3]=y*A+S*b+v*C+w*B,a[7]=y*T+S*E+v*L+w*G,a[11]=y*_+S*N+v*O+w*X,a[15]=y*x+S*R+v*H+w*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],o=t[1],r=t[5],l=t[9],h=t[13],c=t[2],d=t[6],p=t[10],u=t[14],f=t[3],M=t[7],g=t[11],m=t[15];return f*(+a*l*d-i*h*d-a*r*p+n*h*p+i*r*u-n*l*u)+M*(+e*l*u-e*h*p+a*o*p-i*o*u+i*h*c-a*l*c)+g*(+e*h*d-e*r*u-a*o*d+n*o*u+a*r*c-n*h*c)+m*(-i*r*c-e*l*d+e*r*p+i*o*d-n*o*p+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],o=t[4],r=t[5],l=t[6],h=t[7],c=t[8],d=t[9],p=t[10],u=t[11],f=t[12],M=t[13],g=t[14],m=t[15],y=d*g*h-M*p*h+M*l*u-r*g*u-d*l*m+r*p*m,S=f*p*h-c*g*h-f*l*u+o*g*u+c*l*m-o*p*m,v=c*M*h-f*d*h+f*r*u-o*M*u-c*r*m+o*d*m,w=f*d*l-c*M*l-f*r*p+o*M*p+c*r*g-o*d*g,A=e*y+n*S+i*v+a*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(M*p*a-d*g*a-M*i*u+n*g*u+d*i*m-n*p*m)*T,t[2]=(r*g*a-M*l*a+M*i*h-n*g*h-r*i*m+n*l*m)*T,t[3]=(d*l*a-r*p*a-d*i*h+n*p*h+r*i*u-n*l*u)*T,t[4]=S*T,t[5]=(c*g*a-f*p*a+f*i*u-e*g*u-c*i*m+e*p*m)*T,t[6]=(f*l*a-o*g*a-f*i*h+e*g*h+o*i*m-e*l*m)*T,t[7]=(o*p*a-c*l*a+c*i*h-e*p*h-o*i*u+e*l*u)*T,t[8]=v*T,t[9]=(f*d*a-c*M*a-f*n*u+e*M*u+c*n*m-e*d*m)*T,t[10]=(o*M*a-f*r*a+f*n*h-e*M*h-o*n*m+e*r*m)*T,t[11]=(c*r*a-o*d*a-c*n*h+e*d*h+o*n*u-e*r*u)*T,t[12]=w*T,t[13]=(c*M*i-f*d*i+f*n*p-e*M*p-c*n*g+e*d*g)*T,t[14]=(f*r*i-o*M*i-f*n*l+e*M*l+o*n*g-e*r*g)*T,t[15]=(o*d*i-c*r*i+c*n*l-e*d*l-o*n*p+e*r*p)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,h=a*o,c=a*r;return this.set(h*o+n,h*r-i*l,h*l+i*r,0,h*r+i*l,c*r+n,c*l-i*o,0,h*l-i*r,c*l+i*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,o){return this.set(1,n,a,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,h=a+a,c=o+o,d=r+r,p=a*h,u=a*c,f=a*d,M=o*c,g=o*d,m=r*d,y=l*h,S=l*c,v=l*d,w=n.x,A=n.y,T=n.z;return i[0]=(1-(M+m))*w,i[1]=(u+v)*w,i[2]=(f-S)*w,i[3]=0,i[4]=(u-v)*A,i[5]=(1-(p+m))*A,i[6]=(g+y)*A,i[7]=0,i[8]=(f+S)*T,i[9]=(g-y)*T,i[10]=(1-(p+M))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=ls.set(i[0],i[1],i[2]).length();const o=ls.set(i[4],i[5],i[6]).length(),r=ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],kn.copy(this);const h=1/a,c=1/o,d=1/r;return kn.elements[0]*=h,kn.elements[1]*=h,kn.elements[2]*=h,kn.elements[4]*=c,kn.elements[5]*=c,kn.elements[6]*=c,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,i,a,o,r=si){const l=this.elements,h=2*a/(e-t),c=2*a/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i);let u,f;if(r===si)u=-(o+a)/(o-a),f=-2*o*a/(o-a);else if(r===Mo)u=-o/(o-a),f=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,o,r=si){const l=this.elements,h=1/(e-t),c=1/(n-i),d=1/(o-a),p=(e+t)*h,u=(n+i)*c;let f,M;if(r===si)f=(o+a)*d,M=-2*d;else if(r===Mo)f=a*d,M=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=M,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ls=new P,kn=new ce,$u=new P(0,0,0),Yu=new P(1,1,1),pi=new P,Ea=new P,Sn=new P,uc=new ce,pc=new Kt;class Ve{constructor(t=0,e=0,n=0,i=Ve.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],o=i[4],r=i[8],l=i[1],h=i[5],c=i[9],d=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ie(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ve.DEFAULT_ORDER="XYZ";class kl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ju=0;const fc=new P,cs=new Kt,ti=new ce,Aa=new P,Hs=new P,Qu=new P,Zu=new Kt,mc=new P(1,0,0),gc=new P(0,1,0),vc=new P(0,0,1),yc={type:"added"},Ju={type:"removed"},hs={type:"childadded",child:null},$o={type:"childremoved",child:null};class Ne extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new P,e=new Ve,n=new Kt,i=new P(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new ne}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(mc,t)}rotateY(t){return this.rotateOnAxis(gc,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return fc.copy(t).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mc,t)}translateY(t){return this.translateOnAxis(gc,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Aa.copy(t):Aa.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Hs,Aa,this.up):ti.lookAt(Aa,Hs,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),cs.setFromRotationMatrix(ti),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yc),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ju),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yc),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Qu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,o=i.length;a<o;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,h=this.material.length;l<h;l++)r.push(a(t.materials,this.material[l]));i.material=r}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),d=o(t.shapes),p=o(t.skeletons),u=o(t.animations),f=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(r){const l=[];for(const h in r){const c=r[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ne.DEFAULT_UP=new P(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new P,ei=new P,Yo=new P,ni=new P,ds=new P,us=new P,Mc=new P,jo=new P,Qo=new P,Zo=new P,Jo=new xe,tr=new xe,er=new xe;class Hn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Bn.subVectors(t,e),i.cross(Bn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){Bn.subVectors(i,e),ei.subVectors(n,e),Yo.subVectors(t,e);const o=Bn.dot(Bn),r=Bn.dot(ei),l=Bn.dot(Yo),h=ei.dot(ei),c=ei.dot(Yo),d=o*h-r*r;if(d===0)return a.set(0,0,0),null;const p=1/d,u=(h*l-r*c)*p,f=(o*c-r*l)*p;return a.set(1-u-f,f,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,i,a,o,r,l){return this.getBarycoord(t,e,n,i,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(r,ni.z),l)}static getInterpolatedAttribute(t,e,n,i,a,o){return Jo.setScalar(0),tr.setScalar(0),er.setScalar(0),Jo.fromBufferAttribute(t,e),tr.fromBufferAttribute(t,n),er.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Jo,a.x),o.addScaledVector(tr,a.y),o.addScaledVector(er,a.z),o}static isFrontFacing(t,e,n,i){return Bn.subVectors(n,e),ei.subVectors(t,e),Bn.cross(ei).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Bn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return Hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let o,r;ds.subVectors(i,n),us.subVectors(a,n),jo.subVectors(t,n);const l=ds.dot(jo),h=us.dot(jo);if(l<=0&&h<=0)return e.copy(n);Qo.subVectors(t,i);const c=ds.dot(Qo),d=us.dot(Qo);if(c>=0&&d<=c)return e.copy(i);const p=l*d-c*h;if(p<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(ds,o);Zo.subVectors(t,a);const u=ds.dot(Zo),f=us.dot(Zo);if(f>=0&&u<=f)return e.copy(a);const M=u*h-l*f;if(M<=0&&h>=0&&f<=0)return r=h/(h-f),e.copy(n).addScaledVector(us,r);const g=c*f-u*d;if(g<=0&&d-c>=0&&u-f>=0)return Mc.subVectors(a,i),r=(d-c)/(d-c+(u-f)),e.copy(i).addScaledVector(Mc,r);const m=1/(g+M+p);return o=M*m,r=p*m,e.copy(n).addScaledVector(ds,o).addScaledVector(us,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function nr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=Ol(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=nr(o,a,t+1/3),this.g=nr(o,a,t),this.b=nr(o,a,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=Ce){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return fe.fromWorkingColorSpace(on.copy(this),t),Math.round(ie(on.r*255,0,255))*65536+Math.round(ie(on.g*255,0,255))*256+Math.round(ie(on.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(on.copy(this),e);const n=on.r,i=on.g,a=on.b,o=Math.max(n,i,a),r=Math.min(n,i,a);let l,h;const c=(r+o)/2;if(r===o)l=0,h=0;else{const d=o-r;switch(h=c<=.5?d/(o+r):d/(2-o-r),o){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ce){fe.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,i=on.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Ta);const n=oa(fi.h,Ta.h,e),i=oa(fi.s,Ta.s,e),a=oa(fi.l,Ta.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new kt;kt.NAMES=td;let tp=0;class ci extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=As,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Fr,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Fr&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=i(t.textures),o=i(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Se extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new P,Pa=new ut;class Be{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=dn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),i=dn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),n=dn(n,this.array),i=dn(i,this.array),a=dn(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}}class ed extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nd extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ep=0;const In=new ce,ir=new Ne,ps=new P,wn=new Zi,Gs=new Zi,je=new P;class _e extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?nd:ed)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ne().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return ir.lookAt(t),ir.updateMatrix(),this.applyMatrix4(ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];wn.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];Gs.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(wn.min,Gs.min),wn.expandByPoint(je),je.addVectors(wn.max,Gs.max),wn.expandByPoint(je)):(wn.expandByPoint(Gs.min),wn.expandByPoint(Gs.max))}wn.getCenter(n);let i=0;for(let a=0,o=t.count;a<o;a++)je.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(je));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let h=0,c=r.count;h<c;h++)je.fromBufferAttribute(r,h),l&&(ps.fromBufferAttribute(t,h),je.add(ps)),i=Math.max(i,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let _=0;_<n.count;_++)r[_]=new P,l[_]=new P;const h=new P,c=new P,d=new P,p=new ut,u=new ut,f=new ut,M=new P,g=new P;function m(_,x,b){h.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),d.fromBufferAttribute(n,b),p.fromBufferAttribute(a,_),u.fromBufferAttribute(a,x),f.fromBufferAttribute(a,b),c.sub(h),d.sub(h),u.sub(p),f.sub(p);const E=1/(u.x*f.y-f.x*u.y);isFinite(E)&&(M.copy(c).multiplyScalar(f.y).addScaledVector(d,-u.y).multiplyScalar(E),g.copy(d).multiplyScalar(u.x).addScaledVector(c,-f.x).multiplyScalar(E),r[_].add(M),r[x].add(M),r[b].add(M),l[_].add(g),l[x].add(g),l[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let _=0,x=y.length;_<x;++_){const b=y[_],E=b.start,N=b.count;for(let R=E,C=E+N;R<C;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const S=new P,v=new P,w=new P,A=new P;function T(_){w.fromBufferAttribute(i,_),A.copy(w);const x=r[_];S.copy(x),S.sub(w.multiplyScalar(w.dot(x))).normalize(),v.crossVectors(A,x);const E=v.dot(l[_])<0?-1:1;o.setXYZW(_,S.x,S.y,S.z,E)}for(let _=0,x=y.length;_<x;++_){const b=y[_],E=b.start,N=b.count;for(let R=E,C=E+N;R<C;R+=3)T(t.getX(R+0)),T(t.getX(R+1)),T(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const i=new P,a=new P,o=new P,r=new P,l=new P,h=new P,c=new P,d=new P;if(t)for(let p=0,u=t.count;p<u;p+=3){const f=t.getX(p+0),M=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,f),a.fromBufferAttribute(e,M),o.fromBufferAttribute(e,g),c.subVectors(o,a),d.subVectors(i,a),c.cross(d),r.fromBufferAttribute(n,f),l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,g),r.add(c),l.add(c),h.add(c),n.setXYZ(f,r.x,r.y,r.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),c.subVectors(o,a),d.subVectors(i,a),c.cross(d),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(r,l){const h=r.array,c=r.itemSize,d=r.normalized,p=new h.constructor(l.length*c);let u=0,f=0;for(let M=0,g=l.length;M<g;M++){r.isInterleavedBufferAttribute?u=l[M]*r.data.stride+r.offset:u=l[M]*c;for(let m=0;m<c;m++)p[f++]=h[u++]}return new Be(p,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],h=t(l,n);e.setAttribute(r,h)}const a=this.morphAttributes;for(const r in a){const l=[],h=a[r];for(let c=0,d=h.length;c<d;c++){const p=h[c],u=t(p,n);l.push(u)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const h=o[r];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,p=h.length;d<p;d++){const u=h[d];c.push(u.toJSON(t.data))}c.length>0&&(i[l]=c,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const a=t.morphAttributes;for(const h in a){const c=[],d=a[h];for(let p=0,u=d.length;p<u;p++)c.push(d[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let h=0,c=o.length;h<c;h++){const d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xc=new ce,Ri=new ya,Ca=new Ji,_c=new P,Ra=new P,Ia=new P,La=new P,sr=new P,Da=new P,bc=new P,Na=new P;class z extends Ne{constructor(t=new _e,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(a&&r){Da.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const c=r[l],d=a[l];c!==0&&(sr.fromBufferAttribute(d,t),o?Da.addScaledVector(sr,c):Da.addScaledVector(sr.sub(e),c))}e.add(Da)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(a),Ri.copy(t.ray).recast(t.near),!(Ca.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Ca,_c)===null||Ri.origin.distanceToSquared(_c)>(t.far-t.near)**2))&&(xc.copy(a).invert(),Ri.copy(t.ray).applyMatrix4(xc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let i;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,h=a.attributes.uv,c=a.attributes.uv1,d=a.attributes.normal,p=a.groups,u=a.drawRange;if(r!==null)if(Array.isArray(o))for(let f=0,M=p.length;f<M;f++){const g=p[f],m=o[g.materialIndex],y=Math.max(g.start,u.start),S=Math.min(r.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,w=S;v<w;v+=3){const A=r.getX(v),T=r.getX(v+1),_=r.getX(v+2);i=Fa(this,m,t,n,h,c,d,A,T,_),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const f=Math.max(0,u.start),M=Math.min(r.count,u.start+u.count);for(let g=f,m=M;g<m;g+=3){const y=r.getX(g),S=r.getX(g+1),v=r.getX(g+2);i=Fa(this,o,t,n,h,c,d,y,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,M=p.length;f<M;f++){const g=p[f],m=o[g.materialIndex],y=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,w=S;v<w;v+=3){const A=v,T=v+1,_=v+2;i=Fa(this,m,t,n,h,c,d,A,T,_),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const f=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let g=f,m=M;g<m;g+=3){const y=g,S=g+1,v=g+2;i=Fa(this,o,t,n,h,c,d,y,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function np(s,t,e,n,i,a,o,r){let l;if(t.side===nn?l=n.intersectTriangle(o,a,i,!0,r):l=n.intersectTriangle(i,a,o,t.side===Wn,r),l===null)return null;Na.copy(r),Na.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Na);return h<e.near||h>e.far?null:{distance:h,point:Na.clone(),object:s}}function Fa(s,t,e,n,i,a,o,r,l,h){s.getVertexPosition(r,Ra),s.getVertexPosition(l,Ia),s.getVertexPosition(h,La);const c=np(s,t,e,n,Ra,Ia,La,bc);if(c){const d=new P;Hn.getBarycoord(bc,Ra,Ia,La,d),i&&(c.uv=Hn.getInterpolatedAttribute(i,r,l,h,d,new ut)),a&&(c.uv1=Hn.getInterpolatedAttribute(a,r,l,h,d,new ut)),o&&(c.normal=Hn.getInterpolatedAttribute(o,r,l,h,d,new P),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const p={a:r,b:l,c:h,normal:new P,materialIndex:0};Hn.getNormal(Ra,Ia,La,p.normal),c.face=p,c.barycoord=d}return c}class jt extends _e{constructor(t=1,e=1,n=1,i=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:o};const r=this;i=Math.floor(i),a=Math.floor(a),o=Math.floor(o);const l=[],h=[],c=[],d=[];let p=0,u=0;f("z","y","x",-1,-1,n,e,t,o,a,0),f("z","y","x",1,-1,n,e,-t,o,a,1),f("x","z","y",1,1,t,n,e,i,o,2),f("x","z","y",1,-1,t,n,-e,i,o,3),f("x","y","z",1,-1,t,e,n,i,a,4),f("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new ae(h,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(d,2));function f(M,g,m,y,S,v,w,A,T,_,x){const b=v/T,E=w/_,N=v/2,R=w/2,C=A/2,L=T+1,O=_+1;let H=0,B=0;const G=new P;for(let X=0;X<O;X++){const nt=X*E-R;for(let dt=0;dt<L;dt++){const Mt=dt*b-N;G[M]=Mt*y,G[g]=nt*S,G[m]=C,h.push(G.x,G.y,G.z),G[M]=0,G[g]=0,G[m]=A>0?1:-1,c.push(G.x,G.y,G.z),d.push(dt/T),d.push(1-X/_),H+=1}}for(let X=0;X<_;X++)for(let nt=0;nt<T;nt++){const dt=p+nt+L*X,Mt=p+nt+L*(X+1),k=p+(nt+1)+L*(X+1),V=p+(nt+1)+L*X;l.push(dt,Mt,V),l.push(Mt,k,V),B+=6}r.addGroup(u,B,x),u+=B,p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function un(s){const t={};for(let e=0;e<s.length;e++){const n=Fs(s[e]);for(const i in n)t[i]=n[i]}return t}function ip(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function id(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const sp={clone:Fs,merge:un};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class sd extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new P,Sc=new ut,wc=new ut;class cn extends sd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Sc,wc),e.subVectors(wc,Sc)}setViewOffset(t,e,n,i,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(aa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;a+=o.offsetX*i/l,e-=o.offsetY*n/h,i*=o.width/l,n*=o.height/h}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fs=-90,ms=1;class rp extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(fs,ms,t,e);i.layers=this.layers,this.add(i);const a=new cn(fs,ms,t,e);a.layers=this.layers,this.add(a);const o=new cn(fs,ms,t,e);o.layers=this.layers,this.add(o);const r=new cn(fs,ms,t,e);r.layers=this.layers,this.add(r);const l=new cn(fs,ms,t,e);l.layers=this.layers,this.add(l);const h=new cn(fs,ms,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,o,r,l]=e;for(const h of e)this.remove(h);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,h,c]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(d,p,u),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class ad extends sn{constructor(t,e,n,i,a,o,r,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,i,a,o,r,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lp extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ad(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),a=new en({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:bi});a.uniforms.tEquirect.value=e;const o=new z(i,a),r=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Yn),new rp(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(a)}}class Bl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new Bl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ho extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cp extends sn{constructor(t=null,e=1,n=1,i,a,o,r,l,h=An,c=An,d,p){super(null,o,r,l,h,c,i,a,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ec extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new ce,Ac=new ce,Ua=[],Tc=new Zi,hp=new ce,Ws=new z,Vs=new Ji;class dp extends z{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ec(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Tc.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Tc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Vs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,o=t*a+1;for(let r=0;r<n.length;r++)n[r]=i[o+r]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,gs),Ac.multiplyMatrices(n,gs),Ws.matrixWorld=Ac,Ws.raycast(t,Ua);for(let o=0,r=Ua.length;o<r;o++){const l=Ua[o];l.instanceId=a,l.object=this,e.push(l)}Ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new cp(new Float32Array(i*this.count),i,this.count,Dl,jn));const a=this.morphTexture.source.data.data;let o=0;for(let h=0;h<n.length;h++)o+=n[h];const r=this.geometry.morphTargetsRelative?1:1-o,l=i*t;a[l]=r,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ar=new P,up=new P,pp=new ne;class yi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ar.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ar),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pp.getNormalMatrix(t),i=this.coplanarPoint(ar).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new Ji,Oa=new P;class zl{constructor(t=new yi,e=new yi,n=new yi,i=new yi,a=new yi,o=new yi){this.planes=[t,e,n,i,a,o]}set(t,e,n,i,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){const n=this.planes,i=t.elements,a=i[0],o=i[1],r=i[2],l=i[3],h=i[4],c=i[5],d=i[6],p=i[7],u=i[8],f=i[9],M=i[10],g=i[11],m=i[12],y=i[13],S=i[14],v=i[15];if(n[0].setComponents(l-a,p-h,g-u,v-m).normalize(),n[1].setComponents(l+a,p+h,g+u,v+m).normalize(),n[2].setComponents(l+o,p+c,g+f,v+y).normalize(),n[3].setComponents(l-o,p-c,g-f,v-y).normalize(),n[4].setComponents(l-r,p-d,g-M,v-S).normalize(),e===si)n[5].setComponents(l+r,p+d,g+M,v+S).normalize();else if(e===Mo)n[5].setComponents(r,d,M,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Oa.x=i.normal.x>0?t.max.x:t.min.x,Oa.y=i.normal.y>0?t.max.y:t.min.y,Oa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wi extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xo=new P,_o=new P,Pc=new ce,Ks=new ya,ka=new Ji,or=new P,Cc=new P;class En extends Ne{constructor(t=new _e,e=new wi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)xo.fromBufferAttribute(e,i-1),_o.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=xo.distanceTo(_o);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(i),ka.radius+=a,t.ray.intersectsSphere(ka)===!1)return;Pc.copy(i).invert(),Ks.copy(t.ray).applyMatrix4(Pc);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,h=this.isLineSegments?2:1,c=n.index,p=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let M=u,g=f-1;M<g;M+=h){const m=c.getX(M),y=c.getX(M+1),S=Ba(this,t,Ks,l,m,y);S&&e.push(S)}if(this.isLineLoop){const M=c.getX(f-1),g=c.getX(u),m=Ba(this,t,Ks,l,M,g);m&&e.push(m)}}else{const u=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let M=u,g=f-1;M<g;M+=h){const m=Ba(this,t,Ks,l,M,M+1);m&&e.push(m)}if(this.isLineLoop){const M=Ba(this,t,Ks,l,f-1,u);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Ba(s,t,e,n,i,a){const o=s.geometry.attributes.position;if(xo.fromBufferAttribute(o,i),_o.fromBufferAttribute(o,a),e.distanceSqToSegment(xo,_o,or,Cc)>n)return;or.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(or);if(!(l<t.near||l>t.far))return{distance:l,point:Cc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Rc=new P,Ic=new P;class od extends En{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)Rc.fromBufferAttribute(e,i),Ic.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rc.distanceTo(Ic);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fp extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lc=new ce,yl=new ya,za=new Ji,Ha=new P;class mp extends Ne{constructor(t=new _e,e=new fp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(i),za.radius+=a,t.ray.intersectsSphere(za)===!1)return;Lc.copy(i).invert(),yl.copy(t.ray).applyMatrix4(Lc);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let f=p,M=u;f<M;f++){const g=h.getX(f);Ha.fromBufferAttribute(d,g),Dc(Ha,g,l,i,t,e,this)}}else{const p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let f=p,M=u;f<M;f++)Ha.fromBufferAttribute(d,f),Dc(Ha,f,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=i.length;a<o;a++){const r=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Dc(s,t,e,n,i,a,o){const r=yl.distanceSqToPoint(s);if(r<e){const l=new P;yl.closestPointToPoint(s,l),l.applyMatrix4(n);const h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;a.push({distance:h,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Zt extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}class zn extends sn{constructor(t,e,n,i,a,o,r,l,h){super(t,e,n,i,a,o,r,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rd extends sn{constructor(t,e,n,i,a,o,r,l,h,c=Ts){if(c!==Ts&&c!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Ts&&(n=Xi),n===void 0&&c===Ds&&(n=Ls),super(null,i,a,o,r,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const a=n.length;let o;e?o=e:o=t*n[a-1];let r=0,l=a-1,h;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),h=n[i]-o,h<0)r=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(a-1);const c=n[i],p=n[i+1]-c,u=(o-c)/p;return(i+u)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const o=this.getPoint(i),r=this.getPoint(a),l=e||(o.isVector2?new ut:new P);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],a=[],o=[],r=new P,l=new ce;for(let u=0;u<=t;u++){const f=u/t;i[u]=this.getTangentAt(f,new P)}a[0]=new P,o[0]=new P;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),p<=h&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],r),o[0].crossVectors(i[0],a[0]);for(let u=1;u<=t;u++){if(a[u]=a[u-1].clone(),o[u]=o[u-1].clone(),r.crossVectors(i[u-1],i[u]),r.length()>Number.EPSILON){r.normalize();const f=Math.acos(ie(i[u-1].dot(i[u]),-1,1));a[u].applyMatrix4(l.makeRotationAxis(r,f))}o[u].crossVectors(i[u],a[u])}if(e===!0){let u=Math.acos(ie(a[0].dot(a[t]),-1,1));u/=t,i[0].dot(r.crossVectors(a[0],a[t]))>0&&(u=-u);for(let f=1;f<=t;f++)a[f].applyMatrix4(l.makeRotationAxis(i[f],u*f)),o[f].crossVectors(i[f],a[f])}return{tangents:i,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hl extends Qn{constructor(t=0,e=0,n=1,i=1,a=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new ut){const n=e,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(o?a=0:a=i),this.aClockwise===!0&&!o&&(a===i?a=-i:a=a-i);const r=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(r),h=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=h-this.aY;l=p*c-u*d+this.aX,h=p*d+u*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gp extends Hl{constructor(t,e,n,i,a,o){super(t,e,n,n,i,a,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Gl(){let s=0,t=0,e=0,n=0;function i(a,o,r,l){s=a,t=r,e=-3*a+3*o-2*r-l,n=2*a-2*o+r+l}return{initCatmullRom:function(a,o,r,l,h){i(o,r,h*(r-a),h*(l-o))},initNonuniformCatmullRom:function(a,o,r,l,h,c,d){let p=(o-a)/h-(r-a)/(h+c)+(r-o)/c,u=(r-o)/c-(l-o)/(c+d)+(l-r)/d;p*=c,u*=c,i(o,r,p,u)},calc:function(a){const o=a*a,r=o*a;return s+t*a+e*o+n*r}}}const Ga=new P,rr=new Gl,lr=new Gl,cr=new Gl;class vp extends Qn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,a=i.length,o=(a-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let h,c;this.closed||r>0?h=i[(r-1)%a]:(Ga.subVectors(i[0],i[1]).add(i[0]),h=Ga);const d=i[r%a],p=i[(r+1)%a];if(this.closed||r+2<a?c=i[(r+2)%a]:(Ga.subVectors(i[a-1],i[a-2]).add(i[a-1]),c=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let f=Math.pow(h.distanceToSquared(d),u),M=Math.pow(d.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(c),u);M<1e-4&&(M=1),f<1e-4&&(f=M),g<1e-4&&(g=M),rr.initNonuniformCatmullRom(h.x,d.x,p.x,c.x,f,M,g),lr.initNonuniformCatmullRom(h.y,d.y,p.y,c.y,f,M,g),cr.initNonuniformCatmullRom(h.z,d.z,p.z,c.z,f,M,g)}else this.curveType==="catmullrom"&&(rr.initCatmullRom(h.x,d.x,p.x,c.x,this.tension),lr.initCatmullRom(h.y,d.y,p.y,c.y,this.tension),cr.initCatmullRom(h.z,d.z,p.z,c.z,this.tension));return n.set(rr.calc(l),lr.calc(l),cr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nc(s,t,e,n,i){const a=(n-t)*.5,o=(i-e)*.5,r=s*s,l=s*r;return(2*e-2*n+a+o)*l+(-3*e+3*n-2*a-o)*r+a*s+e}function yp(s,t){const e=1-s;return e*e*t}function Mp(s,t){return 2*(1-s)*s*t}function xp(s,t){return s*s*t}function ra(s,t,e,n){return yp(s,t)+Mp(s,e)+xp(s,n)}function _p(s,t){const e=1-s;return e*e*e*t}function bp(s,t){const e=1-s;return 3*e*e*s*t}function Sp(s,t){return 3*(1-s)*s*s*t}function wp(s,t){return s*s*s*t}function la(s,t,e,n,i){return _p(s,t)+bp(s,e)+Sp(s,n)+wp(s,i)}class ld extends Qn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){const n=e,i=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(la(t,i.x,a.x,o.x,r.x),la(t,i.y,a.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ep extends Qn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(la(t,i.x,a.x,o.x,r.x),la(t,i.y,a.y,o.y,r.y),la(t,i.z,a.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cd extends Qn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ap extends Qn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hd extends Qn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,i=this.v0,a=this.v1,o=this.v2;return n.set(ra(t,i.x,a.x,o.x),ra(t,i.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tp extends Qn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,a=this.v1,o=this.v2;return n.set(ra(t,i.x,a.x,o.x),ra(t,i.y,a.y,o.y),ra(t,i.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dd extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,i=this.points,a=(i.length-1)*t,o=Math.floor(a),r=a-o,l=i[o===0?o:o-1],h=i[o],c=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Nc(r,l.x,h.x,c.x,d.x),Nc(r,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var Ml=Object.freeze({__proto__:null,ArcCurve:gp,CatmullRomCurve3:vp,CubicBezierCurve:ld,CubicBezierCurve3:Ep,EllipseCurve:Hl,LineCurve:cd,LineCurve3:Ap,QuadraticBezierCurve:hd,QuadraticBezierCurve3:Tp,SplineCurve:dd});class Pp extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const o=i[a]-n,r=this.curves[a],l=r.getLength(),h=l===0?0:1-o/l;return r.getPointAt(h,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const o=a[i],r=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(r);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ml[i.type]().fromJSON(i))}return this}}class Fc extends Pp{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new cd(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const a=new hd(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,a,o){const r=new ld(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(a,o));return this.curves.push(r),this.currentPoint.set(a,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new dd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,a,o){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,n,i,a,o),this}absarc(t,e,n,i,a,o){return this.absellipse(t,e,n,n,i,a,o),this}ellipse(t,e,n,i,a,o,r,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,a,o,r,l),this}absellipse(t,e,n,i,a,o,r,l){const h=new Hl(t,e,n,i,a,o,r,l);if(this.curves.length>0){const d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bo extends _e{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ie(i,0,Math.PI*2);const a=[],o=[],r=[],l=[],h=[],c=1/e,d=new P,p=new ut,u=new P,f=new P,M=new P;let g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-g,u.z=m*0,M.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-g,u.z=m*0,f.copy(u),u.x+=M.x,u.y+=M.y,u.z+=M.z,u.normalize(),l.push(u.x,u.y,u.z),M.copy(f)}for(let y=0;y<=e;y++){const S=n+y*c*i,v=Math.sin(S),w=Math.cos(S);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*v,d.y=t[A].y,d.z=t[A].x*w,o.push(d.x,d.y,d.z),p.x=y/e,p.y=A/(t.length-1),r.push(p.x,p.y);const T=l[3*A+0]*v,_=l[3*A+1],x=l[3*A+0]*w;h.push(T,_,x)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){const v=S+y*t.length,w=v,A=v+t.length,T=v+t.length+1,_=v+1;a.push(w,A,_),a.push(T,_,A)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(r,2)),this.setAttribute("normal",new ae(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.points,t.segments,t.phiStart,t.phiLength)}}class Wl extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],o=[],r=[],l=[],h=new P,c=new ut;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const u=n+d/e*i;h.x=t*Math.cos(u),h.y=t*Math.sin(u),o.push(h.x,h.y,h.z),r.push(0,0,1),c.x=(o[p]/t+1)/2,c.y=(o[p+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class mt extends _e{constructor(t=1,e=1,n=1,i=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const h=this;i=Math.floor(i),a=Math.floor(a);const c=[],d=[],p=[],u=[];let f=0;const M=[],g=n/2;let m=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(u,2));function y(){const v=new P,w=new P;let A=0;const T=(e-t)/n;for(let _=0;_<=a;_++){const x=[],b=_/a,E=b*(e-t)+t;for(let N=0;N<=i;N++){const R=N/i,C=R*l+r,L=Math.sin(C),O=Math.cos(C);w.x=E*L,w.y=-b*n+g,w.z=E*O,d.push(w.x,w.y,w.z),v.set(L,T,O).normalize(),p.push(v.x,v.y,v.z),u.push(R,1-b),x.push(f++)}M.push(x)}for(let _=0;_<i;_++)for(let x=0;x<a;x++){const b=M[x][_],E=M[x+1][_],N=M[x+1][_+1],R=M[x][_+1];(t>0||x!==0)&&(c.push(b,E,R),A+=3),(e>0||x!==a-1)&&(c.push(E,N,R),A+=3)}h.addGroup(m,A,0),m+=A}function S(v){const w=f,A=new ut,T=new P;let _=0;const x=v===!0?t:e,b=v===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,g*b,0),p.push(0,b,0),u.push(.5,.5),f++;const E=f;for(let N=0;N<=i;N++){const C=N/i*l+r,L=Math.cos(C),O=Math.sin(C);T.x=x*O,T.y=g*b,T.z=x*L,d.push(T.x,T.y,T.z),p.push(0,b,0),A.x=L*.5+.5,A.y=O*.5*b+.5,u.push(A.x,A.y),f++}for(let N=0;N<i;N++){const R=w+N,C=E+N;v===!0?c.push(C,C+1,R):c.push(C+1,C,R),_+=3}h.addGroup(m,_,v===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vl extends mt{constructor(t=1,e=1,n=32,i=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,n,i,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new Vl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Do extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const a=[],o=[];r(i),h(n),c(),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(a.slice(),3)),this.setAttribute("uv",new ae(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const S=new P,v=new P,w=new P;for(let A=0;A<e.length;A+=3)u(e[A+0],S),u(e[A+1],v),u(e[A+2],w),l(S,v,w,y)}function l(y,S,v,w){const A=w+1,T=[];for(let _=0;_<=A;_++){T[_]=[];const x=y.clone().lerp(v,_/A),b=S.clone().lerp(v,_/A),E=A-_;for(let N=0;N<=E;N++)N===0&&_===A?T[_][N]=x:T[_][N]=x.clone().lerp(b,N/E)}for(let _=0;_<A;_++)for(let x=0;x<2*(A-_)-1;x++){const b=Math.floor(x/2);x%2===0?(p(T[_][b+1]),p(T[_+1][b]),p(T[_][b])):(p(T[_][b+1]),p(T[_+1][b+1]),p(T[_+1][b]))}}function h(y){const S=new P;for(let v=0;v<a.length;v+=3)S.x=a[v+0],S.y=a[v+1],S.z=a[v+2],S.normalize().multiplyScalar(y),a[v+0]=S.x,a[v+1]=S.y,a[v+2]=S.z}function c(){const y=new P;for(let S=0;S<a.length;S+=3){y.x=a[S+0],y.y=a[S+1],y.z=a[S+2];const v=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(v,1-w)}f(),d()}function d(){for(let y=0;y<o.length;y+=6){const S=o[y+0],v=o[y+2],w=o[y+4],A=Math.max(S,v,w),T=Math.min(S,v,w);A>.9&&T<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function p(y){a.push(y.x,y.y,y.z)}function u(y,S){const v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function f(){const y=new P,S=new P,v=new P,w=new P,A=new ut,T=new ut,_=new ut;for(let x=0,b=0;x<a.length;x+=9,b+=6){y.set(a[x+0],a[x+1],a[x+2]),S.set(a[x+3],a[x+4],a[x+5]),v.set(a[x+6],a[x+7],a[x+8]),A.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),_.set(o[b+4],o[b+5]),w.copy(y).add(S).add(v).divideScalar(3);const E=g(w);M(A,b+0,y,E),M(T,b+2,S,E),M(_,b+4,v,E)}}function M(y,S,v,w){w<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.vertices,t.indices,t.radius,t.details)}}class Kl extends Do{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Kl(t.radius,t.detail)}}class Xl extends Fc{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Fc().fromJSON(i))}return this}}const Cp={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let a=ud(s,0,i,e,!0);const o=[];if(!a||a.next===a.prev)return o;let r,l,h,c,d,p,u;if(n&&(a=Np(s,t,a,e)),s.length>80*e){r=h=s[0],l=c=s[1];for(let f=e;f<i;f+=e)d=s[f],p=s[f+1],d<r&&(r=d),p<l&&(l=p),d>h&&(h=d),p>c&&(c=p);u=Math.max(h-r,c-l),u=u!==0?32767/u:0}return pa(a,o,e,r,l,u,0),o}};function ud(s,t,e,n,i){let a,o;if(i===Kp(s,t,e,n)>0)for(a=t;a<e;a+=n)o=Uc(a,s[a],s[a+1],o);else for(a=e-n;a>=t;a-=n)o=Uc(a,s[a],s[a+1],o);return o&&No(o,o.next)&&(ma(o),o=o.next),o}function $i(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(No(e,e.next)||Ue(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(s,t,e,n,i,a,o){if(!s)return;!o&&a&&Bp(s,n,i,a);let r=s,l,h;for(;s.prev!==s.next;){if(l=s.prev,h=s.next,a?Ip(s,n,i,a):Rp(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),ma(s),s=h.next,r=h.next;continue}if(s=h,s===r){o?o===1?(s=Lp($i(s),t,e),pa(s,t,e,n,i,a,2)):o===2&&Dp(s,t,e,n,i,a):pa($i(s),t,e,n,i,a,1);break}}}function Rp(s){const t=s.prev,e=s,n=s.next;if(Ue(t,e,n)>=0)return!1;const i=t.x,a=e.x,o=n.x,r=t.y,l=e.y,h=n.y,c=i<a?i<o?i:o:a<o?a:o,d=r<l?r<h?r:h:l<h?l:h,p=i>a?i>o?i:o:a>o?a:o,u=r>l?r>h?r:h:l>h?l:h;let f=n.next;for(;f!==t;){if(f.x>=c&&f.x<=p&&f.y>=d&&f.y<=u&&bs(i,r,a,l,o,h,f.x,f.y)&&Ue(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Ip(s,t,e,n){const i=s.prev,a=s,o=s.next;if(Ue(i,a,o)>=0)return!1;const r=i.x,l=a.x,h=o.x,c=i.y,d=a.y,p=o.y,u=r<l?r<h?r:h:l<h?l:h,f=c<d?c<p?c:p:d<p?d:p,M=r>l?r>h?r:h:l>h?l:h,g=c>d?c>p?c:p:d>p?d:p,m=xl(u,f,t,e,n),y=xl(M,g,t,e,n);let S=s.prevZ,v=s.nextZ;for(;S&&S.z>=m&&v&&v.z<=y;){if(S.x>=u&&S.x<=M&&S.y>=f&&S.y<=g&&S!==i&&S!==o&&bs(r,c,l,d,h,p,S.x,S.y)&&Ue(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=M&&v.y>=f&&v.y<=g&&v!==i&&v!==o&&bs(r,c,l,d,h,p,v.x,v.y)&&Ue(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=m;){if(S.x>=u&&S.x<=M&&S.y>=f&&S.y<=g&&S!==i&&S!==o&&bs(r,c,l,d,h,p,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=M&&v.y>=f&&v.y<=g&&v!==i&&v!==o&&bs(r,c,l,d,h,p,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lp(s,t,e){let n=s;do{const i=n.prev,a=n.next.next;!No(i,a)&&pd(i,n,n.next,a)&&fa(i,a)&&fa(a,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(a.i/e|0),ma(n),ma(n.next),n=s=a),n=n.next}while(n!==s);return $i(n)}function Dp(s,t,e,n,i,a){let o=s;do{let r=o.next.next;for(;r!==o.prev;){if(o.i!==r.i&&Gp(o,r)){let l=fd(o,r);o=$i(o,o.next),l=$i(l,l.next),pa(o,t,e,n,i,a,0),pa(l,t,e,n,i,a,0);return}r=r.next}o=o.next}while(o!==s)}function Np(s,t,e,n){const i=[];let a,o,r,l,h;for(a=0,o=t.length;a<o;a++)r=t[a]*n,l=a<o-1?t[a+1]*n:s.length,h=ud(s,r,l,n,!1),h===h.next&&(h.steiner=!0),i.push(Hp(h));for(i.sort(Fp),a=0;a<i.length;a++)e=Up(i[a],e);return e}function Fp(s,t){return s.x-t.x}function Up(s,t){const e=Op(s,t);if(!e)return t;const n=fd(e,s);return $i(n,n.next),$i(e,e.next)}function Op(s,t){let e=t,n=-1/0,i;const a=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=a&&p>n&&(n=p,i=e.x<e.next.x?e:e.next,p===a))return i}e=e.next}while(e!==t);if(!i)return null;const r=i,l=i.x,h=i.y;let c=1/0,d;e=i;do a>=e.x&&e.x>=l&&a!==e.x&&bs(o<h?a:n,o,l,h,o<h?n:a,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(a-e.x),fa(e,s)&&(d<c||d===c&&(e.x>i.x||e.x===i.x&&kp(i,e)))&&(i=e,c=d)),e=e.next;while(e!==r);return i}function kp(s,t){return Ue(s.prev,s,t.prev)<0&&Ue(t.next,s,s.next)<0}function Bp(s,t,e,n){let i=s;do i.z===0&&(i.z=xl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,zp(i)}function zp(s){let t,e,n,i,a,o,r,l,h=1;do{for(e=s,s=null,a=null,o=0;e;){for(o++,n=e,r=0,t=0;t<h&&(r++,n=n.nextZ,!!n);t++);for(l=h;r>0||l>0&&n;)r!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,r--):(i=n,n=n.nextZ,l--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;e=n}a.nextZ=null,h*=2}while(o>1);return s}function xl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Hp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function bs(s,t,e,n,i,a,o,r){return(i-o)*(t-r)>=(s-o)*(a-r)&&(s-o)*(n-r)>=(e-o)*(t-r)&&(e-o)*(a-r)>=(i-o)*(n-r)}function Gp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Wp(s,t)&&(fa(s,t)&&fa(t,s)&&Vp(s,t)&&(Ue(s.prev,s,t.prev)||Ue(s,t.prev,t))||No(s,t)&&Ue(s.prev,s,s.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function No(s,t){return s.x===t.x&&s.y===t.y}function pd(s,t,e,n){const i=Va(Ue(s,t,e)),a=Va(Ue(s,t,n)),o=Va(Ue(e,n,s)),r=Va(Ue(e,n,t));return!!(i!==a&&o!==r||i===0&&Wa(s,e,t)||a===0&&Wa(s,n,t)||o===0&&Wa(e,s,n)||r===0&&Wa(e,t,n))}function Wa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Va(s){return s>0?1:s<0?-1:0}function Wp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&pd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function fa(s,t){return Ue(s.prev,s,s.next)<0?Ue(s,t,s.next)>=0&&Ue(s,s.prev,t)>=0:Ue(s,t,s.prev)<0||Ue(s,s.next,t)<0}function Vp(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,a=(s.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&i<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function fd(s,t){const e=new _l(s.i,s.x,s.y),n=new _l(t.i,t.x,t.y),i=s.next,a=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function Uc(s,t,e,n){const i=new _l(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _l(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Kp(s,t,e,n){let i=0;for(let a=t,o=e-n;a<e;a+=n)i+=(s[o]-s[a])*(s[a+1]+s[o+1]),o=a;return i}class Ei{static area(t){const e=t.length;let n=0;for(let i=e-1,a=0;a<e;i=a++)n+=t[i].x*t[a].y-t[a].x*t[i].y;return n*.5}static isClockWise(t){return Ei.area(t)<0}static triangulateShape(t,e){const n=[],i=[],a=[];Oc(t),kc(n,t);let o=t.length;e.forEach(Oc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,kc(n,e[l]);const r=Cp.triangulate(n,i);for(let l=0;l<r.length;l+=3)a.push(r.slice(l,l+3));return a}}function Oc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function kc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ql extends _e{constructor(t=new Xl([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],a=[];for(let r=0,l=t.length;r<l;r++){const h=t[r];o(h)}this.setAttribute("position",new ae(i,3)),this.setAttribute("uv",new ae(a,2)),this.computeVertexNormals();function o(r){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Xp;let S,v=!1,w,A,T,_;m&&(S=m.getSpacedPoints(c),v=!0,p=!1,w=m.computeFrenetFrames(c,!1),A=new P,T=new P,_=new P),p||(g=0,u=0,f=0,M=0);const x=r.extractPoints(h);let b=x.shape;const E=x.holes;if(!Ei.isClockWise(b)){b=b.reverse();for(let j=0,J=E.length;j<J;j++){const F=E[j];Ei.isClockWise(F)&&(E[j]=F.reverse())}}const R=Ei.triangulateShape(b,E),C=b;for(let j=0,J=E.length;j<J;j++){const F=E[j];b=b.concat(F)}function L(j,J,F){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(J,F)}const O=b.length,H=R.length;function B(j,J,F){let ct,rt,pt;const ot=j.x-J.x,ft=j.y-J.y,At=F.x-j.x,U=F.y-j.y,I=ot*ot+ft*ft,$=ot*U-ft*At;if(Math.abs($)>Number.EPSILON){const it=Math.sqrt(I),lt=Math.sqrt(At*At+U*U),at=J.x-ft/it,Ut=J.y+ot/it,xt=F.x-U/lt,Pt=F.y+At/lt,qt=((xt-at)*U-(Pt-Ut)*At)/(ot*U-ft*At);ct=at+ot*qt-j.x,rt=Ut+ft*qt-j.y;const vt=ct*ct+rt*rt;if(vt<=2)return new ut(ct,rt);pt=Math.sqrt(vt/2)}else{let it=!1;ot>Number.EPSILON?At>Number.EPSILON&&(it=!0):ot<-Number.EPSILON?At<-Number.EPSILON&&(it=!0):Math.sign(ft)===Math.sign(U)&&(it=!0),it?(ct=-ft,rt=ot,pt=Math.sqrt(I)):(ct=ot,rt=ft,pt=Math.sqrt(I/2))}return new ut(ct/pt,rt/pt)}const G=[];for(let j=0,J=C.length,F=J-1,ct=j+1;j<J;j++,F++,ct++)F===J&&(F=0),ct===J&&(ct=0),G[j]=B(C[j],C[F],C[ct]);const X=[];let nt,dt=G.concat();for(let j=0,J=E.length;j<J;j++){const F=E[j];nt=[];for(let ct=0,rt=F.length,pt=rt-1,ot=ct+1;ct<rt;ct++,pt++,ot++)pt===rt&&(pt=0),ot===rt&&(ot=0),nt[ct]=B(F[ct],F[pt],F[ot]);X.push(nt),dt=dt.concat(nt)}for(let j=0;j<g;j++){const J=j/g,F=u*Math.cos(J*Math.PI/2),ct=f*Math.sin(J*Math.PI/2)+M;for(let rt=0,pt=C.length;rt<pt;rt++){const ot=L(C[rt],G[rt],ct);Z(ot.x,ot.y,-F)}for(let rt=0,pt=E.length;rt<pt;rt++){const ot=E[rt];nt=X[rt];for(let ft=0,At=ot.length;ft<At;ft++){const U=L(ot[ft],nt[ft],ct);Z(U.x,U.y,-F)}}}const Mt=f+M;for(let j=0;j<O;j++){const J=p?L(b[j],dt[j],Mt):b[j];v?(T.copy(w.normals[0]).multiplyScalar(J.x),A.copy(w.binormals[0]).multiplyScalar(J.y),_.copy(S[0]).add(T).add(A),Z(_.x,_.y,_.z)):Z(J.x,J.y,0)}for(let j=1;j<=c;j++)for(let J=0;J<O;J++){const F=p?L(b[J],dt[J],Mt):b[J];v?(T.copy(w.normals[j]).multiplyScalar(F.x),A.copy(w.binormals[j]).multiplyScalar(F.y),_.copy(S[j]).add(T).add(A),Z(_.x,_.y,_.z)):Z(F.x,F.y,d/c*j)}for(let j=g-1;j>=0;j--){const J=j/g,F=u*Math.cos(J*Math.PI/2),ct=f*Math.sin(J*Math.PI/2)+M;for(let rt=0,pt=C.length;rt<pt;rt++){const ot=L(C[rt],G[rt],ct);Z(ot.x,ot.y,d+F)}for(let rt=0,pt=E.length;rt<pt;rt++){const ot=E[rt];nt=X[rt];for(let ft=0,At=ot.length;ft<At;ft++){const U=L(ot[ft],nt[ft],ct);v?Z(U.x,U.y+S[c-1].y,S[c-1].x+F):Z(U.x,U.y,d+F)}}}k(),V();function k(){const j=i.length/3;if(p){let J=0,F=O*J;for(let ct=0;ct<H;ct++){const rt=R[ct];gt(rt[2]+F,rt[1]+F,rt[0]+F)}J=c+g*2,F=O*J;for(let ct=0;ct<H;ct++){const rt=R[ct];gt(rt[0]+F,rt[1]+F,rt[2]+F)}}else{for(let J=0;J<H;J++){const F=R[J];gt(F[2],F[1],F[0])}for(let J=0;J<H;J++){const F=R[J];gt(F[0]+O*c,F[1]+O*c,F[2]+O*c)}}n.addGroup(j,i.length/3-j,0)}function V(){const j=i.length/3;let J=0;Y(C,J),J+=C.length;for(let F=0,ct=E.length;F<ct;F++){const rt=E[F];Y(rt,J),J+=rt.length}n.addGroup(j,i.length/3-j,1)}function Y(j,J){let F=j.length;for(;--F>=0;){const ct=F;let rt=F-1;rt<0&&(rt=j.length-1);for(let pt=0,ot=c+g*2;pt<ot;pt++){const ft=O*pt,At=O*(pt+1),U=J+ct+ft,I=J+rt+ft,$=J+rt+At,it=J+ct+At;yt(U,I,$,it)}}}function Z(j,J,F){l.push(j),l.push(J),l.push(F)}function gt(j,J,F){St(j),St(J),St(F);const ct=i.length/3,rt=y.generateTopUV(n,i,ct-3,ct-2,ct-1);It(rt[0]),It(rt[1]),It(rt[2])}function yt(j,J,F,ct){St(j),St(J),St(ct),St(J),St(F),St(ct);const rt=i.length/3,pt=y.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);It(pt[0]),It(pt[1]),It(pt[3]),It(pt[1]),It(pt[2]),It(pt[3])}function St(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function It(j){a.push(j.x),a.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qp(e,n,t)}static fromJSON(t,e){const n=[];for(let a=0,o=t.shapes.length;a<o;a++){const r=e[t.shapes[a]];n.push(r)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ml[i.type]().fromJSON(i)),new ql(n,t.options)}}const Xp={generateTopUV:function(s,t,e,n,i){const a=t[e*3],o=t[e*3+1],r=t[n*3],l=t[n*3+1],h=t[i*3],c=t[i*3+1];return[new ut(a,o),new ut(r,l),new ut(h,c)]},generateSideWallUV:function(s,t,e,n,i,a){const o=t[e*3],r=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],d=t[n*3+2],p=t[i*3],u=t[i*3+1],f=t[i*3+2],M=t[a*3],g=t[a*3+1],m=t[a*3+2];return Math.abs(r-c)<Math.abs(o-h)?[new ut(o,1-l),new ut(h,1-d),new ut(p,1-f),new ut(M,1-m)]:[new ut(r,1-l),new ut(c,1-d),new ut(u,1-f),new ut(g,1-m)]}};function qp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const a=s[n];e.shapes.push(a.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class _i extends Do{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _i(t.radius,t.detail)}}class ts extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(i),h=r+1,c=l+1,d=t/r,p=e/l,u=[],f=[],M=[],g=[];for(let m=0;m<c;m++){const y=m*p-o;for(let S=0;S<h;S++){const v=S*d-a;f.push(v,-y,0),M.push(0,0,1),g.push(S/r),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<r;y++){const S=y+h*m,v=y+h*(m+1),w=y+1+h*(m+1),A=y+1+h*m;u.push(S,v,A),u.push(v,w,A)}this.setIndex(u),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ts(t.width,t.height,t.widthSegments,t.heightSegments)}}class Fo extends _e{constructor(t=.5,e=1,n=32,i=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const r=[],l=[],h=[],c=[];let d=t;const p=(e-t)/i,u=new P,f=new ut;for(let M=0;M<=i;M++){for(let g=0;g<=n;g++){const m=a+g/n*o;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),h.push(0,0,1),f.x=(u.x/e+1)/2,f.y=(u.y/e+1)/2,c.push(f.x,f.y)}d+=p}for(let M=0;M<i;M++){const g=M*(n+1);for(let m=0;m<n;m++){const y=m+g,S=y,v=y+n+1,w=y+n+2,A=y+1;r.push(S,v,A),r.push(v,w,A)}}this.setIndex(r),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $l extends _e{constructor(t=new Xl([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],a=[],o=[];let r=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(r,l,c),r+=l,l=0;this.setIndex(n),this.setAttribute("position",new ae(i,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(o,2));function h(c){const d=i.length/3,p=c.extractPoints(e);let u=p.shape;const f=p.holes;Ei.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=f.length;g<m;g++){const y=f[g];Ei.isClockWise(y)===!0&&(f[g]=y.reverse())}const M=Ei.triangulateShape(u,f);for(let g=0,m=f.length;g<m;g++){const y=f[g];u=u.concat(y)}for(let g=0,m=u.length;g<m;g++){const y=u[g];i.push(y.x,y.y,0),a.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=M.length;g<m;g++){const y=M[g],S=y[0]+d,v=y[1]+d,w=y[2]+d;n.push(S,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return $p(e,t)}static fromJSON(t,e){const n=[];for(let i=0,a=t.shapes.length;i<a;i++){const o=e[t.shapes[i]];n.push(o)}return new $l(n,t.curveSegments)}}function $p(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Ae extends _e{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let h=0;const c=[],d=new P,p=new P,u=[],f=[],M=[],g=[];for(let m=0;m<=n;m++){const y=[],S=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const A=w/e;d.x=-t*Math.cos(i+A*a)*Math.sin(o+S*r),d.y=t*Math.cos(o+S*r),d.z=t*Math.sin(i+A*a)*Math.sin(o+S*r),f.push(d.x,d.y,d.z),p.copy(d).normalize(),M.push(p.x,p.y,p.z),g.push(A+v,1-S),y.push(h++)}c.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const S=c[m][y+1],v=c[m][y],w=c[m+1][y],A=c[m+1][y+1];(m!==0||o>0)&&u.push(S,v,A),(m!==n-1||l<Math.PI)&&u.push(v,w,A)}this.setIndex(u),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fe extends _e{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const o=[],r=[],l=[],h=[],c=new P,d=new P,p=new P;for(let u=0;u<=n;u++)for(let f=0;f<=i;f++){const M=f/i*a,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(M),d.y=(t+e*Math.cos(g))*Math.sin(M),d.z=e*Math.sin(g),r.push(d.x,d.y,d.z),c.x=t*Math.cos(M),c.y=t*Math.sin(M),p.subVectors(d,c).normalize(),l.push(p.x,p.y,p.z),h.push(f/i),h.push(u/n)}for(let u=1;u<=n;u++)for(let f=1;f<=i;f++){const M=(i+1)*u+f-1,g=(i+1)*(u-1)+f-1,m=(i+1)*(u-1)+f,y=(i+1)*u+f;o.push(M,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qn extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yp extends ci{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new kt(16777215),this.specular=new kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jp extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qp extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zp extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bc={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Jp{constructor(t,e,n){const i=this;let a=!1,o=0,r=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){r++,a===!1&&i.onStart!==void 0&&i.onStart(c,o,r),a=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,r),o===r&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){const d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,p=h.length;d<p;d+=2){const u=h[d],f=h[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return f}return null}}}const tf=new Jp;class Yl{constructor(t){this.manager=t!==void 0?t:tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,a){n.load(t,i,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";class ef extends Yl{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,o=Bc.get(t);if(o!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(o),a.manager.itemEnd(t)},0),o;const r=ua("img");function l(){c(),Bc.add(t,this),e&&e(this),a.manager.itemEnd(t)}function h(d){c(),i&&i(d),a.manager.itemError(t),a.manager.itemEnd(t)}function c(){r.removeEventListener("load",l,!1),r.removeEventListener("error",h,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),a.manager.itemStart(t),r.src=t,r}}class nf extends Yl{constructor(t){super(t)}load(t,e,n,i){const a=new sn,o=new ef(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(r){a.image=r,a.needsUpdate=!0,e!==void 0&&e(a)},n,i),a}}class jl extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class bl extends jl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const hr=new ce,zc=new P,Hc=new P;class md{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zl,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(zc),Hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hc),e.updateMatrixWorld(),hr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Gc=new ce,Xs=new P,dr=new P;class sf extends md{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),dr.copy(n.position),dr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dr),n.updateMatrixWorld(),i.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Gc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc)}}class gd extends jl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new sf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vd extends sd{constructor(t=-1,e=1,n=1,i=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,o=a+h*this.view.width,r-=c*this.view.offsetY,l=r-c*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class af extends md{constructor(){super(new vd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class So extends jl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new af}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class of extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class rf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Wc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wc(){return performance.now()}const Vc=new ce;class Ql{constructor(t,e,n=0,i=1/0){this.ray=new ya(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new kl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(t,e=!0,n=[]){return Sl(t,this,n,e),n.sort(Kc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,a=t.length;i<a;i++)Sl(t[i],this,n,e);return n.sort(Kc),n}}function Kc(s,t){return s.distance-t.distance}function Sl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const a=s.children;for(let o=0,r=a.length;o<r;o++)Sl(a[o],t,e,!0)}}class Xc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class qc extends od{constructor(t=10,e=10,n=4473924,i=8947848){n=new kt(n),i=new kt(i);const a=e/2,o=t/e,r=t/2,l=[],h=[];for(let p=0,u=0,f=-r;p<=e;p++,f+=o){l.push(-r,0,f,r,0,f),l.push(f,0,-r,f,0,r);const M=p===a?n:i;M.toArray(h,u),u+=3,M.toArray(h,u),u+=3,M.toArray(h,u),u+=3,M.toArray(h,u),u+=3}const c=new _e;c.setAttribute("position",new ae(l,3)),c.setAttribute("color",new ae(h,3));const d=new wi({vertexColors:!0,toneMapped:!1});super(c,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const $c=new P;let Ka,ur;class Ss extends Ne{constructor(t=new P(0,0,1),e=new P(0,0,0),n=1,i=16776960,a=n*.2,o=a*.2){super(),this.type="ArrowHelper",Ka===void 0&&(Ka=new _e,Ka.setAttribute("position",new ae([0,0,0,0,1,0],3)),ur=new mt(0,.5,1,5,1),ur.translate(0,-.5,0)),this.position.copy(e),this.line=new En(Ka,new wi({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new z(ur,new Se({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,a,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{$c.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle($c,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class yd extends ji{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Yc(s,t,e,n){const i=lf(n);switch(e){case Vh:return s*t;case Xh:return s*t;case qh:return s*t*2;case Dl:return s*t/i.components*i.byteLength;case Nl:return s*t/i.components*i.byteLength;case $h:return s*t*2/i.components*i.byteLength;case Fl:return s*t*2/i.components*i.byteLength;case Kh:return s*t*3/i.components*i.byteLength;case Gn:return s*t*4/i.components*i.byteLength;case Ul:return s*t*4/i.components*i.byteLength;case so:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oo:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qr:case Yr:return Math.max(s,16)*Math.max(t,8)/4;case Xr:case $r:return Math.max(s,8)*Math.max(t,8)/2;case jr:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case lo:case pl:case fl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Yh:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*8;case gl:case vl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lf(s){switch(s){case ri:case Hh:return{byteLength:1,components:1};case ha:case Gh:case va:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case Xi:case Rl:case jn:return{byteLength:4,components:1};case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Md(){let s=null,t=!1,e=null,n=null;function i(a,o){e(a,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function cf(s){const t=new WeakMap;function e(r,l){const h=r.array,c=r.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,h,c),r.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(h instanceof Uint16Array)r.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,h){const c=l.array,d=l.updateRanges;if(s.bindBuffer(h,r),d.length===0)s.bufferSubData(h,0,c);else{d.sort((u,f)=>u.start-f.start);let p=0;for(let u=1;u<d.length;u++){const f=d[p],M=d[u];M.start<=f.start+f.count+1?f.count=Math.max(f.count,M.start+M.count-f.start):(++p,d[p]=M)}d.length=p+1;for(let u=0,f=d.length;u<f;u++){const M=d[u];s.bufferSubData(h,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(s.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const c=t.get(r);(!c||c.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const h=t.get(r);if(h===void 0)t.set(r,e(r,l));else if(h.version<r.version){if(h.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,r,l),h.version=r.version}}return{get:i,remove:a,update:o}}var hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gf=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sf=`#ifdef USE_IRIDESCENCE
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
#endif`,wf=`#ifdef USE_BUMPMAP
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Df=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,em=`uniform bool receiveShadow;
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
#endif`,nm=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,lm=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,cm=`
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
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
#endif`,Dm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,v0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,w0=`uniform vec3 diffuse;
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
}`,E0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,I0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,D0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,F0=`#define TOON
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
}`,U0=`#define TOON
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
}`,O0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,G0=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:hf,alphahash_pars_fragment:df,alphamap_fragment:uf,alphamap_pars_fragment:pf,alphatest_fragment:ff,alphatest_pars_fragment:mf,aomap_fragment:gf,aomap_pars_fragment:vf,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:xf,beginnormal_vertex:_f,bsdfs:bf,iridescence_fragment:Sf,bumpmap_pars_fragment:wf,clipping_planes_fragment:Ef,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Tf,clipping_planes_vertex:Pf,color_fragment:Cf,color_pars_fragment:Rf,color_pars_vertex:If,color_vertex:Lf,common:Df,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Uf,displacementmap_vertex:Of,emissivemap_fragment:kf,emissivemap_pars_fragment:Bf,colorspace_fragment:zf,colorspace_pars_fragment:Hf,envmap_fragment:Gf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Vf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:nm,envmap_vertex:Xf,fog_vertex:qf,fog_pars_vertex:$f,fog_fragment:Yf,fog_pars_fragment:jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:Zf,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:tm,lights_pars_begin:em,lights_toon_fragment:im,lights_toon_pars_fragment:sm,lights_phong_fragment:am,lights_phong_pars_fragment:om,lights_physical_fragment:rm,lights_physical_pars_fragment:lm,lights_fragment_begin:cm,lights_fragment_maps:hm,lights_fragment_end:dm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:vm,map_particle_fragment:ym,map_particle_pars_fragment:Mm,metalnessmap_fragment:xm,metalnessmap_pars_fragment:_m,morphinstance_vertex:bm,morphcolor_vertex:Sm,morphnormal_vertex:wm,morphtarget_pars_vertex:Em,morphtarget_vertex:Am,normal_fragment_begin:Tm,normal_fragment_maps:Pm,normal_pars_fragment:Cm,normal_pars_vertex:Rm,normal_vertex:Im,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Dm,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Um,opaque_fragment:Om,packing:km,premultiplied_alpha_fragment:Bm,project_vertex:zm,dithering_fragment:Hm,dithering_pars_fragment:Gm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:Vm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Xm,shadowmap_vertex:qm,shadowmask_pars_fragment:$m,skinbase_vertex:Ym,skinning_pars_vertex:jm,skinning_vertex:Qm,skinnormal_vertex:Zm,specularmap_fragment:Jm,specularmap_pars_fragment:t0,tonemapping_fragment:e0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:a0,uv_pars_vertex:o0,uv_vertex:r0,worldpos_vertex:l0,background_vert:c0,background_frag:h0,backgroundCube_vert:d0,backgroundCube_frag:u0,cube_vert:p0,cube_frag:f0,depth_vert:m0,depth_frag:g0,distanceRGBA_vert:v0,distanceRGBA_frag:y0,equirect_vert:M0,equirect_frag:x0,linedashed_vert:_0,linedashed_frag:b0,meshbasic_vert:S0,meshbasic_frag:w0,meshlambert_vert:E0,meshlambert_frag:A0,meshmatcap_vert:T0,meshmatcap_frag:P0,meshnormal_vert:C0,meshnormal_frag:R0,meshphong_vert:I0,meshphong_frag:L0,meshphysical_vert:D0,meshphysical_frag:N0,meshtoon_vert:F0,meshtoon_frag:U0,points_vert:O0,points_frag:k0,shadow_vert:B0,shadow_frag:z0,sprite_vert:H0,sprite_frag:G0},Ft={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Xn={basic:{uniforms:un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:un([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:un([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new kt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:un([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:un([Ft.points,Ft.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:un([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:un([Ft.common,Ft.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:un([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:un([Ft.sprite,Ft.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:un([Ft.common,Ft.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:un([Ft.lights,Ft.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Xn.physical={uniforms:un([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Xa={r:0,b:0,g:0},Li=new Ve,W0=new ce;function V0(s,t,e,n,i,a,o){const r=new kt(0);let l=a===!0?0:1,h,c,d=null,p=0,u=null;function f(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function M(S){let v=!1;const w=f(S);w===null?m(r,l):w&&w.isColor&&(m(w,1),v=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,v){const w=f(v);w&&(w.isCubeTexture||w.mapping===Io)?(c===void 0&&(c=new z(new jt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Fs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Li.copy(v.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),c.material.uniforms.envMap.value=w,c.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(Li)),c.material.toneMapped=fe.getTransfer(w.colorSpace)!==ye,(d!==w||p!==w.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=w,p=w.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new z(new ts(2,2),new en({name:"BackgroundMaterial",uniforms:Fs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=fe.getTransfer(w.colorSpace)!==ye,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=w,p=w.version,u=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,v){S.getRGB(Xa,id(s)),n.buffers.color.setClear(Xa.r,Xa.g,Xa.b,v,o)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(S,v=1){r.set(S),l=v,m(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(r,l)},render:M,addToRenderList:g,dispose:y}}function K0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let a=i,o=!1;function r(b,E,N,R,C){let L=!1;const O=d(R,N,E);a!==O&&(a=O,h(a.object)),L=u(b,R,N,C),L&&f(b,R,N,C),C!==null&&t.update(C,s.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(b,E,N,R),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return s.createVertexArray()}function h(b){return s.bindVertexArray(b)}function c(b){return s.deleteVertexArray(b)}function d(b,E,N){const R=N.wireframe===!0;let C=n[b.id];C===void 0&&(C={},n[b.id]=C);let L=C[E.id];L===void 0&&(L={},C[E.id]=L);let O=L[R];return O===void 0&&(O=p(l()),L[R]=O),O}function p(b){const E=[],N=[],R=[];for(let C=0;C<e;C++)E[C]=0,N[C]=0,R[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:R,object:b,attributes:{},index:null}}function u(b,E,N,R){const C=a.attributes,L=E.attributes;let O=0;const H=N.getAttributes();for(const B in H)if(H[B].location>=0){const X=C[B];let nt=L[B];if(nt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),X===void 0||X.attribute!==nt||nt&&X.data!==nt.data)return!0;O++}return a.attributesNum!==O||a.index!==R}function f(b,E,N,R){const C={},L=E.attributes;let O=0;const H=N.getAttributes();for(const B in H)if(H[B].location>=0){let X=L[B];X===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(X=b.instanceColor));const nt={};nt.attribute=X,X&&X.data&&(nt.data=X.data),C[B]=nt,O++}a.attributes=C,a.attributesNum=O,a.index=R}function M(){const b=a.newAttributes;for(let E=0,N=b.length;E<N;E++)b[E]=0}function g(b){m(b,0)}function m(b,E){const N=a.newAttributes,R=a.enabledAttributes,C=a.attributeDivisors;N[b]=1,R[b]===0&&(s.enableVertexAttribArray(b),R[b]=1),C[b]!==E&&(s.vertexAttribDivisor(b,E),C[b]=E)}function y(){const b=a.newAttributes,E=a.enabledAttributes;for(let N=0,R=E.length;N<R;N++)E[N]!==b[N]&&(s.disableVertexAttribArray(N),E[N]=0)}function S(b,E,N,R,C,L,O){O===!0?s.vertexAttribIPointer(b,E,N,C,L):s.vertexAttribPointer(b,E,N,R,C,L)}function v(b,E,N,R){M();const C=R.attributes,L=N.getAttributes(),O=E.defaultAttributeValues;for(const H in L){const B=L[H];if(B.location>=0){let G=C[H];if(G===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),G!==void 0){const X=G.normalized,nt=G.itemSize,dt=t.get(G);if(dt===void 0)continue;const Mt=dt.buffer,k=dt.type,V=dt.bytesPerElement,Y=k===s.INT||k===s.UNSIGNED_INT||G.gpuType===Rl;if(G.isInterleavedBufferAttribute){const Z=G.data,gt=Z.stride,yt=G.offset;if(Z.isInstancedInterleavedBuffer){for(let St=0;St<B.locationSize;St++)m(B.location+St,Z.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let St=0;St<B.locationSize;St++)g(B.location+St);s.bindBuffer(s.ARRAY_BUFFER,Mt);for(let St=0;St<B.locationSize;St++)S(B.location+St,nt/B.locationSize,k,X,gt*V,(yt+nt/B.locationSize*St)*V,Y)}else{if(G.isInstancedBufferAttribute){for(let Z=0;Z<B.locationSize;Z++)m(B.location+Z,G.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Z=0;Z<B.locationSize;Z++)g(B.location+Z);s.bindBuffer(s.ARRAY_BUFFER,Mt);for(let Z=0;Z<B.locationSize;Z++)S(B.location+Z,nt/B.locationSize,k,X,nt*V,nt/B.locationSize*Z*V,Y)}}else if(O!==void 0){const X=O[H];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(B.location,X);break;case 3:s.vertexAttrib3fv(B.location,X);break;case 4:s.vertexAttrib4fv(B.location,X);break;default:s.vertexAttrib1fv(B.location,X)}}}}y()}function w(){_();for(const b in n){const E=n[b];for(const N in E){const R=E[N];for(const C in R)c(R[C].object),delete R[C];delete E[N]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const E=n[b.id];for(const N in E){const R=E[N];for(const C in R)c(R[C].object),delete R[C];delete E[N]}delete n[b.id]}function T(b){for(const E in n){const N=n[E];if(N[b.id]===void 0)continue;const R=N[b.id];for(const C in R)c(R[C].object),delete R[C];delete N[b.id]}}function _(){x(),o=!0,a!==i&&(a=i,h(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:_,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function X0(s,t,e){let n;function i(h){n=h}function a(h,c){s.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,d){d!==0&&(s.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function r(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,n,1)}function l(h,c,d,p){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let f=0;f<h.length;f++)o(h[f],c[f],p[f]);else{u.multiDrawArraysInstancedWEBGL(n,h,0,c,0,p,0,d);let f=0;for(let M=0;M<d;M++)f+=c[M]*p[M];e.update(f,n,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function q0(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Gn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const _=T===va&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ri&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==jn&&!_)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=f>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:f,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function $0(s){const t=this;let e=null,n=0,i=!1,a=!1;const o=new yi,r=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const u=d.length!==0||p||n!==0||i;return i=p,n=d.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){e=c(d,p,0)},this.setState=function(d,p,u){const f=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||f===null||f.length===0||a&&!g)a?c(null):h();else{const y=a?0:n,S=y*4;let v=m.clippingState||null;l.value=v,v=c(f,p,S,u);for(let w=0;w!==S;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,p,u,f){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=l.value,f!==!0||g===null){const m=u+M*4,y=p.matrixWorldInverse;r.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,v=u;S!==M;++S,v+=4)o.copy(d[S]).applyMatrix4(y,r),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function Y0(s){let t=new WeakMap;function e(o,r){return r===Wr?o.mapping=Rs:r===Vr&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===Wr||r===Vr)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const h=new lp(l.height);return h.fromEquirectangularTexture(s,o),t.set(o,h),o.addEventListener("dispose",i),e(h.texture,o.mapping)}else return null}}return o}function i(o){const r=o.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const ws=4,jc=[.125,.215,.35,.446,.526,.582],Hi=20,pr=new vd,Qc=new kt;let fr=null,mr=0,gr=0,vr=!1;const Oi=(1+Math.sqrt(5))/2,vs=1/Oi,Zc=[new P(-Oi,vs,0),new P(Oi,vs,0),new P(-vs,0,Oi),new P(vs,0,Oi),new P(0,Oi,-vs),new P(0,Oi,vs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Jc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){fr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fr,mr,gr),this._renderer.xr.enabled=vr,t.scissorTest=!1,qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fr=this._renderer.getRenderTarget(),mr=this._renderer.getActiveCubeFace(),gr=this._renderer.getActiveMipmapLevel(),vr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:va,format:Gn,colorSpace:Ns,depthBuffer:!1},i=th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j0(a)),this._blurMaterial=Q0(a,t,e)}return i}_compileMaterial(t){const e=new z(this._lodPlanes[0],t);this._renderer.compile(e,pr)}_sceneToCubeUV(t,e,n,i){const r=new cn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,p=c.toneMapping;c.getClearColor(Qc),c.toneMapping=Si,c.autoClear=!1;const u=new Se({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),f=new z(new jt,u);let M=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,M=!0):(u.color.copy(Qc),M=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(r.up.set(0,l[m],0),r.lookAt(h[m],0,0)):y===1?(r.up.set(0,0,l[m]),r.lookAt(0,h[m],0)):(r.up.set(0,l[m],0),r.lookAt(0,0,h[m]));const S=this._cubeSize;qa(i,y*S,m>2?S:0,S,S),c.setRenderTarget(i),M&&c.render(f,r),c.render(t,r)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=p,c.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Rs||t.mapping===Is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const a=i?this._cubemapMaterial:this._equirectMaterial,o=new z(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;qa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,pr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=Zc[(i-a-1)%Zc.length];this._blur(t,a-1,a,o,r)}e.autoClear=n}_blur(t,e,n,i,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",a),this._halfBlur(o,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,o,r){const l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new z(this._lodPlanes[i],h),p=h.uniforms,u=this._sizeLods[n]-1,f=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*Hi-1),M=a/f,g=isFinite(a)?1+Math.floor(c*M):Hi;g>Hi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);const m=[];let y=0;for(let T=0;T<Hi;++T){const _=T/M,x=Math.exp(-_*_/2);m.push(x),T===0?y+=x:T<g&&(y+=2*x)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=o==="latitudinal",r&&(p.poleAxis.value=r);const{_lodMax:S}=this;p.dTheta.value=f,p.mipInt.value=S-n;const v=this._sizeLods[i],w=3*v*(i>S-ws?i-S+ws:0),A=4*(this._cubeSize-v);qa(e,w,A,3*v,2*v),l.setRenderTarget(e),l.render(d,pr)}}function j0(s){const t=[],e=[],n=[];let i=s;const a=s-ws+1+jc.length;for(let o=0;o<a;o++){const r=Math.pow(2,i);e.push(r);let l=1/r;o>s-ws?l=jc[o-s+ws-1]:o===0&&(l=0),n.push(l);const h=1/(r-2),c=-h,d=1+h,p=[c,c,d,c,d,d,c,c,d,d,c,d],u=6,f=6,M=3,g=2,m=1,y=new Float32Array(M*f*u),S=new Float32Array(g*f*u),v=new Float32Array(m*f*u);for(let A=0;A<u;A++){const T=A%3*2/3-1,_=A>2?0:-1,x=[T,_,0,T+2/3,_,0,T+2/3,_+1,0,T,_,0,T+2/3,_+1,0,T,_+1,0];y.set(x,M*f*A),S.set(p,g*f*A);const b=[A,A,A,A,A,A];v.set(b,m*f*A)}const w=new _e;w.setAttribute("position",new Be(y,M)),w.setAttribute("uv",new Be(S,g)),w.setAttribute("faceIndex",new Be(v,m)),t.push(w),i>ws&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function th(s,t,e){const n=new qi(s,t,e);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qa(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Q0(s,t,e){const n=new Float32Array(Hi),i=new P(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function eh(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function nh(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}function Z0(s){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,h=l===Wr||l===Vr,c=l===Rs||l===Is;if(h||c){let d=t.get(r);const p=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return e===null&&(e=new Jc(s)),d=h?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const u=r.image;return h&&u&&u.height>0||c&&u&&i(u)?(e===null&&(e=new Jc(s)),d=h?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",a),d.texture):null}}}return r}function i(r){let l=0;const h=6;for(let c=0;c<h;c++)r[c]!==void 0&&l++;return l===h}function a(r){const l=r.target;l.removeEventListener("dispose",a);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function J0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tg(s,t,e,n){const i={},a=new WeakMap;function o(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete i[p.id];const u=a.get(p);u&&(t.remove(u),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(d,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const u in p)t.update(p[u],s.ARRAY_BUFFER)}function h(d){const p=[],u=d.index,f=d.attributes.position;let M=0;if(u!==null){const y=u.array;M=u.version;for(let S=0,v=y.length;S<v;S+=3){const w=y[S+0],A=y[S+1],T=y[S+2];p.push(w,A,A,T,T,w)}}else if(f!==void 0){const y=f.array;M=f.version;for(let S=0,v=y.length/3-1;S<v;S+=3){const w=S+0,A=S+1,T=S+2;p.push(w,A,A,T,T,w)}}else return;const g=new(Qh(p)?nd:ed)(p,1);g.version=M;const m=a.get(d);m&&t.remove(m),a.set(d,g)}function c(d){const p=a.get(d);if(p){const u=d.index;u!==null&&p.version<u.version&&h(d)}else h(d);return a.get(d)}return{get:r,update:l,getWireframeAttribute:c}}function eg(s,t,e){let n;function i(p){n=p}let a,o;function r(p){a=p.type,o=p.bytesPerElement}function l(p,u){s.drawElements(n,u,a,p*o),e.update(u,n,1)}function h(p,u,f){f!==0&&(s.drawElementsInstanced(n,u,a,p*o,f),e.update(u,n,f))}function c(p,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,p,0,f);let g=0;for(let m=0;m<f;m++)g+=u[m];e.update(g,n,1)}function d(p,u,f,M){if(f===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)h(p[m]/o,u[m],M[m]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,a,p,0,M,0,f);let m=0;for(let y=0;y<f;y++)m+=u[y]*M[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function ng(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=r*(a/3);break;case s.LINES:e.lines+=r*(a/2);break;case s.LINE_STRIP:e.lines+=r*(a-1);break;case s.LINE_LOOP:e.lines+=r*a;break;case s.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ig(s,t,e){const n=new WeakMap,i=new xe;function a(o,r,l){const h=o.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=c!==void 0?c.length:0;let p=n.get(r);if(p===void 0||p.count!==d){let b=function(){_.dispose(),n.delete(r),r.removeEventListener("dispose",b)};var u=b;p!==void 0&&p.texture.dispose();const f=r.morphAttributes.position!==void 0,M=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],S=r.morphAttributes.color||[];let v=0;f===!0&&(v=1),M===!0&&(v=2),g===!0&&(v=3);let w=r.attributes.position.count*v,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const T=new Float32Array(w*A*4*d),_=new Jh(T,w,A,d);_.type=jn,_.needsUpdate=!0;const x=v*4;for(let E=0;E<d;E++){const N=m[E],R=y[E],C=S[E],L=w*A*4*E;for(let O=0;O<N.count;O++){const H=O*x;f===!0&&(i.fromBufferAttribute(N,O),T[L+H+0]=i.x,T[L+H+1]=i.y,T[L+H+2]=i.z,T[L+H+3]=0),M===!0&&(i.fromBufferAttribute(R,O),T[L+H+4]=i.x,T[L+H+5]=i.y,T[L+H+6]=i.z,T[L+H+7]=0),g===!0&&(i.fromBufferAttribute(C,O),T[L+H+8]=i.x,T[L+H+9]=i.y,T[L+H+10]=i.z,T[L+H+11]=C.itemSize===4?i.w:1)}}p={count:d,texture:_,size:new ut(w,A)},n.set(r,p),r.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<h.length;g++)f+=h[g];const M=r.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",M),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:a}}function sg(s,t,e,n){let i=new WeakMap;function a(l){const h=n.render.frame,c=l.geometry,d=t.get(l,c);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;i.get(p)!==h&&(p.update(),i.set(p,h))}return d}function o(){i=new WeakMap}function r(l){const h=l.target;h.removeEventListener("dispose",r),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const xd=new sn,ih=new rd(1,1),_d=new Jh,bd=new Xu,Sd=new ad,sh=[],ah=[],oh=new Float32Array(16),rh=new Float32Array(9),lh=new Float32Array(4);function Us(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=sh[i];if(a===void 0&&(a=new Float32Array(i),sh[i]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,s[o].toArray(a,r)}return a}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Uo(s,t){let e=ah[t];e===void 0&&(e=new Int32Array(t),ah[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ag(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function og(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function rg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function lg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function cg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;lh.set(n),s.uniformMatrix2fv(this.addr,!1,lh),qe(e,n)}}function hg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;rh.set(n),s.uniformMatrix3fv(this.addr,!1,rh),qe(e,n)}}function dg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;oh.set(n),s.uniformMatrix4fv(this.addr,!1,oh),qe(e,n)}}function ug(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function pg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function fg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function gg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function yg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function Mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function xg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(ih.compareFunction=jh,a=ih):a=xd,e.setTexture2D(t||a,i)}function _g(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bd,i)}function bg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Sd,i)}function Sg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_d,i)}function wg(s){switch(s){case 5126:return ag;case 35664:return og;case 35665:return rg;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return dg;case 5124:case 35670:return ug;case 35667:case 35671:return pg;case 35668:case 35672:return fg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Sg}}function Eg(s,t){s.uniform1fv(this.addr,t)}function Ag(s,t){const e=Us(t,this.size,2);s.uniform2fv(this.addr,e)}function Tg(s,t){const e=Us(t,this.size,3);s.uniform3fv(this.addr,e)}function Pg(s,t){const e=Us(t,this.size,4);s.uniform4fv(this.addr,e)}function Cg(s,t){const e=Us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rg(s,t){const e=Us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ig(s,t){const e=Us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lg(s,t){s.uniform1iv(this.addr,t)}function Dg(s,t){s.uniform2iv(this.addr,t)}function Ng(s,t){s.uniform3iv(this.addr,t)}function Fg(s,t){s.uniform4iv(this.addr,t)}function Ug(s,t){s.uniform1uiv(this.addr,t)}function Og(s,t){s.uniform2uiv(this.addr,t)}function kg(s,t){s.uniform3uiv(this.addr,t)}function Bg(s,t){s.uniform4uiv(this.addr,t)}function zg(s,t,e){const n=this.cache,i=t.length,a=Uo(e,i);Xe(n,a)||(s.uniform1iv(this.addr,a),qe(n,a));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||xd,a[o])}function Hg(s,t,e){const n=this.cache,i=t.length,a=Uo(e,i);Xe(n,a)||(s.uniform1iv(this.addr,a),qe(n,a));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||bd,a[o])}function Gg(s,t,e){const n=this.cache,i=t.length,a=Uo(e,i);Xe(n,a)||(s.uniform1iv(this.addr,a),qe(n,a));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Sd,a[o])}function Wg(s,t,e){const n=this.cache,i=t.length,a=Uo(e,i);Xe(n,a)||(s.uniform1iv(this.addr,a),qe(n,a));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||_d,a[o])}function Vg(s){switch(s){case 5126:return Eg;case 35664:return Ag;case 35665:return Tg;case 35666:return Pg;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Lg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return Fg;case 5125:return Ug;case 36294:return Og;case 36295:return kg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}class Kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}}class Xg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}}class qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,o=i.length;a!==o;++a){const r=i[a];r.setValue(t,e[r.id],n)}}}const yr=/(\w+)(\])?(\[|\.)?/g;function ch(s,t){s.seq.push(t),s.map[t.id]=t}function $g(s,t,e){const n=s.name,i=n.length;for(yr.lastIndex=0;;){const a=yr.exec(n),o=yr.lastIndex;let r=a[1];const l=a[2]==="]",h=a[3];if(l&&(r=r|0),h===void 0||h==="["&&o+2===i){ch(e,h===void 0?new Kg(r,s,t):new Xg(r,s,t));break}else{let d=e.map[r];d===void 0&&(d=new qg(r),ch(e,d)),e=d}}}class uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),o=t.getUniformLocation(e,a.name);$g(a,o,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function hh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Yg=37297;let jg=0;function Qg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=i;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const dh=new ne;function Zg(s){fe._getMatrix(dh,fe.workingColorSpace,s);const t=`mat3( ${dh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case yo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function uh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+Qg(s.getShaderSource(t),o)}else return i}function Jg(s,t){const e=Zg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tv(s,t){let e;switch(t){case su:e="Linear";break;case au:e="Reinhard";break;case ou:e="Cineon";break;case Bh:e="ACESFilmic";break;case lu:e="AgX";break;case cu:e="Neutral";break;case ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $a=new P;function ev(){fe.getLuminanceCoefficients($a);const s=$a.x.toFixed(4),t=$a.y.toFixed(4),e=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function iv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),o=a.name;let r=1;a.type===s.FLOAT_MAT2&&(r=2),a.type===s.FLOAT_MAT3&&(r=3),a.type===s.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:s.getAttribLocation(t,o),locationSize:r}}return e}function ta(s){return s!==""}function ph(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const av=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(s){return s.replace(av,rv)}const ov=new Map;function rv(s,t){let e=se[t];if(e===void 0){const n=ov.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wl(e)}const lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(s){return s.replace(lv,cv)}function cv(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function gh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Od?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Rs:case Is:t="ENVMAP_TYPE_CUBE";break;case Io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function uv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function pv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ro:t="ENVMAP_BLENDING_MULTIPLY";break;case nu:t="ENVMAP_BLENDING_MIX";break;case iu:t="ENVMAP_BLENDING_ADD";break}return t}function fv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mv(s,t,e,n){const i=s.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=hv(e),h=dv(e),c=uv(e),d=pv(e),p=fv(e),u=nv(e),f=iv(a),M=i.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(g=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?se.tonemapping_pars_fragment:"",e.toneMapping!==Si?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Jg("linearToOutputTexel",e.outputColorSpace),ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),o=wl(o),o=ph(o,e),o=fh(o,e),r=wl(r),r=ph(r,e),r=fh(r,e),o=mh(o),r=mh(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=y+g+o,v=y+m+r,w=hh(i,i.VERTEX_SHADER,S),A=hh(i,i.FRAGMENT_SHADER,v);i.attachShader(M,w),i.attachShader(M,A),e.index0AttributeName!==void 0?i.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function T(E){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(M).trim(),R=i.getShaderInfoLog(w).trim(),C=i.getShaderInfoLog(A).trim();let L=!0,O=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,w,A);else{const H=uh(i,w,"vertex"),B=uh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+H+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(R===""||C==="")&&(O=!1);O&&(E.diagnostics={runnable:L,programLog:N,vertexShader:{log:R,prefix:g},fragmentShader:{log:C,prefix:m}})}i.deleteShader(w),i.deleteShader(A),_=new uo(i,M),x=sv(i,M)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(M,Yg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=w,this.fragmentShader=A,this}let gv=0;class vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yv(t),e.set(t,n)),n}}class yv{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}}function Mv(s,t,e,n,i,a,o){const r=new kl,l=new vv,h=new Set,c=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures;let u=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(x){return h.add(x),x===0?"uv":`uv${x}`}function g(x,b,E,N,R){const C=N.fog,L=R.geometry,O=x.isMeshStandardMaterial?N.environment:null,H=(x.isMeshStandardMaterial?e:t).get(x.envMap||O),B=H&&H.mapping===Io?H.image.height:null,G=f[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));const X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=X!==void 0?X.length:0;let dt=0;L.morphAttributes.position!==void 0&&(dt=1),L.morphAttributes.normal!==void 0&&(dt=2),L.morphAttributes.color!==void 0&&(dt=3);let Mt,k,V,Y;if(G){const bt=Xn[G];Mt=bt.vertexShader,k=bt.fragmentShader}else Mt=x.vertexShader,k=x.fragmentShader,l.update(x),V=l.getVertexShaderID(x),Y=l.getFragmentShaderID(x);const Z=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),yt=R.isInstancedMesh===!0,St=R.isBatchedMesh===!0,It=!!x.map,j=!!x.matcap,J=!!H,F=!!x.aoMap,ct=!!x.lightMap,rt=!!x.bumpMap,pt=!!x.normalMap,ot=!!x.displacementMap,ft=!!x.emissiveMap,At=!!x.metalnessMap,U=!!x.roughnessMap,I=x.anisotropy>0,$=x.clearcoat>0,it=x.dispersion>0,lt=x.iridescence>0,at=x.sheen>0,Ut=x.transmission>0,xt=I&&!!x.anisotropyMap,Pt=$&&!!x.clearcoatMap,qt=$&&!!x.clearcoatNormalMap,vt=$&&!!x.clearcoatRoughnessMap,Lt=lt&&!!x.iridescenceMap,Tt=lt&&!!x.iridescenceThicknessMap,Rt=at&&!!x.sheenColorMap,_t=at&&!!x.sheenRoughnessMap,Gt=!!x.specularMap,Wt=!!x.specularColorMap,he=!!x.specularIntensityMap,W=Ut&&!!x.transmissionMap,Dt=Ut&&!!x.thicknessMap,st=!!x.gradientMap,ht=!!x.alphaMap,Nt=x.alphaTest>0,Ct=!!x.alphaHash,Qt=!!x.extensions;let Bt=Si;x.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Bt=s.toneMapping);const tt={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:Mt,fragmentShader:k,defines:x.defines,customVertexShaderID:V,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:St,batchingColor:St&&R._colorsTexture!==null,instancing:yt,instancingColor:yt&&R.instanceColor!==null,instancingMorph:yt&&R.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ns,alphaToCoverage:!!x.alphaToCoverage,map:It,matcap:j,envMap:J,envMapMode:J&&H.mapping,envMapCubeUVHeight:B,aoMap:F,lightMap:ct,bumpMap:rt,normalMap:pt,displacementMap:p&&ot,emissiveMap:ft,normalMapObjectSpace:pt&&x.normalMapType===pu,normalMapTangentSpace:pt&&x.normalMapType===Lo,metalnessMap:At,roughnessMap:U,anisotropy:I,anisotropyMap:xt,clearcoat:$,clearcoatMap:Pt,clearcoatNormalMap:qt,clearcoatRoughnessMap:vt,dispersion:it,iridescence:lt,iridescenceMap:Lt,iridescenceThicknessMap:Tt,sheen:at,sheenColorMap:Rt,sheenRoughnessMap:_t,specularMap:Gt,specularColorMap:Wt,specularIntensityMap:he,transmission:Ut,transmissionMap:W,thicknessMap:Dt,gradientMap:st,opaque:x.transparent===!1&&x.blending===As&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:Nt,alphaHash:Ct,combine:x.combine,mapUv:It&&M(x.map.channel),aoMapUv:F&&M(x.aoMap.channel),lightMapUv:ct&&M(x.lightMap.channel),bumpMapUv:rt&&M(x.bumpMap.channel),normalMapUv:pt&&M(x.normalMap.channel),displacementMapUv:ot&&M(x.displacementMap.channel),emissiveMapUv:ft&&M(x.emissiveMap.channel),metalnessMapUv:At&&M(x.metalnessMap.channel),roughnessMapUv:U&&M(x.roughnessMap.channel),anisotropyMapUv:xt&&M(x.anisotropyMap.channel),clearcoatMapUv:Pt&&M(x.clearcoatMap.channel),clearcoatNormalMapUv:qt&&M(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&M(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&M(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&M(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&M(x.sheenColorMap.channel),sheenRoughnessMapUv:_t&&M(x.sheenRoughnessMap.channel),specularMapUv:Gt&&M(x.specularMap.channel),specularColorMapUv:Wt&&M(x.specularColorMap.channel),specularIntensityMapUv:he&&M(x.specularIntensityMap.channel),transmissionMapUv:W&&M(x.transmissionMap.channel),thicknessMapUv:Dt&&M(x.thicknessMap.channel),alphaMapUv:ht&&M(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pt||I),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(It||ht),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:gt,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Bt,decodeVideoTexture:It&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===De,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=h.has(1),tt.vertexUv2s=h.has(2),tt.vertexUv3s=h.has(3),h.clear(),tt}function m(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const E in x.defines)b.push(E),b.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(y(b,x),S(b,x),b.push(s.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function y(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function S(x,b){r.disableAll(),b.supportsVertexTextures&&r.enable(0),b.instancing&&r.enable(1),b.instancingColor&&r.enable(2),b.instancingMorph&&r.enable(3),b.matcap&&r.enable(4),b.envMap&&r.enable(5),b.normalMapObjectSpace&&r.enable(6),b.normalMapTangentSpace&&r.enable(7),b.clearcoat&&r.enable(8),b.iridescence&&r.enable(9),b.alphaTest&&r.enable(10),b.vertexColors&&r.enable(11),b.vertexAlphas&&r.enable(12),b.vertexUv1s&&r.enable(13),b.vertexUv2s&&r.enable(14),b.vertexUv3s&&r.enable(15),b.vertexTangents&&r.enable(16),b.anisotropy&&r.enable(17),b.alphaHash&&r.enable(18),b.batching&&r.enable(19),b.dispersion&&r.enable(20),b.batchingColor&&r.enable(21),x.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reverseDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),x.push(r.mask)}function v(x){const b=f[x.type];let E;if(b){const N=Xn[b];E=sp.clone(N.uniforms)}else E=x.uniforms;return E}function w(x,b){let E;for(let N=0,R=c.length;N<R;N++){const C=c[N];if(C.cacheKey===b){E=C,++E.usedTimes;break}}return E===void 0&&(E=new mv(s,b,x,a),c.push(E)),E}function A(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),x.destroy()}}function T(x){l.remove(x)}function _(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:_}}function xv(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let r=s.get(o);return r===void 0&&(r={},s.set(o,r)),r}function n(o){s.delete(o)}function i(o,r,l){s.get(o)[r]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function _v(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function vh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yh(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function o(d,p,u,f,M,g){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:p,material:u,groupOrder:f,renderOrder:d.renderOrder,z:M,group:g},s[t]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=u,m.groupOrder=f,m.renderOrder=d.renderOrder,m.z=M,m.group=g),t++,m}function r(d,p,u,f,M,g){const m=o(d,p,u,f,M,g);u.transmission>0?n.push(m):u.transparent===!0?i.push(m):e.push(m)}function l(d,p,u,f,M,g){const m=o(d,p,u,f,M,g);u.transmission>0?n.unshift(m):u.transparent===!0?i.unshift(m):e.unshift(m)}function h(d,p){e.length>1&&e.sort(d||_v),n.length>1&&n.sort(p||vh),i.length>1&&i.sort(p||vh)}function c(){for(let d=t,p=s.length;d<p;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:r,unshift:l,finish:c,sort:h}}function bv(){let s=new WeakMap;function t(n,i){const a=s.get(n);let o;return a===void 0?(o=new yh,s.set(n,[o])):i>=a.length?(o=new yh,a.push(o)):o=a[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Sv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new kt};break;case"SpotLight":e={position:new P,direction:new P,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function wv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Ev=0;function Av(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Tv(s){const t=new Sv,e=wv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new P);const i=new P,a=new ce,o=new ce;function r(h){let c=0,d=0,p=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let u=0,f=0,M=0,g=0,m=0,y=0,S=0,v=0,w=0,A=0,T=0;h.sort(Av);for(let x=0,b=h.length;x<b;x++){const E=h[x],N=E.color,R=E.intensity,C=E.distance,L=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)c+=N.r*R,d+=N.g*R,p+=N.b*R;else if(E.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(E.sh.coefficients[O],R);T++}else if(E.isDirectionalLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const H=E.shadow,B=e.get(E);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,n.directionalShadow[u]=B,n.directionalShadowMap[u]=L,n.directionalShadowMatrix[u]=E.shadow.matrix,y++}n.directional[u]=O,u++}else if(E.isSpotLight){const O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(N).multiplyScalar(R),O.distance=C,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[M]=O;const H=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,H.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[M]=H.matrix,E.castShadow){const B=e.get(E);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,n.spotShadow[M]=B,n.spotShadowMap[M]=L,v++}M++}else if(E.isRectAreaLight){const O=t.get(E);O.color.copy(N).multiplyScalar(R),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=O,g++}else if(E.isPointLight){const O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){const H=E.shadow,B=e.get(E);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,B.shadowCameraNear=H.camera.near,B.shadowCameraFar=H.camera.far,n.pointShadow[f]=B,n.pointShadowMap[f]=L,n.pointShadowMatrix[f]=E.shadow.matrix,S++}n.point[f]=O,f++}else if(E.isHemisphereLight){const O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(R),O.groundColor.copy(E.groundColor).multiplyScalar(R),n.hemi[m]=O,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=p;const _=n.hash;(_.directionalLength!==u||_.pointLength!==f||_.spotLength!==M||_.rectAreaLength!==g||_.hemiLength!==m||_.numDirectionalShadows!==y||_.numPointShadows!==S||_.numSpotShadows!==v||_.numSpotMaps!==w||_.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=M,n.rectArea.length=g,n.point.length=f,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,_.directionalLength=u,_.pointLength=f,_.spotLength=M,_.rectAreaLength=g,_.hemiLength=m,_.numDirectionalShadows=y,_.numPointShadows=S,_.numSpotShadows=v,_.numSpotMaps=w,_.numLightProbes=T,n.version=Ev++)}function l(h,c){let d=0,p=0,u=0,f=0,M=0;const g=c.matrixWorldInverse;for(let m=0,y=h.length;m<y;m++){const S=h[m];if(S.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(S.isSpotLight){const v=n.spot[u];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(S.isRectAreaLight){const v=n.rectArea[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),a.copy(S.matrixWorld),a.premultiply(g),o.extractRotation(a),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),f++}else if(S.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),M++}}}return{setup:r,setupView:l,state:n}}function Mh(s){const t=new Tv(s),e=[],n=[];function i(c){h.camera=c,e.length=0,n.length=0}function a(c){e.push(c)}function o(c){n.push(c)}function r(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function Pv(s){let t=new WeakMap;function e(i,a=0){const o=t.get(i);let r;return o===void 0?(r=new Mh(s),t.set(i,[r])):a>=o.length?(r=new Mh(s),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`;function Iv(s,t,e){let n=new zl;const i=new ut,a=new ut,o=new xe,r=new Qp({depthPacking:uu}),l=new Zp,h={},c=e.maxTextureSize,d={[Wn]:nn,[nn]:Wn,[De]:De},p=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Cv,fragmentShader:Rv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const f=new _e;f.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new z(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let m=this.type;this.render=function(A,T,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const x=s.getRenderTarget(),b=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),N=s.state;N.setBlending(bi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const R=m!==ii&&this.type===ii,C=m===ii&&this.type!==ii;for(let L=0,O=A.length;L<O;L++){const H=A[L],B=H.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const G=B.getFrameExtents();if(i.multiply(G),a.copy(B.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(a.x=Math.floor(c/G.x),i.x=a.x*G.x,B.mapSize.x=a.x),i.y>c&&(a.y=Math.floor(c/G.y),i.y=a.y*G.y,B.mapSize.y=a.y)),B.map===null||R===!0||C===!0){const nt=this.type!==ii?{minFilter:An,magFilter:An}:{};B.map!==null&&B.map.dispose(),B.map=new qi(i.x,i.y,nt),B.map.texture.name=H.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const X=B.getViewportCount();for(let nt=0;nt<X;nt++){const dt=B.getViewport(nt);o.set(a.x*dt.x,a.y*dt.y,a.x*dt.z,a.y*dt.w),N.viewport(o),B.updateMatrices(H,nt),n=B.getFrustum(),v(T,_,B.camera,H,this.type)}B.isPointLightShadow!==!0&&this.type===ii&&y(B,_),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(x,b,E)};function y(A,T){const _=t.update(M);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new qi(i.x,i.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(T,null,_,p,M,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(T,null,_,u,M,null)}function S(A,T,_,x){let b=null;const E=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)b=E;else if(b=_.isPointLight===!0?l:r,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=b.uuid,R=T.uuid;let C=h[N];C===void 0&&(C={},h[N]=C);let L=C[R];L===void 0&&(L=b.clone(),C[R]=L,T.addEventListener("dispose",w)),b=L}if(b.visible=T.visible,b.wireframe=T.wireframe,x===ii?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=s.properties.get(b);N.light=_}return b}function v(A,T,_,x,b){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===ii)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);const R=t.update(A),C=A.material;if(Array.isArray(C)){const L=R.groups;for(let O=0,H=L.length;O<H;O++){const B=L[O],G=C[B.materialIndex];if(G&&G.visible){const X=S(A,G,x,b);A.onBeforeShadow(s,A,T,_,R,X,B),s.renderBufferDirect(_,null,R,X,A,B),A.onAfterShadow(s,A,T,_,R,X,B)}}}else if(C.visible){const L=S(A,C,x,b);A.onBeforeShadow(s,A,T,_,R,L,null),s.renderBufferDirect(_,null,R,L,A,null),A.onAfterShadow(s,A,T,_,R,L,null)}}const N=A.children;for(let R=0,C=N.length;R<C;R++)v(N[R],T,_,x,b)}function w(A){A.target.removeEventListener("dispose",w);for(const _ in h){const x=h[_],b=A.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}const Lv={[Ur]:Or,[kr]:Hr,[Br]:Gr,[Cs]:zr,[Or]:Ur,[Hr]:kr,[Gr]:Br,[zr]:Cs};function Dv(s,t){function e(){let W=!1;const Dt=new xe;let st=null;const ht=new xe(0,0,0,0);return{setMask:function(Nt){st!==Nt&&!W&&(s.colorMask(Nt,Nt,Nt,Nt),st=Nt)},setLocked:function(Nt){W=Nt},setClear:function(Nt,Ct,Qt,Bt,tt){tt===!0&&(Nt*=Bt,Ct*=Bt,Qt*=Bt),Dt.set(Nt,Ct,Qt,Bt),ht.equals(Dt)===!1&&(s.clearColor(Nt,Ct,Qt,Bt),ht.copy(Dt))},reset:function(){W=!1,st=null,ht.set(-1,0,0,0)}}}function n(){let W=!1,Dt=!1,st=null,ht=null,Nt=null;return{setReversed:function(Ct){if(Dt!==Ct){const Qt=t.get("EXT_clip_control");Dt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);const Bt=Nt;Nt=null,this.setClear(Bt)}Dt=Ct},getReversed:function(){return Dt},setTest:function(Ct){Ct?Z(s.DEPTH_TEST):gt(s.DEPTH_TEST)},setMask:function(Ct){st!==Ct&&!W&&(s.depthMask(Ct),st=Ct)},setFunc:function(Ct){if(Dt&&(Ct=Lv[Ct]),ht!==Ct){switch(Ct){case Ur:s.depthFunc(s.NEVER);break;case Or:s.depthFunc(s.ALWAYS);break;case kr:s.depthFunc(s.LESS);break;case Cs:s.depthFunc(s.LEQUAL);break;case Br:s.depthFunc(s.EQUAL);break;case zr:s.depthFunc(s.GEQUAL);break;case Hr:s.depthFunc(s.GREATER);break;case Gr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=Ct}},setLocked:function(Ct){W=Ct},setClear:function(Ct){Nt!==Ct&&(Dt&&(Ct=1-Ct),s.clearDepth(Ct),Nt=Ct)},reset:function(){W=!1,st=null,ht=null,Nt=null,Dt=!1}}}function i(){let W=!1,Dt=null,st=null,ht=null,Nt=null,Ct=null,Qt=null,Bt=null,tt=null;return{setTest:function(bt){W||(bt?Z(s.STENCIL_TEST):gt(s.STENCIL_TEST))},setMask:function(bt){Dt!==bt&&!W&&(s.stencilMask(bt),Dt=bt)},setFunc:function(bt,ee,ze){(st!==bt||ht!==ee||Nt!==ze)&&(s.stencilFunc(bt,ee,ze),st=bt,ht=ee,Nt=ze)},setOp:function(bt,ee,ze){(Ct!==bt||Qt!==ee||Bt!==ze)&&(s.stencilOp(bt,ee,ze),Ct=bt,Qt=ee,Bt=ze)},setLocked:function(bt){W=bt},setClear:function(bt){tt!==bt&&(s.clearStencil(bt),tt=bt)},reset:function(){W=!1,Dt=null,st=null,ht=null,Nt=null,Ct=null,Qt=null,Bt=null,tt=null}}}const a=new e,o=new n,r=new i,l=new WeakMap,h=new WeakMap;let c={},d={},p=new WeakMap,u=[],f=null,M=!1,g=null,m=null,y=null,S=null,v=null,w=null,A=null,T=new kt(0,0,0),_=0,x=!1,b=null,E=null,N=null,R=null,C=null;const L=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,H=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=H>=2);let G=null,X={};const nt=s.getParameter(s.SCISSOR_BOX),dt=s.getParameter(s.VIEWPORT),Mt=new xe().fromArray(nt),k=new xe().fromArray(dt);function V(W,Dt,st,ht){const Nt=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(W,Ct),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<st;Qt++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(Dt,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,Nt):s.texImage2D(Dt+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Nt);return Ct}const Y={};Y[s.TEXTURE_2D]=V(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=V(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=V(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=V(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Z(s.DEPTH_TEST),o.setFunc(Cs),rt(!1),pt(ec),Z(s.CULL_FACE),F(bi);function Z(W){c[W]!==!0&&(s.enable(W),c[W]=!0)}function gt(W){c[W]!==!1&&(s.disable(W),c[W]=!1)}function yt(W,Dt){return d[W]!==Dt?(s.bindFramebuffer(W,Dt),d[W]=Dt,W===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Dt),W===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Dt),!0):!1}function St(W,Dt){let st=u,ht=!1;if(W){st=p.get(Dt),st===void 0&&(st=[],p.set(Dt,st));const Nt=W.textures;if(st.length!==Nt.length||st[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,Qt=Nt.length;Ct<Qt;Ct++)st[Ct]=s.COLOR_ATTACHMENT0+Ct;st.length=Nt.length,ht=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,ht=!0);ht&&s.drawBuffers(st)}function It(W){return f!==W?(s.useProgram(W),f=W,!0):!1}const j={[zi]:s.FUNC_ADD,[Bd]:s.FUNC_SUBTRACT,[zd]:s.FUNC_REVERSE_SUBTRACT};j[Hd]=s.MIN,j[Gd]=s.MAX;const J={[Wd]:s.ZERO,[Vd]:s.ONE,[Kd]:s.SRC_COLOR,[Nr]:s.SRC_ALPHA,[Qd]:s.SRC_ALPHA_SATURATE,[Yd]:s.DST_COLOR,[qd]:s.DST_ALPHA,[Xd]:s.ONE_MINUS_SRC_COLOR,[Fr]:s.ONE_MINUS_SRC_ALPHA,[jd]:s.ONE_MINUS_DST_COLOR,[$d]:s.ONE_MINUS_DST_ALPHA,[Zd]:s.CONSTANT_COLOR,[Jd]:s.ONE_MINUS_CONSTANT_COLOR,[tu]:s.CONSTANT_ALPHA,[eu]:s.ONE_MINUS_CONSTANT_ALPHA};function F(W,Dt,st,ht,Nt,Ct,Qt,Bt,tt,bt){if(W===bi){M===!0&&(gt(s.BLEND),M=!1);return}if(M===!1&&(Z(s.BLEND),M=!0),W!==kd){if(W!==g||bt!==x){if((m!==zi||v!==zi)&&(s.blendEquation(s.FUNC_ADD),m=zi,v=zi),bt)switch(W){case As:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.ONE,s.ONE);break;case nc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ic:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case As:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case nc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ic:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,S=null,w=null,A=null,T.set(0,0,0),_=0,g=W,x=bt}return}Nt=Nt||Dt,Ct=Ct||st,Qt=Qt||ht,(Dt!==m||Nt!==v)&&(s.blendEquationSeparate(j[Dt],j[Nt]),m=Dt,v=Nt),(st!==y||ht!==S||Ct!==w||Qt!==A)&&(s.blendFuncSeparate(J[st],J[ht],J[Ct],J[Qt]),y=st,S=ht,w=Ct,A=Qt),(Bt.equals(T)===!1||tt!==_)&&(s.blendColor(Bt.r,Bt.g,Bt.b,tt),T.copy(Bt),_=tt),g=W,x=!1}function ct(W,Dt){W.side===De?gt(s.CULL_FACE):Z(s.CULL_FACE);let st=W.side===nn;Dt&&(st=!st),rt(st),W.blending===As&&W.transparent===!1?F(bi):F(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),a.setMask(W.colorWrite);const ht=W.stencilWrite;r.setTest(ht),ht&&(r.setMask(W.stencilWriteMask),r.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),r.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ft(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function rt(W){b!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),b=W)}function pt(W){W!==Fd?(Z(s.CULL_FACE),W!==E&&(W===ec?s.cullFace(s.BACK):W===Ud?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):gt(s.CULL_FACE),E=W}function ot(W){W!==N&&(O&&s.lineWidth(W),N=W)}function ft(W,Dt,st){W?(Z(s.POLYGON_OFFSET_FILL),(R!==Dt||C!==st)&&(s.polygonOffset(Dt,st),R=Dt,C=st)):gt(s.POLYGON_OFFSET_FILL)}function At(W){W?Z(s.SCISSOR_TEST):gt(s.SCISSOR_TEST)}function U(W){W===void 0&&(W=s.TEXTURE0+L-1),G!==W&&(s.activeTexture(W),G=W)}function I(W,Dt,st){st===void 0&&(G===null?st=s.TEXTURE0+L-1:st=G);let ht=X[st];ht===void 0&&(ht={type:void 0,texture:void 0},X[st]=ht),(ht.type!==W||ht.texture!==Dt)&&(G!==st&&(s.activeTexture(st),G=st),s.bindTexture(W,Dt||Y[W]),ht.type=W,ht.texture=Dt)}function $(){const W=X[G];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(W){Mt.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Mt.copy(W))}function _t(W){k.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),k.copy(W))}function Gt(W,Dt){let st=h.get(Dt);st===void 0&&(st=new WeakMap,h.set(Dt,st));let ht=st.get(W);ht===void 0&&(ht=s.getUniformBlockIndex(Dt,W.name),st.set(W,ht))}function Wt(W,Dt){const ht=h.get(Dt).get(W);l.get(Dt)!==ht&&(s.uniformBlockBinding(Dt,ht,W.__bindingPointIndex),l.set(Dt,ht))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},G=null,X={},d={},p=new WeakMap,u=[],f=null,M=!1,g=null,m=null,y=null,S=null,v=null,w=null,A=null,T=new kt(0,0,0),_=0,x=!1,b=null,E=null,N=null,R=null,C=null,Mt.set(0,0,s.canvas.width,s.canvas.height),k.set(0,0,s.canvas.width,s.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:Z,disable:gt,bindFramebuffer:yt,drawBuffers:St,useProgram:It,setBlending:F,setMaterial:ct,setFlipSided:rt,setCullFace:pt,setLineWidth:ot,setPolygonOffset:ft,setScissorTest:At,activeTexture:U,bindTexture:I,unbindTexture:$,compressedTexImage2D:it,compressedTexImage3D:lt,texImage2D:Lt,texImage3D:Tt,updateUBOMapping:Gt,uniformBlockBinding:Wt,texStorage2D:qt,texStorage3D:vt,texSubImage2D:at,texSubImage3D:Ut,compressedTexSubImage2D:xt,compressedTexSubImage3D:Pt,scissor:Rt,viewport:_t,reset:he}}function Nv(s,t,e,n,i,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ut,c=new WeakMap;let d;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(U,I){return u?new OffscreenCanvas(U,I):ua("canvas")}function M(U,I,$){let it=1;const lt=At(U);if((lt.width>$||lt.height>$)&&(it=$/Math.max(lt.width,lt.height)),it<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const at=Math.floor(it*lt.width),Ut=Math.floor(it*lt.height);d===void 0&&(d=f(at,Ut));const xt=I?f(at,Ut):d;return xt.width=at,xt.height=Ut,xt.getContext("2d").drawImage(U,0,0,at,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+at+"x"+Ut+")."),xt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),U;return U}function g(U){return U.generateMipmaps}function m(U){s.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(U,I,$,it,lt=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let at=I;if(I===s.RED&&($===s.FLOAT&&(at=s.R32F),$===s.HALF_FLOAT&&(at=s.R16F),$===s.UNSIGNED_BYTE&&(at=s.R8)),I===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(at=s.R8UI),$===s.UNSIGNED_SHORT&&(at=s.R16UI),$===s.UNSIGNED_INT&&(at=s.R32UI),$===s.BYTE&&(at=s.R8I),$===s.SHORT&&(at=s.R16I),$===s.INT&&(at=s.R32I)),I===s.RG&&($===s.FLOAT&&(at=s.RG32F),$===s.HALF_FLOAT&&(at=s.RG16F),$===s.UNSIGNED_BYTE&&(at=s.RG8)),I===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(at=s.RG8UI),$===s.UNSIGNED_SHORT&&(at=s.RG16UI),$===s.UNSIGNED_INT&&(at=s.RG32UI),$===s.BYTE&&(at=s.RG8I),$===s.SHORT&&(at=s.RG16I),$===s.INT&&(at=s.RG32I)),I===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(at=s.RGB8UI),$===s.UNSIGNED_SHORT&&(at=s.RGB16UI),$===s.UNSIGNED_INT&&(at=s.RGB32UI),$===s.BYTE&&(at=s.RGB8I),$===s.SHORT&&(at=s.RGB16I),$===s.INT&&(at=s.RGB32I)),I===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),$===s.UNSIGNED_INT&&(at=s.RGBA32UI),$===s.BYTE&&(at=s.RGBA8I),$===s.SHORT&&(at=s.RGBA16I),$===s.INT&&(at=s.RGBA32I)),I===s.RGB&&$===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),I===s.RGBA){const Ut=lt?yo:fe.getTransfer(it);$===s.FLOAT&&(at=s.RGBA32F),$===s.HALF_FLOAT&&(at=s.RGBA16F),$===s.UNSIGNED_BYTE&&(at=Ut===ye?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(U,I){let $;return U?I===null||I===Xi||I===Ls?$=s.DEPTH24_STENCIL8:I===jn?$=s.DEPTH32F_STENCIL8:I===ha&&($=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Xi||I===Ls?$=s.DEPTH_COMPONENT24:I===jn?$=s.DEPTH_COMPONENT32F:I===ha&&($=s.DEPTH_COMPONENT16),$}function w(U,I){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==An&&U.minFilter!==Yn?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function A(U){const I=U.target;I.removeEventListener("dispose",A),_(I),I.isVideoTexture&&c.delete(I)}function T(U){const I=U.target;I.removeEventListener("dispose",T),b(I)}function _(U){const I=n.get(U);if(I.__webglInit===void 0)return;const $=U.source,it=p.get($);if(it){const lt=it[I.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&x(U),Object.keys(it).length===0&&p.delete($)}n.remove(U)}function x(U){const I=n.get(U);s.deleteTexture(I.__webglTexture);const $=U.source,it=p.get($);delete it[I.__cacheKey],o.memory.textures--}function b(U){const I=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(I.__webglFramebuffer[it]))for(let lt=0;lt<I.__webglFramebuffer[it].length;lt++)s.deleteFramebuffer(I.__webglFramebuffer[it][lt]);else s.deleteFramebuffer(I.__webglFramebuffer[it]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[it])}else{if(Array.isArray(I.__webglFramebuffer))for(let it=0;it<I.__webglFramebuffer.length;it++)s.deleteFramebuffer(I.__webglFramebuffer[it]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let it=0;it<I.__webglColorRenderbuffer.length;it++)I.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[it]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const $=U.textures;for(let it=0,lt=$.length;it<lt;it++){const at=n.get($[it]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove($[it])}n.remove(U)}let E=0;function N(){E=0}function R(){const U=E;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),E+=1,U}function C(U){const I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function L(U,I){const $=n.get(U);if(U.isVideoTexture&&ot(U),U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){const it=U.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k($,U,I);return}}e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+I)}function O(U,I){const $=n.get(U);if(U.version>0&&$.__version!==U.version){k($,U,I);return}e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+I)}function H(U,I){const $=n.get(U);if(U.version>0&&$.__version!==U.version){k($,U,I);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+I)}function B(U,I){const $=n.get(U);if(U.version>0&&$.__version!==U.version){V($,U,I);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+I)}const G={[Dn]:s.REPEAT,[xi]:s.CLAMP_TO_EDGE,[Kr]:s.MIRRORED_REPEAT},X={[An]:s.NEAREST,[hu]:s.NEAREST_MIPMAP_NEAREST,[Ma]:s.NEAREST_MIPMAP_LINEAR,[Yn]:s.LINEAR,[Bo]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},nt={[fu]:s.NEVER,[xu]:s.ALWAYS,[mu]:s.LESS,[jh]:s.LEQUAL,[gu]:s.EQUAL,[Mu]:s.GEQUAL,[vu]:s.GREATER,[yu]:s.NOTEQUAL};function dt(U,I){if(I.type===jn&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Yn||I.magFilter===Bo||I.magFilter===Ma||I.magFilter===Wi||I.minFilter===Yn||I.minFilter===Bo||I.minFilter===Ma||I.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,G[I.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,G[I.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,G[I.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,X[I.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,X[I.minFilter]),I.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,nt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===An||I.minFilter!==Ma&&I.minFilter!==Wi||I.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Mt(U,I){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",A));const it=I.source;let lt=p.get(it);lt===void 0&&(lt={},p.set(it,lt));const at=C(I);if(at!==U.__cacheKey){lt[at]===void 0&&(lt[at]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),lt[at].usedTimes++;const Ut=lt[U.__cacheKey];Ut!==void 0&&(lt[U.__cacheKey].usedTimes--,Ut.usedTimes===0&&x(I)),U.__cacheKey=at,U.__webglTexture=lt[at].texture}return $}function k(U,I,$){let it=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(it=s.TEXTURE_3D);const lt=Mt(U,I),at=I.source;e.bindTexture(it,U.__webglTexture,s.TEXTURE0+$);const Ut=n.get(at);if(at.version!==Ut.__version||lt===!0){e.activeTexture(s.TEXTURE0+$);const xt=fe.getPrimaries(fe.workingColorSpace),Pt=I.colorSpace===Mi?null:fe.getPrimaries(I.colorSpace),qt=I.colorSpace===Mi||xt===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let vt=M(I.image,!1,i.maxTextureSize);vt=ft(I,vt);const Lt=a.convert(I.format,I.colorSpace),Tt=a.convert(I.type);let Rt=S(I.internalFormat,Lt,Tt,I.colorSpace,I.isVideoTexture);dt(it,I);let _t;const Gt=I.mipmaps,Wt=I.isVideoTexture!==!0,he=Ut.__version===void 0||lt===!0,W=at.dataReady,Dt=w(I,vt);if(I.isDepthTexture)Rt=v(I.format===Ds,I.type),he&&(Wt?e.texStorage2D(s.TEXTURE_2D,1,Rt,vt.width,vt.height):e.texImage2D(s.TEXTURE_2D,0,Rt,vt.width,vt.height,0,Lt,Tt,null));else if(I.isDataTexture)if(Gt.length>0){Wt&&he&&e.texStorage2D(s.TEXTURE_2D,Dt,Rt,Gt[0].width,Gt[0].height);for(let st=0,ht=Gt.length;st<ht;st++)_t=Gt[st],Wt?W&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,_t.width,_t.height,Lt,Tt,_t.data):e.texImage2D(s.TEXTURE_2D,st,Rt,_t.width,_t.height,0,Lt,Tt,_t.data);I.generateMipmaps=!1}else Wt?(he&&e.texStorage2D(s.TEXTURE_2D,Dt,Rt,vt.width,vt.height),W&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt.width,vt.height,Lt,Tt,vt.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,vt.width,vt.height,0,Lt,Tt,vt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Wt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Rt,Gt[0].width,Gt[0].height,vt.depth);for(let st=0,ht=Gt.length;st<ht;st++)if(_t=Gt[st],I.format!==Gn)if(Lt!==null)if(Wt){if(W)if(I.layerUpdates.size>0){const Nt=Yc(_t.width,_t.height,I.format,I.type);for(const Ct of I.layerUpdates){const Qt=_t.data.subarray(Ct*Nt/_t.data.BYTES_PER_ELEMENT,(Ct+1)*Nt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,Ct,_t.width,_t.height,1,Lt,Qt)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,_t.width,_t.height,vt.depth,Lt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,Rt,_t.width,_t.height,vt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?W&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,_t.width,_t.height,vt.depth,Lt,Tt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,Rt,_t.width,_t.height,vt.depth,0,Lt,Tt,_t.data)}else{Wt&&he&&e.texStorage2D(s.TEXTURE_2D,Dt,Rt,Gt[0].width,Gt[0].height);for(let st=0,ht=Gt.length;st<ht;st++)_t=Gt[st],I.format!==Gn?Lt!==null?Wt?W&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,_t.width,_t.height,Lt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,st,Rt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?W&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,_t.width,_t.height,Lt,Tt,_t.data):e.texImage2D(s.TEXTURE_2D,st,Rt,_t.width,_t.height,0,Lt,Tt,_t.data)}else if(I.isDataArrayTexture)if(Wt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,Rt,vt.width,vt.height,vt.depth),W)if(I.layerUpdates.size>0){const st=Yc(vt.width,vt.height,I.format,I.type);for(const ht of I.layerUpdates){const Nt=vt.data.subarray(ht*st/vt.data.BYTES_PER_ELEMENT,(ht+1)*st/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,vt.width,vt.height,1,Lt,Tt,Nt)}I.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Lt,Tt,vt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,vt.width,vt.height,vt.depth,0,Lt,Tt,vt.data);else if(I.isData3DTexture)Wt?(he&&e.texStorage3D(s.TEXTURE_3D,Dt,Rt,vt.width,vt.height,vt.depth),W&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Lt,Tt,vt.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,vt.width,vt.height,vt.depth,0,Lt,Tt,vt.data);else if(I.isFramebufferTexture){if(he)if(Wt)e.texStorage2D(s.TEXTURE_2D,Dt,Rt,vt.width,vt.height);else{let st=vt.width,ht=vt.height;for(let Nt=0;Nt<Dt;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,Rt,st,ht,0,Lt,Tt,null),st>>=1,ht>>=1}}else if(Gt.length>0){if(Wt&&he){const st=At(Gt[0]);e.texStorage2D(s.TEXTURE_2D,Dt,Rt,st.width,st.height)}for(let st=0,ht=Gt.length;st<ht;st++)_t=Gt[st],Wt?W&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Lt,Tt,_t):e.texImage2D(s.TEXTURE_2D,st,Rt,Lt,Tt,_t);I.generateMipmaps=!1}else if(Wt){if(he){const st=At(vt);e.texStorage2D(s.TEXTURE_2D,Dt,Rt,st.width,st.height)}W&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Lt,Tt,vt)}else e.texImage2D(s.TEXTURE_2D,0,Rt,Lt,Tt,vt);g(I)&&m(it),Ut.__version=at.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function V(U,I,$){if(I.image.length!==6)return;const it=Mt(U,I),lt=I.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+$);const at=n.get(lt);if(lt.version!==at.__version||it===!0){e.activeTexture(s.TEXTURE0+$);const Ut=fe.getPrimaries(fe.workingColorSpace),xt=I.colorSpace===Mi?null:fe.getPrimaries(I.colorSpace),Pt=I.colorSpace===Mi||Ut===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const qt=I.isCompressedTexture||I.image[0].isCompressedTexture,vt=I.image[0]&&I.image[0].isDataTexture,Lt=[];for(let ht=0;ht<6;ht++)!qt&&!vt?Lt[ht]=M(I.image[ht],!0,i.maxCubemapSize):Lt[ht]=vt?I.image[ht].image:I.image[ht],Lt[ht]=ft(I,Lt[ht]);const Tt=Lt[0],Rt=a.convert(I.format,I.colorSpace),_t=a.convert(I.type),Gt=S(I.internalFormat,Rt,_t,I.colorSpace),Wt=I.isVideoTexture!==!0,he=at.__version===void 0||it===!0,W=lt.dataReady;let Dt=w(I,Tt);dt(s.TEXTURE_CUBE_MAP,I);let st;if(qt){Wt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,Gt,Tt.width,Tt.height);for(let ht=0;ht<6;ht++){st=Lt[ht].mipmaps;for(let Nt=0;Nt<st.length;Nt++){const Ct=st[Nt];I.format!==Gn?Rt!==null?Wt?W&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt,Gt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt,0,0,Ct.width,Ct.height,Rt,_t,Ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt,Gt,Ct.width,Ct.height,0,Rt,_t,Ct.data)}}}else{if(st=I.mipmaps,Wt&&he){st.length>0&&Dt++;const ht=At(Lt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,Gt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(vt){Wt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Lt[ht].width,Lt[ht].height,Rt,_t,Lt[ht].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Gt,Lt[ht].width,Lt[ht].height,0,Rt,_t,Lt[ht].data);for(let Nt=0;Nt<st.length;Nt++){const Qt=st[Nt].image[ht].image;Wt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt+1,0,0,Qt.width,Qt.height,Rt,_t,Qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt+1,Gt,Qt.width,Qt.height,0,Rt,_t,Qt.data)}}else{Wt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Rt,_t,Lt[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Gt,Rt,_t,Lt[ht]);for(let Nt=0;Nt<st.length;Nt++){const Ct=st[Nt];Wt?W&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt+1,0,0,Rt,_t,Ct.image[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt+1,Gt,Rt,_t,Ct.image[ht])}}}g(I)&&m(s.TEXTURE_CUBE_MAP),at.__version=lt.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function Y(U,I,$,it,lt,at){const Ut=a.convert($.format,$.colorSpace),xt=a.convert($.type),Pt=S($.internalFormat,Ut,xt,$.colorSpace),qt=n.get(I),vt=n.get($);if(vt.__renderTarget=I,!qt.__hasExternalTextures){const Lt=Math.max(1,I.width>>at),Tt=Math.max(1,I.height>>at);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,at,Pt,Lt,Tt,I.depth,0,Ut,xt,null):e.texImage2D(lt,at,Pt,Lt,Tt,0,Ut,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),pt(I)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,lt,vt.__webglTexture,0,rt(I)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,lt,vt.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Z(U,I,$){if(s.bindRenderbuffer(s.RENDERBUFFER,U),I.depthBuffer){const it=I.depthTexture,lt=it&&it.isDepthTexture?it.type:null,at=v(I.stencilBuffer,lt),Ut=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=rt(I);pt(I)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,at,I.width,I.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,at,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,at,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ut,s.RENDERBUFFER,U)}else{const it=I.textures;for(let lt=0;lt<it.length;lt++){const at=it[lt],Ut=a.convert(at.format,at.colorSpace),xt=a.convert(at.type),Pt=S(at.internalFormat,Ut,xt,at.colorSpace),qt=rt(I);$&&pt(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,Pt,I.width,I.height):pt(I)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,Pt,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function gt(U,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(I.depthTexture);it.__renderTarget=I,(!it.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);const lt=it.__webglTexture,at=rt(I);if(I.depthTexture.format===Ts)pt(I)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0);else if(I.depthTexture.format===Ds)pt(I)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function yt(U){const I=n.get(U),$=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){const it=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),it){const lt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,it.removeEventListener("dispose",lt)};it.addEventListener("dispose",lt),I.__depthDisposeCallback=lt}I.__boundDepthTexture=it}if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");gt(I.__webglFramebuffer,U)}else if($){I.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[it]),I.__webglDepthbuffer[it]===void 0)I.__webglDepthbuffer[it]=s.createRenderbuffer(),Z(I.__webglDepthbuffer[it],U,!1);else{const lt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=I.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,at)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),Z(I.__webglDepthbuffer,U,!1);else{const it=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(U,I,$){const it=n.get(U);I!==void 0&&Y(it.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&yt(U)}function It(U){const I=U.texture,$=n.get(U),it=n.get(I);U.addEventListener("dispose",T);const lt=U.textures,at=U.isWebGLCubeRenderTarget===!0,Ut=lt.length>1;if(Ut||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=I.version,o.memory.textures++),at){$.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer[xt]=[];for(let Pt=0;Pt<I.mipmaps.length;Pt++)$.__webglFramebuffer[xt][Pt]=s.createFramebuffer()}else $.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer=[];for(let xt=0;xt<I.mipmaps.length;xt++)$.__webglFramebuffer[xt]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Ut)for(let xt=0,Pt=lt.length;xt<Pt;xt++){const qt=n.get(lt[xt]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&pt(U)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xt=0;xt<lt.length;xt++){const Pt=lt[xt];$.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[xt]);const qt=a.convert(Pt.format,Pt.colorSpace),vt=a.convert(Pt.type),Lt=S(Pt.internalFormat,qt,vt,Pt.colorSpace,U.isXRRenderTarget===!0),Tt=rt(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,Lt,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,$.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Z($.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),dt(s.TEXTURE_CUBE_MAP,I);for(let xt=0;xt<6;xt++)if(I.mipmaps&&I.mipmaps.length>0)for(let Pt=0;Pt<I.mipmaps.length;Pt++)Y($.__webglFramebuffer[xt][Pt],U,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt);else Y($.__webglFramebuffer[xt],U,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(I)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let xt=0,Pt=lt.length;xt<Pt;xt++){const qt=lt[xt],vt=n.get(qt);e.bindTexture(s.TEXTURE_2D,vt.__webglTexture),dt(s.TEXTURE_2D,qt),Y($.__webglFramebuffer,U,qt,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),g(qt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(xt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,it.__webglTexture),dt(xt,I),I.mipmaps&&I.mipmaps.length>0)for(let Pt=0;Pt<I.mipmaps.length;Pt++)Y($.__webglFramebuffer[Pt],U,I,s.COLOR_ATTACHMENT0,xt,Pt);else Y($.__webglFramebuffer,U,I,s.COLOR_ATTACHMENT0,xt,0);g(I)&&m(xt),e.unbindTexture()}U.depthBuffer&&yt(U)}function j(U){const I=U.textures;for(let $=0,it=I.length;$<it;$++){const lt=I[$];if(g(lt)){const at=y(U),Ut=n.get(lt).__webglTexture;e.bindTexture(at,Ut),m(at),e.unbindTexture()}}}const J=[],F=[];function ct(U){if(U.samples>0){if(pt(U)===!1){const I=U.textures,$=U.width,it=U.height;let lt=s.COLOR_BUFFER_BIT;const at=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=n.get(U),xt=I.length>1;if(xt)for(let Pt=0;Pt<I.length;Pt++)e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Pt=0;Pt<I.length;Pt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const qt=n.get(I[Pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,$,it,0,0,$,it,lt,s.NEAREST),l===!0&&(J.length=0,F.length=0,J.push(s.COLOR_ATTACHMENT0+Pt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(J.push(at),F.push(at),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let Pt=0;Pt<I.length;Pt++){e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const qt=n.get(I[Pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const I=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function rt(U){return Math.min(i.maxSamples,U.samples)}function pt(U){const I=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ot(U){const I=o.render.frame;c.get(U)!==I&&(c.set(U,I),U.update())}function ft(U,I){const $=U.colorSpace,it=U.format,lt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==Ns&&$!==Mi&&(fe.getTransfer($)===ye?(it!==Gn||lt!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),I}function At(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=R,this.resetTextureUnits=N,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=B,this.rebindTextures=St,this.setupRenderTarget=It,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=pt}function Fv(s,t){function e(n,i=Mi){let a;const o=fe.getTransfer(i);if(n===ri)return s.UNSIGNED_BYTE;if(n===Il)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return s.BYTE;if(n===Gh)return s.SHORT;if(n===ha)return s.UNSIGNED_SHORT;if(n===Rl)return s.INT;if(n===Xi)return s.UNSIGNED_INT;if(n===jn)return s.FLOAT;if(n===va)return s.HALF_FLOAT;if(n===Vh)return s.ALPHA;if(n===Kh)return s.RGB;if(n===Gn)return s.RGBA;if(n===Xh)return s.LUMINANCE;if(n===qh)return s.LUMINANCE_ALPHA;if(n===Ts)return s.DEPTH_COMPONENT;if(n===Ds)return s.DEPTH_STENCIL;if(n===Dl)return s.RED;if(n===Nl)return s.RED_INTEGER;if(n===$h)return s.RG;if(n===Fl)return s.RG_INTEGER;if(n===Ul)return s.RGBA_INTEGER;if(n===so||n===ao||n===oo||n===ro)if(o===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===so)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===so)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xr||n===qr||n===$r||n===Yr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Xr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$r)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jr||n===Qr||n===Zr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===jr||n===Qr)return o===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Zr)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jr||n===tl||n===el||n===nl||n===il||n===sl||n===al||n===ol||n===rl||n===ll||n===cl||n===hl||n===dl||n===ul)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Jr)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===pl||n===fl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===lo)return o===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yh||n===ml||n===gl||n===vl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===lo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Uv={type:"move"};class Mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,o=null;const r=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(const M of t.hand.values()){const g=e.getJointPose(M,n),m=this._getHandJoint(h,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=c.position.distanceTo(d.position),u=.02,f=.005;h.inputState.pinching&&p>u+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=u-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Uv)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`;class Bv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new sn,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new en({vertexShader:Ov,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new z(new ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zv extends ji{constructor(t,e){super();const n=this;let i=null,a=1,o=null,r="local-floor",l=1,h=null,c=null,d=null,p=null,u=null,f=null;const M=new Bv,g=e.getContextAttributes();let m=null,y=null;const S=[],v=[],w=new ut;let A=null;const T=new cn;T.viewport=new xe;const _=new cn;_.viewport=new xe;const x=[T,_],b=new of;let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let V=S[k];return V===void 0&&(V=new Mr,S[k]=V),V.getTargetRaySpace()},this.getControllerGrip=function(k){let V=S[k];return V===void 0&&(V=new Mr,S[k]=V),V.getGripSpace()},this.getHand=function(k){let V=S[k];return V===void 0&&(V=new Mr,S[k]=V),V.getHandSpace()};function R(k){const V=v.indexOf(k.inputSource);if(V===-1)return;const Y=S[V];Y!==void 0&&(Y.update(k.inputSource,k.frame,h||o),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function C(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",L);for(let k=0;k<S.length;k++){const V=v[k];V!==null&&(v[k]=null,S[k].disconnect(V))}E=null,N=null,M.reset(),t.setRenderTarget(m),u=null,p=null,d=null,i=null,y=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",C),i.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Y=null,Z=null,gt=null;g.depth&&(gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=g.stencil?Ds:Ts,Z=g.stencil?Ls:Xi);const yt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:a};d=new XRWebGLBinding(i,e),p=d.createProjectionLayer(yt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new qi(p.textureWidth,p.textureHeight,{format:Gn,type:ri,depthTexture:new rd(p.textureWidth,p.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}else{const Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(i,e,Y),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new qi(u.framebufferWidth,u.framebufferHeight,{format:Gn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await i.requestReferenceSpace(r),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function L(k){for(let V=0;V<k.removed.length;V++){const Y=k.removed[V],Z=v.indexOf(Y);Z>=0&&(v[Z]=null,S[Z].disconnect(Y))}for(let V=0;V<k.added.length;V++){const Y=k.added[V];let Z=v.indexOf(Y);if(Z===-1){for(let yt=0;yt<S.length;yt++)if(yt>=v.length){v.push(Y),Z=yt;break}else if(v[yt]===null){v[yt]=Y,Z=yt;break}if(Z===-1)break}const gt=S[Z];gt&&gt.connect(Y)}}const O=new P,H=new P;function B(k,V,Y){O.setFromMatrixPosition(V.matrixWorld),H.setFromMatrixPosition(Y.matrixWorld);const Z=O.distanceTo(H),gt=V.projectionMatrix.elements,yt=Y.projectionMatrix.elements,St=gt[14]/(gt[10]-1),It=gt[14]/(gt[10]+1),j=(gt[9]+1)/gt[5],J=(gt[9]-1)/gt[5],F=(gt[8]-1)/gt[0],ct=(yt[8]+1)/yt[0],rt=St*F,pt=St*ct,ot=Z/(-F+ct),ft=ot*-F;if(V.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ft),k.translateZ(ot),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),gt[10]===-1)k.projectionMatrix.copy(V.projectionMatrix),k.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const At=St+ot,U=It+ot,I=rt-ft,$=pt+(Z-ft),it=j*It/U*At,lt=J*It/U*At;k.projectionMatrix.makePerspective(I,$,it,lt,At,U),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function G(k,V){V===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(V.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let V=k.near,Y=k.far;M.texture!==null&&(M.depthNear>0&&(V=M.depthNear),M.depthFar>0&&(Y=M.depthFar)),b.near=_.near=T.near=V,b.far=_.far=T.far=Y,(E!==b.near||N!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,N=b.far),T.layers.mask=k.layers.mask|2,_.layers.mask=k.layers.mask|4,b.layers.mask=T.layers.mask|_.layers.mask;const Z=k.parent,gt=b.cameras;G(b,Z);for(let yt=0;yt<gt.length;yt++)G(gt[yt],Z);gt.length===2?B(b,T,_):b.projectionMatrix.copy(T.projectionMatrix),X(k,b,Z)};function X(k,V,Y){Y===null?k.matrix.copy(V.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(V.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(V.projectionMatrix),k.projectionMatrixInverse.copy(V.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=da*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(k){l=k,p!==null&&(p.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(b)};let nt=null;function dt(k,V){if(c=V.getViewerPose(h||o),f=V,c!==null){const Y=c.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Z=!1;Y.length!==b.cameras.length&&(b.cameras.length=0,Z=!0);for(let yt=0;yt<Y.length;yt++){const St=Y[yt];let It=null;if(u!==null)It=u.getViewport(St);else{const J=d.getViewSubImage(p,St);It=J.viewport,yt===0&&(t.setRenderTargetTextures(y,J.colorTexture,p.ignoreDepthValues?void 0:J.depthStencilTexture),t.setRenderTarget(y))}let j=x[yt];j===void 0&&(j=new cn,j.layers.enable(yt),j.viewport=new xe,x[yt]=j),j.matrix.fromArray(St.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(St.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(It.x,It.y,It.width,It.height),yt===0&&(b.matrix.copy(j.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Z===!0&&b.cameras.push(j)}const gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")){const yt=d.getDepthInformation(Y[0]);yt&&yt.isValid&&yt.texture&&M.init(t,yt,i.renderState)}}for(let Y=0;Y<S.length;Y++){const Z=v[Y],gt=S[Y];Z!==null&&gt!==void 0&&gt.update(Z,V,h||o)}nt&&nt(k,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),f=null}const Mt=new Md;Mt.setAnimationLoop(dt),this.setAnimationLoop=function(k){nt=k},this.dispose=function(){}}}const Di=new Ve,Hv=new ce;function Gv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,id(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,S,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),d(g,m)):m.isMeshPhongMaterial?(a(g,m),c(g,m)):m.isMeshStandardMaterial?(a(g,m),p(g,m),m.isMeshPhysicalMaterial&&u(g,m,v)):m.isMeshMatcapMaterial?(a(g,m),f(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),M(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&r(g,m)):m.isPointsMaterial?l(g,m,y,S):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),S=y.envMap,v=y.envMapRotation;S&&(g.envMap.value=S,Di.copy(v),Di.x*=-1,Di.y*=-1,Di.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(Di)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function r(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wv(s,t,e,n){let i={},a={},o=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const v=S.program;n.uniformBlockBinding(y,v)}function h(y,S){let v=i[y.id];v===void 0&&(f(y),v=c(y),i[y.id]=v,y.addEventListener("dispose",g));const w=S.program;n.updateUBOMapping(y,w);const A=t.render.frame;a[y.id]!==A&&(p(y),a[y.id]=A)}function c(y){const S=d();y.__bindingPointIndex=S;const v=s.createBuffer(),w=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,w,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,v),v}function d(){for(let y=0;y<r;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const S=i[y.id],v=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,T=v.length;A<T;A++){const _=Array.isArray(v[A])?v[A]:[v[A]];for(let x=0,b=_.length;x<b;x++){const E=_[x];if(u(E,A,x,w)===!0){const N=E.__offset,R=Array.isArray(E.value)?E.value:[E.value];let C=0;for(let L=0;L<R.length;L++){const O=R[L],H=M(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,N+C,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,C),C+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,S,v,w){const A=y.value,T=S+"_"+v;if(w[T]===void 0)return typeof A=="number"||typeof A=="boolean"?w[T]=A:w[T]=A.clone(),!0;{const _=w[T];if(typeof A=="number"||typeof A=="boolean"){if(_!==A)return w[T]=A,!0}else if(_.equals(A)===!1)return _.copy(A),!0}return!1}function f(y){const S=y.uniforms;let v=0;const w=16;for(let T=0,_=S.length;T<_;T++){const x=Array.isArray(S[T])?S[T]:[S[T]];for(let b=0,E=x.length;b<E;b++){const N=x[b],R=Array.isArray(N.value)?N.value:[N.value];for(let C=0,L=R.length;C<L;C++){const O=R[C],H=M(O),B=v%w,G=B%H.boundary,X=B+G;v+=G,X!==0&&w-X<H.storage&&(v+=w-X),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=H.storage}}}const A=v%w;return A>0&&(v+=w-A),y.__size=v,y.__cache={},this}function M(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){const S=y.target;S.removeEventListener("dispose",g);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete a[S.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},a={}}return{bind:l,update:h,dispose:m}}class Vv{constructor(t={}){const{canvas:e=Ou(),context:n=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const f=new Uint32Array(4),M=new Int32Array(4);let g=null,m=null;const y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Si,this.toneMappingExposure=1;const v=this;let w=!1,A=0,T=0,_=null,x=-1,b=null;const E=new xe,N=new xe;let R=null;const C=new kt(0);let L=0,O=e.width,H=e.height,B=1,G=null,X=null;const nt=new xe(0,0,O,H),dt=new xe(0,0,O,H);let Mt=!1;const k=new zl;let V=!1,Y=!1;this.transmissionResolutionScale=1;const Z=new ce,gt=new ce,yt=new P,St=new xe,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function J(){return _===null?B:1}let F=n;function ct(D,K){return e.getContext(D,K)}try{const D={alpha:!0,depth:i,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cl}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),F===null){const K="webgl2";if(F=ct(K,D),F===null)throw ct(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let rt,pt,ot,ft,At,U,I,$,it,lt,at,Ut,xt,Pt,qt,vt,Lt,Tt,Rt,_t,Gt,Wt,he,W;function Dt(){rt=new J0(F),rt.init(),Wt=new Fv(F,rt),pt=new q0(F,rt,t,Wt),ot=new Dv(F,rt),pt.reverseDepthBuffer&&p&&ot.buffers.depth.setReversed(!0),ft=new ng(F),At=new xv,U=new Nv(F,rt,ot,At,pt,Wt,ft),I=new Y0(v),$=new Z0(v),it=new cf(F),he=new K0(F,it),lt=new tg(F,it,ft,he),at=new sg(F,lt,it,ft),Rt=new ig(F,pt,U),vt=new $0(At),Ut=new Mv(v,I,$,rt,pt,he,vt),xt=new Gv(v,At),Pt=new bv,qt=new Pv(rt),Tt=new V0(v,I,$,ot,at,u,l),Lt=new Iv(v,at,pt),W=new Wv(F,ft,pt,ot),_t=new X0(F,rt,ft),Gt=new eg(F,rt,ft),ft.programs=Ut.programs,v.capabilities=pt,v.extensions=rt,v.properties=At,v.renderLists=Pt,v.shadowMap=Lt,v.state=ot,v.info=ft}Dt();const st=new zv(v,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const D=rt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=rt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(O,H,!1))},this.getSize=function(D){return D.set(O,H)},this.setSize=function(D,K,Q=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=D,H=K,e.width=Math.floor(D*B),e.height=Math.floor(K*B),Q===!0&&(e.style.width=D+"px",e.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(O*B,H*B).floor()},this.setDrawingBufferSize=function(D,K,Q){O=D,H=K,B=Q,e.width=Math.floor(D*Q),e.height=Math.floor(K*Q),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(E)},this.getViewport=function(D){return D.copy(nt)},this.setViewport=function(D,K,Q,et){D.isVector4?nt.set(D.x,D.y,D.z,D.w):nt.set(D,K,Q,et),ot.viewport(E.copy(nt).multiplyScalar(B).round())},this.getScissor=function(D){return D.copy(dt)},this.setScissor=function(D,K,Q,et){D.isVector4?dt.set(D.x,D.y,D.z,D.w):dt.set(D,K,Q,et),ot.scissor(N.copy(dt).multiplyScalar(B).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(D){ot.setScissorTest(Mt=D)},this.setOpaqueSort=function(D){G=D},this.setTransparentSort=function(D){X=D},this.getClearColor=function(D){return D.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(D=!0,K=!0,Q=!0){let et=0;if(D){let q=!1;if(_!==null){const Et=_.texture.format;q=Et===Ul||Et===Fl||Et===Nl}if(q){const Et=_.texture.type,Ot=Et===ri||Et===Xi||Et===ha||Et===Ls||Et===Il||Et===Ll,zt=Tt.getClearColor(),Ht=Tt.getClearAlpha(),Jt=zt.r,te=zt.g,Xt=zt.b;Ot?(f[0]=Jt,f[1]=te,f[2]=Xt,f[3]=Ht,F.clearBufferuiv(F.COLOR,0,f)):(M[0]=Jt,M[1]=te,M[2]=Xt,M[3]=Ht,F.clearBufferiv(F.COLOR,0,M))}else et|=F.COLOR_BUFFER_BIT}K&&(et|=F.DEPTH_BUFFER_BIT),Q&&(et|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Tt.dispose(),Pt.dispose(),qt.dispose(),At.dispose(),I.dispose(),$.dispose(),at.dispose(),he.dispose(),W.dispose(),Ut.dispose(),st.dispose(),st.removeEventListener("sessionstart",Tn),st.removeEventListener("sessionend",Vn),$e.stop()};function ht(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const D=ft.autoReset,K=Lt.enabled,Q=Lt.autoUpdate,et=Lt.needsUpdate,q=Lt.type;Dt(),ft.autoReset=D,Lt.enabled=K,Lt.autoUpdate=Q,Lt.needsUpdate=et,Lt.type=q}function Ct(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Qt(D){const K=D.target;K.removeEventListener("dispose",Qt),Bt(K)}function Bt(D){tt(D),At.remove(D)}function tt(D){const K=At.get(D).programs;K!==void 0&&(K.forEach(function(Q){Ut.releaseProgram(Q)}),D.isShaderMaterial&&Ut.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,Q,et,q,Et){K===null&&(K=It);const Ot=q.isMesh&&q.matrixWorld.determinant()<0,zt=Ye(D,K,Q,et,q);ot.setMaterial(et,Ot);let Ht=Q.index,Jt=1;if(et.wireframe===!0){if(Ht=lt.getWireframeAttribute(Q),Ht===void 0)return;Jt=2}const te=Q.drawRange,Xt=Q.attributes.position;let de=te.start*Jt,me=(te.start+te.count)*Jt;Et!==null&&(de=Math.max(de,Et.start*Jt),me=Math.min(me,(Et.start+Et.count)*Jt)),Ht!==null?(de=Math.max(de,0),me=Math.min(me,Ht.count)):Xt!=null&&(de=Math.max(de,0),me=Math.min(me,Xt.count));const He=me-de;if(He<0||He===1/0)return;he.setup(q,et,zt,Q,Ht);let ke,pe=_t;if(Ht!==null&&(ke=it.get(Ht),pe=Gt,pe.setIndex(ke)),q.isMesh)et.wireframe===!0?(ot.setLineWidth(et.wireframeLinewidth*J()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(q.isLine){let $t=et.linewidth;$t===void 0&&($t=1),ot.setLineWidth($t*J()),q.isLineSegments?pe.setMode(F.LINES):q.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else q.isPoints?pe.setMode(F.POINTS):q.isSprite&&pe.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)pe.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const $t=q._multiDrawStarts,Je=q._multiDrawCounts,ge=q._multiDrawCount,Un=Ht?it.get(Ht).bytesPerElement:1,ns=At.get(et).currentProgram.getUniforms();for(let bn=0;bn<ge;bn++)ns.setValue(F,"_gl_DrawID",bn),pe.render($t[bn]/Un,Je[bn])}else if(q.isInstancedMesh)pe.renderInstances(de,He,q.count);else if(Q.isInstancedBufferGeometry){const $t=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Je=Math.min(Q.instanceCount,$t);pe.renderInstances(de,He,Je)}else pe.render(de,He)};function bt(D,K,Q){D.transparent===!0&&D.side===De&&D.forceSinglePass===!1?(D.side=nn,D.needsUpdate=!0,wt(D,K,Q),D.side=Wn,D.needsUpdate=!0,wt(D,K,Q),D.side=De):wt(D,K,Q)}this.compile=function(D,K,Q=null){Q===null&&(Q=D),m=qt.get(Q),m.init(K),S.push(m),Q.traverseVisible(function(q){q.isLight&&q.layers.test(K.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),D!==Q&&D.traverseVisible(function(q){q.isLight&&q.layers.test(K.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const et=new Set;return D.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Et=q.material;if(Et)if(Array.isArray(Et))for(let Ot=0;Ot<Et.length;Ot++){const zt=Et[Ot];bt(zt,Q,q),et.add(zt)}else bt(Et,Q,q),et.add(Et)}),S.pop(),m=null,et},this.compileAsync=function(D,K,Q=null){const et=this.compile(D,K,Q);return new Promise(q=>{function Et(){if(et.forEach(function(Ot){At.get(Ot).currentProgram.isReady()&&et.delete(Ot)}),et.size===0){q(D);return}setTimeout(Et,10)}rt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ee=null;function ze(D){ee&&ee(D)}function Tn(){$e.stop()}function Vn(){$e.start()}const $e=new Md;$e.setAnimationLoop(ze),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(D){ee=D,st.setAnimationLoop(D),D===null?$e.stop():$e.start()},st.addEventListener("sessionstart",Tn),st.addEventListener("sessionend",Vn),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(K),K=st.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,K,_),m=qt.get(D,S.length),m.init(K),S.push(m),gt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k.setFromProjectionMatrix(gt),Y=this.localClippingEnabled,V=vt.init(this.clippingPlanes,Y),g=Pt.get(D,y.length),g.init(),y.push(g),st.enabled===!0&&st.isPresenting===!0){const Et=v.xr.getDepthSensingMesh();Et!==null&&xn(Et,K,-1/0,v.sortObjects)}xn(D,K,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(G,X),j=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,j&&Tt.addToRenderList(g,D),this.info.render.frame++,V===!0&&vt.beginShadows();const Q=m.state.shadowsArray;Lt.render(Q,D,K),V===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=g.opaque,q=g.transmissive;if(m.setupLights(),K.isArrayCamera){const Et=K.cameras;if(q.length>0)for(let Ot=0,zt=Et.length;Ot<zt;Ot++){const Ht=Et[Ot];Te(et,q,D,Ht)}j&&Tt.render(D);for(let Ot=0,zt=Et.length;Ot<zt;Ot++){const Ht=Et[Ot];Pn(g,D,Ht,Ht.viewport)}}else q.length>0&&Te(et,q,D,K),j&&Tt.render(D),Pn(g,D,K);_!==null&&T===0&&(U.updateMultisampleRenderTarget(_),U.updateRenderTargetMipmap(_)),D.isScene===!0&&D.onAfterRender(v,D,K),he.resetDefaultState(),x=-1,b=null,S.pop(),S.length>0?(m=S[S.length-1],V===!0&&vt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function xn(D,K,Q,et){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||k.intersectsSprite(D)){et&&St.setFromMatrixPosition(D.matrixWorld).applyMatrix4(gt);const Ot=at.update(D),zt=D.material;zt.visible&&g.push(D,Ot,zt,Q,St.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||k.intersectsObject(D))){const Ot=at.update(D),zt=D.material;if(et&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),St.copy(D.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),St.copy(Ot.boundingSphere.center)),St.applyMatrix4(D.matrixWorld).applyMatrix4(gt)),Array.isArray(zt)){const Ht=Ot.groups;for(let Jt=0,te=Ht.length;Jt<te;Jt++){const Xt=Ht[Jt],de=zt[Xt.materialIndex];de&&de.visible&&g.push(D,Ot,de,Q,St.z,Xt)}}else zt.visible&&g.push(D,Ot,zt,Q,St.z,null)}}const Et=D.children;for(let Ot=0,zt=Et.length;Ot<zt;Ot++)xn(Et[Ot],K,Q,et)}function Pn(D,K,Q,et){const q=D.opaque,Et=D.transmissive,Ot=D.transparent;m.setupLightsView(Q),V===!0&&vt.setGlobalState(v.clippingPlanes,Q),et&&ot.viewport(E.copy(et)),q.length>0&&Oe(q,K,Q),Et.length>0&&Oe(Et,K,Q),Ot.length>0&&Oe(Ot,K,Q),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Te(D,K,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new qi(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?va:ri,minFilter:Wi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const Et=m.state.transmissionRenderTarget[et.id],Ot=et.viewport||E;Et.setSize(Ot.z*v.transmissionResolutionScale,Ot.w*v.transmissionResolutionScale);const zt=v.getRenderTarget();v.setRenderTarget(Et),v.getClearColor(C),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),j&&Tt.render(Q);const Ht=v.toneMapping;v.toneMapping=Si;const Jt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),V===!0&&vt.setGlobalState(v.clippingPlanes,et),Oe(D,Q,et),U.updateMultisampleRenderTarget(Et),U.updateRenderTargetMipmap(Et),rt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Xt=0,de=K.length;Xt<de;Xt++){const me=K[Xt],He=me.object,ke=me.geometry,pe=me.material,$t=me.group;if(pe.side===De&&He.layers.test(et.layers)){const Je=pe.side;pe.side=nn,pe.needsUpdate=!0,Pe(He,Q,et,ke,pe,$t),pe.side=Je,pe.needsUpdate=!0,te=!0}}te===!0&&(U.updateMultisampleRenderTarget(Et),U.updateRenderTargetMipmap(Et))}v.setRenderTarget(zt),v.setClearColor(C,L),Jt!==void 0&&(et.viewport=Jt),v.toneMapping=Ht}function Oe(D,K,Q){const et=K.isScene===!0?K.overrideMaterial:null;for(let q=0,Et=D.length;q<Et;q++){const Ot=D[q],zt=Ot.object,Ht=Ot.geometry,Jt=et===null?Ot.material:et,te=Ot.group;zt.layers.test(Q.layers)&&Pe(zt,K,Q,Ht,Jt,te)}}function Pe(D,K,Q,et,q,Et){D.onBeforeRender(v,K,Q,et,q,Et),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),q.onBeforeRender(v,K,Q,et,D,Et),q.transparent===!0&&q.side===De&&q.forceSinglePass===!1?(q.side=nn,q.needsUpdate=!0,v.renderBufferDirect(Q,K,et,q,D,Et),q.side=Wn,q.needsUpdate=!0,v.renderBufferDirect(Q,K,et,q,D,Et),q.side=De):v.renderBufferDirect(Q,K,et,q,D,Et),D.onAfterRender(v,K,Q,et,q,Et)}function wt(D,K,Q){K.isScene!==!0&&(K=It);const et=At.get(D),q=m.state.lights,Et=m.state.shadowsArray,Ot=q.state.version,zt=Ut.getParameters(D,q.state,Et,K,Q),Ht=Ut.getProgramCacheKey(zt);let Jt=et.programs;et.environment=D.isMeshStandardMaterial?K.environment:null,et.fog=K.fog,et.envMap=(D.isMeshStandardMaterial?$:I).get(D.envMap||et.environment),et.envMapRotation=et.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,Jt===void 0&&(D.addEventListener("dispose",Qt),Jt=new Map,et.programs=Jt);let te=Jt.get(Ht);if(te!==void 0){if(et.currentProgram===te&&et.lightsStateVersion===Ot)return ue(D,zt),te}else zt.uniforms=Ut.getUniforms(D),D.onBeforeCompile(zt,v),te=Ut.acquireProgram(zt,Ht),Jt.set(Ht,te),et.uniforms=zt.uniforms;const Xt=et.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xt.clippingPlanes=vt.uniform),ue(D,zt),et.needsLights=Fn(D),et.lightsStateVersion=Ot,et.needsLights&&(Xt.ambientLightColor.value=q.state.ambient,Xt.lightProbe.value=q.state.probe,Xt.directionalLights.value=q.state.directional,Xt.directionalLightShadows.value=q.state.directionalShadow,Xt.spotLights.value=q.state.spot,Xt.spotLightShadows.value=q.state.spotShadow,Xt.rectAreaLights.value=q.state.rectArea,Xt.ltc_1.value=q.state.rectAreaLTC1,Xt.ltc_2.value=q.state.rectAreaLTC2,Xt.pointLights.value=q.state.point,Xt.pointLightShadows.value=q.state.pointShadow,Xt.hemisphereLights.value=q.state.hemi,Xt.directionalShadowMap.value=q.state.directionalShadowMap,Xt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xt.spotShadowMap.value=q.state.spotShadowMap,Xt.spotLightMatrix.value=q.state.spotLightMatrix,Xt.spotLightMap.value=q.state.spotLightMap,Xt.pointShadowMap.value=q.state.pointShadowMap,Xt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=te,et.uniformsList=null,te}function le(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=uo.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function ue(D,K){const Q=At.get(D);Q.outputColorSpace=K.outputColorSpace,Q.batching=K.batching,Q.batchingColor=K.batchingColor,Q.instancing=K.instancing,Q.instancingColor=K.instancingColor,Q.instancingMorph=K.instancingMorph,Q.skinning=K.skinning,Q.morphTargets=K.morphTargets,Q.morphNormals=K.morphNormals,Q.morphColors=K.morphColors,Q.morphTargetsCount=K.morphTargetsCount,Q.numClippingPlanes=K.numClippingPlanes,Q.numIntersection=K.numClipIntersection,Q.vertexAlphas=K.vertexAlphas,Q.vertexTangents=K.vertexTangents,Q.toneMapping=K.toneMapping}function Ye(D,K,Q,et,q){K.isScene!==!0&&(K=It),U.resetTextureUnits();const Et=K.fog,Ot=et.isMeshStandardMaterial?K.environment:null,zt=_===null?v.outputColorSpace:_.isXRRenderTarget===!0?_.texture.colorSpace:Ns,Ht=(et.isMeshStandardMaterial?$:I).get(et.envMap||Ot),Jt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,te=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Xt=!!Q.morphAttributes.position,de=!!Q.morphAttributes.normal,me=!!Q.morphAttributes.color;let He=Si;et.toneMapped&&(_===null||_.isXRRenderTarget===!0)&&(He=v.toneMapping);const ke=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,pe=ke!==void 0?ke.length:0,$t=At.get(et),Je=m.state.lights;if(V===!0&&(Y===!0||D!==b)){const hn=D===b&&et.id===x;vt.setState(et,D,hn)}let ge=!1;et.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Je.state.version||$t.outputColorSpace!==zt||q.isBatchedMesh&&$t.batching===!1||!q.isBatchedMesh&&$t.batching===!0||q.isBatchedMesh&&$t.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&$t.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&$t.instancing===!1||!q.isInstancedMesh&&$t.instancing===!0||q.isSkinnedMesh&&$t.skinning===!1||!q.isSkinnedMesh&&$t.skinning===!0||q.isInstancedMesh&&$t.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&$t.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&$t.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&$t.instancingMorph===!1&&q.morphTexture!==null||$t.envMap!==Ht||et.fog===!0&&$t.fog!==Et||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==vt.numPlanes||$t.numIntersection!==vt.numIntersection)||$t.vertexAlphas!==Jt||$t.vertexTangents!==te||$t.morphTargets!==Xt||$t.morphNormals!==de||$t.morphColors!==me||$t.toneMapping!==He||$t.morphTargetsCount!==pe)&&(ge=!0):(ge=!0,$t.__version=et.version);let Un=$t.currentProgram;ge===!0&&(Un=wt(et,K,q));let ns=!1,bn=!1,ks=!1;const Re=Un.getUniforms(),Cn=$t.uniforms;if(ot.useProgram(Un.program)&&(ns=!0,bn=!0,ks=!0),et.id!==x&&(x=et.id,bn=!0),ns||b!==D){ot.buffers.depth.getReversed()?(Z.copy(D.projectionMatrix),Bu(Z),zu(Z),Re.setValue(F,"projectionMatrix",Z)):Re.setValue(F,"projectionMatrix",D.projectionMatrix),Re.setValue(F,"viewMatrix",D.matrixWorldInverse);const gn=Re.map.cameraPosition;gn!==void 0&&gn.setValue(F,yt.setFromMatrixPosition(D.matrixWorld)),pt.logarithmicDepthBuffer&&Re.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Re.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,bn=!0,ks=!0)}if(q.isSkinnedMesh){Re.setOptional(F,q,"bindMatrix"),Re.setOptional(F,q,"bindMatrixInverse");const hn=q.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Re.setValue(F,"boneTexture",hn.boneTexture,U))}q.isBatchedMesh&&(Re.setOptional(F,q,"batchingTexture"),Re.setValue(F,"batchingTexture",q._matricesTexture,U),Re.setOptional(F,q,"batchingIdTexture"),Re.setValue(F,"batchingIdTexture",q._indirectTexture,U),Re.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&Re.setValue(F,"batchingColorTexture",q._colorsTexture,U));const Rn=Q.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Rt.update(q,Q,Un),(bn||$t.receiveShadow!==q.receiveShadow)&&($t.receiveShadow=q.receiveShadow,Re.setValue(F,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Cn.envMap.value=Ht,Cn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&K.environment!==null&&(Cn.envMapIntensity.value=K.environmentIntensity),bn&&(Re.setValue(F,"toneMappingExposure",v.toneMappingExposure),$t.needsLights&&Ze(Cn,ks),Et&&et.fog===!0&&xt.refreshFogUniforms(Cn,Et),xt.refreshMaterialUniforms(Cn,et,B,H,m.state.transmissionRenderTarget[D.id]),uo.upload(F,le($t),Cn,U)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(uo.upload(F,le($t),Cn,U),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Re.setValue(F,"center",q.center),Re.setValue(F,"modelViewMatrix",q.modelViewMatrix),Re.setValue(F,"normalMatrix",q.normalMatrix),Re.setValue(F,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const hn=et.uniformsGroups;for(let gn=0,ko=hn.length;gn<ko;gn++){const Ti=hn[gn];W.update(Ti,Un),W.bind(Ti,Un)}}return Un}function Ze(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function Fn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(D,K,Q){At.get(D.texture).__webglTexture=K,At.get(D.depthTexture).__webglTexture=Q;const et=At.get(D);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=Q===void 0,et.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,K){const Q=At.get(D);Q.__webglFramebuffer=K,Q.__useDefaultFramebuffer=K===void 0};const _n=F.createFramebuffer();this.setRenderTarget=function(D,K=0,Q=0){_=D,A=K,T=Q;let et=!0,q=null,Et=!1,Ot=!1;if(D){const Ht=At.get(D);if(Ht.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(F.FRAMEBUFFER,null),et=!1;else if(Ht.__webglFramebuffer===void 0)U.setupRenderTarget(D);else if(Ht.__hasExternalTextures)U.rebindTextures(D,At.get(D.texture).__webglTexture,At.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Xt=D.depthTexture;if(Ht.__boundDepthTexture!==Xt){if(Xt!==null&&At.has(Xt)&&(D.width!==Xt.image.width||D.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(D)}}const Jt=D.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ot=!0);const te=At.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(te[K])?q=te[K][Q]:q=te[K],Et=!0):D.samples>0&&U.useMultisampledRTT(D)===!1?q=At.get(D).__webglMultisampledFramebuffer:Array.isArray(te)?q=te[Q]:q=te,E.copy(D.viewport),N.copy(D.scissor),R=D.scissorTest}else E.copy(nt).multiplyScalar(B).floor(),N.copy(dt).multiplyScalar(B).floor(),R=Mt;if(Q!==0&&(q=_n),ot.bindFramebuffer(F.FRAMEBUFFER,q)&&et&&ot.drawBuffers(D,q),ot.viewport(E),ot.scissor(N),ot.setScissorTest(R),Et){const Ht=At.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ht.__webglTexture,Q)}else if(Ot){const Ht=At.get(D.texture),Jt=K;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.__webglTexture,Q,Jt)}else if(D!==null&&Q!==0){const Ht=At.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ht.__webglTexture,Q)}x=-1},this.readRenderTargetPixels=function(D,K,Q,et,q,Et,Ot){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=At.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt){ot.bindFramebuffer(F.FRAMEBUFFER,zt);try{const Ht=D.texture,Jt=Ht.format,te=Ht.type;if(!pt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-et&&Q>=0&&Q<=D.height-q&&F.readPixels(K,Q,et,q,Wt.convert(Jt),Wt.convert(te),Et)}finally{const Ht=_!==null?At.get(_).__webglFramebuffer:null;ot.bindFramebuffer(F.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(D,K,Q,et,q,Et,Ot){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=At.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt){const Ht=D.texture,Jt=Ht.format,te=Ht.type;if(!pt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=D.width-et&&Q>=0&&Q<=D.height-q){ot.bindFramebuffer(F.FRAMEBUFFER,zt);const Xt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.bufferData(F.PIXEL_PACK_BUFFER,Et.byteLength,F.STREAM_READ),F.readPixels(K,Q,et,q,Wt.convert(Jt),Wt.convert(te),0);const de=_!==null?At.get(_).__webglFramebuffer:null;ot.bindFramebuffer(F.FRAMEBUFFER,de);const me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ku(F,me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Et),F.deleteBuffer(Xt),F.deleteSync(me),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,K=null,Q=0){D.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,D=arguments[1]);const et=Math.pow(2,-Q),q=Math.floor(D.image.width*et),Et=Math.floor(D.image.height*et),Ot=K!==null?K.x:0,zt=K!==null?K.y:0;U.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Ot,zt,q,Et),ot.unbindTexture()};const es=F.createFramebuffer(),Os=F.createFramebuffer();this.copyTextureToTexture=function(D,K,Q=null,et=null,q=0,Et=null){D.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,D=arguments[1],K=arguments[2],Et=arguments[3]||0,Q=null),Et===null&&(q!==0?(xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=q,q=0):Et=0);let Ot,zt,Ht,Jt,te,Xt,de,me,He;const ke=D.isCompressedTexture?D.mipmaps[Et]:D.image;if(Q!==null)Ot=Q.max.x-Q.min.x,zt=Q.max.y-Q.min.y,Ht=Q.isBox3?Q.max.z-Q.min.z:1,Jt=Q.min.x,te=Q.min.y,Xt=Q.isBox3?Q.min.z:0;else{const Rn=Math.pow(2,-q);Ot=Math.floor(ke.width*Rn),zt=Math.floor(ke.height*Rn),D.isDataArrayTexture?Ht=ke.depth:D.isData3DTexture?Ht=Math.floor(ke.depth*Rn):Ht=1,Jt=0,te=0,Xt=0}et!==null?(de=et.x,me=et.y,He=et.z):(de=0,me=0,He=0);const pe=Wt.convert(K.format),$t=Wt.convert(K.type);let Je;K.isData3DTexture?(U.setTexture3D(K,0),Je=F.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(U.setTexture2DArray(K,0),Je=F.TEXTURE_2D_ARRAY):(U.setTexture2D(K,0),Je=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,K.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,K.unpackAlignment);const ge=F.getParameter(F.UNPACK_ROW_LENGTH),Un=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ns=F.getParameter(F.UNPACK_SKIP_PIXELS),bn=F.getParameter(F.UNPACK_SKIP_ROWS),ks=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ke.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ke.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,te),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Xt);const Re=D.isDataArrayTexture||D.isData3DTexture,Cn=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){const Rn=At.get(D),hn=At.get(K),gn=At.get(Rn.__renderTarget),ko=At.get(hn.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,gn.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,ko.__webglFramebuffer);for(let Ti=0;Ti<Ht;Ti++)Re&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(D).__webglTexture,q,Xt+Ti),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(K).__webglTexture,Et,He+Ti)),F.blitFramebuffer(Jt,te,Ot,zt,de,me,Ot,zt,F.DEPTH_BUFFER_BIT,F.NEAREST);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||D.isRenderTargetTexture||At.has(D)){const Rn=At.get(D),hn=At.get(K);ot.bindFramebuffer(F.READ_FRAMEBUFFER,es),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,Os);for(let gn=0;gn<Ht;gn++)Re?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rn.__webglTexture,q,Xt+gn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rn.__webglTexture,q),Cn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,Et,He+gn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,Et),q!==0?F.blitFramebuffer(Jt,te,Ot,zt,de,me,Ot,zt,F.COLOR_BUFFER_BIT,F.NEAREST):Cn?F.copyTexSubImage3D(Je,Et,de,me,He+gn,Jt,te,Ot,zt):F.copyTexSubImage2D(Je,Et,de,me,Jt,te,Ot,zt);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Cn?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(Je,Et,de,me,He,Ot,zt,Ht,pe,$t,ke.data):K.isCompressedArrayTexture?F.compressedTexSubImage3D(Je,Et,de,me,He,Ot,zt,Ht,pe,ke.data):F.texSubImage3D(Je,Et,de,me,He,Ot,zt,Ht,pe,$t,ke):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Et,de,me,Ot,zt,pe,$t,ke.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Et,de,me,ke.width,ke.height,pe,ke.data):F.texSubImage2D(F.TEXTURE_2D,Et,de,me,Ot,zt,pe,$t,ke);F.pixelStorei(F.UNPACK_ROW_LENGTH,ge),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Un),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ns),F.pixelStorei(F.UNPACK_SKIP_ROWS,bn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ks),Et===0&&K.generateMipmaps&&F.generateMipmap(Je),ot.unbindTexture()},this.copyTextureToTexture3D=function(D,K,Q=null,et=null,q=0){return D.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,et=arguments[1]||null,D=arguments[2],K=arguments[3],q=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,K,Q,et,q)},this.initRenderTarget=function(D){At.get(D).__webglFramebuffer===void 0&&U.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?U.setTextureCube(D,0):D.isData3DTexture?U.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?U.setTexture2DArray(D,0):U.setTexture2D(D,0),ot.unbindTexture()},this.resetState=function(){A=0,T=0,_=null,ot.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Ai={default:{name:"Factory Finish",swatch:"#9fb0c4",hullHex:14476526,accentHex:2831168,metalness:.38,roughness:.42},"nasa-white":{name:"Orbital White",swatch:"#f2f6fb",hullHex:16054268,accentHex:1909808,metalness:.16,roughness:.52},"gold-mli":{name:"Gold Kapton MLI",swatch:"#e8b93a",hullHex:15382843,accentHex:6046226,metalness:.85,roughness:.26},"stealth-dark":{name:"Obsidian Carbon",swatch:"#2e3440",hullHex:2896446,accentHex:1316896,metalness:.45,roughness:.56},stainless:{name:"Polished Cryo-Steel",swatch:"#ced9e8",hullHex:14213870,accentHex:7109004,metalness:.92,roughness:.16},"mars-orange":{name:"Ares Vermilion",swatch:"#e85d2a",hullHex:15096616,accentHex:15791354,metalness:.25,roughness:.42},"cobalt-blue":{name:"Helios Cobalt",swatch:"#2d7be8",hullHex:2583508,accentHex:13623541,metalness:.48,roughness:.34}},ea={lh2:{name:"Liquid Hydrogen",formula:"LH₂",color:"#5ce1ff"},methalox:{name:"Methalox",formula:"LCH₄/LOX",color:"#ffae42"},argon:{name:"Liquid Argon",formula:"LAr",color:"#9c7bff"},xenon:{name:"Supercritical Xenon",formula:"Xe",color:"#4ef5b8"}},li={polyethylene:{name:"Borated HDPE (Polyethylene)",densityGcm3:.97,ambientHalfValueGcm2:32,nuclearHalfValueGcm2:14,colorHex:13228264,description:"Hydrogen-rich polymer with boron-10: best mass efficiency against cosmic rays & fast neutrons."},water:{name:"Hydro-Wall (H₂O Jacket)",densityGcm3:1,ambientHalfValueGcm2:35,nuclearHalfValueGcm2:16,colorHex:3903172,description:"Dual-use potable water bladder surrounding decks. Excellent proton/neutron moderation."},regolith:{name:"Sintered Lunar Regolith",densityGcm3:2.2,ambientHalfValueGcm2:48,nuclearHalfValueGcm2:24,colorHex:8224903,description:"In-situ sintered basalt composite. Compact & durable, heavier per unit protection."},tungsten:{name:"Tungsten-Boron Gamma Liner",densityGcm3:14.2,ambientHalfValueGcm2:60,nuclearHalfValueGcm2:11,colorHex:4936028,description:"Ultra-thin high-Z gamma shield ideal against fission reactors (minimal secondary bremsstrahlung with B-liner)."}},ca=2.8,We={floors:3,diameter:5.5,shieldingGcm2:24,shieldMaterial:"polyethylene"};function Yi(s){const t=Math.max(1,Math.min(8,Math.round(s.floors))),e=Math.max(3,Math.min(12,s.diameter)),n=Math.max(0,Math.min(100,s.shieldingGcm2)),i=li[s.shieldMaterial]||li.polyethylene,a=e/2,o=t*ca,r=Math.PI*a*a*o,h=Math.PI*(a-.35)*(a-.35)*t,c=Math.max(2,Math.floor(h/11.5)),d=Math.PI*e*o,p=2*Math.PI*a*a,u=d+p,f=u*(38+e*2.4),M=h*26+o*180,g=950+c*280,m=Math.round(f+M+g),y=Math.round(u*n*10),S=m+y,v=n/i.densityGcm3/100,w=Number((4+c*1.35+r*.018).toFixed(1)),A=Number((w+c*.12).toFixed(1)),T=.22+.78*Math.pow(.5,n/i.ambientHalfValueGcm2),_=Math.max(.16,Math.min(1,T)),x=Math.max(.004,Math.pow(.5,n/i.nuclearHalfValueGcm2));return{heightM:o,diameterM:e,floors:t,volumeM3:r,crewCapacity:c,structuralMassKg:m,shieldingMassKg:y,totalMassKg:S,shieldThicknessM:v,powerDrawKW:w,heatOutputKW:A,ambientAttenuation:_,nuclearWallAttenuation:x}}const xh={leo:{id:"leo",label:"Low Earth Orbit (450 km)",solarAU:1,ambientRadMSvDay:.75,solarFluxFactor:1,isSPE:!1},lunar:{id:"lunar",label:"Cislunar Space (1.0 AU)",solarAU:1,ambientRadMSvDay:1.85,solarFluxFactor:1,isSPE:!1},mars:{id:"mars",label:"Mars Orbit (1.52 AU)",solarAU:1.52,ambientRadMSvDay:1.95,solarFluxFactor:1/(1.52*1.52),isSPE:!1},jupiter:{id:"jupiter",label:"Jupiter Orbit (5.20 AU)",solarAU:5.2,ambientRadMSvDay:14.5,solarFluxFactor:1/(5.2*5.2),isSPE:!1},spe:{id:"spe",label:"Solar Particle Event (X-Class CME)",solarAU:1,ambientRadMSvDay:48,solarFluxFactor:1,isSPE:!0}},wd=[{id:"cmd-bridge",name:"Aegis Command & Avionics Deck",shortName:"Aegis Bridge",category:"habitation",description:"Pressurized flight deck with star-trackers, autonomous guidance computer, reaction wheels, and shielded cockpit.",attachMode:"inline",diameter:3.8,height:2.8,dryMassKg:4200,crewCapacity:2,basePowerDrawKW:6.5,baseHeatKW:6.8,baseShieldingGcm2:18,rcsTorqueKNm:45,meshStyle:"command-bridge"},{id:"hab-custom",name:"Cylindrical Multi-Floor Habitat",shortName:"Custom Habitat",category:"habitation",description:"Customizable cylindrical crew module. Configure height in floors (1–8), diameter (3–12 m), and radiation shielding thickness/material.",attachMode:"inline",diameter:We.diameter,height:We.floors*ca,dryMassKg:14e3,customizableHabitat:!0,meshStyle:"custom-habitat"},{id:"hab-airlock-hub",name:"Pressurized Docking & Airlock Hub",shortName:"Docking Hub",category:"habitation",description:"6-way pressurized EVA airlock & construction hub with 4 extra sideways attachment nodes (+X, -X, +Z, -Z) for sideways modules, branches, and radial arrays.",attachMode:"inline",hasSideAttachPorts:!0,diameter:4,height:2.6,dryMassKg:2600,crewCapacity:0,basePowerDrawKW:2,baseHeatKW:2,rcsTorqueKNm:20,meshStyle:"docking-hub"},{id:"eng-ntr-solid",name:"Timberwind-SC Solid-Core NTR",shortName:"Solid-Core NTR",category:"engines",description:"Particle-bed solid-core nuclear thermal rocket using LH₂ propellant. High thrust & 940 s Isp. Emits intense fission radiation when firing.",attachMode:"inline",diameter:3.8,height:4.6,dryMassKg:6800,engine:{propellant:"lh2",thrustKN:420,ispSec:940,ispSeaLevelSec:560,activePowerKW:65,standbyPowerKW:8,activeHeatKW:450,standbyHeatKW:45,activeRadSvHr1m:520,idleRadSvHr1m:.4,plumeColor:8312063,plumeCoreColor:16777215,engineClass:"solid-ntr"},meshStyle:"engine-solid-ntr"},{id:"eng-ntr-gas",name:"Helios-GC Gas-Core Nuclear Lightbulb",shortName:"Gas-Core NTR",category:"engines",description:"Closed-cycle uranium plasma gas-core NTR in quartz containment tubes. Extreme 3,200 s Isp & 1.2 MN thrust — demands massive high-temp radiators & heavy shielding!",attachMode:"inline",diameter:4.8,height:6.4,dryMassKg:24500,engine:{propellant:"lh2",thrustKN:1200,ispSec:3200,ispSeaLevelSec:1750,activePowerKW:650,standbyPowerKW:40,activeHeatKW:14500,standbyHeatKW:350,activeRadSvHr1m:2800,idleRadSvHr1m:2.5,plumeColor:6484735,plumeCoreColor:15400959,engineClass:"gas-ntr"},meshStyle:"engine-gas-ntr"},{id:"eng-vasimr",name:"VX-2000 Megawatt VASIMR Drive",shortName:"VASIMR VX-2000",category:"engines",description:"Variable Specific Impulse Magnetoplasma Rocket (Argon). Tune live between 3,000 s high-thrust and 11,500 s ultra-efficient cruise. Requires 2.8 MWe power & 1 MW cooling.",attachMode:"both",radialOrientation:"vertical",diameter:2.8,height:4,dryMassKg:3800,engine:{propellant:"argon",thrustKN:.125,ispSec:3e3,ispSeaLevelSec:360,variableIsp:{minIspSec:3e3,maxIspSec:11500,jetPowerKW:1840},activePowerKW:2800,standbyPowerKW:18,activeHeatKW:980,standbyHeatKW:15,activeRadSvHr1m:0,idleRadSvHr1m:0,plumeColor:10775807,plumeCoreColor:9368575,engineClass:"vasimr"},meshStyle:"engine-vasimr"},{id:"eng-hall-ion",name:"X3-HiPEP Nested Hall Ion Cluster",shortName:"Hall Ion Cluster",category:"engines",description:"Quad nested-channel Hall-effect ion thrusters running on Xenon. High electrical efficiency (4,800 s Isp) for deep-space cruising.",attachMode:"both",radialOrientation:"vertical",diameter:2.6,height:2.4,dryMassKg:1100,engine:{propellant:"xenon",thrustKN:.024,ispSec:4800,ispSeaLevelSec:140,activePowerKW:760,standbyPowerKW:5,activeHeatKW:210,standbyHeatKW:4,activeRadSvHr1m:0,idleRadSvHr1m:0,plumeColor:3528447,plumeCoreColor:12777727,engineClass:"ion"},meshStyle:"engine-ion"},{id:"eng-methalox-vac",name:"Raptor-V Vacuum Methalox Engine",shortName:"Methalox Vac",category:"engines",description:"Full-flow staged-combustion LCH₄/LOX engine with giant radiatively cooled vacuum bell. 2.5 MN thrust, 382 s Isp, zero nuclear radiation, minimal radiator load.",attachMode:"both",radialOrientation:"vertical",diameter:3.6,height:4.2,dryMassKg:1950,engine:{propellant:"methalox",thrustKN:2500,ispSec:382,ispSeaLevelSec:265,activePowerKW:18,standbyPowerKW:1.5,activeHeatKW:45,standbyHeatKW:1,activeRadSvHr1m:0,idleRadSvHr1m:0,plumeColor:5023487,plumeCoreColor:16766888,engineClass:"chemical"},meshStyle:"engine-methalox"},{id:"tank-lh2-large",name:"Cryo-LH₂ Deep-Space Tank",shortName:"LH₂ Tank (Large)",category:"tanks",description:"Multi-layer insulated (MLI) cryogenic liquid hydrogen tank with zero-boiloff active cryocooler. Stackable or radially mountable; feeds Solid-Core & Gas-Core NTRs.",attachMode:"both",radialOrientation:"vertical",diameter:4.8,height:8.6,dryMassKg:2600,tank:{propellant:"lh2",capacityKg:15e3,cryoPowerKW:14},meshStyle:"tank-lh2"},{id:"tank-lh2-med",name:"Cryo-LH₂ Inline Tank",shortName:"LH₂ Tank (Med)",category:"tanks",description:"Compact gold-MLI insulated liquid hydrogen tank for nuclear thermal propulsion. Supports inline or radial drop-tank mounting.",attachMode:"both",radialOrientation:"vertical",diameter:3.8,height:5.2,dryMassKg:1200,tank:{propellant:"lh2",capacityKg:6200,cryoPowerKW:7},meshStyle:"tank-lh2"},{id:"tank-methalox-large",name:"Methalox Cryo Tank (LCH₄/LOX)",shortName:"Methalox (Large)",category:"tanks",description:"High-density subcooled methane & liquid oxygen common-bulkhead tank for vacuum methalox engines. Stackable or radially mountable.",attachMode:"both",radialOrientation:"vertical",diameter:4.6,height:7.4,dryMassKg:4100,tank:{propellant:"methalox",capacityKg:68e3,cryoPowerKW:5},meshStyle:"tank-methalox"},{id:"tank-methalox-med",name:"Methalox Orbital Tank",shortName:"Methalox (Med)",category:"tanks",description:"Medium-capacity LCH₄/LOX propellant module for orbital maneuvering & lunar transfer. Supports inline or radial booster mounting.",attachMode:"both",radialOrientation:"vertical",diameter:3.8,height:4.6,dryMassKg:1900,tank:{propellant:"methalox",capacityKg:26e3,cryoPowerKW:3},meshStyle:"tank-methalox"},{id:"tank-argon",name:"Cryo-Argon Plasma Tank",shortName:"Argon Tank",category:"tanks",description:"High-density cryogenic liquid argon tank sized for long-duration VASIMR deep-space spirals. Stackable or radially mountable.",attachMode:"both",radialOrientation:"vertical",diameter:3.8,height:4.2,dryMassKg:1450,tank:{propellant:"argon",capacityKg:14e3,cryoPowerKW:4},meshStyle:"tank-argon"},{id:"tank-xenon",name:"Supercritical Xenon Pod",shortName:"Xenon Spheres",category:"tanks",description:"Clustered carbon-overwrapped high-pressure titanium spheres holding supercritical xenon for Hall ion drives. Inline or radial mountable.",attachMode:"both",radialOrientation:"vertical",diameter:3.4,height:2.8,dryMassKg:680,tank:{propellant:"xenon",capacityKg:4800,cryoPowerKW:.5},meshStyle:"tank-xenon"},{id:"pwr-solar-wing",name:"Megaflex Photovoltaic Solar Wing",shortName:"Solar Wing",category:"power",description:"High-efficiency multi-junction solar array (280 kW at 1 AU). Output scales by 1/r² — drops to 43% at Mars & 3.7% at Jupiter.",attachMode:"radial",radialOrientation:"outward",diameter:1.2,height:1.2,dryMassKg:820,power:{kind:"solar",outputKW:280,wasteHeatKW:12,radSvHr1m:0},meshStyle:"solar-wing"},{id:"pwr-rtg",name:"GPHS-MMRTG Power Pod",shortName:"RTG Pod",category:"power",description:"Plutonium-238 radioisotope thermoelectric generator. 14 kW reliable power anywhere in the Solar System, zero sunlight required.",attachMode:"radial",radialOrientation:"outward",diameter:.8,height:1.6,dryMassKg:290,power:{kind:"rtg",outputKW:14,wasteHeatKW:120,radSvHr1m:.06},meshStyle:"rtg-pod"},{id:"pwr-reactor-mw",name:"Kilopower-3.5M Fission Reactor",shortName:"3.5 MWe Reactor",category:"power",description:"Closed-Brayton space nuclear fission reactor generating 3.5 MWe continuous power for VASIMR/Ion & habitats. Produces 7.8 MW waste heat & heavy neutron radiation.",attachMode:"inline",diameter:3.6,height:4,dryMassKg:9200,power:{kind:"reactor",outputKW:3500,wasteHeatKW:7800,radSvHr1m:900},meshStyle:"reactor-mw"},{id:"pwr-reactor-giga",name:"Prometheus-15M Fast Reactor",shortName:"15 MWe Reactor",category:"power",description:"Liquid-metal-cooled fast-spectrum reactor outputting 15 MWe for multi-VASIMR deep-space cruisers. Generates 26 MW waste heat & severe radiation flux.",attachMode:"inline",diameter:4.4,height:5.4,dryMassKg:23500,power:{kind:"reactor",outputKW:15e3,wasteHeatKW:26e3,radSvHr1m:2400},meshStyle:"reactor-giga"},{id:"pwr-battery",name:"Solid-State Capacitor Bank",shortName:"Battery Bank",category:"power",description:"High-discharge lithium-ceramic energy storage ring (500 kWh) bridging eclipses and reactor startup transients.",attachMode:"inline",diameter:3.8,height:1.5,dryMassKg:1450,power:{kind:"battery",outputKW:0,wasteHeatKW:2,radSvHr1m:0,batteryKWh:500},meshStyle:"battery-ring"},{id:"rad-panel-compact",name:"Conformal Ammonia Radiator Fin",shortName:"Compact Radiator",category:"thermal",description:"Lightweight low-temperature (450 K) radiator fin for habitats, cryocoolers, and chemical/small-ion ships. Rejects 320 kW.",attachMode:"radial",radialOrientation:"outward",diameter:.9,height:1.2,dryMassKg:240,radiator:{rejectionKW:320,operatingTempK:450,areaM2:140,emissivity:.88},meshStyle:"rad-compact"},{id:"rad-wing-med",name:"Ti-H₂O Heat-Pipe Radiator Wing",shortName:"Heat-Pipe Wing",category:"thermal",description:"Deployable titanium-water heat-pipe radiator (880 K). Rejects 2,400 kW and glows dull orange under high reactor or NTR thermal load.",attachMode:"radial",radialOrientation:"outward",diameter:1.2,height:1.8,dryMassKg:960,radiator:{rejectionKW:2400,operatingTempK:880,areaM2:78,emissivity:.9},meshStyle:"rad-med"},{id:"rad-wing-large",name:"Carbon-Carbon High-Temp Radiator",shortName:"C-C Mega Radiator",category:"thermal",description:"Extreme 1,280 K liquid-metal / carbon-carbon glowing radiator array rejecting 9,500 kW per wing. Essential for Gas-Core NTR & 15 MWe reactors.",attachMode:"radial",radialOrientation:"outward",diameter:1.4,height:2.2,dryMassKg:2800,radiator:{rejectionKW:9500,operatingTempK:1280,areaM2:68,emissivity:.92},meshStyle:"rad-large"},{id:"shield-aerobrake",name:"HIAD Ceramic Aerobrake Heat Shield",shortName:"Aerobrake Shield",category:"shielding",description:"Flared 8.6 m carbon-phenolic / SiC ceramic Thermal Protection System (TPS) aeroshell for high-energy Earth & Mars aerobraking passes up to 3,150 K.",attachMode:"inline",diameter:8.6,height:1.8,dryMassKg:3400,aerobrake:{maxSkinTempK:3150,noseRadiusM:5.2,insulationFraction:.88,dragCoeff:1.48},meshStyle:"aerobrake-shield"},{id:"shield-shadow-tungsten",name:"Tungsten-LiH Nuclear Shadow Shield",shortName:"Shadow Shield",category:"shielding",description:"Conical tungsten & lithium-hydride disc mounted between nuclear reactors/NTRs and the crew habitat. Attenuates nuclear radiation by 300×.",attachMode:"inline",diameter:4.6,height:1.2,dryMassKg:4800,shield:{shadowAttenuationFactor:300,coneHalfAngleDeg:18},meshStyle:"shadow-shield"},{id:"shield-shadow-heavy",name:"Heavy Borated-Tungsten Storm Shield",shortName:"Heavy Shadow Shield",category:"shielding",description:"Multi-layer tungsten, depleted-uranium-free boron carbide & LiH core shield providing 2,500× attenuation for Gas-Core NTRs and 15 MWe fast reactors.",attachMode:"inline",diameter:5.4,height:1.7,dryMassKg:11200,shield:{shadowAttenuationFactor:2500,coneHalfAngleDeg:24},meshStyle:"shadow-shield-heavy"},{id:"struct-truss-long",name:"Carbon-Composite Backbone Truss (12m)",shortName:"12m Spine Truss",category:"shielding",description:"Open-lattice 12-meter structural spine. Separates crew habitats from nuclear reactors/NTRs to exploit 1/d² inverse-square radiation dropoff & mount radiators.",attachMode:"inline",diameter:2.6,height:12,dryMassKg:1150,meshStyle:"truss-long"},{id:"struct-truss-short",name:"Avionics Spine Truss (6m)",shortName:"6m Spine Truss",category:"shielding",description:"Lightweight 6-meter open structural boom for radiator mounting & reactor standoff.",attachMode:"inline",diameter:2.6,height:6,dryMassKg:600,meshStyle:"truss-short"},{id:"struct-adapter",name:"Conical Structural Adapter",shortName:"Hull Adapter",category:"shielding",description:"Structural transition ring bridging wide habitats to narrow tanks and trusses.",attachMode:"inline",diameter:4.6,height:1.6,dryMassKg:480,meshStyle:"adapter"},{id:"struct-rcs",name:"RCS Attitude Thruster Quad",shortName:"RCS Quad",category:"shielding",description:"Radial cold-gas/hydrazine attitude control thrusters providing strong rotational torque.",attachMode:"radial",radialOrientation:"outward",diameter:.7,height:.7,dryMassKg:160,rcsTorqueKNm:55,meshStyle:"rcs-quad"},{id:"struct-landing-leg",name:"LT-9 Heavy Telescoping Landing Leg",shortName:"Landing Leg",category:"shielding",description:"Deployable hydraulic oleo-pneumatic landing gear (toggle with G). Extends 5.6 m down and 3.4 m outward to absorb up to 14 m/s planetary touchdown impacts.",attachMode:"radial",radialOrientation:"outward",diameter:.9,height:3.6,dryMassKg:480,landingLeg:{deployedDropM:5.6,deployedReachM:3.4,maxImpactSpeedMS:14,springStrength:1},meshStyle:"landing-leg"},{id:"struct-parachute",name:"Mk-16R Radial Aerobraking Parachute",shortName:"Radial Parachute",category:"shielding",description:"Radially mounted Kevlar-ripstop drogue & main landing parachute (arm/deploy with P). Semi-deploys in upper atmosphere and fully inflates below 2.8 km AGL for safe Earth & Mars touchdowns.",attachMode:"radial",radialOrientation:"outward",diameter:.85,height:1.5,dryMassKg:210,parachute:{semiDeployAreaM2:38,fullDeployAreaM2:265,dragCoeff:1.42,maxDeployMach:2.35,maxTempK:1180,fullDeployAltM:2800},meshStyle:"parachute"},{id:"aero-wing-delta",name:"Buran-X Carbon-Carbon Delta Wing",shortName:"Delta Aero Wing",category:"shielding",description:"Massive swept hypersonic lifting delta wing with SiC carbon-carbon leading edge & ceramic TPS belly (2,650 K). Generates high aerodynamic lift, crossrange control, and braking drag during planetary entry.",attachMode:"radial",radialOrientation:"outward",diameter:1.8,height:8.6,dryMassKg:1850,aeroWing:{planformAreaM2:68,liftCoeff:1.55,maxTempK:2650,maxQPa:56e3},meshStyle:"aero-wing-delta"},{id:"aero-wing-fin",name:"Ares-L Lifting Aerobrake Fin",shortName:"Aerobrake Fin",category:"shielding",description:"Large swept ceramic-armored aerodynamic stabilizer & lifting fin (2,550 K). Provides powerful pitch/yaw restoring stability and glide authority in Earth & Mars atmospheres.",attachMode:"radial",radialOrientation:"outward",diameter:1.2,height:5.4,dryMassKg:760,aeroWing:{planformAreaM2:32,liftCoeff:1.38,maxTempK:2550,maxQPa:6e4},meshStyle:"aero-wing-fin"}],re=Object.fromEntries(wd.map(s=>[s.id,s]));function wo(s,t){if(s.customizableHabitat&&t){const e=Yi(t);return{diameter:e.diameterM,height:e.heightM}}return{diameter:s.diameter,height:s.height}}function Es(s,t=.5,e=0){const n=s.engine;if(!n)return{thrustKN:0,ispSec:0,vacIspSec:0,atmoEfficiency:1};let i=n.ispSec,a=n.thrustKN;if(n.variableIsp){const d=Math.max(0,Math.min(1,t));i=n.variableIsp.minIspSec+d*(n.variableIsp.maxIspSec-n.variableIsp.minIspSec);const p=i*9.80665;a=2*n.variableIsp.jetPowerKW/p}const o=Math.max(0,e);if(o<=1e-6)return{thrustKN:a,ispSec:i,vacIspSec:i,atmoEfficiency:1};const r=Math.max(.02,Math.min(.98,n.ispSeaLevelSec/Math.max(1,n.ispSec)));let l;if(n.engineClass==="vasimr"||n.engineClass==="ion")l=Math.max(r*.25,r+(1-r)*Math.exp(-o*14));else{const d=1-(1-r)*o;l=Math.max(r*.28,d)}const h=i*l;return{thrustKN:a*l,ispSec:h,vacIspSec:i,atmoEfficiency:l}}let Kv=1;function $n(s="p"){return`${s}-${Date.now().toString(36)}-${(Kv++).toString(36)}`}function Ya(s){return JSON.parse(JSON.stringify(s))}const xr={"ares-ntr":{name:"Ares-IV NTR Mars Cruiser",stack:[{uid:"ares-cmd",defId:"cmd-bridge",placement:"stack",symmetry:1,enabled:!0},{uid:"ares-hab",defId:"hab-custom",placement:"stack",symmetry:1,enabled:!0,habConfig:{floors:4,diameter:6,shieldingGcm2:28,shieldMaterial:"polyethylene"}},{uid:"ares-hub",defId:"hab-airlock-hub",placement:"stack",symmetry:1,enabled:!0},{uid:"ares-adapt",defId:"struct-adapter",placement:"stack",symmetry:1,enabled:!0},{uid:"ares-tank1",defId:"tank-lh2-large",placement:"stack",symmetry:1,enabled:!0},{uid:"ares-tank2",defId:"tank-lh2-large",placement:"stack",symmetry:1,enabled:!0},{uid:"ares-truss",defId:"struct-truss-long",placement:"stack",symmetry:1,enabled:!0},{uid:"ares-shield",defId:"shield-shadow-tungsten",placement:"stack",symmetry:1,enabled:!0},{uid:"ares-ntr",defId:"eng-ntr-solid",placement:"stack",symmetry:1,enabled:!0}],radials:[{uid:"ares-solar",defId:"pwr-solar-wing",placement:"radial",parentUid:"ares-hub",radialHeightFrac:.5,radialAngle:0,symmetry:2,enabled:!0},{uid:"ares-rcs",defId:"struct-rcs",placement:"radial",parentUid:"ares-hub",radialHeightFrac:.5,radialAngle:Math.PI/2,symmetry:2,enabled:!0},{uid:"ares-rad",defId:"rad-wing-med",placement:"radial",parentUid:"ares-truss",radialHeightFrac:.45,radialAngle:Math.PI/4,symmetry:4,enabled:!0},{uid:"ares-rtg",defId:"pwr-rtg",placement:"radial",parentUid:"ares-truss",radialHeightFrac:.82,radialAngle:0,symmetry:2,enabled:!0}]},"helios-vasimr":{name:"Helios-IX Megawatt VASIMR Liner",stack:[{uid:"hel-cmd",defId:"cmd-bridge",placement:"stack",symmetry:1,enabled:!0},{uid:"hel-hab",defId:"hab-custom",placement:"stack",symmetry:1,enabled:!0,habConfig:{floors:5,diameter:7.5,shieldingGcm2:36,shieldMaterial:"water"}},{uid:"hel-hub",defId:"hab-airlock-hub",placement:"stack",symmetry:1,enabled:!0},{uid:"hel-batt",defId:"pwr-battery",placement:"stack",symmetry:1,enabled:!0},{uid:"hel-ar1",defId:"tank-argon",placement:"stack",symmetry:1,enabled:!0},{uid:"hel-ar2",defId:"tank-argon",placement:"stack",symmetry:1,enabled:!0},{uid:"hel-truss",defId:"struct-truss-long",placement:"stack",symmetry:1,enabled:!0},{uid:"hel-shield",defId:"shield-shadow-heavy",placement:"stack",symmetry:1,enabled:!0},{uid:"hel-reac",defId:"pwr-reactor-giga",placement:"stack",symmetry:1,enabled:!0},{uid:"hel-vasimr-center",defId:"eng-vasimr",placement:"stack",symmetry:1,vasimrMode:.55,enabled:!0}],radials:[{uid:"hel-rcs",defId:"struct-rcs",placement:"radial",parentUid:"hel-hub",radialHeightFrac:.5,radialAngle:0,symmetry:4,enabled:!0},{uid:"hel-rad",defId:"rad-wing-large",placement:"radial",parentUid:"hel-truss",radialHeightFrac:.45,radialAngle:0,symmetry:4,enabled:!0},{uid:"hel-vasimr-ring",defId:"eng-vasimr",placement:"radial",parentUid:"hel-reac",radialHeightFrac:.12,radialAngle:Math.PI/4,symmetry:4,vasimrMode:.55,enabled:!0}]},"prometheus-gcntr":{name:"Prometheus Gas-Core Torchship",stack:[{uid:"pro-cmd",defId:"cmd-bridge",placement:"stack",symmetry:1,enabled:!0},{uid:"pro-hab",defId:"hab-custom",placement:"stack",symmetry:1,enabled:!0,habConfig:{floors:3,diameter:5.5,shieldingGcm2:44,shieldMaterial:"polyethylene"}},{uid:"pro-hub",defId:"hab-airlock-hub",placement:"stack",symmetry:1,enabled:!0},{uid:"pro-t1",defId:"tank-lh2-large",placement:"stack",symmetry:1,enabled:!0},{uid:"pro-t2",defId:"tank-lh2-large",placement:"stack",symmetry:1,enabled:!0},{uid:"pro-truss",defId:"struct-truss-long",placement:"stack",symmetry:1,enabled:!0},{uid:"pro-shield",defId:"shield-shadow-heavy",placement:"stack",symmetry:1,enabled:!0},{uid:"pro-reac",defId:"pwr-reactor-mw",placement:"stack",symmetry:1,enabled:!0},{uid:"pro-gcntr",defId:"eng-ntr-gas",placement:"stack",symmetry:1,enabled:!0}],radials:[{uid:"pro-rcs",defId:"struct-rcs",placement:"radial",parentUid:"pro-hub",radialHeightFrac:.5,radialAngle:0,symmetry:4,enabled:!0},{uid:"pro-rad",defId:"rad-wing-large",placement:"radial",parentUid:"pro-truss",radialHeightFrac:.45,radialAngle:Math.PI/4,symmetry:4,enabled:!0}]},"artemis-methalox":{name:"Artemis-II Methalox Shuttle",stack:[{uid:"art-cmd",defId:"cmd-bridge",placement:"stack",symmetry:1,enabled:!0},{uid:"art-hab",defId:"hab-custom",placement:"stack",symmetry:1,enabled:!0,habConfig:{floors:2,diameter:4.5,shieldingGcm2:18,shieldMaterial:"water"}},{uid:"art-hub",defId:"hab-airlock-hub",placement:"stack",symmetry:1,enabled:!0},{uid:"art-batt",defId:"pwr-battery",placement:"stack",symmetry:1,enabled:!0},{uid:"art-t1",defId:"tank-methalox-large",placement:"stack",symmetry:1,enabled:!0},{uid:"art-t2",defId:"tank-methalox-med",placement:"stack",symmetry:1,enabled:!0},{uid:"art-eng",defId:"eng-methalox-vac",placement:"stack",symmetry:1,enabled:!0}],radials:[{uid:"art-solar",defId:"pwr-solar-wing",placement:"radial",parentUid:"art-hub",radialHeightFrac:.5,radialAngle:0,symmetry:2,enabled:!0},{uid:"art-rad",defId:"rad-panel-compact",placement:"radial",parentUid:"art-hub",radialHeightFrac:.5,radialAngle:Math.PI/2,symmetry:2,enabled:!0},{uid:"art-rcs",defId:"struct-rcs",placement:"radial",parentUid:"art-hub",radialHeightFrac:.25,radialAngle:Math.PI/4,symmetry:4,enabled:!0}]},"vanguard-aerobrake":{name:"Vanguard-VII Mars Aerocapture Liner",stack:[{uid:"van-tps",defId:"shield-aerobrake",placement:"stack",symmetry:1,enabled:!0},{uid:"van-cmd",defId:"cmd-bridge",placement:"stack",symmetry:1,enabled:!0},{uid:"van-hab",defId:"hab-custom",placement:"stack",symmetry:1,enabled:!0,habConfig:{floors:3,diameter:6,shieldingGcm2:32,shieldMaterial:"polyethylene"}},{uid:"van-hub",defId:"hab-airlock-hub",placement:"stack",symmetry:1,enabled:!0},{uid:"van-t1",defId:"tank-lh2-large",placement:"stack",symmetry:1,enabled:!0},{uid:"van-truss",defId:"struct-truss-short",placement:"stack",symmetry:1,enabled:!0},{uid:"van-shadow",defId:"shield-shadow-tungsten",placement:"stack",symmetry:1,enabled:!0},{uid:"van-ntr",defId:"eng-ntr-solid",placement:"stack",symmetry:1,enabled:!0}],radials:[{uid:"van-rcs",defId:"struct-rcs",placement:"radial",parentUid:"van-hub",radialHeightFrac:.5,radialAngle:0,symmetry:4,enabled:!0},{uid:"van-rad",defId:"rad-wing-med",placement:"radial",parentUid:"van-truss",radialHeightFrac:.5,radialAngle:Math.PI/4,symmetry:2,enabled:!0},{uid:"van-rtg",defId:"pwr-rtg",placement:"radial",parentUid:"van-truss",radialHeightFrac:.78,radialAngle:0,symmetry:4,enabled:!0}]},"selene-lander":{name:"Selene-III Heavy Surface Lander",stack:[{uid:"sel-cmd",defId:"cmd-bridge",placement:"stack",symmetry:1,enabled:!0},{uid:"sel-hab",defId:"hab-custom",placement:"stack",symmetry:1,enabled:!0,habConfig:{floors:2,diameter:4.5,shieldingGcm2:20,shieldMaterial:"polyethylene"}},{uid:"sel-batt",defId:"pwr-battery",placement:"stack",symmetry:1,enabled:!0},{uid:"sel-tank",defId:"tank-methalox-med",placement:"stack",symmetry:1,enabled:!0},{uid:"sel-eng",defId:"eng-methalox-vac",placement:"stack",symmetry:1,enabled:!0}],radials:[{uid:"sel-legs",defId:"struct-landing-leg",placement:"radial",parentUid:"sel-tank",radialHeightFrac:.16,radialAngle:Math.PI/4,symmetry:4,enabled:!0},{uid:"sel-rcs",defId:"struct-rcs",placement:"radial",parentUid:"sel-batt",radialHeightFrac:.5,radialAngle:0,symmetry:4,enabled:!0},{uid:"sel-solar",defId:"pwr-solar-wing",placement:"radial",parentUid:"sel-batt",radialHeightFrac:.5,radialAngle:Math.PI/4,symmetry:2,enabled:!0},{uid:"sel-rad",defId:"rad-panel-compact",placement:"radial",parentUid:"sel-tank",radialHeightFrac:.78,radialAngle:0,symmetry:2,enabled:!0}]},"hermes-winged":{name:"Hermes-X Winged Aerobraker & Chute Lander",stack:[{uid:"her-cmd",defId:"cmd-bridge",placement:"stack",symmetry:1,enabled:!0,paintScheme:"nasa-white"},{uid:"her-hab",defId:"hab-custom",placement:"stack",symmetry:1,enabled:!0,paintScheme:"nasa-white",habConfig:{floors:3,diameter:5,shieldingGcm2:24,shieldMaterial:"polyethylene"}},{uid:"her-hub",defId:"hab-airlock-hub",placement:"stack",symmetry:1,enabled:!0,paintScheme:"mars-orange"},{uid:"her-tank1",defId:"tank-methalox-large",placement:"stack",symmetry:1,enabled:!0,paintScheme:"stainless"},{uid:"her-truss",defId:"struct-truss-short",placement:"stack",symmetry:1,enabled:!0,paintScheme:"stealth-dark"},{uid:"her-eng",defId:"eng-methalox-vac",placement:"stack",symmetry:1,enabled:!0,paintScheme:"stainless"}],radials:[{uid:"her-wings",defId:"aero-wing-delta",placement:"radial",parentUid:"her-tank1",radialHeightFrac:.35,radialAngle:0,symmetry:2,enabled:!0,paintScheme:"nasa-white"},{uid:"her-fins",defId:"aero-wing-fin",placement:"radial",parentUid:"her-hab",radialHeightFrac:.55,radialAngle:Math.PI/2,symmetry:2,enabled:!0,paintScheme:"mars-orange"},{uid:"her-chutes",defId:"struct-parachute",placement:"radial",parentUid:"her-hub",radialHeightFrac:.55,radialAngle:Math.PI/4,symmetry:4,enabled:!0},{uid:"her-legs",defId:"struct-landing-leg",placement:"radial",parentUid:"her-truss",radialHeightFrac:.25,radialAngle:Math.PI/4,symmetry:4,enabled:!0,paintScheme:"stealth-dark"},{uid:"her-rcs",defId:"struct-rcs",placement:"radial",parentUid:"her-hub",radialHeightFrac:.25,radialAngle:0,symmetry:4,enabled:!0}]}},po="HOW1:";function tn(s){return Math.round(s*1e4)/1e4}function _h(s){return s?Math.abs(s[0])>1e-4||Math.abs(s[1])>1e-4||Math.abs(s[2])>1e-4:!1}function Ed(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>16^t&65535).toString(16).padStart(4,"0")}function Xv(s){const t=new TextEncoder().encode(s);let e="";for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function qv(s){let t=s.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4!==0;)t+="=";const e=atob(t),n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return new TextDecoder().decode(n)}function Nn(s){if(!Array.isArray(s)||s.length!==3)return;const t=Number(s[0]),e=Number(s[1]),n=Number(s[2]);if(!(!Number.isFinite(t)||!Number.isFinite(e)||!Number.isFinite(n)))return[t,e,n]}function Eo(s){const t=Object.keys(li);if(Array.isArray(s)&&s.length>=4){const e=t.includes(s[3])?s[3]:We.shieldMaterial;return{floors:Math.max(1,Math.min(8,Math.round(Number(s[0])||We.floors))),diameter:Math.max(3,Math.min(12,Number(s[1])||We.diameter)),shieldingGcm2:Math.max(0,Math.min(100,Number(s[2])??We.shieldingGcm2)),shieldMaterial:e}}if(s&&typeof s=="object"){const e=s,n=t.includes(e.shieldMaterial)?e.shieldMaterial:We.shieldMaterial;return{floors:Math.max(1,Math.min(8,Math.round(Number(e.floors)||We.floors))),diameter:Math.max(3,Math.min(12,Number(e.diameter)||We.diameter)),shieldingGcm2:Math.max(0,Math.min(100,Number(e.shieldingGcm2)??We.shieldingGcm2)),shieldMaterial:n}}return{...We}}function Ad(s){let t=0;for(const e of s.stack)t+=e.symmetry||1;for(const e of s.radials)t+=e.placement==="node"?1:e.symmetry||1;return t}function $v(s){const t=new Map;let e=1;for(const l of s.stack)t.set(l.uid,e++);for(const l of s.radials)t.has(l.uid)||t.set(l.uid,e++);const n=l=>{const h={i:t.get(l.uid)??e++,d:l.defId};return l.placement==="radial"?h.pl="r":l.placement==="node"&&(h.pl="n"),l.parentUid&&t.has(l.parentUid)&&(h.p=t.get(l.parentUid)),l.radialHeightFrac!==void 0&&l.placement==="radial"&&(h.rh=tn(l.radialHeightFrac)),l.radialAngle!==void 0&&l.placement==="radial"&&(h.ra=tn(l.radialAngle)),l.attachLocalPos&&l.placement==="node"&&(h.al=[tn(l.attachLocalPos[0]),tn(l.attachLocalPos[1]),tn(l.attachLocalPos[2])]),l.attachDir&&l.placement==="node"&&(h.ad=[tn(l.attachDir[0]),tn(l.attachDir[1]),tn(l.attachDir[2])]),l.symmetry&&l.symmetry!==1&&(h.sy=l.symmetry),l.enabled===!1&&(h.en=0),l.vasimrMode!==void 0&&(h.vm=tn(l.vasimrMode)),l.paintScheme&&l.paintScheme!=="default"&&(h.ps=l.paintScheme),l.habConfig&&(h.hc=[l.habConfig.floors,tn(l.habConfig.diameter),tn(l.habConfig.shieldingGcm2),l.habConfig.shieldMaterial]),_h(l.offset)&&(h.o=[tn(l.offset[0]),tn(l.offset[1]),tn(l.offset[2])]),_h(l.rotation)&&(h.rt=[tn(l.rotation[0]),tn(l.rotation[1]),tn(l.rotation[2])]),h},i={v:1,n:(s.name||"Untitled Spacecraft").slice(0,80),s:s.stack.map(n),r:s.radials.map(n)},a=JSON.stringify(i),o=Xv(a),r=Ed(o);return`${po}${o}.${r}`}function Yv(s){if(!s||typeof s!="object")return{ok:!1,error:"Blueprint JSON must be an object."};const t=s;if(!Array.isArray(t.stack)||t.stack.length===0)return{ok:!1,error:"Blueprint has no stack modules."};const e=typeof t.name=="string"&&t.name.trim().length>0?t.name.trim().slice(0,80):"Imported Spacecraft",n=new Map,i=[];for(const h of t.stack){if(!h||typeof h!="object")continue;const c=h,d=String(c.defId??""),p=re[d];if(!p)return{ok:!1,error:`Unknown part ID in blueprint: "${d}".`};const u=$n("imp");typeof c.uid=="string"&&n.set(c.uid,u);const f={uid:u,defId:d,placement:"stack",symmetry:1,enabled:c.enabled!==!1};p.customizableHabitat&&(f.habConfig=Eo(c.habConfig)),typeof c.vasimrMode=="number"&&Number.isFinite(c.vasimrMode)&&(f.vasimrMode=Math.max(0,Math.min(1,c.vasimrMode))),typeof c.paintScheme=="string"&&c.paintScheme in Ai&&(f.paintScheme=c.paintScheme);const M=Nn(c.offset);M&&(f.offset=M);const g=Nn(c.rotation);g&&(f.rotation=g),i.push(f)}if(i.length===0)return{ok:!1,error:"Blueprint contains no valid stack parts."};const a=Array.isArray(t.radials)?t.radials:[],o=[];for(const h of a){const c=$n("imp");if(o.push(c),h&&typeof h=="object"){const d=h;typeof d.uid=="string"&&n.set(d.uid,c)}}const r=[];for(let h=0;h<a.length;h++){const c=a[h];if(!c||typeof c!="object")continue;const d=c,p=String(d.defId??""),u=re[p];if(!u)return{ok:!1,error:`Unknown part ID in blueprint: "${p}".`};const f=d.placement==="node"?"node":"radial",M=typeof d.parentUid=="string"?n.get(d.parentUid):void 0;if(!M)continue;const g=Number(d.symmetry??1),m=f==="node"?1:[1,2,3,4].includes(g)?g:1,y={uid:o[h],defId:p,placement:f,parentUid:M,symmetry:m,enabled:d.enabled!==!1};f==="radial"?(y.radialHeightFrac=Math.max(0,Math.min(1,Number(d.radialHeightFrac??.5))),y.radialAngle=Number.isFinite(Number(d.radialAngle))?Number(d.radialAngle):0):(y.attachLocalPos=Nn(d.attachLocalPos)??[u.diameter*.5,0,0],y.attachDir=Nn(d.attachDir)??[1,0,0]),u.customizableHabitat&&(y.habConfig=Eo(d.habConfig)),typeof d.vasimrMode=="number"&&Number.isFinite(d.vasimrMode)&&(y.vasimrMode=Math.max(0,Math.min(1,d.vasimrMode))),typeof d.paintScheme=="string"&&d.paintScheme in Ai&&(y.paintScheme=d.paintScheme);const S=Nn(d.offset);S&&(y.offset=S);const v=Nn(d.rotation);v&&(y.rotation=v),r.push(y)}const l={name:e,stack:i,radials:r};return{ok:!0,blueprint:l,partCount:Ad(l)}}function jv(s){const t=s.trim().replace(/^["'`]+|["'`]+$/g,"");if(!t)return{ok:!1,error:"Paste a HOW1:... save code or JSON blueprint."};if(t.startsWith("{"))try{const f=JSON.parse(t);return Yv(f)}catch{return{ok:!1,error:"Invalid JSON syntax."}}const e=t.replace(/\s+/g,"");if(!e.startsWith(po))return{ok:!1,error:`Save code must start with "${po}" (or be valid craft JSON).`};const n=e.slice(po.length),i=n.lastIndexOf(".");if(i<=0||i>=n.length-1)return{ok:!1,error:"Save code is incomplete or missing its verification checksum."};const a=n.slice(0,i),o=n.slice(i+1).toLowerCase(),r=Ed(a);if(o!==r)return{ok:!1,error:"Save code checksum mismatch — part of the code may have been cut off or edited."};let l;try{const f=qv(a);l=JSON.parse(f)}catch{return{ok:!1,error:"Save code could not be decoded."}}if(!l||l.v!==1||!Array.isArray(l.s)||l.s.length===0)return{ok:!1,error:"Unsupported or empty save code payload."};const h=new Map,c=[...l.s,...Array.isArray(l.r)?l.r:[]];for(const f of c)f&&typeof f.i=="number"&&h.set(f.i,$n("imp"));const d=[];for(const f of l.s){const M=re[f.d];if(!M)return{ok:!1,error:`Unknown part ID "${f.d}" in save code.`};const m={uid:h.get(f.i)??$n("imp"),defId:f.d,placement:"stack",symmetry:1,enabled:f.en!==0};M.customizableHabitat&&(m.habConfig=Eo(f.hc)),typeof f.vm=="number"&&Number.isFinite(f.vm)&&(m.vasimrMode=Math.max(0,Math.min(1,f.vm))),typeof f.ps=="string"&&f.ps in Ai&&(m.paintScheme=f.ps);const y=Nn(f.o);y&&(m.offset=y);const S=Nn(f.rt);S&&(m.rotation=S),d.push(m)}const p=[];for(const f of Array.isArray(l.r)?l.r:[]){const M=re[f.d];if(!M)return{ok:!1,error:`Unknown part ID "${f.d}" in save code.`};const g=f.p!==void 0?h.get(f.p):void 0;if(!g)continue;const m=h.get(f.i)??$n("imp"),y=f.pl==="n"?"node":"radial",S=y==="node"?1:[1,2,3,4].includes(f.sy??1)?f.sy??1:1,v={uid:m,defId:f.d,placement:y,parentUid:g,symmetry:S,enabled:f.en!==0};y==="radial"?(v.radialHeightFrac=Math.max(0,Math.min(1,Number(f.rh??.5))),v.radialAngle=Number.isFinite(Number(f.ra))?Number(f.ra):0):(v.attachLocalPos=Nn(f.al)??[M.diameter*.5,0,0],v.attachDir=Nn(f.ad)??[1,0,0]),M.customizableHabitat&&(v.habConfig=Eo(f.hc)),typeof f.vm=="number"&&Number.isFinite(f.vm)&&(v.vasimrMode=Math.max(0,Math.min(1,f.vm))),typeof f.ps=="string"&&f.ps in Ai&&(v.paintScheme=f.ps);const w=Nn(f.o);w&&(v.offset=w);const A=Nn(f.rt);A&&(v.rotation=A),p.push(v)}const u={name:typeof l.n=="string"&&l.n.trim().length>0?l.n.trim().slice(0,80):"Imported Spacecraft",stack:d,radials:p};return{ok:!0,blueprint:u,partCount:Ad(u)}}const bh={type:"change"},Jl={type:"start"},Td={type:"end"},ja=new ya,Sh=new yi,Qv=Math.cos(70*co.DEG2RAD),Ke=new P,vn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_r=1e-6;class Pd extends yd{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ai.ROTATE,MIDDLE:ai.DOLLY,RIGHT:ai.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Kt,this._lastTargetPosition=new P,this._quat=new Kt().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xc,this._sphericalDelta=new Xc,this._scale=1,this._panOffset=new P,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new P,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jv.bind(this),this._onPointerDown=Zv.bind(this),this._onPointerUp=ty.bind(this),this._onContextMenu=ry.bind(this),this._onMouseWheel=iy.bind(this),this._onKeyDown=sy.bind(this),this._onTouchStart=ay.bind(this),this._onTouchMove=oy.bind(this),this._onMouseDown=ey.bind(this),this._onMouseMove=ny.bind(this),this._interceptControlDown=ly.bind(this),this._interceptControlUp=cy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bh),this.update(),this.state=Me.NONE}update(t=null){const e=this.object.position;Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=vn:n>Math.PI&&(n-=vn),i<-Math.PI?i+=vn:i>Math.PI&&(i-=vn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=Ke.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new P(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const h=new P(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(r),this.object.updateMatrixWorld(),o=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ja.origin.copy(this.object.position),ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ja.direction))<Qv?this.object.lookAt(this.target):(Sh.setFromNormalAndCoplanarPoint(this.object.up,this.target),ja.intersectPlane(Sh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>_r||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_r||this._lastTargetPosition.distanceToSquared(this.target)>_r?(this.dispatchEvent(bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?vn/60*this.autoRotateSpeed*t:vn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){this.screenSpacePanning===!0?Ke.setFromMatrixColumn(e,1):(Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke)),Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Ke.copy(i).sub(this.target);let a=Ke.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,a=e-n.top,o=n.width,r=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-vn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(n*n+i*i);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(i,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(vn*this._rotateDelta.x/e.clientHeight),this._rotateUp(vn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,a=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Zv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Jv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ty(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Td),this.state=Me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ey(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ai.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Me.DOLLY;break;case ai.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Me.ROTATE}break;case ai.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Jl)}function ny(s){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function iy(s){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(s.preventDefault(),this.dispatchEvent(Jl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Td))}function sy(s){this.enabled!==!1&&this._handleKeyDown(s)}function ay(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Me.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Me.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Jl)}function oy(s){switch(this._trackPointer(s),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Me.NONE}}function ry(s){this.enabled!==!1&&s.preventDefault()}function ly(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cy(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const qs=9.80665,hy=5670374419e-17;function Cd(s){const t=new Map;let e=0;const n=[];for(const a of s.stack){const o=re[a.defId];if(!o)continue;const r=wo(o,a.habConfig);n.push({inst:a,diameter:r.diameter,height:r.height}),e+=r.height}let i=e/2;for(const a of n){const o=i-a.height/2;t.set(a.inst.uid,{uid:a.inst.uid,y:o,height:a.height,radius:a.diameter/2}),i-=a.height}return{layoutMap:t,totalHeightM:e}}function El(s,t,e,n,i,a,o,r=!0,l=1,h,c){let d=e;o.isSPE&&(d=Math.max(.015,Math.pow(.5,t/11)));const p=o.ambientRadMSvDay*d,u=[],f=[...i.stack,...i.radials],M=new Map;for(const v of f)M.set(v.uid,v);const g=v=>{if(v.placement==="stack")return a.get(v.uid)?.y??0;let w=v;const A=new Set;for(;w&&w.parentUid&&!A.has(w.uid);){A.add(w.uid);const T=a.get(w.parentUid);if(T){const _=w.radialHeightFrac??.5;return w.placement==="radial"?T.y-T.height/2+_*T.height:T.y+(w.attachLocalPos?.[1]??0)}w=M.get(w.parentUid)}return 0};for(const v of f){const w=re[v.defId];if(!w)continue;const A=c?c.get(v.uid)??0:v.placement==="radial"?v.symmetry:1;if(A<=0)continue;const T=g(v);if(w.power&&w.power.radSvHr1m>0)if(w.power.kind==="reactor"){const _=v.enabled&&r?1:.015;u.push({y:T,svHr1m:w.power.radSvHr1m*A*_})}else u.push({y:T,svHr1m:w.power.radSvHr1m*A});if(w.engine&&(w.engine.activeRadSvHr1m>0||w.engine.idleRadSvHr1m>0)){const _=v.enabled&&l>.001?w.engine.idleRadSvHr1m+(w.engine.activeRadSvHr1m-w.engine.idleRadSvHr1m)*l:w.engine.idleRadSvHr1m;u.push({y:T,svHr1m:_*A})}}const m=[];for(const v of i.stack){if(c&&(c.get(v.uid)??0)<=0)continue;const w=re[v.defId],A=a.get(v.uid);if(!(!w||!A)){if(w.shield)m.push({y:A.y,factor:w.shield.shadowAttenuationFactor});else if(w.tank){const T=h?h[w.tank.propellant]??1:1,x=1+((w.tank.propellant==="lh2"?14:w.tank.propellant==="methalox"?9:4)-1)*Math.max(.08,T);m.push({y:A.y,factor:x})}}}let y=0,S=1;for(const v of u){const w=Math.max(1.8,Math.abs(s-v.y)),A=Math.min(s,v.y),T=Math.max(s,v.y);let _=1;for(const b of m)b.y>A+.1&&b.y<T-.1&&(_*=b.factor);_>S&&(S=_);const x=v.svHr1m/(w*w)*24e3/_;y+=x*n}return{ambientMSvDay:p,nuclearMSvDay:y,totalMSvDay:p+y,bestShadowFactor:S}}function Al(s,t){const{layoutMap:e,totalHeightM:n}=Cd(s),i=[...s.stack,...s.radials];let a=0;const o={lh2:0,methalox:0,argon:0,xenon:0};let r=0,l=0,h=0,c=0,d=0,p=0,u=0;const f=new Map;for(const Bt of s.stack){const tt=e.get(Bt.uid);if(!tt)continue;const bt=Bt.offset?.[0]??0,ee=Bt.offset?.[1]??0,ze=Bt.offset?.[2]??0;f.set(Bt.uid,[bt,tt.y+ee,ze])}for(let Bt=0;Bt<6;Bt++)for(const tt of s.radials){if(f.has(tt.uid))continue;const bt=re[tt.defId];if(!bt)continue;const ee=tt.parentUid?f.get(tt.parentUid):void 0;if(!ee)continue;const ze=tt.parentUid?e.get(tt.parentUid):void 0,Tn=ze?.height??4,Vn=ze?.radius??2,$e=tt.offset?.[0]??0,xn=tt.offset?.[1]??0,Pn=tt.offset?.[2]??0;if(tt.placement==="node"&&tt.attachLocalPos&&tt.attachDir){const Oe=wo(bt,tt.habConfig).height*.5;f.set(tt.uid,[ee[0]+tt.attachLocalPos[0]+tt.attachDir[0]*Oe+$e,ee[1]+tt.attachLocalPos[1]+tt.attachDir[1]*Oe+xn,ee[2]+tt.attachLocalPos[2]+tt.attachDir[2]*Oe+Pn])}else{const Oe=((tt.radialHeightFrac??.5)-.5)*Tn,Pe=Vn+(bt.aeroWing?bt.height*.42:bt.diameter*.5),wt=tt.radialAngle??0,le=tt.symmetry===1?Math.cos(wt)*Pe:0,ue=tt.symmetry===1?Math.sin(wt)*Pe:0;f.set(tt.uid,[ee[0]+le+$e,ee[1]+Oe+xn,ee[2]+ue+Pn])}}let M=0,g=0,m=0,y=0,S=!1,v=!1,w=!1,A=!1,T=!1,_=!1,x=!1,b=!0,E=!1,N=0,R=!1,C=0,L=1.8,O=0,H=1.9,B=1750,G=.35,X=.92,nt=0,dt=0,Mt=0,k=40,V=0,Y=0,Z=0,gt=0,yt=0,St=0,It=0,j=0,J=450;const F=new Map,ct=[];for(const Bt of i){const tt=re[Bt.defId];if(!tt)continue;const bt=Bt.placement==="radial"?Bt.symmetry:1,ee=f.get(Bt.uid)??[0,0,0],ze=ee[0],Tn=ee[1],Vn=ee[2];let $e=tt.dryMassKg*bt,xn=0;if(tt.id==="cmd-bridge"&&(S=!0),tt.customizableHabitat){const Pe=Bt.habConfig??We,wt=Yi(Pe);$e=wt.totalMassKg*bt,M+=wt.crewCapacity*bt,g+=wt.volumeM3*bt,m+=wt.floors*bt,V+=wt.powerDrawKW*bt,Z+=wt.heatOutputKW*bt,ct.push({y:Tn,shieldGcm2:Pe.shieldingGcm2,ambientAtten:wt.ambientAttenuation,nuclearWallAtten:wt.nuclearWallAttenuation})}else{if(tt.crewCapacity){M+=tt.crewCapacity*bt;const Pe=tt.baseShieldingGcm2??12,wt=li.polyethylene;ct.push({y:Tn,shieldGcm2:Pe,ambientAtten:.22+.78*Math.pow(.5,Pe/wt.ambientHalfValueGcm2),nuclearWallAtten:Math.max(.02,Math.pow(.5,Pe/wt.nuclearHalfValueGcm2))})}tt.basePowerDrawKW&&(V+=tt.basePowerDrawKW*bt),tt.baseHeatKW&&(Z+=tt.baseHeatKW*bt)}if(tt.rcsTorqueKNm&&(y+=tt.rcsTorqueKNm*bt),tt.tank&&(xn=tt.tank.capacityKg*bt,o[tt.tank.propellant]+=xn,V+=tt.tank.cryoPowerKW*bt,Z+=tt.tank.cryoPowerKW*bt),tt.power&&(tt.power.kind==="solar"?(nt+=tt.power.outputKW*t.solarFluxFactor*bt,Z+=tt.power.wasteHeatKW*t.solarFluxFactor*bt):tt.power.kind==="rtg"?(Mt+=tt.power.outputKW*bt,Z+=tt.power.wasteHeatKW*bt,T=!0):tt.power.kind==="reactor"?(A=!0,T=!0,Bt.enabled&&(dt+=tt.power.outputKW*bt,yt+=tt.power.wasteHeatKW*bt)):tt.power.kind==="battery"&&(k+=(tt.power.batteryKWh??0)*bt,Z+=tt.power.wasteHeatKW*bt)),tt.radiator&&(St+=tt.radiator.rejectionKW*bt,It+=tt.radiator.areaM2*bt,j+=tt.radiator.areaM2*tt.radiator.emissivity*bt,J=Math.max(J,tt.radiator.operatingTempK)),tt.shield&&(_=!0),tt.aerobrake&&(x=!0,b=Tn>=0,B=Math.max(B,tt.aerobrake.maxSkinTempK),H=Math.max(H,tt.aerobrake.noseRadiusM),G=Math.max(G,tt.aerobrake.insulationFraction),X=Math.max(X,tt.aerobrake.dragCoeff)),tt.landingLeg&&(E=!0,N+=bt),tt.parachute&&(R=!0,C+=bt),Bt.placement==="stack"){const Pe=e.get(Bt.uid);Pe&&(L=Math.max(L,Pe.radius),O+=Pe.radius*2*Pe.height)}else tt.aeroWing?O+=tt.aeroWing.planformAreaM2*bt:tt.radiator?O+=tt.radiator.areaM2*.45*bt:tt.power?.kind==="solar"&&(O+=42*bt);if(tt.engine){v=!0,tt.engine.engineClass==="vasimr"&&(w=!0),tt.engine.activeRadSvHr1m>0&&(T=!0);const Pe=Es(tt,Bt.vasimrMode??.5);Bt.enabled?(Y+=tt.engine.activePowerKW*bt,gt+=tt.engine.activeHeatKW*bt):(V+=tt.engine.standbyPowerKW*bt,Z+=tt.engine.standbyHeatKW*bt);const wt=F.get(tt.id);wt?(wt.count+=bt,wt.thrustKN+=Pe.thrustKN*bt,wt.powerKW+=tt.engine.activePowerKW*bt,wt.heatKW+=tt.engine.activeHeatKW*bt,wt.enabled=wt.enabled||Bt.enabled):F.set(tt.id,{defId:tt.id,name:tt.shortName,propellant:tt.engine.propellant,count:bt,thrustKN:Pe.thrustKN*bt,ispSec:Pe.ispSec,powerKW:tt.engine.activePowerKW*bt,heatKW:tt.engine.activeHeatKW*bt,enabled:Bt.enabled,isVasimr:tt.engine.engineClass==="vasimr"})}a+=$e;const Pn=$e+xn;r+=Pn*ze,l+=Pn*Tn,h+=Pn*Vn;const Te=wo(tt,Bt.habConfig);let Oe=0;if(tt.aeroWing)Oe=tt.aeroWing.planformAreaM2*(tt.aeroWing.liftCoeff*3.6)*bt;else if(tt.aerobrake)Oe=Math.PI*(Te.diameter*.5)*(Te.diameter*.5)*2.4*bt;else if(tt.power?.kind==="solar")Oe=72*1.25*bt;else if(tt.radiator)Oe=tt.radiator.areaM2*.55*bt;else{const Pe=Te.diameter*Te.height,wt=Math.PI*(Te.diameter*.5)*(Te.diameter*.5);Oe=(Pe*.52+wt*.32)*bt}c+=Oe*ze,d+=Oe*Tn,p+=Oe*Vn,u+=Oe}const rt=o.lh2+o.methalox+o.argon+o.xenon,pt=a+rt,ot=pt>0?[r/pt,l/pt,h/pt]:[0,0,0],ft=ot[1],At=u>0?[c/u,d/u,p/u]:[0,0,0],U=At[1],I=ft-U,$=Array.from(F.values());let it=0,lt=0;const at=[],Ut=["methalox","lh2","xenon","argon"];for(const Bt of Ut){let tt=0,bt=0;for(const ee of $)ee.enabled&&ee.propellant===Bt&&ee.thrustKN>0&&(tt+=ee.thrustKN,bt+=ee.thrustKN*1e3/(ee.ispSec*qs));if(tt>0&&bt>0){const ee=tt*1e3/(bt*qs);it+=tt,lt+=bt,o[Bt]>0&&at.push({propellant:Bt,thrustKN:tt,ispSec:ee,fuelKg:o[Bt]})}}const xt=lt>0?it*1e3/(lt*qs):0;at.sort((Bt,tt)=>Bt.ispSec-tt.ispSec);let Pt=0,qt=pt;for(const Bt of at){const tt=Math.max(a,qt-Bt.fuelKg);qt>tt&&tt>0&&(Pt+=Bt.ispSec*qs*Math.log(qt/tt),qt=tt)}const vt=pt>0?it*1e3/(pt*qs):0,Lt=nt+dt+Mt,Tt=V+Y,Rt=Lt-Tt,_t=Z+yt+gt,Gt=Math.max(25,n*8*.35),Wt=j+Gt*.45,he=Math.pow(_t*1e3/(hy*Math.max(10,Wt))+Math.pow(240,4),.25),W=St>0?_t/St:_t>25?9.9:.2;let Dt=0,st=0,ht=0,Nt=1;if(ct.length>0)for(const Bt of ct){const tt=El(Bt.y,Bt.shieldGcm2,Bt.ambientAtten,Bt.nuclearWallAtten,s,e,t,!0,1);tt.totalMSvDay>=ht&&(Dt=tt.ambientMSvDay,st=tt.nuclearMSvDay,ht=tt.totalMSvDay,Nt=tt.bestShadowFactor)}else Dt=t.ambientRadMSvDay,ht=Dt;const Ct=[];if(!S&&M===0&&Ct.push({severity:"warn",message:"No Command Deck or Crew Habitat installed."}),!v)Ct.push({severity:"warn",message:"No propulsion engine mounted. Add an NTR, VASIMR, Ion, or Methalox engine."});else for(const Bt of $)Bt.enabled&&o[Bt.propellant]<=0&&Ct.push({severity:"danger",message:`${Bt.name} has NO ${ea[Bt.propellant].formula} propellant tank!`});Rt<-.5?Ct.push({severity:"danger",message:`Power deficit of ${Math.abs(Rt).toFixed(0)} kW at ${t.label}. Add a Nuclear Reactor or Solar Wings.`}):Lt>0&&Rt<Tt*.1&&Ct.push({severity:"warn",message:"Tight electrical margin (<10%). Consider extra power capacity or batteries."}),W>1.02?Ct.push({severity:"danger",message:`Thermal overload (${(W*100).toFixed(0)}% of radiator capacity, eq. ${Math.round(he)} K). Add Heat-Pipe or C-C Radiator Wings!`}):W>.85&&Ct.push({severity:"warn",message:`High thermal load (${(W*100).toFixed(0)}%). Radiators will run hot during burns.`}),M>0&&(st>5?Ct.push({severity:"danger",message:`Severe nuclear dose (${st.toFixed(1)} mSv/day) at crew quarters! Place a Shadow Shield & Spine Truss between nuclear units and habitat, and raise habitat shielding.`}):ht>4&&Ct.push({severity:"warn",message:`Elevated crew radiation (${ht.toFixed(2)} mSv/day). Increase Custom Habitat shielding (g/cm²) for deep-space storms.`}));const Qt=s.stack.length+s.radials.reduce((Bt,tt)=>Bt+tt.symmetry,0);return{dryMassKg:a,propellantMassKg:o,totalPropellantKg:rt,wetMassKg:pt,totalDeltaV:Pt,weightedIsp:xt,totalThrustKN:it,maxAccelG:vt,crewCapacity:M,totalHabVolumeM3:g,totalHabFloors:m,solarPowerKW:nt,nuclearPowerKW:dt,rtgPowerKW:Mt,totalPowerGenKW:Lt,batteryKWh:k,basePowerDrawKW:V,enginePowerDrawKW:Y,peakPowerDrawKW:Tt,powerMarginKW:Rt,baseHeatKW:Z,engineHeatKW:gt,reactorHeatKW:yt,peakHeatKW:_t,radiatorCapacityKW:St,totalRadiatorAreaM2:It,equilibriumTempK:he,thermalLoadRatio:W,ambientDoseMSvDay:Dt,nuclearDoseMSvDay:st,totalDoseMSvDay:ht,hasNuclearSources:T,hasShadowShield:_,bestShieldAttenuation:Nt,totalHeightM:n,centerOfMassY:ft,centerOfMass:ot,centerOfPressureY:U,centerOfPressure:At,aeroStaticMarginM:I,rcsTorqueKNm:Math.max(15,y),partCount:Qt,hasCommand:S,hasEngines:v,hasVasimr:w,hasReactor:A,hasAerobrakeShield:x,aerobrakeShieldAtTop:b,hasLandingLegs:E,landingLegCount:N,hasParachutes:R,parachuteCount:C,frontalAreaM2:Math.PI*L*L,sideAreaM2:Math.max(Math.PI*L*L,O),noseRadiusM:H,maxSkinTempK:B,tpsInsulationFraction:G,aeroDragCoeff:X,engineGroups:$,warnings:Ct,layoutMap:e}}const Vi=149597870700,Yt={sun:{id:"sun",name:"Sol (Deep Space)",parent:null,radiusM:69634e4,mu:13271244e13,soiM:1/0,orbitRadiusM:0,initialPhaseRad:0,nominalAU:0,rotationRadS:2*Math.PI/(25.38*86400),beltPeakMSvDay:0,beltInnerR:0,beltOuterR:0,colorHex:16773316},earth:{id:"earth",name:"Earth",parent:"sun",radiusM:6371e3,mu:3986004418e5,soiM:924e6,orbitRadiusM:1*Vi,initialPhaseRad:.3,nominalAU:1,rotationRadS:2*Math.PI/86164,beltPeakMSvDay:38,beltInnerR:1.2,beltOuterR:4.8,colorHex:3901152,atmosphereColorHex:5682431,atmosphere:{topAltM:175e3,surfacePressurePa:101325,gasConstant:287.05,gamma:1.4,suttonGravesK:17415e-8,rotationRadS:2*Math.PI/86164,plasmaColorHex:16739876,plasmaCoreColorHex:16773314,visualShellScale:1.028,layers:[{altM:0,densityKgM3:1.225,tempK:288},{altM:15e3,densityKgM3:.1948,tempK:217},{altM:3e4,densityKgM3:.01841,tempK:227},{altM:5e4,densityKgM3:.001027,tempK:271},{altM:65e3,densityKgM3:163e-6,tempK:233},{altM:8e4,densityKgM3:1846e-8,tempK:199},{altM:95e3,densityKgM3:139e-8,tempK:189},{altM:115e3,densityKgM3:429e-10,tempK:300},{altM:145e3,densityKgM3:28e-10,tempK:620},{altM:175e3,densityKgM3:35e-11,tempK:780}]}},moon:{id:"moon",name:"Luna (Moon)",parent:"earth",radiusM:1737400,mu:49048695e5,soiM:661e5,orbitRadiusM:3844e5,initialPhaseRad:1.15,nominalAU:1,rotationRadS:2*Math.PI/(27.32166*86400),beltPeakMSvDay:0,beltInnerR:0,beltOuterR:0,colorHex:10133672},mars:{id:"mars",name:"Mars",parent:"sun",radiusM:3389500,mu:4282837e7,soiM:577e6,orbitRadiusM:1.5237*Vi,initialPhaseRad:.85,nominalAU:1.524,rotationRadS:2*Math.PI/88642,beltPeakMSvDay:0,beltInnerR:0,beltOuterR:0,colorHex:13198394,atmosphereColorHex:15108949,atmosphere:{topAltM:14e4,surfacePressurePa:636,gasConstant:188.9,gamma:1.29,suttonGravesK:1896e-7,rotationRadS:2*Math.PI/88642,plasmaColorHex:16729915,plasmaCoreColorHex:16765624,visualShellScale:1.036,layers:[{altM:0,densityKgM3:.02,tempK:215},{altM:15e3,densityKgM3:.0052,tempK:192},{altM:3e4,densityKgM3:.00115,tempK:170},{altM:45e3,densityKgM3:23e-5,tempK:155},{altM:6e4,densityKgM3:42e-6,tempK:145},{altM:8e4,densityKgM3:44e-7,tempK:140},{altM:105e3,densityKgM3:26e-8,tempK:138},{altM:14e4,densityKgM3:25e-10,tempK:145}]}},jupiter:{id:"jupiter",name:"Jupiter",parent:"sun",radiusM:69911e3,mu:126686534e9,soiM:482e8,orbitRadiusM:5.204*Vi,initialPhaseRad:1.9,nominalAU:5.204,rotationRadS:2*Math.PI/35730,beltPeakMSvDay:185,beltInnerR:1.15,beltOuterR:12,colorHex:13936248,atmosphereColorHex:14661775,atmosphere:{topAltM:52e4,surfacePressurePa:1e5,gasConstant:3600,gamma:1.43,suttonGravesK:65e-6,rotationRadS:2*Math.PI/35730,plasmaColorHex:6082559,plasmaCoreColorHex:15793407,visualShellScale:1.018,layers:[{altM:0,densityKgM3:.16,tempK:165},{altM:6e4,densityKgM3:.018,tempK:135},{altM:14e4,densityKgM3:85e-5,tempK:155},{altM:24e4,densityKgM3:22e-6,tempK:210},{altM:36e4,densityKgM3:45e-8,tempK:340},{altM:52e4,densityKgM3:15e-10,tempK:650}]}}};function Mn(s,t){return{x:s.x+t.x,y:s.y+t.y,z:s.z+t.z}}function pn(s,t){return{x:s.x-t.x,y:s.y-t.y,z:s.z-t.z}}function we(s,t){return{x:s.x*t,y:s.y*t,z:s.z*t}}function oe(s){return Math.hypot(s.x,s.y,s.z)}function ga(s,t){return s.x*t.x+s.y*t.y+s.z*t.z}function Ki(s,t){return{x:s.y*t.z-s.z*t.y,y:s.z*t.x-s.x*t.z,z:s.x*t.y-s.y*t.x}}function Ee(s){const t=oe(s);return t<1e-12?{x:0,y:1,z:0}:{x:s.x/t,y:s.y/t,z:s.z/t}}function ki(s,t){const n=Yt[s].atmosphere;if(!n||t>=n.topAltM)return{inAtmosphere:!1,densityKgM3:0,pressurePa:0,tempK:2.7,speedOfSoundMS:300,suttonGravesK:0,plasmaColorHex:16743209,plasmaCoreColorHex:16773314,topAltM:n?.topAltM??0};const i=Math.max(0,t),a=n.layers;let o=a[0],r=a[a.length-1];for(let M=0;M<a.length-1;M++)if(i>=a[M].altM&&i<=a[M+1].altM){o=a[M],r=a[M+1];break}const l=Math.max(1,r.altM-o.altM),h=Math.max(0,Math.min(1,(i-o.altM)/l)),c=Math.log(o.densityKgM3)*(1-h)+Math.log(r.densityKgM3)*h,d=Math.exp(c),p=o.tempK*(1-h)+r.tempK*h,u=d*n.gasConstant*p,f=Math.sqrt(n.gamma*n.gasConstant*p);return{inAtmosphere:!0,densityKgM3:d,pressurePa:u,tempK:p,speedOfSoundMS:f,suttonGravesK:n.suttonGravesK,plasmaColorHex:n.plasmaColorHex,plasmaCoreColorHex:n.plasmaCoreColorHex,topAltM:n.topAltM}}function dy(s,t,e,n){const i=Yt[s],a=oe(t)-i.radiusM,o=ki(s,a);if(!o.inAtmosphere||o.densityKgM3<=1e-12)return{inAtmosphere:!1,densityKgM3:0,mach:0,dynamicPressurePa:0,dragAccelVec:{x:0,y:0,z:0},dragG:0,heatFluxKWm2:0,aeroHeatInputKW:0,shieldProtected:!1,effectiveMaxSkinTempK:n.hasAerobrakeShield?n.maxSkinTempK:1750,airVelDir:Ee(e),airSpeedMS:oe(e),plasmaColorHex:o.plasmaColorHex,plasmaCoreColorHex:o.plasmaCoreColorHex};const r=i.atmosphere?.rotationRadS??0,l={x:r*t.z,y:0,z:-r*t.x},h=pn(e,l),c=oe(h),d=Ee(h),p=ga(n.noseWorldDir,d),u=Math.min(1,Math.abs(p)),f=Math.sqrt(Math.max(0,1-u*u)),M=n.hasAerobrakeShield?n.aerobrakeShieldAtTop?p>.78:p<-.78:!1,g=n.frontalAreaM2*u+n.sideAreaM2*f,m=(M?n.aeroDragCoeff:.92)*u+1.38*f,y=.5*o.densityKgM3*c*c,S=y*m*g,v=n.massKg>1?S/n.massKg:0,w=we(d,-v),A=v/9.80665,T=c/Math.max(50,o.speedOfSoundMS),_=M?n.noseRadiusM:Math.min(2.1,n.noseRadiusM*.65),x=o.suttonGravesK*Math.sqrt(o.densityKgM3/Math.max(.5,_))*Math.pow(c,3),b=s==="mars"?4200:7200,E=c>b?32e-5*Math.pow(o.densityKgM3,1.15)*Math.pow(c-b+1500,3.2):0,N=M?1:1+f*.32,C=(x+E)*N/1e3,L=Math.max(8,g*.55),O=C*L,H=M?n.maxSkinTempK:1750;return{inAtmosphere:!0,densityKgM3:o.densityKgM3,mach:T,dynamicPressurePa:y,dragAccelVec:w,dragG:A,heatFluxKWm2:C,aeroHeatInputKW:O,shieldProtected:M,effectiveMaxSkinTempK:H,airVelDir:d,airSpeedMS:c,plasmaColorHex:o.plasmaColorHex,plasmaCoreColorHex:o.plasmaCoreColorHex}}function fo(s,t){const e=Yt[s];if(!e.parent||e.orbitRadiusM<=0)return{pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0}};const n=Yt[e.parent],i=Math.sqrt(n.mu/Math.pow(e.orbitRadiusM,3)),a=e.initialPhaseRad+i*t,o=e.orbitRadiusM,r=i*o;return{pos:{x:o*Math.cos(a),y:0,z:-o*Math.sin(a)},vel:{x:-r*Math.sin(a),y:0,z:-r*Math.cos(a)}}}function Gi(s,t){if(s==="sun")return{pos:{x:0,y:0,z:0},vel:{x:0,y:0,z:0}};const e=Yt[s],n=fo(s,t);if(!e.parent||e.parent==="sun")return n;const i=Gi(e.parent,t);return{pos:Mn(i.pos,n.pos),vel:Mn(i.vel,n.vel)}}function uy(s,t,e){const n=Yt[e],i=n.mu,a=Math.max(1,oe(s)),o=oe(t),r=Ki(s,t),l=oe(r),h=l>1e-6?we(r,1/l):{x:0,y:1,z:0},c=Ki(t,r),d=pn(we(c,1/i),we(s,1/a)),p=oe(d),u=.5*o*o-i/a,f=Math.abs(u)>1e-9?-i/(2*u):1/0,M=l*l/i,g=M/(1+p),m=p<.9999?M/(1-p):1/0,y=p<.9999&&f>0?2*Math.PI*Math.sqrt(f*f*f/i):1/0;let S;p>1e-4?S=we(d,1/p):S=we(s,1/a);const v=Ee(Ki(h,S)),w=ga(s,S)/a,A=ga(s,v)/a,T=Math.atan2(A,w);return{altitudeM:a-n.radiusM,speedMS:o,eccentricity:p,semiMajorAxisM:f,periapsisAltM:g-n.radiusM,apoapsisAltM:Number.isFinite(m)?m-n.radiusM:1/0,periodSec:y,semiLatusRectumM:M,pHat:S,qHat:v,hHat:h,trueAnomalyRad:T}}function py(s,t=144){const e=[],{eccentricity:n,semiLatusRectumM:i,pHat:a,qHat:o,trueAnomalyRad:r}=s;if(!Number.isFinite(i)||i<=0)return e;if(n<.995)for(let l=0;l<=t;l++){const h=l/t*Math.PI*2,c=i/(1+n*Math.cos(h)),d=Math.cos(h),p=Math.sin(h);e.push({x:c*(d*a.x+p*o.x),y:c*(d*a.y+p*o.y),z:c*(d*a.z+p*o.z)})}else{const l=Math.acos(-1/Math.max(1.005,n))*.88,h=Math.max(-l,r-Math.PI*.75),c=Math.min(l,r+Math.PI*.75);for(let d=0;d<=t;d++){const p=h+d/t*(c-h),u=1+n*Math.cos(p);if(u<=.02)continue;const f=i/u,M=Math.cos(p),g=Math.sin(p);e.push({x:f*(M*a.x+g*o.x),y:f*(M*a.y+g*o.y),z:f*(M*a.z+g*o.z)})}}return e}function wh(s,t,e,n,i,a=16,o){const r=i/a;let l=s.x,h=s.y,c=s.z,d=t.x,p=t.y,u=t.z;const f=(y,S,v,w,A,T)=>{const _=y*y+S*S+v*v,x=-n/(_*Math.sqrt(_)+1e-12);let b=y*x+e.x,E=S*x+e.y,N=v*x+e.z;return[b,E,N]};let[M,g,m]=f(l,h,c);for(let y=0;y<a;y++){const S=.5*r*r;l+=d*r+M*S,h+=p*r+g*S,c+=u*r+m*S;const[v,w,A]=f(l,h,c);d+=.5*(M+v)*r,p+=.5*(g+w)*r,u+=.5*(m+A)*r,M=v,g=w,m=A}return{r:{x:l,y:h,z:c},v:{x:d,y:p,z:u}}}function fy(s,t){const e=we(s,-1),n=Math.max(Yt.sun.radiusM*1.1,oe(e)),i=we(e,1/n),a=Math.asin(Math.min(.99,Yt.sun.radiusM/n));let o=1,r=0,l=null;for(const h of["earth","moon","mars","jupiter"]){const c=Yt[h],d=Gi(h,t).pos,p=pn(d,s),u=oe(p);if(u<=c.radiusM*.5||u>=n)continue;const f=ga(p,i)/u;if(f<=0)continue;const M=Math.acos(Math.max(-1,Math.min(1,f))),g=Math.asin(Math.min(.99999,c.radiusM/u));if(M>=g+a)continue;let m;if(M<=g-a)m=0;else{const y=Math.max(1e-6,2*a),S=Math.max(0,Math.min(1,(M-(g-a))/y));m=S*S*(3-2*S)}m<o&&(o=m,l=h,(h==="earth"||h==="mars")&&m>.005&&m<.99?r=Math.sin(m*Math.PI):r=0)}return{sunlightFactor:o,inEclipse:o<.5,penumbraWarmth:r,occluderBodyId:l}}function my(s,t,e){const n=Yt[s];let i=1.85,a=0,o=!1,r="";if(s==="earth"){const h=t/n.radiusM;if(i=h<1.5?.72:h<3?1.25:1.82,h>=n.beltInnerR&&h<=n.beltOuterR){const c=(h-n.beltInnerR)/(n.beltOuterR-n.beltInnerR);a=n.beltPeakMSvDay*Math.sin(c*Math.PI),a>3&&(o=!0,r="Van Allen Belt")}}else if(s==="jupiter"){const h=t/n.radiusM;if(h>=n.beltInnerR&&h<=n.beltOuterR){const c=Math.exp(-(h-n.beltInnerR)*.28);a=n.beltPeakMSvDay*c,a>5&&(o=!0,r="Jovian Radiation Belt")}}const l=e?48:0;return{ambientUnshieldedMSvDay:i+a+l,inBelt:o,beltName:r}}function br(s,t,e,n,i=0){const a=Yt[s],o=a.radiusM+t,r=a.radiusM+e,l=.5*(o+r),h=(r-o)/(r+o),c=l*(1-h*h),d=c/(1+h*Math.cos(n)),p=Math.sqrt(a.mu/c),u=d*Math.cos(n),f=d*Math.sin(n),M=-p*Math.sin(n),g=p*(h+Math.cos(n)),m=Math.cos(i),y=Math.sin(i);return{bodyId:s,pos:{x:u,y:f*y,z:-f*m},vel:{x:M,y:g*y,z:-g*m}}}function gy(s,t){if(s==="leo"){const a=Yt.earth,o=a.radiusM+45e4,r=Math.sqrt(a.mu/o);return{bodyId:"earth",pos:{x:o,y:0,z:0},vel:{x:0,y:0,z:-r}}}if(s==="earth-aerobrake")return br("earth",74e3,68e5,-.145,.14);if(s==="earth-descent"){const a=Yt.earth,o=Ee({x:-.28,y:.56,z:.78}),r=a.radiusM+3500,l=we(o,r),h=a.rotationRadS,c={x:h*l.z,y:0,z:-h*l.x},d=Ee(Ki({x:0,y:1,z:0},o)),p=Mn(c,Mn(we(o,-165),we(d,85)));return{bodyId:"earth",pos:l,vel:p}}if(s==="geo"){const a=Yt.earth,o=a.radiusM+22e5,r=a.radiusM+24e6,l=.5*(o+r),h=Math.sqrt(a.mu*(2/o-1/l));return{bodyId:"earth",pos:{x:o,y:0,z:0},vel:{x:0,y:h*.15,z:-h*.988}}}if(s==="lunar"){const a=Yt.moon,o=a.radiusM+22e4,r=Math.sqrt(a.mu/o);return{bodyId:"moon",pos:{x:o,y:0,z:0},vel:{x:0,y:0,z:-r}}}if(s==="lunar-skim"){const a=br("moon",3200,22e3,-.18,.14);return{bodyId:"moon",pos:{x:-a.pos.x,y:a.pos.y,z:-a.pos.z},vel:{x:-a.vel.x,y:a.vel.y,z:-a.vel.z}}}if(s==="lunar-landing"){const a=Yt.moon,o=Ee({x:-.78,y:.32,z:.54}),r=a.radiusM+1450,l=we(o,r),c=Ee(Ki({x:0,y:1,z:0},o)),d=Mn(we(o,-28),we(c,15));return{bodyId:"moon",pos:l,vel:d}}if(s==="mars"){const a=Yt.mars,o=a.radiusM+4e5,r=Math.sqrt(a.mu/o);return{bodyId:"mars",pos:{x:o,y:0,z:0},vel:{x:0,y:0,z:-r}}}if(s==="mars-aerocapture")return br("mars",42e3,24e6,-.17,.12);if(s==="mars-descent"){const a=Yt.mars,o=Ee({x:-.62,y:.22,z:.75}),r=a.radiusM+3200,l=we(o,r),h=a.rotationRadS,c={x:h*l.z,y:0,z:-h*l.x},d=Ee(Ki({x:0,y:1,z:0},o)),p=Mn(c,Mn(we(o,-145),we(d,75)));return{bodyId:"mars",pos:l,vel:p}}if(s==="jupiter"){const a=Yt.jupiter,o=a.radiusM+48e7,r=Math.sqrt(a.mu/o);return{bodyId:"jupiter",pos:{x:o,y:0,z:0},vel:{x:0,y:0,z:-r}}}const e=Yt.sun,n=1.2*Vi,i=Math.sqrt(e.mu/n);return{bodyId:"sun",pos:{x:n,y:0,z:0},vel:{x:0,y:0,z:-i}}}function yn(s,t=new P){return t.set(s.x,s.y,s.z)}function ys(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");return[e,n]}let Qa=null;function gi(s,t,e=!0){const n=s.load(t);return e&&(n.colorSpace=Ce),n.anisotropy=8,n.wrapS=Dn,n.wrapT=xi,n}function Ao(){if(Qa)return Qa;const[s,t]=ys(512,512);t.fillStyle="#d4dce6",t.fillRect(0,0,512,512);for(let E=0;E<512;E+=64)for(let N=0;N<512;N+=128){const R=205+(N*7+E*13)%18;t.fillStyle=`rgb(${R}, ${R+5}, ${R+12})`,t.fillRect(N+2,E+2,124,60)}t.strokeStyle="rgba(40, 55, 75, 0.45)",t.lineWidth=2;for(let E=0;E<=512;E+=64)t.beginPath(),t.moveTo(0,E),t.lineTo(512,E),t.stroke();for(let E=0;E<=512;E+=128)t.beginPath(),t.moveTo(E,0),t.lineTo(E,512),t.stroke();const e=new zn(s);e.wrapS=e.wrapT=Dn,e.colorSpace=Ce;const[n,i]=ys(512,512);i.fillStyle="#c89b2b",i.fillRect(0,0,512,512);for(let E=0;E<900;E++){const N=E*97%512,R=E*151%512,C=12+E%26,L=E%5*18;i.fillStyle=`rgba(${180+L}, ${130+L*.8}, ${30+L*.3}, 0.42)`,i.beginPath(),i.moveTo(N,R),i.lineTo(N+C,R+E%15-7),i.lineTo(N+C*.5,R+C*.8),i.closePath(),i.fill()}i.strokeStyle="rgba(95, 62, 10, 0.35)",i.lineWidth=2;for(let E=0;E<=512;E+=128)i.beginPath(),i.moveTo(0,E),i.lineTo(512,E),i.stroke();const a=new zn(n);a.wrapS=a.wrapT=Dn,a.colorSpace=Ce;const[o,r]=ys(512,512);r.fillStyle="#0c1f4a",r.fillRect(0,0,512,512);for(let E=0;E<512;E+=32)for(let N=0;N<512;N+=64)r.fillStyle=(N+E)%128===0?"#112c66":"#0d2557",r.fillRect(N+2,E+2,60,28),r.fillStyle="rgba(180, 210, 255, 0.28)",r.fillRect(N+2,E+15,60,1);r.strokeStyle="#9bb8e8",r.lineWidth=2;for(let E=0;E<=512;E+=64)r.beginPath(),r.moveTo(E,0),r.lineTo(E,512),r.stroke();const l=new zn(o);l.wrapS=l.wrapT=Dn,l.colorSpace=Ce;const[h,c]=ys(256,256);c.fillStyle="#333944",c.fillRect(0,0,256,256);for(let E=0;E<256;E+=8)c.fillStyle=E%16===0?"#454e5d":"#262b34",c.fillRect(0,E,256,5);c.fillStyle="#5c6678",c.fillRect(0,122,256,12);const d=new zn(h);d.wrapS=d.wrapT=Dn,d.colorSpace=Ce;const[p,u]=ys(256,64);u.fillStyle="#e5a823",u.fillRect(0,0,256,64),u.fillStyle="#1b1d21";for(let E=-64;E<320;E+=32)u.beginPath(),u.moveTo(E,0),u.lineTo(E+16,0),u.lineTo(E-8,64),u.lineTo(E-24,64),u.closePath(),u.fill();const f=new zn(p);f.wrapS=f.wrapT=Dn,f.colorSpace=Ce;const[M,g]=ys(256,256);g.fillStyle="#252a34",g.fillRect(0,0,256,256);for(let E=0;E<256;E+=32)for(let N=0;N<256;N+=32){const R=E/32%2===0?0:16,C=64+(N*5+E*9)%22;g.fillStyle=`rgb(${C}, ${C+4}, ${C+10})`,g.fillRect((N+R)%256+1,E+1,29,29),g.strokeStyle="rgba(255,255,255,0.06)",g.lineWidth=1,g.strokeRect((N+R)%256+2,E+2,27,27)}const m=new zn(M);m.wrapS=m.wrapT=Dn,m.colorSpace=Ce;const y=new nf,S=gi(y,"/textures/earth_day.jpg",!0),v=gi(y,"/textures/earth_clouds.png",!0),w=gi(y,"/textures/earth_normal.jpg",!1),A=gi(y,"/textures/earth_specular.jpg",!1),T=gi(y,"/textures/moon.jpg",!0),_=gi(y,"/textures/mars.jpg",!0),x=gi(y,"/textures/jupiter.jpg",!0),b=gi(y,"/textures/milkyway.jpg",!0);return Qa={hullPanel:e,goldFoil:a,solarCell:l,radiatorRibs:d,hazardStripe:f,tpsTiles:m,planetEarth:S,planetEarthClouds:v,planetEarthNormal:w,planetEarthSpecular:A,planetMoon:T,planetMars:_,planetJupiter:x,milkyWay:b},Qa}function vy(s,t=new kt){if(s<520)return t.setRGB(0,0,0);const e=Math.min(1,(s-520)/1400),n=Math.min(1,Math.pow(e,.52)*1.45),i=Math.min(1,Math.max(0,(e-.2)*1.18)**1.32),a=Math.min(1,Math.max(0,(e-.58)*1.9)**1.75);return t.setRGB(n,i,a)}function Vt(s){return new qn(s)}function yy(s,t){const e=Ao(),n=Yi(s),i=li[s.shieldMaterial]||li.polyethylene,a=new Zt,o=n.floors,r=n.heightM,l=n.diameterM/2,h=s.shieldingGcm2<=0?.03:Math.min(l*.24,Math.max(.06,n.shieldThicknessM*.72+.04)),c=Math.max(.9,l-h),d=t?Math.PI*.35:0,p=t?Math.PI*1.3:Math.PI*2,u=e.hullPanel.clone();u.needsUpdate=!0,u.repeat.set(Math.max(2,Math.round(n.diameterM*.9)),o);const f=new kt(i.colorHex),M=Vt({color:s.shieldingGcm2>2?f:14542319,map:u,metalness:s.shieldMaterial==="tungsten"?.72:.32,roughness:s.shieldMaterial==="regolith"?.85:.45,side:t?De:Wn}),g=new z(new mt(l,l,r-.12,40,1,t,d,p),M);if(a.add(g),t){const C=Vt({color:2503234,metalness:.45,roughness:.55,side:nn}),L=new z(new mt(c,c,r-.16,36,1,!0,d,p),C);a.add(L);const O=Vt({color:s.shieldingGcm2>0?i.colorHex:7833753,emissive:s.shieldingGcm2>0?new kt(i.colorHex).multiplyScalar(.18):0,metalness:.25,roughness:.6,side:De});for(const B of[d,d+p]){const G=new z(new ts(h,r-.14),O),X=(c+l)/2;G.position.set(Math.sin(B)*X,0,Math.cos(B)*X),G.rotation.y=B+Math.PI/2,a.add(G)}const H=new Fo(c,l,36,1,d,p);for(const B of[r/2-.06,-r/2+.06]){const G=new z(H,O);G.rotation.x=B>0?-Math.PI/2:Math.PI/2,G.rotation.z=Math.PI/2,G.position.y=B}}const m=Vt({color:9280432,metalness:.65,roughness:.35}),y=Vt({color:2765632,metalness:.7,roughness:.35}),S=Math.min(l*.68,2.3);for(const C of[1,-1]){const L=new z(new mt(l*.96,l*1.01,.22,36),m);L.position.y=C*(r/2-.11),a.add(L);const O=new z(new mt(S,S*1.06,.18,28),y);O.position.y=C*(r/2-.03),a.add(O)}const v=Vt({color:s.shieldingGcm2>=30?3885148:6057346,metalness:.7,roughness:.32}),w=Vt({color:16773072,emissive:16765578,emissiveIntensity:1.35,metalness:.1,roughness:.2}),A=Vt({color:1910066,metalness:.75,roughness:.3}),T=Math.max(6,Math.round(n.diameterM*1.5));for(let C=0;C<T;C++){const L=C/T*Math.PI*2;if(t&&(L<d||L>d+p))continue;const O=new z(new jt(.11,r-.3,.09+h*.18),v);O.position.set(Math.sin(L)*(l+.02),0,Math.cos(L)*(l+.02)),O.rotation.y=L,a.add(O)}const _=Vt({color:5596280,metalness:.5,roughness:.5}),x=Vt({color:9348286,metalness:.6,roughness:.35}),b=Vt({color:1977408,emissive:1732776,emissiveIntensity:.55,roughness:.35}),E=Vt({color:9085112,roughness:.65,metalness:.2}),N=Vt({color:3057757,emissive:1396523,emissiveIntensity:.4,roughness:.7});if(t){const C=Math.min(.68,c*.28),L=new z(new mt(C,C,r-.25,16),x);a.add(L)}const R=Math.max(4,Math.min(12,Math.round(n.diameterM*1.15)));for(let C=0;C<o;C++){const L=-r/2+C*ca,O=L+ca*.52,H=new z(new mt(l+.045,l+.045,.16,36,1,t,d,p),v);H.position.y=L+.08,a.add(H);for(let B=0;B<R;B++){const G=(B+.5)/R*Math.PI*2;if(t&&(G<d+.12||G>d+p-.12))continue;const X=new Zt,nt=new z(new jt(.68,.44,.1),A),dt=new z(new jt(.54,.3,.12),w);X.add(nt,dt),X.position.set(Math.sin(G)*(l+.01),O,Math.cos(G)*(l+.01)),X.rotation.y=G,a.add(X)}if(t){const B=new z(new mt(c-.03,c-.03,.14,32),_);B.position.y=L+.09,a.add(B);const G=new z(new Fe(Math.min(.75,c*.32),.04,8,24),w);G.rotation.x=Math.PI/2,G.position.y=L+ca-.25,a.add(G);const X=Math.max(3,Math.min(8,Math.round(c*1.4))),nt=c*.66;for(let dt=0;dt<X;dt++){const Mt=dt/X*Math.PI*2+C*.5;let k;C%3===1?(k=new z(new jt(.55,1.45,.45),N),k.position.set(Math.sin(Mt)*nt,L+.88,Math.cos(Mt)*nt)):C%3===2?(k=new z(new jt(.85,1.05,.5),b),k.position.set(Math.sin(Mt)*nt,L+.68,Math.cos(Mt)*nt)):(k=new z(new jt(.75,1.65,.55),E),k.position.set(Math.sin(Mt)*nt,L+.98,Math.cos(Mt)*nt)),k.rotation.y=Mt,a.add(k)}}}return a}const Eh=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  uniform float uTime;
  uniform float uNozzleR;
  uniform float uLength;
  uniform float uStartRad;
  uniform float uExpansion;
  uniform float uExpPower;
  uniform float uPinchAmp;
  uniform float uShockFreq;
  uniform float uTurbAmp;

  varying float vAlong;
  varying float vAngle;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    // Geometry spans y in [-1, 0], unit radius around Y axis
    float along = clamp(-position.y, 0.0, 1.0);
    vAlong = along;
    float ang = atan(position.z, position.x);
    vAngle = ang;

    // Physically driven supersonic expansion envelope + standing Prandtl-Meyer Mach wave pinch!
    float baseProfile = uStartRad + pow(along, uExpPower) * uExpansion;
    float wavePhase = along * uShockFreq * 6.2831853;
    float pinch = 1.0 - uPinchAmp * sin(wavePhase) * exp(-along * 1.45) * smoothstep(0.0, 0.06, along);
    float flutter = 1.0 + uTurbAmp * along * along * (
      sin(ang * 3.0 + along * 14.0 - uTime * 22.0) * 0.55 +
      cos(ang * 5.0 - along * 19.0 + uTime * 31.0) * 0.45
    );
    float r = max(0.06, uNozzleR * baseProfile * pinch * flutter);

    vec3 displaced = vec3(position.x * r, -along * uLength, position.z * r);

    // Approximate radial slope for accurate soft volumetric Fresnel shading
    float dr = uNozzleR * uExpPower * pow(max(0.002, along), max(0.1, uExpPower - 1.0)) * uExpansion;
    vec3 localNorm = normalize(vec3(position.x, dr / max(0.5, uLength), position.z));

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormalView = normalize(normalMatrix * localNorm);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`,Ah=`
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  uniform float uThrottle;
  uniform float uShockFreq;
  uniform float uShockIntensity;
  uniform float uFlowSpeed;
  uniform float uNoiseScale;
  uniform float uEdgeSoftness;
  uniform float uBrightness;
  uniform float uWaveAmp;
  uniform vec3 uCoreColor;
  uniform vec3 uMidColor;
  uniform vec3 uTailColor;

  varying float vAlong;
  varying float vAngle;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = p * 2.07 + vec2(3.1, 7.4);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    // Seamless cylindrical periodic coordinates so there is ZERO seam along azimuth!
    vec2 flowUv1 = vec2(cos(vAngle) * 1.45 + sin(vAngle) * 0.6, vAlong * uNoiseScale - uTime * uFlowSpeed);
    vec2 flowUv2 = vec2(sin(vAngle) * 2.1 - cos(vAngle) * 0.8, vAlong * (uNoiseScale * 1.75) - uTime * (uFlowSpeed * 1.38));
    float turb = fbm(flowUv1) * 0.62 + fbm(flowUv2) * 0.38;

    // Soft view-dependent volumetric Fresnel falloff (never hard cone walls!)
    float ndv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
    float fresnel = pow(clamp(ndv, 0.0, 1.0), uEdgeSoftness);

    // Smooth entry right at nozzle throat & organic turbulent tail dissolve
    float entryFade = smoothstep(0.0, 0.045, vAlong);
    float tailFade = pow(clamp(1.0 - vAlong, 0.0, 1.0), 1.35);
    float tailDissolve = smoothstep(0.0, 0.52, (1.0 - vAlong) + (turb - 0.5) * 0.36);

    // Standing Mach compression bright bands inside volumetric core at sea level / mid-atmosphere
    float shockBand = pow(max(0.0, sin(vAlong * uShockFreq * 3.14159265)), 6.0)
      * uShockIntensity * exp(-vAlong * 1.35) * pow(ndv, 1.4);

    // Traveling magnetic RF pulse rings (used by VASIMR!)
    float rfPulse = uWaveAmp > 0.01
      ? pow(max(0.0, sin((vAlong * 5.2 - uTime * (uFlowSpeed * 0.55)) * 3.14159265)), 4.0) * uWaveAmp
      : 0.0;

    // Multi-stop realistic combustion/plasma axial color ramp
    vec3 col = mix(uCoreColor, uMidColor, smoothstep(0.04, 0.36, vAlong));
    col = mix(col, uTailColor, smoothstep(0.32, 0.92, vAlong));
    col += vec3(1.0, 0.97, 0.92) * shockBand * 1.15;
    col += uCoreColor * rfPulse * 0.65;

    float flowMod = 0.72 + 0.54 * turb;
    float alpha = fresnel * entryFade * tailFade * tailDissolve * flowMod * uBrightness * (0.28 + 0.72 * uThrottle);
    alpha += shockBand * 0.62 * uThrottle;
    alpha += rfPulse * 0.24 * fresnel * tailFade * uThrottle;
    alpha = clamp(alpha, 0.0, 0.98);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(col * alpha, alpha);
    #include <logdepthbuf_fragment>
  }
`,My=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vLocalY;
  void main() {
    vLocalY = position.y;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`,xy=`
  precision mediump float;
  #include <logdepthbuf_pars_fragment>
  uniform vec3 uColor;
  uniform vec3 uCoreColor;
  uniform float uOpacity;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vLocalY;
  void main() {
    float ndv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
    float soft = pow(clamp(ndv, 0.0, 1.0), 1.35);
    float coreHot = smoothstep(0.85, 0.0, abs(vLocalY));
    vec3 col = mix(uColor, uCoreColor, coreHot * 0.75 + soft * 0.25);
    float alpha = soft * (0.35 + 0.65 * coreHot) * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col * alpha, alpha);
    #include <logdepthbuf_fragment>
  }
`,_y=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(1.0, -mvPos.z);
    gl_PointSize = clamp((aSize * 640.0) / dist, 2.0, 240.0);
    #include <logdepthbuf_vertex>
  }
`,by=`
  precision mediump float;
  #include <logdepthbuf_pars_fragment>
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    // Slightly elongated soft gaseous filament wisp (less polka-dot, more flowing exhaust!)
    vec2 q = vec2(p.x * 1.28, p.y * 0.88);
    float r2 = dot(q, q);
    if (r2 > 1.0) discard;
    float soft = exp(-r2 * 2.65) * (1.0 - r2);
    float alpha = soft * vAlpha;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(vColor * alpha, alpha);
    #include <logdepthbuf_fragment>
  }
`;function Th(){return{uTime:{value:0},uThrottle:{value:0},uNozzleR:{value:1},uLength:{value:16},uStartRad:{value:.88},uExpansion:{value:1},uExpPower:{value:1.2},uPinchAmp:{value:.12},uShockFreq:{value:5},uShockIntensity:{value:.6},uFlowSpeed:{value:4.5},uNoiseScale:{value:5},uEdgeSoftness:{value:1.6},uBrightness:{value:.8},uTurbAmp:{value:.06},uWaveAmp:{value:0},uCoreColor:{value:new kt(16777215)},uMidColor:{value:new kt(8965375)},uTailColor:{value:new kt(4491519)}}}let Sr=null,wr=null;function Sy(){if(!Sr){const s=new mt(1,1,1,32,48,!0);s.translate(0,-.5,0),Sr=s}return Sr}function wy(){if(!wr){const s=new _i(1,2);s.scale(.58,1,.58),wr=s}return wr}function $s(s,t,e,n){const i=s.engine,a=new Zt;a.position.y=t,a.visible=!1;const o=Sy(),r=Th(),l=Th(),h=new en({uniforms:r,vertexShader:Eh,fragmentShader:Ah,transparent:!0,blending:mn,depthWrite:!1,side:De}),c=new en({uniforms:l,vertexShader:Eh,fragmentShader:Ah,transparent:!0,blending:mn,depthWrite:!1,side:De}),d=[],p=[];if(i.engineClass==="ion")for(let L=0;L<4;L++){const O=L/4*Math.PI*2+Math.PI*.25,H=e*.52,B=new z(o,h);B.position.set(Math.cos(O)*H,0,Math.sin(O)*H),B.frustumCulled=!1;const G=new z(o,c);G.position.set(Math.cos(O)*H,0,Math.sin(O)*H),G.frustumCulled=!1,d.push(B),p.push(G),a.add(G,B)}else{const L=new z(o,h);L.frustumCulled=!1;const O=new z(o,c);O.frustumCulled=!1,d.push(L),p.push(O),a.add(O,L)}const u=new Zt;u.visible=!1;const f=new en({uniforms:{uColor:{value:new kt(10414335)},uCoreColor:{value:new kt(16777215)},uOpacity:{value:0}},vertexShader:My,fragmentShader:xy,transparent:!0,blending:mn,depthWrite:!1,side:Wn}),M=[],g=wy();for(let L=0;L<6;L++){const O=new z(g,f);O.frustumCulled=!1,u.add(O),M.push(O)}a.add(u);const m=i.engineClass==="gas-ntr"?720:i.engineClass==="chemical"?680:i.engineClass==="solid-ntr"?560:i.engineClass==="vasimr"?540:380,y=new Float32Array(m*3),S=new Float32Array(m*3),v=new Float32Array(m),w=new Float32Array(m),A=new Float32Array(m),T=new Float32Array(m*3);for(let L=0;L<m;L++)A[L]=L/m,T[L*3]=Math.random(),T[L*3+1]=Math.random()*Math.PI*2,T[L*3+2]=Math.random(),v[L]=1,w[L]=0;const _=new _e;_.setAttribute("position",new Be(y,3)),_.setAttribute("aColor",new Be(S,3)),_.setAttribute("aSize",new Be(v,1)),_.setAttribute("aAlpha",new Be(w,1));const x=new en({vertexShader:_y,fragmentShader:by,transparent:!0,blending:mn,depthWrite:!1}),b=new mp(_,x);b.frustumCulled=!1;const E=i.engineClass==="chemical"?16770232:i.engineClass==="gas-ntr"?10287871:i.engineClass==="vasimr"?15249663:i.engineClass==="ion"?5436159:15137023,N=new z(new Ae(e*.78,16,12),new Se({color:E,transparent:!0,opacity:.85,blending:mn,depthWrite:!1}));N.scale.set(1,.42,1),N.position.y=-.14;const R=i.engineClass==="chemical"?16757867:i.engineClass==="gas-ntr"?5108991:i.engineClass==="vasimr"?12084991:i.engineClass==="ion"?2810111:10281727,C=new gd(R,0,i.engineClass==="gas-ntr"?68:48);return C.position.y=-2.6,a.add(b,N,C),{group:a,engineClass:i.engineClass,coreMeshes:d,outerMeshes:p,coreUniforms:r,outerUniforms:l,shockGroup:u,shockMeshes:M,shockMat:f,points:b,positions:y,colors:S,sizes:v,alphas:w,ages:A,seeds:T,particleCount:m,nozzleR:e,throatGlow:N,light:C,defId:s.id,uid:n}}function mo(s,t,e){const n=Ao(),i=new Zt,a=[],o=[],r=[],l=[],h=[],c=[],d=s.diameter/2,p=s.height,u=Vt({color:14476526,map:n.hullPanel,metalness:.35,roughness:.42}),f=Vt({color:2831168,metalness:.78,roughness:.32}),M=Vt({color:7964313,metalness:.72,roughness:.36}),g=Vt({color:15120702,map:n.goldFoil,metalness:.82,roughness:.28}),m=Vt({color:13204293,metalness:.85,roughness:.25});switch(s.meshStyle){case"custom-habitat":{const y=yy(t.habConfig??We,e);i.add(y);break}case"command-bridge":{const y=p*.65,S=-p*.175,v=d*.72,w=d,A=new z(new mt(v,w,y,32),u);A.position.y=S,i.add(A);const T=p*.35,_=p*.325,x=d*.34,b=d*.72,E=new z(new mt(x,b,T,32),f);E.position.y=_,i.add(E);const N=new z(new Fe(v+.015,.045,10,32),M);N.rotation.x=Math.PI/2,N.position.y=S+y/2,i.add(N);const R=new z(new Fe(x*.92,.075,10,28),M);R.rotation.x=Math.PI/2,R.position.y=p*.5-.02,i.add(R);const C=Vt({color:7529215,emissive:3127551,emissiveIntensity:1.15,metalness:.2,roughness:.12}),L=Vt({color:1910066,metalness:.8,roughness:.3}),O=Math.atan2(w-v,y),H=-.32,B=(H-(S-y/2))/y,G=w*(1-B)+v*B;for(let rt=0;rt<6;rt++){const pt=rt/6*Math.PI*2,ot=new Zt;ot.rotation.y=pt;const ft=new Zt;ft.position.set(0,H,G-.032),ft.rotation.x=-O;const At=new z(new jt(.56,.29,.14),L);At.position.z=-.02;const U=new z(new jt(.46,.19,.04),C);U.position.z=.036,ft.add(At,U),ot.add(ft),i.add(ot)}const X=Math.atan2(b-x,T),nt=_-.04,dt=(nt-(_-T/2))/T,Mt=b*(1-dt)+x*dt,k=new Zt;k.position.set(Mt-.05,nt,0),k.rotation.z=X*.65;const V=new z(new mt(.16,.22,.22,16),M);V.rotation.z=Math.PI/2,V.position.x=.04,k.add(V);const Y=.64,Z=new z(new mt(.045,.06,Y,10),M);Z.rotation.z=Math.PI/2,Z.position.x=.08+Y/2,k.add(Z);const gt=.08+Y,yt=new z(new Ae(.085,12,10),f);yt.position.set(gt,0,0),k.add(yt);const St=new Zt;St.position.set(gt,0,0),St.rotation.z=-.35;const It=[];for(let rt=0;rt<=10;rt++){const pt=rt/10,ot=pt*.44,ft=pt*pt*.14;It.push(new ut(ot,ft))}const j=new bo(It,24),J=new z(j,Vt({color:14476526,metalness:.48,roughness:.32,side:De}));J.rotation.z=-Math.PI/2,J.position.x=.04,St.add(J);const F=new z(new mt(.022,.03,.26,8),f);F.rotation.z=Math.PI/2,F.position.x=.17;const ct=new z(new mt(.045,.025,.08,10),m);ct.rotation.z=Math.PI/2,ct.position.x=.31,St.add(F,ct),k.add(St),i.add(k);break}case"docking-hub":{const y=new z(new mt(d*.88,d*.88,p,24),u);i.add(y);for(let S=0;S<4;S++){const v=S*Math.PI/2,w=new z(new mt(.72,.82,.55,18),f);w.rotation.z=Math.PI/2,w.rotation.y=v,w.position.set(Math.cos(v)*(d*.92),0,Math.sin(v)*(d*.92)),i.add(w)}for(const S of[1,-1]){const v=new z(new mt(d*.96,d*.96,.2,24),M);v.position.y=S*(p/2-.1),i.add(v)}break}case"tank-lh2":{const y=p*.68,S=new z(new mt(d,d,y,32),g);i.add(S);for(const v of[1,-1]){const w=new z(new Ae(d,28,14,0,Math.PI*2,v>0?0:Math.PI/2,Math.PI/2),g);w.scale.y=p*.16/d,w.position.y=v*(y/2),i.add(w);const A=new z(new mt(d*.85,d*.98,p*.16,24,1,!0),u);A.position.y=v*(p/2-p*.08),v<0&&(A.rotation.x=Math.PI),i.add(A)}for(let v=-1;v<=1;v++){const w=new z(new Fe(d+.03,.06,8,32),f);w.rotation.x=Math.PI/2,w.position.y=v*(y*.35),i.add(w)}for(let v=0;v<2;v++){const w=new z(new mt(.11,.11,p*.92,10),M);w.position.set(v===0?d+.08:-(d+.08),0,0),i.add(w)}break}case"tank-methalox":{const y=Vt({color:13358562,map:n.hullPanel,metalness:.78,roughness:.26}),S=new z(new mt(d,d,p-.3,36),y);i.add(S);for(const w of[1,-1]){const A=new z(new mt(d*.95,d*1.02,.22,32),f);A.position.y=w*(p/2-.11),i.add(A)}const v=new z(new mt(d+.02,d+.02,.36,32),Vt({color:15240485,roughness:.4,metalness:.2}));v.position.y=p*.24,i.add(v);break}case"tank-argon":{const y=Vt({color:12371932,map:n.hullPanel,metalness:.55,roughness:.35}),S=new z(new mt(d*.94,d*.94,p-.35,28),y);i.add(S);const v=new z(new mt(d*.95,d*.95,.34,28),Vt({color:8150271,emissive:2890352,emissiveIntensity:.35,roughness:.4}));i.add(v);for(const w of[1,-1]){const A=new z(new mt(d*.84,d*.96,.22,24),f);A.position.y=w*(p/2-.11),i.add(A)}break}case"tank-xenon":{const y=M;for(const v of[1,-1]){const w=new z(new mt(d*.92,d*.92,.22,24),f);w.position.y=v*(p/2-.11),i.add(w)}const S=Vt({color:4116384,metalness:.55,roughness:.3});for(let v=0;v<6;v++){const w=v/6*Math.PI*2,A=new z(new Ae(d*.42,18,14),S);A.position.set(Math.cos(w)*d*.54,0,Math.sin(w)*d*.54),i.add(A);const T=new z(new mt(.06,.06,p-.2,8),y);T.position.set(Math.cos(w+.52)*d*.88,0,Math.sin(w+.52)*d*.88),i.add(T)}break}case"engine-solid-ntr":{const y=new z(new mt(d*.85,d*.65,p*.18,24),f);y.position.y=p*.41,i.add(y);const S=new z(new mt(d*.52,d*.48,p*.38,24),Vt({color:4937062,metalness:.8,roughness:.32}));S.position.y=p*.14,i.add(S);const v=new z(new mt(d*.54,d*.54,.26,24),Vt({map:n.hazardStripe,roughness:.45,metalness:.2}));v.position.y=p*.26,i.add(v);for(let _=0;_<8;_++){const x=_/8*Math.PI*2,b=new z(new mt(.11,.11,p*.32,10),M);b.position.set(Math.cos(x)*d*.56,p*.14,Math.sin(x)*d*.56),i.add(b)}const w=new z(new mt(d*.24,d*.72,p*.46,28,1,!0),Vt({color:2501171,metalness:.85,roughness:.35,side:De}));w.position.y=-p*.27,i.add(w);const A=new z(new Wl(d*.25,20),Vt({color:9099519,emissive:4174591,emissiveIntensity:1.2,side:De}));A.rotation.x=Math.PI/2,A.position.y=-p*.05,i.add(A);const T=$s(s,-p*.5,d*.68,t.uid);i.add(T.group),r.push(T);break}case"engine-gas-ntr":{const y=new z(new mt(d*.9,d*.78,p*.15,28),f);y.position.y=p*.425,i.add(y);const S=Vt({color:11467007,emissive:3992831,emissiveIntensity:1.9,roughness:.15,metalness:.1}),v=new z(new mt(d*.26,d*.26,p*.38,18),S);v.position.y=p*.15,i.add(v);for(let T=0;T<6;T++){const _=T/6*Math.PI*2,x=new z(new mt(d*.18,d*.18,p*.36,14),S);x.position.set(Math.cos(_)*d*.48,p*.15,Math.sin(_)*d*.48),i.add(x);const b=new z(new jt(.24,p*.44,.38),M);b.position.set(Math.cos(_+Math.PI/6)*d*.74,p*.15,Math.sin(_+Math.PI/6)*d*.74),b.rotation.y=-(_+Math.PI/6),i.add(b)}for(const T of[p*.34,p*.15,-p*.04]){const _=new z(new Fe(d*.76,.16,10,32),f);_.rotation.x=Math.PI/2,_.position.y=T,i.add(_)}const w=new z(new mt(d*.4,d*.95,p*.46,32,1,!0),Vt({color:3489101,metalness:.85,roughness:.28,side:De}));w.position.y=-p*.27,i.add(w);const A=$s(s,-p*.5,d*.88,t.uid);i.add(A.group),r.push(A);break}case"engine-vasimr":{const y=new z(new mt(d*.78,d*.6,p*.16,20),f);y.position.y=p*.42,i.add(y);const S=Vt({color:12753407,emissive:9391615,emissiveIntensity:1.55,roughness:.2}),v=new z(new mt(d*.26,d*.34,p*.72,20),S);v.position.y=-p*.02,i.add(v);const w=[p*.2,-p*.04,-p*.32],A=[d*.56,d*.68,d*.76];w.forEach((_,x)=>{const b=new z(new Fe(A[x],.16,12,28),m);b.rotation.x=Math.PI/2,b.position.y=_,i.add(b);const E=new z(new mt(A[x]+.12,A[x]+.12,.2,24,1,!0),M);E.position.y=_,i.add(E)});for(let _=0;_<4;_++){const x=_*Math.PI/2,b=new z(new mt(.07,.07,p*.78,8),f);b.position.set(Math.cos(x)*d*.74,-p*.04,Math.sin(x)*d*.74),i.add(b)}const T=$s(s,-p*.48,d*.52,t.uid);i.add(T.group),r.push(T);break}case"engine-ion":{const y=new z(new mt(d*.85,d*.85,p*.35,24),f);y.position.y=p*.32,i.add(y);const S=Vt({color:6484223,emissive:1755391,emissiveIntensity:1.7,roughness:.2});for(let w=0;w<4;w++){const A=w*Math.PI/2+Math.PI/4,T=new z(new mt(d*.34,d*.36,p*.48,20),M);T.position.set(Math.cos(A)*d*.46,-p*.08,Math.sin(A)*d*.46),i.add(T);const _=new z(new Fe(d*.24,.07,10,22),S);_.rotation.x=Math.PI/2,_.position.set(Math.cos(A)*d*.46,-p*.33,Math.sin(A)*d*.46),i.add(_)}const v=$s(s,-p*.38,d*.72,t.uid);i.add(v.group),r.push(v);break}case"engine-methalox":{const y=new z(new mt(d*.62,d*.45,p*.28,20),M);y.position.y=p*.36,i.add(y);for(let w=0;w<4;w++){const A=w*Math.PI/2,T=new z(new mt(.22,.22,p*.22,12),f);T.position.set(Math.cos(A)*d*.5,p*.32,Math.sin(A)*d*.5),i.add(T)}const S=new z(new mt(d*.26,d*.94,p*.72,34,1,!0),Vt({color:3883599,metalness:.88,roughness:.28,side:De}));S.position.y=-p*.14,i.add(S);for(const w of[-.02,-.22,-.42]){const A=(.22-w)/.72,T=d*(.26+A*.68),_=new z(new Fe(T,.05,8,32),M);_.rotation.x=Math.PI/2,_.position.y=p*w,i.add(_)}const v=$s(s,-p*.5,d*.9,t.uid);i.add(v.group),r.push(v);break}case"solar-wing":{const y=new z(new mt(.28,.34,.55,14),f);y.rotation.z=Math.PI/2,y.position.x=.25,i.add(y);const S=new Zt;S.position.x=.55,i.add(S),l.push(S);const v=13.5,w=3.2,A=new z(new mt(.08,.08,v,10),M);A.rotation.z=Math.PI/2,A.position.x=v/2,S.add(A);const T=n.solarCell.clone();T.needsUpdate=!0,T.repeat.set(5,2);const _=Vt({map:T,color:2774184,metalness:.68,roughness:.22});for(const x of[-w*.54,w*.54]){const b=new z(new jt(v-.6,.04,w*.92),_);b.position.set(v/2+.2,0,x),S.add(b)}break}case"rtg-pod":{const y=new z(new mt(.08,.1,2.2,10),M);y.rotation.z=Math.PI/2,y.position.x=1.1,i.add(y);const S=Vt({color:3159616,emissive:5576710,emissiveIntensity:.55,metalness:.72,roughness:.4}),v=new z(new mt(.28,.28,1.5,14),S);v.rotation.z=Math.PI/2,v.position.x=2.6,i.add(v);for(let w=0;w<8;w++){const A=w/8*Math.PI*2,T=new z(new jt(1.35,.04,.36),S);T.position.set(2.6,Math.sin(A)*.35,Math.cos(A)*.35),T.rotation.x=-A,i.add(T)}break}case"reactor-mw":case"reactor-giga":{const y=s.meshStyle==="reactor-giga",S=Vt({color:y?3884116:5397872,metalness:.82,roughness:.28}),v=new z(new mt(d*.72,d*.76,p*.78,24),S);i.add(v);for(const _ of[1,-1]){const x=new z(new mt(d*.88,d*.88,p*.12,24),f);x.position.y=_*(p/2-p*.06),i.add(x)}const w=new z(new mt(d*.79,d*.79,.32,24),Vt({map:n.hazardStripe,roughness:.4,metalness:.2}));w.position.y=p*.28,i.add(w);const A=Vt({color:y?16756290:5233151,emissive:y?16739098:1877247,emissiveIntensity:1.4}),T=y?8:6;for(let _=0;_<T;_++){const x=_/T*Math.PI*2,b=new z(new mt(.18,.18,p*.65,10),M);b.position.set(Math.cos(x)*d*.86,0,Math.sin(x)*d*.86),i.add(b);const E=new z(new jt(.12,p*.45,.08),A);E.position.set(Math.cos(x+Math.PI/T)*d*.74,-.1,Math.sin(x+Math.PI/T)*d*.74),E.rotation.y=-(x+Math.PI/T),i.add(E)}break}case"battery-ring":{const y=new z(new mt(d,d,p,28),f);i.add(y);const S=Vt({color:3525119,emissive:945052,emissiveIntensity:.7,metalness:.4,roughness:.3});for(let v=0;v<10;v++){const w=v/10*Math.PI*2,A=new z(new jt(.55,p*.56,.15),S);A.position.set(Math.sin(w)*d,0,Math.cos(w)*d),A.rotation.y=w,i.add(A)}break}case"rad-compact":case"rad-med":case"rad-large":{const y=s.meshStyle==="rad-large",S=s.meshStyle==="rad-med",v=y?15.5:S?10.5:5.4,w=y?4.4:S?3:1.7,A=n.radiatorRibs.clone();A.needsUpdate=!0,A.repeat.set(y?6:4,y?3:2);const T=Vt({color:y?3356738:S?4542045:12109270,map:A,emissive:new kt(0),emissiveIntensity:1,metalness:.58,roughness:.48});a.push(T);const _=new z(new mt(.28,.34,.7,12),f);_.rotation.z=Math.PI/2,_.position.x=.35,i.add(_);const x=new z(new mt(.11,.11,v+.6,10),M);x.rotation.z=Math.PI/2,x.position.x=v/2+.4,i.add(x);const b=y?4:S?3:2,E=(v-.5)/b;for(let N=0;N<b;N++){const R=.8+(N+.5)*E,C=new z(new jt(E-.14,w,.065),T);C.position.set(R,0,0),i.add(C);const L=new z(new jt(.1,w+.15,.12),f);L.position.set(R+E*.5-.05,0,0),i.add(L)}break}case"aerobrake-shield":{const y=n.tpsTiles.clone();y.needsUpdate=!0,y.repeat.set(8,3);const S=Vt({color:14476528,map:y,emissive:new kt(0),emissiveIntensity:1,metalness:.24,roughness:.54});o.push(S);const v=-p*.34,w=-p*.22,A=-p*.11,T=d*.985,_=d*.54,x=p*.24,b=x-A,E=T-_,N=Math.atan2(b,E),R=_/Math.sin(N),C=x-R*Math.cos(N),L=C+R,O=[new ut(d*.36,-p*.44),new ut(d*.84,-p*.39),new ut(d*.96,v),new ut(d*1,w),new ut(T,A),new ut(T+(_-T)*.33,A+b*.33),new ut(T+(_-T)*.67,A+b*.67),new ut(_,x)],H=10;for(let Y=1;Y<=H;Y++){const Z=N*(1-Y/H);O.push(new ut(Y===H?0:R*Math.sin(Z),C+R*Math.cos(Z)))}const B=new z(new bo(O,44),S);i.add(B);const G=new z(new Fe(d*.24,.045,8,28),f);G.rotation.x=Math.PI/2;const X=Math.asin(Math.min(.95,d*.24/R));G.position.y=C+R*Math.cos(X)-.01,i.add(G);for(const Y of[.28,.64]){const Z=T+(_-T)*Y,gt=A+b*Y,yt=new z(new Fe(Z,.055,8,40),S);yt.rotation.x=Math.PI/2,yt.position.y=gt-.02,i.add(yt)}const nt=new z(new Fe(d*.992,.105,10,44),g);nt.rotation.x=Math.PI/2,nt.position.y=w,i.add(nt);const dt=p*.28,Mt=new z(new mt(d*.44,d*.42,dt,28),f);Mt.position.y=-p*.5+dt*.5,i.add(Mt);const k=new z(new mt(d*.46,d*.44,.14,28),M);k.position.y=-p*.5+.07,i.add(k);const V=new P(0,1,0);for(let Y=0;Y<8;Y++){const Z=Y/8*Math.PI*2,gt=Math.cos(Z),yt=Math.sin(Z),St=new P(gt*d*.41,-p*.43,yt*d*.41),j=new P(gt*d*.91,-p*.35,yt*d*.91).clone().sub(St),J=new z(new jt(.14,j.length(),.16),M);J.position.copy(St).addScaledVector(j,.5),J.quaternion.setFromUnitVectors(V,j.normalize()),i.add(J)}L<0&&(i.position.y=0);break}case"shadow-shield":case"shadow-shield-heavy":{const y=s.meshStyle==="shadow-shield-heavy",S=Vt({color:y?3948877:5528942,metalness:.86,roughness:.3}),v=new z(new mt(d*1.08,d*.76,p*.72,32),S);v.position.y=p*.08,i.add(v);const w=new z(new mt(d*.88,d*.84,p*.28,32),Vt({color:10135738,metalness:.45,roughness:.45}));w.position.y=-p*.36,i.add(w);const A=new z(new mt(d*1.095,d*1.05,.24,32),Vt({map:n.hazardStripe,roughness:.4,metalness:.2}));A.position.y=p*.32,i.add(A);break}case"truss-long":case"truss-short":{const y=d*.72,S=s.meshStyle==="truss-long"?6:3,v=p/S;for(const x of[1,-1]){const b=new z(new mt(d,d,.22,20),f);b.position.y=x*(p/2-.11),i.add(b)}const w=[[y,y],[-y,y],[-y,-y],[y,-y]];for(const[x,b]of w){const E=new z(new mt(.1,.1,p-.2,8),M);E.position.set(x,0,b),i.add(E)}const A=new z(new mt(.18,.18,p-.2,12),m);i.add(A);const T=Math.hypot(y*2,v),_=Math.atan2(y*2,v);for(let x=0;x<S;x++){const b=-p/2+x*v,E=b+v/2;for(let N=0;N<4;N++){const[R,C]=w[N],[L,O]=w[(N+1)%4],H=(R+L)/2,B=(C+O)/2,G=Math.atan2(L-R,O-C);if(x>0){const nt=new z(new mt(.055,.055,y*2,6),f);nt.position.set(H,b,B),nt.rotation.order="YXZ",nt.rotation.y=G,nt.rotation.x=Math.PI/2,i.add(nt)}const X=new z(new mt(.045,.045,T,6),f);X.position.set(H,E,B),X.rotation.order="YXZ",X.rotation.y=G,X.rotation.x=x%2===0?_:-_,i.add(X)}}break}case"adapter":{const y=new z(new mt(d*1.18,d*.9,p,32),u);i.add(y);for(const S of[1,-1]){const v=S>0?d*1.18:d*.9,w=new z(new mt(v,v,.16,32),f);w.position.y=S*(p/2-.08),i.add(w)}break}case"rcs-quad":{const y=new z(new jt(.45,.52,.45),u);y.position.x=.22,i.add(y);const S=[[0,.35,0,0,0],[0,-.35,0,Math.PI,0],[0,0,.35,Math.PI/2,0],[0,0,-.35,-Math.PI/2,0]];for(const[v,w,A,T,_]of S){const x=new z(new Vl(.09,.22,10,1,!0),f);x.position.set(.32+v,w,A),x.rotation.set(T,0,_),i.add(x)}break}case"landing-leg":{const y=Vt({color:15134197,metalness:.94,roughness:.14}),S=Vt({color:2238514,metalness:.55,roughness:.42}),v=Vt({map:n.hazardStripe,roughness:.45,metalness:.2}),w=new z(new jt(.46,2.35,.62),u);w.position.set(.18,.15,0),i.add(w);const A=new z(new mt(.18,.32,.55,12),f);A.position.set(.18,1.55,0),i.add(A);const T=new z(new mt(.16,.16,.56,12),M);T.rotation.x=Math.PI/2,T.position.set(.38,-.82,0),i.add(T);const _=new Zt;_.position.set(.38,-.82,0),i.add(_);const x=new z(new mt(.16,.13,3,14),S);x.position.y=-1.5,_.add(x);const b=new z(new mt(.175,.175,.24,14),v);b.position.y=-2.78,_.add(b);const E=new Zt;E.position.y=-2.7,_.add(E);const N=new z(new mt(.085,.085,2.75,12),y);N.position.y=-1.25,E.add(N);const R=new Zt;R.position.y=-2.62,E.add(R);const C=new z(new Ae(.14,12,10),M);R.add(C);const L=new z(new mt(.42,.68,.2,20),f);L.position.y=-.14,R.add(L);const O=new z(new mt(.68,.72,.08,20),M);O.position.y=-.26,R.add(O);const H=new Ne;H.position.set(0,-.31,0),R.add(H);const B=new z(new mt(.055,.055,1,8),M);i.add(B);const G={upperPivot:_,pistonGroup:E,footpadPivot:R,braceStrut:B,footpadTip:H,uid:t.uid,compressionM:0};go(G,1),h.push(G);break}case"parachute":{const y=Vt({color:15133940,map:n.hullPanel,metalness:.3,roughness:.44}),S=Vt({color:15226918,metalness:.18,roughness:.48}),v=new z(new jt(.42,1.05,.58),y);v.position.set(.18,0,0),i.add(v);const w=new z(new mt(.14,.28,.32,14),S);w.position.set(.18,.68,0),i.add(w);const A=new z(new mt(.28,.16,.24,14),f);A.position.set(.18,-.64,0),i.add(A);const T=new Zt;T.position.set(.32,.55,0),T.visible=!1,T.userData.skipPaint=!0,i.add(T);const _=new Zt;T.add(_);const x=new Zt;T.add(x);const b=Vt({color:14212840,roughness:.7,metalness:.15}),E=Vt({color:15883044,roughness:.72,metalness:.05,side:De}),N=Vt({color:16054268,roughness:.72,metalness:.05,side:De}),R=14,C=5.6;for(let O=0;O<8;O++){const H=O/8*Math.PI*2,B=new P(Math.cos(H)*C*.94,R,Math.sin(H)*C*.94),G=B.length(),X=new z(new mt(.032,.032,G,6),b);X.position.copy(B).multiplyScalar(.5),X.quaternion.setFromUnitVectors(new P(0,1,0),B.clone().normalize()),_.add(X)}for(let O=0;O<8;O++){const H=O/8*Math.PI*2,B=Math.PI*2/8+.01,G=new z(new Ae(C,6,10,H,B,.22,Math.PI*.44),O%2===0?E:N);G.scale.y=.72,G.position.y=R-.35,x.add(G)}const L=new z(new Fe(C*.96,.08,8,28),f);L.rotation.x=Math.PI/2,L.position.y=R-.1,x.add(L),c.push({canopyPivot:T,riserGroup:_,canopyGroup:x,uid:t.uid,deployState:"stowed",deployFrac:0});break}case"aero-wing-delta":case"aero-wing-fin":{const y=s.meshStyle==="aero-wing-delta",S=y?11.4:6.6,v=y?8.6:5.2,w=y?2.1:1.7,A=y?5.2:2.9,T=y?.36:.24,_=n.tpsTiles.clone();_.needsUpdate=!0,_.repeat.set(y?5:3,y?4:3);const x=Vt({color:13950440,map:_,emissive:new kt(0),emissiveIntensity:1,metalness:.24,roughness:.56});o.push(x);const b=Vt({color:2501686,metalness:.45,roughness:.52});b.userData.skipPaint=!0;const E=v*.5,N=-v*.5,R=E-A,C=R-w,L=new Xl;L.moveTo(0,E),L.lineTo(S,R),L.lineTo(S,C),L.lineTo(0,N),L.closePath();const O=new ql(L,{depth:T,bevelEnabled:!0,bevelThickness:T*.28,bevelSize:.14,bevelSegments:2});O.translate(0,0,-T*.5);const H=new z(O,u);i.add(H);const B=new $l(L),G=new z(B,x);G.position.z=T*.5+T*.29,G.userData.skipPaint=!0,i.add(G);const X=new P(0,E,0),dt=new P(S,R,0).clone().sub(X),Mt=new z(new mt(T*.52,T*.44,dt.length()+.12,12),b);Mt.position.copy(X).addScaledVector(dt,.5),Mt.quaternion.setFromUnitVectors(new P(0,1,0),dt.clone().normalize()),i.add(Mt);const k=new z(new jt(.45,v*.94,T*1.45),f);k.position.set(.14,0,0),i.add(k);const V=new P(.55,N-.12,0),Z=new P(S*.92,C-.1,0).clone().sub(V),gt=new z(new jt(.28,Z.length(),T*.65),M);if(gt.position.copy(V).addScaledVector(Z,.5),gt.quaternion.setFromUnitVectors(new P(0,1,0),Z.clone().normalize()),i.add(gt),y){const yt=new z(new jt(.18,w*1.05,T*1.1),b);yt.position.set(S,(R+C)*.5,0),i.add(yt)}break}default:{const y=new z(new mt(d,d,p,24),u);i.add(y)}}return t.paintScheme&&t.paintScheme!=="default"&&Ey(i,t.paintScheme,a,o,n),{group:i,radiatorMaterials:a,tpsMaterials:o,plumeGroups:r,solarPivots:l,landingLegs:h,parachutes:c}}function Ey(s,t,e,n,i){const a=Ai[t];if(!a)return;const o=new Set([...e,...n]),r=new Set,l=(h,c)=>{const d=c||!!h.userData.skipPaint;if(!d&&h.isMesh){const p=h,u=p.material;if(u instanceof qn&&!o.has(u)&&!u.userData.skipPaint){const f=u.emissiveIntensity>.35&&u.emissive.r+u.emissive.g+u.emissive.b>.25,M=u.map===i.solarCell||u.map===i.hazardStripe||u.map===i.tpsTiles;if(!f&&!M){const g=r.has(u)?u:u.clone();r.has(u)||(p.material=g,r.add(g)),g.color.r*.3+g.color.g*.59+g.color.b*.11>.16?(g.color.setHex(a.hullHex),g.metalness=a.metalness,g.roughness=a.roughness,t==="gold-mli"&&(g.map=i.goldFoil)):g.color.setHex(a.accentHex),g.needsUpdate=!0}}}for(const p of h.children)l(p,d)};l(s,!1)}function go(s,t){const e=Math.max(0,Math.min(1,t)),n=e*e*(3-2*e),i=3.04*(1-n)+.58*n;s.upperPivot.rotation.z=i;const a=Math.max(0,Math.min(1.15,s.compressionM));s.pistonGroup.position.y=-(.45+2.3*n)+a,s.footpadPivot.rotation.z=-i*n;const o=new P(.36,1.08,0),r=2.05,h=new P(.38+Math.sin(i)*r,-.82-Math.cos(i)*r,0).clone().sub(o),c=Math.max(.1,h.length());s.braceStrut.position.copy(o).addScaledVector(h,.5),s.braceStrut.scale.set(1,c,1),s.braceStrut.quaternion.setFromUnitVectors(new P(0,1,0),h.normalize())}function Ay(s){return s-Math.floor(s)}function ve(s,t,e){const n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453123;return Ay(n)}function Rd(s,t,e){return[ve(s,t,e),ve(s+19.19,t+47.31,e+11.73),ve(s+73.13,t+7.91,e+91.57)]}function Er(s){return s*s*(3-2*s)}function fn(s){const t=Math.max(0,Math.min(1,s));return t*t*(3-2*t)}function na(s,t,e){return s>=t?0:s<=e?1:fn((t-s)/(t-e))}function tc(s,t,e){const n=Math.floor(s),i=Math.floor(t),a=Math.floor(e),o=Er(s-n),r=Er(t-i),l=Er(e-a),h=ve(n,i,a),c=ve(n+1,i,a),d=ve(n,i+1,a),p=ve(n+1,i+1,a),u=ve(n,i,a+1),f=ve(n+1,i,a+1),M=ve(n,i+1,a+1),g=ve(n+1,i+1,a+1),m=h+(c-h)*o,y=d+(p-d)*o,S=u+(f-u)*o,v=M+(g-M)*o,w=m+(y-m)*r,A=S+(v-S)*r;return w+(A-w)*l}function Le(s,t,e,n=4){let i=0,a=.5,o=1,r=0;for(let l=0;l<n;l++)i+=(tc(s*o,t*o,e*o)*2-1)*a,r+=a,o*=2.08,a*=.5;return i/r}function Ni(s,t,e,n=4){let i=0,a=.5,o=1,r=0;for(let l=0;l<n;l++){const h=1-Math.abs(tc(s*o,t*o,e*o)*2-1);i+=h*h*a,r+=a,o*=2.12,a*=.48}return i/r}function Ys(s,t,e,n=.28){const i=Math.floor(s),a=Math.floor(t),o=Math.floor(e);let r=0;for(let l=-1;l<=1;l++){const h=i+l;for(let c=-1;c<=1;c++){const d=a+c;for(let p=-1;p<=1;p++){const u=o+p,[f,M,g]=Rd(h,d,u);if(f>.56)continue;const m=h+.1+f*.8,y=s-m;if(y>.72||y<-.72)continue;const S=d+.1+M*.8,v=t-S;if(v>.72||v<-.72)continue;const w=u+.1+g*.8,A=e-w;if(A>.72||A<-.72)continue;const T=.2+M*.28,x=Math.hypot(y,v,A)/T;if(!(x>=1.38))if(x<.86){const b=x/.86,E=b*b-1,N=Math.max(-.78,E),R=x<.22?.14*Math.cos(x/.22*Math.PI*.5):0;r+=N+R}else{const b=(x-.86)/.5199999999999999,E=Math.sin(b*Math.PI)*(1-b*.65)*n;r+=E}}}}return r}function To(s){return s==="moon"||s==="mars"||s==="earth"}function Tl(s,t,e,n){const i=Math.cos(-n),a=Math.sin(-n);return[s*i+e*a,t,-s*a+e*i]}const Oo={};let Pl=0,Ph=!1;function Ar(s,t){const e=new Image;e.crossOrigin="anonymous",e.onload=()=>{const n=Math.min(1024,e.naturalWidth||1024),i=Math.min(512,e.naturalHeight||512),a=document.createElement("canvas");a.width=n,a.height=i;const o=a.getContext("2d");if(!o)return;o.drawImage(e,0,0,n,i);const r=o.getImageData(0,0,n,i);Oo[s]={width:n,height:i,data:r.data},Pl++},e.src=t}function Ty(){Ph||(Ph=!0,Ar("earth","/textures/earth_day.jpg"),Ar("moon","/textures/moon.jpg"),Ar("mars","/textures/mars.jpg"))}function Id(s,t,e,n,i){const a=Oo[s];if(!a)return!1;let o=Math.atan2(n,-t);o<0&&(o+=Math.PI*2);const r=o/(Math.PI*2),h=Math.acos(Math.max(-1,Math.min(1,e)))/Math.PI,c=r*(a.width-1),d=h*(a.height-1),p=Math.floor(c),u=Math.floor(d),f=(p+1)%a.width,M=Math.min(a.height-1,u+1),g=c-p,m=d-u,y=(N,R)=>(R*a.width+N)*4,S=y(p,u),v=y(f,u),w=y(p,M),A=y(f,M),T=a.data,_=(N,R,C,L)=>{const O=N+(R-N)*g,H=C+(L-C)*g;return O+(H-O)*m},x=_(T[S],T[v],T[w],T[A])/255,b=_(T[S+1],T[v+1],T[w+1],T[A+1])/255,E=_(T[S+2],T[v+2],T[w+2],T[A+2])/255;return i.setRGB(x,b,E,Ce),!0}function Py(s,t,e){const n=Oo.earth;if(!n)return!1;let i=Math.atan2(e,-s);i<0&&(i+=Math.PI*2);const a=Math.floor(i/(Math.PI*2)*(n.width-1)),r=(Math.floor(Math.acos(Math.max(-1,Math.min(1,t)))/Math.PI*(n.height-1))*n.width+a)*4,l=n.data[r],h=n.data[r+1],c=n.data[r+2];return c>70&&c>l*1.45&&c>h*1.15}function Ld(s){const e=na(s,1100,260),n=na(s,280,58),i=na(s,72,16),a=na(s,22,4.5);return[1,e,n,i,a]}function Tr(s,t,e,n,i){const a=Le(s*n+3.1,t*n-1.7,e*n+5.3,2),o=Le(s*n-6.4,t*n+4.2,e*n-2.9,2),r=Le(s*n+1.9,t*n+8.5,e*n-4.1,2);return[s+a*i,t+o*i,e+r*i]}function Cy(s,t,e=.55){const n=s/t,i=Math.floor(n),a=n-i,o=a<.5?.5*Math.pow(a*2,1+e*2.2):1-.5*Math.pow((1-a)*2,1+e*2.2);return(i+o)*t}function js(s,t){const e=Math.abs(s);if(e>=t)return 0;const n=1-e/t;return n*n*(3-2*n)}function Po(s,t,e,n,i=1){const[,a,o,r,l]=Ld(i);if(s==="moon"){const[h,c,d]=Tr(t,e,n,10,.045),p=Le(h*8,c*8,d*8,4),u=Math.pow(Math.max(0,Ni(h*22,c*22,d*22,4)-.24),1.45),f=Le(h*38+4.2,c*38-1.9,d*38+2.7,3),M=js(f,.068)*460;let g=p*1450+u*2150-M+Ys(t*55,e*55,n*55,.36)*920;if(a>.001){const m=Le(t*165,e*165,n*165,3)*165;g+=(Ys(t*360,e*360,n*360,.34)*210+m)*a}if(o>.001&&(g+=(Ys(t*2100,e*2100,n*2100,.28)*34+(Ni(t*1350,e*1350,n*1350,2)-.45)*24)*o),r>.001){const m=Le(t*5800,e*5800,n*5800,3)*10.5+Ys(t*9200,e*9200,n*9200,.24)*5.2;g+=m*r}return l>.001&&(g+=Le(t*25e3,e*25e3,n*25e3,2)*2.1*l),g}if(s==="mars"){const[h,c,d]=Tr(t,e,n,12,.055),p=Le(h*9,c*9,d*9,4)*1150,u=Math.pow(Math.max(0,Ni(h*26,c*26,d*26,4)-.18),1.35)*2450,f=Le(h*21+2.5,c*21-5.1,d*21+1.3,3),M=js(f,.135),g=Math.min(1,M*1.45)*2150,m=Le(h*64-3.2,c*64+6.7,d*64-2.4,2),y=js(m,.11)*440,S=p+u-g-y;let w=S*.68+Cy(S,380,.62)*.32;if(a>.001){const A=Le(t*130,e*130,n*130,3)*240,T=Ys(t*310,e*310,n*310,.28)*195;w+=(A+T)*a}if(o>.001){const A=(Ni(t*1150,e*1150,n*1150,3)-.42)*62;w+=(Le(t*1400,e*1400,n*1400,3)*52+A)*o}return r>.001&&(w+=Le(t*7400,e*7400,n*7400,3)*9.5*r),l>.001&&(w+=Le(t*23e3,e*23e3,n*23e3,2)*2*l),w}if(s==="earth"){const[h,c,d]=Tr(t,e,n,14,.048),p=fn((Le(h*11,c*11,d*11,3)+.38)/.85),u=(Le(h*38,c*38,d*38,4)*.5+.5)*920,f=Math.pow(Math.max(0,Ni(h*56,c*56,d*56,4)-.22),1.55)*3200*(.28+.72*p),M=Le(h*34+7.1,c*34-3.4,d*34+2.8,3),g=js(M,.145),m=Le(h*92-2.1,c*92+5.6,d*92-4.7,2),y=js(m,.11),S=A=>{let T=(u+f)*A;const _=(g*780+y*260)*A;if(T=Math.max(4,T-_),a>.001){const x=(Le(t*210,e*210,n*210,3)*.5+.5)*260+(Ni(t*360,e*360,n*360,2)-.42)*145;T+=x*A*(1-g*.55)*a}if(o>.001){const x=(Ni(t*1650,e*1650,n*1650,3)-.4)*46;T+=x*A*o}return r>.001&&(T+=Le(t*5400,e*5400,n*5400,2)*10.5*r),l>.001&&(T+=Le(t*18500,e*18500,n*18500,2)*1.9*l),Math.max(2,T)};if(Oo.earth)return Py(t,e,n)?0:S(1);const v=Le(t*10,e*10,n*10,4);if(v<-.06)return 0;const w=Math.min(1,(v+.06)/.22);return S(w)}return 0}function Za(s,t,e){const n=Math.max(1,Math.hypot(t.x,t.y,t.z)),i=t.x/n,a=t.y/n,o=t.z/n,r=new P(i,a,o);if(!To(s))return{elevationM:0,normalWorld:r.clone(),unitDirWorld:r};const[l,h,c]=Tl(i,a,o,e),d=Po(s,l,h,c,1),p=Yt[s].radiusM,u=4/p,f=Math.abs(a)<.9?new P(0,1,0):new P(1,0,0),M=new P().crossVectors(f,r).normalize(),g=new P().crossVectors(r,M).normalize(),m=(b,E)=>{const N=i+M.x*b+g.x*E,R=a+M.y*b+g.y*E,C=o+M.z*b+g.z*E,L=1/Math.hypot(N,R,C),[O,H,B]=Tl(N*L,R*L,C*L,e);return Po(s,O,H,B,1)},y=m(u,0),S=m(-u,0),v=m(0,u),w=m(0,-u),A=2*u*p,T=(y-S)/A,_=(v-w)/A,x=r.clone().addScaledVector(M,-T).addScaledVector(g,-_).normalize();return{elevationM:d,normalWorld:x,unitDirWorld:r}}function Ry(s,t,e,n,i,a,o,r){if(Id(s,t,e,n,r)){const l=o>.02?(tc(t*9500,e*9500,n*9500)-.5)*.14*o:0,h=s==="earth"&&i<=1.5?1:Math.max(.58,Math.min(1.32,.94+i/3400*.24-Math.min(.32,a*.34)+l));if(r.multiplyScalar(h),s==="earth"&&i>1950){const c=Math.min(.85,(i-1950)/1100)*Math.max(.25,1-a*.85);r.lerp(new kt(.92,.95,.98),c)}return r}if(s==="moon"){const h=.16+Math.max(0,Math.min(1,(i+550)/1700))*.26+Math.min(.22,a*.35);return r.setRGB(h*.96,h*.98,h*1.02)}if(s==="mars"){if(Math.abs(e)>.88&&i>-200)return r.setRGB(.84,.81,.79);const l=Math.max(0,Math.min(1,(i+600)/2100)),h=Math.min(1,a*1.9);return r.setRGB((.64+l*.16)*(1-h*.45),(.31+l*.11)*(1-h*.5),(.18+l*.06)*(1-h*.48))}return i<=1.5?r.setRGB(.08,.24,.48):r.setRGB(.24,.44,.22)}function Iy(s){const t=new zn(s);return t.wrapS=t.wrapT=Dn,t.colorSpace=Ce,t.anisotropy=4,t}function Ln(s){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createImageData(256,256),a=i.data,o=(r,l,h,c,d)=>{const p=r/256*Math.PI*2,u=l/256*Math.PI*2;return .5+.24*Math.sin(p*h+u*c+d)+.16*Math.cos(p*(h*2-1)-u*(c*2+1)+d*1.7)+.1*Math.sin(p*(h*3+2)+u*(c*3-1)-d*.9)};for(let r=0;r<256;r++)for(let l=0;l<256;l++){const h=(r*256+l)*4,c=ve(l,r,17),d=ve(l>>2,r>>2,41),p=l/256*Math.PI*2,u=r/256*Math.PI*2;let f=180,M=180,g=180;if(s==="earth-grass"){const m=o(l,r,5,4,.7)*.55+o(l,r,11,13,2.3)*.45,y=c*.35+d*.65;f=122+m*54+y*24,M=172+m*62+y*22,g=104+m*40+y*18}else if(s==="earth-desert"){const m=Math.sin(p*2+u*3)*.9+Math.cos(p*4-u*2)*.45,y=.5+.5*Math.sin(p*6+u*2+m),S=.5+.5*Math.sin(p*22+u*8+m*2.5),v=.68+y*.24+S*.08+(c-.5)*.08;f=242*v,M=208*v,g=152*v}else if(s==="earth-rock-snow"){const m=o(l,r,3,9,1.4),y=o(l,r,9,7,3.8),S=m*.55+y*.45>.64?1:0,v=135+m*48+c*28;S?(f=228+c*24,M=234+c*20,g=244+c*10):(f=v*.96,M=v*.95,g=v*.98)}else if(s==="earth-ocean"){const m=.5+.5*Math.sin(p*7+u*5+Math.cos(p*3-u*4)),y=.5+.5*Math.sin(p*15-u*11+1.2),S=m*.65+y*.35;f=148+S*52+c*12,M=178+S*52+c*12,g=205+S*42+c*8}else if(s==="mars-sand"){const m=Math.sin(p*3-u*2)*.85,y=.5+.5*Math.sin(p*7+u*3+m),S=.5+.5*Math.sin(p*26+u*9+m*2),v=.66+y*.25+S*.09+(c-.5)*.09;f=238*v,M=152*v,g=112*v}else if(s==="mars-basalt"){const m=o(l,r,6,8,2.1),y=o(l,r,14,11,.5),S=Math.abs(m-.5)<.045?.58:1,v=(106+y*62+c*34)*S;f=v*1.12,M=v*.86,g=v*.78}else if(s==="mars-crater-dust"){const y=146+o(l,r,8,6,4.2)*58+c*32;f=y*1.14,M=y*.94,g=y*.78}else if(s==="mars-ice"){const m=.5+.5*Math.sin(u*9+Math.sin(p*3)*.6);f=224+m*26+(c-.5)*14,M=216+m*28+(c-.5)*14,g=218+m*28+(c-.5)*14}else if(s==="moon-mare"){const y=128+o(l,r,5,6,1.3)*48+c*30;f=y*.97,M=y*.99,g=y*1.03}else if(s==="moon-highlands"){const y=176+o(l,r,7,9,2.8)*48+c*28;f=y,M=y,g=y*1.02}else if(s==="moon-bedrock"){const m=o(l,r,10,12,.9),y=Math.abs(m-.5)<.05?.62:1,S=(140+d*52+c*40)*y;f=S,M=S,g=S}else{const y=194+o(l,r,4,5,3.3)*42+c*18;f=y,M=y,g=y}a[h]=Math.max(0,Math.min(255,Math.round(f))),a[h+1]=Math.max(0,Math.min(255,Math.round(M))),a[h+2]=Math.max(0,Math.min(255,Math.round(g))),a[h+3]=255}if(n.putImageData(i,0,0),s==="moon-mare"||s==="moon-highlands"||s==="mars-crater-dust"||s==="moon-ejecta"){const r=s==="moon-highlands"?54:34;for(let l=0;l<r;l++){const h=ve(l,1,13)*256,c=ve(l,2,23)*256,d=3+ve(l,3,37)*14;for(const p of[-256,0,256])for(const u of[-256,0,256]){const f=h+p,M=c+u;if(f+d<0||f-d>256||M+d<0||M-d>256)continue;const g=n.createRadialGradient(f,M,d*.12,f,M,d);g.addColorStop(0,"rgba(42, 42, 48, 0.45)"),g.addColorStop(.7,"rgba(65, 65, 72, 0.25)"),g.addColorStop(.88,"rgba(242, 242, 248, 0.34)"),g.addColorStop(1,"rgba(155, 155, 155, 0.0)"),n.fillStyle=g,n.beginPath(),n.arc(f,M,d,0,Math.PI*2),n.fill()}}}else if(s==="mars-basalt"||s==="earth-rock-snow"||s==="moon-bedrock")for(let r=0;r<60;r++){const l=ve(r,5,19)*256,h=ve(r,7,29)*256,c=4+ve(r,9,43)*14,d=3+ve(r,11,53)*10,p=r%2===0;n.fillStyle=p?"rgba(32, 28, 28, 0.34)":"rgba(225, 222, 218, 0.26)";for(const u of[-256,0,256])for(const f of[-256,0,256])l+u+c<0||l+u-c>256||h+f+d<0||h+f-d>256||n.fillRect(l+u,h+f,c,d)}else if(s==="earth-grass")for(let r=0;r<90;r++){const l=ve(r,3,11)*256,h=ve(r,6,17)*256,c=4+ve(r,8,31)*11;n.fillStyle=r%3===0?"rgba(48, 92, 34, 0.24)":"rgba(148, 196, 86, 0.2)";for(const d of[-256,0,256])for(const p of[-256,0,256])l+d+c<0||l+d-c>256||h+p+c<0||h+p-c>256||(n.beginPath(),n.arc(l+d,h+p,c,0,Math.PI*2),n.fill())}return Iy(e)}function Ly(s,t,e,n,i,a,o){const r=Le(t*46,e*46,n*46,2)*.22;let l=0,h=0,c=0,d=0;if(s==="earth"){if(i<=1.2||o.b>.12&&o.b>o.r*1.42&&o.b>o.g*1.12)return[0,0,0,1];const f=Math.abs(e),M=fn((a-.16)/.28)*.9+fn((i-780)/680)*.95+fn((f-.74)/.14),g=fn((o.r-o.g*.94+.03)/.14)*fn((o.r-o.b*1.1)/.14)*(1-fn((f-.68)/.16)),m=Math.max(0,Math.min(1,g+r*.6));c=Math.max(0,Math.min(1,M));const y=Math.max(0,1-c);h=y*m,l=y*(1-m)}else if(s==="mars"){const u=Math.abs(e);d=fn((u-.81)/.1)*(i>-350?1:.4);const f=1-d,M=o.r*.5+o.g*.35+o.b*.15,g=Math.max(0,Math.min(1,fn((a-.11)/.22)*.85+fn((.28-M)/.18)*.75)),m=Math.max(0,Math.min(1,.58+r*1.4-g*.65));h=f*g,l=f*(1-g)*m,c=f*(1-g)*(1-m)}else{const u=o.r*.33+o.g*.34+o.b*.33;c=fn((a-.14)/.24);const f=1-c,M=fn((.26-u+r*.2)/.16),g=fn((u-.38+r*.18)/.18);l=f*M,d=f*(1-M)*g,h=f*(1-M)*(1-g)}const p=l+h+c+d;return p<=1e-5?[1,0,0,0]:[l/p,h/p,c/p,d/p]}function Dy(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=e.createImageData(512,512);for(let a=0;a<512;a++)for(let o=0;o<512;o++){const r=(a*512+o)*4,l=ve(o,a,13),h=ve(o>>2,a>>2,37),c=ve(o>>4,a>>4,71),d=Math.round(126+(l*.35+h*.35+c*.3)*116);n.data[r]=d,n.data[r+1]=d,n.data[r+2]=d,n.data[r+3]=255}e.putImageData(n,0,0);for(let a=0;a<65;a++){const o=ve(a,1,9)*512,r=ve(a,2,17)*512,l=5+ve(a,3,29)*26;for(const h of[-512,0,512])for(const c of[-512,0,512]){const d=o+h,p=r+c;if(d+l<0||d-l>512||p+l<0||p-l>512)continue;const u=e.createRadialGradient(d,p,l*.15,d,p,l);u.addColorStop(0,"rgba(58, 61, 68, 0.48)"),u.addColorStop(.68,"rgba(76, 79, 86, 0.32)"),u.addColorStop(.86,"rgba(232, 236, 242, 0.35)"),u.addColorStop(1,"rgba(155, 155, 155, 0.0)"),e.fillStyle=u,e.beginPath(),e.arc(d,p,l,0,Math.PI*2),e.fill()}}const i=new zn(t);return i.wrapS=i.wrapT=Dn,i.repeat.set(1,1),i.colorSpace=Ce,i}function Ny(s,t){const e=Math.abs(s);return Math.sign(s)*(t*e+(1-t)*Math.pow(e,2.75))}class Fy{group=new Zt;segments=112;terrainMesh;terrainMaterial;detailTex;biomeTextures;biomeUniforms;heights;dirsX;dirsY;dirsZ;uOffsets;vOffsets;anchorPlanetDir=new P(1,0,0);lastBuiltAltM=-1;lastBuiltHalfExtentM=0;hasBuiltOnce=!1;activeBodyId=null;lastMapVersion=-1;currentNoiseLevel=0;boulderMesh;boulderAnchorDir=new P(1,0,0);lastBoulderKey="";constructor(){Ty(),this.detailTex=Dy(),this.biomeTextures={earth:[Ln("earth-grass"),Ln("earth-desert"),Ln("earth-rock-snow"),Ln("earth-ocean")],mars:[Ln("mars-sand"),Ln("mars-basalt"),Ln("mars-crater-dust"),Ln("mars-ice")],moon:[Ln("moon-mare"),Ln("moon-highlands"),Ln("moon-bedrock"),Ln("moon-ejecta")]},this.biomeUniforms={uBiome0:{value:this.biomeTextures.moon[0]},uBiome1:{value:this.biomeTextures.moon[1]},uBiome2:{value:this.biomeTextures.moon[2]},uBiome3:{value:this.biomeTextures.moon[3]},uIsEarthOcean:{value:0}};const t=this.segments,e=t+1,n=e*e;this.heights=new Float32Array(n),this.dirsX=new Float32Array(n),this.dirsY=new Float32Array(n),this.dirsZ=new Float32Array(n),this.uOffsets=new Float32Array(e),this.vOffsets=new Float32Array(e);const i=new _e;i.setAttribute("position",new Be(new Float32Array(n*3),3)),i.setAttribute("normal",new Be(new Float32Array(n*3),3)),i.setAttribute("color",new Be(new Float32Array(n*3),3)),i.setAttribute("uv",new Be(new Float32Array(n*2),2)),i.setAttribute("aBiomeWeights",new Be(new Float32Array(n*4),4));const a=[];for(let c=0;c<t;c++)for(let d=0;d<t;d++){const p=c*e+d,u=p+1,f=(c+1)*e+d,M=f+1;a.push(p,u,f,u,M,f)}i.setIndex(a),this.terrainMaterial=new qn({vertexColors:!0,map:this.detailTex,bumpMap:this.detailTex,bumpScale:1.6,roughness:.92,metalness:.04,transparent:!1,opacity:1});const o=this.biomeUniforms;this.terrainMaterial.customProgramCacheKey=()=>"planetary-multi-biome-terrain-v1",this.terrainMaterial.onBeforeCompile=c=>{c.uniforms.uBiome0=o.uBiome0,c.uniforms.uBiome1=o.uBiome1,c.uniforms.uBiome2=o.uBiome2,c.uniforms.uBiome3=o.uBiome3,c.uniforms.uIsEarthOcean=o.uIsEarthOcean,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
          attribute vec4 aBiomeWeights;
          varying vec4 vBiomeWeights;
          varying vec2 vBiomeUv;`).replace("#include <uv_vertex>",`#include <uv_vertex>
          vBiomeWeights = aBiomeWeights;
          vBiomeUv = uv;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
          uniform sampler2D uBiome0;
          uniform sampler2D uBiome1;
          uniform sampler2D uBiome2;
          uniform sampler2D uBiome3;
          uniform float uIsEarthOcean;
          varying vec4 vBiomeWeights;
          varying vec2 vBiomeUv;`).replace("#include <map_fragment>",`vec2 uvMacro = vBiomeUv * 0.45;
          vec2 uvMid = vBiomeUv * 3.8;
          vec2 uvMicro = vBiomeUv * 16.5;
          vec3 b0 = texture2D(uBiome0, uvMacro).rgb * 0.36 + texture2D(uBiome0, uvMid).rgb * 0.38 + texture2D(uBiome0, uvMicro).rgb * 0.26;
          vec3 b1 = texture2D(uBiome1, uvMacro).rgb * 0.36 + texture2D(uBiome1, uvMid).rgb * 0.38 + texture2D(uBiome1, uvMicro).rgb * 0.26;
          vec3 b2 = texture2D(uBiome2, uvMacro).rgb * 0.36 + texture2D(uBiome2, uvMid).rgb * 0.38 + texture2D(uBiome2, uvMicro).rgb * 0.26;
          vec3 b3 = texture2D(uBiome3, uvMacro).rgb * 0.36 + texture2D(uBiome3, uvMid).rgb * 0.38 + texture2D(uBiome3, uvMicro).rgb * 0.26;
          vec4 bw = vBiomeWeights;
          float wSum = max(0.001, bw.x + bw.y + bw.z + bw.w);
          bw /= wSum;
          vec3 biomeTex = b0 * bw.x + b1 * bw.y + b2 * bw.z + b3 * bw.w;
          // Preserve exact NASA regional albedo brightness while blending crisp multi-scale biome patterns!
          float biomeLum = dot(biomeTex, vec3(0.299, 0.587, 0.114));
          vec3 biomeChroma = biomeTex / max(0.16, biomeLum);
          vec3 detailTone = mix(vec3(0.62 + biomeLum * 0.92), biomeTex * 1.65, 0.46);
          diffuseColor.rgb *= mix(vec3(1.0), detailTone * mix(vec3(1.0), biomeChroma, 0.44), 0.90);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          if (uIsEarthOcean > 0.5) {
            roughnessFactor = mix(roughnessFactor, 0.24, clamp(vBiomeWeights.w, 0.0, 1.0));
          }`)},this.terrainMesh=new z(i,this.terrainMaterial),this.terrainMesh.visible=!1,this.terrainMesh.frustumCulled=!1,this.group.add(this.terrainMesh);const r=new Kl(1,1),l=r.getAttribute("position");for(let c=0;c<l.count;c++){const d=l.getX(c),p=l.getY(c),u=l.getZ(c),f=.78+.42*ve(Math.round(d*10),Math.round(p*10),Math.round(u*10));l.setXYZ(c,d*f,p*f*.72,u*f)}r.computeVertexNormals();const h=new qn({color:16777215,roughness:.94,metalness:.04});this.boulderMesh=new dp(r,h,140),this.boulderMesh.visible=!1,this.boulderMesh.frustumCulled=!1,this.group.add(this.boulderMesh)}getActiveLodLabel(){return!this.group.visible||!this.terrainMesh.visible||this.currentNoiseLevel<=0?"ORBITAL GLOBE":`NOISE ${this.currentNoiseLevel.toFixed(1)} / 5.0`}rebuildContinuousTerrain(t,e,n,i,a,o){const r=this.segments,l=r+1,h=this.terrainMesh.geometry.getAttribute("position").array,c=this.terrainMesh.geometry.getAttribute("color").array,d=this.terrainMesh.geometry.getAttribute("uv").array,p=this.terrainMesh.geometry.getAttribute("aBiomeWeights").array,u=Math.abs(n.y)<.9?new P(0,1,0):new P(1,0,0),f=new P().crossVectors(u,n).normalize(),M=new P().crossVectors(n,f).normalize(),g=n.clone().multiplyScalar(e),m=new kt;for(let _=0;_<=r;_++){const x=_/r*2-1,b=Ny(x,o)*a;this.uOffsets[_]=b,this.vOffsets[_]=b}const y=Math.max(0,i);for(let _=0;_<=r;_++){const x=this.vOffsets[_],b=_===0?Math.abs(this.vOffsets[1]-x):_===r?Math.abs(x-this.vOffsets[r-1]):.5*Math.abs(this.vOffsets[_+1]-this.vOffsets[_-1]);for(let E=0;E<=r;E++){const N=this.uOffsets[E],R=E===0?Math.abs(this.uOffsets[1]-N):E===r?Math.abs(N-this.uOffsets[r-1]):.5*Math.abs(this.uOffsets[E+1]-this.uOffsets[E-1]),C=_*l+E,L=g.x+f.x*N+M.x*x,O=g.y+f.y*N+M.y*x,H=g.z+f.z*N+M.z*x,B=1/Math.hypot(L,O,H),G=L*B,X=O*B,nt=H*B;this.dirsX[C]=G,this.dirsY[C]=X,this.dirsZ[C]=nt;const dt=Math.hypot(N,x),Mt=Math.hypot(y,dt),k=Math.max(R,b),V=Math.max(k*1.15,Mt*.0042);let Y=Po(t,G,X,nt,V);const Z=Math.max(Math.abs(N),Math.abs(x))/Math.max(1,a);if(Z>.76){const gt=fn((Z-.76)/.24);Y=Y*(1-gt)-22*gt}this.heights[C]=Y}}const S=240,v=Math.abs(n.x),w=Math.abs(n.y),A=Math.abs(n.z),T=w>=v&&w>=A?"y":v>=A?"x":"z";for(let _=0;_<=r;_++){const x=this.vOffsets[_],b=Math.max(1,this.vOffsets[Math.min(r,_+1)]-this.vOffsets[Math.max(0,_-1)]);for(let E=0;E<=r;E++){const N=this.uOffsets[E],R=Math.max(1,this.uOffsets[Math.min(r,E+1)]-this.uOffsets[Math.max(0,E-1)]),C=_*l+E,L=this.heights[C],O=this.dirsX[C],H=this.dirsY[C],B=this.dirsZ[C],G=e+L;h[C*3]=O*G-g.x,h[C*3+1]=H*G-g.y,h[C*3+2]=B*G-g.z,T==="y"?(d[C*2]=O*e/S,d[C*2+1]=B*e/S):T==="x"?(d[C*2]=B*e/S,d[C*2+1]=H*e/S):(d[C*2]=O*e/S,d[C*2+1]=H*e/S);const X=this.heights[_*l+Math.max(0,E-1)],nt=this.heights[_*l+Math.min(r,E+1)],dt=this.heights[Math.max(0,_-1)*l+E],Mt=this.heights[Math.min(r,_+1)*l+E],k=Math.hypot((nt-X)/R,(Mt-dt)/b),V=Math.hypot(y,Math.hypot(N,x)),Y=na(V*.005,80,12);Ry(t,O,H,B,L,k,Y,m),c[C*3]=m.r,c[C*3+1]=m.g,c[C*3+2]=m.b;const[Z,gt,yt,St]=Ly(t,O,H,B,L,k,m);p[C*4]=Z,p[C*4+1]=gt,p[C*4+2]=yt,p[C*4+3]=St}}this.terrainMesh.geometry.getAttribute("position").needsUpdate=!0,this.terrainMesh.geometry.getAttribute("color").needsUpdate=!0,this.terrainMesh.geometry.getAttribute("uv").needsUpdate=!0,this.terrainMesh.geometry.getAttribute("aBiomeWeights").needsUpdate=!0,this.terrainMesh.geometry.computeVertexNormals(),this.anchorPlanetDir.copy(n),this.lastBuiltAltM=y,this.lastBuiltHalfExtentM=a,this.hasBuiltOnce=!0}rebuildBoulders(t,e,n){const i=Math.abs(n.y)<.9?new P(0,1,0):new P(1,0,0),a=new P().crossVectors(i,n).normalize(),o=new P().crossVectors(n,a).normalize(),r=n.clone().multiplyScalar(e),l=new ce,h=new P,c=new Kt,d=new Ve,p=new P,u=new kt,f=t==="mars"?new kt(8143145):t==="earth"?new kt(6119772):new kt(8027781),M=this.boulderMesh.count;for(let g=0;g<M;g++){const[m,y,S]=Rd(g*17+3,Math.round(n.x*100),Math.round(n.z*100)),v=(m*2-1)*560,w=(y*2-1)*560,A=r.x+a.x*v+o.x*w,T=r.y+a.y*v+o.y*w,_=r.z+a.z*v+o.z*w,x=1/Math.hypot(A,T,_),b=A*x,E=T*x,N=_*x,R=Po(t,b,E,N,1);if(t==="earth"&&R<=2.5){p.set(0,0,0),l.compose(h.set(0,0,0),c,p),this.boulderMesh.setMatrixAt(g,l);continue}const C=.55+Math.pow(S,2.2)*4.2,L=e+R+C*.22;h.set(b*L-r.x,E*L-r.y,N*L-r.z),d.set(m*6.28,y*6.28,S*6.28),c.setFromEuler(d),p.set(C*(.85+m*.4),C*(.65+y*.35),C*(.85+S*.4)),l.compose(h,c,p),this.boulderMesh.setMatrixAt(g,l),u.copy(f),Id(t,b,E,N,u)?u.multiplyScalar(.68+y*.4):u.multiplyScalar(.75+y*.45),this.boulderMesh.setColorAt(g,u)}this.boulderAnchorDir.copy(n),this.boulderMesh.instanceMatrix.needsUpdate=!0,this.boulderMesh.instanceColor&&(this.boulderMesh.instanceColor.needsUpdate=!0)}update(t,e,n,i){const a=Yt[t],o=Math.hypot(e.x,e.y,e.z),r=o-a.radiusM,l=14e4;if(i||!To(t)||r>l){this.group.visible=!1,this.terrainMesh.visible=!1,this.boulderMesh.visible=!1,this.currentNoiseLevel=0;return}this.group.visible=!0,this.terrainMesh.visible=!0;const h=Math.max(0,r),c=Math.min(88e3,Math.max(6500,5600+Math.sqrt(h)*260)),d=Math.max(0,Math.min(1,Math.log10(Math.max(15,h)/15)/3.85)),p=.018+d*.305,u=c*2/this.segments*p,f=Math.max(u*1.15,h*.0042),[M,g,m,y,S]=Ld(f);this.currentNoiseLevel=M+g+m+y+S;const v=1-d;if(this.terrainMaterial.bumpScale=.15+v*v*1.85,h>72e3){const Y=Math.max(0,1-(h-72e3)/(l-72e3));this.terrainMaterial.transparent||(this.terrainMaterial.transparent=!0,this.terrainMaterial.needsUpdate=!0),this.terrainMaterial.opacity=Y}else this.terrainMaterial.transparent&&(this.terrainMaterial.transparent=!1,this.terrainMaterial.opacity=1,this.terrainMaterial.needsUpdate=!0);const w=e.x/Math.max(1,o),A=e.y/Math.max(1,o),T=e.z/Math.max(1,o),[_,x,b]=Tl(w,A,T,n),E=new P(_,x,b).normalize(),N=!this.hasBuiltOnce||this.activeBodyId!==t||this.lastMapVersion!==Pl;if(N&&(this.activeBodyId=t,this.lastMapVersion=Pl,this.lastBoulderKey="",t==="earth"||t==="mars"||t==="moon")){const Y=this.biomeTextures[t];this.biomeUniforms.uBiome0.value=Y[0],this.biomeUniforms.uBiome1.value=Y[1],this.biomeUniforms.uBiome2.value=Y[2],this.biomeUniforms.uBiome3.value=Y[3],this.biomeUniforms.uIsEarthOcean.value=t==="earth"?1:0}const R=E.angleTo(this.anchorPlanetDir)*a.radiusM,C=Math.max(16,u*2.2),L=Math.abs(h-this.lastBuiltAltM),O=Math.max(18,this.lastBuiltAltM*.085),H=this.lastBuiltHalfExtentM>0?Math.abs(c-this.lastBuiltHalfExtentM)/this.lastBuiltHalfExtentM:1;(N||R>C||L>O||H>.06)&&this.rebuildContinuousTerrain(t,a.radiusM,E,h,c,p);const B=Math.cos(n),G=Math.sin(n),X=this.anchorPlanetDir.x*a.radiusM,nt=this.anchorPlanetDir.y*a.radiusM,dt=this.anchorPlanetDir.z*a.radiusM,Mt=X*B+dt*G,k=nt,V=-X*G+dt*B;if(this.terrainMesh.position.set(Mt-e.x,k-e.y,V-e.z),this.terrainMesh.rotation.set(0,n,0),h<3800){this.boulderMesh.visible=!0;const Y=180/a.radiusM,Z=Math.round(_/Y)*Y,gt=Math.round(x/Y)*Y,yt=Math.round(b/Y)*Y,St=Math.hypot(Z,gt,yt)||1,It=new P(Z/St,gt/St,yt/St),j=`${t}:${Math.round(_/Y)}:${Math.round(x/Y)}:${Math.round(b/Y)}`;this.lastBoulderKey!==j&&(this.lastBoulderKey=j,this.rebuildBoulders(t,a.radiusM,It));const J=this.boulderAnchorDir.x*a.radiusM,F=this.boulderAnchorDir.y*a.radiusM,ct=this.boulderAnchorDir.z*a.radiusM,rt=J*B+ct*G,pt=F,ot=-J*G+ct*B;this.boulderMesh.position.set(rt-e.x,pt-e.y,ot-e.z),this.boulderMesh.rotation.set(0,n,0)}else this.boulderMesh.visible=!1}}const Uy=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,Oy=`
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunDir;
  uniform vec3 uPlanetCenter;
  uniform float uPlanetRadius;
  uniform float uAtmoRadius;
  uniform vec3 uRayleighColor;
  uniform vec3 uSunsetColor;
  uniform float uIntensity;

  varying vec3 vWorldPos;

  vec2 raySphereIntersect(vec3 ro, vec3 rd, vec3 center, float radius) {
    // Numerically stable closest-approach intersection (no b^2 - c cancellation at interplanetary distances!)
    vec3 oc = center - ro;
    float proj = dot(oc, rd);
    vec3 perp = oc - rd * proj;
    float d2 = dot(perp, perp);
    float r2 = radius * radius;
    if (d2 > r2) return vec2(-1.0);
    float halfChord = sqrt(max(0.0, r2 - d2));
    return vec2(proj - halfChord, proj + halfChord);
  }

  void main() {
    vec3 ro = cameraPosition;
    vec3 rd = normalize(vWorldPos - cameraPosition);

    vec2 atmoHit = raySphereIntersect(ro, rd, uPlanetCenter, uAtmoRadius);
    if (atmoHit.y <= 0.0) discard;

    float tStart = max(0.0, atmoHit.x);
    float tEnd = atmoHit.y;

    // Clip ray if it hits the solid planet body
    vec2 planetHit = raySphereIntersect(ro, rd, uPlanetCenter, uPlanetRadius * 0.9992);
    bool hitsPlanet = planetHit.x > 0.0;
    if (hitsPlanet) {
      tEnd = min(tEnd, planetHit.x);
    }

    float pathLen = max(0.0, tEnd - tStart);
    if (pathLen <= 0.0001) discard;

    float atmoThick = max(0.0001, uAtmoRadius - uPlanetRadius);
    float scaleHeight = atmoThick * 0.24;

    // 8-step physical optical depth & Rayleigh/Mie in-scattering integration
    const int STEPS = 8;
    float dt = pathLen / float(STEPS);
    float cosTheta = dot(rd, normalize(uSunDir));
    float rayleighPhase = 0.75 * (1.0 + cosTheta * cosTheta);
    float g = 0.76;
    float miePhase = (1.0 - g * g) / (4.0 * 3.14159 * pow(max(0.05, 1.0 + g * g - 2.0 * g * cosTheta), 1.5));

    vec3 accumLight = vec3(0.0);
    float opticalDepth = 0.0;

    for (int i = 0; i < STEPS; i++) {
      float t = tStart + (float(i) + 0.5) * dt;
      vec3 p = ro + rd * t;
      vec3 up = p - uPlanetCenter;
      float r = length(up);
      vec3 normalP = up / max(0.0001, r);

      float h = max(0.0, r - uPlanetRadius);
      float density = exp(-h / scaleHeight);
      float stepDepth = density * (dt / atmoThick);
      opticalDepth += stepDepth;

      // Sun illumination across day, orange/blue twilight terminator, and dark nightside
      float sunDot = dot(normalP, normalize(uSunDir));
      float dayFactor = smoothstep(-0.22, 0.28, sunDot);
      float twilightBand = exp(-pow((sunDot - 0.02) / 0.22, 2.0));

      vec3 scatterColor = mix(uRayleighColor, uSunsetColor, twilightBand * 0.72);
      vec3 mieColor = mix(vec3(1.0, 0.95, 0.88), uSunsetColor, twilightBand * 0.65);

      float selfAtten = exp(-opticalDepth * 0.65);
      vec3 inScatter =
        scatterColor * rayleighPhase * 0.88 +
        mieColor * miePhase * 0.42 * (0.35 + 0.65 * twilightBand);

      accumLight += inScatter * stepDepth * dayFactor * selfAtten;
    }

    // Soft outer edge fade & rich crisp limb bloom
    vec3 col = accumLight * uIntensity * 2.4;
    // Tone-map bright Mie/horizon peaks smoothly without harsh clipping
    col = 1.0 - exp(-col * 1.15);

    float alpha = clamp(length(col) * 1.25, 0.0, 1.0);
    if (alpha < 0.003) discard;
    gl_FragColor = vec4(col, alpha);
    #include <logdepthbuf_fragment>
  }
`,ky=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,By=`
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunDir;
  uniform vec3 uRayleighColor;
  uniform vec3 uSunsetColor;
  uniform float uIntensity;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 3.1);

    float sunDot = dot(N, L);
    float dayMask = smoothstep(-0.18, 0.24, sunDot);
    float terminator = exp(-pow((sunDot - 0.03) / 0.20, 2.0));

    // Aerial perspective scattering intensifies toward planet horizon & shifts warm at terminator
    vec3 scatter = mix(uRayleighColor, uSunsetColor, terminator * 0.68);
    float haze = (0.06 + 0.94 * fresnel) * dayMask * uIntensity * 0.72;
    vec3 col = scatter * haze;

    float alpha = clamp(haze * 0.92, 0.0, 0.85);
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
    #include <logdepthbuf_fragment>
  }
`;function Pr(s){const t={uSunDir:{value:new P(1,0,0)},uPlanetCenter:{value:new P(0,0,0)},uPlanetRadius:{value:1},uAtmoRadius:{value:s.atmoScale},uRayleighColor:{value:new kt(s.rayleighHex)},uSunsetColor:{value:new kt(s.sunsetHex)},uIntensity:{value:s.intensity}},e=new en({vertexShader:Uy,fragmentShader:Oy,uniforms:t,side:nn,transparent:!0,blending:mn,depthWrite:!1}),n=new en({vertexShader:ky,fragmentShader:By,uniforms:t,side:Wn,transparent:!0,blending:mn,depthWrite:!1}),i=new z(new Ae(s.atmoScale,96,64),e),a=new z(new Ae(1.0035,96,64),n);return{haloMesh:i,surfaceHazeMesh:a,uniforms:t}}function zy(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=512/2;e.clearRect(0,0,512,512);const i=e.createRadialGradient(n,n,0,n,n,n);i.addColorStop(0,"rgba(255, 255, 255, 1.0)"),i.addColorStop(.12,"rgba(255, 255, 255, 0.88)"),i.addColorStop(.32,"rgba(225, 240, 255, 0.30)"),i.addColorStop(.65,"rgba(170, 210, 255, 0.06)"),i.addColorStop(1,"rgba(120, 175, 255, 0.0)"),e.fillStyle=i,e.fillRect(0,0,512,512);const a=e.createLinearGradient(0,n,512,n);a.addColorStop(0,"rgba(130, 195, 255, 0.0)"),a.addColorStop(.35,"rgba(185, 225, 255, 0.25)"),a.addColorStop(.5,"rgba(255, 255, 255, 0.92)"),a.addColorStop(.65,"rgba(185, 225, 255, 0.25)"),a.addColorStop(1,"rgba(130, 195, 255, 0.0)"),e.fillStyle=a,e.fillRect(0,n-3,512,6),e.save(),e.translate(n,n);for(let r=0;r<6;r++){e.rotate(Math.PI/3);const l=e.createLinearGradient(0,0,n*.82,0);l.addColorStop(0,"rgba(255, 255, 255, 0.52)"),l.addColorStop(.5,"rgba(215, 235, 255, 0.14)"),l.addColorStop(1,"rgba(255, 255, 255, 0.0)"),e.fillStyle=l,e.fillRect(0,-1.5,n*.82,3)}e.restore();const o=new zn(t);return o.colorSpace=Ce,o}function Hy(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=256/2,i=e.createRadialGradient(n,n,n*.62,n,n,n);i.addColorStop(0,"rgba(0, 0, 0, 0)"),i.addColorStop(.5,"rgba(90, 175, 255, 0.18)"),i.addColorStop(.75,"rgba(255, 210, 145, 0.32)"),i.addColorStop(.88,"rgba(255, 110, 180, 0.14)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=i,e.fillRect(0,0,256,256);const a=new zn(t);return a.colorSpace=Ce,a}function Gy(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128/2,i=128*.42;e.beginPath();for(let r=0;r<6;r++){const l=r/6*Math.PI*2+Math.PI/6,h=n+Math.cos(l)*i,c=n+Math.sin(l)*i;r===0?e.moveTo(h,c):e.lineTo(h,c)}e.closePath();const a=e.createRadialGradient(n,n,2,n,n,i);a.addColorStop(0,"rgba(255, 255, 255, 0.22)"),a.addColorStop(.75,"rgba(220, 240, 255, 0.35)"),a.addColorStop(1,"rgba(255, 255, 255, 0.0)"),e.fillStyle=a,e.fill();const o=new zn(t);return o.colorSpace=Ce,o}const Wy=`
  uniform vec2 uScreenPos;
  uniform vec2 uScale;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy * uScale + uScreenPos, 0.0, 1.0);
  }
`,Vy=`
  precision mediump float;
  uniform sampler2D uMap;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    gl_FragColor = vec4(tex.rgb * uColor * uOpacity, tex.a * uOpacity);
  }
`;class Ky{group=new Zt;elements=[];constructor(){const t=zy(),e=Hy(),n=Gy(),i=new ts(2,2),a=[[t,540,0,16777215,.95],[e,195,.16,10212607,.55],[n,68,.34,7390463,.42],[n,108,.58,16764040,.36],[e,220,.8,9812223,.42],[n,54,1.04,13213439,.35]];for(const[o,r,l,h,c]of a){const d={uScreenPos:{value:new ut},uScale:{value:new ut(.2,.2)},uMap:{value:o},uColor:{value:new kt(h)},uOpacity:{value:0}},p=new en({vertexShader:Wy,fragmentShader:Vy,uniforms:d,transparent:!0,blending:mn,depthTest:!1,depthWrite:!1}),u=new z(i,p);u.frustumCulled=!1,u.renderOrder=9999,this.group.add(u),this.elements.push({mesh:u,distance:l,sizePx:r,baseOpacity:c,uniforms:d})}}update(t,e,n,i,a,o,r=1){const l=t.position,h=e.clone().sub(l),c=h.length(),d=h.clone().divideScalar(Math.max(1e-6,c)),p=new P(0,0,-1).applyQuaternion(t.quaternion);if(d.dot(p)<=.05||o||r<=.01){this.group.visible=!1;return}let u=1;for(const v of a){const w=v.center.clone().sub(l),A=w.dot(d);if(A>0&&A<c){const T=w.clone().addScaledVector(d,-A).length(),_=v.radius*.04;if(T<v.radius-_*.25){u=0;break}T<v.radius+_&&(u*=(T-(v.radius-_*.25))/(_*1.25))}}const f=e.clone().project(t);if(f.z>1||u<=.01){this.group.visible=!1;return}const M=Math.max(Math.abs(f.x),Math.abs(f.y)),g=Math.max(0,Math.min(1,1-(M-.95)/.45)),m=u*g*Math.max(0,Math.min(1,r));if(m<=.01){this.group.visible=!1;return}this.group.visible=!0;const y=Math.max(1,n),S=Math.max(1,i);for(const v of this.elements){const w=f.x*(1-2*v.distance),A=f.y*(1-2*v.distance);v.uniforms.uScreenPos.value.set(w,A),v.uniforms.uScale.value.set(v.sizePx/y,v.sizePx/S),v.uniforms.uOpacity.value=v.baseOpacity*m}}}const Xy=`
  #include <common>
  #include <logdepthbuf_pars_vertex>

  uniform vec3 uWindDirWorld;
  uniform float uIntensity;
  uniform float uSpeedNorm;
  uniform float uTrailLength;
  uniform float uTime;

  varying float vWindDot;
  varying float vTrailFrac;
  varying float vFresnel;
  varying vec3 vFlowCoord;

  void main() {
    vec4 worldPos4 = modelMatrix * vec4(position, 1.0);
    vec3 worldPos = worldPos4.xyz;
    vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
    vec3 windDir = normalize(uWindDirWorld);

    // Dot product of actual part geometry normal against oncoming hypersonic airstream!
    float windDot = dot(worldNormal, windDir);
    vWindDot = windDot;

    // Windward stagnation shell slightly inflates off the part's real front surface
    float standOff = (0.14 + 0.24 * uIntensity) * smoothstep(-0.3, 0.5, windDot);

    // Grazing & leeward silhouette vertices extrude aft along -windDir forming true KSP Mach wake!
    float leewardMask = smoothstep(0.32, -0.35, windDot);
    float jitter = 0.72 + 0.52 * sin(worldPos.x * 1.9 + worldPos.y * 1.7 + worldPos.z * 2.1 + uTime * 20.0);
    float trailDist = leewardMask * uTrailLength * (0.45 + 0.65 * uSpeedNorm) * jitter;

    // Slight radial expansion of the trailing shock wake envelope
    vec3 perpDir = worldNormal - windDir * windDot;
    float perpLen = length(perpDir);
    vec3 radialOut = perpLen > 0.001 ? perpDir / perpLen : vec3(0.0);

    vec3 displacedWorld =
      worldPos +
      worldNormal * standOff -
      windDir * trailDist +
      radialOut * (trailDist * 0.18 + 0.08);

    vTrailFrac = clamp(leewardMask, 0.0, 1.0);
    vec3 viewDir = normalize(cameraPosition - displacedWorld);
    vFresnel = 1.0 - abs(dot(worldNormal, viewDir));
    vFlowCoord = displacedWorld;

    gl_Position = projectionMatrix * viewMatrix * vec4(displacedWorld, 1.0);
    #include <logdepthbuf_vertex>
  }
`,qy=`
  precision highp float;
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uWindDirWorld;
  uniform float uIntensity;
  uniform float uSpeedNorm;
  uniform float uTime;
  uniform vec3 uShockColor;
  uniform vec3 uCoreColor;

  varying float vWindDot;
  varying float vTrailFrac;
  varying float vFresnel;
  varying vec3 vFlowCoord;

  float waveNoise(vec3 p) {
    float n = sin(p.x * 1.7 + sin(p.y * 2.3 + p.z * 1.3));
    n += 0.5 * sin(p.y * 3.1 - p.z * 2.7 + sin(p.x * 2.9));
    n += 0.25 * cos(p.z * 5.2 + p.x * 4.1 - p.y * 3.8);
    return n * 0.57 + 0.5;
  }

  void main() {
    if (uIntensity <= 0.01) discard;

    vec3 windDir = normalize(uWindDirWorld);
    float alongFlow = dot(vFlowCoord, windDir);
    vec3 crossFlow = vFlowCoord - windDir * alongFlow;

    // Plasma rushes rapidly aft past the part geometry
    float flowScroll = alongFlow * 0.45 + uTime * (15.0 + 18.0 * uSpeedNorm);
    float turb1 = waveNoise(crossFlow * 0.55 + windDir * flowScroll);
    float turb2 = waveNoise(crossFlow * 1.35 + windDir * (flowScroll * 1.65 + 4.2));
    float plasmaNoise = mix(turb1, turb2, 0.45);

    // Windward stagnation face glows hottest (white-gold core); trailing wake streaks fiery orange-red
    float frontGlow = smoothstep(-0.1, 0.8, vWindDot);
    float wakeGlow = vTrailFrac * (0.35 + 0.65 * plasmaNoise) * (1.0 - vTrailFrac * 0.42);
    float shoulder = pow(clamp(vFresnel, 0.0, 1.0), 1.4) * (0.4 + 0.6 * frontGlow);

    float hotMix = clamp(frontGlow * (0.65 + 0.45 * uSpeedNorm) * uIntensity + shoulder * 0.25, 0.0, 1.0);
    vec3 deepTailColor = uShockColor * vec3(0.95, 0.28, 0.14);
    vec3 col = mix(deepTailColor, uShockColor, clamp(frontGlow + plasmaNoise * 0.5, 0.0, 1.0));
    col = mix(col, uCoreColor, pow(hotMix, 1.45));

    float density = (frontGlow * 0.88 + wakeGlow * 0.85 + shoulder * 0.42) * uIntensity;
    float alpha = clamp(density * (0.62 + 0.48 * plasmaNoise), 0.0, 0.92);

    if (alpha < 0.015) discard;
    gl_FragColor = vec4(col * (1.05 + 0.9 * uIntensity), alpha);
    #include <logdepthbuf_fragment>
  }
`;function $y(){const s={uWindDirWorld:{value:new P(0,1,0)},uIntensity:{value:0},uSpeedNorm:{value:0},uTrailLength:{value:6},uTime:{value:0},uShockColor:{value:new kt(16739876)},uCoreColor:{value:new kt(16773314)}};return{material:new en({vertexShader:Xy,fragmentShader:qy,uniforms:s,transparent:!0,blending:mn,depthWrite:!1,side:De}),uniforms:s}}function Cr(s,t,e){s.traverse(n=>{n.userData.partUid=t,n.userData.isStack=e})}function Dd(s,t,e){const n=t*.5;if(!e)return n;const i=new P(0,1,0).applyEuler(new Ve(e[0],e[1],e[2])),a=Math.min(1,Math.abs(i.y)),o=Math.sqrt(Math.max(0,1-a*a));return n*a+s*o}function Ja(s,t){const{material:e,uniforms:n}=$y(),i=new Zt;i.visible=!1,s.updateMatrixWorld(!0);const a=s.matrixWorld.clone().invert(),o=r=>{if(!t.has(r)){if(r.isMesh){const l=r;if(l.geometry){const h=new z(l.geometry,e);a.clone().multiply(l.matrixWorld).decompose(h.position,h.quaternion,h.scale),h.frustumCulled=!1,i.add(h)}}for(const l of r.children)o(l)}};return o(s),{group:i,uniforms:n}}function Rr(s,t,e){if(s.aeroWing)return{frontalAreaM2:Math.max(2.4,s.aeroWing.planformAreaM2*.09),sideAreaM2:s.aeroWing.planformAreaM2*.65,wingPlanformM2:s.aeroWing.planformAreaM2,isWingPanel:!0,isFragileRadial:!1,maxTempK:s.aeroWing.maxTempK,maxQPa:s.aeroWing.maxQPa};if(s.power?.kind==="solar")return{frontalAreaM2:3.5,sideAreaM2:44,wingPlanformM2:82,isWingPanel:!0,isFragileRadial:!0,maxTempK:1350,maxQPa:18e3};if(s.radiator){const a=s.radiator.areaM2*.5;return{frontalAreaM2:2.2,sideAreaM2:a*.45,wingPlanformM2:a,isWingPanel:!0,isFragileRadial:!0,maxTempK:Math.max(1550,s.radiator.operatingTempK+420),maxQPa:s.id==="rad-wing-large"?42e3:32e3}}if(s.aerobrake){const a=Math.PI*t*t;return{frontalAreaM2:a,sideAreaM2:a*.35,wingPlanformM2:0,isWingPanel:!1,isFragileRadial:!1,maxTempK:s.aerobrake.maxSkinTempK,maxQPa:22e4}}if(s.parachute)return{frontalAreaM2:.45,sideAreaM2:.72,wingPlanformM2:0,isWingPanel:!1,isFragileRadial:!1,maxTempK:2250,maxQPa:185e3};if(s.attachMode==="radial")return{frontalAreaM2:Math.max(.8,t*e),sideAreaM2:Math.max(1.2,t*e*1.4),wingPlanformM2:0,isWingPanel:!1,isFragileRadial:!0,maxTempK:1750,maxQPa:85e3};const n=Math.PI*t*t,i=t*2*e;return{frontalAreaM2:n,sideAreaM2:i,wingPlanformM2:0,isWingPanel:!1,isFragileRadial:!1,maxTempK:s.shield?2250:1750,maxQPa:145e3}}function Nd(s,t){const e=new Zt,n=new Zt,i=new Zt,a=new Zt;e.add(n,i,a);const{layoutMap:o,totalHeightM:r}=Cd(s),l=new Map,h=[],c=[],d=[],p=[],u=[],f=[],M=[],g=[],m=new Map,y=[],S=!!t.enableReentryShaders;for(const _ of s.stack){const x=re[_.defId],b=o.get(_.uid);if(!x||!b)continue;const E=new Zt;E.position.set(0,b.y,0);const N=new Zt;_.offset&&N.position.set(_.offset[0],_.offset[1],_.offset[2]),_.rotation&&N.rotation.set(_.rotation[0],_.rotation[1],_.rotation[2]);const R=mo(x,_,t.cutaway);N.add(R.group),E.add(N);let C=null,L=null;if(S){const k=new Set(R.plumeGroups.map(Y=>Y.group)),V=Ja(R.group,k);N.add(V.group),C=V.group,L=V.uniforms}Cr(E,_.uid,!0),n.add(E);const O=_.offset?.[0]??0,H=_.offset?.[1]??0,B=_.offset?.[2]??0,G=new P(O,b.y+H,B),X=new Kt().setFromEuler(N.rotation);l.set(_.uid,{uid:_.uid,defId:x.id,position:G.clone(),quaternion:X.clone(),radius:b.radius,height:b.height}),m.set(_.uid,{uid:_.uid,primary:N,mirrors:[],placement:"stack"}),h.push(...R.radiatorMaterials),c.push(...R.tpsMaterials),d.push(...R.plumeGroups),p.push(...R.solarPivots),u.push(...R.landingLegs);const nt=[];R.group.traverse(k=>{if(k.isMesh){const V=k;M.push(V),g.push(V),nt.push(V)}});const dt=Rr(x,b.radius,b.height),Mt=x.customizableHabitat?Yi(_.habConfig??We).totalMassKg:x.dryMassKg;if(y.push({uid:_.uid,parentUid:_.parentUid,copyIndex:0,defId:x.id,name:x.shortName,placement:"stack",anchorGroup:E,unitGroup:N,aeroLiftCoeff:.32,panelFaceNormalLocal:new P(0,0,1),reentryGroup:C,reentryUniforms:L,occluderMeshes:nt,localCenter:G.clone(),radiusM:b.radius,heightM:b.height,frontalAreaM2:dt.frontalAreaM2,sideAreaM2:dt.sideAreaM2,wingPlanformM2:dt.wingPlanformM2,isWingPanel:dt.isWingPanel,isAerobrakeShield:!!x.aerobrake,isFragileRadial:!1,isCrewPart:!!(x.customizableHabitat||(x.crewCapacity??0)>0),dryMassKg:Mt,tankPropellant:x.tank?.propellant,tankCapacityKg:x.tank?.capacityKg??0,maxTempK:dt.maxTempK,maxQPa:dt.maxQPa,tempK:285,heatFluxKWm2:0,lastDragN:0,detached:!1}),t.selectedUid===_.uid){const k=new Se({color:3725055,wireframe:!0,transparent:!0,opacity:.4}),V=new z(new mt(b.radius+.16,b.radius+.16,b.height+.12,24,1,!0),k);V.position.copy(G),V.quaternion.copy(X),i.add(V)}}const v=s.radials.filter(_=>_.placement==="node"),w=new Set,A=new Set;for(let _=0;_<Math.max(1,v.length);_++){let x=!1;for(const b of v){if(w.has(b.uid))continue;const E=re[b.defId];if(!E||!b.parentUid)continue;const N=l.get(b.parentUid);if(!N)continue;w.add(b.uid),x=!0;const R=wo(E,b.habConfig),C=R.diameter*.5,L=R.height,O=new P(b.attachLocalPos?.[0]??N.radius,b.attachLocalPos?.[1]??0,b.attachLocalPos?.[2]??0),H=new P(b.attachDir?.[0]??1,b.attachDir?.[1]??0,b.attachDir?.[2]??0).normalize(),B=`${b.parentUid}:${Math.round(H.x)}:${Math.round(H.y)}:${Math.round(H.z)}`;A.add(B);const G=O.clone().applyQuaternion(N.quaternion).add(N.position),X=H.clone().applyQuaternion(N.quaternion).normalize(),nt=new Kt().setFromUnitVectors(new P(0,1,0),X),dt=Dd(C,L,b.rotation),Mt=new Zt;Mt.position.copy(G).addScaledVector(X,dt),Mt.quaternion.copy(nt);const k=new Zt;b.offset&&k.position.set(b.offset[0],b.offset[1],b.offset[2]),b.rotation&&k.rotation.set(b.rotation[0],b.rotation[1],b.rotation[2]);const V=mo(E,b,t.cutaway);k.add(V.group),Mt.add(k);let Y=null,Z=null;if(S){const J=new Set(V.plumeGroups.map(ct=>ct.group)),F=Ja(V.group,J);k.add(F.group),Y=F.group,Z=F.uniforms}Cr(Mt,b.uid,!0),n.add(Mt);const gt=nt.clone().multiply(new Kt().setFromEuler(k.rotation)),yt=Mt.position.clone().add(k.position.clone().applyQuaternion(nt));l.set(b.uid,{uid:b.uid,defId:E.id,position:yt.clone(),quaternion:gt.clone(),radius:C,height:L}),m.set(b.uid,{uid:b.uid,primary:k,mirrors:[],placement:"node"}),h.push(...V.radiatorMaterials),c.push(...V.tpsMaterials),d.push(...V.plumeGroups),p.push(...V.solarPivots),u.push(...V.landingLegs);const St=[];V.group.traverse(J=>{if(J.isMesh){const F=J;M.push(F),g.push(F),St.push(F)}});const It=Rr(E,C,L),j=E.customizableHabitat?Yi(b.habConfig??We).totalMassKg:E.dryMassKg;if(y.push({uid:b.uid,parentUid:b.parentUid,copyIndex:0,defId:E.id,name:E.shortName,placement:"node",anchorGroup:Mt,unitGroup:k,aeroLiftCoeff:.32,panelFaceNormalLocal:new P(0,0,1),reentryGroup:Y,reentryUniforms:Z,occluderMeshes:St,localCenter:yt.clone(),radiusM:C,heightM:L,frontalAreaM2:It.frontalAreaM2,sideAreaM2:It.sideAreaM2,wingPlanformM2:It.wingPlanformM2,isWingPanel:It.isWingPanel,isAerobrakeShield:!!E.aerobrake,isFragileRadial:!1,isCrewPart:!!(E.customizableHabitat||(E.crewCapacity??0)>0),dryMassKg:j,tankPropellant:E.tank?.propellant,tankCapacityKg:E.tank?.capacityKg??0,maxTempK:It.maxTempK,maxQPa:It.maxQPa,tempK:285,heatFluxKWm2:0,lastDragN:0,detached:!1}),t.selectedUid===b.uid){const J=new z(new mt(C+.16,C+.16,L+.12,24,1,!0),new Se({color:3725055,wireframe:!0,transparent:!0,opacity:.45}));J.position.copy(yt),J.quaternion.copy(gt),i.add(J)}}if(!x)break}for(const _ of s.radials){if(_.placement!=="radial")continue;const x=re[_.defId];if(!x||!_.parentUid)continue;const b=l.get(_.parentUid);if(!b)continue;const E=_.radialHeightFrac??.5,N=_.radialAngle??0,R=(E-.5)*b.height,C=_.symmetry||1,L=[];for(let O=0;O<C;O++){const H=N+O*Math.PI*2/C,B=mo(x,_,t.cutaway),G=x.radialOrientation==="vertical",X=!!x.tank,nt=G?b.radius+x.diameter*.5+(X?.18:.05):b.radius-.06,Mt=new P(Math.cos(H)*nt,R,Math.sin(H)*nt).clone().applyQuaternion(b.quaternion).add(b.position),k=b.quaternion.clone().multiply(new Kt().setFromAxisAngle(new P(0,1,0),-H)),V=new Zt;V.position.copy(Mt),V.quaternion.copy(k);const Y=new Zt;if(_.offset&&Y.position.set(_.offset[0],_.offset[1],_.offset[2]),_.rotation&&Y.rotation.set(_.rotation[0],_.rotation[1],_.rotation[2]),G){const pt=x.diameter*.52+.22,ot=new qn({color:3818580,metalness:.75,roughness:.35});if(X)for(const ft of[x.height*.28,-x.height*.28]){const At=new z(new jt(pt,.36,.34),ot);At.position.set(-pt*.52,ft,0),Y.add(At)}else{const ft=new z(new jt(pt,.45,.35),ot);ft.position.set(-pt*.5,x.height*.25,0),Y.add(ft)}}Y.add(B.group),V.add(Y);const Z=B.solarPivots[0];let gt=null,yt=null;if(S){const pt=new Set([...B.plumeGroups.map(ot=>ot.group),...B.parachutes.map(ot=>ot.canopyPivot)]);if(Z&&Z instanceof Zt){const ot=Ja(Z,pt);Z.add(ot.group),gt=ot.group,yt=ot.uniforms}else{const ot=Ja(B.group,pt);Y.add(ot.group),gt=ot.group,yt=ot.uniforms}}Cr(V,_.uid,!1),n.add(V),L.push(Y),h.push(...B.radiatorMaterials),c.push(...B.tpsMaterials),d.push(...B.plumeGroups),p.push(...B.solarPivots),u.push(...B.landingLegs),f.push(...B.parachutes);const St=[];B.group.traverse(pt=>{if(pt.isMesh){const ot=pt;g.push(ot),St.push(ot)}});const It=Rr(x,x.diameter/2,x.height),j=x.power?.kind==="solar"?7.2:x.id==="aero-wing-delta"?5.6:x.id==="aero-wing-fin"?3.4:x.id==="rad-wing-large"?8:x.id==="rad-wing-med"?5.6:x.id==="rad-panel-compact"?3:G?0:1.5,J=new P(j,0,0).applyEuler(Y.rotation).add(Y.position).applyQuaternion(k).add(Mt),F=x.power?.kind==="solar",ct=B.landingLegs[0],rt=B.parachutes[0];if(y.push({uid:_.uid,parentUid:_.parentUid,copyIndex:O,defId:x.id,name:C>1?`${x.shortName} #${O+1}`:x.shortName,placement:"radial",anchorGroup:V,unitGroup:Y,solarPivot:Z,landingLegRig:ct,parachuteRig:rt,aeroLiftCoeff:x.aeroWing?.liftCoeff??(It.isWingPanel?1.18:.32),panelFaceNormalLocal:F?new P(0,1,0):new P(0,0,1),reentryGroup:gt,reentryUniforms:yt,occluderMeshes:St,localCenter:J,radiusM:Math.max(x.diameter/2,j*.45),heightM:x.height,frontalAreaM2:It.frontalAreaM2,sideAreaM2:It.sideAreaM2,wingPlanformM2:It.wingPlanformM2,isWingPanel:It.isWingPanel,isAerobrakeShield:!1,isFragileRadial:!X&&It.isFragileRadial,isCrewPart:!!(x.customizableHabitat||(x.crewCapacity??0)>0),dryMassKg:x.dryMassKg,tankPropellant:x.tank?.propellant,tankCapacityKg:x.tank?.capacityKg??0,maxTempK:It.maxTempK,maxQPa:It.maxQPa,tempK:285,heatFluxKWm2:0,lastDragN:0,detached:!1}),t.selectedUid===_.uid){const pt=new z(new Ae(.55,12,10),new Se({color:3725055,wireframe:!0,transparent:!0,opacity:.72}));pt.position.copy(Mt),i.add(pt)}}L.length>0&&m.set(_.uid,{uid:_.uid,primary:L[0],mirrors:L.slice(1),placement:"radial"})}const T=[];if(t.showAttachNodes){const _=new Se({color:3336330,transparent:!0,opacity:.85}),x=new Se({color:3725055,transparent:!0,opacity:.88}),b=new Se({color:12124128,wireframe:!0,transparent:!0,opacity:.65}),E=(R,C,L=.72)=>{const O=new z(new Ae(L,16,12),_.clone());O.position.set(0,R,0);const H=new z(new Ae(L*1.35,12,10),b);O.add(H),a.add(O);const B={mesh:O,kind:"stack",insertIndex:C,worldPos:new P(0,R,0),worldDir:new P(0,C===0?1:-1,0)};O.userData.attachNodeHandle=B,T.push(B)},N=(R,C,L,O=.56)=>{const H=`${R.uid}:${Math.round(L[0])}:${Math.round(L[1])}:${Math.round(L[2])}`;if(A.has(H))return;const B=new P(C[0],C[1],C[2]).applyQuaternion(R.quaternion).add(R.position),G=new P(L[0],L[1],L[2]).applyQuaternion(R.quaternion).normalize(),X=new z(new Ae(O,16,12),x.clone());X.position.copy(B);const nt=new z(new Ae(O*1.38,12,10),b);X.add(nt),a.add(X);const dt={mesh:X,kind:"side",parentUid:R.uid,attachLocalPos:C,attachDir:L,worldPos:B,worldDir:G};X.userData.attachNodeHandle=dt,T.push(dt)};if(s.stack.length===0)E(0,0,1);else{const R=o.get(s.stack[0].uid);R&&E(R.y+R.height/2+.45,0,.8);for(let L=0;L<s.stack.length-1;L++){const O=o.get(s.stack[L].uid);O&&E(O.y-O.height/2,L+1,.52)}const C=o.get(s.stack[s.stack.length-1].uid);C&&E(C.y-C.height/2-.45,s.stack.length,.8)}for(const R of l.values()){const C=re[R.defId];if(C&&C.hasSideAttachPorts){const L=R.radius*.92+.3;N(R,[L,0,0],[1,0,0],.58),N(R,[-L,0,0],[-1,0,0],.58),N(R,[0,0,L],[0,0,1],.58),N(R,[0,0,-L],[0,0,-1],.58)}}for(const R of v){const C=l.get(R.uid),L=re[R.defId];!C||!L||L.engine||N(C,[0,C.height*.5+.2,0],[0,1,0],.54)}}if(t.showRadOverlay)for(const _ of s.stack){const x=re[_.defId],b=o.get(_.uid);if(!x||!b)continue;const E=(x.power?.radSvHr1m??0)+(x.engine?.activeRadSvHr1m??0);if(E>10){const N=Math.min(14,3.8+Math.log10(E)*2.4),R=new z(new Ae(N,24,18),new Se({color:16726876,transparent:!0,opacity:.14,depthWrite:!1}));R.position.set(0,b.y,0),i.add(R);const C=new z(new Ae(N,14,10),new Se({color:16734842,transparent:!0,opacity:.28,wireframe:!0}));C.position.set(0,b.y,0),i.add(C)}if(x.shield){const N=Math.max(16,r*.72),R=x.shield.coneHalfAngleDeg*Math.PI/180,C=b.radius+Math.tan(R)*N*.45,L=new z(new mt(C,b.radius*1.05,N,28,1,!0),new Se({color:3336330,transparent:!0,opacity:.11,side:De,depthWrite:!1}));L.position.set(0,b.y+N/2+b.height*.35,0),i.add(L)}}if(t.showComOverlay&&t.analysis){const[_,x,b]=t.analysis.centerOfMass,[E,N,R]=t.analysis.centerOfPressure,C=new P(_,x,b),L=new P(E,N,R),O=new Zt;O.position.copy(C);const H=new z(new Ae(.92,20,16),new Se({color:16764966,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.96}));H.renderOrder=50,O.add(H);const B=new Se({color:724758,depthTest:!1,depthWrite:!1}),G=new Se({color:16764966,depthTest:!1,depthWrite:!1});for(const j of[[0,0,0],[Math.PI/2,0,0],[0,Math.PI/2,0]]){const J=new z(new Fe(1.38,.1,10,32),B);J.rotation.set(j[0],j[1],j[2]),J.renderOrder=51,O.add(J);const F=new z(new Fe(1.56,.055,8,32),G);F.rotation.set(j[0],j[1],j[2]),F.renderOrder=51,O.add(F)}const X=new mt(.055,.055,4.4,8),nt=new z(X,G);nt.renderOrder=51;const dt=new z(X,G);dt.rotation.z=Math.PI/2,dt.renderOrder=51;const Mt=new z(X,G);Mt.rotation.x=Math.PI/2,Mt.renderOrder=51,O.add(dt,nt,Mt),i.add(O);const k=new Zt;k.position.copy(L);const V=new z(new Ae(.88,20,16),new Se({color:2537727,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.94}));V.renderOrder=52,k.add(V);const Y=new Se({color:6480639,depthTest:!1,depthWrite:!1}),Z=new z(new Fe(1.42,.085,10,32),Y);Z.rotation.x=Math.PI/2,Z.renderOrder=53,k.add(Z);const gt=new jt(2.8,.14,.55),yt=new z(gt,Y);yt.renderOrder=53;const St=new z(gt,Y);St.rotation.y=Math.PI/2,St.renderOrder=53,k.add(yt,St);const It=new Ss(new P(0,1,0),new P(0,0,0),4.4,3725055,1.25,.72);if(It.traverse(j=>{const J=j.material;J&&!Array.isArray(J)&&(J.depthTest=!1,J.depthWrite=!1),j.renderOrder=53}),k.add(It),i.add(k),C.distanceTo(L)>.2){const j=t.analysis.aeroStaticMarginM,J=j>.4?3336330:j>-.4?16756782:16731498,F=new _e().setFromPoints([C,L]),ct=new En(F,new wi({color:J,depthTest:!1,depthWrite:!1}));ct.renderOrder=49,i.add(ct)}if(t.analysis.totalThrustKN>0){const j=Math.max(8,r*.35),J=new Ss(new P(0,1,0),new P(_,-r/2-2,b),j,16737996,2.2,1.2);i.add(J)}}return t.analysis&&h.length>0&&Co(h,t.analysis.equilibriumTempK),{root:e,partsGroup:n,overlayGroup:i,nodesGroup:a,attachNodes:T,stackHitMeshes:M,allPartMeshes:g,radiatorMaterials:h,tpsMaterials:c,plumes:d,solarPivots:p,landingLegs:u,parachutes:f,layoutMap:o,partFrames:l,transformBindings:m,flightParts:y,totalHeightM:r}}const Qe=new kt;function Co(s,t){vy(t,Qe);const e=t<520?0:Math.min(2.6,.35+(t-520)/600*1.45);for(const n of s)n.emissive.copy(Qe),n.emissiveIntensity=e}function Yy(s,t,e,n,i,a,o,r=0,l=.016){const h=Math.max(0,Math.min(1,r)),c=Math.pow(h,.44),d=Math.max(0,Math.min(1,(h-.025)/.36)),p=Math.min(.05,Math.max(.004,l));for(const u of s){const f=re[u.defId];if(!f?.engine)continue;const M=f.engine,g=u.engineClass,m=g==="vasimr"||g==="ion",y=t*(e.has(u.defId)&&n(u.defId)?1:0)*(m?i:1);if(y<=.005){u.group.visible=!1,u.light&&(u.light.intensity=0);continue}u.group.visible=!0;const S=u.uid.length*2.13,v=Math.max(.28,u.nozzleR),w=Math.max(.68,Math.min(1.55,Math.pow(Math.max(15,M.thrustKN)/650,.26))),A=Math.max(.75,Math.min(2.1,M.ispSec/420)),T=g==="chemical"?.94+.06*Math.sin(o*58+S)+.03*Math.cos(o*93):g==="gas-ntr"?.95+.055*Math.sin(o*38+S):.98+.02*Math.sin(o*24+S),_=u.coreUniforms,x=u.outerUniforms;let b=18*w,E=22*w,N=3.2*A,R=.12,C=5.4*A,L=.62,O=5.2,H=4.6,B=3.8,G=.35,X=1;if(g==="chemical")b=(15+c*8.5)*w*(.42+.68*y)*T,E=b*(1.28-c*.12),N=4.1,R=.06,C=6.8,L=.68,O=5.6,H=6.2+c*2.2,B=5.2,G=.42,X=1.15,_.uCoreColor.value.setRGB(.95,.92,1),_.uMidColor.value.setRGB(.46-c*.16,.56-c*.04,1),_.uTailColor.value.setRGB(.98*c+.44*(1-c),.44*c+.52*(1-c),.12*c+.98*(1-c)),x.uCoreColor.value.setRGB(1,.74-c*.12,.46-c*.28),x.uMidColor.value.setRGB(.54*(1-c)+1*c,.48*(1-c)+.48*c,.98*(1-c)+.1*c),x.uTailColor.value.setRGB(.38*(1-c)+.96*c,.34*(1-c)+.24*c,.86*(1-c)+.04*c),_.uBrightness.value=(.42+c*.24)*y,x.uBrightness.value=(.28+c*.34)*y,_.uPinchAmp.value=c*.28,x.uPinchAmp.value=c*.16,_.uShockIntensity.value=d*.58,x.uShockIntensity.value=d*.14,_.uTurbAmp.value=.05+c*.06,x.uTurbAmp.value=.08+c*.12,_.uWaveAmp.value=0,x.uWaveAmp.value=0,u.shockMat.uniforms.uColor.value.setRGB(.58,.82,1),u.shockMat.uniforms.uCoreColor.value.setRGB(1,.96,.88);else if(g==="solid-ntr")b=(17.5+c*6.5)*w*(.45+.65*y)*T,E=b*1.24,N=3.6,R=.08,C=5.6,L=.52,O=5,H=5.5+c*1.6,B=4.2,G=.34,X=1.05,_.uCoreColor.value.setRGB(1,1,1),_.uMidColor.value.setRGB(.76,.94,1),_.uTailColor.value.setRGB(.46,.82,1),x.uCoreColor.value.setRGB(.86,.96,1),x.uMidColor.value.setRGB(.54,.85,1),x.uTailColor.value.setRGB(.32,.66,.98),_.uBrightness.value=(.48+c*.26)*y,x.uBrightness.value=(.24+c*.24)*y,_.uPinchAmp.value=c*.24,x.uPinchAmp.value=c*.12,_.uShockIntensity.value=d*.52,x.uShockIntensity.value=d*.12,_.uTurbAmp.value=.035+c*.04,x.uTurbAmp.value=.055+c*.07,_.uWaveAmp.value=0,x.uWaveAmp.value=0,u.shockMat.uniforms.uColor.value.setRGB(.68,.92,1),u.shockMat.uniforms.uCoreColor.value.setRGB(1,1,1);else if(g==="gas-ntr")b=(24+c*7.5)*w*(.48+.68*y)*T,E=b*1.26,N=4.2,R=.16,C=6.5,L=.72,O=4.5,H=7.4+c*2,B=4.8,G=.48,X=1.35,_.uCoreColor.value.setRGB(.95,1,1),_.uMidColor.value.setRGB(.36,.96,1),_.uTailColor.value.setRGB(.14,.74,1),x.uCoreColor.value.setRGB(.62,.98,1),x.uMidColor.value.setRGB(.22,.86,1),x.uTailColor.value.setRGB(.18,.48,1),_.uBrightness.value=(.62+c*.3)*y,x.uBrightness.value=(.34+c*.28)*y,_.uPinchAmp.value=c*.26,x.uPinchAmp.value=c*.14,_.uShockIntensity.value=d*.58,x.uShockIntensity.value=d*.16,_.uTurbAmp.value=.06+c*.07,x.uTurbAmp.value=.09+c*.1,_.uWaveAmp.value=0,x.uWaveAmp.value=0,u.shockMat.uniforms.uColor.value.setRGB(.32,.96,1),u.shockMat.uniforms.uCoreColor.value.setRGB(1,1,1);else if(g==="vasimr"){b=(12+a*13.5)*(.48+.65*y)*T,E=b*1.18,N=1.85-a*1.25,R=.18,C=3.2-a*1.85,L=.42,O=3.4,H=4.2+a*3.6,B=2.6-a*1.3,G=.36,X=.95-a*.25;const ct=.84-a*.19;Qe.setHSL(ct,.92,.86),_.uCoreColor.value.copy(Qe),Qe.setHSL(ct,.95,.62),_.uMidColor.value.copy(Qe),Qe.setHSL(ct-.05,.92,.48),_.uTailColor.value.copy(Qe),Qe.setHSL(ct,.88,.68),x.uCoreColor.value.copy(Qe),Qe.setHSL(ct-.03,.92,.54),x.uMidColor.value.copy(Qe),Qe.setHSL(ct-.08,.9,.38),x.uTailColor.value.copy(Qe),_.uBrightness.value=.72*y,x.uBrightness.value=(.34-a*.08)*y,_.uPinchAmp.value=c*.14,x.uPinchAmp.value=c*.08,_.uShockIntensity.value=d*.35,x.uShockIntensity.value=0,_.uTurbAmp.value=.03,x.uTurbAmp.value=.05,_.uWaveAmp.value=.85,x.uWaveAmp.value=.55}else b=13.5*(.48+.62*y),E=b*1.15,N=.48,R=.16,C=1.05,L=.32,O=2,H=3.8,B=.95,G=.28,X=.62,_.uCoreColor.value.setRGB(.76,1,1),_.uMidColor.value.setRGB(.18,.92,1),_.uTailColor.value.setRGB(.08,.62,1),x.uCoreColor.value.setRGB(.32,.94,1),x.uMidColor.value.setRGB(.12,.78,1),x.uTailColor.value.setRGB(.06,.48,.96),_.uBrightness.value=.68*y,x.uBrightness.value=.28*y,_.uPinchAmp.value=0,x.uPinchAmp.value=0,_.uShockIntensity.value=0,x.uShockIntensity.value=0,_.uTurbAmp.value=.015,x.uTurbAmp.value=.025,_.uWaveAmp.value=0,x.uWaveAmp.value=0;const nt=g==="ion"?v*.25:v;_.uTime.value=o+S,_.uThrottle.value=y,_.uNozzleR.value=nt,_.uLength.value=b,_.uStartRad.value=g==="chemical"?.86-c*.1:.84,_.uExpansion.value=N*(1-c)+R*c,_.uExpPower.value=1.28-c*.32,_.uShockFreq.value=O,_.uFlowSpeed.value=H,_.uNoiseScale.value=g==="vasimr"?4.2:5.6,_.uEdgeSoftness.value=1.35+(1-c)*.45,x.uTime.value=o+S+1.7,x.uThrottle.value=y,x.uNozzleR.value=nt,x.uLength.value=E,x.uStartRad.value=g==="chemical"?1.02-c*.06:.98,x.uExpansion.value=C*(1-c)+L*c,x.uExpPower.value=1.18-c*.24,x.uShockFreq.value=O,x.uFlowSpeed.value=H*.82,x.uNoiseScale.value=4.2,x.uEdgeSoftness.value=1.95+(1-c)*.65;const dt=!m&&d>.02;if(u.shockGroup.visible=dt,dt){const ct=u.shockMeshes.length,rt=b/(O*1.04);u.shockMat.uniforms.uOpacity.value=Math.min(.95,d*.92*y*T);for(let pt=0;pt<ct;pt++){const ot=u.shockMeshes[pt],ft=-(pt+.54)*rt;if(-ft>b*.86){ot.visible=!1;continue}ot.visible=!0;const At=Math.pow(1-pt/(ct+.5),.68),U=.93+.1*Math.sin(o*52+pt*1.45+S),I=v*(.5+(1-c)*.26)*At*U,$=rt*.34*At*(.88+c*.22);ot.position.set(0,ft,0),ot.scale.set(I,$,I)}}const Mt=u.particleCount,k=B*(1-c)+G*c,V=u.positions,Y=u.colors,Z=u.sizes,gt=u.alphas,yt=u.ages,St=u.seeds,It=H*.44,j=(1.35+(1-c)*1.05)*v*X;for(let ct=0;ct<Mt;ct++){const rt=St[ct*3],pt=St[ct*3+1],ot=St[ct*3+2];let ft=yt[ct]+p*It*(.78+ot*.48);ft>=1&&(ft-=Math.floor(ft)),yt[ct]=ft;const At=-.1-ft*E*1.04,U=Math.sin(ft*O*Math.PI*2-o*16),I=1-c*.2*U*Math.exp(-ft*1.4),$=Math.pow(ft,1.24-c*.28);if(g==="ion"){const Tt=ct%4/4*Math.PI*2+Math.PI*.25,Rt=v*.52,_t=(.12+$*k*.34)*Math.sqrt(rt),Gt=pt+o*1.6;V[ct*3]=Math.cos(Tt)*Rt+Math.cos(Gt)*_t,V[ct*3+1]=At,V[ct*3+2]=Math.sin(Tt)*Rt+Math.sin(Gt)*_t}else{const Lt=Math.pow(rt,.65+c*.35),Tt=v*(.76+$*k)*I,Rt=g==="gas-ntr"?o*6.4+ft*7.5:g==="vasimr"?o*(3.6+a*4.2)+ft*9:o*2.4,_t=pt+Rt,Gt=Tt*Lt,Wt=(ot-.5)*(.18+ft*(.45+c*.42))*v;V[ct*3]=Math.cos(_t)*Gt+Wt,V[ct*3+1]=At,V[ct*3+2]=Math.sin(_t)*Gt-Wt*.65}const it=g==="chemical"&&c>.2&&ot>.84,lt=dt&&rt<.32?Math.pow(Math.max(0,Math.sin(ft*O*Math.PI)),7)*d*(1-ft*.5):0;let at=1,Ut=1,xt=1,Pt=.24;if(g==="chemical")if(it)at=1,Ut=.84-ft*.45,xt=.35-ft*.3,Pt=(.55+c*.35)*(1-ft)*y;else{const Lt=.48+(1-ft)*.52,Tt=.54+(1-ft)*.38,Rt=1,_t=rt<.38?.68+(1-ft)*.32:1,Gt=rt<.38?.76+(1-ft)*.22:.72-ft*.44,Wt=rt<.38?1:Math.max(.08,.38-ft*.34);at=Math.min(1,Lt*(1-c)+_t*c+lt*.35),Ut=Math.min(1,Tt*(1-c)+Gt*c+lt*.32),xt=Math.min(1,Rt*(1-c)+Wt*c+lt*.3),Pt=(.11+c*.08+lt*.2)*Math.pow(1-ft,.92)*y}else if(g==="solid-ntr")at=Math.min(1,.74+(1-ft)*.26+lt*.2),Ut=Math.min(1,.92+(1-ft)*.08+lt*.08),xt=1,Pt=(.11+c*.08+lt*.18)*Math.pow(1-ft,.94)*y;else if(g==="gas-ntr")at=Math.min(1,.34+(1-ft)*.66+lt*.35),Ut=Math.min(1,.92+(1-ft)*.08),xt=1,Pt=(.15+c*.1+lt*.22)*Math.pow(1-ft,.84)*y;else if(g==="vasimr"){const Lt=Math.pow(Math.max(0,Math.sin((ft*5.2-o*(H*.55))*Math.PI)),4),Tt=.84-a*.19;Qe.setHSL(Tt,.92,.6+Lt*.22+(1-ft)*.12),at=Qe.r,Ut=Qe.g,xt=Qe.b,Pt=(.18+Lt*.22)*Math.pow(1-ft,.9)*y}else at=.18+(1-ft)*.36,Ut=.9+(1-ft)*.1,xt=1,Pt=.2*Math.pow(1-ft,.95)*y;const qt=Math.min(1,ft*18);Y[ct*3]=at,Y[ct*3+1]=Ut,Y[ct*3+2]=xt,gt[ct]=Math.min(.92,Pt*qt);const vt=it?.28+ft*.22:.72+ft*(2.8-c*1.45);Z[ct]=j*vt*(.76+ot*.54)*(1+lt*.35)}const J=u.points.geometry;J.getAttribute("position").needsUpdate=!0,J.getAttribute("aColor").needsUpdate=!0,J.getAttribute("aSize").needsUpdate=!0,J.getAttribute("aAlpha").needsUpdate=!0,u.throatGlow.scale.set((.92+.24*y)*T,.38+.24*c,(.92+.24*y)*T);const F=u.throatGlow.material;if(F.opacity=Math.min(.96,(.55+.4*y)*T),g==="chemical"?F.color.setRGB(1,.9-c*.06,.78-c*.22):g==="vasimr"&&F.color.setHSL(.84-a*.19,.9,.76),u.light){const ct=(g==="gas-ntr"?12:g==="chemical"?7.2+c*4.5:g==="solid-ntr"?6.2:g==="vasimr"?4.4:2.8)*w;u.light.intensity=ct*y*T,g==="chemical"?u.light.color.setRGB(1,.72-c*.14,.56-c*.38):g==="vasimr"&&u.light.color.setHSL(.84-a*.19,.9,.65)}}}const Fi=9.80665,Ir=5670374419e-17;class jy{celestialScene;celestialCamera;shipScene;shipCamera;flareScene;controls;camLocalProxy;cameraMode="auto";lastEffectiveCamMode="orbital";camFrameQuat=new Kt;freeFrameQuat=new Kt;camRollOffsetQuat=new Kt;savedFlightCamPos=null;savedMapCamPosByBody={};celestialLabels=[];lastNavballState=null;onCameraModeChange;onVelocityModeChange;onAeroOverlayChange;onChutesChange;active=!1;blueprint=null;baseAnalysis=null;vessel=null;cutaway=!1;bodyId="earth";pos={x:6821e3,y:0,z:0};vel={x:0,y:0,z:-7640};metSec=0;lastPreset="leo";shipQuat=new Kt;angularVel=new P;throttle=0;timeWarp=1;sasMode="prograde";velocityMode="orbital";mapView=!1;solarFeatherMode=!1;landingGearDeployed=!1;gearDeployFrac=0;chutesArmed=!1;aeroOverlayEnabled=!1;inGroundContact=!1;lastRadarAltM=45e4;contactPointsTouching=0;propCurrent={lh2:0,methalox:0,argon:0,xenon:0};propMax={lh2:0,methalox:0,argon:0,xenon:0};enabledEngineDefs=new Set;reactorOnline=!0;vasimrMode=.5;batteryKWh=40;batteryMaxKWh=40;coreTempK=310;skinTempK=285;cumulativeDoseMSv=0;speActive=!1;recentPartLossMessages=[];destroyed=!1;softLanded=!1;landedBodyFixedPos=null;landedBodyFixedQuat=new Kt;destructionReport=null;peakHeatFluxKWm2=0;peakSkinTempK=285;peakDragG=0;keys=new Set;celestialSunLight;celestialAmbientLight;skyboxMesh;bodyMeshes;atmosphereShaders={};earthClouds=null;orbitLine;mapReferenceOrbits;planetOrbitRings={};mapShipBeacon;shipSunLight;shipAmbientLight;progradeArrow;terrainLOD;aeroOverlayGroup;aeroDragArrows=[];aeroLiftArrows=[];aeroNetArrow;sunFlare;shipRaycaster=new Ql;sunShipVisibility=1;viewportW=window.innerWidth;viewportH=window.innerHeight;plasmaFxGroup;plasmaLight;streakPositions;streakSpeeds;streakLengths;streakLines;debrisGroup;debrisPieces=[];detachedBodies=[];hadDetachedParts=!1;localFlashes=[];blastFlash=null;blastShockRing=null;blastAgeSec=0;lastTelemetry=null;constructor(t,e){const n=t.clientWidth/Math.max(1,t.clientHeight);this.viewportW=t.clientWidth,this.viewportH=t.clientHeight,this.celestialScene=new ho,this.celestialScene.background=new kt(132106),this.celestialCamera=new cn(50,n,.005,4e9),this.celestialCamera.position.set(0,0,0),this.celestialAmbientLight=new bl(8959206,856864,.25),this.celestialScene.add(this.celestialAmbientLight),this.celestialSunLight=new So(16777215,3.1),this.celestialSunLight.position.set(1e3,100,0),this.celestialScene.add(this.celestialSunLight),this.skyboxMesh=this.createMilkyWaySkybox(),this.celestialScene.add(this.skyboxMesh),this.bodyMeshes=this.createCelestialMeshes();for(const l of Object.keys(this.bodyMeshes))this.celestialScene.add(this.bodyMeshes[l]);const i=new _e,a=new wi({color:3725055,transparent:!0,opacity:.78});this.orbitLine=new En(i,a),this.orbitLine.frustumCulled=!1,this.celestialScene.add(this.orbitLine),this.mapReferenceOrbits=new Zt,this.celestialScene.add(this.mapReferenceOrbits),this.initPlanetOrbitRings(),this.mapShipBeacon=new z(new _i(4.5,0),new Se({color:3336330})),this.mapShipBeacon.visible=!1,this.celestialScene.add(this.mapShipBeacon),this.shipScene=new ho,this.shipCamera=new cn(50,n,.15,18e4),this.shipCamera.position.set(28,16,36),this.terrainLOD=new Fy,this.shipScene.add(this.terrainLOD.group),this.shipAmbientLight=new bl(8959206,1054760,.42),this.shipScene.add(this.shipAmbientLight),this.shipSunLight=new So(16777215,3.1),this.shipSunLight.position.set(1e3,100,0),this.shipScene.add(this.shipSunLight),this.camLocalProxy=new cn(50,n,.15,18e4),this.camLocalProxy.position.set(28,16,36),this.controls=new Pd(this.camLocalProxy,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.minPolarAngle=.06,this.controls.maxPolarAngle=Math.PI-.06,this.controls.minDistance=6,this.controls.maxDistance=2400,this.controls.enabled=!1,this.progradeArrow=new Ss(new P(0,1,0),new P(0,0,0),14,3336330,2.2,1),this.progradeArrow.visible=!1,this.shipScene.add(this.progradeArrow),this.aeroOverlayGroup=new Zt,this.aeroOverlayGroup.visible=!1,this.aeroNetArrow=new Ss(new P(0,-1,0),new P(0,0,0),10,16766011,2,1.15),this.aeroOverlayGroup.add(this.aeroNetArrow),this.shipScene.add(this.aeroOverlayGroup),this.plasmaFxGroup=new Zt,this.plasmaFxGroup.visible=!1,this.plasmaLight=new gd(16742195,0,110),this.plasmaLight.position.set(0,14,0);const o=70;this.streakPositions=new Float32Array(o*6),this.streakSpeeds=new Float32Array(o),this.streakLengths=new Float32Array(o);for(let l=0;l<o;l++){const h=Math.random()*Math.PI*2,c=2.2+Math.random()*6.5,d=Math.cos(h)*c,p=10-Math.random()*68,u=Math.sin(h)*c,f=3.5+Math.random()*6.5;this.streakPositions[l*6]=d,this.streakPositions[l*6+1]=p,this.streakPositions[l*6+2]=u,this.streakPositions[l*6+3]=d,this.streakPositions[l*6+4]=p-f,this.streakPositions[l*6+5]=u,this.streakSpeeds[l]=55+Math.random()*105,this.streakLengths[l]=f}const r=new _e;r.setAttribute("position",new Be(this.streakPositions,3)),this.streakLines=new od(r,new wi({color:16758880,transparent:!0,opacity:0,blending:mn,depthWrite:!1})),this.plasmaFxGroup.add(this.plasmaLight,this.streakLines),this.shipScene.add(this.plasmaFxGroup),this.debrisGroup=new Zt,this.shipScene.add(this.debrisGroup),this.flareScene=new ho,this.sunFlare=new Ky,this.flareScene.add(this.sunFlare.group),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp)}render(t){const e=t.autoClear;t.autoClear=!0,t.render(this.celestialScene,this.celestialCamera),this.mapView||(t.autoClear=!1,t.clearDepth(),t.render(this.shipScene,this.shipCamera)),this.sunFlare.group.visible&&(t.autoClear=!1,t.clearDepth(),t.render(this.flareScene,this.celestialCamera)),t.autoClear=e}createMilkyWaySkybox(){const t=Ao().milkyWay,e=new Ae(2e6,64,48),n=new en({uniforms:{uMap:{value:t}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        uniform sampler2D uMap;
        varying vec2 vUv;
        void main() {
          vec3 raw = texture2D(uMap, vUv).rgb;
          // Lift Milky Way starfields & galactic dust clouds clearly while preserving deep velvety cosmos!
          vec3 col = pow(max(raw, vec3(0.0)), vec3(0.84)) * 1.95;
          gl_FragColor = vec4(col, 1.0);
        }
      `,side:nn,depthWrite:!1,depthTest:!1}),i=new z(e,n);return i.rotation.set(.42,.78,1.09),i.frustumCulled=!1,i.renderOrder=-100,i}initPlanetOrbitRings(){const t=n=>{const i=[];for(let l=0;l<=256;l++){const h=l/256*Math.PI*2;i.push(new P(Math.cos(h),0,-Math.sin(h)))}const o=new _e().setFromPoints(i),r=new En(o,new wi({color:n,transparent:!0,opacity:.45,depthWrite:!1}));return r.frustumCulled=!1,r},e=[{id:"moon",color:12109530},{id:"earth",color:5023999},{id:"mars",color:15891794},{id:"jupiter",color:15251576}];for(const n of e){const i=t(n.color);i.visible=!1,this.planetOrbitRings[n.id]=i,this.mapReferenceOrbits.add(i)}}createCelestialMeshes(){const t=Ao(),e=new Ae(1,128,96),n=new Zt,i=new Yp({map:t.planetEarth,normalMap:t.planetEarthNormal,normalScale:new ut(.55,.55),specularMap:t.planetEarthSpecular,specular:new kt(5143221),shininess:26});n.add(new z(e,i));const a=new z(new Ae(1.0055,96,64),new jp({map:t.planetEarthClouds,transparent:!0,opacity:.86,depthWrite:!1}));this.earthClouds=a,n.add(a);const o=Pr({atmoScale:1.055,rayleighHex:3903231,sunsetHex:16734754,intensity:1.18});n.add(o.surfaceHazeMesh,o.haloMesh),this.atmosphereShaders.earth=o;const r=new Zt;r.add(new z(e,new qn({map:t.planetMoon,bumpMap:t.planetMoon,bumpScale:.014,roughness:.94,metalness:.02})));const l=new Zt;l.add(new z(e,new qn({map:t.planetMars,bumpMap:t.planetMars,bumpScale:.009,roughness:.88,metalness:.03})));const h=Pr({atmoScale:1.062,rayleighHex:14580299,sunsetHex:6129622,intensity:.88});l.add(h.surfaceHazeMesh,h.haloMesh),this.atmosphereShaders.mars=h;const c=new Zt;c.add(new z(e,new qn({map:t.planetJupiter,roughness:.78,metalness:.02})));const d=Pr({atmoScale:1.042,rayleighHex:14267260,sunsetHex:15235910,intensity:.72});c.add(d.surfaceHazeMesh,d.haloMesh),this.atmosphereShaders.jupiter=d;const p=new Zt,u=new z(new Ae(1,48,32),new Se({color:16777215}));return p.add(u),{sun:p,earth:n,moon:r,mars:l,jupiter:c}}clearDebris(){for(;this.debrisGroup.children.length>0;)this.debrisGroup.remove(this.debrisGroup.children[0]);this.debrisPieces=[],this.detachedBodies=[],this.localFlashes=[],this.blastFlash=null,this.blastShockRing=null,this.blastAgeSec=0}getLiveDryMassKg(){if(!this.vessel)return this.baseAnalysis?.dryMassKg??1e3;let t=0;for(const e of this.vessel.flightParts)e.detached||(t+=e.dryMassKg);return Math.max(250,t)}getIntactPartCountByDef(t){if(!this.vessel)return 0;let e=0;for(const n of this.vessel.flightParts)!n.detached&&n.defId===t&&e++;return e}getCrewModuleCounts(){if(!this.vessel)return{intact:0,total:0};let t=0,e=0;for(const n of this.vessel.flightParts)n.isCrewPart&&(t++,n.detached||e++);return{intact:e,total:t}}spawnLocalPartBlast(t,e,n){const i=Math.max(1.2,Math.min(5,e)),a=new z(new Ae(i,16,12),new Se({color:n==="thermal"?16741926:16757568,transparent:!0,opacity:.92,blending:mn,depthWrite:!1}));a.position.copy(t),this.debrisGroup.add(a),this.localFlashes.push({mesh:a,ageSec:0,maxAgeSec:.75,baseRadius:i})}spawnPartBreakoffDebris(t,e,n=!1){const i=t.localCenter.clone().applyQuaternion(this.shipQuat),a=yn(we(e,-1));a.lengthSq()>1e-6?a.normalize():a.set(0,1,0);const o=n?14:8,r=[14081512,4542564,14198834,16739108,2774184];for(let l=0;l<o;l++){const h=n&&l%3===0?new mt(.25+Math.random()*.65,.25+Math.random()*.65,.6+Math.random()*1.8,7):new jt(.45+Math.random()*1.4,.16+Math.random()*.65,.4+Math.random()*1.2),c=new qn({color:r[l%r.length],emissive:new kt(16739108),emissiveIntensity:n?2.2:1.7,metalness:.62,roughness:.4}),d=new z(h,c);d.position.copy(i).add(new P((Math.random()-.5)*Math.max(2,t.radiusM*1.2),(Math.random()-.5)*Math.max(2,t.heightM*.6),(Math.random()-.5)*Math.max(2,t.radiusM*1.2)));const p=a.clone().multiplyScalar((n?6:12)+Math.random()*(n?14:20)).add(new P((Math.random()-.5)*(n?14:8),(Math.random()-.5)*(n?14:8),(Math.random()-.5)*(n?14:8)));this.debrisGroup.add(d),this.debrisPieces.push({mesh:d,vel:p,rotVel:new P((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),lifeSec:0,maxLifeSec:7.5})}}stripDestroyedPartResources(t){if(t.tankPropellant&&t.tankCapacityKg>0){const n=t.tankPropellant,i=Math.max(1,this.propMax[n]),a=this.propCurrent[n]/i;this.propMax[n]=Math.max(0,this.propMax[n]-t.tankCapacityKg),this.propCurrent[n]=Math.min(this.propMax[n],this.propMax[n]*a)}const e=re[t.defId];e?.power?.kind==="battery"&&e.power.batteryKWh&&(this.batteryMaxKWh=Math.max(5,this.batteryMaxKWh-e.power.batteryKWh),this.batteryKWh=Math.min(this.batteryKWh,this.batteryMaxKWh)),t.parachuteRig&&(t.parachuteRig.deployState="cut",t.parachuteRig.deployFrac=0,t.parachuteRig.canopyPivot.visible=!1)}detachIntactPartUnderPhysics(t,e,n){if(t.detached||!this.vessel)return;t.detached=!0,this.hadDetachedParts=!0,t.reentryGroup&&(t.reentryGroup.visible=!1),this.stripDestroyedPartResources(t);for(const u of this.vessel.plumes)u.uid===t.uid&&(u.group.visible=!1,u.light&&(u.light.intensity=0));this.vessel.root.updateMatrixWorld(!0);const i=new P,a=new Kt;t.anchorGroup.getWorldPosition(i),t.anchorGroup.getWorldQuaternion(a),this.debrisGroup.add(t.anchorGroup),t.anchorGroup.visible=!0,t.anchorGroup.position.copy(i),t.anchorGroup.quaternion.copy(a);const o=this.angularVel.clone().applyQuaternion(this.shipQuat),r=new P().crossVectors(o,i),l=i.clone().sub(e);l.lengthSq()<.05&&l.set(Math.random()-.5,Math.random()-.5,Math.random()-.5),l.normalize();const h=yn(we(n,-1));h.lengthSq()>1e-4?h.normalize():h.set(0,0,0);const c=r.addScaledVector(l,3.2+Math.random()*2.8).addScaledVector(h,1.8+Math.random()*2),d={x:this.pos.x+i.x,y:this.pos.y+i.y,z:this.pos.z+i.z},p={x:this.vel.x+c.x,y:this.vel.y+c.y,z:this.vel.z+c.z};this.detachedBodies.push({object:t.anchorGroup,worldPos:d,worldVel:p,quat:a.clone(),angVel:new P((Math.random()-.5)*2.6,(Math.random()-.5)*2.6,(Math.random()-.5)*2.6),radiusM:Math.max(.6,t.radiusM),heightM:Math.max(.8,t.heightM),frontalAreaM2:Math.max(.5,t.frontalAreaM2),sideAreaM2:Math.max(.8,t.sideAreaM2),wingPlanformM2:t.wingPlanformM2,isWingPanel:t.isWingPanel,aeroLiftCoeff:t.aeroLiftCoeff,isAerobrakeShield:t.isAerobrakeShield,massKg:Math.max(120,t.dryMassKg),tempK:t.tempK,settledOnGround:!1,settledBodyFixedPos:null,settledBodyFixedQuat:new Kt,lifeSec:0,maxLifeSec:90})}destroySinglePart(t,e,n,i,a,o,r){if(t.detached||this.destroyed||!this.vessel||!this.blueprint)return!1;this.vessel.root.updateMatrixWorld(!0);const l=new P;t.anchorGroup.getWorldPosition(l),t.detached=!0,this.hadDetachedParts=!0,t.anchorGroup.visible=!1,t.unitGroup.visible=!1,t.reentryGroup&&(t.reentryGroup.visible=!1),this.stripDestroyedPartResources(t);for(const m of this.vessel.plumes)m.uid===t.uid&&(m.group.visible=!1,m.light&&(m.light.intensity=0));t.isFragileRadial||this.spawnLocalPartBlast(l,Math.max(1.8,t.radiusM*.9),e),this.spawnPartBreakoffDebris(t,i,!t.isFragileRadial);const h=this.vessel.flightParts.filter(m=>!m.detached),c=this.detachedBodies.length;if(h.length>0){const m=new Map,y=new Map,S=h.map(()=>[]);h.forEach((T,_)=>{m.set(T,_);const x=y.get(T.uid)??[];x.push(T),y.set(T.uid,x)});const v=(T,_)=>{T!==_&&(S[T].push(_),S[_].push(T))};for(let T=0;T<this.blueprint.stack.length-1;T++){const _=y.get(this.blueprint.stack[T].uid),x=y.get(this.blueprint.stack[T+1].uid);_?.[0]&&x?.[0]&&v(m.get(_[0]),m.get(x[0]))}for(let T=0;T<h.length;T++){const _=h[T];if(_.parentUid){const x=y.get(_.parentUid);x?.[0]&&v(T,m.get(x[0]))}}const w=new Uint8Array(h.length),A=[];for(let T=0;T<h.length;T++){if(w[T])continue;const _=[],x=[T];for(w[T]=1;x.length>0;){const b=x.shift();_.push(h[b]);for(const E of S[b])w[E]||(w[E]=1,x.push(E))}A.push(_)}if(A.length>1){let T=0,_=-1;for(let x=0;x<A.length;x++){let b=0,E=0;for(const R of A[x])R.isCrewPart&&b++,E+=R.dryMassKg;const N=b*1e7+E;N>_&&(_=N,T=x)}for(let x=0;x<A.length;x++)if(x!==T)for(const b of A[x])this.detachIntactPartUnderPhysics(b,l,i)}}const d=this.detachedBodies.length-c,p=this.getCrewModuleCounts(),u=this.vessel.flightParts.some(m=>!m.detached);if(p.total>0?p.intact===0:!u){const m=Yt[this.bodyId],y=this.getLiveDryMassKg()+this.propCurrent.lh2+this.propCurrent.methalox+this.propCurrent.argon+this.propCurrent.xenon,S=a>=1e3?`${(a/1e3).toFixed(2)} km/s`:`${a.toFixed(1)} m/s`,v=e==="impact"?`FINAL CREW MODULE LOST ON ${m.name.toUpperCase()}`:e==="thermal"?`CREW MODULE THERMAL LOSS (${m.name.toUpperCase()})`:`FINAL CREW MODULE STRUCTURAL LOSS (${m.name.toUpperCase()})`,w=p.total>0?`The last surviving crew module (${t.name}) was destroyed (${n} at ${S}). All crew compartments lost.`:`Final structural module (${t.name}) was destroyed (${n} at ${S}).`;return this.triggerDestruction(e,v,w,o,a,y),!0}const M=d>0?` · ${d} connected part${d>1?"s":""} broke free!`:"",g=p.total>0?` — ${p.intact}/${p.total} crew module${p.total>1?"s":""} intact!`:"";return this.recentPartLossMessages.push({msg:`${t.name} destroyed (${n})${M}${g}`,expireAt:r+9}),this.recentPartLossMessages.length>5&&this.recentPartLossMessages.splice(0,this.recentPartLossMessages.length-5),!1}triggerDestruction(t,e,n,i,a,o){if(this.destroyed)return;if(this.destroyed=!0,this.throttle=0,this.timeWarp=1,this.plasmaFxGroup.visible=!1,this.vessel){this.vessel.root.visible=!1;for(const d of this.vessel.flightParts)d.reentryGroup&&(d.reentryGroup.visible=!1)}const r=.5*o*a*a/1e9;this.destructionReport={cause:t,title:e,summary:n,bodyName:Yt[this.bodyId].name,altitudeM:Math.max(0,i),speedMS:a,peakHeatFluxKWm2:this.peakHeatFluxKWm2,peakSkinTempK:this.peakSkinTempK,peakDragG:this.peakDragG,kineticEnergyGJ:r},this.clearDebris(),this.blastAgeSec=0;const l=t==="thermal"?16740388:16755256;this.blastFlash=new z(new Ae(5.5,24,18),new Se({color:l,transparent:!0,opacity:.95,blending:mn,depthWrite:!1})),this.debrisGroup.add(this.blastFlash),this.blastShockRing=new z(new Fo(3,5.8,44),new Se({color:16770211,transparent:!0,opacity:.9,side:De,blending:mn,depthWrite:!1})),this.blastShockRing.lookAt(this.shipCamera.position),this.debrisGroup.add(this.blastShockRing);const h=this.vessel?this.vessel.totalHeightM:28,c=[14081512,3884116,14198834,16740388,6056060];for(let d=0;d<46;d++){const p=d%2===0||t==="thermal",u=d%3===0?new jt(.9+Math.random()*2.6,.5+Math.random()*1.6,.6+Math.random()*2.1):new mt(.35+Math.random()*1.1,.35+Math.random()*1.1,1+Math.random()*3.2,8),f=new qn({color:c[d%c.length],emissive:p?new kt(16734746):new kt(0),emissiveIntensity:p?2.1:0,metalness:.65,roughness:.4}),M=new z(u,f);M.position.set((Math.random()-.5)*6,(Math.random()-.5)*h*.7,(Math.random()-.5)*6);const g=2.2+Math.random()*9.5,m=new P(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();this.debrisGroup.add(M),this.debrisPieces.push({mesh:M,vel:m.multiplyScalar(g),rotVel:new P((Math.random()-.5)*3.6,(Math.random()-.5)*3.6,(Math.random()-.5)*3.6),lifeSec:0,maxLifeSec:1/0})}}launchBlueprint(t,e){this.blueprint=t,this.cutaway=e,this.baseAnalysis=Al(t,{label:"LEO",ambientRadMSvDay:.75,solarFluxFactor:1,isSPE:!1}),this.propMax={...this.baseAnalysis.propellantMassKg},this.propCurrent={...this.baseAnalysis.propellantMassKg},this.enabledEngineDefs.clear();let n=.5;for(const i of[...t.stack,...t.radials]){const a=re[i.defId];a?.engine&&i.enabled&&(this.enabledEngineDefs.add(a.id),a.engine.engineClass==="vasimr"&&i.vasimrMode!==void 0&&(n=i.vasimrMode))}this.vasimrMode=n,this.reactorOnline=this.baseAnalysis.hasReactor,this.batteryMaxKWh=Math.max(40,this.baseAnalysis.batteryKWh),this.batteryKWh=this.batteryMaxKWh,this.coreTempK=310,this.skinTempK=285,this.cumulativeDoseMSv=0,this.speActive=!1,this.solarFeatherMode=!1,this.landingGearDeployed=!1,this.gearDeployFrac=0,this.chutesArmed=!1,this.aeroOverlayEnabled=!1,this.aeroOverlayGroup.visible=!1,this.velocityMode="orbital",this.inGroundContact=!1,this.throttle=0,this.timeWarp=1,this.sasMode="prograde",this.mapView=!1,this.metSec=0,this.sunShipVisibility=1,this.destroyed=!1,this.softLanded=!1,this.landedBodyFixedPos=null,this.hadDetachedParts=!1,this.destructionReport=null,this.recentPartLossMessages=[],this.clearDebris(),this.savedFlightCamPos=null,this.savedMapCamPosByBody={},this.insertOrbit("leo"),this.rebuildVesselMesh(),this.resetCameraForMode(!0)}rebuildVesselMesh(){this.blueprint&&(this.vessel&&this.shipScene.remove(this.vessel.root),this.vessel=Nd(this.blueprint,{cutaway:this.cutaway,selectedUid:null,showAttachNodes:!1,showRadOverlay:!1,showComOverlay:!1,enableReentryShaders:!0}),this.vessel.root.quaternion.copy(this.shipQuat),this.shipScene.add(this.vessel.root))}setCutaway(t){this.cutaway=t,this.rebuildVesselMesh()}setActive(t){this.active=t,this.controls.enabled=t}setThrottle(t){this.destroyed||(this.throttle=Math.max(0,Math.min(1,t)))}setTimeWarp(t){this.destroyed||(this.timeWarp=t)}setSasMode(t){this.sasMode=t}getCameraMode(){return this.cameraMode}setCameraMode(t){this.cameraMode=t;const e=this.computeEffectiveCameraMode();this.mapView||(this.updateFreeFrameQuat(!1),this.reprojectProxyToFrame(this.getFrameQuatFor(e),!0),this.lastEffectiveCamMode=e),this.onCameraModeChange?.(this.cameraMode,e)}cycleCameraMode(){const t=["auto","free","orbital","locked"],e=t[(t.indexOf(this.cameraMode)+1)%t.length];return this.setCameraMode(e),e}computeEffectiveCameraMode(){if(this.mapView)return"orbital";if(this.cameraMode!=="auto")return this.cameraMode;if(this.bodyId==="sun")return"orbital";const t=Yt[this.bodyId],e=Math.max(0,oe(this.pos)-t.radiusM),n=Math.max(15e4,t.radiusM*.25);return e<n?"free":"orbital"}updateFreeFrameQuat(t){const e=yn(Ee(this.pos)).normalize();if(e.lengthSq()<.5&&e.set(0,1,0),t){const n=Math.abs(e.y)<.92?new P(0,1,0):new P(0,0,1),i=new P().crossVectors(n,e).normalize(),a=new P().crossVectors(e,i).normalize(),o=new ce().makeBasis(i,e,a);this.freeFrameQuat.setFromRotationMatrix(o)}else{const n=new P(0,1,0).applyQuaternion(this.freeFrameQuat).normalize(),i=new Kt().setFromUnitVectors(n,e);this.freeFrameQuat.premultiply(i).normalize()}}getFrameQuatFor(t){return t==="free"?this.freeFrameQuat.clone():t==="locked"?this.shipQuat.clone():new Kt}reprojectProxyToFrame(t,e){const n=this.shipCamera.quaternion.clone(),i=this.camLocalProxy.position.clone().applyQuaternion(this.camFrameQuat),a=this.controls.target.clone().applyQuaternion(this.camFrameQuat),o=t.clone().invert(),r=i.applyQuaternion(o),l=a.applyQuaternion(o),h=r.clone().sub(l),c=Math.max(.1,h.length());Math.abs(h.y)/c>.992&&(h.x+=c*.14,h.setLength(c),r.copy(l).add(h)),this.camLocalProxy.position.copy(r),this.controls.target.copy(l);const d=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=d,this.camFrameQuat.copy(t);const p=this.camFrameQuat.clone().multiply(this.camLocalProxy.quaternion).normalize();e?this.camRollOffsetQuat.copy(p).invert().multiply(n).normalize():this.camRollOffsetQuat.identity()}updateCameraRig(t){this.mapView||this.updateFreeFrameQuat(!1);const e=this.computeEffectiveCameraMode(),n=this.getFrameQuatFor(e);e!==this.lastEffectiveCamMode?(this.reprojectProxyToFrame(n,!0),this.lastEffectiveCamMode=e):this.camFrameQuat.copy(n),this.controls.update();const i=new Kt;this.camRollOffsetQuat.angleTo(i)>.001?this.camRollOffsetQuat.slerp(i,1-Math.exp(-10*t)):this.camRollOffsetQuat.identity(),this.shipCamera.position.copy(this.camLocalProxy.position).applyQuaternion(this.camFrameQuat),this.shipCamera.quaternion.copy(this.camFrameQuat).multiply(this.camLocalProxy.quaternion).multiply(this.camRollOffsetQuat).normalize(),this.shipCamera.up.set(0,1,0).applyQuaternion(this.shipCamera.quaternion),this.shipCamera.updateMatrixWorld(!0)}setReactorOnline(t){this.reactorOnline=t}setVasimrMode(t){this.vasimrMode=Math.max(0,Math.min(1,t))}toggleSolarFeatherMode(){return this.solarFeatherMode=!this.solarFeatherMode,this.solarFeatherMode}toggleLandingGear(){return this.landingGearDeployed=!this.landingGearDeployed,this.landingGearDeployed}getVelocityMode(){return this.velocityMode}toggleVelocityMode(){return this.velocityMode=this.velocityMode==="orbital"?"surface":"orbital",this.onVelocityModeChange?.(this.velocityMode),this.velocityMode}getDisplayVelocityWorld(){if(this.velocityMode==="surface"&&this.bodyId!=="sun"){const t=Yt[this.bodyId].rotationRadS,e={x:t*this.pos.z,y:0,z:-t*this.pos.x};return pn(this.vel,e)}return this.vel}toggleAeroOverlay(){return this.aeroOverlayEnabled=!this.aeroOverlayEnabled,this.aeroOverlayEnabled||(this.aeroOverlayGroup.visible=!1),this.onAeroOverlayChange?.(this.aeroOverlayEnabled),this.aeroOverlayEnabled}getParachuteStatusLabel(){if(!this.vessel)return"Stowed";const t=this.vessel.flightParts.filter(e=>!e.detached&&!!e.parachuteRig);return t.length===0?"None":t.some(e=>e.parachuteRig.deployState==="full")?"Full Deployed":t.some(e=>e.parachuteRig.deployState==="semi")?"Drogue Reefed":this.chutesArmed&&t.some(e=>e.parachuteRig.deployState==="stowed")?"Armed":t.every(e=>e.parachuteRig.deployState==="cut")?"Cut (Repack)":"Stowed"}toggleParachutes(){if(!this.vessel||this.destroyed)return"Stowed";const t=this.vessel.flightParts.filter(i=>!i.detached&&!!i.parachuteRig);if(t.length===0)return"None";if(t.some(i=>i.parachuteRig.deployState==="semi"||i.parachuteRig.deployState==="full")){for(const i of t){const a=i.parachuteRig;a.deployState="cut",a.deployFrac=0,a.canopyPivot.visible=!1}this.chutesArmed=!1}else if(t.every(i=>i.parachuteRig.deployState==="cut")){for(const i of t)i.parachuteRig.deployState="stowed",i.parachuteRig.deployFrac=0;this.chutesArmed=!0}else this.chutesArmed=!this.chutesArmed;const n=this.getParachuteStatusLabel();return this.onChutesChange?.(n),n}toggleEngineDef(t){return this.enabledEngineDefs.has(t)?(this.enabledEngineDefs.delete(t),!1):(this.enabledEngineDefs.add(t),!0)}getEnabledEngineDefs(){return this.enabledEngineDefs}toggleSpeStorm(){return this.speActive=!this.speActive,this.speActive}toggleMapView(){return this.mapView?this.savedMapCamPosByBody[this.bodyId]=this.camLocalProxy.position.clone():this.savedFlightCamPos=this.camLocalProxy.position.clone(),this.mapView=!this.mapView,this.resetCameraForMode(!1),this.mapView}getCelestialLabels(){return this.celestialLabels}getNavballState(){return this.lastNavballState}revertToLastOrbit(){this.baseAnalysis&&(this.propCurrent={...this.propMax},this.batteryKWh=this.batteryMaxKWh),this.insertOrbit(this.lastPreset)}insertOrbit(t){this.lastPreset=t;const e=gy(t,this.metSec);this.bodyId=e.bodyId,this.pos=e.pos,this.vel=e.vel,this.throttle=0,this.timeWarp=1,this.angularVel.set(0,0,0),this.destroyed=!1,this.softLanded=!1,this.landedBodyFixedPos=null,this.inGroundContact=!1,this.chutesArmed=!1,this.destructionReport=null,this.skinTempK=285,this.peakHeatFluxKWm2=0,this.peakSkinTempK=285,this.peakDragG=0,this.recentPartLossMessages=[],this.clearDebris(),this.hadDetachedParts&&(this.hadDetachedParts=!1,this.rebuildVesselMesh()),this.baseAnalysis&&(this.propMax={...this.baseAnalysis.propellantMassKg},this.propCurrent={...this.propMax},this.batteryMaxKWh=Math.max(40,this.baseAnalysis.batteryKWh),this.batteryKWh=this.batteryMaxKWh);const n=t==="lunar-landing"||t==="earth-descent"||t==="mars-descent";if(this.velocityMode=n?"surface":"orbital",n){this.landingGearDeployed=!0,this.gearDeployFrac=1;const i=Yt[this.bodyId],a=this.bodyMeshes[this.bodyId].rotation.y,o=Za(this.bodyId,this.pos,a),r=t==="lunar-landing"?950:t==="earth-descent"?3200:2800,l=i.radiusM+o.elevationM+r;this.pos=we(Ee(this.pos),l)}else this.landingGearDeployed=!1,this.gearDeployFrac=0;if(this.vessel)for(const i of this.vessel.flightParts)i.detached=!1,i.tempK=285,i.heatFluxKWm2=0,i.anchorGroup.visible=!0,i.unitGroup.visible=!0,i.reentryGroup&&(i.reentryGroup.visible=!1),i.landingLegRig&&(i.landingLegRig.compressionM=0,go(i.landingLegRig,this.gearDeployFrac)),i.parachuteRig&&(i.parachuteRig.deployState="stowed",i.parachuteRig.deployFrac=0,i.parachuteRig.canopyPivot.visible=!1);if(n){this.sasMode="radialOut";const i=yn(Ee(this.pos));this.shipQuat.setFromUnitVectors(new P(0,1,0),i)}else{this.sasMode=this.baseAnalysis?.hasAerobrakeShield&&!this.baseAnalysis.aerobrakeShieldAtTop?"retrograde":"prograde";const i=this.sasMode==="retrograde"?yn(we(Ee(this.vel),-1)):yn(Ee(this.vel));this.shipQuat.setFromUnitVectors(new P(0,1,0),i)}if(this.vessel&&(this.vessel.root.visible=!this.mapView,this.vessel.root.quaternion.copy(this.shipQuat)),this.rebuildMapReferenceOrbits(),this.updateFreeFrameQuat(!0),this.mapView)this.resetCameraForMode(!1);else{const i=this.computeEffectiveCameraMode();this.lastEffectiveCamMode=i,this.camFrameQuat.copy(this.getFrameQuatFor(i)),this.camRollOffsetQuat.identity()}}getDefaultMapCamPos(t){const n=Yt[t];if(t==="sun")return new P(0,22e7,26e7);if(t==="jupiter")return new P(0,72e4,88e4);const i=n.radiusM*.001;return new P(0,i*2.8,i*3.4)}resetCameraForMode(t=!1){this.updateFreeFrameQuat(!0);const e=this.computeEffectiveCameraMode();if(this.lastEffectiveCamMode=e,this.camFrameQuat.copy(this.getFrameQuatFor(e)),this.camRollOffsetQuat.identity(),this.controls.target.set(0,0,0),this.mapView){const i=Yt[this.bodyId].radiusM*.001;this.controls.minDistance=Math.max(250,i*1.18),this.controls.maxDistance=3e9,this.controls.zoomSpeed=1.65;const a=t?void 0:this.savedMapCamPosByBody[this.bodyId];a?this.camLocalProxy.position.copy(a):this.camLocalProxy.position.copy(this.getDefaultMapCamPos(this.bodyId))}else{const i=this.vessel?Math.max(20,this.vessel.totalHeightM):34;this.controls.minDistance=8,this.controls.maxDistance=600,this.controls.zoomSpeed=1,!t&&this.savedFlightCamPos?this.camLocalProxy.position.copy(this.savedFlightCamPos):this.camLocalProxy.position.set(i*.9,i*.45,i*1.15)}const n=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=n,this.shipCamera.position.copy(this.camLocalProxy.position).applyQuaternion(this.camFrameQuat),this.shipCamera.quaternion.copy(this.camFrameQuat).multiply(this.camLocalProxy.quaternion),this.shipCamera.up.set(0,1,0).applyQuaternion(this.shipCamera.quaternion),this.shipCamera.updateMatrixWorld(!0)}resize(t,e){this.viewportW=t,this.viewportH=e;const n=t/Math.max(1,e);this.camLocalProxy.aspect=n,this.camLocalProxy.updateProjectionMatrix(),this.shipCamera.aspect=n,this.shipCamera.updateProjectionMatrix(),this.celestialCamera.aspect=n,this.celestialCamera.updateProjectionMatrix()}getTelemetry(){return this.lastTelemetry}onKeyDown=t=>{if(!this.active)return;const e=t.target?.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const n=t.key.toLowerCase();if(this.keys.add(n),!this.destroyed){if(n==="z"&&(this.throttle=1),n==="x"&&(this.throttle=0),n==="m"&&this.toggleMapView(),n==="v"&&this.cycleCameraMode(),n==="g"&&this.toggleLandingGear(),n==="p"&&this.toggleParachutes(),t.key==="/"&&(t.preventDefault(),this.toggleAeroOverlay()),n==="."){const i=[1,10,100,1e3,1e4,1e5],a=i.indexOf(this.timeWarp);a>=0&&a<i.length-1&&(this.timeWarp=i[a+1])}if(n===","){const i=[1,10,100,1e3,1e4,1e5],a=i.indexOf(this.timeWarp);a>0&&(this.timeWarp=i[a-1])}}};onKeyUp=t=>{this.keys.delete(t.key.toLowerCase())};rebuildMapReferenceOrbits(){}checkSoiTransitions(){const t=Yt[this.bodyId],e=oe(this.pos);if(t.parent&&e>t.soiM){const n=fo(this.bodyId,this.metSec);this.pos=Mn(this.pos,n.pos),this.vel=Mn(this.vel,n.vel),this.bodyId=t.parent,this.rebuildMapReferenceOrbits();return}if(this.bodyId==="earth"){const n=fo("moon",this.metSec),i=pn(this.pos,n.pos);if(oe(i)<Yt.moon.soiM*.96){this.pos=i,this.vel=pn(this.vel,n.vel),this.bodyId="moon",this.rebuildMapReferenceOrbits();return}}else if(this.bodyId==="sun")for(const n of["earth","mars","jupiter"]){const i=fo(n,this.metSec),a=pn(this.pos,i.pos);if(oe(a)<Yt[n].soiM*.95){this.pos=a,this.vel=pn(this.vel,i.vel),this.bodyId=n,this.rebuildMapReferenceOrbits();return}}}buildAeroParams(t){const e=this.baseAnalysis,n=new P(0,1,0).applyQuaternion(this.shipQuat).normalize();return{massKg:t,frontalAreaM2:e.frontalAreaM2,sideAreaM2:e.sideAreaM2,noseRadiusM:e.noseRadiusM,hasAerobrakeShield:e.hasAerobrakeShield,aerobrakeShieldAtTop:e.aerobrakeShieldAtTop,maxSkinTempK:e.maxSkinTempK,tpsInsulationFraction:e.tpsInsulationFraction,aeroDragCoeff:e.aeroDragCoeff,noseWorldDir:{x:n.x,y:n.y,z:n.z}}}updateSolarPanelArticulation(t,e,n){if(!this.vessel)return;this.vessel.root.quaternion.copy(this.shipQuat),this.vessel.root.updateMatrixWorld(!0);const i=new Kt,a=new Kt,o=new P;for(const r of this.vessel.flightParts){if(r.detached||!r.solarPivot||!r.solarPivot.parent)continue;r.solarPivot.parent.getWorldQuaternion(i),a.copy(i).invert();let l;this.solarFeatherMode?(o.copy(e).applyQuaternion(a),l=Math.atan2(-o.y,o.z)):(o.copy(t).applyQuaternion(a),l=Math.atan2(o.z,o.y));let h=l-r.solarPivot.rotation.x;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;r.solarPivot.rotation.x+=h*Math.min(1,n*5)}this.vessel.root.updateMatrixWorld(!0)}updateSunShipOcclusion(t,e){if(this.mapView||this.destroyed||!this.vessel){this.sunShipVisibility=1;return}const n=[];for(const f of this.vessel.flightParts)if(!f.detached&&f.unitGroup.visible)for(const M of f.occluderMeshes)n.push(M);if(n.length===0){this.sunShipVisibility=1;return}const i=Math.abs(t.y)<.9?new P(0,1,0):new P(1,0,0),a=new P().crossVectors(t,i).normalize(),o=new P().crossVectors(t,a).normalize(),r=.0075,l=[[0,0],[r,0],[-r,0],[0,r],[0,-r]];let h=0;const c=this.shipCamera.position,d=new P;this.shipRaycaster.near=.2,this.shipRaycaster.far=2e3;for(const[f,M]of l)d.copy(t).addScaledVector(a,f).addScaledVector(o,M).normalize(),this.shipRaycaster.set(c,d),this.shipRaycaster.intersectObjects(n,!1).length===0&&h++;const p=h/l.length,u=1-Math.exp(-e*22);this.sunShipVisibility+=(p-this.sunShipVisibility)*u,Math.abs(this.sunShipVisibility-p)<.005&&(this.sunShipVisibility=p)}evaluatePerPartAerodynamics(t,e,n){const i=Yt[this.bodyId],a=oe(this.pos)-i.radiusM,o=ki(this.bodyId,a),r=i.atmosphere?.rotationRadS??0,l={x:r*this.pos.z,y:0,z:-r*this.pos.x},h=pn(this.vel,l),c=oe(h),d=Ee(h),p=yn(d).normalize();let u=0,f=0;const M=new Kt;if(this.vessel){for(const k of this.vessel.flightParts)if(!k.detached&&k.solarPivot){k.solarPivot.getWorldQuaternion(M);const V=k.panelFaceNormalLocal.clone().applyQuaternion(M).normalize(),Y=Math.min(1,Math.abs(V.dot(p)));u+=Math.asin(Y)*180/Math.PI,f++}f>0&&(u/=f)}if(!o.inAtmosphere||o.densityKgM3<=1e-12||!this.vessel||!this.baseAnalysis){if(this.aeroOverlayGroup.visible=!1,this.vessel){const k=1-Math.exp(-e/14);for(const V of this.vessel.flightParts)V.tempK+=(275-V.tempK)*k,V.heatFluxKWm2=0,V.lastDragN=0,V.reentryGroup&&(V.reentryGroup.visible=!1)}return{inAtmosphere:!1,densityKgM3:0,mach:0,dynamicPressurePa:0,totalAeroAccelWorld:{x:0,y:0,z:0},dragG:0,peakHeatFluxKWm2:0,aeroHeatSoakKW:0,maxSkinTempK:this.baseAnalysis?.hasAerobrakeShield?this.baseAnalysis.maxSkinTempK:1750,hottestSkinTempK:this.skinTempK,hottestPartName:"Hull",aeroTorqueLocalNm:new P,aeroTorqueMagKNm:0,shieldProtected:!1,solarWindAngleDeg:u,airVelDirWorld:d,airSpeedMS:c,plasmaColorHex:o.plasmaColorHex,plasmaCoreColorHex:o.plasmaCoreColorHex,failedParts:[]}}const g=.5*o.densityKgM3*c*c,m=c/Math.max(50,o.speedOfSoundMS),y=Math.max(0,Math.min(1,(c-1200)/8500)),S=this.shipQuat.clone().invert(),v=p.clone().applyQuaternion(S).normalize(),w=new P(0,this.baseAnalysis.centerOfMassY,0);let A=null;for(const k of this.vessel.flightParts)if(!k.detached&&k.isAerobrakeShield&&(k.localCenter.y>=this.baseAnalysis.centerOfMassY?v.y:-v.y)>.78){A=k;break}const T=this.bodyId==="mars"?4200:7200,_=c>T?32e-5*Math.pow(o.densityKgM3,1.15)*Math.pow(c-T+1500,3.2):0,x=new P,b=new P,E=[];let N=0,R=0,C=275,L="Hull",O=A?A.maxTempK:1750;const H=[],B=new P(0,1,0);for(const k of this.vessel.flightParts){if(k.detached){k.reentryGroup&&(k.reentryGroup.visible=!1);continue}let V=1;if(A&&k!==A){const Tt=k.localCenter.clone().sub(A.localCenter),Rt=Tt.dot(v);if(Rt<-.4){const _t=Tt.clone().addScaledVector(v,-Rt).length(),Gt=A.radiusM*(1+Math.min(.28,-Rt*.01));if(_t+k.radiusM*.35<=Gt)V=.08;else{const Wt=(_t+k.radiusM*.35-Gt)/Math.max(1,k.radiusM);V=Math.min(1,.14+Wt*.86)}}}else!A&&k.placement==="stack"&&k.localCenter.clone().sub(w).dot(v)<-2&&Math.abs(v.y)>.85&&(V=.62);k.unitGroup.getWorldQuaternion(M);const Y=B.clone().applyQuaternion(M).applyQuaternion(S).normalize(),Z=Math.min(1,Math.abs(Y.dot(v))),gt=Math.sqrt(Math.max(0,1-Z*Z));let yt,St;const It=new P;let j=0,J=gt;if(k.isWingPanel){(k.solarPivot??k.unitGroup).getWorldQuaternion(M);const Rt=k.panelFaceNormalLocal.clone().applyQuaternion(M).applyQuaternion(S).normalize(),_t=Rt.dot(v),Gt=Math.min(1,Math.abs(_t)),Wt=Math.sqrt(Math.max(0,1-Gt*Gt));J=Gt,yt=k.frontalAreaM2*Wt+k.wingPlanformM2*Gt,St=.28*Wt+1.52*Gt;const he=k.aeroLiftCoeff*Gt*Wt*(_t>=0?-1:1);It.copy(Rt).addScaledVector(v,-_t),It.lengthSq()>1e-6&&(It.normalize(),j=g*k.wingPlanformM2*he*V)}else{yt=k.frontalAreaM2*Z+k.sideAreaM2*gt,St=(k.isAerobrakeShield?1.48:.88)*Z+1.22*gt;const Tt=Y.dot(v);if(It.copy(Y).addScaledVector(v,-Tt),It.lengthSq()>1e-6){It.normalize();const Rt=Tt>=0?-1:1;j=g*k.sideAreaM2*.32*gt*Z*Rt*V}}let F=g*St*yt*V;if(k.parachuteRig&&(k.parachuteRig.deployState==="semi"||k.parachuteRig.deployState==="full")&&k.parachuteRig.deployFrac>.02){const Tt=re[k.defId]?.parachute;if(Tt){const Rt=k.parachuteRig.deployFrac,_t=Rt<=.4?Tt.semiDeployAreaM2*(Rt/.4):Tt.semiDeployAreaM2+(Tt.fullDeployAreaM2-Tt.semiDeployAreaM2)*((Rt-.4)/.6);F+=g*Tt.dragCoeff*_t}}k.lastDragN=F;const ct=v.clone().multiplyScalar(-F),rt=It.clone().multiplyScalar(j),pt=ct.clone().add(rt);if(x.add(pt),this.aeroOverlayEnabled){const Tt=k.localCenter.clone().applyQuaternion(this.shipQuat),Rt=ct.clone().applyQuaternion(this.shipQuat),_t=rt.clone().applyQuaternion(this.shipQuat);E.push({originWorld:Tt,dragWorld:Rt,liftWorld:_t})}const ot=k.localCenter.clone().sub(w),ft=new P().crossVectors(ot,pt);b.add(ft);const At=k.isAerobrakeShield?Math.max(4.5,k.radiusM*1.15):Math.max(.55,k.radiusM*(k.isWingPanel?.38:.72)),U=o.suttonGravesK*Math.sqrt(o.densityKgM3/At)*Math.pow(c,3),I=k.isWingPanel?.22+1.55*Math.pow(J,.75):.85+.3*gt,it=(U+_)*V*I/1e3;k.heatFluxKWm2=it;const lt=it>.02?Math.pow(it*1e3/(.85*Ir)+Math.pow(275,4),.25):275,at=k.isWingPanel?4.8:7.5;k.tempK+=(lt-k.tempK)*(1-Math.exp(-e/at)),it>N&&(N=it),k.tempK>C&&(C=k.tempK,L=k.name,O=k.maxTempK);const Ut=k.isAerobrakeShield?.88:.32;if(R+=it*Math.max(2,yt*.35)*(1-Ut)*.1,k.reentryGroup&&k.reentryUniforms){const Tt=k.isWingPanel?.25+.95*J:1,Rt=Math.min(1,Math.pow(Math.max(0,(it-2)/210),.56)*Tt),_t=!this.mapView&&!this.destroyed&&Rt>.015;if(k.reentryGroup.visible=_t,_t){k.reentryUniforms.uWindDirWorld.value.copy(p),k.reentryUniforms.uIntensity.value=Rt,k.reentryUniforms.uSpeedNorm.value=y;const Gt=Math.min(20,Math.max(2.4,(k.radiusM*1.4+k.heightM*.35)*(.75+1.4*y)));k.reentryUniforms.uTrailLength.value=k.isWingPanel?Gt*(.3+1.05*J):Gt,k.reentryUniforms.uTime.value=n,k.reentryUniforms.uShockColor.value.setHex(o.plasmaColorHex),k.reentryUniforms.uCoreColor.value.setHex(o.plasmaCoreColorHex)}}const xt=k.tempK>=k.maxTempK,Pt=g*V*(k.isWingPanel?.2+.95*J:1),qt=!!re[k.defId]?.aeroWing,vt=k.isFragileRadial||qt?k.maxQPa:k.isCrewPart?195e3:145e3,Lt=Pt>=vt;(xt||Lt)&&H.push({part:k,cause:xt?"thermal":"structural",reason:xt?`exceeded ${Math.round(k.maxTempK)} K thermal limit`:`sheared under ${(Pt/1e3).toFixed(1)} kPa dynamic pressure`})}const G=x.clone().applyQuaternion(this.shipQuat),X=w.clone().applyQuaternion(this.shipQuat);this.updateAeroForcesOverlay(E,X,G);const nt=t>1?1/t:0,dt={x:G.x*nt,y:G.y*nt,z:G.z*nt},Mt=oe(dt)/Fi;return{inAtmosphere:!0,densityKgM3:o.densityKgM3,mach:m,dynamicPressurePa:g,totalAeroAccelWorld:dt,dragG:Mt,peakHeatFluxKWm2:N,aeroHeatSoakKW:R,maxSkinTempK:O,hottestSkinTempK:C,hottestPartName:L,aeroTorqueLocalNm:b,aeroTorqueMagKNm:b.length()/1e3,shieldProtected:A!==null,solarWindAngleDeg:u,airVelDirWorld:d,airSpeedMS:c,plasmaColorHex:o.plasmaColorHex,plasmaCoreColorHex:o.plasmaCoreColorHex,failedParts:H}}updateParachutes(t,e,n){if(!this.vessel)return;const i=Yt[this.bodyId],a=Math.max(0,oe(this.pos)-i.radiusM),o=ki(this.bodyId,a),r=i.atmosphere?.rotationRadS??0,l=pn(this.vel,{x:r*this.pos.z,y:0,z:-r*this.pos.x}),h=oe(l),c=o.inAtmosphere?h/Math.max(50,o.speedOfSoundMS):0,d=t.clone().negate();d.lengthSq()<1e-4?d.set(0,1,0):d.normalize();const p=new Kt,u=new Kt,f=new P(0,1,0),M=new P;let g=0;for(const m of this.vessel.flightParts){if(m.detached||!m.parachuteRig)continue;const y=m.parachuteRig,S=re[m.defId]?.parachute;if(!S)continue;if(g++,this.softLanded&&(y.deployState==="semi"||y.deployState==="full")){y.deployState="cut",y.deployFrac=0,y.canopyPivot.visible=!1,this.chutesArmed=!1;continue}if(this.chutesArmed&&y.deployState==="stowed"&&o.inAtmosphere&&o.pressurePa>=180&&(y.deployState="semi"),y.deployState==="semi"?(y.deployFrac=Math.min(.4,y.deployFrac+e*1.45),this.lastRadarAltM<=S.fullDeployAltM&&h<420&&(y.deployState="full")):y.deployState==="full"&&(y.deployFrac=Math.min(1,y.deployFrac+e*1.15)),(y.deployState==="semi"||y.deployState==="full")&&(c>S.maxDeployMach||m.tempK>950)){y.deployState="cut",y.deployFrac=0,y.canopyPivot.visible=!1,this.recentPartLossMessages.push({msg:`${m.name} canopy shredded at Mach ${c.toFixed(1)}!`,expireAt:n+7.5});continue}const v=(y.deployState==="semi"||y.deployState==="full")&&y.deployFrac>.01;if(y.canopyPivot.visible=v&&!this.mapView&&!this.destroyed,v&&y.canopyPivot.parent){y.canopyPivot.parent.getWorldQuaternion(p),u.copy(p).invert(),M.copy(d).applyQuaternion(u).normalize(),M.x+=.28+Math.sin(n*2.9+g*1.7)*.045,M.z+=Math.cos(n*2.3+g*2.1)*.045,M.normalize(),y.canopyPivot.quaternion.setFromUnitVectors(f,M);const w=y.deployFrac,A=1+.028*Math.sin(n*8.5+g);y.riserGroup.scale.set(.32+.68*w,.25+.75*w,.32+.68*w),y.canopyGroup.scale.set((.24+.76*w)*A,.32+.68*w,(.24+.76*w)*A)}}}ensureAeroArrowPool(t){for(;this.aeroDragArrows.length<t;){const e=new Ss(new P(0,-1,0),new P,5,16726866,1.15,.65);e.visible=!1,this.aeroOverlayGroup.add(e),this.aeroDragArrows.push(e);const n=new Ss(new P(1,0,0),new P,5,2680063,1.15,.65);n.visible=!1,this.aeroOverlayGroup.add(n),this.aeroLiftArrows.push(n)}}updateAeroForcesOverlay(t,e,n){const i=this.aeroOverlayEnabled&&!this.mapView&&!this.destroyed&&t.length>0;if(this.aeroOverlayGroup.visible=i,!i)return;this.ensureAeroArrowPool(t.length);const a=r=>Math.min(24,Math.max(1.2,Math.log10(1+r/18)*5.2));for(let r=0;r<this.aeroDragArrows.length;r++){const l=this.aeroDragArrows[r],h=this.aeroLiftArrows[r];if(r>=t.length){l.visible=!1,h.visible=!1;continue}const c=t[r],d=c.dragWorld.length();if(d>5){const u=a(d);l.visible=!0,l.position.copy(c.originWorld),l.setDirection(c.dragWorld.clone().divideScalar(d)),l.setLength(u,Math.min(1.8,u*.28),Math.min(.95,u*.16))}else l.visible=!1;const p=c.liftWorld.length();if(p>8){const u=a(p);h.visible=!0,h.position.copy(c.originWorld),h.setDirection(c.liftWorld.clone().divideScalar(p)),h.setLength(u,Math.min(1.8,u*.28),Math.min(.95,u*.16))}else h.visible=!1}const o=n.length();if(o>10){const r=Math.min(28,a(o)*1.15);this.aeroNetArrow.visible=!0,this.aeroNetArrow.position.copy(e),this.aeroNetArrow.setDirection(n.clone().divideScalar(o)),this.aeroNetArrow.setLength(r,Math.min(2.4,r*.26),Math.min(1.25,r*.16))}else this.aeroNetArrow.visible=!1}updateLandingGearPose(t){const e=this.landingGearDeployed?1:0,n=.85;if(this.gearDeployFrac<e?this.gearDeployFrac=Math.min(e,this.gearDeployFrac+t*n):this.gearDeployFrac>e&&(this.gearDeployFrac=Math.max(e,this.gearDeployFrac-t*n)),!!this.vessel)for(const i of this.vessel.flightParts)i.landingLegRig&&(i.landingLegRig.compressionM*=Math.exp(-10*t),go(i.landingLegRig,this.gearDeployFrac))}resolveTerrainCollisions(t,e,n,i,a,o){const r=Yt[this.bodyId],l=this.bodyMeshes[this.bodyId].rotation.y,c=oe(this.pos)-r.radiusM,d=Math.max(4,(this.baseAnalysis?.totalHeightM??16)*.48),p=Za(this.bodyId,this.pos,l),u=this.baseAnalysis?.hasLandingLegs&&this.gearDeployFrac>.4?2.4*this.gearDeployFrac:0;if(this.lastRadarAltM=Math.max(0,c-p.elevationM-(d+u)),this.inGroundContact=!1,this.contactPointsTouching=0,this.bodyId==="sun"){c<=d&&this.triggerDestruction("thermal","SOLAR PHOTOSPHERE VAPORIZATION","Spacecraft plunged into Sol and was instantly vaporized.",0,oe(this.vel),t);return}if(!To(this.bodyId)){c<=0&&this.triggerDestruction("structural",`CRUSHED IN ${r.name.toUpperCase()} DEEP ATMOSPHERE`,`Spacecraft descended past ${r.name}'s 1-bar cloud deck and was crushed by extreme atmospheric pressure.`,0,oe(this.vel),t);return}if(c>8500||!this.vessel||!this.baseAnalysis)return;if(!this.softLanded&&this.lastRadarAltM<600&&this.timeWarp>1&&(this.timeWarp=1),this.vessel.root.position.set(0,0,0),this.vessel.root.quaternion.copy(this.shipQuat),this.vessel.root.updateMatrixWorld(!0),this.softLanded){const R=r.rotationRadS,C=R*this.metSec;if(this.landedBodyFixedPos){const G=Math.cos(C),X=Math.sin(C);this.pos={x:this.landedBodyFixedPos.x*G+this.landedBodyFixedPos.z*X,y:this.landedBodyFixedPos.y,z:-this.landedBodyFixedPos.x*X+this.landedBodyFixedPos.z*G};const nt=new Kt().setFromAxisAngle(new P(0,1,0),C);this.shipQuat.copy(nt).multiply(this.landedBodyFixedQuat).normalize()}const L={x:R*this.pos.z,y:0,z:-R*this.pos.x};this.vel=L;const O=Ee(this.pos),H=ga(a,O),B=r.mu/(r.radiusM*r.radiusM);if(o>0&&H>B*1.02){this.softLanded=!1,this.landedBodyFixedPos=null,this.inGroundContact=!1,this.vel=Mn(this.vel,we(O,(H-B)*e)),this.pos=Mn(this.pos,we(this.vel,e));return}this.lastRadarAltM=0,this.inGroundContact=!0;return}const f=[],M=new P;for(const R of this.vessel.flightParts)if(!R.detached){if(R.landingLegRig){this.gearDeployFrac>.55&&(R.landingLegRig.footpadTip.getWorldPosition(M),f.push({pWorld:M.clone(),maxImpactMS:14.5,springK:42*t,dampC:14*t,friction:.88,part:R,legRig:R.landingLegRig}));continue}if(R.placement==="stack"||R.placement==="node"||!R.isFragileRadial){const C=R.heightM*.5,L=R.radiusM,O=re[R.defId],H=R.isCrewPart?9.5:O?.aerobrake?8.5:6,B=[[0,-C,0],[L,-C,0],[-L,-C,0],[0,-C,L],[0,-C,-L],[L,C,0],[-L,C,0],[0,C,L],[0,C,-L]];for(const[G,X,nt]of B){const dt=new P(G,X,nt).applyMatrix4(R.unitGroup.matrixWorld);f.push({pWorld:dt,maxImpactMS:H,springK:78*t,dampC:16*t,friction:.65,part:R})}}else if(R.isFragileRadial){const C=R.localCenter.clone().multiplyScalar(1.35).applyQuaternion(this.shipQuat);f.push({pWorld:C,maxImpactMS:4.5,springK:36*t,dampC:10*t,friction:.55,part:R})}}if(f.length>0){let R=1/0;for(const C of f){const L={x:this.pos.x+C.pWorld.x,y:this.pos.y+C.pWorld.y,z:this.pos.z+C.pWorld.z},O=oe(L)-(r.radiusM+p.elevationM);O<R&&(R=O)}Number.isFinite(R)&&(this.lastRadarAltM=Math.max(0,R))}const g=r.rotationRadS,m={x:g*this.pos.z,y:0,z:-g*this.pos.x},y=new P(this.vel.x-m.x,this.vel.y-m.y,this.vel.z-m.z),S=this.angularVel.clone().applyQuaternion(this.shipQuat),v=new P,w=new P,A=new P,T=new P,_=new P;let x=0,b=0,E=0,N=0;for(const R of f){if(R.part.detached)continue;const C={x:this.pos.x+R.pWorld.x,y:this.pos.y+R.pWorld.y,z:this.pos.z+R.pWorld.z},L=Za(this.bodyId,C,l),O=oe(C),H=r.radiusM+L.elevationM-O;if(H<=0)continue;const B=new P().crossVectors(S,R.pWorld),G=y.clone().add(B),X=-G.dot(L.normalWorld);if(X>R.maxImpactMS){const gt=y.length(),yt=`surface impact at ${X>=1e3?`${(X/1e3).toFixed(2)} km/s`:`${X.toFixed(1)} m/s`} (limit ${R.maxImpactMS.toFixed(1)} m/s)`;if(this.destroySinglePart(R.part,"impact",yt,Ee(this.vel),gt,0,i)){this.pos=Mn(this.pos,we({x:L.normalWorld.x,y:L.normalWorld.y,z:L.normalWorld.z},Math.max(0,H)));return}N++;const j=!R.part.isFragileRadial&&!R.legRig?Math.min(14,X*.42):Math.min(5.5,X*.22);T.addScaledVector(L.normalWorld,j);const J=L.normalWorld.clone().multiplyScalar(t*j*.35);_.add(new P().crossVectors(R.pWorld,J));continue}b++,R.legRig&&(E++,R.legRig.compressionM=Math.max(R.legRig.compressionM,Math.min(1.05,H*1.18)),go(R.legRig,this.gearDeployFrac));const nt=Math.max(0,R.springK*H+R.dampC*Math.max(0,X)),dt=L.normalWorld.clone().multiplyScalar(nt),Mt=L.normalWorld.clone().multiplyScalar(G.dot(L.normalWorld)),k=G.clone().sub(Mt),V=k.length(),Y=new P;if(V>1e-4){const yt=(V<2.2?Math.max(R.friction,1.35):R.friction)*nt,St=t*V*12.5;Y.copy(k).multiplyScalar(-Math.min(yt,St)/V)}const Z=dt.add(Y);v.add(Z),w.add(new P().crossVectors(R.pWorld,Z)),A.add(L.normalWorld),H>x&&(x=H)}if(N>0){this.sasMode!=="manual"&&this.sasMode!=="radialOut"&&(this.sasMode="manual");const R=Math.min(22,Math.max(4,y.length()*.72));T.length()>R&&T.setLength(R),this.vel.x+=T.x,this.vel.y+=T.y,this.vel.z+=T.z;const C=Math.max(8,this.baseAnalysis.totalHeightM),L=Math.max(5e5,1/12*Math.max(1e3,t)*C*C),H=_.clone().applyQuaternion(this.shipQuat.clone().invert()).divideScalar(L).clampLength(0,1.2);this.angularVel.add(H)}if(b>0){this.inGroundContact=!0,this.contactPointsTouching=b,A.normalize(),this.sasMode!=="manual"&&this.sasMode!=="radialOut"&&(this.sasMode="manual");const R=Math.min(x,3.5)*.88;this.pos.x+=A.x*R,this.pos.y+=A.y*R,this.pos.z+=A.z*R;const C=Math.min(.035,e),L=v.clone().multiplyScalar(C/Math.max(100,t)),O=Math.max(12,y.length()*1.35+4);L.length()>O&&L.setLength(O),this.vel.x+=L.x,this.vel.y+=L.y,this.vel.z+=L.z;const B=-new P(this.vel.x-m.x,this.vel.y-m.y,this.vel.z-m.z).dot(A);if(B>0){const V=E>0?.08:.16,Y=B*(1+V);this.vel.x+=A.x*Y,this.vel.y+=A.y*Y,this.vel.z+=A.z*Y}const G=Math.max(10,this.baseAnalysis.totalHeightM),X=Math.max(6e5,1/12*t*G*G),dt=w.clone().applyQuaternion(this.shipQuat.clone().invert()).multiplyScalar(C/X);if(dt.clampLength(0,1.4),this.angularVel.add(dt),this.angularVel.multiplyScalar(Math.exp(-5.5*n)),Math.abs(g)>1e-9){const V=g*e,Y=new Kt().setFromAxisAngle(new P(0,1,0),V);this.shipQuat.premultiply(Y).normalize()}const Mt=new Kt().setFromEuler(new Ve(this.angularVel.x*n,this.angularVel.y*n,this.angularVel.z*n));this.shipQuat.multiply(Mt).normalize();const k=Math.hypot(this.vel.x-m.x,this.vel.y-m.y,this.vel.z-m.z);if(b>=1&&k<1.35&&this.angularVel.length()<.4&&this.throttle<.02){this.softLanded=!0,this.vel=m,this.angularVel.set(0,0,0),this.throttle=0;const V=Math.cos(-l),Y=Math.sin(-l);this.landedBodyFixedPos={x:this.pos.x*V+this.pos.z*Y,y:this.pos.y,z:-this.pos.x*Y+this.pos.z*V};const Z=new Kt().setFromAxisAngle(new P(0,1,0),-l);this.landedBodyFixedQuat.copy(Z).multiply(this.shipQuat).normalize()}}}updateDetachedPartsPhysics(t,e,n){if(this.detachedBodies.length===0)return;const i=Yt[this.bodyId],a=i.rotationRadS,o=i.atmosphere?.rotationRadS??a,r=To(this.bodyId),l=new Kt,h=new Ve,c=new P(0,1,0),d=new P(0,0,1);for(let p=this.detachedBodies.length-1;p>=0;p--){const u=this.detachedBodies[p];u.lifeSec+=t;const f=u.worldPos.x-this.pos.x,M=u.worldPos.y-this.pos.y,g=u.worldPos.z-this.pos.z,m=f*f+M*M+g*g;if(u.lifeSec>=u.maxLifeSec||m>35e3*35e3){this.debrisGroup.remove(u.object),this.detachedBodies.splice(p,1);continue}if(u.settledOnGround&&u.settledBodyFixedPos){const E=Math.cos(n),N=Math.sin(n);u.worldPos={x:u.settledBodyFixedPos.x*E+u.settledBodyFixedPos.z*N,y:u.settledBodyFixedPos.y,z:-u.settledBodyFixedPos.x*N+u.settledBodyFixedPos.z*E},u.worldVel={x:a*u.worldPos.z,y:0,z:-a*u.worldPos.x};const R=new Kt().setFromAxisAngle(c,n);u.quat.copy(R).multiply(u.settledBodyFixedQuat).normalize(),u.object.position.set(u.worldPos.x-this.pos.x,u.worldPos.y-this.pos.y,u.worldPos.z-this.pos.z),u.object.quaternion.copy(u.quat);continue}const S=Math.max(1,oe(u.worldPos))-i.radiusM,v=ki(this.bodyId,S);let w={x:0,y:0,z:0};if(v.inAtmosphere&&v.densityKgM3>1e-11){const E={x:o*u.worldPos.z,y:0,z:-o*u.worldPos.x},N=pn(u.worldVel,E),R=oe(N);if(R>.15){const C=new P(N.x/R,N.y/R,N.z/R),L=.5*v.densityKgM3*R*R,O=c.clone().applyQuaternion(u.quat).normalize(),H=Math.min(1,Math.abs(O.dot(C))),B=Math.sqrt(Math.max(0,1-H*H));let G,X;const nt=new P;let dt=0,Mt=new P;if(u.isWingPanel&&u.wingPlanformM2>1){const It=d.clone().applyQuaternion(u.quat).normalize(),j=It.dot(C),J=Math.min(1,Math.abs(j)),F=Math.sqrt(Math.max(0,1-J*J));if(G=u.frontalAreaM2*F+u.wingPlanformM2*J,X=.28*F+1.55*J,nt.copy(It).addScaledVector(C,-j),nt.lengthSq()>1e-6){nt.normalize();const ct=u.aeroLiftCoeff*J*F*(j>=0?-1:1);dt=L*u.wingPlanformM2*ct}Mt.crossVectors(It,C)}else{G=u.frontalAreaM2*H+u.sideAreaM2*B,X=(u.isAerobrakeShield?1.48:.95)*H+1.25*B;const It=O.dot(C);if(nt.copy(O).addScaledVector(C,-It),nt.lengthSq()>1e-6){nt.normalize();const j=It>=0?-1:1;dt=L*u.sideAreaM2*.34*B*H*j}Mt.crossVectors(O,C)}const k=L*X*G,V=C.clone().multiplyScalar(-k).addScaledVector(nt,dt),Y=1/u.massKg;w={x:V.x*Y,y:V.y*Y,z:V.z*Y};const Z=Math.min(.05,e),gt=Math.max(120,.25*u.massKg*(u.radiusM*u.radiusM+u.heightM*u.heightM)),yt=Math.min(gt*3.2,(k*.22+Math.abs(dt)*.45)*u.radiusM);Mt.lengthSq()>1e-5&&(Mt.normalize(),u.angVel.addScaledVector(Mt,yt/gt*Z));const St=Math.min(2.2,v.densityKgM3*G*.08);u.angVel.multiplyScalar(Math.exp(-St*Z)),u.angVel.clampLength(0,7.5)}}const A=v.inAtmosphere?16:6,T=wh(u.worldPos,u.worldVel,w,i.mu,e,A);u.worldPos=T.r,u.worldVel=T.v;const _=Math.min(.08,e);h.set(u.angVel.x*_,u.angVel.y*_,u.angVel.z*_),l.setFromEuler(h),u.quat.premultiply(l).normalize();const x=oe(u.worldPos),b=x-i.radiusM;if(r&&b<8500){const E=Za(this.bodyId,u.worldPos,n),N=i.radiusM+E.elevationM+u.radiusM*.55-x;if(N>0){u.worldPos={x:u.worldPos.x+E.normalWorld.x*N,y:u.worldPos.y+E.normalWorld.y*N,z:u.worldPos.z+E.normalWorld.z*N};const R=a*u.worldPos.z,C=-a*u.worldPos.x,L=new P(u.worldVel.x-R,u.worldVel.y,u.worldVel.z-C),O=-L.dot(E.normalWorld);if(O>0){const B=O>1.4?.32:0;L.addScaledVector(E.normalWorld,O*(1+B));const G=E.normalWorld.clone().multiplyScalar(L.dot(E.normalWorld)),X=L.clone().sub(G),nt=X.length()<1.2?.92:.45;L.sub(X.multiplyScalar(nt)),u.worldVel={x:L.x+R,y:L.y,z:L.z+C},u.angVel.multiplyScalar(L.length()<.8?.35:.75),O>1.2&&(u.angVel.x+=(Math.random()-.5)*Math.min(3.5,O*.35),u.angVel.z+=(Math.random()-.5)*Math.min(3.5,O*.35))}if(Math.hypot(u.worldVel.x-R,u.worldVel.y,u.worldVel.z-C)<.75&&u.angVel.length()<.45){u.settledOnGround=!0,u.angVel.set(0,0,0);const B=Math.cos(-n),G=Math.sin(-n);u.settledBodyFixedPos={x:u.worldPos.x*B+u.worldPos.z*G,y:u.worldPos.y,z:-u.worldPos.x*G+u.worldPos.z*B};const X=new Kt().setFromAxisAngle(c,-n);u.settledBodyFixedQuat.copy(X).multiply(u.quat).normalize()}}}u.object.position.set(u.worldPos.x-this.pos.x,u.worldPos.y-this.pos.y,u.worldPos.z-this.pos.z),u.object.quaternion.copy(u.quat)}}updateDebrisFX(t){if(this.blastAgeSec+=t,this.blastFlash){const e=1+this.blastAgeSec*8.5;this.blastFlash.scale.setScalar(e);const n=this.blastFlash.material;n.opacity=Math.max(0,.95-this.blastAgeSec*.36),n.opacity<=.005&&(this.blastFlash.visible=!1)}if(this.blastShockRing){const e=1+this.blastAgeSec*15;this.blastShockRing.scale.setScalar(e),this.blastShockRing.lookAt(this.shipCamera.position);const n=this.blastShockRing.material;n.opacity=Math.max(0,.9-this.blastAgeSec*.28),n.opacity<=.005&&(this.blastShockRing.visible=!1)}for(let e=this.localFlashes.length-1;e>=0;e--){const n=this.localFlashes[e];if(n.ageSec+=t,n.ageSec>=n.maxAgeSec){this.debrisGroup.remove(n.mesh),this.localFlashes.splice(e,1);continue}const i=n.ageSec/n.maxAgeSec;n.mesh.scale.setScalar(1+i*3.8),n.mesh.material.opacity=Math.max(0,.92*(1-i))}for(let e=this.debrisPieces.length-1;e>=0;e--){const n=this.debrisPieces[e];if(n.lifeSec+=t,n.lifeSec>n.maxLifeSec){this.debrisGroup.remove(n.mesh),this.debrisPieces.splice(e,1);continue}n.mesh.position.addScaledVector(n.vel,t),n.vel.multiplyScalar(Math.exp(-.22*t)),n.mesh.rotation.x+=n.rotVel.x*t,n.mesh.rotation.y+=n.rotVel.y*t,n.mesh.rotation.z+=n.rotVel.z*t;const i=n.mesh.material;i.emissiveIntensity>0&&(i.emissiveIntensity=Math.max(.15,i.emissiveIntensity-t*.14))}}update(t,e){if(!this.active||!this.blueprint||!this.baseAnalysis)return null;const n=Math.min(.05,Math.max(.001,t));if(this.destroyed)return this.updateCameraRig(n),this.celestialCamera.quaternion.copy(this.shipCamera.quaternion),this.skyboxMesh.position.copy(this.celestialCamera.position),this.updateDebrisFX(n),this.detachedBodies.length>0&&this.updateDetachedPartsPhysics(n,n,this.bodyMeshes[this.bodyId].rotation.y),this.lastTelemetry;(this.debrisPieces.length>0||this.localFlashes.length>0)&&this.updateDebrisFX(n),this.keys.has("shift")&&(this.throttle=Math.min(1,this.throttle+n*.55)),this.keys.has("control")&&(this.throttle=Math.max(0,this.throttle-n*.55));const i=Yt[this.bodyId],a=this.propCurrent.lh2+this.propCurrent.methalox+this.propCurrent.argon+this.propCurrent.xenon,r=this.getLiveDryMassKg()+a,l=this.buildAeroParams(r),h=dy(this.bodyId,this.pos,this.vel,l);h.inAtmosphere&&(h.dynamicPressurePa>40||h.heatFluxKWm2>6)&&this.timeWarp>10&&(this.timeWarp=10),h.inAtmosphere&&(h.dynamicPressurePa>1200||h.heatFluxKWm2>80)&&this.timeWarp>1&&(this.timeWarp=1);const c=oe(this.pos)-i.radiusM;this.softLanded||(this.bodyId!=="sun"&&c<25e3&&this.timeWarp>10&&(this.timeWarp=10),this.bodyId!=="sun"&&c<1200&&this.timeWarp>1&&(this.timeWarp=1));const d=n*this.timeWarp;this.metSec+=d;for(const wt of["earth","moon","mars","jupiter"])this.bodyMeshes[wt].rotation.y=Yt[wt].rotationRadS*this.metSec;if(this.earthClouds&&(this.earthClouds.rotation.y=Yt.earth.rotationRadS*.05*this.metSec),this.softLanded&&this.landedBodyFixedPos){const wt=i.rotationRadS,le=wt*this.metSec,ue=Math.cos(le),Ye=Math.sin(le);this.pos={x:this.landedBodyFixedPos.x*ue+this.landedBodyFixedPos.z*Ye,y:this.landedBodyFixedPos.y,z:-this.landedBodyFixedPos.x*Ye+this.landedBodyFixedPos.z*ue},this.vel={x:wt*this.pos.z,y:0,z:-wt*this.pos.x};const Ze=new Kt().setFromAxisAngle(new P(0,1,0),le);this.shipQuat.copy(Ze).multiply(this.landedBodyFixedQuat).normalize()}const p=Gi(this.bodyId,this.metSec),u=Mn(p.pos,this.pos),M=Math.max(Yt.sun.radiusM*2,oe(u))/Vi,g=1/(M*M),m=Ee(we(u,-1)),y=yn(m).normalize(),S=fy(u,this.metSec),v=S.inEclipse,w=i.atmosphere?.rotationRadS??0,A=pn(this.vel,{x:w*this.pos.z,y:0,z:-w*this.pos.x}),T=yn(Ee(A)).normalize();this.updateLandingGearPose(n),this.updateSolarPanelArticulation(y,T,n),this.updateParachutes(T,n,e);const _=this.evaluatePerPartAerodynamics(r,d,e);this.skinTempK=_.hottestSkinTempK,this.softLanded||this.updateAttitude(n,_.aeroTorqueLocalNm,r);let x=0,b=0,E=0,N=0,R=!1;if(this.vessel){const wt=new Kt;for(const le of this.vessel.flightParts){if(le.detached)continue;const ue=re[le.defId]?.power;if(ue)if(ue.kind==="solar"){if(R=!0,S.sunlightFactor>.001){let Ye=1;if(le.solarPivot){le.solarPivot.getWorldQuaternion(wt);const Ze=le.panelFaceNormalLocal.clone().applyQuaternion(wt).normalize();Ye=Math.abs(Ze.dot(y))}x+=ue.outputKW*g*Ye*S.sunlightFactor}}else ue.kind==="reactor"&&this.reactorOnline?(b+=ue.outputKW,N+=ue.wasteHeatKW):ue.kind==="rtg"&&(E+=ue.outputKW)}}const C=x+b+E;let L=0,O=0;for(const wt of this.baseAnalysis.engineGroups){if(!this.enabledEngineDefs.has(wt.defId)||this.propCurrent[wt.propellant]<=.01)continue;const le=this.getIntactPartCountByDef(wt.defId);if(le<=0)continue;const ue=re[wt.defId];if(!ue?.engine)continue;const Ye=ue.engine.engineClass==="vasimr"||ue.engine.engineClass==="ion",Ze=ue.engine.activePowerKW*le*this.throttle;Ye?L+=Ze:O+=Ze}const H=this.baseAnalysis.basePowerDrawKW,B=H+O+L,G=C-B;let X=1;if(G>=0)this.batteryKWh=Math.min(this.batteryMaxKWh,this.batteryKWh+G*d/3600);else{const wt=-G*d/3600;if(this.batteryKWh>=wt)this.batteryKWh-=wt;else{this.batteryKWh=0;const le=Math.max(0,C-H-O);X=L>.01?Math.min(1,le/L):1}}const nt=Math.max(0,oe(this.pos)-i.radiusM),dt=ki(this.bodyId,nt).pressurePa/101325,Mt=this.coreTempK>1420?Math.max(.08,1-(this.coreTempK-1420)/180):1;let k=0,V=0,Y=0,Z=0,gt=0,yt=0;for(const wt of this.baseAnalysis.engineGroups){if(!this.enabledEngineDefs.has(wt.defId))continue;const le=this.getIntactPartCountByDef(wt.defId);if(le<=0)continue;const ue=re[wt.defId];if(!ue?.engine)continue;const Ye=Es(ue,this.vasimrMode,dt),Ze=Es(ue,this.vasimrMode,0);Z+=Ye.thrustKN*le,gt+=Ze.thrustKN*le,yt+=Ye.thrustKN*le*1e3/(Math.max(1,Ye.ispSec)*Fi);const Fn=this.propCurrent[wt.propellant];if(Fn<=.01||this.throttle<=.001)continue;const _n=ue.engine.engineClass==="vasimr"||ue.engine.engineClass==="ion",es=this.throttle*Mt*(_n?X:1),Os=Ye.thrustKN*le*es,D=ue.engine.activeHeatKW*le,Q=Os*1e3/(Math.max(1,Ye.ispSec)*Fi)*d;if(Q>Fn){const et=Fn/Math.max(1e-9,Q);this.propCurrent[wt.propellant]=0,k+=Os*et,V+=D*es*et}else this.propCurrent[wt.propellant]-=Q,k+=Os,V+=D*es;ue.engine.activeRadSvHr1m>0&&(Y=Math.max(Y,es))}const St=yt>0?Z*1e3/(yt*Fi):0,It=gt>0?Math.round(Z/gt*100):100,j=this.propCurrent.lh2+this.propCurrent.methalox+this.propCurrent.argon+this.propCurrent.xenon,J=this.getLiveDryMassKg()+j,F=new P(0,1,0).applyQuaternion(this.shipQuat).normalize(),ct=J>0?k*1e3/J:0,rt={x:F.x*ct,y:F.y*ct,z:F.z*ct},pt=Mn(rt,_.totalAeroAccelWorld),ot=_.inAtmosphere||this.timeWarp>=1e3?48:this.timeWarp>=100?24:12;if(!this.softLanded){const wt=wh(this.pos,this.vel,pt,i.mu,d,ot);this.pos=wt.r,this.vel=wt.v}_.peakHeatFluxKWm2>this.peakHeatFluxKWm2&&(this.peakHeatFluxKWm2=_.peakHeatFluxKWm2),this.skinTempK>this.peakSkinTempK&&(this.peakSkinTempK=this.skinTempK),_.dragG>this.peakDragG&&(this.peakDragG=_.dragG),this.resolveTerrainCollisions(J,d,n,e,rt,k),this.detachedBodies.length>0&&this.updateDetachedPartsPhysics(n,d,this.bodyMeshes[this.bodyId].rotation.y);const At=oe(this.pos)-i.radiusM;if(!this.destroyed&&_.failedParts.length>0)for(const wt of _.failedParts){if(this.destroyed)break;this.destroySinglePart(wt.part,wt.cause,wt.reason,_.airVelDirWorld,_.airSpeedMS,At,e)}this.destroyed||this.checkSoiTransitions();let U=1;if(this.vessel){const wt=this.vessel.flightParts.filter(le=>!!re[le.defId]?.radiator);wt.length>0&&(U=wt.filter(le=>!le.detached).length/wt.length)}const I=N,$=this.baseAnalysis.baseHeatKW+I+V+_.aeroHeatSoakKW,it=Math.max(14,this.baseAnalysis.totalRadiatorAreaM2*.9*U+this.baseAnalysis.totalHeightM*2.5),lt=Math.max(3500,this.baseAnalysis.dryMassKg*.42),at=Math.pow($*1e3/(Ir*it)+Math.pow(240,4),.25),Ut=Ir*it*(Math.pow(this.coreTempK,4)-Math.pow(240,4))/1e3;if(d>15){const wt=1-Math.exp(-n*2.5);this.coreTempK+=(at-this.coreTempK)*wt}else{const wt=($-Ut)/lt*d*18;this.coreTempK=Math.max(240,Math.min(1750,this.coreTempK+wt))}const xt=my(this.bodyId,oe(this.pos),this.speActive),Pt={lh2:this.propMax.lh2>0?this.propCurrent.lh2/this.propMax.lh2:0,methalox:this.propMax.methalox>0?this.propCurrent.methalox/this.propMax.methalox:0,argon:this.propMax.argon>0?this.propCurrent.argon/this.propMax.argon:0,xenon:this.propMax.xenon>0?this.propCurrent.xenon/this.propMax.xenon:0},qt=new Map;if(this.vessel)for(const wt of this.vessel.flightParts)wt.detached||qt.set(wt.uid,(qt.get(wt.uid)??0)+1);const vt={label:i.name,ambientRadMSvDay:xt.ambientUnshieldedMSvDay,isSPE:this.speActive};let Lt=xt.ambientUnshieldedMSvDay,Tt=0,Rt=xt.ambientUnshieldedMSvDay,_t=!1;for(const wt of[...this.blueprint.stack,...this.blueprint.radials]){if((qt.get(wt.uid)??0)<=0)continue;const le=re[wt.defId];if(!le)continue;const ue=this.baseAnalysis.layoutMap.get(wt.uid),Ye=ue?ue.y:0;if(le.customizableHabitat){const Ze=wt.habConfig??We,Fn=Yi(Ze),_n=El(Ye,Ze.shieldingGcm2,Fn.ambientAttenuation,Fn.nuclearWallAttenuation,this.blueprint,this.baseAnalysis.layoutMap,vt,this.reactorOnline,Y,Pt,qt);(!_t||_n.totalMSvDay>Rt)&&(Lt=_n.ambientMSvDay,Tt=_n.nuclearMSvDay,Rt=_n.totalMSvDay,_t=!0)}else if(le.crewCapacity&&le.crewCapacity>0){const Ze=le.baseShieldingGcm2??14,Fn=li.polyethylene,_n=El(Ye,Ze,.22+.78*Math.pow(.5,Ze/Fn.ambientHalfValueGcm2),Math.max(.02,Math.pow(.5,Ze/Fn.nuclearHalfValueGcm2)),this.blueprint,this.baseAnalysis.layoutMap,vt,this.reactorOnline,Y,Pt,qt);(!_t||_n.totalMSvDay>Rt)&&(Lt=_n.ambientMSvDay,Tt=_n.nuclearMSvDay,Rt=_n.totalMSvDay,_t=!0)}}this.cumulativeDoseMSv+=Rt*d/86400;const Gt=uy(this.pos,this.vel,this.bodyId);this.updateVisuals(Gt,u,y,S,X*Mt,_,e,n);const Wt=yn(Ee(this.pos)).normalize(),he=Math.abs(Wt.y)<.96?new P(0,1,0):new P(0,0,1),W=new P().crossVectors(he,Wt).normalize(),Dt=new P().crossVectors(Wt,W).normalize(),st=this.getDisplayVelocityWorld(),ht=oe(st),Nt=ht>.05?yn(Ee(st)).normalize():Wt.clone(),Ct=Nt.clone().negate(),Qt=Ki(this.pos,this.vel),Bt=oe(Qt)>1e-4?yn(Ee(Qt)).normalize():new P(0,1,0),tt=Bt.clone().negate();this.lastNavballState={shipQuat:this.shipQuat.clone(),radialOutWorld:Wt,northWorld:Dt,eastWorld:W,progradeWorld:Nt,retrogradeWorld:Ct,normalWorld:Bt,antiNormalWorld:tt,radialInWorld:Wt.clone().negate(),speedMS:ht,velocityMode:this.velocityMode,sasMode:this.sasMode,destroyed:this.destroyed},this.recentPartLossMessages=this.recentPartLossMessages.filter(wt=>wt.expireAt>e);const bt=this.vessel?this.vessel.flightParts.filter(wt=>wt.detached).length:0,ee=this.getCrewModuleCounts(),ze=this.vessel?this.vessel.flightParts.some(wt=>!wt.detached&&!!wt.landingLegRig):this.baseAnalysis.hasLandingLegs,Tn=this.vessel?this.vessel.flightParts.some(wt=>!wt.detached&&!!wt.parachuteRig):this.baseAnalysis.hasParachutes,Vn=ki(this.bodyId,Math.max(0,At)),$e=Vn.pressurePa/101325,xn=this.getLiveDryMassKg()+this.propCurrent.lh2+this.propCurrent.methalox+this.propCurrent.argon+this.propCurrent.xenon,Pn=this.computeRemainingDeltaV(xn,$e),Te=[];for(const wt of this.recentPartLossMessages)Te.push({severity:"danger",message:wt.msg});if(!this.destroyed&&bt>0){const wt=ee.total>0?` · ${ee.intact}/${ee.total} crew module${ee.total>1?"s":""} intact`:"";Te.push({severity:"warn",message:`HULL DAMAGED: ${bt} part${bt>1?"s":""} destroyed${wt}.`})}_.inAtmosphere&&_.peakHeatFluxKWm2>4&&(this.skinTempK>_.maxSkinTempK*.82?Te.push({severity:"danger",message:`CRITICAL HEATING (${_.hottestPartName}): ${Math.round(this.skinTempK)} / ${Math.round(_.maxSkinTempK)} K!`}):Te.push({severity:"warn",message:`Aerobraking · Mach ${_.mach.toFixed(1)} · ${_.peakHeatFluxKWm2.toFixed(0)} kW/m² (${_.hottestPartName})`}),this.baseAnalysis.hasAerobrakeShield&&!_.shieldProtected&&Te.push({severity:"danger",message:`Aerobrake Shield misaligned! Point ${this.baseAnalysis.aerobrakeShieldAtTop?"PROGRADE":"RETROGRADE"} into airstream!`})),this.bodyId!=="sun"&&this.lastRadarAltM<3500&&!this.softLanded&&Te.push({severity:"danger",message:`TERRAIN PROXIMITY: ${this.lastRadarAltM>=1e3?`${(this.lastRadarAltM/1e3).toFixed(2)} km`:`${this.lastRadarAltM.toFixed(0)} m`} AGL over ${i.name}!${ze&&!this.landingGearDeployed?" Deploy Landing Gear (G)!":""}`}),this.softLanded&&Te.push({severity:"warn",message:Pn>5?`LANDED on ${i.name} (${this.contactPointsTouching} contact pts). Throttle up to launch.`:`LANDED on ${i.name} — surviving crew safe (${ee.intact}/${ee.total} crew modules intact).`}),v&&this.baseAnalysis.solarPowerKW>10&&Te.push({severity:"warn",message:"Planetary Eclipse — solar arrays in shadow."}),X<.99&&this.throttle>.01&&Te.push({severity:"danger",message:`Low electrical power! Electric engines at ${(X*100).toFixed(0)}%.`}),this.coreTempK>1350&&Te.push({severity:"danger",message:`CORE OVERHEAT (${Math.round(this.coreTempK)} K)! Thermal limiter engaged.`}),this.speActive&&Te.push({severity:"danger",message:"X-CLASS SOLAR PARTICLE STORM ACTIVE!"}),xt.inBelt&&Te.push({severity:"warn",message:`Inside ${xt.beltName} — elevated radiation flux.`});const Oe=re["eng-vasimr"],Pe=Es(Oe,this.vasimrMode,$e);return this.lastTelemetry={bodyId:this.bodyId,bodyName:i.name,elements:Gt,helioAU:M,solarFluxPct:g*100*S.sunlightFactor,inEclipse:v,sunlightFactor:S.sunlightFactor,shadowOccluderName:S.occluderBodyId?Yt[S.occluderBodyId].name:null,sunShipVisibility:this.sunShipVisibility,metSec:this.metSec,timeWarp:this.timeWarp,throttle:this.throttle,actualThrustKN:k,remainingDeltaV:Pn,wetMassKg:xn,propellants:{lh2:{currentKg:this.propCurrent.lh2,maxKg:this.propMax.lh2},methalox:{currentKg:this.propCurrent.methalox,maxKg:this.propMax.methalox},argon:{currentKg:this.propCurrent.argon,maxKg:this.propMax.argon},xenon:{currentKg:this.propCurrent.xenon,maxKg:this.propMax.xenon}},powerGenKW:C,powerDrawKW:B,batteryPct:this.batteryKWh/this.batteryMaxKWh*100,batteryKWh:this.batteryKWh,batteryMaxKWh:this.batteryMaxKWh,electricThrottleFactor:X,hasSolarPanels:R,solarFeatherMode:this.solarFeatherMode,solarWindAngleDeg:_.solarWindAngleDeg,coreTempK:this.coreTempK,heatInKW:$,heatOutKW:Ut,thermalThrottleFactor:Mt,inAtmosphere:_.inAtmosphere,atmoTopAltM:i.atmosphere?.topAltM??0,atmoDensityKgM3:_.densityKgM3,atmoPressureKPa:Vn.pressurePa/1e3,mach:_.mach,dynamicPressureKPa:_.dynamicPressurePa/1e3,dragG:_.dragG,heatFluxKWm2:_.peakHeatFluxKWm2,skinTempK:this.skinTempK,maxSkinTempK:_.maxSkinTempK,hasAerobrakeShield:this.baseAnalysis.hasAerobrakeShield,shieldProtected:_.shieldProtected,aeroHeatSoakKW:_.aeroHeatSoakKW,aeroTorqueKNm:_.aeroTorqueMagKNm,hottestPartName:_.hottestPartName,detachedPartsCount:bt,detachedFlyingCount:this.detachedBodies.length,intactCrewParts:ee.intact,totalCrewParts:ee.total,hasParachutes:Tn,chutesArmed:this.chutesArmed,chutesStateLabel:this.getParachuteStatusLabel(),aeroOverlayEnabled:this.aeroOverlayEnabled,velocityMode:this.velocityMode,displaySpeedMS:ht,atmoPressureAtm:$e,liveEffectiveIspSec:St,liveAtmoEffPct:It,radarAltM:this.lastRadarAltM,terrainLodLabel:this.terrainLOD.getActiveLodLabel(),hasLandingLegs:ze,gearDeployed:this.landingGearDeployed,inGroundContact:this.inGroundContact,destroyed:this.destroyed,softLanded:this.softLanded,destructionReport:this.destructionReport,radRateMSvDay:Rt,ambientRadMSvDay:Lt,nuclearRadMSvDay:Tt,cumulativeDoseMSv:this.cumulativeDoseMSv,inBelt:xt.inBelt,beltName:xt.beltName,speActive:this.speActive,sasMode:this.sasMode,cameraMode:this.cameraMode,effectiveCameraMode:this.computeEffectiveCameraMode(),mapView:this.mapView,reactorOnline:this.reactorOnline,vasimrMode:this.vasimrMode,vasimrIspSec:Pe.ispSec,alerts:Te},this.lastTelemetry}computeRemainingDeltaV(t,e=0){if(!this.baseAnalysis)return 0;const n=this.getLiveDryMassKg(),i=[];for(const r of["methalox","lh2","xenon","argon"]){const l=this.propCurrent[r];if(l<=.1)continue;let h=0,c=0;for(const d of this.baseAnalysis.engineGroups)if(this.enabledEngineDefs.has(d.defId)&&d.propellant===r){const p=this.getIntactPartCountByDef(d.defId);if(p<=0)continue;const u=re[d.defId];if(!u?.engine)continue;const f=Es(u,this.vasimrMode,e);h+=f.thrustKN*p,c+=f.thrustKN*p*1e3/(Math.max(1,f.ispSec)*Fi)}h>0&&c>0&&i.push({isp:h*1e3/(c*Fi),fuel:l})}i.sort((r,l)=>r.isp-l.isp);let a=0,o=t;for(const r of i){const l=Math.max(n,o-r.fuel);o>l&&l>0&&(a+=r.isp*Fi*Math.log(o/l),o=l)}return a}updateAttitude(t,e,n){const i=(this.keys.has("w")?1:0)-(this.keys.has("s")?1:0),a=(this.keys.has("d")?1:0)-(this.keys.has("a")?1:0),o=(this.keys.has("e")?1:0)-(this.keys.has("q")?1:0);(i!==0||a!==0||o!==0)&&(this.sasMode="manual");const r=Math.max(12,this.baseAnalysis?.totalHeightM??24),l=Math.max(8e5,1/12*n*r*r),h=e.clone().divideScalar(l);if(h.clampLength(0,3.5),this.sasMode==="manual"){this.angularVel.x+=(i*1.6+h.x)*t,this.angularVel.z+=(a*1.6+h.z)*t,this.angularVel.y+=(o*1.6+h.y)*t,this.angularVel.multiplyScalar(Math.exp(-2.2*t));const d=new Kt().setFromEuler(new Ve(this.angularVel.x*t,this.angularVel.y*t,this.angularVel.z*t));this.shipQuat.multiply(d).normalize()}else{let c;const d=this.getDisplayVelocityWorld(),p=oe(d)>.05?Ee(d):Ee(this.pos),u=Ee(this.pos),f=Ee({x:this.pos.y*this.vel.z-this.pos.z*this.vel.y,y:this.pos.z*this.vel.x-this.pos.x*this.vel.z,z:this.pos.x*this.vel.y-this.pos.y*this.vel.x});switch(this.sasMode){case"prograde":c=p;break;case"retrograde":c=we(p,-1);break;case"normal":c=f;break;case"antinormal":c=we(f,-1);break;case"radialOut":c=u;break;default:c=p}const M=yn(c).normalize(),g=new Kt().setFromUnitVectors(new P(0,1,0),M),m=(this.baseAnalysis?.rcsTorqueKNm??60)*1e3*4,y=e.length(),S=y>m?Math.max(.8,4.5*(m/y)):4.5;if(this.shipQuat.slerp(g,Math.min(1,t*S)),y>m*.4){const v=new Kt().setFromEuler(new Ve(h.x*t*.35,h.y*t*.35,h.z*t*.35));this.shipQuat.multiply(v).normalize()}this.angularVel.set(0,0,0)}}updatePlasmaAmbientFX(t,e,n){if(!(!this.mapView&&!this.destroyed&&t.inAtmosphere&&t.peakHeatFluxKWm2>2.5)||!this.vessel){this.plasmaFxGroup.visible=!1,this.plasmaLight.intensity=0;return}this.plasmaFxGroup.visible=!0;const a=yn(t.airVelDirWorld).normalize();this.plasmaFxGroup.quaternion.setFromUnitVectors(new P(0,1,0),a);const o=Math.min(1,Math.pow(Math.max(0,(t.peakHeatFluxKWm2-2.5)/240),.56)),r=.92+.12*Math.sin(e*31)+.06*Math.cos(e*53),l=this.vessel.totalHeightM*.5,h=Math.max(3.2,Math.sqrt(this.baseAnalysis.frontalAreaM2/Math.PI)*1.15);this.plasmaLight.color.setHex(t.plasmaColorHex),this.plasmaLight.position.set(0,l+6,0),this.plasmaLight.intensity=o*18*r;const c=this.streakLines.material;c.color.setHex(t.plasmaCoreColorHex),c.opacity=Math.min(.75,o*.78);const d=this.streakLines.geometry.getAttribute("position"),p=d.array;for(let f=0;f<this.streakSpeeds.length;f++){const M=this.streakSpeeds[f]*(.8+o*1.8)*n;let g=p[f*6+1]-M;const m=this.streakLengths[f]*(.7+o*1.1);if(g<-l-42){const y=Math.random()*Math.PI*2,S=h*(.45+Math.random()*1.05),v=Math.cos(y)*S,w=Math.sin(y)*S;g=l+Math.random()*6,p[f*6]=v,p[f*6+2]=w,p[f*6+3]=v,p[f*6+5]=w}p[f*6+1]=g,p[f*6+4]=g-m}d.needsUpdate=!0;const u=Math.min(.45,t.dynamicPressurePa/18e3*.32);u>.005&&(this.shipCamera.position.x+=(Math.random()-.5)*u,this.shipCamera.position.y+=(Math.random()-.5)*u,this.shipCamera.position.z+=(Math.random()-.5)*u)}updateVisuals(t,e,n,i,a,o,r,l){if(this.updateCameraRig(l),this.celestialSunLight.position.copy(n).multiplyScalar(2e3),this.shipSunLight.position.copy(n).multiplyScalar(2e3),this.shipSunLight.intensity=3.1*i.sunlightFactor,i.penumbraWarmth>.005){const p=i.penumbraWarmth;this.shipSunLight.color.setRGB(1,1-.52*p,1-.78*p)}else this.shipSunLight.color.setRGB(1,1,1);this.shipAmbientLight.intensity=.09+.33*i.sunlightFactor;for(const p of["earth","moon","mars","jupiter"])this.bodyMeshes[p].rotation.y=Yt[p].rotationRadS*this.metSec;if(this.earthClouds&&(this.earthClouds.rotation.y=Yt.earth.rotationRadS*.05*this.metSec),this.vessel){this.vessel.root.visible=!this.mapView&&!this.destroyed,this.vessel.root.position.set(0,0,0),this.vessel.root.quaternion.copy(this.shipQuat),this.vessel.root.updateMatrixWorld(!0),Co(this.vessel.radiatorMaterials,this.coreTempK),Co(this.vessel.tpsMaterials,Math.min(1050,this.skinTempK*.65));const p=new Set;for(const g of this.vessel.flightParts)g.detached||p.add(g.uid);const u=this.vessel.plumes.filter(g=>p.has(g.uid)),f=Math.max(0,oe(this.pos)-Yt[this.bodyId].radiusM),M=Math.min(1,ki(this.bodyId,f).pressurePa/101325);Yy(u,this.throttle,this.enabledEngineDefs,g=>{const m=re[g];return m?.engine?this.propCurrent[m.engine.propellant]>.05:!1},a,this.vasimrMode,r,M,l)}this.terrainLOD.update(this.bodyId,this.pos,this.bodyMeshes[this.bodyId].rotation.y,this.mapView),this.updatePlasmaAmbientFX(o,r,l),this.updateSunShipOcclusion(n,l);const h=Yt[this.bodyId],c=.001,d=Gi(this.bodyId,this.metSec).pos;if(this.progradeArrow.visible=!1,this.orbitLine.visible=this.mapView,this.mapView){this.mapShipBeacon.visible=!this.destroyed,this.mapReferenceOrbits.visible=!0,this.celestialCamera.position.copy(this.shipCamera.position),this.celestialCamera.quaternion.copy(this.shipCamera.quaternion),this.celestialCamera.updateMatrixWorld(!0),this.skyboxMesh.position.copy(this.celestialCamera.position);for(const v of Object.keys(this.bodyMeshes)){const w=this.bodyMeshes[v],A=Yt[v];if(w.visible=!0,v===this.bodyId)w.position.set(0,0,0);else{const T=Gi(v,this.metSec).pos,_=pn(T,d);w.position.set(_.x*c,_.y*c,_.z*c)}w.scale.setScalar(A.radiusM*c)}const p=[];for(const v of["earth","moon","mars","jupiter"]){const w=this.bodyMeshes[v];w.visible&&p.push({center:w.position,radius:w.scale.x})}this.sunFlare.update(this.celestialCamera,this.bodyMeshes.sun.position,this.viewportW,this.viewportH,p,!1,1);const u=this.celestialCamera.position.length(),f=this.celestialCamera.position.distanceTo(this.bodyMeshes.earth.position),M=this.planetOrbitRings.moon;if(M){M.position.copy(this.bodyMeshes.earth.position),M.scale.setScalar(Yt.moon.orbitRadiusM*c);const v=Math.max(0,Math.min(1,(f-24e3)/11e4)),w=Math.max(0,Math.min(1,(38e6-f)/24e6)),A=(this.bodyId==="moon"?Math.max(v,.42):v)*w*.52;M.visible=A>.015,M.material.opacity=A}const g=this.bodyId==="sun"?1:Math.max(0,Math.min(1,(u-6e5)/6e6));for(const v of["earth","mars","jupiter"]){const w=this.planetOrbitRings[v];if(!w)continue;w.position.copy(this.bodyMeshes.sun.position),w.scale.setScalar(Yt[v].orbitRadiusM*c);const A=g*.56;w.visible=A>.015,w.material.opacity=A}this.mapShipBeacon.position.set(this.pos.x*c,this.pos.y*c,this.pos.z*c);const m=this.celestialCamera.position.distanceTo(this.mapShipBeacon.position);this.mapShipBeacon.scale.setScalar(Math.max(24,m*.0012));const y=py(t,144),S=new Float32Array(y.length*3);for(let v=0;v<y.length;v++)S[v*3]=y[v].x*c,S[v*3+1]=y[v].y*c,S[v*3+2]=y[v].z*c;this.orbitLine.geometry.setAttribute("position",new Be(S,3)),this.orbitLine.geometry.computeBoundingSphere()}else{this.mapShipBeacon.visible=!1,this.mapReferenceOrbits.visible=!1,this.celestialCamera.quaternion.copy(this.shipCamera.quaternion),this.celestialCamera.position.copy(this.shipCamera.position).multiplyScalar(c),this.celestialCamera.updateMatrixWorld(!0),this.skyboxMesh.position.copy(this.celestialCamera.position);for(const u of Object.keys(this.bodyMeshes)){const f=this.bodyMeshes[u],M=Yt[u];if(f.visible=!0,u===this.bodyId)f.position.set(-this.pos.x*c,-this.pos.y*c,-this.pos.z*c);else{const g=Gi(u,this.metSec).pos,m=pn(g,e);f.position.set(m.x*c,m.y*c,m.z*c)}f.scale.setScalar(M.radiusM*c)}const p=[];for(const u of["earth","moon","mars","jupiter"]){const f=this.bodyMeshes[u];f.visible&&p.push({center:f.position,radius:f.scale.x})}this.sunFlare.update(this.celestialCamera,this.bodyMeshes.sun.position,this.viewportW,this.viewportH,p,i.sunlightFactor<=.01,this.sunShipVisibility*i.sunlightFactor)}this.updateCelestialLabels(e,h.radiusM);for(const p of["earth","mars","jupiter"]){const u=this.atmosphereShaders[p],f=this.bodyMeshes[p];if(!u||!f.visible)continue;const M=f.scale.x,m=this.celestialCamera.position.distanceTo(f.position)<M*60;if(u.haloMesh.visible=m,u.surfaceHazeMesh.visible=m,!m)continue;const y=p==="earth"?1.055:p==="mars"?1.062:1.042;u.uniforms.uSunDir.value.copy(n),u.uniforms.uPlanetCenter.value.copy(f.position),u.uniforms.uPlanetRadius.value=M,u.uniforms.uAtmoRadius.value=M*y}}updateCelestialLabels(t,e){const n=this.celestialCamera.position,i=new P(0,0,-1).applyQuaternion(this.celestialCamera.quaternion),a=this.celestialCamera.fov*Math.PI/180,o=this.viewportH/(2*Math.tan(a*.5)),r=oe(this.pos)-e,l={sun:"#fff2b8",earth:"#58b4ff",moon:"#cbd5e1",mars:"#f08056",jupiter:"#e6b87d"},h=d=>d>=.1*Vi?`${(d/Vi).toFixed(2)} AU`:d>=1e9?`${(d/1e9).toFixed(1)}M km`:d>=1e6?`${(d/1e3).toLocaleString(void 0,{maximumFractionDigits:0})} km`:d>=1e3?`${(d/1e3).toFixed(0)} km`:`${Math.max(0,d).toFixed(0)} m`,c=[];for(const d of["sun","earth","moon","mars","jupiter"]){const p=Yt[d],u=this.bodyMeshes[d],f=d===this.bodyId;if(!this.mapView&&f&&r<12e3){c.push({id:d,name:p.name,distText:"",colorHex:l[d],x:0,y:0,visible:!1,isTinyDot:!1,isActiveBody:!0});continue}const M=u.position.clone().sub(n),g=Math.max(.001,M.length()),m=M.dot(i)>0,y=u.position.clone().project(this.celestialCamera),S=(y.x*.5+.5)*this.viewportW,v=(-y.y*.5+.5)*this.viewportH,w=m&&y.z<=1&&S>=-20&&S<=this.viewportW+20&&v>=-20&&v<=this.viewportH+20,A=u.scale.x/g*o,T=f?Math.max(0,oe(this.pos)-p.radiusM):Math.max(0,oe(pn(Gi(d,this.metSec).pos,t))-p.radiusM);c.push({id:d,name:p.name,distText:h(T),colorHex:l[d],x:S,y:v,visible:w,isTinyDot:A<4.5,isActiveBody:f})}this.celestialLabels=c}}const Ui=new Ql,ln=new P,vi=new P,Ie=new Kt,Ch={X:new P(1,0,0),Y:new P(0,1,0),Z:new P(0,0,1)},Lr={type:"change"},Rh={type:"mouseDown",mode:null},Ih={type:"mouseUp",mode:null},Lh={type:"objectChange"};class Qy extends yd{constructor(t,e=null){super(void 0,e);const n=new iM(this);this._root=n;const i=new sM;this._gizmo=i,n.add(i);const a=new aM;this._plane=a,n.add(a);const o=this;function r(S,v){let w=v;Object.defineProperty(o,S,{get:function(){return w!==void 0?w:v},set:function(A){w!==A&&(w=A,a[S]=A,i[S]=A,o.dispatchEvent({type:S+"-changed",value:A}),o.dispatchEvent(Lr))}}),o[S]=v,a[S]=v,i[S]=v}r("camera",t),r("object",void 0),r("enabled",!0),r("axis",null),r("mode","translate"),r("translationSnap",null),r("rotationSnap",null),r("scaleSnap",null),r("space","world"),r("size",1),r("dragging",!1),r("showX",!0),r("showY",!0),r("showZ",!0),r("minX",-1/0),r("maxX",1/0),r("minY",-1/0),r("maxY",1/0),r("minZ",-1/0),r("maxZ",1/0);const l=new P,h=new P,c=new Kt,d=new Kt,p=new P,u=new Kt,f=new P,M=new P,g=new P,m=0,y=new P;r("worldPosition",l),r("worldPositionStart",h),r("worldQuaternion",c),r("worldQuaternionStart",d),r("cameraPosition",p),r("cameraQuaternion",u),r("pointStart",f),r("pointEnd",M),r("rotationAxis",g),r("rotationAngle",m),r("eye",y),this._offset=new P,this._startNorm=new P,this._endNorm=new P,this._cameraScale=new P,this._parentPosition=new P,this._parentQuaternion=new Kt,this._parentQuaternionInv=new Kt,this._parentScale=new P,this._worldScaleStart=new P,this._worldQuaternionInv=new Kt,this._worldScale=new P,this._positionStart=new P,this._quaternionStart=new Kt,this._scaleStart=new P,this._getPointer=Zy.bind(this),this._onPointerDown=tM.bind(this),this._onPointerHover=Jy.bind(this),this._onPointerMove=eM.bind(this),this._onPointerUp=nM.bind(this),e!==null&&this.connect()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&Ui.setFromCamera(t,this.camera);const e=Dr(this._gizmo.picker[this.mode],Ui);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&Ui.setFromCamera(t,this.camera);const e=Dr(this._plane,Ui,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,Rh.mode=this.mode,this.dispatchEvent(Rh)}}pointerMove(t){const e=this.axis,n=this.mode,i=this.object;let a=this.space;if(n==="scale"?a="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(a="world"),i===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&Ui.setFromCamera(t,this.camera);const o=Dr(this._plane,Ui,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),n==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),a==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),a==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),i.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(a==="local"&&(i.position.applyQuaternion(Ie.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(i.position.x=Math.round(i.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(i.position.y=Math.round(i.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(i.position.z=Math.round(i.position.z/this.translationSnap)*this.translationSnap),i.position.applyQuaternion(this._quaternionStart)),a==="world"&&(i.parent&&i.position.add(ln.setFromMatrixPosition(i.parent.matrixWorld)),e.search("X")!==-1&&(i.position.x=Math.round(i.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(i.position.y=Math.round(i.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(i.position.z=Math.round(i.position.z/this.translationSnap)*this.translationSnap),i.parent&&i.position.sub(ln.setFromMatrixPosition(i.parent.matrixWorld)))),i.position.x=Math.max(this.minX,Math.min(this.maxX,i.position.x)),i.position.y=Math.max(this.minY,Math.min(this.maxY,i.position.y)),i.position.z=Math.max(this.minZ,Math.min(this.maxZ,i.position.z));else if(n==="scale"){if(e.search("XYZ")!==-1){let r=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(r*=-1),vi.set(r,r,r)}else ln.copy(this.pointStart),vi.copy(this.pointEnd),ln.applyQuaternion(this._worldQuaternionInv),vi.applyQuaternion(this._worldQuaternionInv),vi.divide(ln),e.search("X")===-1&&(vi.x=1),e.search("Y")===-1&&(vi.y=1),e.search("Z")===-1&&(vi.z=1);i.scale.copy(this._scaleStart).multiply(vi),this.scaleSnap&&(e.search("X")!==-1&&(i.scale.x=Math.round(i.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(i.scale.y=Math.round(i.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(i.scale.z=Math.round(i.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const r=20/this.worldPosition.distanceTo(ln.setFromMatrixPosition(this.camera.matrixWorld));let l=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(ln.copy(this.rotationAxis).cross(this.eye))*r):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(Ch[e]),ln.copy(Ch[e]),a==="local"&&ln.applyQuaternion(this.worldQuaternion),ln.cross(this.eye),ln.length()===0?l=!0:this.rotationAngle=this._offset.dot(ln.normalize())*r),(e==="E"||l)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),a==="local"&&e!=="E"&&e!=="XYZE"?(i.quaternion.copy(this._quaternionStart),i.quaternion.multiply(Ie.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),i.quaternion.copy(Ie.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),i.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Lr),this.dispatchEvent(Lh)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(Ih.mode=this.mode,this.dispatchEvent(Ih)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Lr),this.dispatchEvent(Lh),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Ui}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}}function Zy(s){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:s.button};{const t=this.domElement.getBoundingClientRect();return{x:(s.clientX-t.left)/t.width*2-1,y:-(s.clientY-t.top)/t.height*2+1,button:s.button}}}function Jy(s){if(this.enabled)switch(s.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(s));break}}function tM(s){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(s)),this.pointerDown(this._getPointer(s)))}function eM(s){this.enabled&&this.pointerMove(this._getPointer(s))}function nM(s){this.enabled&&(this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(s)))}function Dr(s,t,e){const n=t.intersectObject(s,!0);for(let i=0;i<n.length;i++)if(n[i].object.visible||e)return n[i];return!1}const to=new Ve,be=new P(0,1,0),Dh=new P(0,0,0),Nh=new ce,eo=new Kt,vo=new Kt,Kn=new P,Fh=new ce,ia=new P(1,0,0),Bi=new P(0,1,0),sa=new P(0,0,1),no=new P,Qs=new P,Zs=new P;class iM extends Ne{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){const e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}}class sM extends Ne{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const t=new Se({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new wi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=t.clone();n.opacity=.15;const i=e.clone();i.opacity=.5;const a=t.clone();a.color.setHex(16711680);const o=t.clone();o.color.setHex(65280);const r=t.clone();r.color.setHex(255);const l=t.clone();l.color.setHex(16711680),l.opacity=.5;const h=t.clone();h.color.setHex(65280),h.opacity=.5;const c=t.clone();c.color.setHex(255),c.opacity=.5;const d=t.clone();d.opacity=.25;const p=t.clone();p.color.setHex(16776960),p.opacity=.25,t.clone().color.setHex(16776960);const f=t.clone();f.color.setHex(7895160);const M=new mt(0,.04,.1,12);M.translate(0,.05,0);const g=new jt(.08,.08,.08);g.translate(0,.04,0);const m=new _e;m.setAttribute("position",new ae([0,0,0,1,0,0],3));const y=new mt(.0075,.0075,.5,3);y.translate(0,.25,0);function S(L,O){const H=new Fe(L,.0075,3,64,O*Math.PI*2);return H.rotateY(Math.PI/2),H.rotateX(Math.PI/2),H}function v(){const L=new _e;return L.setAttribute("position",new ae([0,0,0,1,1,1],3)),L}const w={X:[[new z(M,a),[.5,0,0],[0,0,-Math.PI/2]],[new z(M,a),[-.5,0,0],[0,0,Math.PI/2]],[new z(y,a),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new z(M,o),[0,.5,0]],[new z(M,o),[0,-.5,0],[Math.PI,0,0]],[new z(y,o)]],Z:[[new z(M,r),[0,0,.5],[Math.PI/2,0,0]],[new z(M,r),[0,0,-.5],[-Math.PI/2,0,0]],[new z(y,r),null,[Math.PI/2,0,0]]],XYZ:[[new z(new _i(.1,0),d.clone()),[0,0,0]]],XY:[[new z(new jt(.15,.15,.01),c.clone()),[.15,.15,0]]],YZ:[[new z(new jt(.15,.15,.01),l.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new z(new jt(.15,.15,.01),h.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},A={X:[[new z(new mt(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new z(new mt(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new z(new mt(.2,0,.6,4),n),[0,.3,0]],[new z(new mt(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new z(new mt(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new z(new mt(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new z(new _i(.2,0),n)]],XY:[[new z(new jt(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new z(new jt(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new z(new jt(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]]},T={START:[[new z(new _i(.01,2),i),null,null,null,"helper"]],END:[[new z(new _i(.01,2),i),null,null,null,"helper"]],DELTA:[[new En(v(),i),null,null,null,"helper"]],X:[[new En(m,i.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new En(m,i.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new En(m,i.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},_={XYZE:[[new z(S(.5,1),f),null,[0,Math.PI/2,0]]],X:[[new z(S(.5,.5),a)]],Y:[[new z(S(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new z(S(.5,.5),r),null,[0,Math.PI/2,0]]],E:[[new z(S(.75,1),p),null,[0,Math.PI/2,0]]]},x={AXIS:[[new En(m,i.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},b={XYZE:[[new z(new Ae(.25,10,8),n)]],X:[[new z(new Fe(.5,.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new z(new Fe(.5,.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new z(new Fe(.5,.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new z(new Fe(.75,.1,2,24),n)]]},E={X:[[new z(g,a),[.5,0,0],[0,0,-Math.PI/2]],[new z(y,a),[0,0,0],[0,0,-Math.PI/2]],[new z(g,a),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new z(g,o),[0,.5,0]],[new z(y,o)],[new z(g,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new z(g,r),[0,0,.5],[Math.PI/2,0,0]],[new z(y,r),[0,0,0],[Math.PI/2,0,0]],[new z(g,r),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new z(new jt(.15,.15,.01),c),[.15,.15,0]]],YZ:[[new z(new jt(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new z(new jt(.15,.15,.01),h),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new z(new jt(.1,.1,.1),d.clone())]]},N={X:[[new z(new mt(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new z(new mt(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new z(new mt(.2,0,.6,4),n),[0,.3,0]],[new z(new mt(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new z(new mt(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new z(new mt(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new z(new jt(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new z(new jt(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new z(new jt(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new z(new jt(.2,.2,.2),n),[0,0,0]]]},R={X:[[new En(m,i.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new En(m,i.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new En(m,i.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function C(L){const O=new Ne;for(const H in L)for(let B=L[H].length;B--;){const G=L[H][B][0].clone(),X=L[H][B][1],nt=L[H][B][2],dt=L[H][B][3],Mt=L[H][B][4];G.name=H,G.tag=Mt,X&&G.position.set(X[0],X[1],X[2]),nt&&G.rotation.set(nt[0],nt[1],nt[2]),dt&&G.scale.set(dt[0],dt[1],dt[2]),G.updateMatrix();const k=G.geometry.clone();k.applyMatrix4(G.matrix),G.geometry=k,G.renderOrder=1/0,G.position.set(0,0,0),G.rotation.set(0,0,0),G.scale.set(1,1,1),O.add(G)}return O}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=C(w)),this.add(this.gizmo.rotate=C(_)),this.add(this.gizmo.scale=C(E)),this.add(this.picker.translate=C(A)),this.add(this.picker.rotate=C(b)),this.add(this.picker.scale=C(N)),this.add(this.helper.translate=C(T)),this.add(this.helper.rotate=C(x)),this.add(this.helper.scale=C(R)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){const n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:vo;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let i=[];i=i.concat(this.picker[this.mode].children),i=i.concat(this.gizmo[this.mode].children),i=i.concat(this.helper[this.mode].children);for(let a=0;a<i.length;a++){const o=i[a];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let r;if(this.camera.isOrthographicCamera?r=(this.camera.top-this.camera.bottom)/this.camera.zoom:r=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(r*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(Ie.setFromEuler(to.set(0,0,0)),o.quaternion.copy(n).multiply(Ie),Math.abs(be.copy(ia).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(Ie.setFromEuler(to.set(0,0,Math.PI/2)),o.quaternion.copy(n).multiply(Ie),Math.abs(be.copy(Bi).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(Ie.setFromEuler(to.set(0,Math.PI/2,0)),o.quaternion.copy(n).multiply(Ie),Math.abs(be.copy(sa).applyQuaternion(n).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(Ie.setFromEuler(to.set(0,Math.PI/2,0)),be.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(Nh.lookAt(Dh,be,Bi)),o.quaternion.multiply(Ie),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),ln.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),ln.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(ln),o.visible=this.dragging):(o.quaternion.copy(n),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(be.copy(ia).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(be.copy(Bi).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(be.copy(sa).applyQuaternion(n).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(be.copy(sa).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(be.copy(ia).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(be.copy(Bi).applyQuaternion(n).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(eo.copy(n),be.copy(this.eye).applyQuaternion(Ie.copy(n).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(Nh.lookAt(this.eye,Dh,Bi)),o.name==="X"&&(Ie.setFromAxisAngle(ia,Math.atan2(-be.y,be.z)),Ie.multiplyQuaternions(eo,Ie),o.quaternion.copy(Ie)),o.name==="Y"&&(Ie.setFromAxisAngle(Bi,Math.atan2(be.x,be.z)),Ie.multiplyQuaternions(eo,Ie),o.quaternion.copy(Ie)),o.name==="Z"&&(Ie.setFromAxisAngle(sa,Math.atan2(be.y,be.x)),Ie.multiplyQuaternions(eo,Ie),o.quaternion.copy(Ie))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis||this.axis.split("").some(function(l){return o.name===l}))&&(o.material.color.setHex(16776960),o.material.opacity=1)}super.updateMatrixWorld(t)}}class aM extends z{constructor(){super(new ts(1e5,1e5,2,2),new Se({visible:!1,wireframe:!0,side:De,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),no.copy(ia).applyQuaternion(e==="local"?this.worldQuaternion:vo),Qs.copy(Bi).applyQuaternion(e==="local"?this.worldQuaternion:vo),Zs.copy(sa).applyQuaternion(e==="local"?this.worldQuaternion:vo),be.copy(Qs),this.mode){case"translate":case"scale":switch(this.axis){case"X":be.copy(this.eye).cross(no),Kn.copy(no).cross(be);break;case"Y":be.copy(this.eye).cross(Qs),Kn.copy(Qs).cross(be);break;case"Z":be.copy(this.eye).cross(Zs),Kn.copy(Zs).cross(be);break;case"XY":Kn.copy(Zs);break;case"YZ":Kn.copy(no);break;case"XZ":be.copy(Zs),Kn.copy(Qs);break;case"XYZ":case"E":Kn.set(0,0,0);break}break;case"rotate":default:Kn.set(0,0,0)}Kn.length()===0?this.quaternion.copy(this.cameraQuaternion):(Fh.lookAt(ln.set(0,0,0),Kn,be),this.quaternion.setFromRotationMatrix(Fh)),super.updateMatrixWorld(t)}}class oM{scene;camera;controls;transformControls;container;callbacks;vessel=null;ghostGroup;raycaster=new Ql;pointer=new ut;pointerDownPos={x:0,y:0};placingDef=null;placingSymmetry=1;placementQuat=new Kt;hoveredNode=null;hoveredRadial=null;gizmoMode="select";activeBinding=null;gizmoDragging=!1;suppressNextClick=!1;shiftHeld=!1;active=!0;constructor(t,e,n){this.container=t,this.callbacks=n,this.scene=new ho,this.scene.background=new kt(791328),this.scene.fog=new Bl(791328,.0022),this.camera=new cn(46,t.clientWidth/Math.max(1,t.clientHeight),.2,2e3),this.camera.position.set(28,12,34),this.controls=new Pd(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.screenSpacePanning=!0,this.controls.panSpeed=1.05,this.controls.rotateSpeed=.85,this.controls.mouseButtons={LEFT:ai.PAN,MIDDLE:ai.DOLLY,RIGHT:ai.ROTATE},this.controls.minDistance=6,this.controls.maxDistance=190,this.controls.target.set(0,0,0),this.transformControls=new Qy(this.camera,e),this.transformControls.setSpace("local"),this.transformControls.setSize(.95),this.scene.add(this.transformControls.getHelper()),this.transformControls.addEventListener("dragging-changed",h=>{const c=!!h.value;if(this.gizmoDragging=c,this.controls.enabled=this.active&&!c,c)this.suppressNextClick=!0;else if(this.activeBinding){const d=this.activeBinding.primary.position,p=this.activeBinding.primary.rotation;this.callbacks.onTransformPart(this.activeBinding.uid,[d.x,d.y,d.z],[p.x,p.y,p.z],!0)}}),this.transformControls.addEventListener("objectChange",()=>{if(!this.activeBinding)return;const h=this.activeBinding.primary.position,c=this.activeBinding.primary.rotation;if(this.shiftHeld&&this.gizmoMode==="rotate"){const d=co.degToRad(5);c.set(Math.round(c.x/d)*d,Math.round(c.y/d)*d,Math.round(c.z/d)*d)}for(const d of this.activeBinding.mirrors)d.position.copy(h),d.rotation.copy(c);this.callbacks.onTransformPart(this.activeBinding.uid,[h.x,h.y,h.z],[c.x,c.y,c.z],!1)});const i=new bl(9356799,1712691,.85);this.scene.add(i);const a=new So(16774888,2.2);a.position.set(45,55,38),this.scene.add(a);const o=new So(5028095,.9);o.position.set(-45,-15,-35),this.scene.add(o);const r=new qc(120,30,2513804,1188408);r.position.y=-32,this.scene.add(r);const l=new Se({color:2314621,transparent:!0,opacity:.25});for(const h of[-24,0,24]){const c=new z(new Fe(28,.08,8,64),l);c.rotation.x=Math.PI/2,c.position.y=h,this.scene.add(c)}this.ghostGroup=new Zt,this.ghostGroup.visible=!1,this.scene.add(this.ghostGroup),e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerdown",this.onPointerDown),e.addEventListener("pointerup",this.onPointerUp),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur)}getPlacementEuler(){const t=new Ve().setFromQuaternion(this.placementQuat,"XYZ");return[t.x,t.y,t.z]}getPlacementEulerDeg(){const[t,e,n]=this.getPlacementEuler(),i=a=>{let o=Math.round(a*180/Math.PI/90)*90;return o=(o%360+360)%360,o>180?o-360:o};return[i(t),i(e),i(n)]}rotatePlacement90(t,e){const n=Math.PI/2*e,i=t==="x"?new P(1,0,0):t==="y"?new P(0,1,0):new P(0,0,1),a=new Kt().setFromAxisAngle(i,n);this.placementQuat.premultiply(a).normalize(),this.callbacks.onPlacementRotationChange(this.getPlacementEulerDeg()),this.refreshGhostTransform()}setShiftSnap(t){this.shiftHeld=t,this.transformControls.setRotationSnap(t?co.degToRad(5):null);const e=document.getElementById("gizmo-snap-badge");e&&e.classList.toggle("hidden",!(t&&this.active&&this.gizmoMode==="rotate"))}onKeyDown=t=>{const e=t.target?.tagName;if(!(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")){if(t.key==="Shift"){this.setShiftSnap(!0);return}if(this.active&&this.placingDef){const n=t.key.toLowerCase();n==="w"?(t.preventDefault(),this.rotatePlacement90("x",1)):n==="s"?(t.preventDefault(),this.rotatePlacement90("x",-1)):n==="a"?(t.preventDefault(),this.rotatePlacement90("y",-1)):n==="d"?(t.preventDefault(),this.rotatePlacement90("y",1)):n==="q"?(t.preventDefault(),this.rotatePlacement90("z",1)):n==="e"?(t.preventDefault(),this.rotatePlacement90("z",-1)):t.code==="Space"&&(t.preventDefault(),this.placementQuat.identity(),this.callbacks.onPlacementRotationChange([0,0,0]),this.refreshGhostTransform())}}};onKeyUp=t=>{t.key==="Shift"&&this.setShiftSnap(!1)};onWindowBlur=()=>{this.setShiftSnap(!1)};setActive(t){this.active=t,this.controls.enabled=t&&!this.gizmoDragging,this.transformControls.enabled=t,t||this.transformControls.detach()}setGizmoMode(t,e){this.gizmoMode=t,this.syncGizmoAttachment(e),this.setShiftSnap(this.shiftHeld)}syncGizmoAttachment(t){if(!this.active||!this.vessel||this.placingDef!==null||this.gizmoMode==="select"||!t){this.activeBinding=null,this.transformControls.detach();return}const e=this.vessel.transformBindings.get(t);if(!e){this.activeBinding=null,this.transformControls.detach();return}this.activeBinding=e,this.transformControls.setMode(this.gizmoMode),this.transformControls.setTranslationSnap(null),this.transformControls.setRotationSnap(this.shiftHeld?co.degToRad(5):null),this.transformControls.attach(e.primary)}setPlacementMode(t,e){const n=this.placingDef?.id!==t?.id;this.placingDef=t,this.placingSymmetry=e,this.hoveredNode=null,this.hoveredRadial=null,(n||!t)&&(this.placementQuat.identity(),this.callbacks.onPlacementRotationChange([0,0,0])),t&&(this.activeBinding=null,this.transformControls.detach()),this.rebuildGhostMesh()}rebuildGhostMesh(){for(;this.ghostGroup.children.length>0;)this.ghostGroup.remove(this.ghostGroup.children[0]);if(this.ghostGroup.visible=!1,!this.placingDef)return;const t=this.placingDef.attachMode==="inline"?1:this.placingSymmetry;for(let e=0;e<t;e++){const n={uid:"ghost",defId:this.placingDef.id,placement:this.placingDef.attachMode==="radial"?"radial":"stack"},i=mo(this.placingDef,n,!1);i.group.traverse(a=>{if(a.isMesh){const o=a;o.material=new Se({color:3336330,transparent:!0,opacity:.44,wireframe:!1})}}),this.ghostGroup.add(i.group)}}refreshGhostTransform(){if(!this.placingDef||!this.vessel){this.ghostGroup.visible=!1;return}const t=this.getPlacementEuler();if(this.hoveredNode){const e=this.hoveredNode;this.ghostGroup.visible=!0,this.ghostGroup.position.set(0,0,0),this.ghostGroup.quaternion.identity();const n=this.ghostGroup.children[0];if(!n)return;if(this.ghostGroup.children.forEach((i,a)=>i.visible=a===0),e.kind==="side"){const i=new Kt().setFromUnitVectors(new P(0,1,0),e.worldDir),a=Dd(this.placingDef.diameter*.5,this.placingDef.height,t);n.position.copy(e.worldPos).addScaledVector(e.worldDir,a),n.quaternion.copy(i).multiply(this.placementQuat)}else n.position.copy(e.worldPos),n.quaternion.copy(this.placementQuat);return}if(this.hoveredRadial){const e=this.vessel.partFrames.get(this.hoveredRadial.parentUid);if(!e){this.ghostGroup.visible=!1;return}this.ghostGroup.visible=!0,this.ghostGroup.position.set(0,0,0),this.ghostGroup.quaternion.identity();const n=this.placingSymmetry,i=this.placingDef.radialOrientation==="vertical",a=!!this.placingDef.tank,o=i?e.radius+this.placingDef.diameter*.5+(a?.18:.05):e.radius-.05,r=(this.hoveredRadial.heightFrac-.5)*e.height;this.ghostGroup.children.forEach((l,h)=>{l.visible=h<n;const c=this.hoveredRadial.angle+h*Math.PI*2/n,d=new P(Math.cos(c)*o,r,Math.sin(c)*o);l.position.copy(d).applyQuaternion(e.quaternion).add(e.position);const p=e.quaternion.clone().multiply(new Kt().setFromAxisAngle(new P(0,1,0),-c));l.quaternion.copy(p).multiply(this.placementQuat)});return}this.ghostGroup.visible=!1}rebuildVessel(t,e){this.transformControls.detach(),this.activeBinding=null,this.vessel&&this.scene.remove(this.vessel.root);const n=this.placingDef!==null&&(this.placingDef.attachMode==="inline"||this.placingDef.attachMode==="both");this.vessel=Nd(t,{cutaway:e.cutaway,selectedUid:e.selectedUid,showAttachNodes:n,showRadOverlay:e.showRadOverlay,showComOverlay:e.showComOverlay,enableReentryShaders:!1,analysis:e.analysis}),this.scene.add(this.vessel.root);const i=this.scene.children.find(a=>a instanceof qc);i&&(i.position.y=Math.min(-18,-this.vessel.totalHeightM/2-7)),this.syncGizmoAttachment(e.selectedUid)}updateRadiatorPreview(t){this.vessel&&Co(this.vessel.radiatorMaterials,t)}frameVessel(){const e=(this.vessel?Math.max(16,this.vessel.totalHeightM):30)*1.18+16;this.controls.target.set(0,1.5,0),this.camera.position.set(e*.72,e*.24,e*.82),this.controls.update()}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}update(t){if(this.active&&(this.controls.update(),this.vessel&&this.vessel.attachNodes.length>0)){const e=1+.12*Math.sin(t*5.2);for(const n of this.vessel.attachNodes){const i=this.hoveredNode===n,a=i?1.42:e;n.mesh.scale.setScalar(a),n.mesh.material.color.setHex(i?16765286:n.kind==="side"?3725055:3336330)}}}updatePointer(t){const e=this.container.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1}onPointerMove=t=>{if(!this.active||!this.vessel||!this.placingDef||this.gizmoDragging){this.ghostGroup.visible=!1;return}if(this.updatePointer(t),this.raycaster.setFromCamera(this.pointer,this.camera),this.hoveredNode=null,this.hoveredRadial=null,this.placingDef.attachMode==="inline"||this.placingDef.attachMode==="both"){const e=this.vessel.attachNodes.map(i=>i.mesh),n=this.raycaster.intersectObjects(e,!1);if(n.length>0){this.hoveredNode=n[0].object.userData.attachNodeHandle,this.refreshGhostTransform();return}}if(this.placingDef.attachMode==="radial"||this.placingDef.attachMode==="both"){const e=this.raycaster.intersectObjects(this.vessel.stackHitMeshes,!1);if(e.length>0){const n=e[0],i=n.object.userData.partUid;if(!i)return;const a=this.vessel.partFrames.get(i);if(!a)return;const o=n.point.clone().sub(a.position).applyQuaternion(a.quaternion.clone().invert()),r=(o.y+a.height*.5)/Math.max(.1,a.height),l=Math.max(.1,Math.min(.9,r)),h=Math.atan2(o.z,o.x),c=Math.PI/12,d=Math.round(h/c)*c;this.hoveredRadial={parentUid:i,heightFrac:l,angle:d},this.refreshGhostTransform();return}}this.ghostGroup.visible=!1};onPointerDown=t=>{this.active&&(this.pointerDownPos={x:t.clientX,y:t.clientY})};onPointerUp=t=>{if(!this.active||t.button!==0||!this.vessel)return;if(this.suppressNextClick){this.suppressNextClick=!1;return}if(this.gizmoDragging||this.transformControls.axis!==null||Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y)>6)return;if(this.updatePointer(t),this.raycaster.setFromCamera(this.pointer,this.camera),this.placingDef){const i=this.getPlacementEuler();let a=this.hoveredNode;if(!a&&this.placingDef.attachMode!=="radial"){const o=this.raycaster.intersectObjects(this.vessel.attachNodes.map(r=>r.mesh),!1);o.length>0&&(a=o[0].object.userData.attachNodeHandle)}if(a){if(a.kind==="side"&&a.parentUid&&a.attachLocalPos&&a.attachDir){this.callbacks.onPlaceNodePart(this.placingDef.id,a.parentUid,a.attachLocalPos,a.attachDir,i);return}if(a.kind==="stack"&&a.insertIndex!==void 0){this.callbacks.onPlaceStackPart(this.placingDef.id,a.insertIndex,i);return}}if(this.hoveredRadial!==null){this.callbacks.onPlaceRadialPart(this.placingDef.id,this.hoveredRadial.parentUid,this.hoveredRadial.heightFrac,this.hoveredRadial.angle,i);return}return}const n=this.raycaster.intersectObjects(this.vessel.allPartMeshes,!1);if(n.length>0){const i=n[0].object.userData.partUid;if(i){this.callbacks.onSelectPart(i);return}}this.callbacks.onSelectPart(null)}}class rM{canvas;ctx;speedEl;hdgEl;pitEl;velTagEl;navRight=new P;navUp=new P;navFwd=new P;constructor(t,e,n,i,a=null){this.canvas=t,this.ctx=t.getContext("2d"),this.speedEl=e,this.hdgEl=n,this.pitEl=i,this.velTagEl=a;const o=320;this.canvas.width=o,this.canvas.height=o}toNav(t){return{x:t.dot(this.navRight),y:t.dot(this.navUp),z:t.dot(this.navFwd)}}render(t){const e=this.ctx,n=this.canvas.width,i=this.canvas.height,a=n*.5,o=i*.5,r=n*.435;e.clearRect(0,0,n,i),this.navRight.set(-1,0,0).applyQuaternion(t.shipQuat).normalize(),this.navUp.set(0,0,-1).applyQuaternion(t.shipQuat).normalize(),this.navFwd.set(0,1,0).applyQuaternion(t.shipQuat).normalize();const l=this.toNav(t.radialOutWorld),h=this.toNav(t.northWorld),c=this.toNav(t.eastWorld),d=Math.asin(Math.max(-1,Math.min(1,this.navFwd.dot(t.radialOutWorld)))),p=Math.round(d*180/Math.PI),u=this.navFwd.dot(t.northWorld),f=this.navFwd.dot(t.eastWorld);let M=Math.round((Math.atan2(f,u)*180/Math.PI+360)%360);if(M===360&&(M=0),this.velTagEl){const _=t.velocityMode==="surface";this.velTagEl.textContent=_?"SRF":"ORB",this.velTagEl.classList.toggle("navball-tag-srf",_)}this.speedEl&&(this.speedEl.textContent=t.speedMS>=1e3?`${(t.speedMS/1e3).toFixed(2)} km/s`:t.speedMS<100?`${t.speedMS.toFixed(1)} m/s`:`${t.speedMS.toFixed(0)} m/s`),this.hdgEl&&(this.hdgEl.textContent=`${String(M).padStart(3,"0")}°`),this.pitEl&&(this.pitEl.textContent=`${p>=0?"+":""}${p}°`),e.save(),e.beginPath(),e.arc(a,o,r+12,0,Math.PI*2);const g=e.createLinearGradient(a-r,o-r,a+r,o+r);g.addColorStop(0,"#2a3952"),g.addColorStop(.5,"#121b2c"),g.addColorStop(1,"#223149"),e.fillStyle=g,e.fill(),e.lineWidth=2.5,e.strokeStyle="rgba(114, 178, 255, 0.38)",e.stroke(),e.strokeStyle="rgba(180, 215, 255, 0.25)",e.lineWidth=1.6;for(let _=0;_<24;_++){const x=_/24*Math.PI*2,b=r+(_%6===0?3:6),E=r+11;e.beginPath(),e.moveTo(a+Math.cos(x)*b,o+Math.sin(x)*b),e.lineTo(a+Math.cos(x)*E,o+Math.sin(x)*E),e.stroke()}e.restore(),e.save(),e.beginPath(),e.arc(a,o,r,0,Math.PI*2),e.clip();const m=e.createRadialGradient(a-r*.22,o-r*.22,r*.08,a,o,r*1.15);m.addColorStop(0,"#a66230"),m.addColorStop(.65,"#7c451e"),m.addColorStop(1,"#3b1e0a"),e.fillStyle=m,e.fillRect(a-r,o-r,r*2,r*2);const y=e.createRadialGradient(a-r*.22,o-r*.22,r*.08,a,o,r*1.15);y.addColorStop(0,"#3698df"),y.addColorStop(.65,"#1d69a8"),y.addColorStop(1,"#0c2f52"),this.fillSkyHemisphere(e,a,o,r,l,y);const S=(_,x)=>{const b=Math.cos(_),E=Math.sin(_),N=Math.cos(x),R=Math.sin(x);return{x:E*l.x+b*(N*h.x+R*c.x),y:E*l.y+b*(N*h.y+R*c.y),z:E*l.z+b*(N*h.z+R*c.z)}},v=(_,x,b,E)=>{e.beginPath(),e.strokeStyle=b,e.lineWidth=E;let N=!1;for(let R=0;R<=_;R++){const C=x(R);if(C.z>=-.02){const L=a+C.x*r,O=o-C.y*r;N?e.lineTo(L,O):(e.moveTo(L,O),N=!0)}else N=!1}e.stroke()};for(let _=-75;_<=75;_+=15){const x=_*Math.PI/180,b=_===0,E=_%30===0;v(72,N=>S(x,N/72*Math.PI*2),b?"rgba(255, 255, 255, 0.94)":E?"rgba(255, 255, 255, 0.36)":"rgba(255, 255, 255, 0.18)",b?3.2:E?1.6:1.1)}for(let _=0;_<360;_+=30){const x=_*Math.PI/180,b=_===0,E=_%90===0;v(48,N=>S(-Math.PI*.46+N/48*Math.PI*.92,x),b?"rgba(255, 92, 54, 0.92)":E?"rgba(255, 255, 255, 0.42)":"rgba(255, 255, 255, 0.16)",b?2.8:E?1.5:1)}e.font='700 15px "JetBrains Mono", monospace',e.textAlign="center",e.textBaseline="middle";const w=[[0,"N","#ff704d"],[90,"E","#ffffff"],[180,"S","#ffffff"],[270,"W","#ffffff"]];for(const[_,x,b]of w){const E=S(.05,_*Math.PI/180);if(E.z>.16){const N=a+E.x*r,R=o-E.y*r;e.fillStyle="rgba(6, 12, 22, 0.65)",e.fillText(x,N+1,R+1),e.fillStyle=b,e.fillText(x,N,R)}}e.font='600 12px "JetBrains Mono", monospace';for(const _ of[-60,-30,30,60]){const x=_*Math.PI/180;for(const b of[0,90,180,270]){const E=S(x,b*Math.PI/180);if(E.z>.35){const N=a+E.x*r,R=o-E.y*r;e.fillStyle="rgba(255, 255, 255, 0.68)",e.fillText(`${Math.abs(_)}`,N,R)}}}for(const[_,x]of[[l,"rgba(255,255,255,0.8)"],[{x:-l.x,y:-l.y,z:-l.z},"rgba(255,220,180,0.75)"]])_.z>.1&&(e.beginPath(),e.arc(a+_.x*r,o-_.y*r,3.5,0,Math.PI*2),e.fillStyle=x,e.fill());const A=e.createRadialGradient(a,o,r*.52,a,o,r);A.addColorStop(0,"rgba(0, 0, 0, 0)"),A.addColorStop(.78,"rgba(3, 8, 16, 0.18)"),A.addColorStop(1,"rgba(2, 5, 12, 0.62)"),e.fillStyle=A,e.fillRect(a-r,o-r,r*2,r*2);const T=e.createRadialGradient(a-r*.38,o-r*.42,r*.04,a-r*.32,o-r*.36,r*.55);if(T.addColorStop(0,"rgba(255, 255, 255, 0.16)"),T.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=T,e.fillRect(a-r,o-r,r*2,r*2),!t.destroyed){const _=[{kind:"radialOut",vec:l,sasKey:"radialOut"},{kind:"radialIn",vec:this.toNav(t.radialInWorld),sasKey:null},{kind:"normal",vec:this.toNav(t.normalWorld),sasKey:"normal"},{kind:"antinormal",vec:this.toNav(t.antiNormalWorld),sasKey:"antinormal"},{kind:"retrograde",vec:this.toNav(t.retrogradeWorld),sasKey:"retrograde"},{kind:"prograde",vec:this.toNav(t.progradeWorld),sasKey:"prograde"}];for(const x of _)if(x.vec.z>-.06){const b=Math.max(.25,Math.min(1,(x.vec.z+.08)*3.5)),E=a+x.vec.x*r,N=o-x.vec.y*r;this.drawOrbitalIcon(e,x.kind,E,N,b,x.sasKey===t.sasMode)}}if(e.restore(),!t.destroyed){const _=[];t.sasMode==="prograde"?_.push({vec:this.toNav(t.progradeWorld),color:"#32e88a"}):t.sasMode==="retrograde"?_.push({vec:this.toNav(t.retrogradeWorld),color:"#32e88a"}):t.sasMode==="normal"?_.push({vec:this.toNav(t.normalWorld),color:"#e856ff"}):t.sasMode==="antinormal"?_.push({vec:this.toNav(t.antiNormalWorld),color:"#e856ff"}):t.sasMode==="radialOut"?_.push({vec:l,color:"#38d6ff"}):_.push({vec:this.toNav(t.progradeWorld),color:"#32e88a"});for(const x of _)if(x.vec.z<=.05){const b=Math.atan2(-x.vec.y,x.vec.x),E=a+Math.cos(b)*(r+5),N=o+Math.sin(b)*(r+5);e.save(),e.translate(E,N),e.rotate(b),e.fillStyle=x.color,e.beginPath(),e.moveTo(7,0),e.lineTo(-4,-5.5),e.lineTo(-4,5.5),e.closePath(),e.fill(),e.restore()}}e.save(),e.strokeStyle="rgba(0, 0, 0, 0.72)",e.lineWidth=5.5,e.lineCap="round",e.lineJoin="round",this.traceLevelReticle(e,a,o),e.stroke(),e.strokeStyle="#ffae2b",e.lineWidth=3,this.traceLevelReticle(e,a,o),e.stroke(),e.beginPath(),e.arc(a,o,3,0,Math.PI*2),e.fillStyle="#ffae2b",e.fill(),e.restore()}traceLevelReticle(t,e,n){t.beginPath(),t.moveTo(e-34,n),t.lineTo(e-14,n),t.lineTo(e-8,n+8),t.moveTo(e+34,n),t.lineTo(e+14,n),t.lineTo(e+8,n+8)}fillSkyHemisphere(t,e,n,i,a,o){const r=Math.hypot(a.x,a.y);if(r<1e-4){a.z>0&&(t.fillStyle=o,t.fillRect(e-i,n-i,i*2,i*2));return}const l=a.x/r,h=a.y/r,c=-h,d=l;t.beginPath();const p=48;for(let v=0;v<=p;v++){const w=v/p*Math.PI,A=Math.cos(w),T=Math.sin(w),_=A*c-T*a.z*l,x=A*d-T*a.z*h,b=e+_*i,E=n-x*i;v===0?t.moveTo(b,E):t.lineTo(b,E)}const u=Math.atan2(d,-c),f=Math.atan2(-d,c),M=Math.atan2(-h,l),g=v=>(v%(Math.PI*2)+Math.PI*2)%(Math.PI*2),m=g(f-u),S=g(M-u)>m;t.arc(e,n,i+1,u,f,S),t.closePath(),t.fillStyle=o,t.fill()}drawOrbitalIcon(t,e,n,i,a,o){t.save(),t.globalAlpha=a,t.translate(n,i);const r=o?12.5:10.5,l=(h,c)=>{t.lineCap="round",t.lineJoin="round",t.strokeStyle="rgba(4, 9, 18, 0.82)",t.lineWidth=o?5.6:4.8,c(),t.stroke(),t.strokeStyle=h,t.lineWidth=o?2.9:2.3,c(),t.stroke()};e==="prograde"?(l("#32e88a",()=>{t.beginPath(),t.arc(0,0,r*.72,0,Math.PI*2),t.moveTo(0,-r*.72),t.lineTo(0,-r*1.25),t.moveTo(-r*.72,0),t.lineTo(-r*1.28,0),t.moveTo(r*.72,0),t.lineTo(r*1.28,0)}),t.beginPath(),t.arc(0,0,2.2,0,Math.PI*2),t.fillStyle="#32e88a",t.fill()):e==="retrograde"?l("#32e88a",()=>{t.beginPath(),t.arc(0,0,r*.72,0,Math.PI*2);const h=r*.44;t.moveTo(-h,-h),t.lineTo(h,h),t.moveTo(h,-h),t.lineTo(-h,h);for(const c of[-Math.PI/2,Math.PI/6,5*Math.PI/6])t.moveTo(Math.cos(c)*r*.72,Math.sin(c)*r*.72),t.lineTo(Math.cos(c)*r*1.24,Math.sin(c)*r*1.24)}):e==="normal"?(l("#e856ff",()=>{t.beginPath(),t.moveTo(0,-r*1.05),t.lineTo(r*.95,r*.75),t.lineTo(-r*.95,r*.75),t.closePath()}),t.beginPath(),t.arc(0,r*.16,2.2,0,Math.PI*2),t.fillStyle="#e856ff",t.fill()):e==="antinormal"?l("#e856ff",()=>{t.beginPath(),t.moveTo(0,r*1.05),t.lineTo(r*.95,-r*.75),t.lineTo(-r*.95,-r*.75),t.closePath();for(const h of[Math.PI/2,-Math.PI/6,-5*Math.PI/6])t.moveTo(Math.cos(h)*r*.9,Math.sin(h)*r*.9),t.lineTo(Math.cos(h)*r*1.32,Math.sin(h)*r*1.32)}):e==="radialOut"?l("#38d6ff",()=>{t.beginPath(),t.arc(0,0,r*.68,0,Math.PI*2);for(let h=0;h<4;h++){const c=h*Math.PI/2+Math.PI/4;t.moveTo(Math.cos(c)*r*.68,Math.sin(c)*r*.68),t.lineTo(Math.cos(c)*r*1.24,Math.sin(c)*r*1.24)}}):l("#38d6ff",()=>{t.beginPath(),t.arc(0,0,r*.72,0,Math.PI*2);for(let h=0;h<4;h++){const c=h*Math.PI/2+Math.PI/4;t.moveTo(Math.cos(c)*r*.72,Math.sin(c)*r*.72),t.lineTo(Math.cos(c)*r*.28,Math.sin(c)*r*.28)}}),t.restore()}}const Uh="helios_orbital_works_saved_craft_v1";function Js(s){if(!Number.isFinite(s))return"ESCAPE (∞)";const t=Math.abs(s);return t>=1e9?`${(s/1e9).toFixed(2)} Gm`:t>=1e6?`${(s/1e3).toLocaleString(void 0,{maximumFractionDigits:0})} km`:t>=1e3?`${(s/1e3).toFixed(1)} km`:`${s.toFixed(0)} m`}function Oh(s){return Math.abs(s)>=1e4?`${(s/1e3).toFixed(2)} km/s`:`${Math.round(s).toLocaleString()} m/s`}function rn(s){return Math.abs(s)>=1e3?`${(s/1e3).toFixed(2)} MW`:`${s.toFixed(0)} kW`}function io(s){return s>=1e3?`${(s/1e3).toFixed(2)} MN`:s>=1?`${s.toFixed(1)} kN`:`${(s*1e3).toFixed(0)} N`}function lM(s){return Number.isFinite(s)?s>=86400*365?`${(s/(86400*365.25)).toFixed(2)} yr`:s>=86400?`${(s/86400).toFixed(1)} d`:s>=3600?`${(s/3600).toFixed(2)} hr`:`${(s/60).toFixed(1)} min`:"Hyperbolic"}function cM(s){const t=Math.floor(s/86400),e=s%86400,n=Math.floor(e/3600),i=Math.floor(e%3600/60),a=Math.floor(e%60),o=r=>String(r).padStart(2,"0");return`T+ ${String(t).padStart(2,"0")}d ${o(n)}:${o(i)}:${o(a)}`}class hM{viewportEl=document.getElementById("viewport");renderer;vabScene;flightScene;navball;planetLabelEls=new Map;mode="vab";blueprint;analysis;activeCategory="all";symmetry=2;placingDefId=null;placingRotDeg=[0,0,0];selectedUid=null;gizmoMode="select";uiHidden=!1;cutaway=!1;showRadOverlay=!1;showComOverlay=!1;testEnvId="leo";clock=new rf;lastHudUpdate=0;constructor(){this.blueprint=this.loadInitialBlueprint();const t=this.blueprint.stack.find(e=>e.defId==="hab-custom");this.selectedUid=t?t.uid:this.blueprint.stack[0]?.uid??null,this.renderer=new Vv({antialias:!0,logarithmicDepthBuffer:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Bh,this.renderer.toneMappingExposure=1.15,this.viewportEl.appendChild(this.renderer.domElement),this.vabScene=new oM(this.viewportEl,this.renderer.domElement,{onSelectPart:e=>{this.selectedUid=e,this.refreshVab()},onPlaceStackPart:(e,n,i)=>{this.addStackPart(e,n,i)},onPlaceNodePart:(e,n,i,a,o)=>{this.addNodePart(e,n,i,a,o)},onPlaceRadialPart:(e,n,i,a,o)=>{this.addRadialPart(e,n,i,a,o)},onPlacementRotationChange:e=>{this.placingRotDeg=e,this.updatePlacementBannerText()},onTransformPart:(e,n,i,a)=>{const o=this.findPartByUid(e);o&&(o.offset=[Number(n[0].toFixed(3)),Number(n[1].toFixed(3)),Number(n[2].toFixed(3))],o.rotation=[Number(i[0].toFixed(4)),Number(i[1].toFixed(4)),Number(i[2].toFixed(4))],this.updateTransformInspectorReadout(o),a&&(this.analysis=Al(this.blueprint,xh[this.testEnvId]),this.renderEngineeringPanel()))}}),this.flightScene=new jy(this.viewportEl,this.renderer.domElement),this.navball=new rM(document.getElementById("flight-navball"),document.getElementById("navball-speed"),document.getElementById("navball-hdg"),document.getElementById("navball-pit"),document.getElementById("navball-vel-tag")),this.initPlanetLabelsDOM(),this.bindUI(),this.renderPartCatalog(),this.syncCraftNameInput(),this.refreshVab(),this.vabScene.frameVessel(),window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onGlobalKeyDown),this.animate()}loadInitialBlueprint(){try{const t=localStorage.getItem(Uh);if(t){const e=JSON.parse(t);if(e&&Array.isArray(e.stack)&&e.stack.length>0)return e}}catch{}return Ya(xr["ares-ntr"])}syncCraftNameInput(){const t=document.getElementById("craft-name-input");t.value=this.blueprint.name}toast(t){const e=document.getElementById("toast-container"),n=document.createElement("div");n.className="toast",n.textContent=t,e.appendChild(n),setTimeout(()=>{n.style.opacity="0",n.style.transition="opacity 0.25s",setTimeout(()=>n.remove(),260)},2600)}findPartByUid(t){return t?this.blueprint.stack.find(e=>e.uid===t)??this.blueprint.radials.find(e=>e.uid===t)??null:null}addStackPart(t,e,n){const i=re[t];if(!i)return;const a=n&&(Math.abs(n[0])>.001||Math.abs(n[1])>.001||Math.abs(n[2])>.001),o={uid:$n("stk"),defId:t,placement:"stack",symmetry:1,rotation:a?n:void 0,enabled:!0,habConfig:i.customizableHabitat?{...We}:void 0,vasimrMode:i.engine?.variableIsp?.5:void 0},r=Math.max(0,Math.min(this.blueprint.stack.length,e));this.blueprint.stack.splice(r,0,o),this.selectedUid=o.uid,this.cancelPlacement(),this.refreshVab(),this.toast(`Attached ${i.shortName} to stack`)}addNodePart(t,e,n,i,a){const o=re[t];if(!o)return;const r=a&&(Math.abs(a[0])>.001||Math.abs(a[1])>.001||Math.abs(a[2])>.001),l={uid:$n("nod"),defId:t,placement:"node",parentUid:e,attachLocalPos:n,attachDir:i,symmetry:1,rotation:r?a:void 0,enabled:!0,habConfig:o.customizableHabitat?{...We}:void 0,vasimrMode:o.engine?.variableIsp?.5:void 0};this.blueprint.radials.push(l),this.selectedUid=l.uid,this.cancelPlacement(),this.refreshVab(),this.toast(`Attached ${o.shortName} to sideways construction node`)}addRadialPart(t,e,n,i,a){const o=re[t];if(!o)return;const r=a&&(Math.abs(a[0])>.001||Math.abs(a[1])>.001||Math.abs(a[2])>.001),l={uid:$n("rad"),defId:t,placement:"radial",parentUid:e,radialHeightFrac:n,radialAngle:i,symmetry:this.symmetry,rotation:r?a:void 0,enabled:!0,vasimrMode:o.engine?.variableIsp?.5:void 0};this.blueprint.radials.push(l),this.selectedUid=l.uid,this.cancelPlacement(),this.refreshVab(),this.toast(`Mounted ${this.symmetry}× ${o.shortName}`)}deleteSelectedPart(){if(!this.selectedUid)return;const t=new Set([this.selectedUid]);let e=!0;for(;e;){e=!1;for(const a of this.blueprint.radials)a.parentUid&&t.has(a.parentUid)&&!t.has(a.uid)&&(t.add(a.uid),e=!0)}const n=this.blueprint.stack.findIndex(a=>a.uid===this.selectedUid);if(n>=0){this.blueprint.stack.splice(n,1),this.blueprint.radials=this.blueprint.radials.filter(a=>!t.has(a.uid)),this.selectedUid=this.blueprint.stack[Math.min(n,this.blueprint.stack.length-1)]?.uid??null,this.refreshVab();return}this.blueprint.radials.findIndex(a=>a.uid===this.selectedUid)>=0&&(this.blueprint.radials=this.blueprint.radials.filter(a=>!t.has(a.uid)),this.selectedUid=null,this.refreshVab())}moveSelectedStackPart(t){if(!this.selectedUid)return;const e=this.blueprint.stack.findIndex(a=>a.uid===this.selectedUid);if(e<0)return;const n=e+t;if(n<0||n>=this.blueprint.stack.length)return;const[i]=this.blueprint.stack.splice(e,1);this.blueprint.stack.splice(n,0,i),this.refreshVab()}startPlacement(t){const e=re[t];if(e){if(this.blueprint.stack.length===0&&e.attachMode!=="radial"){this.addStackPart(t,0),this.vabScene.frameVessel();return}this.placingDefId=t,this.vabScene.setPlacementMode(e,this.symmetry),this.refreshVab(),this.renderPartCatalog(),document.getElementById("placement-banner").classList.remove("hidden"),this.updatePlacementBannerText()}}updatePlacementBannerText(){if(!this.placingDefId)return;const t=re[this.placingDefId];if(!t)return;const e=document.getElementById("placement-banner-text"),[n,i,a]=this.placingRotDeg,o=`Rot ${n}°/${i}°/${a}° (WASDQE 90° · Space reset)`;t.attachMode==="inline"?e.textContent=`Placing ${t.shortName} — Click GREEN stack or CYAN sideways node · ${o}`:t.attachMode==="radial"?e.textContent=`Placing ${this.symmetry}× ${t.shortName} — Click hull surface · ${o}`:e.textContent=`Placing ${t.shortName} — Click node (stack/sideways) or hull (${this.symmetry}× radial) · ${o}`}cancelPlacement(){this.placingDefId=null,this.vabScene.setPlacementMode(null,this.symmetry),document.getElementById("placement-banner").classList.add("hidden"),this.renderPartCatalog()}setGizmoMode(t){this.gizmoMode=t,document.querySelectorAll(".gizmo-btn").forEach(e=>{e.classList.toggle("active",e.dataset.gizmo===t)}),t!=="select"&&this.placingDefId&&this.cancelPlacement(),this.vabScene.setGizmoMode(t,this.selectedUid)}updateTransformInspectorReadout(t){const e=document.getElementById("sel-xform-off"),n=document.getElementById("sel-xform-rot");if(e){const i=t.offset??[0,0,0];e.textContent=`Offset: X ${i[0].toFixed(2)}m · Y ${i[1].toFixed(2)}m · Z ${i[2].toFixed(2)}m`}if(n){const i=t.rotation??[0,0,0],a=o=>Math.round(o*180/Math.PI);n.textContent=`Rotate: X ${a(i[0])}° · Y ${a(i[1])}° · Z ${a(i[2])}°`}}refreshVab(){const t=xh[this.testEnvId];this.analysis=Al(this.blueprint,t),this.vabScene.rebuildVessel(this.blueprint,{cutaway:this.cutaway,selectedUid:this.selectedUid,showRadOverlay:this.showRadOverlay,showComOverlay:this.showComOverlay,analysis:this.analysis}),this.renderEngineeringPanel(),this.renderSelectedPartInspector(),this.renderManifest()}renderPartCatalog(){const t=document.getElementById("parts-list");t.innerHTML="";const e=wd.filter(n=>this.activeCategory==="all"||n.category===this.activeCategory);for(const n of e){const i=document.createElement("div");i.className="part-card"+(this.placingDefId===n.id?" active-place":"");const a=n.customizableHabitat?"badge-custom":n.attachMode==="radial"?"badge-radial":"badge-inline",o=n.customizableHabitat?"CUSTOMIZABLE":n.attachMode==="both"?"STACK / RADIAL":n.attachMode.toUpperCase(),r=[];n.customizableHabitat?(r.push('<span class="spec-pill good">1–8 Floors</span>'),r.push('<span class="spec-pill good">3–12m Ø</span>'),r.push('<span class="spec-pill good">0–100 g/cm² Shield</span>')):r.push(`<span class="spec-pill">${(n.dryMassKg/1e3).toFixed(1)} t</span>`),n.engine&&(n.engine.variableIsp?r.push(`<span class="spec-pill good">${n.engine.variableIsp.minIspSec}–${n.engine.variableIsp.maxIspSec}s Vac · ${n.engine.ispSeaLevelSec}s SL</span>`):(r.push(`<span class="spec-pill good">${n.engine.ispSec}s Vac · ${n.engine.ispSeaLevelSec}s SL</span>`),r.push(`<span class="spec-pill">${io(n.engine.thrustKN)}</span>`)),r.push(`<span class="spec-pill">${ea[n.engine.propellant].formula}</span>`),n.engine.activePowerKW>=50&&r.push(`<span class="spec-pill warn">⚡ ${rn(n.engine.activePowerKW)}</span>`),n.engine.activeHeatKW>=100&&r.push(`<span class="spec-pill warn">🔥 ${rn(n.engine.activeHeatKW)}</span>`),n.engine.activeRadSvHr1m>0&&r.push('<span class="spec-pill rad">☢ Nuclear</span>')),n.tank&&r.push(`<span class="spec-pill good">+${(n.tank.capacityKg/1e3).toFixed(1)} t ${ea[n.tank.propellant].formula}</span>`),n.power&&(n.power.outputKW>0&&r.push(`<span class="spec-pill good">+${rn(n.power.outputKW)}</span>`),n.power.batteryKWh&&r.push(`<span class="spec-pill good">${n.power.batteryKWh} kWh</span>`),n.power.wasteHeatKW>=100&&r.push(`<span class="spec-pill warn">🔥 ${rn(n.power.wasteHeatKW)}</span>`),n.power.radSvHr1m>=10&&r.push('<span class="spec-pill rad">☢ High Flux</span>')),n.radiator&&(r.push(`<span class="spec-pill good">-${rn(n.radiator.rejectionKW)}</span>`),r.push(`<span class="spec-pill">${n.radiator.operatingTempK} K</span>`)),n.shield&&r.push(`<span class="spec-pill good">☢ ${n.shield.shadowAttenuationFactor}× Shadow Shield</span>`),n.aerobrake&&(r.push(`<span class="spec-pill good">☄ ${n.aerobrake.maxSkinTempK} K TPS</span>`),r.push(`<span class="spec-pill good">${n.diameter}m Aeroshell</span>`)),n.landingLeg&&(r.push(`<span class="spec-pill good">${n.landingLeg.maxImpactSpeedMS} m/s Shock</span>`),r.push(`<span class="spec-pill good">${n.landingLeg.deployedDropM}m Reach</span>`)),n.parachute&&(r.push(`<span class="spec-pill good">🪂 ${n.parachute.fullDeployAreaM2} m² Canopy</span>`),r.push(`<span class="spec-pill">Max Mach ${n.parachute.maxDeployMach}</span>`)),n.aeroWing&&(r.push(`<span class="spec-pill good">✈ ${n.aeroWing.planformAreaM2} m² Wing</span>`),r.push(`<span class="spec-pill good">☄ ${n.aeroWing.maxTempK} K TPS</span>`)),n.hasSideAttachPorts&&r.push('<span class="spec-pill good">+4 Side Nodes</span>'),i.innerHTML=`
        <div class="part-card-top">
          <span class="part-name">${n.name}</span>
          <span class="part-badge ${a}">${o}</span>
        </div>
        <div class="part-desc">${n.description}</div>
        <div class="part-specs">${r.join("")}</div>
      `,i.addEventListener("click",()=>{this.placingDefId===n.id?this.cancelPlacement():this.startPlacement(n.id)}),i.addEventListener("dblclick",l=>{l.stopPropagation(),n.attachMode!=="radial"&&this.addStackPart(n.id,this.blueprint.stack.length)}),t.appendChild(i)}}renderSelectedPartInspector(){const t=document.getElementById("selected-part-section"),e=document.getElementById("sel-part-title"),n=document.getElementById("sel-part-body"),i=document.getElementById("btn-move-up"),a=document.getElementById("btn-move-down"),o=this.findPartByUid(this.selectedUid);if(!o){t.classList.add("hidden");return}const r=re[o.defId];if(!r){t.classList.add("hidden");return}t.classList.remove("hidden"),e.textContent=o.placement==="radial"&&o.symmetry>1?`${o.symmetry}× ${r.shortName.toUpperCase()}`:r.shortName.toUpperCase();const l=o.placement==="stack";if(i.classList.toggle("hidden",!l),a.classList.toggle("hidden",!l),n.innerHTML="",r.customizableHabitat){o.habConfig||(o.habConfig={...We});const h=o.habConfig,c=Yi(h),d=document.createElement("div");d.className="hab-config-box",d.innerHTML=`
        <div class="hab-config-title">
          <span>CYLINDRICAL HABITAT DESIGNER</span>
          <button id="btn-hab-cutaway-quick" class="btn btn-xs ${this.cutaway?"btn-primary":"btn-ghost"}">${this.cutaway?"Hide Cutaway":"Inspect Interior"}</button>
        </div>

        <div class="slider-group">
          <div class="slider-head">
            <span>Cylinder Height (Floors)</span>
            <strong id="hab-lbl-floors">${c.floors} floors · ${c.heightM.toFixed(1)} m</strong>
          </div>
          <input id="hab-inp-floors" type="range" min="1" max="8" step="1" value="${h.floors}" />
        </div>

        <div class="slider-group">
          <div class="slider-head">
            <span>Cylinder Diameter</span>
            <strong id="hab-lbl-diam">${c.diameterM.toFixed(1)} m</strong>
          </div>
          <input id="hab-inp-diam" type="range" min="3.0" max="12.0" step="0.5" value="${h.diameter}" />
        </div>

        <div class="slider-group">
          <div class="slider-head">
            <span>Radiation Shielding</span>
            <strong id="hab-lbl-shield">${h.shieldingGcm2} g/cm² (${(c.shieldThicknessM*100).toFixed(1)} cm)</strong>
          </div>
          <input id="hab-inp-shield" type="range" min="0" max="100" step="2" value="${h.shieldingGcm2}" />
        </div>

        <div class="slider-group">
          <div class="slider-head">
            <span>Shielding Wall Material</span>
          </div>
          <select id="hab-inp-mat" class="custom-select">
            ${Object.keys(li).map(u=>`<option value="${u}" ${h.shieldMaterial===u?"selected":""}>${li[u].name}</option>`).join("")}
          </select>
        </div>

        <div class="hab-derived-grid">
          <div class="hab-stat"><span>CREW CAPACITY</span><strong>${c.crewCapacity} crew</strong></div>
          <div class="hab-stat"><span>PRESSURIZED VOL</span><strong>${Math.round(c.volumeM3).toLocaleString()} m³</strong></div>
          <div class="hab-stat"><span>HULL + SHIELD MASS</span><strong>${(c.structuralMassKg/1e3).toFixed(1)} + ${(c.shieldingMassKg/1e3).toFixed(1)} t</strong></div>
          <div class="hab-stat"><span>ECLSS POWER / HEAT</span><strong>${c.powerDrawKW.toFixed(1)} kW</strong></div>
          <div class="hab-stat"><span>COSMIC RAY REDUCTION</span><strong>-${Math.round((1-c.ambientAttenuation)*100)}% GCR</strong></div>
          <div class="hab-stat"><span>NUCLEAR WALL SHIELD</span><strong>${(1/c.nuclearWallAttenuation).toFixed(1)}×</strong></div>
        </div>
      `,n.appendChild(d),d.querySelector("#btn-hab-cutaway-quick").addEventListener("click",()=>{this.cutaway=!this.cutaway,document.getElementById("btn-cutaway").classList.toggle("active",this.cutaway),this.refreshVab()});const p=()=>{h.floors=Number(d.querySelector("#hab-inp-floors").value),h.diameter=Number(d.querySelector("#hab-inp-diam").value),h.shieldingGcm2=Number(d.querySelector("#hab-inp-shield").value),h.shieldMaterial=d.querySelector("#hab-inp-mat").value,this.refreshVab()};d.querySelector("#hab-inp-floors").addEventListener("input",p),d.querySelector("#hab-inp-diam").addEventListener("input",p),d.querySelector("#hab-inp-shield").addEventListener("input",p),d.querySelector("#hab-inp-mat").addEventListener("change",p)}if(r.engine?.variableIsp){const h=o.vasimrMode??.5,c=Es(r,h),d=document.createElement("div");d.className="hab-config-box",d.innerHTML=`
        <div class="hab-config-title"><span>VASIMR PLASMA TUNING</span></div>
        <div class="slider-group">
          <div class="slider-head">
            <span>Specific Impulse / Thrust Gear</span>
            <strong>${Math.round(c.ispSec).toLocaleString()} s · ${io(c.thrustKN*o.symmetry)}</strong>
          </div>
          <input id="sel-vasimr-mode" type="range" min="0" max="1" step="0.02" value="${h}" />
          <div class="range-labels">
            <span>High Thrust (3,000 s)</span>
            <span>High Isp (11,500 s)</span>
          </div>
        </div>
      `,n.appendChild(d),d.querySelector("#sel-vasimr-mode").addEventListener("input",p=>{o.vasimrMode=Number(p.target.value),this.refreshVab()})}if(o.placement==="radial"){const h=document.createElement("div");h.className="hab-config-box";const c=Math.round(((o.radialAngle??0)*180/Math.PI+360)%360);h.innerHTML=`
        <div class="hab-config-title"><span>RADIAL MOUNT GEOMETRY</span></div>
        <div class="slider-group">
          <div class="slider-head">
            <span>Symmetry Count</span>
            <strong>${o.symmetry}×</strong>
          </div>
          <div class="symmetry-control">
            ${[1,2,3,4].map(d=>`<button class="sym-btn ${o.symmetry===d?"active":""}" data-sel-sym="${d}">${d}×</button>`).join("")}
          </div>
        </div>
        <div class="slider-group">
          <div class="slider-head">
            <span>Vertical Position</span>
            <strong>${Math.round((o.radialHeightFrac??.5)*100)}%</strong>
          </div>
          <input id="sel-rad-h" type="range" min="0.08" max="0.92" step="0.02" value="${o.radialHeightFrac??.5}" />
        </div>
        <div class="slider-group">
          <div class="slider-head">
            <span>Azimuth Angle</span>
            <strong>${c}°</strong>
          </div>
          <input id="sel-rad-a" type="range" min="0" max="345" step="15" value="${c}" />
        </div>
      `,n.appendChild(h),h.querySelectorAll("[data-sel-sym]").forEach(d=>{d.addEventListener("click",()=>{o.symmetry=Number(d.dataset.selSym),this.refreshVab()})}),h.querySelector("#sel-rad-h").addEventListener("input",d=>{o.radialHeightFrac=Number(d.target.value),this.refreshVab()}),h.querySelector("#sel-rad-a").addEventListener("input",d=>{o.radialAngle=Number(d.target.value)*Math.PI/180,this.refreshVab()})}if(r.engine||r.power?.kind==="reactor"){const h=document.createElement("label");h.className="toggle-row",h.innerHTML=`
        <span>${r.engine?"Engine Enabled in Stage":"Nuclear Reactor Online"}</span>
        <input id="sel-enabled-chk" type="checkbox" ${o.enabled?"checked":""} />
      `,n.appendChild(h),h.querySelector("#sel-enabled-chk").addEventListener("change",c=>{o.enabled=c.target.checked,this.refreshVab()})}{const h=o.paintScheme??"default",c=document.createElement("div");c.className="hab-config-box",c.innerHTML=`
        <div class="hab-config-title">
          <span>HULL PAINT SCHEME</span>
          <button id="btn-paint-all" class="btn btn-xs btn-ghost" title="Apply this paint scheme to every part on the spacecraft">Paint All</button>
        </div>
        <div class="paint-scheme-grid">
          ${Object.keys(Ai).map(d=>{const p=Ai[d];return`<button type="button" class="paint-swatch-btn ${h===d?"active":""}" data-paint="${d}">
                <span class="paint-swatch-dot" style="background:${p.swatch}"></span>
                <span>${p.name}</span>
              </button>`}).join("")}
        </div>
      `,n.appendChild(c),c.querySelectorAll("[data-paint]").forEach(d=>{d.addEventListener("click",()=>{const p=d.dataset.paint;o.paintScheme=p==="default"?void 0:p,this.refreshVab()})}),c.querySelector("#btn-paint-all").addEventListener("click",()=>{const d=o.paintScheme;for(const p of[...this.blueprint.stack,...this.blueprint.radials])p.paintScheme=d;this.refreshVab(),this.toast(`Painted whole craft: ${Ai[d??"default"].name}`)})}{const h=o.offset??[0,0,0],c=o.rotation??[0,0,0],d=u=>Math.round(u*180/Math.PI),p=document.createElement("div");p.className="xform-readout-box",p.innerHTML=`
        <div class="hab-config-title">
          <span>3D GIZMO TRANSFORM</span>
          <button id="btn-reset-xform" class="btn btn-xs btn-ghost">Reset</button>
        </div>
        <div class="xform-vals">
          <span id="sel-xform-off">Offset: X ${h[0].toFixed(2)}m · Y ${h[1].toFixed(2)}m · Z ${h[2].toFixed(2)}m</span>
          <span id="sel-xform-rot">Rotate: X ${d(c[0])}° · Y ${d(c[1])}° · Z ${d(c[2])}°</span>
        </div>
        <div class="ctrl-btn-row">
          <button id="btn-sel-gizmo-move" class="btn btn-xs ${this.gizmoMode==="translate"?"btn-primary":"btn-ghost"}">✥ Offset (2)</button>
          <button id="btn-sel-gizmo-rot" class="btn btn-xs ${this.gizmoMode==="rotate"?"btn-primary":"btn-ghost"}">↻ Rotate (3)</button>
        </div>
      `,n.appendChild(p),p.querySelector("#btn-reset-xform").addEventListener("click",()=>{o.offset=[0,0,0],o.rotation=[0,0,0],this.refreshVab()}),p.querySelector("#btn-sel-gizmo-move").addEventListener("click",()=>{this.setGizmoMode("translate"),this.renderSelectedPartInspector()}),p.querySelector("#btn-sel-gizmo-rot").addEventListener("click",()=>{this.setGizmoMode("rotate"),this.renderSelectedPartInspector()})}if(!r.customizableHabitat){const h=document.createElement("div");h.className="part-desc",h.style.marginBottom="0",h.textContent=r.description,n.appendChild(h)}}renderEngineeringPanel(){const t=this.analysis,e=document.getElementById("eng-status-badge"),n=t.warnings.some(v=>v.severity==="danger"),i=t.warnings.some(v=>v.severity==="warn");e.className="status-badge "+(n?"badge-danger":i?"badge-warn":"badge-ok"),e.textContent=n?"CRITICAL":i?"CAUTION":"FLIGHT READY",document.getElementById("stat-dv").textContent=`${Math.round(t.totalDeltaV).toLocaleString()} m/s`,document.getElementById("stat-dv-sub").textContent=t.weightedIsp>0?`Eff Isp: ${Math.round(t.weightedIsp).toLocaleString()} s`:"No active drive",document.getElementById("stat-mass").textContent=`${(t.wetMassKg/1e3).toFixed(1)} t`,document.getElementById("stat-mass-sub").textContent=`Dry: ${(t.dryMassKg/1e3).toFixed(1)} t · Prop: ${(t.totalPropellantKg/1e3).toFixed(1)} t`,document.getElementById("stat-thrust").textContent=io(t.totalThrustKN),document.getElementById("stat-accel").textContent=`${t.maxAccelG.toFixed(3)} g · ${t.totalHeightM.toFixed(1)} m tall`,document.getElementById("stat-crew").textContent=`${t.crewCapacity} Crew`,document.getElementById("stat-hab-vol").textContent=`${Math.round(t.totalHabVolumeM3)} m³ · ${t.totalHabFloors} flr`;const a=document.getElementById("stat-power-summary"),o=document.getElementById("bar-power"),r=document.getElementById("stat-power-detail"),l=t.peakPowerDrawKW>0?Math.min(100,t.totalPowerGenKW/t.peakPowerDrawKW*100):100;a.textContent=`${rn(t.totalPowerGenKW)} / ${rn(t.peakPowerDrawKW)}`,a.className="sub-value "+(t.powerMarginKW<0?"accent-red":"accent-cyan"),o.style.width=`${l}%`,o.className="progress-fill "+(t.powerMarginKW<0?"fill-red":"fill-cyan"),r.textContent=`Sol ${rn(t.solarPowerKW)} · Nuc ${rn(t.nuclearPowerKW)} · RTG ${rn(t.rtgPowerKW)} · Bat ${t.batteryKWh.toFixed(0)} kWh`;const h=document.getElementById("stat-thermal-summary"),c=document.getElementById("bar-thermal"),d=document.getElementById("stat-thermal-detail"),p=Math.min(100,t.thermalLoadRatio*100);h.textContent=`${rn(t.peakHeatKW)} / ${rn(t.radiatorCapacityKW)}`,h.className="sub-value "+(t.thermalLoadRatio>1?"accent-red":t.thermalLoadRatio>.8?"accent-amber":"accent-green"),c.style.width=`${p}%`,c.className="progress-fill "+(t.thermalLoadRatio>1?"fill-red":t.thermalLoadRatio>.75?"fill-amber":"fill-green"),d.textContent=`Eq Temp: ${Math.round(t.equilibriumTempK)} K · Area: ${Math.round(t.totalRadiatorAreaM2)} m²`;const u=document.getElementById("stat-rad-summary"),f=document.getElementById("bar-rad"),M=document.getElementById("stat-rad-detail");u.textContent=t.totalDoseMSvDay>=100?`${Math.round(t.totalDoseMSvDay).toLocaleString()} mSv/day`:`${t.totalDoseMSvDay.toFixed(2)} mSv/day`;const g=t.totalDoseMSvDay>8,m=t.totalDoseMSvDay>2.5;u.className="sub-value "+(g?"accent-red":m?"accent-amber":"accent-green"),f.style.width=`${Math.min(100,Math.log10(t.totalDoseMSvDay+1)/2.2*100)}%`,f.className="progress-fill "+(g?"fill-red":m?"fill-amber":"fill-green"),M.textContent=`Ambient: ${t.ambientDoseMSvDay.toFixed(2)} · Nuclear: ${t.nuclearDoseMSvDay.toFixed(2)} mSv/d (Shield ${t.bestShieldAttenuation.toFixed(0)}×)`;const y=document.getElementById("vab-com-cop-legend");if(y&&(y.classList.toggle("hidden",!this.showComOverlay),this.showComOverlay)){document.getElementById("vab-com-y").textContent=`${t.centerOfMassY>=0?"+":""}${t.centerOfMassY.toFixed(1)}m`,document.getElementById("vab-cop-y").textContent=`${t.centerOfPressureY>=0?"+":""}${t.centerOfPressureY.toFixed(1)}m`;const v=document.getElementById("vab-aero-margin"),w=t.aeroStaticMarginM,A=w>=0?"+":"";w>.4?(v.textContent=`AERO STABLE (${A}${w.toFixed(1)}m CoP aft)`,v.className="legend-margin accent-green"):w>=-.4?(v.textContent=`NEUTRAL (${A}${w.toFixed(1)}m)`,v.className="legend-margin accent-amber"):(v.textContent=`UNSTABLE (${A}${w.toFixed(1)}m CoP ahead)`,v.className="legend-margin accent-red")}const S=document.getElementById("engineering-warnings");S.innerHTML=t.warnings.map(v=>`<div class="warning-item ${v.severity}"><span>${v.severity==="danger"?"⛔":"⚠"}</span><span>${v.message}</span></div>`).join("")}renderManifest(){const t=document.getElementById("parts-manifest"),e=document.getElementById("manifest-count");e.textContent=`${this.analysis.partCount} parts`,t.innerHTML="";const n=new Set,i=(a,o)=>{if(n.has(a.uid))return;n.add(a.uid);const r=re[a.defId];if(!r)return;const l=document.createElement("div");l.className="manifest-row"+(this.selectedUid===a.uid?" selected":"");let h="";r.customizableHabitat&&a.habConfig?h=`${a.habConfig.floors}F · ${a.habConfig.diameter}m · ${a.habConfig.shieldingGcm2} g/cm²`:a.placement==="radial"?h=`${a.symmetry}× Radial`:a.placement==="node"?h="Side Node":h="Stack";const c=o>0?`${"  ".repeat(o-1)}↳ `:"";l.innerHTML=`
        <span>${c}${r.shortName}</span>
        <span class="manifest-meta">${h}</span>
      `,l.addEventListener("click",()=>{this.selectedUid=a.uid,this.refreshVab()}),t.appendChild(l);for(const d of this.blueprint.radials)d.parentUid===a.uid&&i(d,o+1)};for(const a of this.blueprint.stack)i(a,0)}toggleMode(){if(this.mode==="vab"){if(this.blueprint.stack.length===0){this.toast("Add at least one spacecraft module before launching!");return}this.cancelPlacement(),this.mode="flight",this.vabScene.setActive(!1),this.flightScene.launchBlueprint(Ya(this.blueprint),this.cutaway),this.flightScene.setActive(!0),document.getElementById("vab-ui").classList.add("hidden"),document.getElementById("flight-ui").classList.remove("hidden"),document.getElementById("btn-toggle-mode").classList.add("in-flight"),document.getElementById("btn-toggle-mode-label").textContent="RETURN TO VAB",this.initFlightControlsUI(),this.toast(`Launched ${this.blueprint.name} into 450 km Low Earth Orbit!`)}else this.mode="vab",this.flightScene.setActive(!1),this.vabScene.setActive(!0),document.getElementById("flight-ui").classList.add("hidden"),document.getElementById("vab-ui").classList.remove("hidden"),document.getElementById("btn-toggle-mode").classList.remove("in-flight"),document.getElementById("btn-toggle-mode-label").textContent="LAUNCH TO ORBIT",this.refreshVab()}initFlightControlsUI(){document.getElementById("flt-reactor-controls").classList.toggle("hidden",!this.analysis.hasReactor),document.getElementById("chk-reactor-active").checked=this.analysis.hasReactor,document.getElementById("flt-vasimr-controls").classList.toggle("hidden",!this.analysis.hasVasimr);const t=document.getElementById("flt-engine-toggles");t.innerHTML="";const e=this.flightScene.getEnabledEngineDefs();if(this.analysis.engineGroups.length===0)t.innerHTML='<span class="sub-detail">No engines installed</span>';else for(const n of this.analysis.engineGroups){const i=document.createElement("button");i.className="eng-toggle-btn"+(e.has(n.defId)?" active":""),i.innerHTML=`<span>${n.count}× ${n.name}</span><span>${ea[n.propellant].formula}</span>`,i.addEventListener("click",()=>{const a=this.flightScene.toggleEngineDef(n.defId);i.classList.toggle("active",a)}),t.appendChild(i)}document.getElementById("flt-throttle-slider").value="0",document.getElementById("flt-throttle-val").textContent="0%",document.getElementById("btn-flt-cutaway").classList.toggle("active",this.cutaway)}renderFlightHUD(t){document.getElementById("flt-soi-badge").textContent=`${t.bodyName.toUpperCase()}`,document.getElementById("flt-alt").textContent=Js(t.elements.altitudeM);const e=document.getElementById("flt-radar-alt");e.textContent=Js(t.radarAltM),e.className=t.radarAltM<300?"accent-amber":t.radarAltM<5e3?"accent-green":"",document.getElementById("flt-terrain-lod").textContent=t.terrainLodLabel,document.getElementById("flt-vel-label").textContent=t.velocityMode==="surface"?"SURFACE VEL":"ORBITAL VEL",document.getElementById("flt-vel").textContent=Oh(t.displaySpeedMS),document.getElementById("flt-ap").textContent=Js(t.elements.apoapsisAltM),document.getElementById("flt-pe").textContent=Js(t.elements.periapsisAltM),document.getElementById("flt-ecc").textContent=t.elements.eccentricity.toFixed(3),document.getElementById("flt-period").textContent=lM(t.elements.periodSec),document.getElementById("flt-au").textContent=`${t.helioAU.toFixed(3)} AU`,document.getElementById("flt-dv").textContent=`${Math.round(t.remainingDeltaV).toLocaleString()} m/s`;const n=document.getElementById("flt-isp");t.liveEffectiveIspSec>0?t.atmoPressureAtm>.005?(n.textContent=`${Math.round(t.liveEffectiveIspSec).toLocaleString()} s (${t.liveAtmoEffPct}% @ ${t.atmoPressureAtm.toFixed(2)} atm)`,n.className=t.liveAtmoEffPct<50?"accent-red":t.liveAtmoEffPct<88?"accent-amber":"accent-green"):(n.textContent=`${Math.round(t.liveEffectiveIspSec).toLocaleString()} s (VAC 100%)`,n.className="accent-green"):(n.textContent="No Engine",n.className="");const i=document.getElementById("flt-propellants"),a=["lh2","methalox","argon","xenon"].filter(C=>t.propellants[C].maxKg>0);a.length===0?i.innerHTML='<div class="sub-detail">No propellant tanks onboard</div>':i.innerHTML=a.map(C=>{const L=t.propellants[C].currentKg,O=t.propellants[C].maxKg,H=L/O*100,B=ea[C];return`
            <div class="prop-item">
              <div class="prop-head">
                <span style="color:${B.color}">${B.formula}</span>
                <span>${(L/1e3).toFixed(1)} / ${(O/1e3).toFixed(1)} t (${H.toFixed(0)}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${H}%; background:${B.color}"></div>
              </div>
            </div>
          `}).join("");const o=document.getElementById("flt-power-text");o.textContent=`${rn(t.powerGenKW)} / ${rn(t.powerDrawKW)}`,o.className="sub-value "+(t.powerGenKW<t.powerDrawKW?"accent-amber":"accent-cyan");const r=document.getElementById("flt-bar-battery");r.style.width=`${t.batteryPct}%`,r.className="progress-fill "+(t.batteryPct<20?"fill-red":"fill-cyan");const l=t.sunlightFactor<=.02?`SHADOW (${t.shadowOccluderName??"Eclipse"} · 0%)`:t.sunlightFactor<.98?`PENUMBRA (${Math.round(t.sunlightFactor*100)}%)`:`${t.solarFluxPct.toFixed(0)}%`;document.getElementById("flt-power-detail").textContent=`Battery: ${t.batteryPct.toFixed(0)}% · Solar: ${l}`;const h=document.getElementById("flt-temp-text");h.textContent=`${Math.round(t.coreTempK)} K`,h.className="sub-value "+(t.coreTempK>1300?"accent-red":t.coreTempK>850?"accent-amber":"accent-green");const c=document.getElementById("flt-bar-temp");c.style.width=`${Math.min(100,(t.coreTempK-240)/1300*100)}%`,c.className="progress-fill "+(t.coreTempK>1300?"fill-red":t.coreTempK>850?"fill-amber":"fill-green"),document.getElementById("flt-temp-detail").textContent=`Heat In: ${rn(t.heatInKW)} · Rad Out: ${rn(t.heatOutKW)}`;const d=document.getElementById("flt-aero-card"),p=document.getElementById("flt-skin-temp"),u=document.getElementById("flt-bar-skin"),f=document.getElementById("flt-aero-detail"),M=document.getElementById("flt-aero-stats"),g=Math.max(0,Math.min(1,(t.skinTempK-260)/(t.maxSkinTempK-260)));p.textContent=`${Math.round(t.skinTempK)} / ${Math.round(t.maxSkinTempK)} K`,p.className="sub-value "+(g>.78?"accent-red":g>.42?"accent-amber":"accent-green"),u.style.width=`${Math.max(4,g*100)}%`,u.className="progress-fill "+(g>.78?"fill-red":g>.42?"fill-amber":"fill-green");const m=t.inAtmosphere&&(t.heatFluxKWm2>1.5||t.dynamicPressureKPa>.02);if(d.classList.toggle("aero-active",m),M.classList.toggle("hidden",!t.inAtmosphere),t.inAtmosphere){const C=t.hasAerobrakeShield?t.shieldProtected?"TPS SHIELDED":"SHIELD MISALIGNED!":"BARE HULL";f.textContent=`${C} · ρ ${t.atmoDensityKgM3.toExponential(1)} kg/m³`,document.getElementById("flt-mach").textContent=t.mach.toFixed(1),document.getElementById("flt-dynq").textContent=t.dynamicPressureKPa>=1?`${t.dynamicPressureKPa.toFixed(2)} kPa`:`${(t.dynamicPressureKPa*1e3).toFixed(0)} Pa`,document.getElementById("flt-dragg").textContent=`${t.dragG.toFixed(2)} g`,document.getElementById("flt-qflux").textContent=`${t.heatFluxKWm2.toFixed(0)} kW/m²`,document.getElementById("flt-torque").textContent=t.aeroTorqueKNm>=10?`${t.aeroTorqueKNm.toFixed(0)} kN·m`:`${t.aeroTorqueKNm.toFixed(1)} kN·m`,document.getElementById("flt-hotpart").textContent=t.hottestPartName}else{const C=t.atmoTopAltM>0?`Atmo < ${Math.round(t.atmoTopAltM/1e3)} km`:"Airless Vacuum";f.textContent=`${C} · ${t.hasAerobrakeShield?"HIAD Shield Ready":"No Aerobrake Shield"}`}const y=document.getElementById("impact-overlay");if(t.destroyed&&t.destructionReport){const C=t.destructionReport;y.classList.remove("hidden"),document.getElementById("imp-title").textContent=C.title,document.getElementById("imp-summary").textContent=C.summary,document.getElementById("imp-speed").textContent=Oh(C.speedMS),document.getElementById("imp-alt").textContent=Js(C.altitudeM),document.getElementById("imp-temp").textContent=`${Math.round(C.peakSkinTempK)} K`,document.getElementById("imp-flux").textContent=`${C.peakHeatFluxKWm2.toFixed(0)} kW/m²`,document.getElementById("imp-g").textContent=`${C.peakDragG.toFixed(2)} g`;const L=C.kineticEnergyGJ/4184;document.getElementById("imp-ke").textContent=L>=.05?`${L.toFixed(2)} kt TNT`:`${C.kineticEnergyGJ.toFixed(1)} GJ`}else y.classList.add("hidden");const S=document.getElementById("flt-rad-rate");S.textContent=`${t.radRateMSvDay.toFixed(2)} mSv/d`,S.className="sub-value "+(t.radRateMSvDay>10?"accent-red":t.radRateMSvDay>3?"accent-amber":"accent-green");const v=document.getElementById("flt-bar-dose");v.style.width=`${Math.min(100,t.cumulativeDoseMSv/500*100)}%`,v.className="progress-fill "+(t.cumulativeDoseMSv>350?"fill-red":t.cumulativeDoseMSv>150?"fill-amber":"fill-green"),document.getElementById("flt-rad-detail").textContent=`Dose: ${t.cumulativeDoseMSv.toFixed(2)} / 500 mSv · Amb ${t.ambientRadMSvDay.toFixed(2)} + Nuc ${t.nuclearRadMSvDay.toFixed(2)}`,document.getElementById("flt-vasimr-readout").textContent=`${Math.round(t.vasimrIspSec).toLocaleString()} s`;const w=document.getElementById("flt-sys-status"),A=t.alerts.some(C=>C.severity==="danger"),T=t.alerts.some(C=>C.severity==="warn");w.className="status-badge "+(A?"badge-danger":T?"badge-warn":"badge-ok"),w.textContent=A?"ALERT":T?"CAUTION":"NOMINAL",document.getElementById("flt-alerts").innerHTML=t.alerts.map(C=>`<div class="warning-item ${C.severity}"><span>${C.severity==="danger"?"⛔":"⚠"}</span><span>${C.message}</span></div>`).join("");const _=document.getElementById("flt-throttle-slider");document.activeElement!==_&&(_.value=String(Math.round(t.throttle*100))),document.getElementById("flt-throttle-val").textContent=`${Math.round(t.throttle*100)}%`,document.getElementById("flt-thrust-now").textContent=io(t.actualThrustKN),document.getElementById("flt-warp-val").textContent=t.timeWarp>=1e3?`${t.timeWarp/1e3}k×`:`${t.timeWarp}×`,document.getElementById("flt-met").textContent=cM(t.metSec),document.getElementById("flt-att-mode").textContent=t.sasMode.toUpperCase(),document.querySelectorAll(".sas-btn").forEach(C=>{C.classList.toggle("active",C.dataset.sas===t.sasMode)}),document.querySelectorAll(".warp-btn").forEach(C=>{C.classList.toggle("active",Number(C.dataset.warp)===t.timeWarp)}),document.getElementById("btn-flt-map").classList.toggle("active",t.mapView),document.getElementById("btn-flt-spe").classList.toggle("active",t.speActive);const x=document.getElementById("flt-cam-effective");t.mapView?x.textContent="MAP · ORBITAL":t.cameraMode==="auto"?x.textContent=`AUTO · ${t.effectiveCameraMode.toUpperCase()}`:x.textContent=t.cameraMode.toUpperCase(),document.querySelectorAll(".cam-mode-btn").forEach(C=>{C.classList.toggle("active",C.dataset.cam===t.cameraMode)});const b=document.getElementById("btn-flt-gear");b.classList.toggle("hidden",!t.hasLandingLegs),t.hasLandingLegs&&(b.classList.toggle("active",t.gearDeployed),b.textContent=t.gearDeployed?"Gear: Deployed (G)":"Gear: Stowed (G)");const E=document.getElementById("btn-flt-chutes");if(E.classList.toggle("hidden",!t.hasParachutes),t.hasParachutes){const C=t.chutesArmed||t.chutesStateLabel==="Drogue Reefed"||t.chutesStateLabel==="Full Deployed";E.classList.toggle("active",C),E.textContent=`Chutes: ${t.chutesStateLabel} (P)`}const N=document.getElementById("btn-flt-aero-overlay");N.classList.toggle("active",t.aeroOverlayEnabled),N.textContent=t.aeroOverlayEnabled?"Aero Forces: ON (/)":"Aero Forces (/)";const R=document.getElementById("btn-flt-solar-feather");R.classList.toggle("hidden",!t.hasSolarPanels),t.hasSolarPanels&&(R.classList.toggle("active",t.solarFeatherMode),R.textContent=t.solarFeatherMode?`Solar: Feathered (${Math.round(t.solarWindAngleDeg)}°)`:`Solar: Sun-Track (${Math.round(t.solarWindAngleDeg)}°)`)}bindUI(){const t=document.getElementById("craft-name-input");t.addEventListener("input",()=>{this.blueprint.name=t.value||"Untitled Spacecraft"});const e=document.getElementById("preset-select");e.addEventListener("change",()=>{const f=e.value;if(!f||!xr[f])return;this.blueprint=Ya(xr[f]);const M=this.blueprint.stack.find(g=>g.defId==="hab-custom");this.selectedUid=M?M.uid:this.blueprint.stack[0]?.uid??null,e.value="",this.syncCraftNameInput(),this.mode==="flight"&&this.toggleMode(),this.refreshVab(),this.vabScene.frameVessel(),this.toast(`Loaded blueprint: ${this.blueprint.name}`)}),document.getElementById("btn-save-craft").addEventListener("click",()=>{localStorage.setItem(Uh,JSON.stringify(this.blueprint)),this.toast(`Saved "${this.blueprint.name}" to browser storage`)});const n=document.getElementById("save-code-overlay"),i=document.getElementById("save-code-export-text"),a=document.getElementById("save-code-export-meta"),o=document.getElementById("save-code-import-text"),r=document.getElementById("save-code-import-status"),l=document.getElementById("btn-import-save-code"),h=()=>{const f=o.value;if(!f.trim())return r.className="save-code-status",r.textContent="Paste a save code above to validate and import.",l.disabled=!0,null;const M=jv(f);return M.ok?(r.className="save-code-status valid",r.textContent=`✓ Ready to import: "${M.blueprint.name}" (${M.partCount} parts)`,l.disabled=!1,M):(r.className="save-code-status invalid",r.textContent=`✗ ${M.error}`,l.disabled=!0,null)},c=()=>{const f=$v(this.blueprint);i.value=f,a.textContent=`${this.blueprint.name} · ${this.analysis.partCount} parts · ${f.length} chars`,o.value="",h(),n.classList.remove("hidden")},d=()=>{n.classList.add("hidden")};document.getElementById("btn-save-code").addEventListener("click",c),document.getElementById("btn-close-save-code").addEventListener("click",d),n.addEventListener("click",f=>{f.target===n&&d()}),i.addEventListener("click",()=>{i.select()}),document.getElementById("btn-copy-save-code").addEventListener("click",async()=>{const f=i.value;try{await navigator.clipboard.writeText(f),this.toast(`Copied save code for "${this.blueprint.name}" (${f.length} chars)`)}catch{i.focus(),i.select(),document.execCommand("copy"),this.toast(`Copied save code for "${this.blueprint.name}"`)}}),document.getElementById("btn-download-json").addEventListener("click",()=>{const f=new Blob([JSON.stringify(this.blueprint,null,2)],{type:"application/json"}),M=URL.createObjectURL(f),g=document.createElement("a");g.href=M,g.download=`${this.blueprint.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")}.json`,g.click(),URL.revokeObjectURL(M),this.toast("Downloaded spacecraft JSON blueprint")}),o.addEventListener("input",()=>{h()}),document.getElementById("btn-clear-import-code").addEventListener("click",()=>{o.value="",h(),o.focus()}),document.getElementById("btn-paste-save-code").addEventListener("click",async()=>{try{const f=await navigator.clipboard.readText();f?(o.value=f,h()):this.toast("Clipboard is empty")}catch{o.focus(),this.toast("Press Ctrl+V inside the text box to paste your save code")}}),l.addEventListener("click",()=>{const f=h();if(!f||!f.ok)return;this.blueprint=Ya(f.blueprint);const M=this.blueprint.stack.find(g=>g.defId==="hab-custom");this.selectedUid=M?M.uid:this.blueprint.stack[0]?.uid??null,this.syncCraftNameInput(),this.mode==="flight"&&this.toggleMode(),this.cancelPlacement(),this.refreshVab(),this.vabScene.frameVessel(),d(),this.toast(`Imported "${this.blueprint.name}" (${f.partCount} parts)!`)}),document.getElementById("btn-clear-craft").addEventListener("click",()=>{this.mode==="flight"&&this.toggleMode();const f=$n("hab");this.blueprint={name:"New Deep-Space Vessel",stack:[{uid:$n("cmd"),defId:"cmd-bridge",placement:"stack",symmetry:1,enabled:!0},{uid:f,defId:"hab-custom",placement:"stack",symmetry:1,enabled:!0,habConfig:{...We}}],radials:[]},this.selectedUid=f,this.syncCraftNameInput(),this.cancelPlacement(),this.refreshVab(),this.vabScene.frameVessel(),this.toast("Started new spacecraft with Command Deck + Custom Habitat")}),document.getElementById("btn-toggle-mode").addEventListener("click",()=>this.toggleMode()),document.querySelectorAll(".cat-tab").forEach(f=>{f.addEventListener("click",()=>{document.querySelectorAll(".cat-tab").forEach(M=>M.classList.remove("active")),f.classList.add("active"),this.activeCategory=f.dataset.cat||"all",this.renderPartCatalog()})}),document.querySelectorAll("#parts-panel .sym-btn").forEach(f=>{f.addEventListener("click",()=>{document.querySelectorAll("#parts-panel .sym-btn").forEach(M=>M.classList.remove("active")),f.classList.add("active"),this.symmetry=Number(f.dataset.sym),this.placingDefId&&this.startPlacement(this.placingDefId)})}),document.querySelectorAll(".gizmo-btn").forEach(f=>{f.addEventListener("click",()=>{const M=f.dataset.gizmo;this.setGizmoMode(M),this.renderSelectedPartInspector()})}),document.getElementById("btn-cutaway").addEventListener("click",f=>{this.cutaway=!this.cutaway,f.currentTarget.classList.toggle("active",this.cutaway),this.refreshVab()}),document.getElementById("btn-rad-overlay").addEventListener("click",f=>{this.showRadOverlay=!this.showRadOverlay,f.currentTarget.classList.toggle("active",this.showRadOverlay),this.refreshVab()}),document.getElementById("btn-com-overlay").addEventListener("click",f=>{this.showComOverlay=!this.showComOverlay,f.currentTarget.classList.toggle("active",this.showComOverlay),this.refreshVab()}),document.getElementById("btn-recenter").addEventListener("click",()=>{this.vabScene.frameVessel()}),document.getElementById("vab-dest-select").addEventListener("change",f=>{this.testEnvId=f.target.value,this.refreshVab()}),document.getElementById("btn-cancel-place").addEventListener("click",()=>{this.cancelPlacement(),this.refreshVab()}),document.getElementById("btn-delete-part").addEventListener("click",()=>this.deleteSelectedPart()),document.getElementById("btn-move-up").addEventListener("click",()=>this.moveSelectedStackPart(-1)),document.getElementById("btn-move-down").addEventListener("click",()=>this.moveSelectedStackPart(1));const p=document.getElementById("flt-throttle-slider");p.addEventListener("input",()=>{this.flightScene.setThrottle(Number(p.value)/100)}),document.getElementById("btn-thr-zero").addEventListener("click",()=>{this.flightScene.setThrottle(0)}),document.getElementById("btn-thr-full").addEventListener("click",()=>{this.flightScene.setThrottle(1)}),document.querySelectorAll(".sas-btn").forEach(f=>{f.addEventListener("click",()=>{const M=f.dataset.sas;this.flightScene.setSasMode(M)})}),document.querySelectorAll(".warp-btn").forEach(f=>{f.addEventListener("click",()=>{this.flightScene.setTimeWarp(Number(f.dataset.warp))})}),document.querySelectorAll(".orbit-preset-btn").forEach(f=>{f.addEventListener("click",()=>{const M=f.dataset.orbit;this.flightScene.insertOrbit(M),this.toast(`Inserted spacecraft into ${f.textContent}`)})}),document.getElementById("btn-imp-retry").addEventListener("click",()=>{this.flightScene.revertToLastOrbit(),document.getElementById("impact-overlay").classList.add("hidden"),this.toast("Reverted spacecraft to pass entry")}),document.getElementById("btn-imp-leo").addEventListener("click",()=>{this.flightScene.revertToLastOrbit(),this.flightScene.insertOrbit("leo"),document.getElementById("impact-overlay").classList.add("hidden"),this.toast("Restored spacecraft in 450 km Low Earth Orbit")}),document.getElementById("btn-imp-vab").addEventListener("click",()=>{document.getElementById("impact-overlay").classList.add("hidden"),this.mode==="flight"&&this.toggleMode()}),document.getElementById("btn-flt-map").addEventListener("click",()=>{this.flightScene.toggleMapView()});const u=(f,M)=>f==="auto"?`Camera: Auto (${M==="free"?"Free Horizon":"Orbital"})`:f==="free"?"Camera: Free (Horizon-Aligned)":f==="locked"?"Camera: Locked (Ship Frame)":"Camera: Orbital (Inertial)";this.flightScene.onCameraModeChange=(f,M)=>{this.toast(u(f,M))},this.flightScene.onVelocityModeChange=f=>{this.toast(f==="surface"?"Velocity Mode: SURFACE (SRF) — Navball & SAS tracking ground velocity":"Velocity Mode: ORBITAL (ORB) — Navball & SAS tracking inertial orbit")},this.flightScene.onAeroOverlayChange=f=>{this.toast(f?"Aerodynamic Forces Overlay: ON (Red: Drag · Cyan: Lift · Yellow: Net)":"Aerodynamic Forces Overlay: OFF")},this.flightScene.onChutesChange=f=>{this.toast(`Parachutes: ${f}`)},document.getElementById("btn-navball-vel-mode").addEventListener("click",()=>{this.flightScene.toggleVelocityMode()}),document.getElementById("btn-flt-chutes").addEventListener("click",()=>{this.flightScene.toggleParachutes()}),document.getElementById("btn-flt-aero-overlay").addEventListener("click",()=>{this.flightScene.toggleAeroOverlay()}),document.querySelectorAll(".cam-mode-btn").forEach(f=>{f.addEventListener("click",()=>{const M=f.dataset.cam;this.flightScene.setCameraMode(M)})}),document.getElementById("btn-flt-cutaway").addEventListener("click",f=>{this.cutaway=!this.cutaway,f.currentTarget.classList.toggle("active",this.cutaway),document.getElementById("btn-cutaway").classList.toggle("active",this.cutaway),this.flightScene.setCutaway(this.cutaway)}),document.getElementById("btn-flt-spe").addEventListener("click",()=>{const f=this.flightScene.toggleSpeStorm();this.toast(f?"Solar Particle Event (X-Class CME) triggered! Monitor Habitat Shielding.":"Solar storm subsided.")}),document.getElementById("btn-flt-gear").addEventListener("click",()=>{const f=this.flightScene.toggleLandingGear();this.toast(f?"Landing legs deploying…":"Landing legs stowing…")}),document.getElementById("btn-flt-solar-feather").addEventListener("click",()=>{const f=this.flightScene.toggleSolarFeatherMode();this.toast(f?"Solar panels feathered edge-on for aerobraking!":"Solar panels returned to Sun-tracking mode.")}),document.getElementById("chk-reactor-active").addEventListener("change",f=>{const M=f.target.checked;this.flightScene.setReactorOnline(M),this.toast(M?"Nuclear Reactor brought online":"Nuclear Reactor SCRAMMED")}),document.getElementById("flt-vasimr-slider").addEventListener("input",f=>{this.flightScene.setVasimrMode(Number(f.target.value))})}onGlobalKeyDown=t=>{const e=t.target?.tagName;if(e==="INPUT"||e==="TEXTAREA"||e==="SELECT")return;const n=document.getElementById("save-code-overlay");if(t.key==="Escape"&&n&&!n.classList.contains("hidden")){n.classList.add("hidden");return}if(t.key.toLowerCase()==="u"){this.uiHidden=!this.uiHidden,document.getElementById("app").classList.toggle("ui-hidden",this.uiHidden);return}this.mode==="vab"&&(t.key==="1"?(this.setGizmoMode("select"),this.renderSelectedPartInspector()):t.key==="2"?(this.setGizmoMode("translate"),this.renderSelectedPartInspector()):t.key==="3"?(this.setGizmoMode("rotate"),this.renderSelectedPartInspector()):t.key==="Escape"&&this.placingDefId?(this.cancelPlacement(),this.refreshVab()):(t.key==="Delete"||t.key==="Backspace")&&this.selectedUid&&this.deleteSelectedPart())};onResize=()=>{const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.vabScene.resize(t,e),this.flightScene.resize(t,e)};initPlanetLabelsDOM(){const t=document.getElementById("planet-labels-layer");t.innerHTML="";for(const e of["sun","earth","moon","mars","jupiter"]){const n=document.createElement("div");n.className="planet-label hidden",n.innerHTML=`
        <span class="planet-label-dot"></span>
        <span class="planet-label-tag">
          <span class="planet-label-name"></span>
          <span class="planet-label-dist"></span>
        </span>
      `,t.appendChild(n),this.planetLabelEls.set(e,{wrap:n,dot:n.querySelector(".planet-label-dot"),nameEl:n.querySelector(".planet-label-name"),distEl:n.querySelector(".planet-label-dist")})}}renderPlanetLabels(t){for(const e of t){const n=this.planetLabelEls.get(e.id);if(n){if(!e.visible){n.wrap.classList.add("hidden");continue}n.wrap.classList.remove("hidden"),n.wrap.classList.toggle("tiny-dot",e.isTinyDot),n.wrap.style.transform=`translate(${e.x.toFixed(1)}px, ${e.y.toFixed(1)}px) translate(-4px, -50%)`,n.dot.style.color=e.colorHex,n.nameEl.style.color=e.colorHex,n.nameEl.textContent=e.name.toUpperCase(),n.distEl.textContent=e.distText}}}animate=()=>{requestAnimationFrame(this.animate);const t=this.clock.getDelta(),e=this.clock.elapsedTime;if(this.mode==="vab")this.vabScene.update(e),this.renderer.render(this.vabScene.scene,this.vabScene.camera);else{const n=this.flightScene.update(t,e);this.flightScene.render(this.renderer);const i=this.flightScene.getNavballState();i&&this.navball.render(i),this.renderPlanetLabels(this.flightScene.getCelestialLabels()),n&&(n.destroyed||e-this.lastHudUpdate>.08)&&(this.lastHudUpdate=e,this.renderFlightHUD(n))}}}new hM;
