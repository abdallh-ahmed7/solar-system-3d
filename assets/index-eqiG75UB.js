(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mf="170",D_=0,lh=1,L_=2,hp=1,dp=2,Fi=3,xr=0,Tn=1,Jn=2,Wi=0,Os=1,Bs=2,ch=3,uh=4,I_=5,zr=100,U_=101,N_=102,F_=103,O_=104,B_=200,z_=201,k_=202,H_=203,Zc=204,Jc=205,V_=206,G_=207,W_=208,X_=209,Y_=210,q_=211,$_=212,j_=213,K_=214,Qc=0,tu=1,eu=2,$s=3,nu=4,iu=5,ru=6,su=7,pp=0,Z_=1,J_=2,mr=0,mp=1,_p=2,gp=3,_f=4,Q_=5,vp=6,xp=7,Mp=300,js=301,Ks=302,ou=303,au=304,kl=306,lu=1e3,Hr=1001,cu=1002,Wn=1003,tg=1004,_a=1005,xi=1006,Kl=1007,Vr=1008,ji=1009,yp=1010,Sp=1011,Qo=1012,gf=1013,Jr=1014,Mi=1015,Xi=1016,vf=1017,xf=1018,Zs=1020,Ep=35902,Tp=1021,bp=1022,hi=1023,wp=1024,Ap=1025,zs=1026,Js=1027,Mf=1028,yf=1029,Cp=1030,Sf=1031,Ef=1033,al=33776,ll=33777,cl=33778,ul=33779,uu=35840,fu=35841,hu=35842,du=35843,pu=36196,mu=37492,_u=37496,gu=37808,vu=37809,xu=37810,Mu=37811,yu=37812,Su=37813,Eu=37814,Tu=37815,bu=37816,wu=37817,Au=37818,Cu=37819,Ru=37820,Pu=37821,fl=36492,Du=36494,Lu=36495,Rp=36283,Iu=36284,Uu=36285,Nu=36286,eg=3200,ng=3201,Pp=0,ig=1,ki="",Mn="srgb",lo="srgb-linear",Hl="linear",_e="srgb",ls=7680,fh=519,rg=512,sg=513,og=514,Dp=515,ag=516,lg=517,cg=518,ug=519,El=35044,hh="300 es",Vi=2e3,Tl=2001;class co{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dh=1234567;const zo=Math.PI/180,ta=180/Math.PI;function Yi(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function en(r,t,e){return Math.max(t,Math.min(e,r))}function Tf(r,t){return(r%t+t)%t}function fg(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function hg(r,t,e){return r!==t?(e-r)/(t-r):0}function ko(r,t,e){return(1-e)*r+e*t}function dg(r,t,e,n){return ko(r,t,1-Math.exp(-e*n))}function pg(r,t=1){return t-Math.abs(Tf(r,t*2)-t)}function mg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function _g(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function gg(r,t){return r+Math.floor(Math.random()*(t-r+1))}function vg(r,t){return r+Math.random()*(t-r)}function xg(r){return r*(.5-Math.random())}function Mg(r){r!==void 0&&(dh=r);let t=dh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yg(r){return r*zo}function Sg(r){return r*ta}function Eg(r){return(r&r-1)===0&&r!==0}function Tg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function bg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function wg(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),d=s((t-n)/2),h=o((t-n)/2),f=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*d,l*h,a*c);break;case"YZY":r.set(l*h,a*u,l*d,a*c);break;case"ZXZ":r.set(l*d,l*h,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ge(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const yi={DEG2RAD:zo,RAD2DEG:ta,generateUUID:Yi,clamp:en,euclideanModulo:Tf,mapLinear:fg,inverseLerp:hg,lerp:ko,damp:dg,pingpong:pg,smoothstep:mg,smootherstep:_g,randInt:gg,randFloat:vg,randFloatSpread:xg,seededRandom:Mg,degToRad:yg,radToDeg:Sg,isPowerOfTwo:Eg,ceilPowerOfTwo:Tg,floorPowerOfTwo:bg,setQuaternionFromProperEuler:wg,normalize:ge,denormalize:fi};class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t,e,n,i,s,o,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],g=i[0],_=i[3],m=i[6],y=i[1],S=i[4],v=i[7],R=i[2],A=i[5],T=i[8];return s[0]=o*g+a*y+l*R,s[3]=o*_+a*S+l*A,s[6]=o*m+a*v+l*T,s[1]=c*g+u*y+d*R,s[4]=c*_+u*S+d*A,s[7]=c*m+u*v+d*T,s[2]=h*g+f*y+p*R,s[5]=h*_+f*S+p*A,s[8]=h*m+f*v+p*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=e*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=d*g,t[1]=(i*c-u*n)*g,t[2]=(a*n-i*o)*g,t[3]=h*g,t[4]=(u*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zl=new Qt;function Lp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ea(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ag(){const r=ea("canvas");return r.style.display="block",r}const ph={};function Po(r){r in ph||(ph[r]=!0,console.warn(r))}function Cg(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Rg(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pg(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const le={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(r.r=ks(r.r),r.g=ks(r.g),r.b=ks(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?Hl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function qi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ks(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const mh=[.64,.33,.3,.6,.15,.06],_h=[.2126,.7152,.0722],gh=[.3127,.329],vh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[lo]:{primaries:mh,whitePoint:gh,transfer:Hl,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:_h,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:mh,whitePoint:gh,transfer:_e,toXYZ:vh,fromXYZ:xh,luminanceCoefficients:_h,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}});let cs;class Dg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cs===void 0&&(cs=ea("canvas")),cs.width=t.width,cs.height=t.height;const n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Lg=0;class Ip{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Jl(i[o].image)):s.push(Jl(i[o]))}else s=Jl(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Jl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Dg.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ig=0;class rn extends co{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=Hr,i=Hr,s=xi,o=Vr,a=hi,l=ji,c=rn.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Yi(),this.name="",this.source=new Ip(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lu:t.x=t.x-Math.floor(t.x);break;case Hr:t.x=t.x<0?0:1;break;case cu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lu:t.y=t.y-Math.floor(t.y);break;case Hr:t.y=t.y<0?0:1;break;case cu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Mp;rn.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,i=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],g=l[2],_=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-g)<.01&&Math.abs(p-_)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+g)<.1&&Math.abs(p+_)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(f+1)/2,R=(m+1)/2,A=(u+h)/4,T=(d+g)/4,b=(p+_)/4;return S>v&&S>R?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=A/n,s=T/n):v>R?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=A/i,s=b/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=T/s,i=b/s),this.set(n,i,s,e),this}let y=Math.sqrt((_-p)*(_-p)+(d-g)*(d-g)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(_-p)/y,this.y=(d-g)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ug extends co{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ip(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Ug{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Up extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ng extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ha{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3];const h=s[o+0],f=s[o+1],p=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=p,t[e+3]=g;return}if(d!==g||l!==h||c!==f||u!==p){let _=1-a;const m=l*h+c*f+u*p+d*g,y=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const R=Math.sqrt(S),A=Math.atan2(R,m*y);_=Math.sin(_*A)/R,a=Math.sin(a*A)/R}const v=a*y;if(l=l*_+h*v,c=c*_+f*v,u=u*_+p*v,d=d*_+g*v,_===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ql=new D,Mh=new ha;class rs{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(s,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),va.subVectors(this.max,mo),us.subVectors(t.a,mo),fs.subVectors(t.b,mo),hs.subVectors(t.c,mo),tr.subVectors(fs,us),er.subVectors(hs,fs),br.subVectors(us,hs);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-br.z,br.y,tr.z,0,-tr.x,er.z,0,-er.x,br.z,0,-br.x,-tr.y,tr.x,0,-er.y,er.x,0,-br.y,br.x,0];return!tc(e,us,fs,hs,va)||(e=[1,0,0,0,1,0,0,0,1],!tc(e,us,fs,hs,va))?!1:(xa.crossVectors(tr,er),e=[xa.x,xa.y,xa.z],tc(e,us,fs,hs,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ri=[new D,new D,new D,new D,new D,new D,new D,new D],si=new D,ga=new rs,us=new D,fs=new D,hs=new D,tr=new D,er=new D,br=new D,mo=new D,va=new D,xa=new D,wr=new D;function tc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){wr.fromArray(r,s);const a=i.x*Math.abs(wr.x)+i.y*Math.abs(wr.y)+i.z*Math.abs(wr.z),l=t.dot(wr),c=e.dot(wr),u=n.dot(wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Fg=new rs,_o=new D,ec=new D;class ss{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);const e=_o.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(_o,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(ec)),this.expandByPoint(_o.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new D,nc=new D,Ma=new D,nr=new D,ic=new D,ya=new D,rc=new D;class Vl{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){nc.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(nc);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ma),a=nr.dot(this.direction),l=-nr.dot(Ma),c=nr.lengthSq(),u=Math.abs(1-o*o);let d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){const g=1/u;d*=g,h*=g,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(nc).addScaledVector(Ma,h),f}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const n=Pi.dot(this.direction),i=Pi.dot(Pi)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,i,s){ic.subVectors(e,t),ya.subVectors(n,t),rc.crossVectors(ic,ya);let o=this.direction.dot(rc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,t);const l=a*this.direction.dot(ya.crossVectors(nr,ya));if(l<0)return null;const c=a*this.direction.dot(ic.cross(nr));if(c<0||l+c>o)return null;const u=-a*nr.dot(rc);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,i,s,o,a,l,c,u,d,h,f,p,g,_){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,d,h,f,p,g,_)}set(t,e,n,i,s,o,a,l,c,u,d,h,f,p,g,_){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=p,m[11]=g,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ds.setFromMatrixColumn(t,0).length(),s=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const h=o*u,f=o*d,p=a*u,g=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-g*c,e[9]=-a*l,e[2]=g-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*u,f=l*d,p=c*u,g=c*d;e[0]=h+g*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=g+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*u,f=l*d,p=c*u,g=c*d;e[0]=h-g*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=g-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*u,f=o*d,p=a*u,g=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+g,e[1]=l*d,e[5]=g*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*u,e[4]=g-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-g*d}else if(t.order==="XZY"){const h=o*l,f=o*c,p=a*l,g=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+g,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=g*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Og,t,Bg)}lookAt(t,e,n){const i=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ir.crossVectors(n,Un),ir.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ir.crossVectors(n,Un)),ir.normalize(),Sa.crossVectors(Un,ir),i[0]=ir.x,i[4]=Sa.x,i[8]=Un.x,i[1]=ir.y,i[5]=Sa.y,i[9]=Un.y,i[2]=ir.z,i[6]=Sa.z,i[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],g=n[6],_=n[10],m=n[14],y=n[3],S=n[7],v=n[11],R=n[15],A=i[0],T=i[4],b=i[8],M=i[12],x=i[1],P=i[5],N=i[9],z=i[13],H=i[2],q=i[6],$=i[10],W=i[14],G=i[3],st=i[7],I=i[11],ht=i[15];return s[0]=o*A+a*x+l*H+c*G,s[4]=o*T+a*P+l*q+c*st,s[8]=o*b+a*N+l*$+c*I,s[12]=o*M+a*z+l*W+c*ht,s[1]=u*A+d*x+h*H+f*G,s[5]=u*T+d*P+h*q+f*st,s[9]=u*b+d*N+h*$+f*I,s[13]=u*M+d*z+h*W+f*ht,s[2]=p*A+g*x+_*H+m*G,s[6]=p*T+g*P+_*q+m*st,s[10]=p*b+g*N+_*$+m*I,s[14]=p*M+g*z+_*W+m*ht,s[3]=y*A+S*x+v*H+R*G,s[7]=y*T+S*P+v*q+R*st,s[11]=y*b+S*N+v*$+R*I,s[15]=y*M+S*z+v*W+R*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],g=t[7],_=t[11],m=t[15];return p*(+s*l*d-i*c*d-s*a*h+n*c*h+i*a*f-n*l*f)+g*(+e*l*f-e*c*h+s*o*h-i*o*f+i*c*u-s*l*u)+_*(+e*c*d-e*a*f-s*o*d+n*o*f+s*a*u-n*c*u)+m*(-i*a*u-e*l*d+e*a*h+i*o*d-n*o*h+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],g=t[13],_=t[14],m=t[15],y=d*_*c-g*h*c+g*l*f-a*_*f-d*l*m+a*h*m,S=p*h*c-u*_*c-p*l*f+o*_*f+u*l*m-o*h*m,v=u*g*c-p*d*c+p*a*f-o*g*f-u*a*m+o*d*m,R=p*d*l-u*g*l-p*a*h+o*g*h+u*a*_-o*d*_,A=e*y+n*S+i*v+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(g*h*s-d*_*s-g*i*f+n*_*f+d*i*m-n*h*m)*T,t[2]=(a*_*s-g*l*s+g*i*c-n*_*c-a*i*m+n*l*m)*T,t[3]=(d*l*s-a*h*s-d*i*c+n*h*c+a*i*f-n*l*f)*T,t[4]=S*T,t[5]=(u*_*s-p*h*s+p*i*f-e*_*f-u*i*m+e*h*m)*T,t[6]=(p*l*s-o*_*s-p*i*c+e*_*c+o*i*m-e*l*m)*T,t[7]=(o*h*s-u*l*s+u*i*c-e*h*c-o*i*f+e*l*f)*T,t[8]=v*T,t[9]=(p*d*s-u*g*s-p*n*f+e*g*f+u*n*m-e*d*m)*T,t[10]=(o*g*s-p*a*s+p*n*c-e*g*c-o*n*m+e*a*m)*T,t[11]=(u*a*s-o*d*s-u*n*c+e*d*c+o*n*f-e*a*f)*T,t[12]=R*T,t[13]=(u*g*i-p*d*i+p*n*h-e*g*h-u*n*_+e*d*_)*T,t[14]=(p*a*i-o*g*i-p*n*l+e*g*l+o*n*_-e*a*_)*T,t[15]=(o*d*i-u*a*i+u*n*l-e*d*l-o*n*h+e*a*h)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,g=o*u,_=o*d,m=a*d,y=l*c,S=l*u,v=l*d,R=n.x,A=n.y,T=n.z;return i[0]=(1-(g+m))*R,i[1]=(f+v)*R,i[2]=(p-S)*R,i[3]=0,i[4]=(f-v)*A,i[5]=(1-(h+m))*A,i[6]=(_+y)*A,i[7]=0,i[8]=(p+S)*T,i[9]=(_-y)*T,i[10]=(1-(h+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ds.set(i[0],i[1],i[2]).length();const o=ds.set(i[4],i[5],i[6]).length(),a=ds.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],oi.copy(this);const c=1/s,u=1/o,d=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,e.setFromRotationMatrix(oi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Vi){const l=this.elements,c=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i);let f,p;if(a===Vi)f=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Tl)f=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Vi){const l=this.elements,c=1/(e-t),u=1/(n-i),d=1/(o-s),h=(e+t)*c,f=(n+i)*u;let p,g;if(a===Vi)p=(o+s)*d,g=-2*d;else if(a===Tl)p=s*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ds=new D,oi=new fe,Og=new D(0,0,0),Bg=new D(1,1,1),ir=new D,Sa=new D,Un=new D,yh=new fe,Sh=new ha;class wi{constructor(t=0,e=0,n=0,i=wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-en(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wi.DEFAULT_ORDER="XYZ";class bf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zg=0;const Eh=new D,ps=new ha,Di=new fe,Ea=new D,go=new D,kg=new D,Hg=new ha,Th=new D(1,0,0),bh=new D(0,1,0),wh=new D(0,0,1),Ah={type:"added"},Vg={type:"removed"},ms={type:"childadded",child:null},sc={type:"childremoved",child:null};class Ve extends co{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new D,e=new wi,n=new ha,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new Qt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(bh,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(bh,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(go,Ea,this.up):Di.lookAt(Ea,go,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),ps.setFromRotationMatrix(Di),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ah),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vg),sc.child=t,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ah),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ve.DEFAULT_UP=new D(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ai=new D,Li=new D,oc=new D,Ii=new D,_s=new D,gs=new D,Ch=new D,ac=new D,lc=new D,cc=new D,uc=new ve,fc=new ve,hc=new ve;class Qn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ai.subVectors(t,e),i.cross(ai);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ai.subVectors(i,e),Li.subVectors(n,e),oc.subVectors(t,e);const o=ai.dot(ai),a=ai.dot(Li),l=ai.dot(oc),c=Li.dot(Li),u=Li.dot(oc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return uc.setScalar(0),fc.setScalar(0),hc.setScalar(0),uc.fromBufferAttribute(t,e),fc.fromBufferAttribute(t,n),hc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(uc,s.x),o.addScaledVector(fc,s.y),o.addScaledVector(hc,s.z),o}static isFrontFacing(t,e,n,i){return ai.subVectors(n,e),Li.subVectors(t,e),ai.cross(Li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ai.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Qn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;_s.subVectors(i,n),gs.subVectors(s,n),ac.subVectors(t,n);const l=_s.dot(ac),c=gs.dot(ac);if(l<=0&&c<=0)return e.copy(n);lc.subVectors(t,i);const u=_s.dot(lc),d=gs.dot(lc);if(u>=0&&d<=u)return e.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(_s,o);cc.subVectors(t,s);const f=_s.dot(cc),p=gs.dot(cc);if(p>=0&&f<=p)return e.copy(s);const g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(gs,a);const _=u*p-f*d;if(_<=0&&d-u>=0&&f-p>=0)return Ch.subVectors(s,i),a=(d-u)/(d-u+(f-p)),e.copy(i).addScaledVector(Ch,a);const m=1/(_+g+h);return o=g*m,a=h*m,e.copy(n).addScaledVector(_s,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function dc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=Tf(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=dc(o,s,t+1/3),this.g=dc(o,s,t),this.b=dc(o,s,t-1/3)}return le.toWorkingColorSpace(this,i),this}setStyle(t,e=Mn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){const n=Np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return le.fromWorkingColorSpace(on.copy(this),t),Math.round(en(on.r*255,0,255))*65536+Math.round(en(on.g*255,0,255))*256+Math.round(en(on.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(on.copy(this),e);const n=on.r,i=on.g,s=on.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Mn){le.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,i=on.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+e,rr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rr),t.getHSL(Ta);const n=ko(rr.h,Ta.h,e),i=ko(rr.s,Ta.s,e),s=ko(rr.l,Ta.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Vt;Vt.NAMES=Np;let Gg=0;class Er extends co{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Yi(),this.name="",this.blending=Os,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(n.blending=this.blending),this.side!==xr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zc&&(n.blendSrc=this.blendSrc),this.blendDst!==Jc&&(n.blendDst=this.blendDst),this.blendEquation!==zr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class da extends Er{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ze=new D,ba=new zt;class wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=El,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==El&&(t.usage=this.usage),t}}class Fp extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Op extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Oe extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wg=0;const $n=new fe,pc=new Ve,vs=new D,Nn=new rs,vo=new rs,$e=new D;class tn extends co{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lp(t)?Op:Fp)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];vo.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Nn.min,vo.min),Nn.expandByPoint($e),$e.addVectors(Nn.max,vo.max),Nn.expandByPoint($e)):(Nn.expandByPoint(vo.min),Nn.expandByPoint(vo.max))}Nn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)$e.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared($e));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$e.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(t,c),$e.add(vs)),i=Math.max(i,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<n.count;b++)a[b]=new D,l[b]=new D;const c=new D,u=new D,d=new D,h=new zt,f=new zt,p=new zt,g=new D,_=new D;function m(b,M,x){c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,x),h.fromBufferAttribute(s,b),f.fromBufferAttribute(s,M),p.fromBufferAttribute(s,x),u.sub(c),d.sub(c),f.sub(h),p.sub(h);const P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(g.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(P),_.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(P),a[b].add(g),a[M].add(g),a[x].add(g),l[b].add(_),l[M].add(_),l[x].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let b=0,M=y.length;b<M;++b){const x=y[b],P=x.start,N=x.count;for(let z=P,H=P+N;z<H;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new D,v=new D,R=new D,A=new D;function T(b){R.fromBufferAttribute(i,b),A.copy(R);const M=a[b];S.copy(M),S.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(A,M);const P=v.dot(l[b])<0?-1:1;o.setXYZW(b,S.x,S.y,S.z,P)}for(let b=0,M=y.length;b<M;++b){const x=y[b],P=x.start,N=x.count;for(let z=P,H=P+N;z<H;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const i=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,d=new D;if(t)for(let h=0,f=t.count;h<f;h+=3){const p=t.getX(h+0),g=t.getX(h+1),_=t.getX(h+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let f=0,p=0;for(let g=0,_=l.length;g<_;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let m=0;m<u;m++)h[p++]=c[f++]}return new wn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rh=new fe,Ar=new Vl,wa=new ss,Ph=new D,Aa=new D,Ca=new D,Ra=new D,mc=new D,Pa=new D,Dh=new D,Da=new D;class Ae extends Ve{constructor(t=new tn,e=new da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Pa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(mc.fromBufferAttribute(d,t),o?Pa.addScaledVector(mc,u):Pa.addScaledVector(mc.sub(e),u))}e.add(Pa)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),Ar.copy(t.ray).recast(t.near),!(wa.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(wa,Ph)===null||Ar.origin.distanceToSquared(Ph)>(t.far-t.near)**2))&&(Rh.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){const _=h[p],m=o[_.materialIndex],y=Math.max(_.start,f.start),S=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let v=y,R=S;v<R;v+=3){const A=a.getX(v),T=a.getX(v+1),b=a.getX(v+2);i=La(this,m,t,n,c,u,d,A,T,b),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let _=p,m=g;_<m;_+=3){const y=a.getX(_),S=a.getX(_+1),v=a.getX(_+2);i=La(this,o,t,n,c,u,d,y,S,v),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=h.length;p<g;p++){const _=h[p],m=o[_.materialIndex],y=Math.max(_.start,f.start),S=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let v=y,R=S;v<R;v+=3){const A=v,T=v+1,b=v+2;i=La(this,m,t,n,c,u,d,A,T,b),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let _=p,m=g;_<m;_+=3){const y=_,S=_+1,v=_+2;i=La(this,o,t,n,c,u,d,y,S,v),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}}}function Xg(r,t,e,n,i,s,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===xr,a),l===null)return null;Da.copy(a),Da.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Da);return c<e.near||c>e.far?null:{distance:c,point:Da.clone(),object:r}}function La(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Aa),r.getVertexPosition(l,Ca),r.getVertexPosition(c,Ra);const u=Xg(r,t,e,n,Aa,Ca,Ra,Dh);if(u){const d=new D;Qn.getBarycoord(Dh,Aa,Ca,Ra,d),i&&(u.uv=Qn.getInterpolatedAttribute(i,a,l,c,d,new zt)),s&&(u.uv1=Qn.getInterpolatedAttribute(s,a,l,c,d,new zt)),o&&(u.normal=Qn.getInterpolatedAttribute(o,a,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new D,materialIndex:0};Qn.getNormal(Aa,Ca,Ra,h.normal),u.face=h,u.barycoord=d}return u}class pa extends tn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function p(g,_,m,y,S,v,R,A,T,b,M){const x=v/T,P=R/b,N=v/2,z=R/2,H=A/2,q=T+1,$=b+1;let W=0,G=0;const st=new D;for(let I=0;I<$;I++){const ht=I*P-z;for(let Lt=0;Lt<q;Lt++){const lt=Lt*x-N;st[g]=lt*y,st[_]=ht*S,st[m]=H,c.push(st.x,st.y,st.z),st[g]=0,st[_]=0,st[m]=A>0?1:-1,u.push(st.x,st.y,st.z),d.push(Lt/T),d.push(1-I/b),W+=1}}for(let I=0;I<b;I++)for(let ht=0;ht<T;ht++){const Lt=h+ht+q*I,lt=h+ht+q*(I+1),B=h+(ht+1)+q*(I+1),Z=h+(ht+1)+q*I;l.push(Lt,lt,Z),l.push(lt,B,Z),G+=6}a.addGroup(f,G,M),f+=G,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function _n(r){const t={};for(let e=0;e<r.length;e++){const n=Qs(r[e]);for(const i in n)t[i]=n[i]}return t}function Yg(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Bp(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const na={clone:Qs,merge:_n};var qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends Er{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zp extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new D,Lh=new zt,Ih=new zt;class zn extends zp{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,e){return this.getViewBounds(t,Lh,Ih),e.subVectors(Ih,Lh)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xs=-90,Ms=1;class jg extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new zn(xs,Ms,t,e);i.layers=this.layers,this.add(i);const s=new zn(xs,Ms,t,e);s.layers=this.layers,this.add(s);const o=new zn(xs,Ms,t,e);o.layers=this.layers,this.add(o);const a=new zn(xs,Ms,t,e);a.layers=this.layers,this.add(a);const l=new zn(xs,Ms,t,e);l.layers=this.layers,this.add(l);const c=new zn(xs,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class kp extends rn{constructor(t,e,n,i,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:js,super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kg extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new kp(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pa(5,5,5),s=new Je({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Wi});s.uniforms.tEquirect.value=e;const o=new Ae(i,s),a=e.minFilter;return e.minFilter===Vr&&(e.minFilter=xi),new jg(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const _c=new D,Zg=new D,Jg=new Qt;class Bi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=_c.subVectors(n,e).cross(Zg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_c),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Jg.getNormalMatrix(t),i=this.coplanarPoint(_c).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cr=new ss,Ia=new D;class wf{constructor(t=new Bi,e=new Bi,n=new Bi,i=new Bi,s=new Bi,o=new Bi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vi){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],d=i[6],h=i[7],f=i[8],p=i[9],g=i[10],_=i[11],m=i[12],y=i[13],S=i[14],v=i[15];if(n[0].setComponents(l-s,h-c,_-f,v-m).normalize(),n[1].setComponents(l+s,h+c,_+f,v+m).normalize(),n[2].setComponents(l+o,h+u,_+p,v+y).normalize(),n[3].setComponents(l-o,h-u,_-p,v-y).normalize(),n[4].setComponents(l-a,h-d,_-g,v-S).normalize(),e===Vi)n[5].setComponents(l+a,h+d,_+g,v+S).normalize();else if(e===Tl)n[5].setComponents(a,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){return Cr.center.set(0,0,0),Cr.radius=.7071067811865476,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ia.x=i.normal.x>0?t.max.x:t.min.x,Ia.y=i.normal.y>0?t.max.y:t.min.y,Ia.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hp(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Qg(r){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const u=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){const p=d[h],g=d[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++h,d[h]=g)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){const g=d[f];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class Gl extends tn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],g=[],_=[];for(let m=0;m<u;m++){const y=m*h-o;for(let S=0;S<c;S++){const v=S*d-s;p.push(v,-y,0),g.push(0,0,1),_.push(S/a),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const S=y+c*m,v=y+c*(m+1),R=y+1+c*(m+1),A=y+1+c*m;f.push(S,v,A),f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.width,t.height,t.widthSegments,t.heightSegments)}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,T0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,J0=`struct PhysicalMaterial {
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
}`,Q0=`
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,_v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sv=`#ifdef USE_NORMALMAP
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
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bv=`float getShadowMask() {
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
}`,zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,hx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,vx=`#define MATCAP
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
}`,xx=`#define NORMAL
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
}`,Mx=`#define NORMAL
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
}`,yx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,bx=`#define TOON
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
}`,wx=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Px=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:r0,alphatest_pars_fragment:s0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:u0,beginnormal_vertex:f0,bsdfs:h0,iridescence_fragment:d0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:v0,color_fragment:x0,color_pars_fragment:M0,color_pars_vertex:y0,color_vertex:S0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:b0,displacementmap_pars_vertex:w0,displacementmap_vertex:A0,emissivemap_fragment:C0,emissivemap_pars_fragment:R0,colorspace_fragment:P0,colorspace_pars_fragment:D0,envmap_fragment:L0,envmap_common_pars_fragment:I0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:Y0,envmap_vertex:F0,fog_vertex:O0,fog_pars_vertex:B0,fog_fragment:z0,fog_pars_fragment:k0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:V0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:W0,lights_pars_begin:X0,lights_toon_fragment:q0,lights_toon_pars_fragment:$0,lights_phong_fragment:j0,lights_phong_pars_fragment:K0,lights_physical_fragment:Z0,lights_physical_pars_fragment:J0,lights_fragment_begin:Q0,lights_fragment_maps:tv,lights_fragment_end:ev,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:sv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:fv,morphinstance_vertex:hv,morphcolor_vertex:dv,morphnormal_vertex:pv,morphtarget_pars_vertex:mv,morphtarget_vertex:_v,normal_fragment_begin:gv,normal_fragment_maps:vv,normal_pars_fragment:xv,normal_pars_vertex:Mv,normal_vertex:yv,normalmap_pars_fragment:Sv,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:bv,iridescence_pars_fragment:wv,opaque_fragment:Av,packing:Cv,premultiplied_alpha_fragment:Rv,project_vertex:Pv,dithering_fragment:Dv,dithering_pars_fragment:Lv,roughnessmap_fragment:Iv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:Fv,shadowmap_vertex:Ov,shadowmask_pars_fragment:Bv,skinbase_vertex:zv,skinning_pars_vertex:kv,skinning_vertex:Hv,skinnormal_vertex:Vv,specularmap_fragment:Gv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:Yv,transmission_fragment:qv,transmission_pars_fragment:$v,uv_pars_fragment:jv,uv_pars_vertex:Kv,uv_vertex:Zv,worldpos_vertex:Jv,background_vert:Qv,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:rx,depth_vert:sx,depth_frag:ox,distanceRGBA_vert:ax,distanceRGBA_frag:lx,equirect_vert:cx,equirect_frag:ux,linedashed_vert:fx,linedashed_frag:hx,meshbasic_vert:dx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:_x,meshmatcap_vert:gx,meshmatcap_frag:vx,meshnormal_vert:xx,meshnormal_frag:Mx,meshphong_vert:yx,meshphong_frag:Sx,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:bx,meshtoon_frag:wx,points_vert:Ax,points_frag:Cx,shadow_vert:Rx,shadow_frag:Px,sprite_vert:Dx,sprite_frag:Lx},Ct={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},gi={basic:{uniforms:_n([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:_n([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:_n([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:_n([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:_n([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:_n([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:_n([Ct.points,Ct.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:_n([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:_n([Ct.common,Ct.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:_n([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:_n([Ct.sprite,Ct.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:_n([Ct.common,Ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:_n([Ct.lights,Ct.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};gi.physical={uniforms:_n([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Ua={r:0,b:0,g:0},Rr=new wi,Ix=new fe;function Ux(r,t,e,n,i,s,o){const a=new Vt(0);let l=s===!0?0:1,c,u,d=null,h=0,f=null;function p(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function g(y){let S=!1;const v=p(y);v===null?m(a,l):v&&v.isColor&&(m(v,1),S=!0);const R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(y,S){const v=p(S);v&&(v.isCubeTexture||v.mapping===kl)?(u===void 0&&(u=new Ae(new pa(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Qs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Rr.copy(S.backgroundRotation),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(Rr)),u.material.toneMapped=le.getTransfer(v.colorSpace)!==_e,(d!==v||h!==v.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,d=v,h=v.version,f=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ae(new Gl(2,2),new Je({name:"BackgroundMaterial",uniforms:Qs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=le.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,S){y.getRGB(Ua,Bp(r)),n.buffers.color.setClear(Ua.r,Ua.g,Ua.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:g,addToRenderList:_}}function Nx(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null);let s=i,o=!1;function a(x,P,N,z,H){let q=!1;const $=d(z,N,P);s!==$&&(s=$,c(s.object)),q=f(x,z,N,H),q&&p(x,z,N,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(x,P,N,z),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(x){return r.bindVertexArray(x)}function u(x){return r.deleteVertexArray(x)}function d(x,P,N){const z=N.wireframe===!0;let H=n[x.id];H===void 0&&(H={},n[x.id]=H);let q=H[P.id];q===void 0&&(q={},H[P.id]=q);let $=q[z];return $===void 0&&($=h(l()),q[z]=$),$}function h(x){const P=[],N=[],z=[];for(let H=0;H<e;H++)P[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:z,object:x,attributes:{},index:null}}function f(x,P,N,z){const H=s.attributes,q=P.attributes;let $=0;const W=N.getAttributes();for(const G in W)if(W[G].location>=0){const I=H[G];let ht=q[G];if(ht===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor)),I===void 0||I.attribute!==ht||ht&&I.data!==ht.data)return!0;$++}return s.attributesNum!==$||s.index!==z}function p(x,P,N,z){const H={},q=P.attributes;let $=0;const W=N.getAttributes();for(const G in W)if(W[G].location>=0){let I=q[G];I===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(I=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(I=x.instanceColor));const ht={};ht.attribute=I,I&&I.data&&(ht.data=I.data),H[G]=ht,$++}s.attributes=H,s.attributesNum=$,s.index=z}function g(){const x=s.newAttributes;for(let P=0,N=x.length;P<N;P++)x[P]=0}function _(x){m(x,0)}function m(x,P){const N=s.newAttributes,z=s.enabledAttributes,H=s.attributeDivisors;N[x]=1,z[x]===0&&(r.enableVertexAttribArray(x),z[x]=1),H[x]!==P&&(r.vertexAttribDivisor(x,P),H[x]=P)}function y(){const x=s.newAttributes,P=s.enabledAttributes;for(let N=0,z=P.length;N<z;N++)P[N]!==x[N]&&(r.disableVertexAttribArray(N),P[N]=0)}function S(x,P,N,z,H,q,$){$===!0?r.vertexAttribIPointer(x,P,N,H,q):r.vertexAttribPointer(x,P,N,z,H,q)}function v(x,P,N,z){g();const H=z.attributes,q=N.getAttributes(),$=P.defaultAttributeValues;for(const W in q){const G=q[W];if(G.location>=0){let st=H[W];if(st===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(st=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(st=x.instanceColor)),st!==void 0){const I=st.normalized,ht=st.itemSize,Lt=t.get(st);if(Lt===void 0)continue;const lt=Lt.buffer,B=Lt.type,Z=Lt.bytesPerElement,ot=B===r.INT||B===r.UNSIGNED_INT||st.gpuType===gf;if(st.isInterleavedBufferAttribute){const it=st.data,yt=it.stride,vt=st.offset;if(it.isInstancedInterleavedBuffer){for(let Nt=0;Nt<G.locationSize;Nt++)m(G.location+Nt,it.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Nt=0;Nt<G.locationSize;Nt++)_(G.location+Nt);r.bindBuffer(r.ARRAY_BUFFER,lt);for(let Nt=0;Nt<G.locationSize;Nt++)S(G.location+Nt,ht/G.locationSize,B,I,yt*Z,(vt+ht/G.locationSize*Nt)*Z,ot)}else{if(st.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)m(G.location+it,st.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let it=0;it<G.locationSize;it++)_(G.location+it);r.bindBuffer(r.ARRAY_BUFFER,lt);for(let it=0;it<G.locationSize;it++)S(G.location+it,ht/G.locationSize,B,I,ht*Z,ht/G.locationSize*it*Z,ot)}}else if($!==void 0){const I=$[W];if(I!==void 0)switch(I.length){case 2:r.vertexAttrib2fv(G.location,I);break;case 3:r.vertexAttrib3fv(G.location,I);break;case 4:r.vertexAttrib4fv(G.location,I);break;default:r.vertexAttrib1fv(G.location,I)}}}}y()}function R(){b();for(const x in n){const P=n[x];for(const N in P){const z=P[N];for(const H in z)u(z[H].object),delete z[H];delete P[N]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const N in P){const z=P[N];for(const H in z)u(z[H].object),delete z[H];delete P[N]}delete n[x.id]}function T(x){for(const P in n){const N=n[P];if(N[x.id]===void 0)continue;const z=N[x.id];for(const H in z)u(z[H].object),delete z[H];delete N[x.id]}}function b(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:b,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:_,disableUnusedAttributes:y}}function Fx(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(r.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let p=0;p<d;p++)f+=u[p];e.update(f,n,1)}function l(c,u,d,h){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],h[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g]*h[g];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ox(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==hi&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const b=T===Xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ji&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Mi&&!b)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),_=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:R,maxSamples:A}}function Bx(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Bi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){const p=d.clippingPlanes,g=d.clipIntersection,_=d.clipShadows,m=r.get(d);if(!i||p===null||p.length===0||s&&!_)s?u(null):c();else{const y=s?0:n,S=y*4;let v=m.clippingState||null;l.value=v,v=u(p,h,S,f);for(let R=0;R!==S;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){const g=d!==null?d.length:0;let _=null;if(g!==0){if(_=l.value,p!==!0||_===null){const m=f+g*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(_===null||_.length<m)&&(_=new Float32Array(m));for(let S=0,v=f;S!==g;++S,v+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(_,v),_[v+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,_}}function zx(r){let t=new WeakMap;function e(o,a){return a===ou?o.mapping=js:a===au&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ou||a===au)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Kg(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Wl extends zp{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Is=4,Uh=[.125,.215,.35,.446,.526,.582],kr=20,gc=new Wl,Nh=new Vt;let vc=null,xc=0,Mc=0,yc=!1;const Nr=(1+Math.sqrt(5))/2,ys=1/Nr,Fh=[new D(-Nr,ys,0),new D(Nr,ys,0),new D(-ys,0,Nr),new D(ys,0,Nr),new D(0,Nr,-ys),new D(0,Nr,ys),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Oh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){vc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vc,xc,Mc),this._renderer.xr.enabled=yc,t.scissorTest=!1,Na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Xi,format:hi,colorSpace:lo,depthBuffer:!1},i=Bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kx(s)),this._blurMaterial=Hx(s,t,e)}return i}_compileMaterial(t){const e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,gc)}_sceneToCubeUV(t,e,n,i){const a=new zn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Nh),u.toneMapping=mr,u.autoClear=!1;const f=new da({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),p=new Ae(new pa,f);let g=!1;const _=t.background;_?_.isColor&&(f.color.copy(_),t.background=null,g=!0):(f.color.copy(Nh),g=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const S=this._cubeSize;Na(i,y*S,m>2?S:0,S,S),u.setRenderTarget(i),g&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===js||t.mapping===Ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Na(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,gc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Fh[(i-s-1)%Fh.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ae(this._lodPlanes[i],c),h=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*kr-1),g=s/p,_=isFinite(s)?1+Math.floor(u*g):kr;_>kr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${kr}`);const m=[];let y=0;for(let T=0;T<kr;++T){const b=T/g,M=Math.exp(-b*b/2);m.push(M),T===0?y+=M:T<_&&(y+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;h.envMap.value=t.texture,h.samples.value=_,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:S}=this;h.dTheta.value=p,h.mipInt.value=S-n;const v=this._sizeLods[i],R=3*v*(i>S-Is?i-S+Is:0),A=4*(this._cubeSize-v);Na(e,R,A,3*v,2*v),l.setRenderTarget(e),l.render(d,gc)}}function kx(r){const t=[],e=[],n=[];let i=r;const s=r-Is+1+Uh.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Is?l=Uh[o-r+Is-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,p=6,g=3,_=2,m=1,y=new Float32Array(g*p*f),S=new Float32Array(_*p*f),v=new Float32Array(m*p*f);for(let A=0;A<f;A++){const T=A%3*2/3-1,b=A>2?0:-1,M=[T,b,0,T+2/3,b,0,T+2/3,b+1,0,T,b,0,T+2/3,b+1,0,T,b+1,0];y.set(M,g*p*A),S.set(h,_*p*A);const x=[A,A,A,A,A,A];v.set(x,m*p*A)}const R=new tn;R.setAttribute("position",new wn(y,g)),R.setAttribute("uv",new wn(S,_)),R.setAttribute("faceIndex",new wn(v,m)),t.push(R),i>Is&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bh(r,t,e){const n=new di(r,t,e);return n.texture.mapping=kl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Na(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Hx(r,t,e){const n=new Float32Array(kr),i=new D(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Af(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function zh(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Af(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function kh(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Af(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Af(){return`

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
	`}function Vx(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ou||l===au,u=l===js||l===Ks;if(c||u){let d=t.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Oh(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Oh(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gx(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Po("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Wx(r,t,e,n){const i={},s=new WeakMap;function o(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const p in h.attributes)t.remove(h.attributes[p]);for(const p in h.morphAttributes){const g=h.morphAttributes[p];for(let _=0,m=g.length;_<m;_++)t.remove(g[_])}h.removeEventListener("dispose",o),delete i[h.id];const f=s.get(h);f&&(t.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(d){const h=d.attributes;for(const p in h)t.update(h[p],r.ARRAY_BUFFER);const f=d.morphAttributes;for(const p in f){const g=f[p];for(let _=0,m=g.length;_<m;_++)t.update(g[_],r.ARRAY_BUFFER)}}function c(d){const h=[],f=d.index,p=d.attributes.position;let g=0;if(f!==null){const y=f.array;g=f.version;for(let S=0,v=y.length;S<v;S+=3){const R=y[S+0],A=y[S+1],T=y[S+2];h.push(R,A,A,T,T,R)}}else if(p!==void 0){const y=p.array;g=p.version;for(let S=0,v=y.length/3-1;S<v;S+=3){const R=S+0,A=S+1,T=S+2;h.push(R,A,A,T,T,R)}}else return;const _=new(Lp(h)?Op:Fp)(h,1);_.version=g;const m=s.get(d);m&&t.remove(m),s.set(d,_)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Xx(r,t,e){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){r.drawElements(n,f,s,h*o),e.update(f,n,1)}function c(h,f,p){p!==0&&(r.drawElementsInstanced(n,f,s,h*o,p),e.update(f,n,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];e.update(_,n,1)}function d(h,f,p,g){if(p===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<h.length;m++)c(h[m]/o,f[m],g[m]);else{_.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,g,0,p);let m=0;for(let y=0;y<p;y++)m+=f[y]*g[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Yx(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qx(r,t,e){const n=new WeakMap,i=new ve;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let x=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let R=a.attributes.position.count*v,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const T=new Float32Array(R*A*4*d),b=new Up(T,R,A,d);b.type=Mi,b.needsUpdate=!0;const M=v*4;for(let P=0;P<d;P++){const N=m[P],z=y[P],H=S[P],q=R*A*4*P;for(let $=0;$<N.count;$++){const W=$*M;p===!0&&(i.fromBufferAttribute(N,$),T[q+W+0]=i.x,T[q+W+1]=i.y,T[q+W+2]=i.z,T[q+W+3]=0),g===!0&&(i.fromBufferAttribute(z,$),T[q+W+4]=i.x,T[q+W+5]=i.y,T[q+W+6]=i.z,T[q+W+7]=0),_===!0&&(i.fromBufferAttribute(H,$),T[q+W+8]=i.x,T[q+W+9]=i.y,T[q+W+10]=i.z,T[q+W+11]=H.itemSize===4?i.w:1)}}h={count:d,texture:b,size:new zt(R,A)},n.set(a,h),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function $x(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class Vp extends rn{constructor(t,e,n,i,s,o,a,l,c,u=zs){if(u!==zs&&u!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===zs&&(n=Jr),n===void 0&&u===Js&&(n=Zs),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Wn,this.minFilter=l!==void 0?l:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gp=new rn,Hh=new Vp(1,1),Wp=new Up,Xp=new Ng,Yp=new kp,Vh=[],Gh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),Yh=new Float32Array(4);function uo(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Vh[i];if(s===void 0&&(s=new Float32Array(i),Vh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ye(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function qe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Xl(r,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function jx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Kx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2fv(this.addr,t),qe(e,t)}}function Zx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;r.uniform3fv(this.addr,t),qe(e,t)}}function Jx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4fv(this.addr,t),qe(e,t)}}function Qx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Yh.set(n),r.uniformMatrix2fv(this.addr,!1,Yh),qe(e,n)}}function tM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Xh.set(n),r.uniformMatrix3fv(this.addr,!1,Xh),qe(e,n)}}function eM(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,n))return;Wh.set(n),r.uniformMatrix4fv(this.addr,!1,Wh),qe(e,n)}}function nM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function iM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2iv(this.addr,t),qe(e,t)}}function rM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;r.uniform3iv(this.addr,t),qe(e,t)}}function sM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4iv(this.addr,t),qe(e,t)}}function oM(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function aM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;r.uniform2uiv(this.addr,t),qe(e,t)}}function lM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;r.uniform3uiv(this.addr,t),qe(e,t)}}function cM(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;r.uniform4uiv(this.addr,t),qe(e,t)}}function uM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Hh.compareFunction=Dp,s=Hh):s=Gp,e.setTexture2D(t||s,i)}function fM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Xp,i)}function hM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Yp,i)}function dM(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Wp,i)}function pM(r){switch(r){case 5126:return jx;case 35664:return Kx;case 35665:return Zx;case 35666:return Jx;case 35674:return Qx;case 35675:return tM;case 35676:return eM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return sM;case 5125:return oM;case 36294:return aM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return dM}}function mM(r,t){r.uniform1fv(this.addr,t)}function _M(r,t){const e=uo(t,this.size,2);r.uniform2fv(this.addr,e)}function gM(r,t){const e=uo(t,this.size,3);r.uniform3fv(this.addr,e)}function vM(r,t){const e=uo(t,this.size,4);r.uniform4fv(this.addr,e)}function xM(r,t){const e=uo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function MM(r,t){const e=uo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function yM(r,t){const e=uo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function SM(r,t){r.uniform1iv(this.addr,t)}function EM(r,t){r.uniform2iv(this.addr,t)}function TM(r,t){r.uniform3iv(this.addr,t)}function bM(r,t){r.uniform4iv(this.addr,t)}function wM(r,t){r.uniform1uiv(this.addr,t)}function AM(r,t){r.uniform2uiv(this.addr,t)}function CM(r,t){r.uniform3uiv(this.addr,t)}function RM(r,t){r.uniform4uiv(this.addr,t)}function PM(r,t,e){const n=this.cache,i=t.length,s=Xl(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Gp,s[o])}function DM(r,t,e){const n=this.cache,i=t.length,s=Xl(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Xp,s[o])}function LM(r,t,e){const n=this.cache,i=t.length,s=Xl(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Yp,s[o])}function IM(r,t,e){const n=this.cache,i=t.length,s=Xl(e,i);Ye(n,s)||(r.uniform1iv(this.addr,s),qe(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Wp,s[o])}function UM(r){switch(r){case 5126:return mM;case 35664:return _M;case 35665:return gM;case 35666:return vM;case 35674:return xM;case 35675:return MM;case 35676:return yM;case 5124:case 35670:return SM;case 35667:case 35671:return EM;case 35668:case 35672:return TM;case 35669:case 35673:return bM;case 5125:return wM;case 36294:return AM;case 36295:return CM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return IM}}class NM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pM(e.type)}}class FM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=UM(e.type)}}class OM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Sc=/(\w+)(\])?(\[|\.)?/g;function qh(r,t){r.seq.push(t),r.map[t.id]=t}function BM(r,t,e){const n=r.name,i=n.length;for(Sc.lastIndex=0;;){const s=Sc.exec(n),o=Sc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){qh(e,c===void 0?new NM(a,r,t):new FM(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new OM(a),qh(e,d)),e=d}}}class hl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);BM(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function $h(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const zM=37297;let kM=0;function HM(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const jh=new Qt;function VM(r){le._getMatrix(jh,le.workingColorSpace,r);const t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(r)){case Hl:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Kh(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+HM(r.getShaderSource(t),o)}else return i}function GM(r,t){const e=VM(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function WM(r,t){let e;switch(t){case mp:e="Linear";break;case _p:e="Reinhard";break;case gp:e="Cineon";break;case _f:e="ACESFilmic";break;case vp:e="AgX";break;case xp:e="Neutral";break;case Q_:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fa=new D;function XM(){le.getLuminanceCoefficients(Fa);const r=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function qM(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $M(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Do(r){return r!==""}function Zh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(r){return r.replace(jM,ZM)}const KM=new Map;function ZM(r,t){let e=te[t];if(e===void 0){const n=KM.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fu(e)}const JM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qh(r){return r.replace(JM,QM)}function QM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function td(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ty(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===hp?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===dp?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function ey(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case js:case Ks:t="ENVMAP_TYPE_CUBE";break;case kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ny(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ks:t="ENVMAP_MODE_REFRACTION";break}return t}function iy(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case pp:t="ENVMAP_BLENDING_MULTIPLY";break;case Z_:t="ENVMAP_BLENDING_MIX";break;case J_:t="ENVMAP_BLENDING_ADD";break}return t}function ry(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function sy(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=ty(e),c=ey(e),u=ny(e),d=iy(e),h=ry(e),f=YM(e),p=qM(s),g=i.createProgram();let _,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Do).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Do).join(`
`),m.length>0&&(m+=`
`)):(_=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),m=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mr?"#define TONE_MAPPING":"",e.toneMapping!==mr?te.tonemapping_pars_fragment:"",e.toneMapping!==mr?WM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,GM("linearToOutputTexel",e.outputColorSpace),XM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),o=Fu(o),o=Zh(o,e),o=Jh(o,e),a=Fu(a),a=Zh(a,e),a=Jh(a,e),o=Qh(o),a=Qh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=y+_+o,v=y+m+a,R=$h(i,i.VERTEX_SHADER,S),A=$h(i,i.FRAGMENT_SHADER,v);i.attachShader(g,R),i.attachShader(g,A),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(P){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(g).trim(),z=i.getShaderInfoLog(R).trim(),H=i.getShaderInfoLog(A).trim();let q=!0,$=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,R,A);else{const W=Kh(i,R,"vertex"),G=Kh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+W+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||H==="")&&($=!1);$&&(P.diagnostics={runnable:q,programLog:N,vertexShader:{log:z,prefix:_},fragmentShader:{log:H,prefix:m}})}i.deleteShader(R),i.deleteShader(A),b=new hl(i,g),M=$M(i,g)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(g,zM)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=A,this}let oy=0;class ay{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ly(t),e.set(t,n)),n}}class ly{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}}function cy(r,t,e,n,i,s,o){const a=new bf,l=new ay,c=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function _(M,x,P,N,z){const H=N.fog,q=z.geometry,$=M.isMeshStandardMaterial?N.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),G=W&&W.mapping===kl?W.image.height:null,st=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const I=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ht=I!==void 0?I.length:0;let Lt=0;q.morphAttributes.position!==void 0&&(Lt=1),q.morphAttributes.normal!==void 0&&(Lt=2),q.morphAttributes.color!==void 0&&(Lt=3);let lt,B,Z,ot;if(st){const Rt=gi[st];lt=Rt.vertexShader,B=Rt.fragmentShader}else lt=M.vertexShader,B=M.fragmentShader,l.update(M),Z=l.getVertexShaderID(M),ot=l.getFragmentShaderID(M);const it=r.getRenderTarget(),yt=r.state.buffers.depth.getReversed(),vt=z.isInstancedMesh===!0,Nt=z.isBatchedMesh===!0,at=!!M.map,gt=!!M.matcap,xt=!!W,F=!!M.aoMap,X=!!M.lightMap,et=!!M.bumpMap,L=!!M.normalMap,rt=!!M.displacementMap,Mt=!!M.emissiveMap,ut=!!M.metalnessMap,C=!!M.roughnessMap,E=M.anisotropy>0,V=M.clearcoat>0,tt=M.dispersion>0,Q=M.iridescence>0,J=M.sheen>0,dt=M.transmission>0,pt=E&&!!M.anisotropyMap,St=V&&!!M.clearcoatMap,Yt=V&&!!M.clearcoatNormalMap,ct=V&&!!M.clearcoatRoughnessMap,_t=Q&&!!M.iridescenceMap,kt=Q&&!!M.iridescenceThicknessMap,Ht=J&&!!M.sheenColorMap,Pt=J&&!!M.sheenRoughnessMap,Zt=!!M.specularMap,Gt=!!M.specularColorMap,ae=!!M.specularIntensityMap,U=dt&&!!M.transmissionMap,Tt=dt&&!!M.thicknessMap,K=!!M.gradientMap,nt=!!M.alphaMap,Et=M.alphaTest>0,bt=!!M.alphaHash,Wt=!!M.extensions;let ce=mr;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ce=r.toneMapping);const Le={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:B,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:ot,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&z._colorsTexture!==null,instancing:vt,instancingColor:vt&&z.instanceColor!==null,instancingMorph:vt&&z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:it===null?r.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:lo,alphaToCoverage:!!M.alphaToCoverage,map:at,matcap:gt,envMap:xt,envMapMode:xt&&W.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:X,bumpMap:et,normalMap:L,displacementMap:h&&rt,emissiveMap:Mt,normalMapObjectSpace:L&&M.normalMapType===ig,normalMapTangentSpace:L&&M.normalMapType===Pp,metalnessMap:ut,roughnessMap:C,anisotropy:E,anisotropyMap:pt,clearcoat:V,clearcoatMap:St,clearcoatNormalMap:Yt,clearcoatRoughnessMap:ct,dispersion:tt,iridescence:Q,iridescenceMap:_t,iridescenceThicknessMap:kt,sheen:J,sheenColorMap:Ht,sheenRoughnessMap:Pt,specularMap:Zt,specularColorMap:Gt,specularIntensityMap:ae,transmission:dt,transmissionMap:U,thicknessMap:Tt,gradientMap:K,opaque:M.transparent===!1&&M.blending===Os&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:Et,alphaHash:bt,combine:M.combine,mapUv:at&&g(M.map.channel),aoMapUv:F&&g(M.aoMap.channel),lightMapUv:X&&g(M.lightMap.channel),bumpMapUv:et&&g(M.bumpMap.channel),normalMapUv:L&&g(M.normalMap.channel),displacementMapUv:rt&&g(M.displacementMap.channel),emissiveMapUv:Mt&&g(M.emissiveMap.channel),metalnessMapUv:ut&&g(M.metalnessMap.channel),roughnessMapUv:C&&g(M.roughnessMap.channel),anisotropyMapUv:pt&&g(M.anisotropyMap.channel),clearcoatMapUv:St&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(M.sheenRoughnessMap.channel),specularMapUv:Zt&&g(M.specularMap.channel),specularColorMapUv:Gt&&g(M.specularColorMap.channel),specularIntensityMapUv:ae&&g(M.specularIntensityMap.channel),transmissionMapUv:U&&g(M.transmissionMap.channel),thicknessMapUv:Tt&&g(M.thicknessMap.channel),alphaMapUv:nt&&g(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(L||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(at||nt),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:yt,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Lt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:ce,decodeVideoTexture:at&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===_e,decodeVideoTextureEmissive:Mt&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===_e,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jn,flipSided:M.side===Tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Wt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&M.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function m(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)x.push(P),x.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(x,M),S(x,M),x.push(r.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function y(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function S(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const x=p[M.type];let P;if(x){const N=gi[x];P=na.clone(N.uniforms)}else P=M.uniforms;return P}function R(M,x){let P;for(let N=0,z=u.length;N<z;N++){const H=u[N];if(H.cacheKey===x){P=H,++P.usedTimes;break}}return P===void 0&&(P=new sy(r,x,M,s),u.push(P)),P}function A(M){if(--M.usedTimes===0){const x=u.indexOf(M);u[x]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function b(){l.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:b}}function uy(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function fy(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ed(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function nd(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,h,f,p,g,_){let m=r[t];return m===void 0?(m={id:d.id,object:d,geometry:h,material:f,groupOrder:p,renderOrder:d.renderOrder,z:g,group:_},r[t]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=g,m.group=_),t++,m}function a(d,h,f,p,g,_){const m=o(d,h,f,p,g,_);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(d,h,f,p,g,_){const m=o(d,h,f,p,g,_);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,h){e.length>1&&e.sort(d||fy),n.length>1&&n.sort(h||ed),i.length>1&&i.sort(h||ed)}function u(){for(let d=t,h=r.length;d<h;d++){const f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function hy(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new nd,r.set(n,[o])):i>=s.length?(o=new nd,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function dy(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function py(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let my=0;function _y(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function gy(r){const t=new dy,e=py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,s=new fe,o=new fe;function a(c){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,g=0,_=0,m=0,y=0,S=0,v=0,R=0,A=0,T=0;c.sort(_y);for(let M=0,x=c.length;M<x;M++){const P=c[M],N=P.color,z=P.intensity,H=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=N.r*z,d+=N.g*z,h+=N.b*z;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],z);T++}else if(P.isDirectionalLight){const $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=$,f++}else if(P.isSpotLight){const $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(N).multiplyScalar(z),$.distance=H,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[g]=$;const W=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,W.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[g]=W.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=q,v++}g++}else if(P.isRectAreaLight){const $=t.get(P);$.color.copy(N).multiplyScalar(z),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=$,_++}else if(P.isPointLight){const $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const W=P.shadow,G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=$,p++}else if(P.isHemisphereLight){const $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(z),$.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[m]=$,m++}}_>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const b=n.hash;(b.directionalLength!==f||b.pointLength!==p||b.spotLength!==g||b.rectAreaLength!==_||b.hemiLength!==m||b.numDirectionalShadows!==y||b.numPointShadows!==S||b.numSpotShadows!==v||b.numSpotMaps!==R||b.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=_,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,b.directionalLength=f,b.pointLength=p,b.spotLength=g,b.rectAreaLength=_,b.hemiLength=m,b.numDirectionalShadows=y,b.numPointShadows=S,b.numSpotShadows=v,b.numSpotMaps=R,b.numLightProbes=T,n.version=my++)}function l(c,u){let d=0,h=0,f=0,p=0,g=0;const _=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const S=c[m];if(S.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(_),d++}else if(S.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(_),f++}else if(S.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(_),o.identity(),s.copy(S.matrixWorld),s.premultiply(_),o.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(_),h++}else if(S.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(_),g++}}}return{setup:a,setupView:l,state:n}}function id(r){const t=new gy(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function vy(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new id(r),t.set(i,[a])):s>=o.length?(a=new id(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class xy extends Er{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class My extends Er{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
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
}`;function Ey(r,t,e){let n=new wf;const i=new zt,s=new zt,o=new ve,a=new xy({depthPacking:ng}),l=new My,c={},u=e.maxTextureSize,d={[xr]:Tn,[Tn]:xr,[Jn]:Jn},h=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:yy,fragmentShader:Sy}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const p=new tn;p.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ae(p,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hp;let m=this.type;this.render=function(A,T,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;const M=r.getRenderTarget(),x=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Wi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=m!==Fi&&this.type===Fi,H=m===Fi&&this.type!==Fi;for(let q=0,$=A.length;q<$;q++){const W=A[q],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const st=G.getFrameExtents();if(i.multiply(st),s.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/st.x),i.x=s.x*st.x,G.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/st.y),i.y=s.y*st.y,G.mapSize.y=s.y)),G.map===null||z===!0||H===!0){const ht=this.type!==Fi?{minFilter:Wn,magFilter:Wn}:{};G.map!==null&&G.map.dispose(),G.map=new di(i.x,i.y,ht),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const I=G.getViewportCount();for(let ht=0;ht<I;ht++){const Lt=G.getViewport(ht);o.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),N.viewport(o),G.updateMatrices(W,ht),n=G.getFrustum(),v(T,b,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===Fi&&y(G,b),G.needsUpdate=!1}m=this.type,_.needsUpdate=!1,r.setRenderTarget(M,x,P)};function y(A,T){const b=t.update(g);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new di(i.x,i.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(T,null,b,h,g,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(T,null,b,f,g,null)}function S(A,T,b,M){let x=null;const P=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)x=P;else if(x=b.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=x.uuid,z=T.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let q=H[z];q===void 0&&(q=x.clone(),H[z]=q,T.addEventListener("dispose",R)),x=q}if(x.visible=T.visible,x.wireframe=T.wireframe,M===Fi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,b.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=r.properties.get(x);N.light=b}return x}function v(A,T,b,M,x){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Fi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const z=t.update(A),H=A.material;if(Array.isArray(H)){const q=z.groups;for(let $=0,W=q.length;$<W;$++){const G=q[$],st=H[G.materialIndex];if(st&&st.visible){const I=S(A,st,M,x);A.onBeforeShadow(r,A,T,b,z,I,G),r.renderBufferDirect(b,null,z,I,A,G),A.onAfterShadow(r,A,T,b,z,I,G)}}}else if(H.visible){const q=S(A,H,M,x);A.onBeforeShadow(r,A,T,b,z,q,null),r.renderBufferDirect(b,null,z,q,A,null),A.onAfterShadow(r,A,T,b,z,q,null)}}const N=A.children;for(let z=0,H=N.length;z<H;z++)v(N[z],T,b,M,x)}function R(A){A.target.removeEventListener("dispose",R);for(const b in c){const M=c[b],x=A.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const Ty={[Qc]:tu,[eu]:ru,[nu]:su,[$s]:iu,[tu]:Qc,[ru]:eu,[su]:nu,[iu]:$s};function by(r,t){function e(){let U=!1;const Tt=new ve;let K=null;const nt=new ve(0,0,0,0);return{setMask:function(Et){K!==Et&&!U&&(r.colorMask(Et,Et,Et,Et),K=Et)},setLocked:function(Et){U=Et},setClear:function(Et,bt,Wt,ce,Le){Le===!0&&(Et*=ce,bt*=ce,Wt*=ce),Tt.set(Et,bt,Wt,ce),nt.equals(Tt)===!1&&(r.clearColor(Et,bt,Wt,ce),nt.copy(Tt))},reset:function(){U=!1,K=null,nt.set(-1,0,0,0)}}}function n(){let U=!1,Tt=!1,K=null,nt=null,Et=null;return{setReversed:function(bt){if(Tt!==bt){const Wt=t.get("EXT_clip_control");Tt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const ce=Et;Et=null,this.setClear(ce)}Tt=bt},getReversed:function(){return Tt},setTest:function(bt){bt?it(r.DEPTH_TEST):yt(r.DEPTH_TEST)},setMask:function(bt){K!==bt&&!U&&(r.depthMask(bt),K=bt)},setFunc:function(bt){if(Tt&&(bt=Ty[bt]),nt!==bt){switch(bt){case Qc:r.depthFunc(r.NEVER);break;case tu:r.depthFunc(r.ALWAYS);break;case eu:r.depthFunc(r.LESS);break;case $s:r.depthFunc(r.LEQUAL);break;case nu:r.depthFunc(r.EQUAL);break;case iu:r.depthFunc(r.GEQUAL);break;case ru:r.depthFunc(r.GREATER);break;case su:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}nt=bt}},setLocked:function(bt){U=bt},setClear:function(bt){Et!==bt&&(Tt&&(bt=1-bt),r.clearDepth(bt),Et=bt)},reset:function(){U=!1,K=null,nt=null,Et=null,Tt=!1}}}function i(){let U=!1,Tt=null,K=null,nt=null,Et=null,bt=null,Wt=null,ce=null,Le=null;return{setTest:function(Rt){U||(Rt?it(r.STENCIL_TEST):yt(r.STENCIL_TEST))},setMask:function(Rt){Tt!==Rt&&!U&&(r.stencilMask(Rt),Tt=Rt)},setFunc:function(Rt,Ft,Jt){(K!==Rt||nt!==Ft||Et!==Jt)&&(r.stencilFunc(Rt,Ft,Jt),K=Rt,nt=Ft,Et=Jt)},setOp:function(Rt,Ft,Jt){(bt!==Rt||Wt!==Ft||ce!==Jt)&&(r.stencilOp(Rt,Ft,Jt),bt=Rt,Wt=Ft,ce=Jt)},setLocked:function(Rt){U=Rt},setClear:function(Rt){Le!==Rt&&(r.clearStencil(Rt),Le=Rt)},reset:function(){U=!1,Tt=null,K=null,nt=null,Et=null,bt=null,Wt=null,ce=null,Le=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],p=null,g=!1,_=null,m=null,y=null,S=null,v=null,R=null,A=null,T=new Vt(0,0,0),b=0,M=!1,x=null,P=null,N=null,z=null,H=null;const q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,W=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=W>=2);let st=null,I={};const ht=r.getParameter(r.SCISSOR_BOX),Lt=r.getParameter(r.VIEWPORT),lt=new ve().fromArray(ht),B=new ve().fromArray(Lt);function Z(U,Tt,K,nt){const Et=new Uint8Array(4),bt=r.createTexture();r.bindTexture(U,bt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Wt=0;Wt<K;Wt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(Tt,0,r.RGBA,1,1,nt,0,r.RGBA,r.UNSIGNED_BYTE,Et):r.texImage2D(Tt+Wt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Et);return bt}const ot={};ot[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),ot[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ot[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(r.DEPTH_TEST),o.setFunc($s),et(!1),L(lh),it(r.CULL_FACE),F(Wi);function it(U){u[U]!==!0&&(r.enable(U),u[U]=!0)}function yt(U){u[U]!==!1&&(r.disable(U),u[U]=!1)}function vt(U,Tt){return d[U]!==Tt?(r.bindFramebuffer(U,Tt),d[U]=Tt,U===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Tt),U===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Nt(U,Tt){let K=f,nt=!1;if(U){K=h.get(Tt),K===void 0&&(K=[],h.set(Tt,K));const Et=U.textures;if(K.length!==Et.length||K[0]!==r.COLOR_ATTACHMENT0){for(let bt=0,Wt=Et.length;bt<Wt;bt++)K[bt]=r.COLOR_ATTACHMENT0+bt;K.length=Et.length,nt=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,nt=!0);nt&&r.drawBuffers(K)}function at(U){return p!==U?(r.useProgram(U),p=U,!0):!1}const gt={[zr]:r.FUNC_ADD,[U_]:r.FUNC_SUBTRACT,[N_]:r.FUNC_REVERSE_SUBTRACT};gt[F_]=r.MIN,gt[O_]=r.MAX;const xt={[B_]:r.ZERO,[z_]:r.ONE,[k_]:r.SRC_COLOR,[Zc]:r.SRC_ALPHA,[Y_]:r.SRC_ALPHA_SATURATE,[W_]:r.DST_COLOR,[V_]:r.DST_ALPHA,[H_]:r.ONE_MINUS_SRC_COLOR,[Jc]:r.ONE_MINUS_SRC_ALPHA,[X_]:r.ONE_MINUS_DST_COLOR,[G_]:r.ONE_MINUS_DST_ALPHA,[q_]:r.CONSTANT_COLOR,[$_]:r.ONE_MINUS_CONSTANT_COLOR,[j_]:r.CONSTANT_ALPHA,[K_]:r.ONE_MINUS_CONSTANT_ALPHA};function F(U,Tt,K,nt,Et,bt,Wt,ce,Le,Rt){if(U===Wi){g===!0&&(yt(r.BLEND),g=!1);return}if(g===!1&&(it(r.BLEND),g=!0),U!==I_){if(U!==_||Rt!==M){if((m!==zr||v!==zr)&&(r.blendEquation(r.FUNC_ADD),m=zr,v=zr),Rt)switch(U){case Os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bs:r.blendFunc(r.ONE,r.ONE);break;case ch:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case uh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Bs:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case ch:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case uh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,S=null,R=null,A=null,T.set(0,0,0),b=0,_=U,M=Rt}return}Et=Et||Tt,bt=bt||K,Wt=Wt||nt,(Tt!==m||Et!==v)&&(r.blendEquationSeparate(gt[Tt],gt[Et]),m=Tt,v=Et),(K!==y||nt!==S||bt!==R||Wt!==A)&&(r.blendFuncSeparate(xt[K],xt[nt],xt[bt],xt[Wt]),y=K,S=nt,R=bt,A=Wt),(ce.equals(T)===!1||Le!==b)&&(r.blendColor(ce.r,ce.g,ce.b,Le),T.copy(ce),b=Le),_=U,M=!1}function X(U,Tt){U.side===Jn?yt(r.CULL_FACE):it(r.CULL_FACE);let K=U.side===Tn;Tt&&(K=!K),et(K),U.blending===Os&&U.transparent===!1?F(Wi):F(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const nt=U.stencilWrite;a.setTest(nt),nt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(r.SAMPLE_ALPHA_TO_COVERAGE):yt(r.SAMPLE_ALPHA_TO_COVERAGE)}function et(U){x!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),x=U)}function L(U){U!==D_?(it(r.CULL_FACE),U!==P&&(U===lh?r.cullFace(r.BACK):U===L_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):yt(r.CULL_FACE),P=U}function rt(U){U!==N&&($&&r.lineWidth(U),N=U)}function Mt(U,Tt,K){U?(it(r.POLYGON_OFFSET_FILL),(z!==Tt||H!==K)&&(r.polygonOffset(Tt,K),z=Tt,H=K)):yt(r.POLYGON_OFFSET_FILL)}function ut(U){U?it(r.SCISSOR_TEST):yt(r.SCISSOR_TEST)}function C(U){U===void 0&&(U=r.TEXTURE0+q-1),st!==U&&(r.activeTexture(U),st=U)}function E(U,Tt,K){K===void 0&&(st===null?K=r.TEXTURE0+q-1:K=st);let nt=I[K];nt===void 0&&(nt={type:void 0,texture:void 0},I[K]=nt),(nt.type!==U||nt.texture!==Tt)&&(st!==K&&(r.activeTexture(K),st=K),r.bindTexture(U,Tt||ot[U]),nt.type=U,nt.texture=Tt)}function V(){const U=I[st];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function tt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){lt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),lt.copy(U))}function Pt(U){B.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),B.copy(U))}function Zt(U,Tt){let K=c.get(Tt);K===void 0&&(K=new WeakMap,c.set(Tt,K));let nt=K.get(U);nt===void 0&&(nt=r.getUniformBlockIndex(Tt,U.name),K.set(U,nt))}function Gt(U,Tt){const nt=c.get(Tt).get(U);l.get(Tt)!==nt&&(r.uniformBlockBinding(Tt,nt,U.__bindingPointIndex),l.set(Tt,nt))}function ae(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},st=null,I={},d={},h=new WeakMap,f=[],p=null,g=!1,_=null,m=null,y=null,S=null,v=null,R=null,A=null,T=new Vt(0,0,0),b=0,M=!1,x=null,P=null,N=null,z=null,H=null,lt.set(0,0,r.canvas.width,r.canvas.height),B.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:it,disable:yt,bindFramebuffer:vt,drawBuffers:Nt,useProgram:at,setBlending:F,setMaterial:X,setFlipSided:et,setCullFace:L,setLineWidth:rt,setPolygonOffset:Mt,setScissorTest:ut,activeTexture:C,bindTexture:E,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:Q,texImage2D:_t,texImage3D:kt,updateUBOMapping:Zt,uniformBlockBinding:Gt,texStorage2D:Yt,texStorage3D:ct,texSubImage2D:J,texSubImage3D:dt,compressedTexSubImage2D:pt,compressedTexSubImage3D:St,scissor:Ht,viewport:Pt,reset:ae}}function rd(r,t,e,n){const i=wy(n);switch(e){case Tp:return r*t;case wp:return r*t;case Ap:return r*t*2;case Mf:return r*t/i.components*i.byteLength;case yf:return r*t/i.components*i.byteLength;case Cp:return r*t*2/i.components*i.byteLength;case Sf:return r*t*2/i.components*i.byteLength;case bp:return r*t*3/i.components*i.byteLength;case hi:return r*t*4/i.components*i.byteLength;case Ef:return r*t*4/i.components*i.byteLength;case al:case ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case cl:case ul:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case fu:case du:return Math.max(r,16)*Math.max(t,8)/4;case uu:case hu:return Math.max(r,8)*Math.max(t,8)/2;case pu:case mu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _u:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case gu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vu:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case xu:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Mu:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case yu:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Su:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case bu:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case wu:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Au:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Cu:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ru:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Pu:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case fl:case Du:case Lu:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Rp:case Iu:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Uu:case Nu:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wy(r){switch(r){case ji:case yp:return{byteLength:1,components:1};case Qo:case Sp:case Xi:return{byteLength:2,components:1};case vf:case xf:return{byteLength:2,components:4};case Jr:case gf:case Mi:return{byteLength:4,components:1};case Ep:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Ay(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,E){return f?new OffscreenCanvas(C,E):ea("canvas")}function g(C,E,V){let tt=1;const Q=ut(C);if((Q.width>V||Q.height>V)&&(tt=V/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const J=Math.floor(tt*Q.width),dt=Math.floor(tt*Q.height);d===void 0&&(d=p(J,dt));const pt=E?p(J,dt):d;return pt.width=J,pt.height=dt,pt.getContext("2d").drawImage(C,0,0,J,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+J+"x"+dt+")."),pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function _(C){return C.generateMipmaps}function m(C){r.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(C,E,V,tt,Q=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=E;if(E===r.RED&&(V===r.FLOAT&&(J=r.R32F),V===r.HALF_FLOAT&&(J=r.R16F),V===r.UNSIGNED_BYTE&&(J=r.R8)),E===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.R8UI),V===r.UNSIGNED_SHORT&&(J=r.R16UI),V===r.UNSIGNED_INT&&(J=r.R32UI),V===r.BYTE&&(J=r.R8I),V===r.SHORT&&(J=r.R16I),V===r.INT&&(J=r.R32I)),E===r.RG&&(V===r.FLOAT&&(J=r.RG32F),V===r.HALF_FLOAT&&(J=r.RG16F),V===r.UNSIGNED_BYTE&&(J=r.RG8)),E===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RG8UI),V===r.UNSIGNED_SHORT&&(J=r.RG16UI),V===r.UNSIGNED_INT&&(J=r.RG32UI),V===r.BYTE&&(J=r.RG8I),V===r.SHORT&&(J=r.RG16I),V===r.INT&&(J=r.RG32I)),E===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGB8UI),V===r.UNSIGNED_SHORT&&(J=r.RGB16UI),V===r.UNSIGNED_INT&&(J=r.RGB32UI),V===r.BYTE&&(J=r.RGB8I),V===r.SHORT&&(J=r.RGB16I),V===r.INT&&(J=r.RGB32I)),E===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),V===r.UNSIGNED_INT&&(J=r.RGBA32UI),V===r.BYTE&&(J=r.RGBA8I),V===r.SHORT&&(J=r.RGBA16I),V===r.INT&&(J=r.RGBA32I)),E===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),E===r.RGBA){const dt=Q?Hl:le.getTransfer(tt);V===r.FLOAT&&(J=r.RGBA32F),V===r.HALF_FLOAT&&(J=r.RGBA16F),V===r.UNSIGNED_BYTE&&(J=dt===_e?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(C,E){let V;return C?E===null||E===Jr||E===Zs?V=r.DEPTH24_STENCIL8:E===Mi?V=r.DEPTH32F_STENCIL8:E===Qo&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Jr||E===Zs?V=r.DEPTH_COMPONENT24:E===Mi?V=r.DEPTH_COMPONENT32F:E===Qo&&(V=r.DEPTH_COMPONENT16),V}function R(C,E){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Wn&&C.minFilter!==xi?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){const E=C.target;E.removeEventListener("dispose",A),b(E),E.isVideoTexture&&u.delete(E)}function T(C){const E=C.target;E.removeEventListener("dispose",T),x(E)}function b(C){const E=n.get(C);if(E.__webglInit===void 0)return;const V=C.source,tt=h.get(V);if(tt){const Q=tt[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(C),Object.keys(tt).length===0&&h.delete(V)}n.remove(C)}function M(C){const E=n.get(C);r.deleteTexture(E.__webglTexture);const V=C.source,tt=h.get(V);delete tt[E.__cacheKey],o.memory.textures--}function x(C){const E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let Q=0;Q<E.__webglFramebuffer[tt].length;Q++)r.deleteFramebuffer(E.__webglFramebuffer[tt][Q]);else r.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)r.deleteFramebuffer(E.__webglFramebuffer[tt]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=C.textures;for(let tt=0,Q=V.length;tt<Q;tt++){const J=n.get(V[tt]);J.__webglTexture&&(r.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[tt])}n.remove(C)}let P=0;function N(){P=0}function z(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function H(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function q(C,E){const V=n.get(C);if(C.isVideoTexture&&rt(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const tt=C.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(V,C,E);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+E)}function $(C,E){const V=n.get(C);if(C.version>0&&V.__version!==C.version){B(V,C,E);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+E)}function W(C,E){const V=n.get(C);if(C.version>0&&V.__version!==C.version){B(V,C,E);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+E)}function G(C,E){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Z(V,C,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+E)}const st={[lu]:r.REPEAT,[Hr]:r.CLAMP_TO_EDGE,[cu]:r.MIRRORED_REPEAT},I={[Wn]:r.NEAREST,[tg]:r.NEAREST_MIPMAP_NEAREST,[_a]:r.NEAREST_MIPMAP_LINEAR,[xi]:r.LINEAR,[Kl]:r.LINEAR_MIPMAP_NEAREST,[Vr]:r.LINEAR_MIPMAP_LINEAR},ht={[rg]:r.NEVER,[ug]:r.ALWAYS,[sg]:r.LESS,[Dp]:r.LEQUAL,[og]:r.EQUAL,[cg]:r.GEQUAL,[ag]:r.GREATER,[lg]:r.NOTEQUAL};function Lt(C,E){if(E.type===Mi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===xi||E.magFilter===Kl||E.magFilter===_a||E.magFilter===Vr||E.minFilter===xi||E.minFilter===Kl||E.minFilter===_a||E.minFilter===Vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,st[E.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,st[E.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,st[E.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,I[E.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,I[E.minFilter]),E.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Wn||E.minFilter!==_a&&E.minFilter!==Vr||E.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function lt(C,E){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",A));const tt=E.source;let Q=h.get(tt);Q===void 0&&(Q={},h.set(tt,Q));const J=H(E);if(J!==C.__cacheKey){Q[J]===void 0&&(Q[J]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[J].usedTimes++;const dt=Q[C.__cacheKey];dt!==void 0&&(Q[C.__cacheKey].usedTimes--,dt.usedTimes===0&&M(E)),C.__cacheKey=J,C.__webglTexture=Q[J].texture}return V}function B(C,E,V){let tt=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=r.TEXTURE_3D);const Q=lt(C,E),J=E.source;e.bindTexture(tt,C.__webglTexture,r.TEXTURE0+V);const dt=n.get(J);if(J.version!==dt.__version||Q===!0){e.activeTexture(r.TEXTURE0+V);const pt=le.getPrimaries(le.workingColorSpace),St=E.colorSpace===ki?null:le.getPrimaries(E.colorSpace),Yt=E.colorSpace===ki||pt===St?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ct=g(E.image,!1,i.maxTextureSize);ct=Mt(E,ct);const _t=s.convert(E.format,E.colorSpace),kt=s.convert(E.type);let Ht=S(E.internalFormat,_t,kt,E.colorSpace,E.isVideoTexture);Lt(tt,E);let Pt;const Zt=E.mipmaps,Gt=E.isVideoTexture!==!0,ae=dt.__version===void 0||Q===!0,U=J.dataReady,Tt=R(E,ct);if(E.isDepthTexture)Ht=v(E.format===Js,E.type),ae&&(Gt?e.texStorage2D(r.TEXTURE_2D,1,Ht,ct.width,ct.height):e.texImage2D(r.TEXTURE_2D,0,Ht,ct.width,ct.height,0,_t,kt,null));else if(E.isDataTexture)if(Zt.length>0){Gt&&ae&&e.texStorage2D(r.TEXTURE_2D,Tt,Ht,Zt[0].width,Zt[0].height);for(let K=0,nt=Zt.length;K<nt;K++)Pt=Zt[K],Gt?U&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Pt.width,Pt.height,_t,kt,Pt.data):e.texImage2D(r.TEXTURE_2D,K,Ht,Pt.width,Pt.height,0,_t,kt,Pt.data);E.generateMipmaps=!1}else Gt?(ae&&e.texStorage2D(r.TEXTURE_2D,Tt,Ht,ct.width,ct.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ct.width,ct.height,_t,kt,ct.data)):e.texImage2D(r.TEXTURE_2D,0,Ht,ct.width,ct.height,0,_t,kt,ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Gt&&ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Tt,Ht,Zt[0].width,Zt[0].height,ct.depth);for(let K=0,nt=Zt.length;K<nt;K++)if(Pt=Zt[K],E.format!==hi)if(_t!==null)if(Gt){if(U)if(E.layerUpdates.size>0){const Et=rd(Pt.width,Pt.height,E.format,E.type);for(const bt of E.layerUpdates){const Wt=Pt.data.subarray(bt*Et/Pt.data.BYTES_PER_ELEMENT,(bt+1)*Et/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,bt,Pt.width,Pt.height,1,_t,Wt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Pt.width,Pt.height,ct.depth,_t,Pt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,Ht,Pt.width,Pt.height,ct.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Pt.width,Pt.height,ct.depth,_t,kt,Pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,K,Ht,Pt.width,Pt.height,ct.depth,0,_t,kt,Pt.data)}else{Gt&&ae&&e.texStorage2D(r.TEXTURE_2D,Tt,Ht,Zt[0].width,Zt[0].height);for(let K=0,nt=Zt.length;K<nt;K++)Pt=Zt[K],E.format!==hi?_t!==null?Gt?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,Pt.width,Pt.height,_t,Pt.data):e.compressedTexImage2D(r.TEXTURE_2D,K,Ht,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?U&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,Pt.width,Pt.height,_t,kt,Pt.data):e.texImage2D(r.TEXTURE_2D,K,Ht,Pt.width,Pt.height,0,_t,kt,Pt.data)}else if(E.isDataArrayTexture)if(Gt){if(ae&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Tt,Ht,ct.width,ct.height,ct.depth),U)if(E.layerUpdates.size>0){const K=rd(ct.width,ct.height,E.format,E.type);for(const nt of E.layerUpdates){const Et=ct.data.subarray(nt*K/ct.data.BYTES_PER_ELEMENT,(nt+1)*K/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,nt,ct.width,ct.height,1,_t,kt,Et)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,_t,kt,ct.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ht,ct.width,ct.height,ct.depth,0,_t,kt,ct.data);else if(E.isData3DTexture)Gt?(ae&&e.texStorage3D(r.TEXTURE_3D,Tt,Ht,ct.width,ct.height,ct.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,_t,kt,ct.data)):e.texImage3D(r.TEXTURE_3D,0,Ht,ct.width,ct.height,ct.depth,0,_t,kt,ct.data);else if(E.isFramebufferTexture){if(ae)if(Gt)e.texStorage2D(r.TEXTURE_2D,Tt,Ht,ct.width,ct.height);else{let K=ct.width,nt=ct.height;for(let Et=0;Et<Tt;Et++)e.texImage2D(r.TEXTURE_2D,Et,Ht,K,nt,0,_t,kt,null),K>>=1,nt>>=1}}else if(Zt.length>0){if(Gt&&ae){const K=ut(Zt[0]);e.texStorage2D(r.TEXTURE_2D,Tt,Ht,K.width,K.height)}for(let K=0,nt=Zt.length;K<nt;K++)Pt=Zt[K],Gt?U&&e.texSubImage2D(r.TEXTURE_2D,K,0,0,_t,kt,Pt):e.texImage2D(r.TEXTURE_2D,K,Ht,_t,kt,Pt);E.generateMipmaps=!1}else if(Gt){if(ae){const K=ut(ct);e.texStorage2D(r.TEXTURE_2D,Tt,Ht,K.width,K.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,kt,ct)}else e.texImage2D(r.TEXTURE_2D,0,Ht,_t,kt,ct);_(E)&&m(tt),dt.__version=J.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Z(C,E,V){if(E.image.length!==6)return;const tt=lt(C,E),Q=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+V);const J=n.get(Q);if(Q.version!==J.__version||tt===!0){e.activeTexture(r.TEXTURE0+V);const dt=le.getPrimaries(le.workingColorSpace),pt=E.colorSpace===ki?null:le.getPrimaries(E.colorSpace),St=E.colorSpace===ki||dt===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Yt=E.isCompressedTexture||E.image[0].isCompressedTexture,ct=E.image[0]&&E.image[0].isDataTexture,_t=[];for(let nt=0;nt<6;nt++)!Yt&&!ct?_t[nt]=g(E.image[nt],!0,i.maxCubemapSize):_t[nt]=ct?E.image[nt].image:E.image[nt],_t[nt]=Mt(E,_t[nt]);const kt=_t[0],Ht=s.convert(E.format,E.colorSpace),Pt=s.convert(E.type),Zt=S(E.internalFormat,Ht,Pt,E.colorSpace),Gt=E.isVideoTexture!==!0,ae=J.__version===void 0||tt===!0,U=Q.dataReady;let Tt=R(E,kt);Lt(r.TEXTURE_CUBE_MAP,E);let K;if(Yt){Gt&&ae&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Tt,Zt,kt.width,kt.height);for(let nt=0;nt<6;nt++){K=_t[nt].mipmaps;for(let Et=0;Et<K.length;Et++){const bt=K[Et];E.format!==hi?Ht!==null?Gt?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,bt.width,bt.height,Ht,bt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,Zt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,0,0,bt.width,bt.height,Ht,Pt,bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et,Zt,bt.width,bt.height,0,Ht,Pt,bt.data)}}}else{if(K=E.mipmaps,Gt&&ae){K.length>0&&Tt++;const nt=ut(_t[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Tt,Zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ct){Gt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,_t[nt].width,_t[nt].height,Ht,Pt,_t[nt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,_t[nt].width,_t[nt].height,0,Ht,Pt,_t[nt].data);for(let Et=0;Et<K.length;Et++){const Wt=K[Et].image[nt].image;Gt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,Wt.width,Wt.height,Ht,Pt,Wt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,Zt,Wt.width,Wt.height,0,Ht,Pt,Wt.data)}}else{Gt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ht,Pt,_t[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,Ht,Pt,_t[nt]);for(let Et=0;Et<K.length;Et++){const bt=K[Et];Gt?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,0,0,Ht,Pt,bt.image[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Et+1,Zt,Ht,Pt,bt.image[nt])}}}_(E)&&m(r.TEXTURE_CUBE_MAP),J.__version=Q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ot(C,E,V,tt,Q,J){const dt=s.convert(V.format,V.colorSpace),pt=s.convert(V.type),St=S(V.internalFormat,dt,pt,V.colorSpace),Yt=n.get(E),ct=n.get(V);if(ct.__renderTarget=E,!Yt.__hasExternalTextures){const _t=Math.max(1,E.width>>J),kt=Math.max(1,E.height>>J);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,J,St,_t,kt,E.depth,0,dt,pt,null):e.texImage2D(Q,J,St,_t,kt,0,dt,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),L(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,Q,ct.__webglTexture,0,et(E)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,tt,Q,ct.__webglTexture,J),e.bindFramebuffer(r.FRAMEBUFFER,null)}function it(C,E,V){if(r.bindRenderbuffer(r.RENDERBUFFER,C),E.depthBuffer){const tt=E.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,J=v(E.stencilBuffer,Q),dt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=et(E);L(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,J,E.width,E.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,J,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,J,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,C)}else{const tt=E.textures;for(let Q=0;Q<tt.length;Q++){const J=tt[Q],dt=s.convert(J.format,J.colorSpace),pt=s.convert(J.type),St=S(J.internalFormat,dt,pt,J.colorSpace),Yt=et(E);V&&L(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Yt,St,E.width,E.height):L(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Yt,St,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,St,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function yt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q(E.depthTexture,0);const Q=tt.__webglTexture,J=et(E);if(E.depthTexture.format===zs)L(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(E.depthTexture.format===Js)L(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function vt(C){const E=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const tt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){const Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=tt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");yt(E.__webglFramebuffer,C)}else if(V){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=r.createRenderbuffer(),it(E.__webglDepthbuffer[tt],C,!1);else{const Q=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer[tt];r.bindRenderbuffer(r.RENDERBUFFER,J),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,J)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),it(E.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,Q)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Nt(C,E,V){const tt=n.get(C);E!==void 0&&ot(tt.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&vt(C)}function at(C){const E=C.texture,V=n.get(C),tt=n.get(E);C.addEventListener("dispose",T);const Q=C.textures,J=C.isWebGLCubeRenderTarget===!0,dt=Q.length>1;if(dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=r.createTexture()),tt.__version=E.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let St=0;St<E.mipmaps.length;St++)V.__webglFramebuffer[pt][St]=r.createFramebuffer()}else V.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<E.mipmaps.length;pt++)V.__webglFramebuffer[pt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(dt)for(let pt=0,St=Q.length;pt<St;pt++){const Yt=n.get(Q[pt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&L(C)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<Q.length;pt++){const St=Q[pt];V.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);const Yt=s.convert(St.format,St.colorSpace),ct=s.convert(St.type),_t=S(St.internalFormat,Yt,ct,St.colorSpace,C.isXRRenderTarget===!0),kt=et(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,kt,_t,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),it(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(J){e.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture),Lt(r.TEXTURE_CUBE_MAP,E);for(let pt=0;pt<6;pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)ot(V.__webglFramebuffer[pt][St],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,St);else ot(V.__webglFramebuffer[pt],C,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);_(E)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let pt=0,St=Q.length;pt<St;pt++){const Yt=Q[pt],ct=n.get(Yt);e.bindTexture(r.TEXTURE_2D,ct.__webglTexture),Lt(r.TEXTURE_2D,Yt),ot(V.__webglFramebuffer,C,Yt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),_(Yt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,tt.__webglTexture),Lt(pt,E),E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)ot(V.__webglFramebuffer[St],C,E,r.COLOR_ATTACHMENT0,pt,St);else ot(V.__webglFramebuffer,C,E,r.COLOR_ATTACHMENT0,pt,0);_(E)&&m(pt),e.unbindTexture()}C.depthBuffer&&vt(C)}function gt(C){const E=C.textures;for(let V=0,tt=E.length;V<tt;V++){const Q=E[V];if(_(Q)){const J=y(C),dt=n.get(Q).__webglTexture;e.bindTexture(J,dt),m(J),e.unbindTexture()}}}const xt=[],F=[];function X(C){if(C.samples>0){if(L(C)===!1){const E=C.textures,V=C.width,tt=C.height;let Q=r.COLOR_BUFFER_BIT;const J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=n.get(C),pt=E.length>1;if(pt)for(let St=0;St<E.length;St++)e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let St=0;St<E.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,dt.__webglColorRenderbuffer[St]);const Yt=n.get(E[St]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Yt,0)}r.blitFramebuffer(0,0,V,tt,0,0,V,tt,Q,r.NEAREST),l===!0&&(xt.length=0,F.length=0,xt.push(r.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(xt.push(J),F.push(J),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,F)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let St=0;St<E.length;St++){e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,dt.__webglColorRenderbuffer[St]);const Yt=n.get(E[St]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,Yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function et(C){return Math.min(i.maxSamples,C.samples)}function L(C){const E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function rt(C){const E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Mt(C,E){const V=C.colorSpace,tt=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==lo&&V!==ki&&(le.getTransfer(V)===_e?(tt!==hi||Q!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=$,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Nt,this.setupRenderTarget=at,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=L}function Cy(r,t){function e(n,i=ki){let s;const o=le.getTransfer(i);if(n===ji)return r.UNSIGNED_BYTE;if(n===vf)return r.UNSIGNED_SHORT_4_4_4_4;if(n===xf)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ep)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===yp)return r.BYTE;if(n===Sp)return r.SHORT;if(n===Qo)return r.UNSIGNED_SHORT;if(n===gf)return r.INT;if(n===Jr)return r.UNSIGNED_INT;if(n===Mi)return r.FLOAT;if(n===Xi)return r.HALF_FLOAT;if(n===Tp)return r.ALPHA;if(n===bp)return r.RGB;if(n===hi)return r.RGBA;if(n===wp)return r.LUMINANCE;if(n===Ap)return r.LUMINANCE_ALPHA;if(n===zs)return r.DEPTH_COMPONENT;if(n===Js)return r.DEPTH_STENCIL;if(n===Mf)return r.RED;if(n===yf)return r.RED_INTEGER;if(n===Cp)return r.RG;if(n===Sf)return r.RG_INTEGER;if(n===Ef)return r.RGBA_INTEGER;if(n===al||n===ll||n===cl||n===ul)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===al)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===al)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ll)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uu||n===fu||n===hu||n===du)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===uu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===du)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pu||n===mu||n===_u)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===pu||n===mu)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_u)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gu||n===vu||n===xu||n===Mu||n===yu||n===Su||n===Eu||n===Tu||n===bu||n===wu||n===Au||n===Cu||n===Ru||n===Pu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Su)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Au)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ru)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pu)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===Du||n===Lu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===fl)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Du)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rp||n===Iu||n===Uu||n===Nu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===fl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Iu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class Ry extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class kn extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Py={type:"move"};class Ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const _=e.getJointPose(g,n),m=this._getHandJoint(c,g);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Py)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`;class Iy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new rn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Je({vertexShader:Dy,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Gl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uy extends co{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null;const g=new Iy,_=e.getContextAttributes();let m=null,y=null;const S=[],v=[],R=new zt;let A=null;const T=new zn;T.viewport=new ve;const b=new zn;b.viewport=new ve;const M=[T,b],x=new Ry;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=S[B];return Z===void 0&&(Z=new Ec,S[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=S[B];return Z===void 0&&(Z=new Ec,S[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=S[B];return Z===void 0&&(Z=new Ec,S[B]=Z),Z.getHandSpace()};function z(B){const Z=v.indexOf(B.inputSource);if(Z===-1)return;const ot=S[Z];ot!==void 0&&(ot.update(B.inputSource,B.frame,c||o),ot.dispatchEvent({type:B.type,data:B.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let B=0;B<S.length;B++){const Z=v[B];Z!==null&&(v[B]=null,S[B].disconnect(Z))}P=null,N=null,g.reset(),t.setRenderTarget(m),f=null,h=null,d=null,i=null,y=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new di(f.framebufferWidth,f.framebufferHeight,{format:hi,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let Z=null,ot=null,it=null;_.depth&&(it=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=_.stencil?Js:zs,ot=_.stencil?Zs:Jr);const yt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:s};d=new XRWebGLBinding(i,e),h=d.createProjectionLayer(yt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new di(h.textureWidth,h.textureHeight,{format:hi,type:ji,depthTexture:new Vp(h.textureWidth,h.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(B){for(let Z=0;Z<B.removed.length;Z++){const ot=B.removed[Z],it=v.indexOf(ot);it>=0&&(v[it]=null,S[it].disconnect(ot))}for(let Z=0;Z<B.added.length;Z++){const ot=B.added[Z];let it=v.indexOf(ot);if(it===-1){for(let vt=0;vt<S.length;vt++)if(vt>=v.length){v.push(ot),it=vt;break}else if(v[vt]===null){v[vt]=ot,it=vt;break}if(it===-1)break}const yt=S[it];yt&&yt.connect(ot)}}const $=new D,W=new D;function G(B,Z,ot){$.setFromMatrixPosition(Z.matrixWorld),W.setFromMatrixPosition(ot.matrixWorld);const it=$.distanceTo(W),yt=Z.projectionMatrix.elements,vt=ot.projectionMatrix.elements,Nt=yt[14]/(yt[10]-1),at=yt[14]/(yt[10]+1),gt=(yt[9]+1)/yt[5],xt=(yt[9]-1)/yt[5],F=(yt[8]-1)/yt[0],X=(vt[8]+1)/vt[0],et=Nt*F,L=Nt*X,rt=it/(-F+X),Mt=rt*-F;if(Z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Mt),B.translateZ(rt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),yt[10]===-1)B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const ut=Nt+rt,C=at+rt,E=et-Mt,V=L+(it-Mt),tt=gt*at/C*ut,Q=xt*at/C*ut;B.projectionMatrix.makePerspective(E,V,tt,Q,ut,C),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function st(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let Z=B.near,ot=B.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),x.near=b.near=T.near=Z,x.far=b.far=T.far=ot,(P!==x.near||N!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,N=x.far),T.layers.mask=B.layers.mask|2,b.layers.mask=B.layers.mask|4,x.layers.mask=T.layers.mask|b.layers.mask;const it=B.parent,yt=x.cameras;st(x,it);for(let vt=0;vt<yt.length;vt++)st(yt[vt],it);yt.length===2?G(x,T,b):x.projectionMatrix.copy(T.projectionMatrix),I(B,x,it)};function I(B,Z,ot){ot===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(ot.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ta*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(B){l=B,h!==null&&(h.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let ht=null;function Lt(B,Z){if(u=Z.getViewerPose(c||o),p=Z,u!==null){const ot=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let it=!1;ot.length!==x.cameras.length&&(x.cameras.length=0,it=!0);for(let vt=0;vt<ot.length;vt++){const Nt=ot[vt];let at=null;if(f!==null)at=f.getViewport(Nt);else{const xt=d.getViewSubImage(h,Nt);at=xt.viewport,vt===0&&(t.setRenderTargetTextures(y,xt.colorTexture,h.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(y))}let gt=M[vt];gt===void 0&&(gt=new zn,gt.layers.enable(vt),gt.viewport=new ve,M[vt]=gt),gt.matrix.fromArray(Nt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Nt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(at.x,at.y,at.width,at.height),vt===0&&(x.matrix.copy(gt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),it===!0&&x.cameras.push(gt)}const yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const vt=d.getDepthInformation(ot[0]);vt&&vt.isValid&&vt.texture&&g.init(t,vt,i.renderState)}}for(let ot=0;ot<S.length;ot++){const it=v[ot],yt=S[ot];it!==null&&yt!==void 0&&yt.update(it,Z,c||o)}ht&&ht(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}const lt=new Hp;lt.setAnimationLoop(Lt),this.setAnimationLoop=function(B){ht=B},this.dispose=function(){}}}const Pr=new wi,Ny=new fe;function Fy(r,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,Bp(r)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function i(_,m,y,S,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(_,m):m.isMeshToonMaterial?(s(_,m),d(_,m)):m.isMeshPhongMaterial?(s(_,m),u(_,m)):m.isMeshStandardMaterial?(s(_,m),h(_,m),m.isMeshPhysicalMaterial&&f(_,m,v)):m.isMeshMatcapMaterial?(s(_,m),p(_,m)):m.isMeshDepthMaterial?s(_,m):m.isMeshDistanceMaterial?(s(_,m),g(_,m)):m.isMeshNormalMaterial?s(_,m):m.isLineBasicMaterial?(o(_,m),m.isLineDashedMaterial&&a(_,m)):m.isPointsMaterial?l(_,m,y,S):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Tn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Tn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);const y=t.get(m),S=y.envMap,v=y.envMapRotation;S&&(_.envMap.value=S,Pr.copy(v),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),_.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(Pr)),_.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function o(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function a(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,y,S){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*y,_.scale.value=S*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function u(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function d(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function h(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function f(_,m,y){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=y.texture,_.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function g(_,m){const y=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(y.matrixWorld),_.nearDistance.value=y.shadow.camera.near,_.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Oy(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const v=S.program;n.uniformBlockBinding(y,v)}function c(y,S){let v=i[y.id];v===void 0&&(p(y),v=u(y),i[y.id]=v,y.addEventListener("dispose",_));const R=S.program;n.updateUBOMapping(y,R);const A=t.render.frame;s[y.id]!==A&&(h(y),s[y.id]=A)}function u(y){const S=d();y.__bindingPointIndex=S;const v=r.createBuffer(),R=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,R,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,v),v}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const S=i[y.id],v=y.uniforms,R=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let A=0,T=v.length;A<T;A++){const b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,x=b.length;M<x;M++){const P=b[M];if(f(P,A,M,R)===!0){const N=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let q=0;q<z.length;q++){const $=z[q],W=g($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,N+H,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,H),H+=W.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,S,v,R){const A=y.value,T=S+"_"+v;if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:R[T]=A.clone(),!0;{const b=R[T];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return R[T]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function p(y){const S=y.uniforms;let v=0;const R=16;for(let T=0,b=S.length;T<b;T++){const M=Array.isArray(S[T])?S[T]:[S[T]];for(let x=0,P=M.length;x<P;x++){const N=M[x],z=Array.isArray(N.value)?N.value:[N.value];for(let H=0,q=z.length;H<q;H++){const $=z[H],W=g($),G=v%R,st=G%W.boundary,I=G+st;v+=st,I!==0&&R-I<W.storage&&(v+=R-I),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=W.storage}}}const A=v%R;return A>0&&(v+=R-A),y.__size=v,y.__cache={},this}function g(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function _(y){const S=y.target;S.removeEventListener("dispose",_);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function m(){for(const y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}class By{constructor(t={}){const{canvas:e=Ag(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=mr,this.toneMappingExposure=1;const v=this;let R=!1,A=0,T=0,b=null,M=-1,x=null;const P=new ve,N=new ve;let z=null;const H=new Vt(0);let q=0,$=e.width,W=e.height,G=1,st=null,I=null;const ht=new ve(0,0,$,W),Lt=new ve(0,0,$,W);let lt=!1;const B=new wf;let Z=!1,ot=!1;const it=new fe,yt=new fe,vt=new D,Nt=new ve,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function xt(){return b===null?G:1}let F=n;function X(w,O){return e.getContext(w,O)}try{const w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mf}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){const O="webgl2";if(F=X(O,w),F===null)throw X(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let et,L,rt,Mt,ut,C,E,V,tt,Q,J,dt,pt,St,Yt,ct,_t,kt,Ht,Pt,Zt,Gt,ae,U;function Tt(){et=new Gx(F),et.init(),Gt=new Cy(F,et),L=new Ox(F,et,t,Gt),rt=new by(F,et),L.reverseDepthBuffer&&h&&rt.buffers.depth.setReversed(!0),Mt=new Yx(F),ut=new uy,C=new Ay(F,et,rt,ut,L,Gt,Mt),E=new zx(v),V=new Vx(v),tt=new Qg(F),ae=new Nx(F,tt),Q=new Wx(F,tt,Mt,ae),J=new $x(F,Q,tt,Mt),Ht=new qx(F,L,C),ct=new Bx(ut),dt=new cy(v,E,V,et,L,ae,ct),pt=new Fy(v,ut),St=new hy,Yt=new vy(et),kt=new Ux(v,E,V,rt,J,f,l),_t=new Ey(v,J,L),U=new Oy(F,Mt,L,rt),Pt=new Fx(F,et,Mt),Zt=new Xx(F,et,Mt),Mt.programs=dt.programs,v.capabilities=L,v.extensions=et,v.properties=ut,v.renderLists=St,v.shadowMap=_t,v.state=rt,v.info=Mt}Tt();const K=new Uy(v,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=et.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=et.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize($,W,!1))},this.getSize=function(w){return w.set($,W)},this.setSize=function(w,O,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,W=O,e.width=Math.floor(w*G),e.height=Math.floor(O*G),Y===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set($*G,W*G).floor()},this.setDrawingBufferSize=function(w,O,Y){$=w,W=O,G=Y,e.width=Math.floor(w*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,O,Y,j){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,O,Y,j),rt.viewport(P.copy(ht).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Lt)},this.setScissor=function(w,O,Y,j){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,O,Y,j),rt.scissor(N.copy(Lt).multiplyScalar(G).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(w){rt.setScissorTest(lt=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){I=w},this.getClearColor=function(w){return w.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(w=!0,O=!0,Y=!0){let j=0;if(w){let k=!1;if(b!==null){const ft=b.texture.format;k=ft===Ef||ft===Sf||ft===yf}if(k){const ft=b.texture.type,mt=ft===ji||ft===Jr||ft===Qo||ft===Zs||ft===vf||ft===xf,wt=kt.getClearColor(),Dt=kt.getClearAlpha(),Xt=wt.r,jt=wt.g,Ut=wt.b;mt?(p[0]=Xt,p[1]=jt,p[2]=Ut,p[3]=Dt,F.clearBufferuiv(F.COLOR,0,p)):(g[0]=Xt,g[1]=jt,g[2]=Ut,g[3]=Dt,F.clearBufferiv(F.COLOR,0,g))}else j|=F.COLOR_BUFFER_BIT}O&&(j|=F.DEPTH_BUFFER_BIT),Y&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),St.dispose(),Yt.dispose(),ut.dispose(),E.dispose(),V.dispose(),J.dispose(),ae.dispose(),U.dispose(),dt.dispose(),K.dispose(),K.removeEventListener("sessionstart",At),K.removeEventListener("sessionend",$t),Ot.stop()};function nt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=Mt.autoReset,O=_t.enabled,Y=_t.autoUpdate,j=_t.needsUpdate,k=_t.type;Tt(),Mt.autoReset=w,_t.enabled=O,_t.autoUpdate=Y,_t.needsUpdate=j,_t.type=k}function bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Wt(w){const O=w.target;O.removeEventListener("dispose",Wt),ce(O)}function ce(w){Le(w),ut.remove(w)}function Le(w){const O=ut.get(w).programs;O!==void 0&&(O.forEach(function(Y){dt.releaseProgram(Y)}),w.isShaderMaterial&&dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,Y,j,k,ft){O===null&&(O=at);const mt=k.isMesh&&k.matrixWorld.determinant()<0,wt=Ln(w,O,Y,j,k);rt.setMaterial(j,mt);let Dt=Y.index,Xt=1;if(j.wireframe===!0){if(Dt=Q.getWireframeAttribute(Y),Dt===void 0)return;Xt=2}const jt=Y.drawRange,Ut=Y.attributes.position;let Kt=jt.start*Xt,ue=(jt.start+jt.count)*Xt;ft!==null&&(Kt=Math.max(Kt,ft.start*Xt),ue=Math.min(ue,(ft.start+ft.count)*Xt)),Dt!==null?(Kt=Math.max(Kt,0),ue=Math.min(ue,Dt.count)):Ut!=null&&(Kt=Math.max(Kt,0),ue=Math.min(ue,Ut.count));const de=ue-Kt;if(de<0||de===1/0)return;ae.setup(k,j,wt,Y,Dt);let Be,pe=Pt;if(Dt!==null&&(Be=tt.get(Dt),pe=Zt,pe.setIndex(Be)),k.isMesh)j.wireframe===!0?(rt.setLineWidth(j.wireframeLinewidth*xt()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(k.isLine){let Bt=j.linewidth;Bt===void 0&&(Bt=1),rt.setLineWidth(Bt*xt()),k.isLineSegments?pe.setMode(F.LINES):k.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else k.isPoints?pe.setMode(F.POINTS):k.isSprite&&pe.setMode(F.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)pe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))pe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Bt=k._multiDrawStarts,Ci=k._multiDrawCounts,me=k._multiDrawCount,ri=Dt?tt.get(Dt).bytesPerElement:1,as=ut.get(j).currentProgram.getUniforms();for(let In=0;In<me;In++)as.setValue(F,"_gl_DrawID",In),pe.render(Bt[In]/ri,Ci[In])}else if(k.isInstancedMesh)pe.renderInstances(Kt,de,k.count);else if(Y.isInstancedBufferGeometry){const Bt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ci=Math.min(Y.instanceCount,Bt);pe.renderInstances(Kt,de,Ci)}else pe.render(Kt,de)};function Rt(w,O,Y){w.transparent===!0&&w.side===Jn&&w.forceSinglePass===!1?(w.side=Tn,w.needsUpdate=!0,xe(w,O,Y),w.side=xr,w.needsUpdate=!0,xe(w,O,Y),w.side=Jn):xe(w,O,Y)}this.compile=function(w,O,Y=null){Y===null&&(Y=w),m=Yt.get(Y),m.init(O),S.push(m),Y.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),w!==Y&&w.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();const j=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ft=k.material;if(ft)if(Array.isArray(ft))for(let mt=0;mt<ft.length;mt++){const wt=ft[mt];Rt(wt,Y,k),j.add(wt)}else Rt(ft,Y,k),j.add(ft)}),S.pop(),m=null,j},this.compileAsync=function(w,O,Y=null){const j=this.compile(w,O,Y);return new Promise(k=>{function ft(){if(j.forEach(function(mt){ut.get(mt).currentProgram.isReady()&&j.delete(mt)}),j.size===0){k(w);return}setTimeout(ft,10)}et.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Ft=null;function Jt(w){Ft&&Ft(w)}function At(){Ot.stop()}function $t(){Ot.start()}const Ot=new Hp;Ot.setAnimationLoop(Jt),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(w){Ft=w,K.setAnimationLoop(w),w===null?Ot.stop():Ot.start()},K.addEventListener("sessionstart",At),K.addEventListener("sessionend",$t),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,O,b),m=Yt.get(w,S.length),m.init(O),S.push(m),yt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),B.setFromProjectionMatrix(yt),ot=this.localClippingEnabled,Z=ct.init(this.clippingPlanes,ot),_=St.get(w,y.length),_.init(),y.push(_),K.enabled===!0&&K.isPresenting===!0){const ft=v.xr.getDepthSensingMesh();ft!==null&&qt(ft,O,-1/0,v.sortObjects)}qt(w,O,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(st,I),gt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,gt&&kt.addToRenderList(_,w),this.info.render.frame++,Z===!0&&ct.beginShadows();const Y=m.state.shadowsArray;_t.render(Y,w,O),Z===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=_.opaque,k=_.transmissive;if(m.setupLights(),O.isArrayCamera){const ft=O.cameras;if(k.length>0)for(let mt=0,wt=ft.length;mt<wt;mt++){const Dt=ft[mt];ee(j,k,w,Dt)}gt&&kt.render(w);for(let mt=0,wt=ft.length;mt<wt;mt++){const Dt=ft[mt];Ue(_,w,Dt,Dt.viewport)}}else k.length>0&&ee(j,k,w,O),gt&&kt.render(w),Ue(_,w,O);b!==null&&(C.updateMultisampleRenderTarget(b),C.updateRenderTargetMipmap(b)),w.isScene===!0&&w.onAfterRender(v,w,O),ae.resetDefaultState(),M=-1,x=null,S.pop(),S.length>0?(m=S[S.length-1],Z===!0&&ct.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?_=y[y.length-1]:_=null};function qt(w,O,Y,j){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||B.intersectsSprite(w)){j&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(yt);const mt=J.update(w),wt=w.material;wt.visible&&_.push(w,mt,wt,Y,Nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||B.intersectsObject(w))){const mt=J.update(w),wt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Nt.copy(mt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(yt)),Array.isArray(wt)){const Dt=mt.groups;for(let Xt=0,jt=Dt.length;Xt<jt;Xt++){const Ut=Dt[Xt],Kt=wt[Ut.materialIndex];Kt&&Kt.visible&&_.push(w,mt,Kt,Y,Nt.z,Ut)}}else wt.visible&&_.push(w,mt,wt,Y,Nt.z,null)}}const ft=w.children;for(let mt=0,wt=ft.length;mt<wt;mt++)qt(ft[mt],O,Y,j)}function Ue(w,O,Y,j){const k=w.opaque,ft=w.transmissive,mt=w.transparent;m.setupLightsView(Y),Z===!0&&ct.setGlobalState(v.clippingPlanes,Y),j&&rt.viewport(P.copy(j)),k.length>0&&Se(k,O,Y),ft.length>0&&Se(ft,O,Y),mt.length>0&&Se(mt,O,Y),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function ee(w,O,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new di(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Xi:ji,minFilter:Vr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const ft=m.state.transmissionRenderTarget[j.id],mt=j.viewport||P;ft.setSize(mt.z,mt.w);const wt=v.getRenderTarget();v.setRenderTarget(ft),v.getClearColor(H),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),gt&&kt.render(Y);const Dt=v.toneMapping;v.toneMapping=mr;const Xt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),Z===!0&&ct.setGlobalState(v.clippingPlanes,j),Se(w,Y,j),C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft),et.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Ut=0,Kt=O.length;Ut<Kt;Ut++){const ue=O[Ut],de=ue.object,Be=ue.geometry,pe=ue.material,Bt=ue.group;if(pe.side===Jn&&de.layers.test(j.layers)){const Ci=pe.side;pe.side=Tn,pe.needsUpdate=!0,Ge(de,Y,j,Be,pe,Bt),pe.side=Ci,pe.needsUpdate=!0,jt=!0}}jt===!0&&(C.updateMultisampleRenderTarget(ft),C.updateRenderTargetMipmap(ft))}v.setRenderTarget(wt),v.setClearColor(H,q),Xt!==void 0&&(j.viewport=Xt),v.toneMapping=Dt}function Se(w,O,Y){const j=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ft=w.length;k<ft;k++){const mt=w[k],wt=mt.object,Dt=mt.geometry,Xt=j===null?mt.material:j,jt=mt.group;wt.layers.test(Y.layers)&&Ge(wt,O,Y,Dt,Xt,jt)}}function Ge(w,O,Y,j,k,ft){w.onBeforeRender(v,O,Y,j,k,ft),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(v,O,Y,j,w,ft),k.transparent===!0&&k.side===Jn&&k.forceSinglePass===!1?(k.side=Tn,k.needsUpdate=!0,v.renderBufferDirect(Y,O,j,k,w,ft),k.side=xr,k.needsUpdate=!0,v.renderBufferDirect(Y,O,j,k,w,ft),k.side=Jn):v.renderBufferDirect(Y,O,j,k,w,ft),w.onAfterRender(v,O,Y,j,k,ft)}function xe(w,O,Y){O.isScene!==!0&&(O=at);const j=ut.get(w),k=m.state.lights,ft=m.state.shadowsArray,mt=k.state.version,wt=dt.getParameters(w,k.state,ft,O,Y),Dt=dt.getProgramCacheKey(wt);let Xt=j.programs;j.environment=w.isMeshStandardMaterial?O.environment:null,j.fog=O.fog,j.envMap=(w.isMeshStandardMaterial?V:E).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",Wt),Xt=new Map,j.programs=Xt);let jt=Xt.get(Dt);if(jt!==void 0){if(j.currentProgram===jt&&j.lightsStateVersion===mt)return he(w,wt),jt}else wt.uniforms=dt.getUniforms(w),w.onBeforeCompile(wt,v),jt=dt.acquireProgram(wt,Dt),Xt.set(Dt,jt),j.uniforms=wt.uniforms;const Ut=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ut.clippingPlanes=ct.uniform),he(w,wt),j.needsLights=hn(w),j.lightsStateVersion=mt,j.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),j.currentProgram=jt,j.uniformsList=null,jt}function Me(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=hl.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function he(w,O){const Y=ut.get(w);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Ln(w,O,Y,j,k){O.isScene!==!0&&(O=at),C.resetTextureUnits();const ft=O.fog,mt=j.isMeshStandardMaterial?O.environment:null,wt=b===null?v.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:lo,Dt=(j.isMeshStandardMaterial?V:E).get(j.envMap||mt),Xt=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,jt=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ut=!!Y.morphAttributes.position,Kt=!!Y.morphAttributes.normal,ue=!!Y.morphAttributes.color;let de=mr;j.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(de=v.toneMapping);const Be=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,pe=Be!==void 0?Be.length:0,Bt=ut.get(j),Ci=m.state.lights;if(Z===!0&&(ot===!0||w!==x)){const qn=w===x&&j.id===M;ct.setState(j,w,qn)}let me=!1;j.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ci.state.version||Bt.outputColorSpace!==wt||k.isBatchedMesh&&Bt.batching===!1||!k.isBatchedMesh&&Bt.batching===!0||k.isBatchedMesh&&Bt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Bt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Bt.instancing===!1||!k.isInstancedMesh&&Bt.instancing===!0||k.isSkinnedMesh&&Bt.skinning===!1||!k.isSkinnedMesh&&Bt.skinning===!0||k.isInstancedMesh&&Bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Bt.instancingMorph===!1&&k.morphTexture!==null||Bt.envMap!==Dt||j.fog===!0&&Bt.fog!==ft||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ct.numPlanes||Bt.numIntersection!==ct.numIntersection)||Bt.vertexAlphas!==Xt||Bt.vertexTangents!==jt||Bt.morphTargets!==Ut||Bt.morphNormals!==Kt||Bt.morphColors!==ue||Bt.toneMapping!==de||Bt.morphTargetsCount!==pe)&&(me=!0):(me=!0,Bt.__version=j.version);let ri=Bt.currentProgram;me===!0&&(ri=xe(j,O,k));let as=!1,In=!1,ho=!1;const be=ri.getUniforms(),pi=Bt.uniforms;if(rt.useProgram(ri.program)&&(as=!0,In=!0,ho=!0),j.id!==M&&(M=j.id,In=!0),as||x!==w){rt.buffers.depth.getReversed()?(it.copy(w.projectionMatrix),Rg(it),Pg(it),be.setValue(F,"projectionMatrix",it)):be.setValue(F,"projectionMatrix",w.projectionMatrix),be.setValue(F,"viewMatrix",w.matrixWorldInverse);const Ji=be.map.cameraPosition;Ji!==void 0&&Ji.setValue(F,vt.setFromMatrixPosition(w.matrixWorld)),L.logarithmicDepthBuffer&&be.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&be.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,In=!0,ho=!0)}if(k.isSkinnedMesh){be.setOptional(F,k,"bindMatrix"),be.setOptional(F,k,"bindMatrixInverse");const qn=k.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),be.setValue(F,"boneTexture",qn.boneTexture,C))}k.isBatchedMesh&&(be.setOptional(F,k,"batchingTexture"),be.setValue(F,"batchingTexture",k._matricesTexture,C),be.setOptional(F,k,"batchingIdTexture"),be.setValue(F,"batchingIdTexture",k._indirectTexture,C),be.setOptional(F,k,"batchingColorTexture"),k._colorsTexture!==null&&be.setValue(F,"batchingColorTexture",k._colorsTexture,C));const po=Y.morphAttributes;if((po.position!==void 0||po.normal!==void 0||po.color!==void 0)&&Ht.update(k,Y,ri),(In||Bt.receiveShadow!==k.receiveShadow)&&(Bt.receiveShadow=k.receiveShadow,be.setValue(F,"receiveShadow",k.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(pi.envMap.value=Dt,pi.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&O.environment!==null&&(pi.envMapIntensity.value=O.environmentIntensity),In&&(be.setValue(F,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Te(pi,ho),ft&&j.fog===!0&&pt.refreshFogUniforms(pi,ft),pt.refreshMaterialUniforms(pi,j,G,W,m.state.transmissionRenderTarget[w.id]),hl.upload(F,Me(Bt),pi,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(hl.upload(F,Me(Bt),pi,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&be.setValue(F,"center",k.center),be.setValue(F,"modelViewMatrix",k.modelViewMatrix),be.setValue(F,"normalMatrix",k.normalMatrix),be.setValue(F,"modelMatrix",k.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const qn=j.uniformsGroups;for(let Ji=0,Qi=qn.length;Ji<Qi;Ji++){const ah=qn[Ji];U.update(ah,ri),U.bind(ah,ri)}}return ri}function Te(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function hn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(w,O,Y){ut.get(w.texture).__webglTexture=O,ut.get(w.depthTexture).__webglTexture=Y;const j=ut.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const Y=ut.get(w);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,Y=0){b=w,A=O,T=Y;let j=!0,k=null,ft=!1,mt=!1;if(w){const Dt=ut.get(w);if(Dt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(F.FRAMEBUFFER,null),j=!1;else if(Dt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Dt.__hasExternalTextures)C.rebindTextures(w,ut.get(w.texture).__webglTexture,ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ut=w.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&ut.has(Ut)&&(w.width!==Ut.image.width||w.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(mt=!0);const jt=ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(jt[O])?k=jt[O][Y]:k=jt[O],ft=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?k=ut.get(w).__webglMultisampledFramebuffer:Array.isArray(jt)?k=jt[Y]:k=jt,P.copy(w.viewport),N.copy(w.scissor),z=w.scissorTest}else P.copy(ht).multiplyScalar(G).floor(),N.copy(Lt).multiplyScalar(G).floor(),z=lt;if(rt.bindFramebuffer(F.FRAMEBUFFER,k)&&j&&rt.drawBuffers(w,k),rt.viewport(P),rt.scissor(N),rt.setScissorTest(z),ft){const Dt=ut.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Dt.__webglTexture,Y)}else if(mt){const Dt=ut.get(w.texture),Xt=O||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,Y||0,Xt)}M=-1},this.readRenderTargetPixels=function(w,O,Y,j,k,ft,mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(wt=wt[mt]),wt){rt.bindFramebuffer(F.FRAMEBUFFER,wt);try{const Dt=w.texture,Xt=Dt.format,jt=Dt.type;if(!L.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!L.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-j&&Y>=0&&Y<=w.height-k&&F.readPixels(O,Y,j,k,Gt.convert(Xt),Gt.convert(jt),ft)}finally{const Dt=b!==null?ut.get(b).__webglFramebuffer:null;rt.bindFramebuffer(F.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(w,O,Y,j,k,ft,mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(wt=wt[mt]),wt){const Dt=w.texture,Xt=Dt.format,jt=Dt.type;if(!L.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-j&&Y>=0&&Y<=w.height-k){rt.bindFramebuffer(F.FRAMEBUFFER,wt);const Ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(O,Y,j,k,Gt.convert(Xt),Gt.convert(jt),0);const Kt=b!==null?ut.get(b).__webglFramebuffer:null;rt.bindFramebuffer(F.FRAMEBUFFER,Kt);const ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cg(F,ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.deleteBuffer(Ut),F.deleteSync(ue),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,Y=0){w.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const j=Math.pow(2,-Y),k=Math.floor(w.image.width*j),ft=Math.floor(w.image.height*j),mt=O!==null?O.x:0,wt=O!==null?O.y:0;C.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,mt,wt,k,ft),rt.unbindTexture()},this.copyTextureToTexture=function(w,O,Y=null,j=null,k=0){w.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],O=arguments[2],k=arguments[3]||0,Y=null);let ft,mt,wt,Dt,Xt,jt,Ut,Kt,ue;const de=w.isCompressedTexture?w.mipmaps[k]:w.image;Y!==null?(ft=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Dt=Y.min.x,Xt=Y.min.y,jt=Y.isBox3?Y.min.z:0):(ft=de.width,mt=de.height,wt=de.depth||1,Dt=0,Xt=0,jt=0),j!==null?(Ut=j.x,Kt=j.y,ue=j.z):(Ut=0,Kt=0,ue=0);const Be=Gt.convert(O.format),pe=Gt.convert(O.type);let Bt;O.isData3DTexture?(C.setTexture3D(O,0),Bt=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Bt=F.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Bt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const Ci=F.getParameter(F.UNPACK_ROW_LENGTH),me=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ri=F.getParameter(F.UNPACK_SKIP_PIXELS),as=F.getParameter(F.UNPACK_SKIP_ROWS),In=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,de.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,jt);const ho=w.isDataArrayTexture||w.isData3DTexture,be=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const pi=ut.get(w),po=ut.get(O),qn=ut.get(pi.__renderTarget),Ji=ut.get(po.__renderTarget);rt.bindFramebuffer(F.READ_FRAMEBUFFER,qn.__webglFramebuffer),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ji.__webglFramebuffer);for(let Qi=0;Qi<wt;Qi++)ho&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.get(w).__webglTexture,k,jt+Qi),w.isDepthTexture?(be&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.get(O).__webglTexture,k,ue+Qi),F.blitFramebuffer(Dt,Xt,ft,mt,Ut,Kt,ft,mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):be?F.copyTexSubImage3D(Bt,k,Ut,Kt,ue+Qi,Dt,Xt,ft,mt):F.copyTexSubImage2D(Bt,k,Ut,Kt,ue+Qi,Dt,Xt,ft,mt);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else be?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Bt,k,Ut,Kt,ue,ft,mt,wt,Be,pe,de.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Bt,k,Ut,Kt,ue,ft,mt,wt,Be,de.data):F.texSubImage3D(Bt,k,Ut,Kt,ue,ft,mt,wt,Be,pe,de):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,k,Ut,Kt,ft,mt,Be,pe,de.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,k,Ut,Kt,de.width,de.height,Be,de.data):F.texSubImage2D(F.TEXTURE_2D,k,Ut,Kt,ft,mt,Be,pe,de);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ci),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ri),F.pixelStorei(F.UNPACK_SKIP_ROWS,as),F.pixelStorei(F.UNPACK_SKIP_IMAGES,In),k===0&&O.generateMipmaps&&F.generateMipmap(Bt),rt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,Y=null,j=null,k=0){return w.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,j=arguments[1]||null,w=arguments[2],O=arguments[3],k=arguments[4]||0),Po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,Y,j,k)},this.initRenderTarget=function(w){ut.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),rt.unbindTexture()},this.resetState=function(){A=0,T=0,b=null,rt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class qp extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new D;class bl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new bl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $p extends Er{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ss;const xo=new D,Es=new D,Ts=new D,bs=new zt,Mo=new zt,jp=new fe,Oa=new D,yo=new D,Ba=new D,sd=new zt,Tc=new zt,od=new zt;class ky extends Ve{constructor(t=new $p){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new tn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zy(e,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new bl(n,3,0,!1)),Ss.setAttribute("uv",new bl(n,2,3,!1))}this.geometry=Ss,this.material=t,this.center=new zt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),jp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-Ts.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const o=this.center;za(Oa.set(-.5,-.5,0),Ts,o,Es,i,s),za(yo.set(.5,-.5,0),Ts,o,Es,i,s),za(Ba.set(.5,.5,0),Ts,o,Es,i,s),sd.set(0,0),Tc.set(1,0),od.set(1,1);let a=t.ray.intersectTriangle(Oa,yo,Ba,!1,xo);if(a===null&&(za(yo.set(-.5,.5,0),Ts,o,Es,i,s),Tc.set(0,1),a=t.ray.intersectTriangle(Oa,Ba,yo,!1,xo),a===null))return;const l=t.ray.origin.distanceTo(xo);l<t.near||l>t.far||e.push({distance:l,point:xo.clone(),uv:Qn.getInterpolation(xo,Oa,yo,Ba,sd,Tc,od,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function za(r,t,e,n,i,s){bs.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Mo.x=s*bs.x-i*bs.y,Mo.y=i*bs.x+s*bs.y):Mo.copy(bs),r.copy(t),r.x+=Mo.x,r.y+=Mo.y,r.applyMatrix4(jp)}class Hy extends rn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Wn,u=Wn,d,h){super(null,o,a,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ad extends wn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ws=new fe,ld=new fe,ka=[],cd=new rs,Vy=new fe,So=new Ae,Eo=new ss;class Gy extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ad(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vy)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),cd.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(cd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Eo.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ws),ld.multiplyMatrices(n,ws),So.matrixWorld=ld,So.raycast(t,ka);for(let o=0,a=ka.length;o<a;o++){const l=ka[o];l.instanceId=s,l.object=this,e.push(l)}ka.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ad(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hy(new Float32Array(i*this.count),i,this.count,Mf,Mi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Cf extends Er{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wl=new D,Al=new D,ud=new fe,To=new Vl,Ha=new ss,bc=new D,fd=new D;class Ou extends Ve{constructor(t=new tn,e=new Cf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)wl.fromBufferAttribute(e,i-1),Al.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=wl.distanceTo(Al);t.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(i),Ha.radius+=s,t.ray.intersectsSphere(Ha)===!1)return;ud.copy(i).invert(),To.copy(t.ray).applyMatrix4(ud);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,_=p-1;g<_;g+=c){const m=u.getX(g),y=u.getX(g+1),S=Va(this,t,To,l,m,y);S&&e.push(S)}if(this.isLineLoop){const g=u.getX(p-1),_=u.getX(f),m=Va(this,t,To,l,g,_);m&&e.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,_=p-1;g<_;g+=c){const m=Va(this,t,To,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){const g=Va(this,t,To,l,p-1,f);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Va(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(wl.fromBufferAttribute(o,i),Al.fromBufferAttribute(o,s),e.distanceSqToSegment(wl,Al,bc,fd)>n)return;bc.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(bc);if(!(l<t.near||l>t.far))return{distance:l,point:fd.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}class Wy extends Ou{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Kp extends Er{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const hd=new fe,Bu=new Vl,Ga=new ss,Wa=new D;class Xy extends Ve{constructor(t=new tn,e=new Kp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(i),Ga.radius+=s,t.ray.intersectsSphere(Ga)===!1)return;hd.copy(i).invert(),Bu.copy(t.ray).applyMatrix4(hd);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,g=f;p<g;p++){const _=c.getX(p);Wa.fromBufferAttribute(d,_),dd(Wa,_,l,i,t,e,this)}}else{const h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,g=f;p<g;p++)Wa.fromBufferAttribute(d,p),dd(Wa,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function dd(r,t,e,n,i,s,o){const a=Bu.distanceSqToPoint(r);if(a<e){const l=new D;Bu.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Yy extends rn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qy{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new zt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,i=[],s=[],o=[],a=new D,l=new fe;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(en(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(en(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Rf(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Xa=new D,wc=new Rf,Ac=new Rf,Cc=new Rf;class Rc extends qy{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Xa.subVectors(i[0],i[1]).add(i[0]),c=Xa);const d=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Xa.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(u),f);g<1e-4&&(g=1),p<1e-4&&(p=g),_<1e-4&&(_=g),wc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,g,_),Ac.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,g,_),Cc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,g,_)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Ac.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Cc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(wc.calc(l),Ac.calc(l),Cc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Pf extends tn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(s.slice(),3)),this.setAttribute("uv",new Oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const S=new D,v=new D,R=new D;for(let A=0;A<e.length;A+=3)f(e[A+0],S),f(e[A+1],v),f(e[A+2],R),l(S,v,R,y)}function l(y,S,v,R){const A=R+1,T=[];for(let b=0;b<=A;b++){T[b]=[];const M=y.clone().lerp(v,b/A),x=S.clone().lerp(v,b/A),P=A-b;for(let N=0;N<=P;N++)N===0&&b===A?T[b][N]=M:T[b][N]=M.clone().lerp(x,N/P)}for(let b=0;b<A;b++)for(let M=0;M<2*(A-b)-1;M++){const x=Math.floor(M/2);M%2===0?(h(T[b][x+1]),h(T[b+1][x]),h(T[b][x])):(h(T[b][x+1]),h(T[b+1][x+1]),h(T[b+1][x]))}}function c(y){const S=new D;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(y),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function u(){const y=new D;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];const v=_(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;o.push(v,1-R)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){const S=o[y+0],v=o[y+2],R=o[y+4],A=Math.max(S,v,R),T=Math.min(S,v,R);A>.9&&T<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function f(y,S){const v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){const y=new D,S=new D,v=new D,R=new D,A=new zt,T=new zt,b=new zt;for(let M=0,x=0;M<s.length;M+=9,x+=6){y.set(s[M+0],s[M+1],s[M+2]),S.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),A.set(o[x+0],o[x+1]),T.set(o[x+2],o[x+3]),b.set(o[x+4],o[x+5]),R.copy(y).add(S).add(v).divideScalar(3);const P=_(R);g(A,x+0,y,P),g(T,x+2,S,P),g(b,x+4,v,P)}}function g(y,S,v,R){R<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=R/2/Math.PI+.5)}function _(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pf(t.vertices,t.indices,t.radius,t.details)}}class Df extends Pf{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Df(t.radius,t.detail)}}class Lf extends tn{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let d=t;const h=(e-t)/i,f=new D,p=new zt;for(let g=0;g<=i;g++){for(let _=0;_<=n;_++){const m=s+_/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}d+=h}for(let g=0;g<i;g++){const _=g*(n+1);for(let m=0;m<n;m++){const y=m+_,S=y,v=y+n+1,R=y+n+2,A=y+1;a.push(S,v,A),a.push(v,R,A)}}this.setIndex(a),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ci extends tn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new D,h=new D,f=[],p=[],g=[],_=[];for(let m=0;m<=n;m++){const y=[],S=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const A=R/e;d.x=-t*Math.cos(i+A*s)*Math.sin(o+S*a),d.y=t*Math.cos(o+S*a),d.z=t*Math.sin(i+A*s)*Math.sin(o+S*a),p.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),_.push(A+v,1-S),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const S=u[m][y+1],v=u[m][y],R=u[m+1][y],A=u[m+1][y+1];(m!==0||o>0)&&f.push(S,v,A),(m!==n-1||l<Math.PI)&&f.push(v,R,A)}this.setIndex(f),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $y extends Je{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class cr extends Er{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pp,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const pd={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Zp{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}}const jy=new Zp;class If{constructor(t){this.manager=t!==void 0?t:jy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}If.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ky extends If{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=pd.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=ea("img");function l(){u(),pd.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(d){u(),i&&i(d),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Zy extends If{constructor(t){super(t)}load(t,e,n,i){const s=new rn,o=new Ky(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Uf extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Pc=new fe,md=new D,_d=new D;class Jp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wf,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),Pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const gd=new fe,bo=new D,Dc=new D;class Jy extends Jp{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),bo.setFromMatrixPosition(t.matrixWorld),n.position.copy(bo),Dc.copy(n.position),Dc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dc),n.updateMatrixWorld(),i.makeTranslation(-bo.x,-bo.y,-bo.z),gd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd)}}class Qp extends Uf{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jy}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Qy extends Jp{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zu extends Uf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Qy}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class tm extends Uf{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class em{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=vd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function vd(){return performance.now()}const xd=new fe;class tS{constructor(t,e,n=0,i=1/0){this.ray=new Vl(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new bf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(t,e=!0,n=[]){return ku(t,this,n,e),n.sort(Md),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)ku(t[i],this,n,e);return n.sort(Md),n}}function Md(r,t){return r.distance-t.distance}function ku(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)ku(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mf);function Oi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function nm(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Xn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},to={duration:.5,overwrite:!1,delay:0},Nf,un,Ce,ti=1e8,Ee=1/ti,Hu=Math.PI*2,eS=Hu/4,nS=0,im=Math.sqrt,iS=Math.cos,rS=Math.sin,Qe=function(t){return typeof t=="string"},Ie=function(t){return typeof t=="function"},Ki=function(t){return typeof t=="number"},Ff=function(t){return typeof t>"u"},Ai=function(t){return typeof t=="object"},An=function(t){return t!==!1},Of=function(){return typeof window<"u"},Ya=function(t){return Ie(t)||Qe(t)},rm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},fn=Array.isArray,Vu=/(?:-?\.?\d|\.)+/gi,sm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Us=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Lc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,om=/[+-]=-?[.\d]+/,am=/[^,'"\[\]\s]+/gi,sS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Pe,mi,Gu,Bf,Yn={},Cl={},lm,cm=function(t){return(Cl=Qr(t,Yn))&&Dn},zf=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ia=function(t,e){return!e&&console.warn(t)},um=function(t,e){return t&&(Yn[t]=e)&&Cl&&(Cl[t]=e)||Yn},ra=function(){return 0},oS={suppressEvents:!0,isStart:!0,kill:!1},dl={suppressEvents:!0,kill:!1},aS={suppressEvents:!0},kf={},_r=[],Wu={},fm,Bn={},Ic={},yd=30,pl=[],Hf="",Vf=function(t){var e=t[0],n,i;if(Ai(e)||Ie(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=pl.length;i--&&!pl[i].targetTest(e););n=pl[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Nm(t[i],n)))||t.splice(i,1);return t},Xr=function(t){return t._gsap||Vf(ei(t))[0]._gsap},hm=function(t,e,n){return(n=t[e])&&Ie(n)?t[e]():Ff(n)&&t.getAttribute&&t.getAttribute(e)||n},Cn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ne=function(t){return Math.round(t*1e5)/1e5||0},Ze=function(t){return Math.round(t*1e7)/1e7||0},Hs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},lS=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},Rl=function(){var t=_r.length,e=_r.slice(0),n,i;for(Wu={},_r.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},dm=function(t,e,n,i){_r.length&&!un&&Rl(),t.render(e,n,un&&e<0&&(t._initted||t._startAt)),_r.length&&!un&&Rl()},pm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(am).length<2?e:Qe(t)?t.trim():t},mm=function(t){return t},ii=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},cS=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Qr=function(t,e){for(var n in e)t[n]=e[n];return t},Sd=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Ai(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},Pl=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Ho=function(t){var e=t.parent||Pe,n=t.keyframes?cS(fn(t.keyframes)):ii;if(An(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},uS=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},_m=function(t,e,n,i,s){var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Yl=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Mr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Yr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},fS=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Xu=function(t,e,n,i){return t._startAt&&(un?t._startAt.revert(dl):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},hS=function r(t){return!t||t._ts&&r(t.parent)},Ed=function(t){return t._repeat?eo(t._tTime,t=t.duration()+t._rDelay)*t:0},eo=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},Dl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ql=function(t){return t._end=Ze(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ee)||0))},$l=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ze(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ql(t),n._dirty||Yr(n,t)),t},gm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Dl(t.rawTime(),e),(!e._dur||ma(0,e.totalDuration(),n)-e._tTime>Ee)&&e.render(n,!0)),Yr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ee}},vi=function(t,e,n,i){return e.parent&&Mr(e),e._start=Ze((Ki(n)?n:n||t!==Pe?jn(t,n,e):t._time)+e._delay),e._end=Ze(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),_m(t,e,"_first","_last",t._sort?"_start":0),Yu(e)||(t._recent=e),i||gm(t,e),t._ts<0&&$l(t,t._tTime),t},vm=function(t,e){return(Yn.ScrollTrigger||zf("scrollTrigger",e))&&Yn.ScrollTrigger.create(e,t)},xm=function(t,e,n,i,s){if(Wf(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!un&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&fm!==Hn.frame)return _r.push(t),t._lazy=[s,i],1},dS=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Yu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},pS=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&dS(t)&&!(!t._initted&&Yu(t))||(t._ts<0||t._dp._ts<0)&&!Yu(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=ma(0,t._tDur,e),u=eo(l,a),t._yoyo&&u&1&&(o=1-o),u!==eo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||un||i||t._zTime===Ee||!e&&t._zTime){if(!t._initted&&xm(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?Ee:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Xu(t,e,n,!0),t._onUpdate&&!n&&Gn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Gn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Mr(t,1),!n&&!un&&(Gn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},mS=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},no=function(t,e,n,i){var s=t._repeat,o=Ze(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:Ze(o*(s+1)+t._rDelay*s):o,a>0&&!i&&$l(t,t._tTime=t._tDur*a),t.parent&&ql(t),n||Yr(t.parent,t),t},Td=function(t){return t instanceof yn?Yr(t):no(t,t._dur)},_S={_start:0,endTime:ra,totalDuration:ra},jn=function r(t,e,n){var i=t.labels,s=t._recent||_S,o=t.duration()>=ti?s.endTime(!1):t._dur,a,l,c;return Qe(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(fn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Vo=function(t,e,n){var i=Ki(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=An(l.vars.inherit)&&l.parent;o.immediateRender=An(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new He(e[0],o,e[s+1])},Tr=function(t,e){return t||t===0?e(t):e},ma=function(t,e,n){return n<t?t:n>e?e:n},cn=function(t,e){return!Qe(t)||!(e=sS.exec(t))?"":e[1]},gS=function(t,e,n){return Tr(n,function(i){return ma(t,e,i)})},qu=[].slice,Mm=function(t,e){return t&&Ai(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Ai(t[0]))&&!t.nodeType&&t!==mi},vS=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return Qe(i)&&!e||Mm(i,1)?(s=n).push.apply(s,ei(i)):n.push(i)})||n},ei=function(t,e,n){return Ce&&!e&&Ce.selector?Ce.selector(t):Qe(t)&&!n&&(Gu||!io())?qu.call((e||Bf).querySelectorAll(t),0):fn(t)?vS(t,n):Mm(t)?qu.call(t,0):t?[t]:[]},$u=function(t){return t=ei(t)[0]||ia("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return ei(e,n.querySelectorAll?n:n===t?ia("Invalid scope")||Bf.createElement("div"):t)}},ym=function(t){return t.sort(function(){return .5-Math.random()})},Sm=function(t){if(Ie(t))return t;var e=Ai(t)?t:{each:t},n=qr(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,d=i;return Qe(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(h,f,p){var g=(p||e).length,_=o[g],m,y,S,v,R,A,T,b,M;if(!_){if(M=e.grid==="auto"?0:(e.grid||[1,ti])[1],!M){for(T=-ti;T<(T=p[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(_=o[g]=[],m=l?Math.min(M,g)*u-.5:i%M,y=M===ti?0:l?g*d/M-.5:i/M|0,T=0,b=ti,A=0;A<g;A++)S=A%M-m,v=y-(A/M|0),_[A]=R=c?Math.abs(c==="y"?v:S):im(S*S+v*v),R>T&&(T=R),R<b&&(b=R);i==="random"&&ym(_),_.max=T-b,_.min=b,_.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(M>g?g-1:c?c==="y"?g/M:M:Math.max(M,g/M))||0)*(i==="edges"?-1:1),_.b=g<0?s-g:s,_.u=cn(e.amount||e.each)||0,n=n&&g<0?Lm(n):n}return g=(_[h]-_.min)/_.max||0,Ze(_.b+(n?n(g):g)*_.v)+_.u}},ju=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Ze(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Ki(n)?0:cn(n))}},Em=function(t,e){var n=fn(t),i,s;return!n&&Ai(t)&&(i=n=t.radius||ti,t.values?(t=ei(t.values),(s=!Ki(t[0]))&&(i*=i)):t=ju(t.increment)),Tr(e,n?Ie(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=ti,u=0,d=t.length,h,f;d--;)s?(h=t[d].x-a,f=t[d].y-l,h=h*h+f*f):h=Math.abs(t[d]-a),h<c&&(c=h,u=d);return u=!i||c<=i?t[u]:o,s||u===o||Ki(o)?u:u+cn(o)}:ju(t))},Tm=function(t,e,n,i){return Tr(fn(t)?!e:n===!0?!!(n=0):!i,function(){return fn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},xS=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},MS=function(t,e){return function(n){return t(parseFloat(n))+(e||cn(n))}},yS=function(t,e,n){return wm(t,e,0,1,n)},bm=function(t,e,n){return Tr(n,function(i){return t[~~e(i)]})},SS=function r(t,e,n){var i=e-t;return fn(t)?bm(t,r(0,t.length),e):Tr(n,function(s){return(i+(s-t)%i)%i+t})},ES=function r(t,e,n){var i=e-t,s=i*2;return fn(t)?bm(t,r(0,t.length-1),e):Tr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},sa=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?am:Vu),n+=t.substr(e,i-e)+Tm(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},wm=function(t,e,n,i,s){var o=e-t,a=i-n;return Tr(s,function(l){return n+((l-t)/o*a||0)})},TS=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=Qe(t),a={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(fn(t)&&!fn(e)){for(u=[],d=t.length,h=d-2,c=1;c<d;c++)u.push(r(t[c-1],t[c]));d--,s=function(p){p*=d;var g=Math.min(h,~~p);return u[g](p-g)},n=e}else i||(t=Qr(fn(t)?[]:{},t));if(!u){for(l in e)Gf.call(a,t,l,"get",e[l]);s=function(p){return qf(p,a)||(o?t.p:t)}}}return Tr(n,s)},bd=function(t,e,n){var i=t.labels,s=ti,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Gn=function(t,e,n){var i=t.vars,s=i[e],o=Ce,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&_r.length&&Rl(),a&&(Ce=a),u=l?s.apply(c,l):s.call(c),Ce=o,u},Lo=function(t){return Mr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!un),t.progress()<1&&Gn(t,"onInterrupt"),t},Ns,Am=[],Cm=function(t){if(t)if(t=!t.name&&t.default||t,Of()||t.headless){var e=t.name,n=Ie(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:ra,render:qf,add:Gf,kill:kS,modifier:zS,rawVars:0},o={targetTest:0,get:0,getSetter:Yf,aliases:{},register:0};if(io(),t!==i){if(Bn[e])return;ii(i,ii(Pl(t,s),o)),Qr(i.prototype,Qr(s,Pl(t,o))),Bn[i.prop=e]=i,t.targetTest&&(pl.push(i),kf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}um(e,i),t.register&&t.register(Dn,i,Rn)}else Am.push(t)},ye=255,Io={aqua:[0,ye,ye],lime:[0,ye,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ye],navy:[0,0,128],white:[ye,ye,ye],olive:[128,128,0],yellow:[ye,ye,0],orange:[ye,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ye,0,0],pink:[ye,192,203],cyan:[0,ye,ye],transparent:[ye,ye,ye,0]},Uc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ye+.5|0},Rm=function(t,e,n){var i=t?Ki(t)?[t>>16,t>>8&ye,t&ye]:0:Io.black,s,o,a,l,c,u,d,h,f,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Io[t])i=Io[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&ye,i&ye,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&ye,t&ye]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(Vu),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Uc(l+1/3,s,o),i[1]=Uc(l,s,o),i[2]=Uc(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(sm),n&&i.length<4&&(i[3]=1),i}else i=t.match(Vu)||Io.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/ye,o=i[1]/ye,a=i[2]/ye,d=Math.max(s,o,a),h=Math.min(s,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(o-a)/f+(o<a?6:0):d===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Pm=function(t){var e=[],n=[],i=-1;return t.split(gr).forEach(function(s){var o=s.match(Us)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},wd=function(t,e,n){var i="",s=(t+i).match(gr),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return t;if(s=s.map(function(h){return(h=Rm(h,e,1))&&o+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=Pm(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(gr,"1").split(Us),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(gr),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},gr=function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Io)r+="|"+t+"\\b";return new RegExp(r+")","gi")}(),bS=/hsl[a]?\(/,Dm=function(t){var e=t.join(" "),n;if(gr.lastIndex=0,gr.test(e))return n=bS.test(e),t[1]=wd(t[1],n),t[0]=wd(t[0],n,Pm(t[1])),!0},oa,Hn=function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,h,f,p=function g(_){var m=r()-i,y=_===!0,S,v,R,A;if((m>t||m<0)&&(n+=m-e),i+=m,R=i-n,S=R-o,(S>0||y)&&(A=++d.frame,h=R-d.time*1e3,d.time=R=R/1e3,o+=S+(S>=s?4:s-S),v=1),y||(l=c(g)),v)for(f=0;f<a.length;f++)a[f](R,h,A,_)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(_){return h/(1e3/(_||60))},wake:function(){lm&&(!Gu&&Of()&&(mi=Gu=window,Bf=mi.document||{},Yn.gsap=Dn,(mi.gsapVersions||(mi.gsapVersions=[])).push(Dn.version),cm(Cl||mi.GreenSockGlobals||!mi.gsap&&mi||{}),Am.forEach(Cm)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(_){return setTimeout(_,o-d.time*1e3+1|0)},oa=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),oa=0,c=ra},lagSmoothing:function(_,m){t=_||1/0,e=Math.min(m||33,t)},fps:function(_){s=1e3/(_||240),o=d.time*1e3+s},add:function(_,m,y){var S=m?function(v,R,A,T){_(v,R,A,T),d.remove(S)}:_;return d.remove(_),a[y?"unshift":"push"](S),io(),S},remove:function(_,m){~(m=a.indexOf(_))&&a.splice(m,1)&&f>=m&&f--},_listeners:a},d}(),io=function(){return!oa&&Hn.wake()},oe={},wS=/^[\d.\-M][\d.\-,\s]/,AS=/["']/g,CS=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(AS,"").trim():+c,i=l.substr(a+1).trim();return e},RS=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},PS=function(t){var e=(t+"").split("("),n=oe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[CS(e[1])]:RS(t).split(",").map(pm)):oe._CE&&wS.test(t)?oe._CE("",t):n},Lm=function(t){return function(e){return 1-t(1-e)}},Im=function r(t,e){for(var n=t._first,i;n;)n instanceof yn?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},qr=function(t,e){return t&&(Ie(t)?t:oe[t]||PS(t))||e},os=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Cn(t,function(a){oe[a]=Yn[a]=s,oe[o=a.toLowerCase()]=n;for(var l in s)oe[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=oe[a+"."+l]=s[l]}),s},Um=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Nc=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Hu*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*rS((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Um(a);return s=Hu/s,l.config=function(c,u){return r(t,c,u)},l},Fc=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Um(n);return i.config=function(s){return r(t,s)},i};Cn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;os(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});oe.Linear.easeNone=oe.none=oe.Linear.easeIn;os("Elastic",Nc("in"),Nc("out"),Nc());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};os("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);os("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});os("Circ",function(r){return-(im(1-r*r)-1)});os("Sine",function(r){return r===1?1:-iS(r*eS)+1});os("Back",Fc("in"),Fc("out"),Fc());oe.SteppedEase=oe.steps=Yn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ee;return function(a){return((i*ma(0,o,a)|0)+s)*n}}};to.ease=oe["quad.out"];Cn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Hf+=r+","+r+"Params,"});var Nm=function(t,e){this.id=nS++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:hm,this.set=e?e.getSetter:Yf},aa=function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,no(this,+e.duration,1,1),this.data=e.data,Ce&&(this._ctx=Ce,Ce.data.push(this)),oa||Hn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,no(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(io(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for($l(this,n),!s._dp||s.parent||gm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&vi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ee||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),dm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ed(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ed(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?eo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ee?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Dl(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ee?0:this._rts,this.totalTime(ma(-Math.abs(this._delay),this._tDur,s),i!==!1),ql(this),fS(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(io(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ee&&(this._tTime-=Ee)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&vi(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(An(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Dl(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=aS);var i=un;return un=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),un=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Td(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Td(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(jn(this,n),An(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,An(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ee:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ee,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ee)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=Ie(n)?n:mm,a=function(){var c=i.then;i.then=null,Ie(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){Lo(this)},r}();ii(aa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ee,_prom:0,_ps:!1,_rts:1});var yn=function(r){nm(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=An(n.sortChildren),Pe&&vi(n.parent||Pe,Oi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&vm(Oi(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Vo(0,arguments,this),this},e.from=function(i,s,o){return Vo(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Vo(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,Ho(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new He(i,s,jn(this,o),1),this},e.call=function(i,s,o){return vi(this,He.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new He(i,o,jn(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Ho(o).immediateRender=An(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,Ho(a).immediateRender=An(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Ze(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,p,g,_,m,y,S,v,R,A,T;if(this!==Pe&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,v=this._start,S=this._ts,m=!S,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,_=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(_*100+i,s,o);if(h=Ze(u%_),u===l?(g=this._repeat,h=c):(g=~~(u/_),g&&g===u/_&&(h=c,g--),h>c&&(h=c)),R=eo(this._tTime,_),!a&&this._tTime&&R!==g&&this._tTime-R*_-this._dur<=0&&(R=g),A&&g&1&&(h=c-h,T=1),g!==R&&!this._lock){var b=A&&R&1,M=b===(A&&g&1);if(g<R&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(T?0:Ze(g*_)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Gn(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Im(this,T)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=mS(this,Ze(a),Ze(h)),y&&(u-=h-(h=y._start))),this._tTime=u,this._time=h,this._act=!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&!s&&!g&&(Gn(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||h>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!m){y=0,p&&(u+=this._zTime=-Ee);break}}f=p}else{f=this._last;for(var x=i<0?i:h;f;){if(p=f._prev,(f._act||x<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(x-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(x-f._start)*f._ts,s,o||un&&(f._initted||f._startAt)),h!==this._time||!this._ts&&!m){y=0,p&&(u+=this._zTime=x?-Ee:Ee);break}}f=p}}if(y&&!s&&(this.pause(),y.render(h>=a?0:-Ee)._zTime=h>=a?1:-1,this._ts))return this._start=v,ql(this),this.render(i,s,o);this._onUpdate&&!s&&Gn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Mr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(Gn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Ki(s)||(s=jn(this,s,i)),!(i instanceof aa)){if(fn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(Qe(i))return this.addLabel(i,s);if(Ie(i))i=He.delayedCall(0,i);else return this}return this!==i?vi(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-ti);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof He?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return Qe(i)?this.removeLabel(i):Ie(i)?this.killTweensOf(i):(Yl(this,i),i===this._recent&&(this._recent=this._last),Yr(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ze(Hn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=jn(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=He.delayedCall(0,s||ra,o);return a.data="isPause",this._hasPause=1,vi(this,a,jn(this,i))},e.removePause=function(i){var s=this._first;for(i=jn(this,i);s;)s._start===i&&s.data==="isPause"&&Mr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)ur!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=ei(i),l=this._first,c=Ki(s),u;l;)l instanceof He?lS(l._targets,a)&&(c?(!ur||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=jn(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,p=He.to(o,ii({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ee,onStart:function(){if(o.pause(),!f){var _=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==_&&no(p,_,0,1).render(p._time,!0,!0),f=1}u&&u.apply(p,d||[])}},s));return h?p.render(0):p},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,ii({startAt:{time:jn(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),bd(this,jn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),bd(this,jn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ee)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Yr(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Yr(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=ti,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,vi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;no(o,o===Pe&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Pe._ts&&(dm(Pe,Dl(i,Pe)),fm=Hn.frame),Hn.frame>=yd){yd+=Xn.autoSleep||120;var s=Pe._first;if((!s||!s._ts)&&Xn.autoSleep&&Hn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Hn.sleep()}}},t}(aa);ii(yn.prototype,{_lock:0,_hasPause:0,_forcing:0});var DS=function(t,e,n,i,s,o,a){var l=new Rn(this._pt,t,e,0,1,Hm,null,s),c=0,u=0,d,h,f,p,g,_,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=sa(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),h=n.match(Lc)||[];d=Lc.exec(i);)p=d[0],g=i.substring(c,d.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),p!==h[u++]&&(_=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:_,c:p.charAt(1)==="="?Hs(_,p)-_:parseFloat(p)-_,m:f&&f<4?Math.round:0},c=Lc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(om.test(i)||m)&&(l.e=0),this._pt=l,l},Gf=function(t,e,n,i,s,o,a,l,c,u){Ie(i)&&(i=i(s||0,t,o));var d=t[e],h=n!=="get"?n:Ie(d)?c?t[e.indexOf("set")||!Ie(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,f=Ie(d)?c?FS:zm:Xf,p;if(Qe(i)&&(~i.indexOf("random(")&&(i=sa(i)),i.charAt(1)==="="&&(p=Hs(h,i)+(cn(h)||0),(p||p===0)&&(i=p))),!u||h!==i||Ku)return!isNaN(h*i)&&i!==""?(p=new Rn(this._pt,t,e,+h||0,i-(h||0),typeof d=="boolean"?BS:km,0,f),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!d&&!(e in t)&&zf(e,i),DS.call(this,t,e,h,i,f,l||Xn.stringFilter,c))},LS=function(t,e,n,i,s){if(Ie(t)&&(t=Go(t,s,e,n,i)),!Ai(t)||t.style&&t.nodeType||fn(t)||rm(t))return Qe(t)?Go(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=Go(t[a],s,e,n,i);return o},Fm=function(t,e,n,i,s,o){var a,l,c,u;if(Bn[t]&&(a=new Bn[t]).init(s,a.rawVars?e[t]:LS(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Rn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Ns))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ur,Ku,Wf=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,p=t._dur,g=t._startAt,_=t._targets,m=t.parent,y=m&&m.data==="nested"?m.vars.targets:_,S=t._overwrite==="auto"&&!Nf,v=t.timeline,R,A,T,b,M,x,P,N,z,H,q,$,W;if(v&&(!h||!s)&&(s="none"),t._ease=qr(s,to.ease),t._yEase=d?Lm(qr(d===!0?s:d,to.ease)):0,d&&t._yoyo&&!t._repeat&&(d=t._yEase,t._yEase=t._ease,t._ease=d),t._from=!v&&!!i.runBackwards,!v||h&&!i.stagger){if(N=_[0]?Xr(_[0]).harness:0,$=N&&i[N.prop],R=Pl(i,kf),g&&(g._zTime<0&&g.progress(1),e<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&p?dl:oS),g._lazy=0),o){if(Mr(t._startAt=He.set(_,ii({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&An(l),startAt:null,delay:0,onUpdate:c&&function(){return Gn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(un||!a&&!f)&&t._startAt.revert(dl),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&p&&!g){if(e&&(a=!1),T=ii({overwrite:!1,data:"isFromStart",lazy:a&&!g&&An(l),immediateRender:a,stagger:0,parent:m},R),$&&(T[N.prop]=$),Mr(t._startAt=He.set(_,T)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(un?t._startAt.revert(dl):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ee,Ee);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&An(l)||l&&!p,A=0;A<_.length;A++){if(M=_[A],P=M._gsap||Vf(_)[A]._gsap,t._ptLookup[A]=H={},Wu[P.id]&&_r.length&&Rl(),q=y===_?A:y.indexOf(M),N&&(z=new N).init(M,$||R,t,q,y)!==!1&&(t._pt=b=new Rn(t._pt,M,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(G){H[G]=b}),z.priority&&(x=1)),!N||$)for(T in R)Bn[T]&&(z=Fm(T,R,t,q,M,y))?z.priority&&(x=1):H[T]=b=Gf.call(t,M,T,"get",R[T],q,y,0,i.stringFilter);t._op&&t._op[A]&&t.kill(M,t._op[A]),S&&t._pt&&(ur=t,Pe.killTweensOf(M,H,t.globalTime(e)),W=!t.parent,ur=0),t._pt&&l&&(Wu[P.id]=1)}x&&Vm(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!W,h&&e<=0&&v.render(ti,!0,!0)},IS=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,h,f;if(!c)for(c=t._ptCache[e]=[],h=t._ptLookup,f=t._targets.length;f--;){if(u=h[f][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Ku=1,t.vars[e]="+=0",Wf(t,a),Ku=0,l?ia(e+" not eligible for reset"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=Ne(n)+cn(d.e)),d.b&&(d.b=u.s+cn(d.b))},US=function(t,e){var n=t[0]?Xr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Qr({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},NS=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(fn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},Go=function(t,e,n,i,s){return Ie(t)?t.call(e,n,i,s):Qe(t)&&~t.indexOf("random(")?sa(t):t},Om=Hf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Bm={};Cn(Om+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Bm[r]=1});var He=function(r){nm(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Ho(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,p=l.keyframes,g=l.defaults,_=l.scrollTrigger,m=l.yoyoEase,y=i.parent||Pe,S=(fn(n)||rm(n)?Ki(n[0]):"length"in i)?[n]:ei(n),v,R,A,T,b,M,x,P;if(a._targets=S.length?Vf(S):ia("GSAP target "+n+" not found. https://gsap.com",!Xn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||h||Ya(c)||Ya(u)){if(i=a.vars,v=a.timeline=new yn({data:"nested",defaults:g||{},targets:y&&y.data==="nested"?y.vars.targets:S}),v.kill(),v.parent=v._dp=Oi(a),v._start=0,h||Ya(c)||Ya(u)){if(T=S.length,x=h&&Sm(h),Ai(h))for(b in h)~Om.indexOf(b)&&(P||(P={}),P[b]=h[b]);for(R=0;R<T;R++)A=Pl(i,Bm),A.stagger=0,m&&(A.yoyoEase=m),P&&Qr(A,P),M=S[R],A.duration=+Go(c,Oi(a),R,M,S),A.delay=(+Go(u,Oi(a),R,M,S)||0)-a._delay,!h&&T===1&&A.delay&&(a._delay=u=A.delay,a._start+=u,A.delay=0),v.to(M,A,x?x(R,M,S):0),v._ease=oe.none;v.duration()?c=u=0:a.timeline=0}else if(p){Ho(ii(v.vars.defaults,{ease:"none"})),v._ease=qr(p.ease||i.ease||"none");var N=0,z,H,q;if(fn(p))p.forEach(function($){return v.to(S,$,">")}),v.duration();else{A={};for(b in p)b==="ease"||b==="easeEach"||NS(b,p[b],A,p.easeEach);for(b in A)for(z=A[b].sort(function($,W){return $.t-W.t}),N=0,R=0;R<z.length;R++)H=z[R],q={ease:H.e,duration:(H.t-(R?z[R-1].t:0))/100*c},q[b]=H.v,v.to(S,q,N),N+=q.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||a.duration(c=v.duration())}else a.timeline=0;return f===!0&&!Nf&&(ur=Oi(a),Pe.killTweensOf(S),ur=0),vi(y,Oi(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===Ze(y._time)&&An(d)&&hS(Oi(a))&&y.data!=="nested")&&(a._tTime=-Ee,a.render(Math.max(0,-u)||0)),_&&vm(Oi(a),_),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Ee&&!u?l:i<Ee?0:i,h,f,p,g,_,m,y,S,v;if(!c)pS(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(h=d,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(h=Ze(d%g),d===l?(p=this._repeat,h=c):(p=~~(d/g),p&&p===Ze(d/g)&&(h=c,p--),h>c&&(h=c)),m=this._yoyo&&p&1,m&&(v=this._yEase,h=c-h),_=eo(this._tTime,g),h===a&&!o&&this._initted&&p===_)return this._tTime=d,this;p!==_&&(S&&this._yEase&&Im(S,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(Ze(g*p),!0).invalidate()._lock=0))}if(!this._initted){if(xm(this,u?i:h,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==_))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(v||this._ease)(h/c),this._from&&(this.ratio=y=1-y),h&&!a&&!s&&!p&&(Gn(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;S&&S.render(i<0?i:S._dur*S._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Xu(this,i,s,o),Gn(this,"onUpdate")),this._repeat&&p!==_&&this.vars.onRepeat&&!s&&this.parent&&Gn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Xu(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Mr(this,1),!s&&!(u&&!a)&&(d||a||m)&&(Gn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){oa||Hn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Wf(this,c),u=this._ease(c/this._dur),IS(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):($l(this,0),this.parent||_m(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Lo(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ur&&ur.vars.overwrite!==!0)._first||Lo(this),this.parent&&o!==this.timeline.totalDuration()&&no(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?ei(i):a,c=this._ptLookup,u=this._pt,d,h,f,p,g,_,m;if((!s||s==="all")&&uS(a,l))return s==="all"&&(this._pt=0),Lo(this);for(d=this._op=this._op||[],s!=="all"&&(Qe(s)&&(g={},Cn(s,function(y){return g[y]=1}),s=g),s=US(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){h=c[m],s==="all"?(d[m]=s,p=h,f={}):(f=d[m]=d[m]||{},p=s);for(g in p)_=h&&h[g],_&&((!("kill"in _.d)||_.d.kill(g)===!0)&&Yl(this,_,"_pt"),delete h[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&Lo(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Vo(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Vo(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Pe.killTweensOf(i,s,o)},t}(aa);ii(He.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Cn("staggerTo,staggerFrom,staggerFromTo",function(r){He[r]=function(){var t=new yn,e=qu.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var Xf=function(t,e,n){return t[e]=n},zm=function(t,e,n){return t[e](n)},FS=function(t,e,n,i){return t[e](i.fp,n)},OS=function(t,e,n){return t.setAttribute(e,n)},Yf=function(t,e){return Ie(t[e])?zm:Ff(t[e])&&t.setAttribute?OS:Xf},km=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},BS=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Hm=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},qf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},zS=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},kS=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Yl(this,e,"_pt"):e.dep||(n=1),e=i;return!n},HS=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Vm=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Rn=function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||km,this.d=l||this,this.set=c||Xf,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=HS,this.m=n,this.mt=s,this.tween=i},r}();Cn(Hf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return kf[r]=1});Yn.TweenMax=Yn.TweenLite=He;Yn.TimelineLite=Yn.TimelineMax=yn;Pe=new yn({sortChildren:!1,defaults:to,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Xn.stringFilter=Dm;var $r=[],ml={},VS=[],Ad=0,GS=0,Oc=function(t){return(ml[t]||VS).map(function(e){return e()})},Zu=function(){var t=Date.now(),e=[];t-Ad>2&&(Oc("matchMediaInit"),$r.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=mi.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Oc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Ad=t,Oc("matchMedia"))},Gm=function(){function r(e,n){this.selector=n&&$u(n),this.data=[],this._r=[],this.isReverted=!1,this.id=GS++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Ie(n)&&(s=i,i=n,n=Ie);var o=this,a=function(){var c=Ce,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=$u(s)),Ce=o,d=i.apply(o,arguments),Ie(d)&&o._r.push(d),Ce=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===Ie?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ce;Ce=null,n(this),Ce=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof He&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof yn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof He)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=$r.length;o--;)$r[o].id===this.id&&$r.splice(o,1)},t.revert=function(n){this.kill(n||{})},r}(),WS=function(){function r(e){this.contexts=[],this.scope=e,Ce&&Ce.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Ai(n)||(n={matches:n});var o=new Gm(0,s||this.scope),a=o.conditions={},l,c,u;Ce&&!o.selector&&(o.selector=Ce.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=mi.matchMedia(n[c]),l&&($r.indexOf(o)<0&&$r.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Zu):l.addEventListener("change",Zu)));return u&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r}(),Ll={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Cm(i)})},timeline:function(t){return new yn(t)},getTweensOf:function(t,e){return Pe.getTweensOf(t,e)},getProperty:function(t,e,n,i){Qe(t)&&(t=ei(t)[0]);var s=Xr(t||{}).get,o=n?mm:pm;return n==="native"&&(n=""),t&&(e?o((Bn[e]&&Bn[e].get||s)(t,e,n,i)):function(a,l,c){return o((Bn[a]&&Bn[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=ei(t),t.length>1){var i=t.map(function(u){return Dn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}t=t[0]||{};var o=Bn[e],a=Xr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;Ns._pt=0,d.init(t,n?u+n:u,Ns,0,[t]),d.render(1,d),Ns._pt&&qf(1,Ns)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=Dn.to(t,Qr((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return Pe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=qr(t.ease,to.ease)),Sd(to,t||{})},config:function(t){return Sd(Xn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Bn[a]&&!Yn[a]&&ia(e+" effect requires "+a+" plugin.")}),Ic[e]=function(a,l,c){return n(ei(a),ii(l||{},s),c)},o&&(yn.prototype[e]=function(a,l,c){return this.add(Ic[e](a,Ai(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){oe[t]=qr(e)},parseEase:function(t,e){return arguments.length?qr(t,e):oe},getById:function(t){return Pe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new yn(t),i,s;for(n.smoothChildTiming=An(t.smoothChildTiming),Pe.remove(n),n._dp=0,n._time=n._tTime=Pe._time,i=Pe._first;i;)s=i._next,(e||!(!i._dur&&i instanceof He&&i.vars.onComplete===i._targets[0]))&&vi(n,i,i._start-i._delay),i=s;return vi(Pe,n,0),n},context:function(t,e){return t?new Gm(t,e):Ce},matchMedia:function(t){return new WS(t)},matchMediaRefresh:function(){return $r.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Zu()},addEventListener:function(t,e){var n=ml[t]||(ml[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=ml[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:SS,wrapYoyo:ES,distribute:Sm,random:Tm,snap:Em,normalize:yS,getUnit:cn,clamp:gS,splitColor:Rm,toArray:ei,selector:$u,mapRange:wm,pipe:xS,unitize:MS,interpolate:TS,shuffle:ym},install:cm,effects:Ic,ticker:Hn,updateRoot:yn.updateRoot,plugins:Bn,globalTimeline:Pe,core:{PropTween:Rn,globals:um,Tween:He,Timeline:yn,Animation:aa,getCache:Xr,_removeLinkedListItem:Yl,reverting:function(){return un},context:function(t){return t&&Ce&&(Ce.data.push(t),t._ctx=Ce),Ce},suppressOverwrites:function(t){return Nf=t}}};Cn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Ll[r]=He[r]});Hn.add(yn.updateRoot);Ns=Ll.to({},{duration:0});var XS=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},YS=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=XS(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Bc=function(t,e){return{name:t,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(Qe(s)&&(l={},Cn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}YS(a,s)}}}},Dn=Ll.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)un?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Bc("roundProps",ju),Bc("modifiers"),Bc("snap",Em))||Ll;He.version=yn.version=Dn.version="3.12.5";lm=1;Of()&&io();oe.Power0;oe.Power1;oe.Power2;oe.Power3;oe.Power4;oe.Linear;oe.Quad;oe.Cubic;oe.Quart;oe.Quint;oe.Strong;oe.Elastic;oe.Back;oe.SteppedEase;oe.Bounce;oe.Sine;oe.Expo;oe.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Cd,fr,Vs,$f,Gr,Rd,jf,qS=function(){return typeof window<"u"},Zi={},Fr=180/Math.PI,Gs=Math.PI/180,As=Math.atan2,Pd=1e8,Kf=/([A-Z])/g,$S=/(left|right|width|margin|padding|x)/i,jS=/[\s,\(]\S/,Si={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ju=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},KS=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},ZS=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},JS=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Wm=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Xm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},QS=function(t,e,n){return t.style[e]=n},tE=function(t,e,n){return t.style.setProperty(e,n)},eE=function(t,e,n){return t._gsap[e]=n},nE=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},iE=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},rE=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},De="transform",Pn=De+"Origin",sE=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Zi&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Si[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=zi(i,a)}):this.tfm[t]=o.x?o[t]:zi(i,t),t===Pn&&(this.tfm.zOrigin=o.zOrigin);else return Si.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(De)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Pn,e,"")),t=De}(s||e)&&this.props.push(t,e,s[t])},Ym=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},oE=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Kf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=jf(),(!s||!s.isStart)&&!n[De]&&(Ym(n),i.zOrigin&&n[Pn]&&(n[Pn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},qm=function(t,e){var n={target:t,props:[],revert:oE,save:sE};return t._gsap||Dn.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},$m,Qu=function(t,e){var n=fr.createElementNS?fr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):fr.createElement(t);return n&&n.style?n:fr.createElement(t)},Ti=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Kf,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,ro(e)||e,1)||""},Dd="O,Moz,ms,Ms,Webkit".split(","),ro=function(t,e,n){var i=e||Gr,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Dd[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Dd[o]:"")+t},tf=function(){qS()&&window.document&&(Cd=window,fr=Cd.document,Vs=fr.documentElement,Gr=Qu("div")||{style:{}},Qu("div"),De=ro(De),Pn=De+"Origin",Gr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",$m=!!ro("perspective"),jf=Dn.core.reverting,$f=1)},zc=function r(t){var e=Qu("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(Vs.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),Vs.removeChild(e),this.style.cssText=s,o},Ld=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},jm=function(t){var e;try{e=t.getBBox()}catch{e=zc.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===zc||(e=zc.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Ld(t,["x","cx","x1"])||0,y:+Ld(t,["y","cy","y1"])||0,width:0,height:0}:e},Km=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&jm(t))},ts=function(t,e){if(e){var n=t.style,i;e in Zi&&e!==Pn&&(e=De),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Kf,"-$1").toLowerCase())):n.removeAttribute(e)}},hr=function(t,e,n,i,s,o){var a=new Rn(t._pt,e,n,0,1,o?Xm:Wm);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},Id={deg:1,rad:1,turn:1},aE={grid:1,flex:1},yr=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Gr.style,l=$S.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",p,g,_,m;if(i===o||!s||Id[i]||Id[o])return s;if(o!=="px"&&!h&&(s=r(t,e,n,"px")),m=t.getCTM&&Km(t),(f||o==="%")&&(Zi[e]||~e.indexOf("adius")))return p=m?t.getBBox()[l?"width":"height"]:t[u],Ne(f?s/p*d:s/100*p);if(a[l?"width":"height"]=d+(h?o:i),g=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===fr||!g.appendChild)&&(g=fr.body),_=g._gsap,_&&f&&_.width&&l&&_.time===Hn.time&&!_.uncache)return Ne(s/_.width*d);if(f&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=d+i,p=t[u],y?t.style[e]=y:ts(t,e)}else(f||o==="%")&&!aE[Ti(g,"display")]&&(a.position=Ti(t,"position")),g===t&&(a.position="static"),g.appendChild(Gr),p=Gr[u],g.removeChild(Gr),a.position="absolute";return l&&f&&(_=Xr(g),_.time=Hn.time,_.width=g[u]),Ne(h?p*s/d:p&&s?d/p*s:0)},zi=function(t,e,n,i){var s;return $f||tf(),e in Si&&e!=="transform"&&(e=Si[e],~e.indexOf(",")&&(e=e.split(",")[0])),Zi[e]&&e!=="transform"?(s=ca(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Ul(Ti(t,Pn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Il[e]&&Il[e](t,e,n)||Ti(t,e)||hm(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?yr(t,e,s,n)+n:s},lE=function(t,e,n,i){if(!n||n==="none"){var s=ro(e,t,1),o=s&&Ti(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Ti(t,"borderTopColor"))}var a=new Rn(this._pt,t.style,e,0,1,Hm),l=0,c=0,u,d,h,f,p,g,_,m,y,S,v,R;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(g=t.style[e],t.style[e]=i,i=Ti(t,e)||i,g?t.style[e]=g:ts(t,e)),u=[n,i],Dm(u),n=u[0],i=u[1],h=n.match(Us)||[],R=i.match(Us)||[],R.length){for(;d=Us.exec(i);)_=d[0],y=i.substring(l,d.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),_!==(g=h[c++]||"")&&(f=parseFloat(g)||0,v=g.substr((f+"").length),_.charAt(1)==="="&&(_=Hs(f,_)+v),m=parseFloat(_),S=_.substr((m+"").length),l=Us.lastIndex-S.length,S||(S=S||Xn.units[e]||v,l===i.length&&(i+=S,a.e+=S)),v!==S&&(f=yr(t,e,g,S)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:f,c:m-f,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Xm:Wm;return om.test(i)&&(a.e=0),this._pt=a,a},Ud={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},cE=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Ud[n]||n,e[1]=Ud[i]||i,e.join(" ")},uE=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Zi[a]&&(l=1,a=a==="transformOrigin"?Pn:De),ts(n,a);l&&(ts(n,De),o&&(o.svg&&n.removeAttribute("transform"),ca(n,1),o.uncache=1,Ym(i)))}},Il={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Rn(t._pt,e,n,0,0,uE);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},la=[1,0,0,1,0,0],Zm={},Jm=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Nd=function(t){var e=Ti(t,De);return Jm(e)?la:e.substr(7).match(sm).map(Ne)},Zf=function(t,e){var n=t._gsap||Xr(t),i=t.style,s=Nd(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?la:s):(s===la&&!t.offsetParent&&t!==Vs&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,Vs.appendChild(t)),s=Nd(t),l?i.display=l:ts(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Vs.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},ef=function(t,e,n,i,s,o){var a=t._gsap,l=s||Zf(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],p=l[1],g=l[2],_=l[3],m=l[4],y=l[5],S=e.split(" "),v=parseFloat(S[0])||0,R=parseFloat(S[1])||0,A,T,b,M;n?l!==la&&(T=f*_-p*g)&&(b=v*(_/T)+R*(-g/T)+(g*y-_*m)/T,M=v*(-p/T)+R*(f/T)-(f*y-p*m)/T,v=b,R=M):(A=jm(t),v=A.x+(~S[0].indexOf("%")?v/100*A.width:v),R=A.y+(~(S[1]||S[0]).indexOf("%")?R/100*A.height:R)),i||i!==!1&&a.smooth?(m=v-c,y=R-u,a.xOffset=d+(m*f+y*g)-m,a.yOffset=h+(m*p+y*_)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=R,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Pn]="0px 0px",o&&(hr(o,a,"xOrigin",c,v),hr(o,a,"yOrigin",u,R),hr(o,a,"xOffset",d,a.xOffset),hr(o,a,"yOffset",h,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+R)},ca=function(t,e){var n=t._gsap||new Nm(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Ti(t,Pn)||"0",u,d,h,f,p,g,_,m,y,S,v,R,A,T,b,M,x,P,N,z,H,q,$,W,G,st,I,ht,Lt,lt,B,Z;return u=d=h=g=_=m=y=S=v=0,f=p=1,n.svg=!!(t.getCTM&&Km(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[De]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[De]!=="none"?l[De]:"")),i.scale=i.rotate=i.translate="none"),T=Zf(t,n.svg),n.svg&&(n.uncache?(G=t.getBBox(),c=n.xOrigin-G.x+"px "+(n.yOrigin-G.y)+"px",W=""):W=!e&&t.getAttribute("data-svg-origin"),ef(t,W||c,!!W||n.originIsAbsolute,n.smooth!==!1,T)),R=n.xOrigin||0,A=n.yOrigin||0,T!==la&&(P=T[0],N=T[1],z=T[2],H=T[3],u=q=T[4],d=$=T[5],T.length===6?(f=Math.sqrt(P*P+N*N),p=Math.sqrt(H*H+z*z),g=P||N?As(N,P)*Fr:0,y=z||H?As(z,H)*Fr+g:0,y&&(p*=Math.abs(Math.cos(y*Gs))),n.svg&&(u-=R-(R*P+A*z),d-=A-(R*N+A*H))):(Z=T[6],lt=T[7],I=T[8],ht=T[9],Lt=T[10],B=T[11],u=T[12],d=T[13],h=T[14],b=As(Z,Lt),_=b*Fr,b&&(M=Math.cos(-b),x=Math.sin(-b),W=q*M+I*x,G=$*M+ht*x,st=Z*M+Lt*x,I=q*-x+I*M,ht=$*-x+ht*M,Lt=Z*-x+Lt*M,B=lt*-x+B*M,q=W,$=G,Z=st),b=As(-z,Lt),m=b*Fr,b&&(M=Math.cos(-b),x=Math.sin(-b),W=P*M-I*x,G=N*M-ht*x,st=z*M-Lt*x,B=H*x+B*M,P=W,N=G,z=st),b=As(N,P),g=b*Fr,b&&(M=Math.cos(b),x=Math.sin(b),W=P*M+N*x,G=q*M+$*x,N=N*M-P*x,$=$*M-q*x,P=W,q=G),_&&Math.abs(_)+Math.abs(g)>359.9&&(_=g=0,m=180-m),f=Ne(Math.sqrt(P*P+N*N+z*z)),p=Ne(Math.sqrt($*$+Z*Z)),b=As(q,$),y=Math.abs(b)>2e-4?b*Fr:0,v=B?1/(B<0?-B:B):0),n.svg&&(W=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Jm(Ti(t,De)),W&&t.setAttribute("transform",W))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(f*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=Ne(f),n.scaleY=Ne(p),n.rotation=Ne(g)+a,n.rotationX=Ne(_)+a,n.rotationY=Ne(m)+a,n.skewX=y+a,n.skewY=S+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Pn]=Ul(c)),n.xOffset=n.yOffset=0,n.force3D=Xn.force3D,n.renderTransform=n.svg?hE:$m?Qm:fE,n.uncache=0,n},Ul=function(t){return(t=t.split(" "))[0]+" "+t[1]},kc=function(t,e,n){var i=cn(e);return Ne(parseFloat(e)+parseFloat(yr(t,"x",n+"px",i)))+i},fE=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Qm(t,e)},Dr="0deg",wo="0px",Lr=") ",Qm=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,p=n.scaleX,g=n.scaleY,_=n.transformPerspective,m=n.force3D,y=n.target,S=n.zOrigin,v="",R=m==="auto"&&t&&t!==1||m===!0;if(S&&(d!==Dr||u!==Dr)){var A=parseFloat(u)*Gs,T=Math.sin(A),b=Math.cos(A),M;A=parseFloat(d)*Gs,M=Math.cos(A),o=kc(y,o,T*M*-S),a=kc(y,a,-Math.sin(A)*-S),l=kc(y,l,b*M*-S+S)}_!==wo&&(v+="perspective("+_+Lr),(i||s)&&(v+="translate("+i+"%, "+s+"%) "),(R||o!==wo||a!==wo||l!==wo)&&(v+=l!==wo||R?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Lr),c!==Dr&&(v+="rotate("+c+Lr),u!==Dr&&(v+="rotateY("+u+Lr),d!==Dr&&(v+="rotateX("+d+Lr),(h!==Dr||f!==Dr)&&(v+="skew("+h+", "+f+Lr),(p!==1||g!==1)&&(v+="scale("+p+", "+g+Lr),y.style[De]=v||"translate(0, 0)"},hE=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,p=n.xOrigin,g=n.yOrigin,_=n.xOffset,m=n.yOffset,y=n.forceCSS,S=parseFloat(o),v=parseFloat(a),R,A,T,b,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Gs,c*=Gs,R=Math.cos(l)*d,A=Math.sin(l)*d,T=Math.sin(l-c)*-h,b=Math.cos(l-c)*h,c&&(u*=Gs,M=Math.tan(c-u),M=Math.sqrt(1+M*M),T*=M,b*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),R*=M,A*=M)),R=Ne(R),A=Ne(A),T=Ne(T),b=Ne(b)):(R=d,b=h,A=T=0),(S&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(S=yr(f,"x",o,"px"),v=yr(f,"y",a,"px")),(p||g||_||m)&&(S=Ne(S+p-(p*R+g*T)+_),v=Ne(v+g-(p*A+g*b)+m)),(i||s)&&(M=f.getBBox(),S=Ne(S+i/100*M.width),v=Ne(v+s/100*M.height)),M="matrix("+R+","+A+","+T+","+b+","+S+","+v+")",f.setAttribute("transform",M),y&&(f.style[De]=M)},dE=function(t,e,n,i,s){var o=360,a=Qe(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Fr:1),c=l-i,u=i+c+"deg",d,h;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Pd)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Pd)%o-~~(c/o)*o)),t._pt=h=new Rn(t._pt,e,n,i,c,KS),h.e=u,h.u="deg",t._props.push(n),h},Fd=function(t,e){for(var n in e)t[n]=e[n];return t},pE=function(t,e,n){var i=Fd({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[De]=e,a=ca(n,1),ts(n,De),n.setAttribute("transform",c)):(c=getComputedStyle(n)[De],o[De]=e,a=ca(n,1),o[De]=c);for(l in Zi)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=cn(c),p=cn(u),d=f!==p?yr(n,l,c,p):parseFloat(c),h=parseFloat(u),t._pt=new Rn(t._pt,a,l,d,h-d,Ju),t._pt.u=p||0,t._props.push(l));Fd(a,i)};Cn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Il[t>1?"border"+r:r]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(p){return zi(a,p,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(p,g){return f[p]=h[g]=h[g]||h[(g-1)/2|0]}),a.init(l,f,d)}});var t_={name:"css",register:tf,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,h,f,p,g,_,m,y,S,v,R,A,T,b;$f||tf(),this.styles=this.styles||qm(t),b=this.styles.props,this.tween=n;for(g in e)if(g!=="autoRound"&&(u=e[g],!(Bn[g]&&Fm(g,e,n,i,t,s)))){if(f=typeof u,p=Il[g],f==="function"&&(u=u.call(n,i,t,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=sa(u)),p)p(this,t,g,u,n)&&(T=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),u+="",gr.lastIndex=0,gr.test(c)||(_=cn(c),m=cn(u)),m?_!==m&&(c=yr(t,g,c,m)+m):_&&(u+=_),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),b.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,t,s):l[g],Qe(c)&&~c.indexOf("random(")&&(c=sa(c)),cn(c+"")||c==="auto"||(c+=Xn.units[g]||cn(zi(t,g))||""),(c+"").charAt(1)==="="&&(c=zi(t,g))):c=zi(t,g),h=parseFloat(c),y=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),d=parseFloat(u),g in Si&&(g==="autoAlpha"&&(h===1&&zi(t,"visibility")==="hidden"&&d&&(h=0),b.push("visibility",0,a.visibility),hr(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=Si[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in Zi,S){if(this.styles.save(g),v||(R=t._gsap,R.renderTransform&&!e.parseTransform||ca(t,e.parseTransform),A=e.smoothOrigin!==!1&&R.smooth,v=this._pt=new Rn(this._pt,a,De,0,1,R.renderTransform,R,0,-1),v.dep=1),g==="scale")this._pt=new Rn(this._pt,R,"scaleY",R.scaleY,(y?Hs(R.scaleY,y+d):d)-R.scaleY||0,Ju),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){b.push(Pn,0,a[Pn]),u=cE(u),R.svg?ef(t,u,0,A,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==R.zOrigin&&hr(this,R,"zOrigin",R.zOrigin,m),hr(this,a,g,Ul(c),Ul(u)));continue}else if(g==="svgOrigin"){ef(t,u,1,A,0,this);continue}else if(g in Zm){dE(this,R,g,h,y?Hs(h,y+u):u);continue}else if(g==="smoothOrigin"){hr(this,R,"smooth",R.smooth,u);continue}else if(g==="force3D"){R[g]=u;continue}else if(g==="transform"){pE(this,u,t);continue}}else g in a||(g=ro(g)||g);if(S||(d||d===0)&&(h||h===0)&&!jS.test(u)&&g in a)_=(c+"").substr((h+"").length),d||(d=0),m=cn(u)||(g in Xn.units?Xn.units[g]:_),_!==m&&(h=yr(t,g,c,m)),this._pt=new Rn(this._pt,S?R:a,g,h,(y?Hs(h,y+d):d)-h,!S&&(m==="px"||g==="zIndex")&&e.autoRound!==!1?JS:Ju),this._pt.u=m||0,_!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=ZS);else if(g in a)lE.call(this,t,g,c,y?y+u:u);else if(g in t)this.add(t,g,c||t[g],y?y+u:u,i,s);else if(g!=="parseTransform"){zf(g,u);continue}S||(g in a?b.push(g,0,a[g]):b.push(g,1,c||t[g])),o.push(g)}}T&&Vm(this)},render:function(t,e){if(e.tween._time||!jf())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:zi,aliases:Si,getSetter:function(t,e,n){var i=Si[e];return i&&i.indexOf(",")<0&&(e=i),e in Zi&&e!==Pn&&(t._gsap.x||zi(t,"x"))?n&&Rd===n?e==="scale"?nE:eE:(Rd=n||{})&&(e==="scale"?iE:rE):t.style&&!Ff(t.style[e])?QS:~e.indexOf("-")?tE:Yf(t,e)},core:{_removeProperty:ts,_getMatrix:Zf}};Dn.utils.checkPrefix=ro;Dn.core.getStyleSaver=qm;(function(r,t,e,n){var i=Cn(r+","+t+","+e,function(s){Zi[s]=1});Cn(t,function(s){Xn.units[s]="deg",Zm[s]=1}),Si[i[13]]=r+","+t,Cn(n,function(s){var o=s.split(":");Si[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Cn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Xn.units[r]="px"});Dn.registerPlugin(t_);var so=Dn.registerPlugin(t_)||Dn;so.core.Tween;const e_={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class fo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mE=new Wl(-1,1,1,-1,0,1);class _E extends tn{constructor(){super(),this.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Oe([0,2,0,0,2,0],2))}}const gE=new _E;class Jf{constructor(t){this._mesh=new Ae(gE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vE extends fo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=na.clone(t.uniforms),this.material=new Je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Jf(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Od extends fo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class xE extends fo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ME{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new zt);this._width=n.width,this._height=n.height,e=new di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vE(e_),this.copyPass.material.blending=Wi,this.clock=new em}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Od!==void 0&&(o instanceof Od?n=!0:o instanceof xE&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new zt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yE extends fo{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const SE={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class oo extends fo{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new zt(t.x,t.y):new zt(256,256),this.clearColor=new Vt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new di(s,o,{type:Xi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new di(s,o,{type:Xi});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new di(s,o,{type:Xi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=SE;this.highPassUniforms=na.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Je({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new zt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=e_;this.copyUniforms=na.clone(u.uniforms),this.blendMaterial=new Je({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Bs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Vt,this.oldClearAlpha=1,this.basic=new da,this.fsQuad=new Jf(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new zt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=oo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=oo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Je({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new zt(.5,.5)},direction:{value:new zt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Je({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}oo.BlurDirectionX=new zt(1,0);oo.BlurDirectionY=new zt(0,1);const EE={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class TE extends fo{constructor(){super();const t=EE;this.uniforms=na.clone(t.uniforms),this.material=new $y({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Jf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_p?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_f?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function bE(r,t){const e=new By({canvas:r,antialias:!0,powerPreference:"high-performance",logarithmicDepthBuffer:!0});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(window.innerWidth,window.innerHeight),e.toneMapping=_f,e.toneMappingExposure=1.02,e.outputColorSpace=Mn,e.shadowMap.enabled=!0,e.shadowMap.type=dp,e.localClippingEnabled=!0;const n=new qp;n.background=new Vt(263692);const i=new zn(48,window.innerWidth/window.innerHeight,.05,4e4);i.position.set(0,66,168),i.lookAt(0,0,0);const s=new da({map:t.milkyWay,side:Tn,depthWrite:!1,color:6255240}),o=new Ae(new ci(9e3,64,48),s);o.rotation.y=1.1,o.rotation.z=.22,n.add(o);const a=6500,l=new Float32Array(a*3),c=new Float32Array(a*3),u=[new Vt(16777215),new Vt(11061503),new Vt(16767400),new Vt(16757683)];for(let S=0;S<a;S++){const v=1400+Math.random()*4200,R=Math.random()*Math.PI*2,A=Math.acos(2*Math.random()-1);l[S*3]=v*Math.sin(A)*Math.cos(R),l[S*3+1]=v*Math.cos(A)*.65,l[S*3+2]=v*Math.sin(A)*Math.sin(R);const T=u[Math.floor(Math.random()*u.length)],b=.5+Math.random()*.5;c[S*3]=T.r*b,c[S*3+1]=T.g*b,c[S*3+2]=T.b*b}const d=new tn;d.setAttribute("position",new wn(l,3)),d.setAttribute("color",new wn(c,3));const h=new Kp({size:2.1,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1}),f=new Xy(d,h);n.add(f);const p=new Qp(16773852,3.4,0,0);p.position.set(0,0,0),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),p.shadow.camera.near=.5,p.shadow.camera.far=420,p.shadow.bias=-8e-4,n.add(p);const g=new tm(2240580,.55);n.add(g);const _=new zu(1780554,.5);_.position.set(-1,.6,-1),n.add(_);const m=new ME(e);m.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),m.setSize(window.innerWidth,window.innerHeight),m.addPass(new yE(n,i));const y=new oo(new zt(window.innerWidth,window.innerHeight),.62,.5,.72);return m.addPass(y),m.addPass(new TE),{renderer:e,scene:n,camera:i,composer:m,bloom:y,sunLight:p,ambient:g,skybox:o,stars:f}}function wE(r,t){const e=new kn;e.visible=!1;const n=[];r.core.layers.forEach(d=>{const h=r.radius*d.outer,f=new cr({color:new Vt(d.color),emissive:new Vt(d.color),emissiveIntensity:d.emissive*1.6,roughness:.8,metalness:.08,side:Jn,map:d.emissive>.4?t.magma:null});n.push(f);const p=new Ae(new ci(h,48,32),f);p.userData.coreLayer=d.name,e.add(p)});const i=new kn;i.visible=!1,i.name="core-caps";const s=r.core.layers,o=r.radius,a=72,l=new D(0,1,0),c=new D(Math.SQRT1_2,0,Math.SQRT1_2),u=new D(-Math.SQRT1_2,0,Math.SQRT1_2);return s.forEach((d,h)=>{const f=o*d.outer,p=h>0?o*s[h-1].outer:0;if(f-p<1e-6)return;const g=new cr({color:new Vt(d.color),emissive:new Vt(d.color),emissiveIntensity:Math.max(.16,d.emissive*.9),roughness:.72,metalness:.05,side:Jn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(i.add(new Ae(Bd(p,f,a,u,l),g)),i.add(new Ae(Bd(p,f,a,c,l),g)),p>0){const _=new Cf({color:16777215,transparent:!0,opacity:.42});i.add(new Ou(zd(p,a,u,l),_)),i.add(new Ou(zd(p,a,c,l),_))}}),{group:e,materials:n,caps:i}}function Bd(r,t,e,n,i){const s=[],o=[];for(let l=0;l<=e;l++){const c=-Math.PI/2+l/e*Math.PI,u=Math.cos(c),d=Math.sin(c),h=n.x*u+i.x*d,f=n.y*u+i.y*d,p=n.z*u+i.z*d;s.push(h*r,f*r,p*r),s.push(h*t,f*t,p*t)}for(let l=0;l<e;l++){const c=l*2,u=c+1,d=c+2,h=c+3;o.push(c,u,h,c,h,d)}const a=new tn;return a.setAttribute("position",new Oe(s,3)),a.setIndex(o),a.computeVertexNormals(),a}function zd(r,t,e,n){const i=[];for(let o=0;o<=t;o++){const a=-Math.PI/2+o/t*Math.PI,l=Math.cos(a),c=Math.sin(a);i.push((e.x*l+n.x*c)*r,(e.y*l+n.y*c)*r,(e.z*l+n.z*c)*r)}const s=new tn;return s.setAttribute("position",new Oe(i,3)),s}const kd=new D(0,1,0);function AE(r,t,e=new D){return e.copy(t.position).sub(r.worldPos),e.y=0,e.lengthSq()<1e-6&&e.set(0,0,1),e.normalize()}function Hc(r,t,e,n){if(!r||r.isSun)return;if(r.cutaway=t,t){r.cutPlanes||(r.cutPlanes=[new Bi,new Bi]),n?r.cutDir=n.clone():e?r.cutDir=AE(r,e).clone():r.cutDir||(r.cutDir=new D(0,0,1));const s=r.cutDir;if(r.cutKeep=[Hd(s,Math.PI/4,new D).negate(),Hd(s,-Math.PI/4,new D).negate()],r.coreCaps){const o=new D().crossVectors(kd,s).normalize(),a=new fe().makeBasis(o,kd,s);r.coreCaps.quaternion.setFromRotationMatrix(a),r.coreCaps.position.copy(r.worldPos)}}const i=t?r.cutPlanes:null;r.clipMaterials.forEach(s=>{s.clippingPlanes=i,s.clipShadows=!1,s.needsUpdate=!0}),r.coreGroup&&(r.coreGroup.visible=!1,r.coreGroup.scale.setScalar(1)),r.coreCaps&&(r.coreCaps.visible=t),t&&n_(r)}function n_(r){if(!r||!r.cutaway||!r.cutPlanes||!r.cutKeep)return;const t=r.worldPos;for(let e=0;e<2;e++){const n=r.cutKeep[e];r.cutPlanes[e].normal.copy(n),r.cutPlanes[e].constant=-n.dot(t)}r.coreCaps&&r.coreCaps.position.copy(t)}function Hd(r,t,e){const n=Math.cos(t),i=Math.sin(t);return e.set(r.x*n+r.z*i,r.y,-r.x*i+r.z*n),e}const nf={mercury:{src:{label:"NASA — Mercury Facts",url:"https://science.nasa.gov/mercury/facts/"},note:"اللب المعدني نصف قطره ~2,074 كم = 85% من نصف قطر الكوكب، والقشرة+الوشاح ~400 كم.",layers:[{name:"اللب المعدني",outer:.85,note:"نصف القطر 2,074 كم · جزء منه سائل",color:"#ff9a3c",emissive:.85},{name:"الوشاح والقشرة",outer:1,note:"السُمك ~400 كم",color:"#8c8378",emissive:0}]},venus:{src:{label:"NASA — Venus Facts",url:"https://science.nasa.gov/venus/facts/"},note:"NASA: التركيب مشابه جدًا للأرض (لب حديدي، وشاح صخري، قشرة رقيقة) — بدون أرقام سُمك منشورة.",layers:[{name:"اللب الحديدي",outer:.5,note:"تركيب مشابه للأرض",color:"#ffa347",emissive:.7},{name:"الوشاح الصخري",outer:.94,note:"صخور ساخنة",color:"#7a4a2c",emissive:0},{name:"القشرة",outer:1,note:"قشرة رقيقة",color:"#c9a06a",emissive:0}]},earth:{src:{label:"NASA — Facts About Earth",url:"https://science.nasa.gov/earth/facts/"},note:"اللب الداخلي صلب (حديد ونيكل) ونصف قطره 1,221 كم، واللب الخارجي سُمكه ~2,300 كم، والوشاح ~2,900 كم، والقشرة ~30 كم في البر و~5 كم تحت المحيط.",layers:[{name:"اللب الداخلي",outer:.192,note:"نصف القطر 1,221 كم · صلب · حتى 5,400 °م",color:"#fff3cf",emissive:1},{name:"اللب الخارجي",outer:.553,note:"السُمك ~2,300 كم · حديد ونيكل سائل",color:"#ff9c33",emissive:.8},{name:"الوشاح",outer:.995,note:"السُمك ~2,900 كم · صخور لزجة",color:"#8a3b1d",emissive:0},{name:"القشرة",outer:1,note:"~30 كم في البر · ~5 كم تحت المحيط",color:"#4f7fa8",emissive:0}]},mars:{src:{label:"NASA — Mars Facts",url:"https://science.nasa.gov/mars/facts/"},note:"اللب نصف قطره 1,500–2,100 كم (حديد ونيكل وكبريت)، والوشاح سُمكه 1,240–1,880 كم، والقشرة 10–50 كم.",layers:[{name:"اللب",outer:.53,note:"نصف القطر 1,500–2,100 كم · حديد ونيكل وكبريت",color:"#ff8f3c",emissive:.7},{name:"الوشاح",outer:.99,note:"السُمك 1,240–1,880 كم",color:"#7d3b22",emissive:0},{name:"القشرة",outer:1,note:"السُمك 10–50 كم",color:"#b4653a",emissive:0}]},jupiter:{src:{label:"NASA — Jupiter Facts (Juno)",url:"https://science.nasa.gov/jupiter/jupiter-facts/"},note:'مفيش سطح صلب: غلاف هيدروجين وهيليوم، وتحته هيدروجين سائل، وبعمق يقارب نص نصف القطر بيبقى هيدروجين معدني موصّل، واللب "مخفف" مش صلب (بيانات Juno).',layers:[{name:"اللب المخفف",outer:.2,note:"مش صلب ومختلط بالهيدروجين المعدني",color:"#ffb066",emissive:.8},{name:"هيدروجين معدني",outer:.78,note:"على عمق يقارب نصف نصف القطر",color:"#5d6f8f",emissive:0},{name:"هيدروجين جزيئي سائل",outer:.97,note:"محيط الهيدروجين السائل",color:"#b98a5e",emissive:0},{name:"الغلاف الجوي",outer:1,note:"هيدروجين وهيليوم + سحب أمونيا وماء",color:"#e2d3b4",emissive:0}]},saturn:{src:{label:"NASA — Saturn Facts",url:"https://science.nasa.gov/saturn/facts/"},note:"لب صخري معدني محاط بهيدروجين معدني سائل وجو هيدروجين وهيليوم — NASA ما نشرتش أرقام سُمك.",layers:[{name:"اللب الصخري",outer:.24,note:"معادن وصخور",color:"#ffb977",emissive:.75},{name:"هيدروجين معدني",outer:.8,note:"سائل موصّل",color:"#6b7890",emissive:0},{name:"هيدروجين وهيليوم",outer:1,note:"الغلاف الخارجي",color:"#c9a878",emissive:0}]},uranus:{src:{label:"NASA — Uranus Facts",url:"https://science.nasa.gov/uranus/facts/"},note:"أكثر من 80% من الكتلة سائل كثيف من ماء وميثان وأمونيا فوق لب صخري صغير، والحرارة قرب اللب توصل ~4,982 °م.",layers:[{name:"اللب الصخري",outer:.3,note:"صغير وصخري · ~4,982 °م قربه",color:"#ffbf8a",emissive:.6},{name:"وشاح جليدي",outer:.86,note:"ماء وميثان وأمونيا · 80%+ من الكتلة",color:"#4f7f8f",emissive:0},{name:"الغلاف الجوي",outer:1,note:"هيدروجين وهيليوم وميثان",color:"#a9dbe4",emissive:0}]},neptune:{src:{label:"NASA — Neptune Facts",url:"https://science.nasa.gov/neptune/facts/"},note:"جو من هيدروجين وهيليوم وميثان بيتحول تدريجيًا لمياه وجليد سائل فوق لب صخري كتلته قريبة من كتلة الأرض.",layers:[{name:"اللب الصخري",outer:.28,note:"كتلته ~كتلة الأرض",color:"#ffc79a",emissive:.6},{name:"مياه وجليد سائل",outer:.85,note:"محيط ماء فائق السخونة تحت ضغط عالي",color:"#2f6f9f",emissive:0},{name:"الغلاف الجوي",outer:1,note:"هيدروجين وهيليوم وميثان",color:"#7fb3e8",emissive:0}]}},CE={sunMap:{file:"textures/sun_map.jpg",srgb:!0},mercuryMap:{file:"textures/mercury_map.jpg",srgb:!0},mercuryBump:{file:"textures/mercury_bump.jpg",srgb:!1},venusSurface:{file:"textures/venus_surface.jpg",srgb:!0},venusAtmosphere:{file:"textures/venus_atmosphere.jpg",srgb:!0},earthDay:{file:"textures/earth_day.jpg",srgb:!0},earthNight:{file:"textures/earth_night.jpg",srgb:!0},earthClouds:{file:"textures/earth_clouds.jpg",srgb:!1},earthBump:{file:"textures/earth_bump.jpg",srgb:!1},earthRough:{file:"textures/earth_roughness.jpg",srgb:!1},earthNormal:{file:"textures/earth_normal.jpg",srgb:!1},moonMap:{file:"textures/moon_map.jpg",srgb:!0},moonBump:{file:"textures/moon_bump.jpg",srgb:!1},marsMap:{file:"textures/mars_map.jpg",srgb:!0},marsBump:{file:"textures/mars_bump.jpg",srgb:!1},jupiterMap:{file:"textures/jupiter_map.jpg",srgb:!0},saturnMap:{file:"textures/saturn_map.jpg",srgb:!0},saturnRing:{file:"textures/saturn_ring.png",srgb:!0},uranusMap:{file:"textures/uranus_map.jpg",srgb:!0},uranusRing:{file:"textures/uranus_ring.png",srgb:!0},neptuneMap:{file:"textures/neptune_map.jpg",srgb:!0},milkyWay:{file:"textures/milky_way.jpg",srgb:!0},magma:{file:"textures/magma.jpg",srgb:!0}},Cs={key:"sun",name:"الشمس",en:"Sun",isSun:!0,radius:8,trueRadius:14,rotationSpeed:.035,distanceMkm:0,temp:"5,505 °C (السطح)",gravity:"274 م/ث²",glow:{color:16757575,power:2.2,intensity:1.5},core:{note:"الشمس ملهاش سطح صلب: طبقاتها بلازما متدرجة من القلب النووي للهالة الخارجية.",layers:[{name:"القلب النووي",outer:.24,color:"#fff6c8",emissive:1},{name:"المنطقة الإشعاعية",outer:.68,color:"#ffca62",emissive:.7},{name:"المنطقة الحملية",outer:.95,color:"#ff8b2e",emissive:.35},{name:"الغلاف الضوئي",outer:1,color:"#c94f12",emissive:.1}]}},i_=[{key:"mercury",name:"عطارد",en:"Mercury",radius:.92,orbit:18,trueRadius:.21,trueOrbit:26,orbitSpeed:.42,rotationSpeed:.12,tilt:.001,map:"mercuryMap",bump:"mercuryBump",bumpScale:.05,roughness:1,distanceMkm:57.9,temp:"−180 إلى 430 °C",gravity:"3.7 م/ث²",atmosphere:null,ring:null,moons:[],core:{note:"عطارد لبه حديدي ضخم بياخد حوالي 85% من نصف قطره — أكبر نسبة في النظام الشمسي.",layers:[{name:"اللب الحديدي",outer:.83,color:"#ff9a3c",emissive:.85},{name:"الوشاح الصخري",outer:.97,color:"#6b5140",emissive:0},{name:"القشرة",outer:1,color:"#8c8378",emissive:0}]}},{key:"venus",name:"الزهرة",en:"Venus",radius:1.38,orbit:25.5,trueRadius:.52,trueOrbit:34,orbitSpeed:.31,rotationSpeed:-.05,tilt:3.09,map:"venusSurface",bump:null,bumpScale:0,roughness:.95,distanceMkm:108.2,temp:"464 °C",gravity:"8.87 م/ث²",atmosphere:{color:16767392,power:2.6,intensity:.9},clouds:{map:"venusAtmosphere",opacity:.55,scale:1.02},ring:null,moons:[],core:{note:"الزهرة شبه توأم للأرض في الحجم، ولبها حديدي زيها زي الأرض.",layers:[{name:"اللب الحديدي",outer:.5,color:"#ffa347",emissive:.7},{name:"الوشاح",outer:.94,color:"#7a4a2c",emissive:0},{name:"القشرة",outer:1,color:"#c9a06a",emissive:0}]}},{key:"earth",name:"الأرض",en:"Earth",radius:1.42,orbit:33,trueRadius:.55,trueOrbit:42,orbitSpeed:.24,rotationSpeed:.45,tilt:.41,map:"earthDay",bump:"earthBump",bumpScale:.035,roughness:1,roughnessMap:"earthRough",normalMap:"earthNormal",nightMap:"earthNight",distanceMkm:149.6,temp:"متوسط 15 °C",gravity:"9.81 م/ث²",atmosphere:{color:6269183,power:2.4,intensity:1.15},clouds:{map:"earthClouds",opacity:.9,scale:1.012,speed:.06},ring:null,moons:[{name:"القمر",radius:.3,orbit:3.7,speed:.55,map:"moonMap",bump:"moonBump"}],core:{note:"اللب الداخلي للأرض صلب ودرجته حرارة سطح الشمس تقريبًا، وبيلف بسرعة مختلفة عن باقي الكوكب.",layers:[{name:"اللب الداخلي",outer:.19,color:"#fff3cf",emissive:1},{name:"اللب الخارجي",outer:.54,color:"#ff9c33",emissive:.8},{name:"الوشاح",outer:.98,color:"#8a3b1d",emissive:0},{name:"القشرة",outer:1,color:"#4f7fa8",emissive:0}]}},{key:"mars",name:"المريخ",en:"Mars",radius:1.05,orbit:42,trueRadius:.29,trueOrbit:54,orbitSpeed:.19,rotationSpeed:.42,tilt:.44,map:"marsMap",bump:"marsBump",bumpScale:.05,roughness:1,distanceMkm:227.9,temp:"−125 إلى 20 °C",gravity:"3.71 م/ث²",atmosphere:{color:16751466,power:3,intensity:.5},ring:null,moons:[],core:{note:"لب المريخ أصغر نسبيًا وأغلب حديده متأكسد — وده سبب لونه الأحمر من بره.",layers:[{name:"اللب",outer:.5,color:"#ff8f3c",emissive:.7},{name:"الوشاح",outer:.96,color:"#7d3b22",emissive:0},{name:"القشرة",outer:1,color:"#b4653a",emissive:0}]}},{key:"jupiter",name:"المشتري",en:"Jupiter",radius:4.2,orbit:62,trueRadius:6.2,trueOrbit:95,orbitSpeed:.1,rotationSpeed:1,tilt:.05,map:"jupiterMap",bump:null,bumpScale:0,roughness:1,distanceMkm:778.5,temp:"−110 °C",gravity:"24.79 م/ث²",atmosphere:{color:16765601,power:3.2,intensity:.55},ring:null,moons:[{name:"آيو",radius:.3,orbit:5.6,speed:1.15,color:14206074},{name:"أوروبا",radius:.27,orbit:6.9,speed:.9,color:14472390},{name:"جانيميد",radius:.4,orbit:8.4,speed:.7,color:10327176},{name:"كاليستو",radius:.36,orbit:10.2,speed:.5,color:7300700}],core:{note:"المشتري مفيش ليه سطح صلب: الغاز بيتحول لهيدروجين معدني سائل تحت ضغط رهيب، وفي القلب لب صخري صغير.",layers:[{name:"اللب الصخري",outer:.2,color:"#ffb066",emissive:.8},{name:"هيدروجين معدني",outer:.78,color:"#5d6f8f",emissive:0},{name:"هيدروجين جزيئي",outer:1,color:"#b98a5e",emissive:0}]}},{key:"saturn",name:"زحل",en:"Saturn",radius:3.7,orbit:82,trueRadius:5,trueOrbit:150,orbitSpeed:.072,rotationSpeed:.9,tilt:.466,map:"saturnMap",bump:null,bumpScale:0,roughness:1,distanceMkm:1434,temp:"−140 °C",gravity:"10.44 م/ث²",atmosphere:{color:16769720,power:3.4,intensity:.5},ring:{inner:1.35,outer:2.35,map:"saturnRing",opacity:1},moons:[{name:"تيتان",radius:.38,orbit:8.2,speed:.45,color:14197850}],core:{note:"زحل أخف من الماء، وده معناه إن كثافته أقل من كثافة الماء السائل — نظريًا كان هيعوم.",layers:[{name:"اللب الصخري",outer:.24,color:"#ffb977",emissive:.75},{name:"هيدروجين معدني",outer:.8,color:"#6b7890",emissive:0},{name:"غلاف هيدروجين وهيليوم",outer:1,color:"#c9a878",emissive:0}]}},{key:"uranus",name:"أورانوس",en:"Uranus",radius:2.35,orbit:102,trueRadius:2.2,trueOrbit:210,orbitSpeed:.05,rotationSpeed:-.55,tilt:1.706,map:"uranusMap",bump:null,bumpScale:0,roughness:1,distanceMkm:2871,temp:"−195 °C",gravity:"8.69 م/ث²",atmosphere:{color:10479856,power:2.8,intensity:.85},ring:{inner:1.6,outer:2,map:"uranusRing",opacity:.55},moons:[],core:{note:"أورانوس جليد عملاق: وشاح من الماء والأمونيا والميثان، واللب صخري صغير.",layers:[{name:"اللب الصخري",outer:.3,color:"#ffbf8a",emissive:.6},{name:"وشاح جليدي",outer:.86,color:"#4f7f8f",emissive:0},{name:"غلاف الميثان",outer:1,color:"#8fd6e0",emissive:0}]}},{key:"neptune",name:"نبتون",en:"Neptune",radius:2.25,orbit:118,trueRadius:2.1,trueOrbit:265,orbitSpeed:.038,rotationSpeed:.55,tilt:.49,map:"neptuneMap",bump:null,bumpScale:0,roughness:1,distanceMkm:4495,temp:"−200 °C",gravity:"11.15 م/ث²",atmosphere:{color:7317759,power:2.6,intensity:1},ring:null,moons:[],core:{note:"نبتون أبعد كوكب، وطاقته الداخلية بتولّد أسرع رياح في النظام الشمسي.",layers:[{name:"اللب الصخري",outer:.3,color:"#ffbf8a",emissive:.6},{name:"وشاح جليدي",outer:.88,color:"#33567f",emissive:0},{name:"غلاف الميثان",outer:1,color:"#5b8fd6",emissive:0}]}}],RE={count:5e3,inner:48,outer:57,trueInner:62,trueOuter:82,thickness:1.8};[...i_.map(r=>r.key)];const PE={artDistance:168,artHeight:66},DE=`
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vPosW;

void main() {
  vUv = uv;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vPosW = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,LE=`
uniform sampler2D uMap;
uniform float uTime;

varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vPosW;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  float t = uTime * 0.05;

  // طبقتين ضوضاء بتلف في اتجاهين عشان الغليان
  float n1 = fbm(vUv * vec2(16.0, 8.0) + vec2(t, t * 0.5));
  float n2 = fbm(vUv * vec2(30.0, 15.0) - vec2(t * 1.7, t * 0.9));
  float plasma = n1 * 0.65 + n2 * 0.35;

  vec2 warpedUv = vUv + vec2(plasma - 0.5) * 0.014;
  vec3 base = texture2D(uMap, warpedUv).rgb;

  float flicker = 0.84 + 0.42 * plasma;

  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vPosW);
  float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.4);

  vec3 color = base * flicker * 1.6;
  color += vec3(1.0, 0.52, 0.14) * rim * 1.1;

  gl_FragColor = vec4(color, 1.0);
}
`,Vd=`
varying vec3 vNormalW;
varying vec3 vPosW;

void main() {
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vPosW = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,Gd=`
uniform vec3 uColor;
uniform vec3 uSunDir;
uniform float uPower;
uniform float uIntensity;
uniform float uFlat;

varying vec3 vNormalW;
varying vec3 vPosW;

void main() {
  vec3 N = normalize(vNormalW);
  vec3 V = normalize(cameraPosition - vPosW);
  float d = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - d, uPower) * smoothstep(0.0, 0.32, d);
  float lit = mix(pow(clamp(dot(N, normalize(uSunDir)) * 0.62 + 0.42, 0.0, 1.0), 1.8), 1.0, uFlat);
  float alpha = fresnel * lit * uIntensity;
  gl_FragColor = vec4(uColor, alpha);
}
`,r_={clouds:!0,atmospheres:!0,rings:!0,moons:!0};function IE(r,t,e){const n=r.attributes.position,i=r.attributes.uv,s=new D;for(let o=0;o<n.count;o++){s.fromBufferAttribute(n,o);const a=Math.hypot(s.x,s.y);i.setXY(o,(a-t)/(e-t),.5)}i.needsUpdate=!0}function UE(r){r.onBeforeCompile=t=>{t.uniforms.uSunDir={value:new D(1,0,0)},t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDir;`).replace("#include <emissivemap_fragment>",`
        #ifdef USE_EMISSIVEMAP
          vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
          float nightMask = smoothstep( 0.22, -0.22, dot( normalize( vNormal ), normalize( uSunDir ) ) );
          totalEmissiveRadiance *= emissiveColor.rgb * nightMask;
        #endif
        `),r.userData.shader=t},r.needsUpdate=!0}function NE(r,t,e=r_){const n=[],i=new kn,s=new Je({uniforms:{uMap:{value:t.sunMap},uTime:{value:0}},vertexShader:DE,fragmentShader:LE}),o=new Ae(new ci(Cs.radius,96,64),s);i.add(o);const a=new Je({uniforms:{uColor:{value:new Vt(16757847)},uSunDir:{value:new D(0,1,0)},uPower:{value:3.4},uIntensity:{value:.85},uFlat:{value:1}},vertexShader:Vd,fragmentShader:Gd,transparent:!0,blending:Bs,depthWrite:!1});i.add(new Ae(new ci(Cs.radius*1.045,64,40),a));const l=document.createElement("canvas");l.width=l.height=256;const c=l.getContext("2d"),u=c.createRadialGradient(128,128,0,128,128,128);u.addColorStop(0,"rgba(255, 232, 180, 0.95)"),u.addColorStop(.22,"rgba(255, 178, 82, 0.42)"),u.addColorStop(.48,"rgba(255, 126, 34, 0.14)"),u.addColorStop(1,"rgba(255, 96, 0, 0)"),c.fillStyle=u,c.fillRect(0,0,256,256);const d=new Yy(l);d.colorSpace=Mn;const h=new ky(new $p({map:d,blending:Bs,transparent:!0,depthWrite:!1,opacity:.95}));h.scale.setScalar(Cs.radius*7.4),i.add(h),r.add(i);const f={key:"sun",name:Cs.name,data:Cs,isSun:!0,group:i,mesh:o,material:s,glowSprite:h,radius:Cs.radius,worldPos:new D};return o.userData.body=f,n.push(f),i_.forEach(p=>{const g=new kn;r.add(g);const _=new kn;_.position.x=p.orbit,g.add(_);const m=new kn;m.rotation.z=p.tilt,_.add(m);const y=new cr({map:t[p.map],roughness:p.roughness??1,metalness:.02,bumpMap:p.bump&&!p.normalMap?t[p.bump]:null,bumpScale:p.bumpScale||0,normalMap:p.normalMap?t[p.normalMap]:null,normalScale:new zt(.65,.65),roughnessMap:p.roughnessMap?t[p.roughnessMap]:null,emissiveMap:p.nightMap?t[p.nightMap]:null,emissive:new Vt(p.nightMap?16777215:0),emissiveIntensity:p.nightMap?1.2:0});p.nightMap&&UE(y);const S=new Ae(new ci(p.radius,96,64),y);S.castShadow=!0,m.add(S);const v=[y];let R=null,A=null;if(e.clouds&&p.clouds){const H=p.key==="earth",q=new cr({color:16777215,transparent:!0,opacity:p.clouds.opacity,alphaMap:H?t[p.clouds.map]:null,map:H?null:t[p.clouds.map],depthWrite:!1,roughness:1,metalness:0});A=new Ae(new ci(p.radius*p.clouds.scale,72,48),q),A.rotation.y=Math.random()*Math.PI,m.add(A),v.push(q)}if(e.atmospheres&&p.atmosphere){const H=new Je({uniforms:{uColor:{value:new Vt(p.atmosphere.color)},uSunDir:{value:new D(1,0,0)},uPower:{value:p.atmosphere.power},uIntensity:{value:p.atmosphere.intensity*.42},uFlat:{value:0}},vertexShader:Vd,fragmentShader:Gd,transparent:!0,blending:Bs,depthWrite:!1}),q=new Ae(new ci(p.radius*1.028,72,48),H);m.add(q),v.push(H),R=H}if(e.rings&&p.ring){const H=p.radius*p.ring.inner,q=p.radius*p.ring.outer,$=t[p.ring.map];$.anisotropy=8;const W=new Lf(H,q,256,8);IE(W,H,q);const G=new cr({map:$,side:Jn,transparent:!0,opacity:p.ring.opacity,alphaTest:.03,depthWrite:!1,roughness:.95,metalness:0}),st=new Ae(W,G);st.rotation.x=-Math.PI/2,st.receiveShadow=!0,m.add(st)}const T=[],b=220;for(let H=0;H<=b;H++){const q=H/b*Math.PI*2;T.push(new D(Math.cos(q)*p.orbit,0,Math.sin(q)*p.orbit))}const M=new tn().setFromPoints(T),x=new Cf({color:5078963,transparent:!0,opacity:.24}),P=new Wy(M,x);r.add(P);const N={key:p.key,name:p.name,data:p,isSun:!1,pivot:g,holder:_,spin:m,mesh:S,cloudMesh:A,orbitLine:P,radius:p.radius,worldPos:new D,clipMaterials:v,atmosphereMaterial:R};S.userData.body=N;const z=wE({radius:p.radius,core:nf[p.key]||p.core},t);m.add(z.group),N.coreGroup=z.group,N.clipMaterials.push(...z.materials),r.add(z.caps),N.coreCaps=z.caps,e.moons&&p.moons.length&&(N.moonPivots=p.moons.map(H=>{const q=new kn,$=new cr({map:H.map?t[H.map]:null,bumpMap:H.bump?t[H.bump]:null,bumpScale:.03,color:H.map?16777215:new Vt(H.color??10066329),roughness:1,metalness:0}),W=new Ae(new ci(H.radius,32,24),$);return W.position.x=H.orbit,q.add(W),m.add(q),{pivot:q,data:H,mesh:W,worldPos:new D}})),n.push(N)}),{bodies:n,sun:f}}function FE(r,t=RE){const e=new Df(1,0),n=new cr({color:10260868,roughness:1,metalness:.04,flatShading:!0}),i=new Gy(e,n,t.count);i.instanceMatrix.setUsage(El);const s=new Ve,o=(l,c)=>l+Math.random()*(c-l);for(let l=0;l<t.count;l++){const c=Math.random()*Math.PI*2,u=o(t.inner,t.outer)+(Math.random()-.5)*1.8,d=(Math.random()-.5)*t.thickness*2*(.35+Math.random()*.65);s.position.set(Math.cos(c)*u,d,Math.sin(c)*u),s.rotation.set(o(0,Math.PI*2),o(0,Math.PI*2),o(0,Math.PI*2));const h=Math.pow(Math.random(),2.4)*.22+.04;s.scale.set(h,h*o(.7,1.25),h*o(.7,1.25)),s.updateMatrix(),i.setMatrixAt(l,s.matrix)}i.instanceMatrix.needsUpdate=!0;const a=new kn;return a.add(i),r.add(a),{group:a,mesh:i,update(l){a.rotation.y+=l*.012}}}const or=new D(0,1,0),Ir=["sun","mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],OE={sun:6.2,mercury:6.6,venus:6.2,earth:5.8,mars:6.2,jupiter:6.6,saturn:7.6,uranus:6.9,neptune:6.9},Ur=.05,Ui=.26,ar=yi.clamp,qa=(r,t,e)=>{const n=ar((e-r)/(t-r),0,1);return n*n*(3-2*n)};function BE({camera:r,bodies:t,sun:e,overview:n}){const i=new Map,s=[],o=[],a={key:"sun",name:e.name,isSun:!0,worldPos:e.worldPos||new D,radius:e.radius,mesh:e.mesh};o.push(e.mesh),t.forEach(X=>{X.isSun||(i.set(X.key,X),o.push(X.mesh),X.moonPivots&&X.moonPivots.forEach((et,L)=>{const rt={key:`${X.key}-moon-${L}`,name:et.data.name,worldPos:et.worldPos,radius:et.data.radius,mesh:et.mesh,parent:X,isMoon:!0};s.push(rt),o.push(et.mesh)}))});const l=Ir.map(X=>X==="sun"?a:i.get(X)),c=[new D(0,66,168),new D(-70,40,130),new D(-120,18,40),new D(-88,6,-60),new D(-40,4,-78),new D(20,3,-58),new D(40,2,-30),new D(52,4,20),new D(30,12,52),new D(8,16,40)],u=new Rc(c,!1,"catmullrom",.5),d=[new D(0,0,0),new D(-4,4,6),new D(-10,6,10),new D(-4,6,-8),new D(4,4,-10),new D(8,2,-4),new D(2,1,6),new D(-4,0,10),new D(0,0,6),new D(0,0,0)],h=new Rc(d,!1,"catmullrom",.5),f={progress:0,target:0,intro:0,focused:null,pan:0,panTarget:0,stationIndex:0,flying:!1,hovered:null,side:null},p={x:0,y:0,tx:0,ty:0},g={pos:new D,look:new D},_={pos:new D,look:new D},m={pos:new D,look:new D},y={pos:new D,look:new D},S=new D,v=new D,R=new D,A=new D,T=new D,b={pos:new D,look:new D},M={pos:new D,look:new D},x=new D;let P=null;function N(X){X.isSun?S.set(0,0,1):S.copy(X.worldPos).normalize(),v.crossVectors(or,S),v.lengthSq()<1e-6&&v.set(1,0,0),v.normalize(),R.crossVectors(S,v).normalize()}function z(X){return X*Math.tan(yi.degToRad(r.fov/2))*r.aspect}function H(X){const et=Math.min(2.1,Math.max(1,1/r.aspect)),L=f.intro*f.intro*(3-2*f.intro),rt=n.artDistance+(620-n.artDistance)*(1-L),Mt=n.artHeight+(260-n.artHeight)*(1-L),ut=rt*Math.pow(et,.6),C=Mt*Math.pow(et,.35),E=performance.now()*12e-5;X.pos.set(Math.sin(E)*ut+p.x*14,C-p.y*9,Math.cos(E)*ut),X.look.set(0,0,0)}function q(X,et){u.getPoint(ar(X,0,1),et.pos),h.getPoint(ar(X,0,1),et.look),et.pos.y+=p.y*-6,et.pos.x+=p.x*6}function $(){return r.aspect<1?yi.clamp(.9/r.aspect,1,1.9):1}function W(X,et,L,rt,Mt){const ut=X.worldPos,C=OE[X.key]??6.5,E=Math.max(X.radius*C,2.4)*$();N(X);const V=et*1.1+L*.5;Mt.pos.copy(ut).addScaledVector(S,-.5*E).addScaledVector(v,Math.cos(V)*.92*E).addScaledVector(R,(.3+.16*Math.sin(V))*E),A.copy(Mt.pos).sub(ut).normalize(),T.crossVectors(A,or),T.lengthSq()<1e-6&&T.set(1,0,0),T.normalize();const tt=z(E);Mt.look.copy(ut).addScaledVector(T,rt*tt*.55+p.x*tt*.05).addScaledVector(or,-p.y*E*.035)}function G(X){const et=(X-Ui)/(1-Ui)*Ir.length,L=ar(Math.floor(et),0,Ir.length-1),rt=ar(et-L,0,1);return{i:L,f:rt,s:et}}function st(X,et){if(X<=Ur)return H(et),et;if(X<Ui){const C=(X-Ur)/(Ui-Ur);q(C,et);const E=qa(0,.16,C),V=qa(.84,1,C);return E<1&&(H(m),et.pos.lerpVectors(m.pos,et.pos,E),et.look.lerpVectors(m.look,et.look,E)),V>0&&(W(l[0],0,0,-.85,b),et.pos.lerp(b.pos,V),et.look.lerp(b.look,V)),et}const{i:L,f:rt}=G(X);f.stationIndex=L;const Mt=-.85+1.7*qa(0,1,rt);W(l[L],L,rt,Mt,b);const ut=qa(.86,1,rt);if(ut>0&&L<Ir.length-1){W(l[L+1],L+1,0,-.85,M),b.pos.lerp(M.pos,ut),b.look.lerp(M.look,ut),x.subVectors(M.pos,b.pos);const C=Math.sin(Math.PI*ut)*x.length()*.16;x.crossVectors(x,or).normalize().multiplyScalar(C),b.pos.add(x)}return et.pos.copy(b.pos),et.look.copy(b.look),et}function I(X,et){if(f.side)return B(X,et);const L=X.worldPos,rt=X.isSun?5.6:X.isMoon?11:X.key==="saturn"?8.6:X.key==="jupiter"?7.2:X.key==="uranus"||X.key==="neptune"?7:6.2,Mt=Math.max(X.radius*rt,X.isMoon?1.1:2.2)*$();N(X);const ut=f.focusAz;et.pos.copy(L).addScaledVector(S,-.42*Mt).addScaledVector(v,Math.cos(ut)*.9*Mt).addScaledVector(R,.3*Mt),A.copy(et.pos).sub(L).normalize(),T.crossVectors(A,or),T.lengthSq()<1e-6&&T.set(1,0,0),T.normalize(),et.look.copy(L).addScaledVector(T,f.pan*z(Mt)*.5)}const ht={saturn:6.6,jupiter:4.7,uranus:4.9,neptune:4.9,earth:4.3,venus:4.3,mars:4.3,mercury:4.3},Lt=new D,lt=new D;function B(X,et){const L=X.worldPos,rt=f.side,Mt=rt.k||ht[X.key]||4.5,ut=Math.max(X.radius*Mt,1.4)*$();Lt.copy(rt.dir),Lt.y=0,Lt.lengthSq()<1e-6&&Lt.set(0,0,1),Lt.normalize(),lt.crossVectors(Lt.clone().negate(),or).normalize();const C=(rt.shiftX||0)*ut,E=(rt.shiftY||0)*ut;return et.pos.copy(L).addScaledVector(Lt,ut).addScaledVector(lt,C).addScaledVector(or,E),et.look.copy(L).addScaledVector(lt,C).addScaledVector(or,E),et}function Z(X,et,L={}){X&&(f.focused=X,f.pan=0,f.panTarget=0,f.focusAz=.6,f.side={dir:et.clone(),k:L.k||0,shiftX:L.shiftX||0,shiftY:L.shiftY||0},ot(()=>(B(X,y),{pos:y.pos.clone(),look:y.look.clone()}),1.4,null))}f.focusAz=.6;function ot(X,et,L){const rt=r.position.clone(),Mt=X(),ut=rt.clone().lerp(Mt.pos,.5);ut.y+=Math.max(6,rt.distanceTo(Mt.pos)*.18);const C=ut.clone().normalize();ut.addScaledVector(C,rt.distanceTo(Mt.pos)*.08),P={curve:new Rc([rt,ut,Mt.pos.clone()],!1,"catmullrom",.5),lookFrom:g.look.clone(),t:0,dur:et,toFn:X,onDone:L},f.flying=!0}const it=new tS,yt=new zt,vt=new D;function Nt(X){var L,rt;if(X===a.mesh)return a;const et=i.get((rt=(L=X.userData)==null?void 0:L.body)==null?void 0:rt.key);return et||s.find(Mt=>Mt.mesh===X)||null}function at(X,et){yt.set(X,et),it.setFromCamera(yt,r);const L=it.intersectObjects(o,!1);if(L.length){const C=Nt(L[0].object);if(C)return C}let rt=null,Mt=.045;const ut=[a,...i.values(),...s];for(const C of ut){if(vt.copy(C.worldPos).project(r),vt.z>1)continue;const E=Math.hypot(vt.x-X,vt.y-et),V=C.isMoon?1.4:1;E<Mt*V&&(Mt=E,rt=C)}return rt}function gt(X){X&&(f.side=null,f.focused=X,f.pan=0,f.panTarget=0,f.focusAz=.6,ot(()=>(I(X,y),{pos:y.pos.clone(),look:y.look.clone()}),1.7,null))}function xt(X){if(!f.focused)return;const et=f.focused;f.focused=null,f.side=null,ot(()=>(st(f.progress,_),{pos:_.pos.clone(),look:_.look.clone()}),1.35,()=>(X==null||X(),et))}function F(X){p.x+=(p.tx-p.x)*Math.min(1,X*2.2),p.y+=(p.ty-p.y)*Math.min(1,X*2.2),!f.focused&&!f.flying&&(f.progress+=(f.target-f.progress)*Math.min(1,X*3.2)),f.pan+=(f.panTarget-f.pan)*Math.min(1,X*6),f.focused&&!f.side&&(f.focusAz+=X*.045);let et;if(f.focused?(I(f.focused,y),et=y):(st(f.progress,_),et=_),P){P.t=Math.min(1,P.t+X/P.dur);const L=P.t<.5?2*P.t*P.t:1-Math.pow(-2*P.t+2,2)/2;P.curve.getPoint(L,g.pos);const rt=P.toFn();if(g.look.lerpVectors(P.lookFrom,rt.look,L),P.t>=1){const Mt=P.onDone;P=null,f.flying=!1,Mt==null||Mt()}}else g.pos.copy(et.pos),g.look.copy(et.look);r.position.copy(g.pos),r.lookAt(g.look)}return{state:f,pointer:p,update:F,pickAt:at,focus:gt,focusSide:Z,unfocus:xt,setTarget(X){f.target=ar(X,0,1)},snap(X){f.target=ar(X,0,1),f.progress=f.target,f.flying=!1,P=null,F(.016)},setIntro(X){f.intro=X},panBy(X){f.panTarget=ar(f.panTarget+X,-1,1)},stationName(){const{i:X}=G(f.progress),et=l[f.progress<=Ur?0:X];return f.progress<=Ur?"نظرة بانورامية":f.progress<Ui?"التحليق التمهيدي":et?et.name:""},stationKey(){if(f.progress<=Ur||f.progress<Ui)return null;const{i:X}=G(f.progress);return Ir[X]||null},stationIndexAt(X){return G(X).i},progressOfStation(X){return Ui+(X+.5)/Ir.length*(1-Ui)},targets:{sun:a,planets:i,moons:s},STATIONS:Ir,P_FLY_END:Ui,P_HERO_END:Ur}}function zE(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function kE(r,t,e){return t&&zE(r.prototype,t),r}/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var nn,_l,Vn,dr,pr,Ws,s_,Or,Wo,o_,Gi,li,a_,l_=function(){return nn||typeof window<"u"&&(nn=window.gsap)&&nn.registerPlugin&&nn},c_=1,Fs=[],ie=[],bi=[],Xo=Date.now,rf=function(t,e){return e},HE=function(){var t=Wo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ie),i.push.apply(i,bi),ie=n,bi=i,rf=function(o,a){return e[o](a)}},vr=function(t,e){return~bi.indexOf(t)&&bi[bi.indexOf(t)+1][e]},Yo=function(t){return!!~o_.indexOf(t)},mn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},pn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},$a="scrollLeft",ja="scrollTop",sf=function(){return Gi&&Gi.isPressed||ie.cache++},Nl=function(t,e){var n=function i(s){if(s||s===0){c_&&(Vn.history.scrollRestoration="manual");var o=Gi&&Gi.isPressed;s=i.v=Math.round(s)||(Gi&&Gi.iOS?1:0),t(s),i.cacheID=ie.cache,o&&rf("ss",s)}else(e||ie.cache!==i.cacheID||rf("ref"))&&(i.cacheID=ie.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Sn={s:$a,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Nl(function(r){return arguments.length?Vn.scrollTo(r,Xe.sc()):Vn.pageXOffset||dr[$a]||pr[$a]||Ws[$a]||0})},Xe={s:ja,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Sn,sc:Nl(function(r){return arguments.length?Vn.scrollTo(Sn.sc(),r):Vn.pageYOffset||dr[ja]||pr[ja]||Ws[ja]||0})},bn=function(t,e){return(e&&e._ctx&&e._ctx.selector||nn.utils.toArray)(t)[0]||(typeof t=="string"&&nn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Sr=function(t,e){var n=e.s,i=e.sc;Yo(t)&&(t=dr.scrollingElement||pr);var s=ie.indexOf(t),o=i===Xe.sc?1:2;!~s&&(s=ie.push(t)-1),ie[s+o]||mn(t,"scroll",sf);var a=ie[s+o],l=a||(ie[s+o]=Nl(vr(t,n),!0)||(Yo(t)?i:Nl(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=nn.getProperty(t,"scrollBehavior")==="smooth"),l},of=function(t,e,n){var i=t,s=t,o=Xo(),a=o,l=e||50,c=Math.max(500,l*3),u=function(p,g){var _=Xo();g||_-o>l?(s=i,i=p,a=o,o=_):n?i+=p:i=s+(p-s)/(_-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},h=function(p){var g=a,_=s,m=Xo();return(p||p===0)&&p!==i&&u(p),o===a||m-a>c?0:(i+(n?_:-_))/((n?m:o)-g)*1e3};return{update:u,reset:d,getVelocity:h}},Ao=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Wd=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},u_=function(){Wo=nn.core.globals().ScrollTrigger,Wo&&Wo.core&&HE()},f_=function(t){return nn=t||l_(),!_l&&nn&&typeof document<"u"&&document.body&&(Vn=window,dr=document,pr=dr.documentElement,Ws=dr.body,o_=[Vn,dr,pr,Ws],nn.utils.clamp,a_=nn.core.context||function(){},Or="onpointerenter"in Ws?"pointer":"mouse",s_=Fe.isTouch=Vn.matchMedia&&Vn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Vn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,li=Fe.eventTypes=("ontouchstart"in pr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in pr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return c_=0},500),u_(),_l=1),_l};Sn.op=Xe;ie.cache=0;var Fe=function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){_l||f_(nn)||console.warn("Please gsap.registerPlugin(Observer)"),Wo||u_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,p=n.wheelSpeed,g=n.event,_=n.onDragStart,m=n.onDragEnd,y=n.onDrag,S=n.onPress,v=n.onRelease,R=n.onRight,A=n.onLeft,T=n.onUp,b=n.onDown,M=n.onChangeX,x=n.onChangeY,P=n.onChange,N=n.onToggleX,z=n.onToggleY,H=n.onHover,q=n.onHoverEnd,$=n.onMove,W=n.ignoreCheck,G=n.isNormalizer,st=n.onGestureStart,I=n.onGestureEnd,ht=n.onWheel,Lt=n.onEnable,lt=n.onDisable,B=n.onClick,Z=n.scrollSpeed,ot=n.capture,it=n.allowClicks,yt=n.lockAxis,vt=n.onLockAxis;this.target=a=bn(a)||pr,this.vars=n,f&&(f=nn.utils.toArray(f)),i=i||1e-9,s=s||0,p=p||1,Z=Z||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Vn.getComputedStyle(Ws).lineHeight)||22);var Nt,at,gt,xt,F,X,et,L=this,rt=0,Mt=0,ut=n.passive||!u,C=Sr(a,Sn),E=Sr(a,Xe),V=C(),tt=E(),Q=~o.indexOf("touch")&&!~o.indexOf("pointer")&&li[0]==="pointerdown",J=Yo(a),dt=a.ownerDocument||dr,pt=[0,0,0],St=[0,0,0],Yt=0,ct=function(){return Yt=Xo()},_t=function(Ft,Jt){return(L.event=Ft)&&f&&~f.indexOf(Ft.target)||Jt&&Q&&Ft.pointerType!=="touch"||W&&W(Ft,Jt)},kt=function(){L._vx.reset(),L._vy.reset(),at.pause(),d&&d(L)},Ht=function(){var Ft=L.deltaX=Wd(pt),Jt=L.deltaY=Wd(St),At=Math.abs(Ft)>=i,$t=Math.abs(Jt)>=i;P&&(At||$t)&&P(L,Ft,Jt,pt,St),At&&(R&&L.deltaX>0&&R(L),A&&L.deltaX<0&&A(L),M&&M(L),N&&L.deltaX<0!=rt<0&&N(L),rt=L.deltaX,pt[0]=pt[1]=pt[2]=0),$t&&(b&&L.deltaY>0&&b(L),T&&L.deltaY<0&&T(L),x&&x(L),z&&L.deltaY<0!=Mt<0&&z(L),Mt=L.deltaY,St[0]=St[1]=St[2]=0),(xt||gt)&&($&&$(L),gt&&(y(L),gt=!1),xt=!1),X&&!(X=!1)&&vt&&vt(L),F&&(ht(L),F=!1),Nt=0},Pt=function(Ft,Jt,At){pt[At]+=Ft,St[At]+=Jt,L._vx.update(Ft),L._vy.update(Jt),c?Nt||(Nt=requestAnimationFrame(Ht)):Ht()},Zt=function(Ft,Jt){yt&&!et&&(L.axis=et=Math.abs(Ft)>Math.abs(Jt)?"x":"y",X=!0),et!=="y"&&(pt[2]+=Ft,L._vx.update(Ft,!0)),et!=="x"&&(St[2]+=Jt,L._vy.update(Jt,!0)),c?Nt||(Nt=requestAnimationFrame(Ht)):Ht()},Gt=function(Ft){if(!_t(Ft,1)){Ft=Ao(Ft,u);var Jt=Ft.clientX,At=Ft.clientY,$t=Jt-L.x,Ot=At-L.y,qt=L.isDragging;L.x=Jt,L.y=At,(qt||Math.abs(L.startX-Jt)>=s||Math.abs(L.startY-At)>=s)&&(y&&(gt=!0),qt||(L.isDragging=!0),Zt($t,Ot),qt||_&&_(L))}},ae=L.onPress=function(Rt){_t(Rt,1)||Rt&&Rt.button||(L.axis=et=null,at.pause(),L.isPressed=!0,Rt=Ao(Rt),rt=Mt=0,L.startX=L.x=Rt.clientX,L.startY=L.y=Rt.clientY,L._vx.reset(),L._vy.reset(),mn(G?a:dt,li[1],Gt,ut,!0),L.deltaX=L.deltaY=0,S&&S(L))},U=L.onRelease=function(Rt){if(!_t(Rt,1)){pn(G?a:dt,li[1],Gt,!0);var Ft=!isNaN(L.y-L.startY),Jt=L.isDragging,At=Jt&&(Math.abs(L.x-L.startX)>3||Math.abs(L.y-L.startY)>3),$t=Ao(Rt);!At&&Ft&&(L._vx.reset(),L._vy.reset(),u&&it&&nn.delayedCall(.08,function(){if(Xo()-Yt>300&&!Rt.defaultPrevented){if(Rt.target.click)Rt.target.click();else if(dt.createEvent){var Ot=dt.createEvent("MouseEvents");Ot.initMouseEvent("click",!0,!0,Vn,1,$t.screenX,$t.screenY,$t.clientX,$t.clientY,!1,!1,!1,!1,0,null),Rt.target.dispatchEvent(Ot)}}})),L.isDragging=L.isGesturing=L.isPressed=!1,d&&Jt&&!G&&at.restart(!0),m&&Jt&&m(L),v&&v(L,At)}},Tt=function(Ft){return Ft.touches&&Ft.touches.length>1&&(L.isGesturing=!0)&&st(Ft,L.isDragging)},K=function(){return(L.isGesturing=!1)||I(L)},nt=function(Ft){if(!_t(Ft)){var Jt=C(),At=E();Pt((Jt-V)*Z,(At-tt)*Z,1),V=Jt,tt=At,d&&at.restart(!0)}},Et=function(Ft){if(!_t(Ft)){Ft=Ao(Ft,u),ht&&(F=!0);var Jt=(Ft.deltaMode===1?l:Ft.deltaMode===2?Vn.innerHeight:1)*p;Pt(Ft.deltaX*Jt,Ft.deltaY*Jt,0),d&&!G&&at.restart(!0)}},bt=function(Ft){if(!_t(Ft)){var Jt=Ft.clientX,At=Ft.clientY,$t=Jt-L.x,Ot=At-L.y;L.x=Jt,L.y=At,xt=!0,d&&at.restart(!0),($t||Ot)&&Zt($t,Ot)}},Wt=function(Ft){L.event=Ft,H(L)},ce=function(Ft){L.event=Ft,q(L)},Le=function(Ft){return _t(Ft)||Ao(Ft,u)&&B(L)};at=L._dc=nn.delayedCall(h||.25,kt).pause(),L.deltaX=L.deltaY=0,L._vx=of(0,50,!0),L._vy=of(0,50,!0),L.scrollX=C,L.scrollY=E,L.isDragging=L.isGesturing=L.isPressed=!1,a_(this),L.enable=function(Rt){return L.isEnabled||(mn(J?dt:a,"scroll",sf),o.indexOf("scroll")>=0&&mn(J?dt:a,"scroll",nt,ut,ot),o.indexOf("wheel")>=0&&mn(a,"wheel",Et,ut,ot),(o.indexOf("touch")>=0&&s_||o.indexOf("pointer")>=0)&&(mn(a,li[0],ae,ut,ot),mn(dt,li[2],U),mn(dt,li[3],U),it&&mn(a,"click",ct,!0,!0),B&&mn(a,"click",Le),st&&mn(dt,"gesturestart",Tt),I&&mn(dt,"gestureend",K),H&&mn(a,Or+"enter",Wt),q&&mn(a,Or+"leave",ce),$&&mn(a,Or+"move",bt)),L.isEnabled=!0,Rt&&Rt.type&&ae(Rt),Lt&&Lt(L)),L},L.disable=function(){L.isEnabled&&(Fs.filter(function(Rt){return Rt!==L&&Yo(Rt.target)}).length||pn(J?dt:a,"scroll",sf),L.isPressed&&(L._vx.reset(),L._vy.reset(),pn(G?a:dt,li[1],Gt,!0)),pn(J?dt:a,"scroll",nt,ot),pn(a,"wheel",Et,ot),pn(a,li[0],ae,ot),pn(dt,li[2],U),pn(dt,li[3],U),pn(a,"click",ct,!0),pn(a,"click",Le),pn(dt,"gesturestart",Tt),pn(dt,"gestureend",K),pn(a,Or+"enter",Wt),pn(a,Or+"leave",ce),pn(a,Or+"move",bt),L.isEnabled=L.isPressed=L.isDragging=!1,lt&&lt(L))},L.kill=L.revert=function(){L.disable();var Rt=Fs.indexOf(L);Rt>=0&&Fs.splice(Rt,1),Gi===L&&(Gi=0)},Fs.push(L),G&&Yo(a)&&(Gi=L),L.enable(g)},kE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r}();Fe.version="3.12.5";Fe.create=function(r){return new Fe(r)};Fe.register=f_;Fe.getAll=function(){return Fs.slice()};Fe.getById=function(r){return Fs.filter(function(t){return t.vars.id===r})[0]};l_()&&nn.registerPlugin(Fe);/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var It,Ds,se,Re,ui,we,h_,Fl,ua,qo,Uo,Ka,an,jl,af,vn,Xd,Yd,Ls,d_,Vc,p_,gn,lf,m_,__,lr,cf,Qf,Xs,th,Ol,uf,Gc,Za=1,ln=Date.now,Wc=ln(),ni=0,No=0,qd=function(t,e,n){var i=On(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},$d=function(t,e){return e&&(!On(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},VE=function r(){return No&&requestAnimationFrame(r)},jd=function(){return jl=1},Kd=function(){return jl=0},_i=function(t){return t},Fo=function(t){return Math.round(t*1e5)/1e5||0},g_=function(){return typeof window<"u"},v_=function(){return It||g_()&&(It=window.gsap)&&It.registerPlugin&&It},es=function(t){return!!~h_.indexOf(t)},x_=function(t){return(t==="Height"?th:se["inner"+t])||ui["client"+t]||we["client"+t]},M_=function(t){return vr(t,"getBoundingClientRect")||(es(t)?function(){return yl.width=se.innerWidth,yl.height=th,yl}:function(){return Hi(t)})},GE=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=vr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?x_(s):t["client"+s])||0}},WE=function(t,e){return!e||~bi.indexOf(t)?M_(t):function(){return yl}},Ei=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=vr(t,n))?o()-M_(t)()[s]:es(t)?(ui[n]||we[n])-x_(i):t[n]-t["offset"+i])},Ja=function(t,e){for(var n=0;n<Ls.length;n+=3)(!e||~e.indexOf(Ls[n+1]))&&t(Ls[n],Ls[n+1],Ls[n+2])},On=function(t){return typeof t=="string"},En=function(t){return typeof t=="function"},Oo=function(t){return typeof t=="number"},Br=function(t){return typeof t=="object"},Co=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Xc=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},Rs=Math.abs,y_="left",S_="top",eh="right",nh="bottom",jr="width",Kr="height",$o="Right",jo="Left",Ko="Top",Zo="Bottom",ke="padding",Kn="margin",ao="Width",ih="Height",We="px",Zn=function(t){return se.getComputedStyle(t)},XE=function(t){var e=Zn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Zd=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Hi=function(t,e){var n=e&&Zn(t)[af]!=="matrix(1, 0, 0, 1, 0, 0)"&&It.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},Bl=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},E_=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},YE=function(t){return function(e){return It.utils.snap(E_(t),e)}},rh=function(t){var e=It.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},qE=function(t){return function(e,n){return rh(E_(t))(e,n.direction)}},Qa=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},Ke=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},je=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},tl=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Jd={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},el={toggleActions:"play",anticipatePin:0},zl={top:0,left:0,center:.5,bottom:1,right:1},gl=function(t,e){if(On(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in zl?zl[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},nl=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,p=Re.createElement("div"),g=es(n)||vr(n,"pinType")==="fixed",_=t.indexOf("scroller")!==-1,m=g?we:n,y=t.indexOf("start")!==-1,S=y?c:u,v="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((_||l)&&g?"fixed;":"absolute;"),(_||l||!g)&&(v+=(i===Xe?eh:nh)+":"+(o+parseFloat(h))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=v,p.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(p,m.children[0]):m.appendChild(p),p._offset=p["offset"+i.op.d2],vl(p,0,i,y),p},vl=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+ao]=1,s["border"+a+ao]=0,s[n.p]=e+"px",It.set(t,s)},ne=[],ff={},fa,Qd=function(){return ln()-ni>34&&(fa||(fa=requestAnimationFrame($i)))},Ps=function(){(!gn||!gn.isPressed||gn.startX>we.clientWidth)&&(ie.cache++,gn?fa||(fa=requestAnimationFrame($i)):$i(),ni||is("scrollStart"),ni=ln())},Yc=function(){__=se.innerWidth,m_=se.innerHeight},Bo=function(){ie.cache++,!an&&!p_&&!Re.fullscreenElement&&!Re.webkitFullscreenElement&&(!lf||__!==se.innerWidth||Math.abs(se.innerHeight-m_)>se.innerHeight*.25)&&Fl.restart(!0)},ns={},$E=[],T_=function r(){return je(re,"scrollEnd",r)||Wr(!0)},is=function(t){return ns[t]&&ns[t].map(function(e){return e()})||$E},Fn=[],b_=function(t){for(var e=0;e<Fn.length;e+=5)(!t||Fn[e+4]&&Fn[e+4].query===t)&&(Fn[e].style.cssText=Fn[e+1],Fn[e].getBBox&&Fn[e].setAttribute("transform",Fn[e+2]||""),Fn[e+3].uncache=1)},sh=function(t,e){var n;for(vn=0;vn<ne.length;vn++)n=ne[vn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Ol=!0,e&&b_(e),e||is("revert")},w_=function(t,e){ie.cache++,(e||!xn)&&ie.forEach(function(n){return En(n)&&n.cacheID++&&(n.rec=0)}),On(t)&&(se.history.scrollRestoration=Qf=t)},xn,Zr=0,tp,jE=function(){if(tp!==Zr){var t=tp=Zr;requestAnimationFrame(function(){return t===Zr&&Wr(!0)})}},A_=function(){we.appendChild(Xs),th=!gn&&Xs.offsetHeight||se.innerHeight,we.removeChild(Xs)},ep=function(t){return ua(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Wr=function(t,e){if(ni&&!t&&!Ol){Ke(re,"scrollEnd",T_);return}A_(),xn=re.isRefreshing=!0,ie.forEach(function(i){return En(i)&&++i.cacheID&&(i.rec=i())});var n=is("refreshInit");d_&&re.sort(),e||sh(),ie.forEach(function(i){En(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ne.slice(0).forEach(function(i){return i.refresh()}),Ol=!1,ne.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),uf=1,ep(!0),ne.forEach(function(i){var s=Ei(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),ep(!1),uf=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ie.forEach(function(i){En(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),w_(Qf,1),Fl.pause(),Zr++,xn=2,$i(2),ne.forEach(function(i){return En(i.vars.onRefresh)&&i.vars.onRefresh(i)}),xn=re.isRefreshing=!1,is("refresh")},hf=0,xl=1,Jo,$i=function(t){if(t===2||!xn&&!Ol){re.isUpdating=!0,Jo&&Jo.update(0);var e=ne.length,n=ln(),i=n-Wc>=50,s=e&&ne[0].scroll();if(xl=hf>s?-1:1,xn||(hf=s),i&&(ni&&!jl&&n-ni>200&&(ni=0,is("scrollEnd")),Uo=Wc,Wc=n),xl<0){for(vn=e;vn-- >0;)ne[vn]&&ne[vn].update(0,i);xl=1}else for(vn=0;vn<e;vn++)ne[vn]&&ne[vn].update(0,i);re.isUpdating=!1}fa=0},df=[y_,S_,nh,eh,Kn+Zo,Kn+$o,Kn+Ko,Kn+jo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ml=df.concat([jr,Kr,"boxSizing","max"+ao,"max"+ih,"position",Kn,ke,ke+Ko,ke+$o,ke+Zo,ke+jo]),KE=function(t,e,n){Ys(n);var i=t._gsap;if(i.spacerIsNative)Ys(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},qc=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=df.length,o=e.style,a=t.style,l;s--;)l=df[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[nh]=a[eh]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[jr]=Bl(t,Sn)+We,o[Kr]=Bl(t,Xe)+We,o[ke]=a[Kn]=a[S_]=a[y_]="0",Ys(i),a[jr]=a["max"+ao]=n[jr],a[Kr]=a["max"+ih]=n[Kr],a[ke]=n[ke],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},ZE=/([A-Z])/g,Ys=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||It.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(ZE,"-$1").toLowerCase())}},il=function(t){for(var e=Ml.length,n=t.style,i=[],s=0;s<e;s++)i.push(Ml[s],n[Ml[s]]);return i.t=t,i},JE=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},yl={left:0,top:0},np=function(t,e,n,i,s,o,a,l,c,u,d,h,f,p){En(t)&&(t=t(l)),On(t)&&t.substr(0,3)==="max"&&(t=h+(t.charAt(4)==="="?gl("0"+t.substr(3),n):0));var g=f?f.time():0,_,m,y;if(f&&f.seek(0),isNaN(t)||(t=+t),Oo(t))f&&(t=It.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,t)),a&&vl(a,n,i,!0);else{En(e)&&(e=e(l));var S=(t||"0").split(" "),v,R,A,T;y=bn(e,l)||we,v=Hi(y)||{},(!v||!v.left&&!v.top)&&Zn(y).display==="none"&&(T=y.style.display,y.style.display="block",v=Hi(y),T?y.style.display=T:y.style.removeProperty("display")),R=gl(S[0],v[i.d]),A=gl(S[1]||"0",n),t=v[i.p]-c[i.p]-u+R+s-A,a&&vl(a,A,i,n-A<20||a._isStart&&A>20),n-=n-A}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var b=t+n,M=o._isStart;_="scroll"+i.d2,vl(o,b,i,M&&b>20||!M&&(d?Math.max(we[_],ui[_]):o.parentNode[_])<=b+1),d&&(c=Hi(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+We))}return f&&y&&(_=Hi(y),f.seek(h),m=Hi(y),f._caScrollDist=_[i.p]-m[i.p],t=t/f._caScrollDist*h),f&&f.seek(g),f?t:Math.round(t)},QE=/(webkit|moz|length|cssText|inset)/i,ip=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===we){t._stOrig=s.cssText,a=Zn(t);for(o in a)!+o&&!QE.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;It.core.getCache(t).uncache=1,e.appendChild(t)}},C_=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},rl=function(t,e,n){var i={};i[e.p]="+="+n,It.set(t,i)},rp=function(t,e){var n=Sr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,p={};c=c||n();var g=C_(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return g(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){ie.cache++,o.tween&&$i()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=It.to(t,l),h};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Ke(t,"wheel",n.wheelHandler),re.isTouch&&Ke(t,"touchmove",n.wheelHandler),s},re=function(){function r(e,n){Ds||r.register(It)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),cf(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!No){this.update=this.refresh=this.kill=_i;return}n=Zd(On(n)||Oo(n)||n.nodeType?{trigger:n}:n,el);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,p=s.pinSpacing,g=s.invalidateOnRefresh,_=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,S=s.once,v=s.snap,R=s.pinReparent,A=s.pinSpacer,T=s.containerAnimation,b=s.fastScrollEnd,M=s.preventOverlaps,x=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Sn:Xe,P=!d&&d!==0,N=bn(n.scroller||se),z=It.core.getCache(N),H=es(N),q=("pinType"in n?n.pinType:vr(N,"pinType")||H&&"fixed")==="fixed",$=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],W=P&&n.toggleActions.split(" "),G="markers"in n?n.markers:el.markers,st=H?0:parseFloat(Zn(N)["border"+x.p2+ao])||0,I=this,ht=n.onRefreshInit&&function(){return n.onRefreshInit(I)},Lt=GE(N,H,x),lt=WE(N,H),B=0,Z=0,ot=0,it=Sr(N,x),yt,vt,Nt,at,gt,xt,F,X,et,L,rt,Mt,ut,C,E,V,tt,Q,J,dt,pt,St,Yt,ct,_t,kt,Ht,Pt,Zt,Gt,ae,U,Tt,K,nt,Et,bt,Wt,ce;if(I._startClamp=I._endClamp=!1,I._dir=x,_*=45,I.scroller=N,I.scroll=T?T.time.bind(T):it,at=it(),I.vars=n,i=i||n.animation,"refreshPriority"in n&&(d_=1,n.refreshPriority===-9999&&(Jo=I)),z.tweenScroll=z.tweenScroll||{top:rp(N,Xe),left:rp(N,Sn)},I.tweenTo=yt=z.tweenScroll[x.p],I.scrubDuration=function(At){Tt=Oo(At)&&At,Tt?U?U.duration(At):U=It.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Tt,paused:!0,onComplete:function(){return m&&m(I)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!I.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),I.animation=i.pause(),i.scrollTrigger=I,I.scrubDuration(d),Gt=0,l||(l=i.vars.id)),v&&((!Br(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in we.style&&It.set(H?[we,ui]:N,{scrollBehavior:"auto"}),ie.forEach(function(At){return En(At)&&At.target===(H?Re.scrollingElement||ui:N)&&(At.smooth=!1)}),Nt=En(v.snapTo)?v.snapTo:v.snapTo==="labels"?YE(i):v.snapTo==="labelsDirectional"?qE(i):v.directional!==!1?function(At,$t){return rh(v.snapTo)(At,ln()-Z<500?0:$t.direction)}:It.utils.snap(v.snapTo),K=v.duration||{min:.1,max:2},K=Br(K)?qo(K.min,K.max):qo(K,K),nt=It.delayedCall(v.delay||Tt/2||.1,function(){var At=it(),$t=ln()-Z<500,Ot=yt.tween;if(($t||Math.abs(I.getVelocity())<10)&&!Ot&&!jl&&B!==At){var qt=(At-xt)/C,Ue=i&&!P?i.totalProgress():qt,ee=$t?0:(Ue-ae)/(ln()-Uo)*1e3||0,Se=It.utils.clamp(-qt,1-qt,Rs(ee/2)*ee/.185),Ge=qt+(v.inertia===!1?0:Se),xe,Me,he=v,Ln=he.onStart,Te=he.onInterrupt,hn=he.onComplete;if(xe=Nt(Ge,I),Oo(xe)||(xe=Ge),Me=Math.round(xt+xe*C),At<=F&&At>=xt&&Me!==At){if(Ot&&!Ot._initted&&Ot.data<=Rs(Me-At))return;v.inertia===!1&&(Se=xe-qt),yt(Me,{duration:K(Rs(Math.max(Rs(Ge-Ue),Rs(xe-Ue))*.185/ee/.05||0)),ease:v.ease||"power3",data:Rs(Me-At),onInterrupt:function(){return nt.restart(!0)&&Te&&Te(I)},onComplete:function(){I.update(),B=it(),i&&(U?U.resetTo("totalProgress",xe,i._tTime/i._tDur):i.progress(xe)),Gt=ae=i&&!P?i.totalProgress():I.progress,y&&y(I),hn&&hn(I)}},At,Se*C,Me-At-Se*C),Ln&&Ln(I,yt.tween)}}else I.isActive&&B!==At&&nt.restart(!0)}).pause()),l&&(ff[l]=I),h=I.trigger=bn(h||f!==!0&&f),ce=h&&h._gsap&&h._gsap.stRevert,ce&&(ce=ce(I)),f=f===!0?h:bn(f),On(a)&&(a={targets:h,className:a}),f&&(p===!1||p===Kn||(p=!p&&f.parentNode&&f.parentNode.style&&Zn(f.parentNode).display==="flex"?!1:ke),I.pin=f,vt=It.core.getCache(f),vt.spacer?E=vt.pinState:(A&&(A=bn(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),vt.spacerIsNative=!!A,A&&(vt.spacerState=il(A))),vt.spacer=Q=A||Re.createElement("div"),Q.classList.add("pin-spacer"),l&&Q.classList.add("pin-spacer-"+l),vt.pinState=E=il(f)),n.force3D!==!1&&It.set(f,{force3D:!0}),I.spacer=Q=vt.spacer,Zt=Zn(f),ct=Zt[p+x.os2],dt=It.getProperty(f),pt=It.quickSetter(f,x.a,We),qc(f,Q,Zt),tt=il(f)),G){Mt=Br(G)?Zd(G,Jd):Jd,L=nl("scroller-start",l,N,x,Mt,0),rt=nl("scroller-end",l,N,x,Mt,0,L),J=L["offset"+x.op.d2];var Le=bn(vr(N,"content")||N);X=this.markerStart=nl("start",l,Le,x,Mt,J,0,T),et=this.markerEnd=nl("end",l,Le,x,Mt,J,0,T),T&&(Wt=It.quickSetter([X,et],x.a,We)),!q&&!(bi.length&&vr(N,"fixedMarkers")===!0)&&(XE(H?we:N),It.set([L,rt],{force3D:!0}),kt=It.quickSetter(L,x.a,We),Pt=It.quickSetter(rt,x.a,We))}if(T){var Rt=T.vars.onUpdate,Ft=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){I.update(0,0,1),Rt&&Rt.apply(T,Ft||[])})}if(I.previous=function(){return ne[ne.indexOf(I)-1]},I.next=function(){return ne[ne.indexOf(I)+1]},I.revert=function(At,$t){if(!$t)return I.kill(!0);var Ot=At!==!1||!I.enabled,qt=an;Ot!==I.isReverted&&(Ot&&(Et=Math.max(it(),I.scroll.rec||0),ot=I.progress,bt=i&&i.progress()),X&&[X,et,L,rt].forEach(function(Ue){return Ue.style.display=Ot?"none":"block"}),Ot&&(an=I,I.update(Ot)),f&&(!R||!I.isActive)&&(Ot?KE(f,Q,E):qc(f,Q,Zn(f),_t)),Ot||I.update(Ot),an=qt,I.isReverted=Ot)},I.refresh=function(At,$t,Ot,qt){if(!((an||!I.enabled)&&!$t)){if(f&&At&&ni){Ke(r,"scrollEnd",T_);return}!xn&&ht&&ht(I),an=I,yt.tween&&!Ot&&(yt.tween.kill(),yt.tween=0),U&&U.pause(),g&&i&&i.revert({kill:!1}).invalidate(),I.isReverted||I.revert(!0,!0),I._subPinOffset=!1;var Ue=Lt(),ee=lt(),Se=T?T.duration():Ei(N,x),Ge=C<=.01,xe=0,Me=qt||0,he=Br(Ot)?Ot.end:n.end,Ln=n.endTrigger||h,Te=Br(Ot)?Ot.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),hn=I.pinnedContainer=n.pinnedContainer&&bn(n.pinnedContainer,I),w=h&&Math.max(0,ne.indexOf(I))||0,O=w,Y,j,k,ft,mt,wt,Dt,Xt,jt,Ut,Kt,ue,de;for(G&&Br(Ot)&&(ue=It.getProperty(L,x.p),de=It.getProperty(rt,x.p));O--;)wt=ne[O],wt.end||wt.refresh(0,1)||(an=I),Dt=wt.pin,Dt&&(Dt===h||Dt===f||Dt===hn)&&!wt.isReverted&&(Ut||(Ut=[]),Ut.unshift(wt),wt.revert(!0,!0)),wt!==ne[O]&&(w--,O--);for(En(Te)&&(Te=Te(I)),Te=qd(Te,"start",I),xt=np(Te,h,Ue,x,it(),X,L,I,ee,st,q,Se,T,I._startClamp&&"_startClamp")||(f?-.001:0),En(he)&&(he=he(I)),On(he)&&!he.indexOf("+=")&&(~he.indexOf(" ")?he=(On(Te)?Te.split(" ")[0]:"")+he:(xe=gl(he.substr(2),Ue),he=On(Te)?Te:(T?It.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,xt):xt)+xe,Ln=h)),he=qd(he,"end",I),F=Math.max(xt,np(he||(Ln?"100% 0":Se),Ln,Ue,x,it()+xe,et,rt,I,ee,st,q,Se,T,I._endClamp&&"_endClamp"))||-.001,xe=0,O=w;O--;)wt=ne[O],Dt=wt.pin,Dt&&wt.start-wt._pinPush<=xt&&!T&&wt.end>0&&(Y=wt.end-(I._startClamp?Math.max(0,wt.start):wt.start),(Dt===h&&wt.start-wt._pinPush<xt||Dt===hn)&&isNaN(Te)&&(xe+=Y*(1-wt.progress)),Dt===f&&(Me+=Y));if(xt+=xe,F+=xe,I._startClamp&&(I._startClamp+=xe),I._endClamp&&!xn&&(I._endClamp=F||-.001,F=Math.min(F,Ei(N,x))),C=F-xt||(xt-=.01)&&.001,Ge&&(ot=It.utils.clamp(0,1,It.utils.normalize(xt,F,Et))),I._pinPush=Me,X&&xe&&(Y={},Y[x.a]="+="+xe,hn&&(Y[x.p]="-="+it()),It.set([X,et],Y)),f&&!(uf&&I.end>=Ei(N,x)))Y=Zn(f),ft=x===Xe,k=it(),St=parseFloat(dt(x.a))+Me,!Se&&F>1&&(Kt=(H?Re.scrollingElement||ui:N).style,Kt={style:Kt,value:Kt["overflow"+x.a.toUpperCase()]},H&&Zn(we)["overflow"+x.a.toUpperCase()]!=="scroll"&&(Kt.style["overflow"+x.a.toUpperCase()]="scroll")),qc(f,Q,Y),tt=il(f),j=Hi(f,!0),Xt=q&&Sr(N,ft?Sn:Xe)(),p?(_t=[p+x.os2,C+Me+We],_t.t=Q,O=p===ke?Bl(f,x)+C+Me:0,O&&(_t.push(x.d,O+We),Q.style.flexBasis!=="auto"&&(Q.style.flexBasis=O+We)),Ys(_t),hn&&ne.forEach(function(Be){Be.pin===hn&&Be.vars.pinSpacing!==!1&&(Be._subPinOffset=!0)}),q&&it(Et)):(O=Bl(f,x),O&&Q.style.flexBasis!=="auto"&&(Q.style.flexBasis=O+We)),q&&(mt={top:j.top+(ft?k-xt:Xt)+We,left:j.left+(ft?Xt:k-xt)+We,boxSizing:"border-box",position:"fixed"},mt[jr]=mt["max"+ao]=Math.ceil(j.width)+We,mt[Kr]=mt["max"+ih]=Math.ceil(j.height)+We,mt[Kn]=mt[Kn+Ko]=mt[Kn+$o]=mt[Kn+Zo]=mt[Kn+jo]="0",mt[ke]=Y[ke],mt[ke+Ko]=Y[ke+Ko],mt[ke+$o]=Y[ke+$o],mt[ke+Zo]=Y[ke+Zo],mt[ke+jo]=Y[ke+jo],V=JE(E,mt,R),xn&&it(0)),i?(jt=i._initted,Vc(1),i.render(i.duration(),!0,!0),Yt=dt(x.a)-St+C+Me,Ht=Math.abs(C-Yt)>1,q&&Ht&&V.splice(V.length-2,2),i.render(0,!0,!0),jt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Vc(0)):Yt=C,Kt&&(Kt.value?Kt.style["overflow"+x.a.toUpperCase()]=Kt.value:Kt.style.removeProperty("overflow-"+x.a));else if(h&&it()&&!T)for(j=h.parentNode;j&&j!==we;)j._pinOffset&&(xt-=j._pinOffset,F-=j._pinOffset),j=j.parentNode;Ut&&Ut.forEach(function(Be){return Be.revert(!1,!0)}),I.start=xt,I.end=F,at=gt=xn?Et:it(),!T&&!xn&&(at<Et&&it(Et),I.scroll.rec=0),I.revert(!1,!0),Z=ln(),nt&&(B=-1,nt.restart(!0)),an=0,i&&P&&(i._initted||bt)&&i.progress()!==bt&&i.progress(bt||0,!0).render(i.time(),!0,!0),(Ge||ot!==I.progress||T||g)&&(i&&!P&&i.totalProgress(T&&xt<-.001&&!ot?It.utils.normalize(xt,F,0):ot,!0),I.progress=Ge||(at-xt)/C===ot?0:ot),f&&p&&(Q._pinOffset=Math.round(I.progress*Yt)),U&&U.invalidate(),isNaN(ue)||(ue-=It.getProperty(L,x.p),de-=It.getProperty(rt,x.p),rl(L,x,ue),rl(X,x,ue-(qt||0)),rl(rt,x,de),rl(et,x,de-(qt||0))),Ge&&!xn&&I.update(),u&&!xn&&!ut&&(ut=!0,u(I),ut=!1)}},I.getVelocity=function(){return(it()-gt)/(ln()-Uo)*1e3||0},I.endAnimation=function(){Co(I.callbackAnimation),i&&(U?U.progress(1):i.paused()?P||Co(i,I.direction<0,1):Co(i,i.reversed()))},I.labelToScroll=function(At){return i&&i.labels&&(xt||I.refresh()||xt)+i.labels[At]/i.duration()*C||0},I.getTrailing=function(At){var $t=ne.indexOf(I),Ot=I.direction>0?ne.slice(0,$t).reverse():ne.slice($t+1);return(On(At)?Ot.filter(function(qt){return qt.vars.preventOverlaps===At}):Ot).filter(function(qt){return I.direction>0?qt.end<=xt:qt.start>=F})},I.update=function(At,$t,Ot){if(!(T&&!Ot&&!At)){var qt=xn===!0?Et:I.scroll(),Ue=At?0:(qt-xt)/C,ee=Ue<0?0:Ue>1?1:Ue||0,Se=I.progress,Ge,xe,Me,he,Ln,Te,hn,w;if($t&&(gt=at,at=T?it():qt,v&&(ae=Gt,Gt=i&&!P?i.totalProgress():ee)),_&&f&&!an&&!Za&&ni&&(!ee&&xt<qt+(qt-gt)/(ln()-Uo)*_?ee=1e-4:ee===1&&F>qt+(qt-gt)/(ln()-Uo)*_&&(ee=.9999)),ee!==Se&&I.enabled){if(Ge=I.isActive=!!ee&&ee<1,xe=!!Se&&Se<1,Te=Ge!==xe,Ln=Te||!!ee!=!!Se,I.direction=ee>Se?1:-1,I.progress=ee,Ln&&!an&&(Me=ee&&!Se?0:ee===1?1:Se===1?2:3,P&&(he=!Te&&W[Me+1]!=="none"&&W[Me+1]||W[Me],w=i&&(he==="complete"||he==="reset"||he in i))),M&&(Te||w)&&(w||d||!i)&&(En(M)?M(I):I.getTrailing(M).forEach(function(k){return k.endAnimation()})),P||(U&&!an&&!Za?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",ee,i._tTime/i._tDur):(U.vars.totalProgress=ee,U.invalidate().restart())):i&&i.totalProgress(ee,!!(an&&(Z||At)))),f){if(At&&p&&(Q.style[p+x.os2]=ct),!q)pt(Fo(St+Yt*ee));else if(Ln){if(hn=!At&&ee>Se&&F+1>qt&&qt+1>=Ei(N,x),R)if(!At&&(Ge||hn)){var O=Hi(f,!0),Y=qt-xt;ip(f,we,O.top+(x===Xe?Y:0)+We,O.left+(x===Xe?0:Y)+We)}else ip(f,Q);Ys(Ge||hn?V:tt),Ht&&ee<1&&Ge||pt(St+(ee===1&&!hn?Yt:0))}}v&&!yt.tween&&!an&&!Za&&nt.restart(!0),a&&(Te||S&&ee&&(ee<1||!Gc))&&ua(a.targets).forEach(function(k){return k.classList[Ge||S?"add":"remove"](a.className)}),o&&!P&&!At&&o(I),Ln&&!an?(P&&(w&&(he==="complete"?i.pause().totalProgress(1):he==="reset"?i.restart(!0).pause():he==="restart"?i.restart(!0):i[he]()),o&&o(I)),(Te||!Gc)&&(c&&Te&&Xc(I,c),$[Me]&&Xc(I,$[Me]),S&&(ee===1?I.kill(!1,1):$[Me]=0),Te||(Me=ee===1?1:3,$[Me]&&Xc(I,$[Me]))),b&&!Ge&&Math.abs(I.getVelocity())>(Oo(b)?b:2500)&&(Co(I.callbackAnimation),U?U.progress(1):Co(i,he==="reverse"?1:!ee,1))):P&&o&&!an&&o(I)}if(Pt){var j=T?qt/T.duration()*(T._caScrollDist||0):qt;kt(j+(L._isFlipped?1:0)),Pt(j)}Wt&&Wt(-qt/T.duration()*(T._caScrollDist||0))}},I.enable=function(At,$t){I.enabled||(I.enabled=!0,Ke(N,"resize",Bo),H||Ke(N,"scroll",Ps),ht&&Ke(r,"refreshInit",ht),At!==!1&&(I.progress=ot=0,at=gt=B=it()),$t!==!1&&I.refresh())},I.getTween=function(At){return At&&yt?yt.tween:U},I.setPositions=function(At,$t,Ot,qt){if(T){var Ue=T.scrollTrigger,ee=T.duration(),Se=Ue.end-Ue.start;At=Ue.start+Se*At/ee,$t=Ue.start+Se*$t/ee}I.refresh(!1,!1,{start:$d(At,Ot&&!!I._startClamp),end:$d($t,Ot&&!!I._endClamp)},qt),I.update()},I.adjustPinSpacing=function(At){if(_t&&At){var $t=_t.indexOf(x.d)+1;_t[$t]=parseFloat(_t[$t])+At+We,_t[1]=parseFloat(_t[1])+At+We,Ys(_t)}},I.disable=function(At,$t){if(I.enabled&&(At!==!1&&I.revert(!0,!0),I.enabled=I.isActive=!1,$t||U&&U.pause(),Et=0,vt&&(vt.uncache=1),ht&&je(r,"refreshInit",ht),nt&&(nt.pause(),yt.tween&&yt.tween.kill()&&(yt.tween=0)),!H)){for(var Ot=ne.length;Ot--;)if(ne[Ot].scroller===N&&ne[Ot]!==I)return;je(N,"resize",Bo),H||je(N,"scroll",Ps)}},I.kill=function(At,$t){I.disable(At,$t),U&&!$t&&U.kill(),l&&delete ff[l];var Ot=ne.indexOf(I);Ot>=0&&ne.splice(Ot,1),Ot===vn&&xl>0&&vn--,Ot=0,ne.forEach(function(qt){return qt.scroller===I.scroller&&(Ot=1)}),Ot||xn||(I.scroll.rec=0),i&&(i.scrollTrigger=null,At&&i.revert({kill:!1}),$t||i.kill()),X&&[X,et,L,rt].forEach(function(qt){return qt.parentNode&&qt.parentNode.removeChild(qt)}),Jo===I&&(Jo=0),f&&(vt&&(vt.uncache=1),Ot=0,ne.forEach(function(qt){return qt.pin===f&&Ot++}),Ot||(vt.spacer=0)),n.onKill&&n.onKill(I)},ne.push(I),I.enable(!1,!1),ce&&ce(I),i&&i.add&&!C){var Jt=I.update;I.update=function(){I.update=Jt,xt||F||I.refresh()},It.delayedCall(.01,I.update),C=.01,xt=F=0}else I.refresh();f&&jE()},r.register=function(n){return Ds||(It=n||v_(),g_()&&window.document&&r.enable(),Ds=No),Ds},r.defaults=function(n){if(n)for(var i in n)el[i]=n[i];return el},r.disable=function(n,i){No=0,ne.forEach(function(o){return o[i?"kill":"disable"](n)}),je(se,"wheel",Ps),je(Re,"scroll",Ps),clearInterval(Ka),je(Re,"touchcancel",_i),je(we,"touchstart",_i),Qa(je,Re,"pointerdown,touchstart,mousedown",jd),Qa(je,Re,"pointerup,touchend,mouseup",Kd),Fl.kill(),Ja(je);for(var s=0;s<ie.length;s+=3)tl(je,ie[s],ie[s+1]),tl(je,ie[s],ie[s+2])},r.enable=function(){if(se=window,Re=document,ui=Re.documentElement,we=Re.body,It&&(ua=It.utils.toArray,qo=It.utils.clamp,cf=It.core.context||_i,Vc=It.core.suppressOverwrites||_i,Qf=se.history.scrollRestoration||"auto",hf=se.pageYOffset,It.core.globals("ScrollTrigger",r),we)){No=1,Xs=document.createElement("div"),Xs.style.height="100vh",Xs.style.position="absolute",A_(),VE(),Fe.register(It),r.isTouch=Fe.isTouch,lr=Fe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),lf=Fe.isTouch===1,Ke(se,"wheel",Ps),h_=[se,Re,ui,we],It.matchMedia?(r.matchMedia=function(l){var c=It.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},It.addEventListener("matchMediaInit",function(){return sh()}),It.addEventListener("matchMediaRevert",function(){return b_()}),It.addEventListener("matchMedia",function(){Wr(0,1),is("matchMedia")}),It.matchMedia("(orientation: portrait)",function(){return Yc(),Yc})):console.warn("Requires GSAP 3.11.0 or later"),Yc(),Ke(Re,"scroll",Ps);var n=we.style,i=n.borderTopStyle,s=It.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=Hi(we),Xe.m=Math.round(o.top+Xe.sc())||0,Sn.m=Math.round(o.left+Sn.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),Ka=setInterval(Qd,250),It.delayedCall(.5,function(){return Za=0}),Ke(Re,"touchcancel",_i),Ke(we,"touchstart",_i),Qa(Ke,Re,"pointerdown,touchstart,mousedown",jd),Qa(Ke,Re,"pointerup,touchend,mouseup",Kd),af=It.utils.checkPrefix("transform"),Ml.push(af),Ds=ln(),Fl=It.delayedCall(.2,Wr).pause(),Ls=[Re,"visibilitychange",function(){var l=se.innerWidth,c=se.innerHeight;Re.hidden?(Xd=l,Yd=c):(Xd!==l||Yd!==c)&&Bo()},Re,"DOMContentLoaded",Wr,se,"load",Wr,se,"resize",Bo],Ja(Ke),ne.forEach(function(l){return l.enable(0,1)}),a=0;a<ie.length;a+=3)tl(je,ie[a],ie[a+1]),tl(je,ie[a],ie[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Gc=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Ka)||(Ka=i)&&setInterval(Qd,i),"ignoreMobileResize"in n&&(lf=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Ja(je)||Ja(Ke,n.autoRefreshEvents||"none"),p_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=bn(n),o=ie.indexOf(s),a=es(s);~o&&ie.splice(o,a?6:2),i&&(a?bi.unshift(se,i,we,i,ui,i):bi.unshift(s,i))},r.clearMatchMedia=function(n){ne.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(On(n)?bn(n):n).getBoundingClientRect(),a=o[s?jr:Kr]*i||0;return s?o.right-a>0&&o.left+a<se.innerWidth:o.bottom-a>0&&o.top+a<se.innerHeight},r.positionInViewport=function(n,i,s){On(n)&&(n=bn(n));var o=n.getBoundingClientRect(),a=o[s?jr:Kr],l=i==null?a/2:i in zl?zl[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/se.innerWidth:(o.top+l)/se.innerHeight},r.killAll=function(n){if(ne.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ns.killAll||[];ns={},i.forEach(function(s){return s()})}},r}();re.version="3.12.5";re.saveStyles=function(r){return r?ua(r).forEach(function(t){if(t&&t.style){var e=Fn.indexOf(t);e>=0&&Fn.splice(e,5),Fn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),It.core.getCache(t),cf())}}):Fn};re.revert=function(r,t){return sh(!r,t)};re.create=function(r,t){return new re(r,t)};re.refresh=function(r){return r?Bo():(Ds||re.register())&&Wr(!0)};re.update=function(r){return++ie.cache&&$i(r===!0?2:0)};re.clearScrollMemory=w_;re.maxScroll=function(r,t){return Ei(r,t?Sn:Xe)};re.getScrollFunc=function(r,t){return Sr(bn(r),t?Sn:Xe)};re.getById=function(r){return ff[r]};re.getAll=function(){return ne.filter(function(r){return r.vars.id!=="ScrollSmoother"})};re.isScrolling=function(){return!!ni};re.snapDirectional=rh;re.addEventListener=function(r,t){var e=ns[r]||(ns[r]=[]);~e.indexOf(t)||e.push(t)};re.removeEventListener=function(r,t){var e=ns[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};re.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var d=[],h=[],f=It.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(p){d.length||f.restart(!0),d.push(p.trigger),h.push(p),s<=d.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&En(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return En(s)&&(s=s(),Ke(re,"refresh",function(){return s=t.batchMax()})),ua(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(re.create(c))}),e};var sp=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},$c=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Fe.isTouch?" pinch-zoom":""):"none",t===ui&&r(we,e)},sl={auto:1,scroll:1},tT=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||It.core.getCache(s),a=ln(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==we&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(sl[(l=Zn(s)).overflowY]||sl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!es(s)&&(sl[(l=Zn(s)).overflowY]||sl[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},R_=function(t,e,n,i){return Fe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&tT,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Ke(Re,Fe.eventTypes[0],ap,!1,!0)},onDisable:function(){return je(Re,Fe.eventTypes[0],ap,!0)}})},eT=/(input|label|select|textarea)/i,op,ap=function(t){var e=eT.test(t.target.tagName);(e||op)&&(t._gsapAllow=!0,op=e)},nT=function(t){Br(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=bn(t.target)||ui,u=It.core.globals().ScrollSmoother,d=u&&u.get(),h=lr&&(t.content&&bn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),f=Sr(c,Xe),p=Sr(c,Sn),g=1,_=(Fe.isTouch&&se.visualViewport?se.visualViewport.scale*se.visualViewport.width:se.outerWidth)/se.innerWidth,m=0,y=En(i)?function(){return i(a)}:function(){return i||2.8},S,v,R=R_(c,t.type,!0,s),A=function(){return v=!1},T=_i,b=_i,M=function(){l=Ei(c,Xe),b=qo(lr?1:0,l),n&&(T=qo(0,Ei(c,Sn))),S=Zr},x=function(){h._gsap.y=Fo(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},P=function(){if(v){requestAnimationFrame(A);var G=Fo(a.deltaY/2),st=b(f.v-G);if(h&&st!==f.v+f.offset){f.offset=st-f.v;var I=Fo((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+I+", 0, 1)",h._gsap.y=I+"px",f.cacheID=ie.cache,$i()}return!0}f.offset&&x(),v=!0},N,z,H,q,$=function(){M(),N.isActive()&&N.vars.scrollY>l&&(f()>l?N.progress(1)&&f(l):N.resetTo("scrollY",l))};return h&&It.set(h,{y:"+=0"}),t.ignoreCheck=function(W){return lr&&W.type==="touchmove"&&P()||g>1.05&&W.type!=="touchstart"||a.isGesturing||W.touches&&W.touches.length>1},t.onPress=function(){v=!1;var W=g;g=Fo((se.visualViewport&&se.visualViewport.scale||1)/_),N.pause(),W!==g&&$c(c,g>1.01?!0:n?!1:"x"),z=p(),H=f(),M(),S=Zr},t.onRelease=t.onGestureStart=function(W,G){if(f.offset&&x(),!G)q.restart(!0);else{ie.cache++;var st=y(),I,ht;n&&(I=p(),ht=I+st*.05*-W.velocityX/.227,st*=sp(p,I,ht,Ei(c,Sn)),N.vars.scrollX=T(ht)),I=f(),ht=I+st*.05*-W.velocityY/.227,st*=sp(f,I,ht,Ei(c,Xe)),N.vars.scrollY=b(ht),N.invalidate().duration(st).play(.01),(lr&&N.vars.scrollY>=l||I>=l-1)&&It.to({},{onUpdate:$,duration:st})}o&&o(W)},t.onWheel=function(){N._ts&&N.pause(),ln()-m>1e3&&(S=0,m=ln())},t.onChange=function(W,G,st,I,ht){if(Zr!==S&&M(),G&&n&&p(T(I[2]===G?z+(W.startX-W.x):p()+G-I[1])),st){f.offset&&x();var Lt=ht[2]===st,lt=Lt?H+W.startY-W.y:f()+st-ht[1],B=b(lt);Lt&&lt!==B&&(H+=B-lt),f(B)}(st||G)&&$i()},t.onEnable=function(){$c(c,n?!1:"x"),re.addEventListener("refresh",$),Ke(se,"resize",$),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=p.smooth=!1),R.enable()},t.onDisable=function(){$c(c,!0),je(se,"resize",$),re.removeEventListener("refresh",$),R.kill()},t.lockAxis=t.lockAxis!==!1,a=new Fe(t),a.iOS=lr,lr&&!f()&&f(1),lr&&It.ticker.add(_i),q=a._dc,N=It.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:C_(f,f(),function(){return N.pause()})},onUpdate:$i,onComplete:q.vars.onComplete}),a};re.sort=function(r){return ne.sort(r||function(t,e){return(t.vars.refreshPriority||0)*-1e6+t.start-(e.start+(e.vars.refreshPriority||0)*-1e6)})};re.observe=function(r){return new Fe(r)};re.normalizeScroll=function(r){if(typeof r>"u")return gn;if(r===!0&&gn)return gn.enable();if(r===!1){gn&&gn.kill(),gn=r;return}var t=r instanceof Fe?r:nT(r);return gn&&gn.target===t.target&&gn.kill(),es(t.target)&&(gn=t),t};re.core={_getVelocityProp:of,_inputObserver:R_,_scrollers:ie,_proxies:bi,bridge:{ss:function(){ni||is("scrollStart"),ni=ln()},ref:function(){return an}}};v_()&&It.registerPlugin(re);so.registerPlugin(re);function iT({track:r,canvas:t,cam:e,hooks:n={}}){const i=document.getElementById("rail-fill"),s=document.getElementById("station-label"),o=document.getElementById("scroll-hint"),a=document.getElementById("back-btn"),l=document.getElementById("tip");let c="",u=null,d=null;const h=re.create({trigger:r,start:"top top",end:"bottom bottom",scrub:!0,onUpdate:v=>{e.state.focused||e.setTarget(v.progress)}});function f(){const v=e.state.progress;i&&(i.style.transform=`scaleY(${Math.max(.001,v)})`);const R=e.stationName();s&&R!==c&&(c=R,s.textContent=R,s.classList.remove("pop"),s.offsetWidth,s.classList.add("pop")),o&&o.classList.toggle("gone",v>.015)}function p(v){return{x:v.clientX/window.innerWidth*2-1,y:-(v.clientY/window.innerHeight*2-1)}}function g(v){e.state.hovered!==v&&(e.state.hovered=v,t.style.cursor=v?"pointer":(e.state.focused,"grab"),l&&(v?(l.textContent=v.name,l.hidden=!1):l.hidden=!0))}t.addEventListener("pointermove",v=>{var A;const R=p(v);if(e.pointer.tx=R.x,e.pointer.ty=-R.y,l&&e.state.hovered&&(l.style.transform=`translate(${v.clientX+14}px, ${v.clientY+12}px)`),u){(A=n.onDrag)==null||A.call(n,v.clientX-u.x,v.clientY-u.y),u={x:v.clientX,y:v.clientY};return}e.state.flying||g(e.pickAt(R.x,R.y))}),t.addEventListener("pointerleave",()=>g(null)),t.addEventListener("pointerdown",v=>{var R;d={x:v.clientX,y:v.clientY,t:performance.now()},e.state.focused&&(u={x:v.clientX,y:v.clientY},t.style.cursor="grabbing",(R=t.setPointerCapture)==null||R.call(t,v.pointerId))}),t.addEventListener("pointerup",v=>{const R=u&&Math.hypot(v.clientX-u.x,v.clientY-u.y)>2;if(u=null,e.state.focused&&(t.style.cursor="grab"),!d)return;const A=Math.hypot(v.clientX-d.x,v.clientY-d.y),T=performance.now()-d.t<600;if(d=null,A>8||!T||R)return;const b=p(v),M=e.pickAt(b.x,b.y);M&&M!==e.state.focused?m(M):!M&&e.state.focused});let _=0;function m(v,R){var T;_=window.scrollY,document.body.classList.add("focus-mode"),t.style.touchAction="none",(T=n.onFocus)==null||T.call(n,v),R&&R.side?e.focusSide(v,R.dir,R):e.focus(v);const A=document.getElementById("status-card");if(A&&!A.classList.contains("collapsed")){A.classList.add("collapsed");const b=document.getElementById("sc-toggle");b&&(b.textContent="+")}a&&(a.hidden=!1),s&&(s.textContent=v.name,s.classList.add("pop"))}function y(){var v;e.state.focused&&((v=n.onUnfocus)==null||v.call(n,e.state.focused),e.unfocus(),document.body.classList.remove("focus-mode"),t.style.touchAction="",a&&(a.hidden=!0),window.scrollTo({top:_,behavior:"auto"}))}a==null||a.addEventListener("click",y),window.addEventListener("keydown",v=>{v.key==="Escape"&&y()}),t.addEventListener("wheel",v=>{e.state.focused&&(v.preventDefault(),e.panBy(v.deltaY*.0022))},{passive:!1});function S(){f(),a&&(a.hidden=!e.state.focused)}return{st:h,update:S,enterFocus:m,exitFocus:y,get progress(){return e.state.progress}}}const rT={planets:{label:"NASA NSSDCA — Planetary Fact Sheet (Metric)",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/"},sun:{label:"NASA NSSDCA — Sun Fact Sheet",url:"https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html"}},Ro={sun:{name:"الشمس",sub:"نجم قزم أصفر — G2 V",blurb:"نجم في قلب النظام الشمسي، وهو مصدر الضوء والحرارة لكل الكواكب. الطاقة بتتولّد في قلبه بالاندماج النووي وتوصل سطحه، فالضوء اللي بنشوفه بياخد حوالي 8 دقايق لحد ما يوصل الأرض.",rows:[["نصف القطر (متوسط حجمي)","695,700 كم"],["الكتلة","1.989 × 10³⁰ كجم"],["الجاذبية عند السطح","274 م/ث²"],["فترة الدوران","609.12 ساعة"],["الحرارة الفعّالة","5,772 كلفن"],["اللمعان","3.828 × 10²⁶ واط"]],source:"sun"},mercury:{name:"عطارد",sub:"أصغر كواكب المجموعة وأقربها للشمس",blurb:"سطحه مغطى بالفوهات وشبه القمر. مفيش غلاف جوي محسوس يوزّع الحرارة، فالجانب اللي في الشمس بيتحمّى بشدة والجانب التاني بيتجمّد.",rows:[["القطر","4,879 كم"],["الكتلة","0.330 × 10²⁴ كجم"],["الجاذبية","3.7 م/ث²"],["المسافة عن الشمس","57.9 مليون كم"],["طول اليوم الشمسي","4,222.6 ساعة"],["طول السنة","88 يوم أرضي"],["متوسط الحرارة","167 °C"],["عدد الأقمار","0"]],source:"planets"},venus:{name:"الزهرة",sub:"أحر كوكب في المجموعة",blurb:"قريبة من الأرض في الحجم، بس غلافها الجوي الكثيف من ثاني أكسيد الكربون بيعمل احتباس حراري قوي، فسطحها أسخن من عطارد نفسه. وبتلف حول محورها في اتجاه معاكس لدورانها حول الشمس.",rows:[["القطر","12,104 كم"],["الكتلة","4.87 × 10²⁴ كجم"],["الجاذبية","8.9 م/ث²"],["المسافة عن الشمس","108.2 مليون كم"],["طول اليوم الشمسي","2,802.0 ساعة"],["طول السنة","224.7 يوم أرضي"],["متوسط الحرارة","464 °C"],["عدد الأقمار","0"]],source:"planets"},earth:{name:"الأرض",sub:"الكوكب اللي فيه حياة",blurb:"الكوكب الوحيد المعروف فيه حياة، وفيه مية سائلة على سطحه وغلاف جوي بيحمي سطحه. حوالي 71% من سطحه مية، وده اللي بيدّي اللون الأزرق اللي بيميّزه.",rows:[["القطر","12,756 كم"],["الكتلة","5.97 × 10²⁴ كجم"],["الجاذبية","9.8 م/ث²"],["المسافة عن الشمس","149.6 مليون كم"],["طول اليوم الشمسي","24.0 ساعة"],["طول السنة","365.2 يوم"],["متوسط الحرارة","15 °C"],["عدد الأقمار","1 (القمر)"]],source:"planets"},mars:{name:"المريخ",sub:"الكوكب الأحمر",blurb:"لونه الأحمر جاي من أكسيد الحديد في ترابه. فيه براكين ووديان ضخمة، وغلافه الجوي رقيق جدًا مقارنة بالأرض.",rows:[["القطر","6,792 كم"],["الكتلة","0.642 × 10²⁴ كجم"],["الجاذبية","3.7 م/ث²"],["المسافة عن الشمس","228.0 مليون كم"],["طول اليوم الشمسي","24.7 ساعة"],["طول السنة","687 يوم أرضي"],["متوسط الحرارة","−65 °C"],["عدد الأقمار","2"]],source:"planets"},jupiter:{name:"المشتري",sub:"أكبر كواكب المجموعة",blurb:"عملاق غازي، وحجمه أكبر من كل الكواكب التانية مجتمعة. البقعة الحمراء الكبيرة اللي على سطحه عاصفة مستمرة من قرون.",rows:[["القطر","142,984 كم"],["الكتلة","1,898 × 10²⁴ كجم"],["الجاذبية","23.1 م/ث²"],["المسافة عن الشمس","778.5 مليون كم"],["طول اليوم الشمسي","9.9 ساعة"],["طول السنة","4,331 يوم أرضي"],["متوسط الحرارة","−110 °C"],["عدد الأقمار","95"]],source:"planets"},saturn:{name:"زحل",sub:"صاحب الحلقات",blurb:"حلقاته مكوّنة من جليد وصخور صغيرة. كثافته أقل من كثافة الماء السائل، وده اللي بيخلّيه أخف كوكب في المجموعة نسبيًا لحجمه.",rows:[["القطر","120,536 كم"],["الكتلة","568 × 10²⁴ كجم"],["الجاذبية","9.0 م/ث²"],["المسافة عن الشمس","1,432.0 مليون كم"],["طول اليوم الشمسي","10.7 ساعة"],["طول السنة","10,747 يوم أرضي"],["متوسط الحرارة","−140 °C"],["عدد الأقمار","274"]],source:"planets"},uranus:{name:"أورانوس",sub:"الجليد العملاق المائل",blurb:"بيلف على جانبه: محوره مايل 97.8 درجة عن مستوى مداره، فالقطبين بيتعرضوا للشمس بالتناوب لفترات طويلة. لونه المزرق جاي من الميثان في غلافه الجوي.",rows:[["القطر","51,118 كم"],["الكتلة","86.8 × 10²⁴ كجم"],["الجاذبية","8.7 م/ث²"],["المسافة عن الشمس","2,867.0 مليون كم"],["طول اليوم الشمسي","17.2 ساعة"],["طول السنة","30,589 يوم أرضي"],["متوسط الحرارة","−195 °C"],["عدد الأقمار","28"]],source:"planets"},neptune:{name:"نبتون",sub:"أبعد كوكب عن الشمس",blurb:"أبعد كوكب في المجموعة، وبيضربه أسرع نظام رياح فيها. لونه أزرق غامق، وهو الكوكب الوحيد اللي اتحدد مكانه بالحساب قبل ما يترصد بالتلسكوب.",rows:[["القطر","49,528 كم"],["الكتلة","102 × 10²⁴ كجم"],["الجاذبية","11.0 م/ث²"],["المسافة عن الشمس","4,515.0 مليون كم"],["طول اليوم الشمسي","16.1 ساعة"],["طول السنة","59,800 يوم أرضي"],["متوسط الحرارة","−200 °C"],["عدد الأقمار","16"]],source:"planets"}},sT={sun:{dist:"0",temp:"5,772 كلفن (السطح)",grav:"274 م/ث²"},mercury:{dist:"57.9",temp:"167 °C",grav:"3.7 م/ث²"},venus:{dist:"108.2",temp:"464 °C",grav:"8.9 م/ث²"},earth:{dist:"149.6",temp:"15 °C",grav:"9.8 م/ث²"},mars:{dist:"228.0",temp:"−65 °C",grav:"3.7 م/ث²"},jupiter:{dist:"778.5",temp:"−110 °C",grav:"23.1 م/ث²"},saturn:{dist:"1,432.0",temp:"−140 °C",grav:"9.0 م/ث²"},uranus:{dist:"2,867.0",temp:"−195 °C",grav:"8.7 م/ث²"},neptune:{dist:"4,515.0",temp:"−200 °C",grav:"11.0 م/ث²"}},jc=["sun","mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],oT={sun:"#ffb347",mercury:"#9c8f84",venus:"#d8b06a",earth:"#5fa8ff",mars:"#c1502e",jupiter:"#d9a97a",saturn:"#e3d3a4",uranus:"#8fd6e0",neptune:"#5b8fd6"};function aT({cam:r,onJump:t}){const e=document.getElementById("station-card"),n=document.getElementById("card-kicker"),i=document.getElementById("card-title"),s=document.getElementById("card-sub"),o=document.getElementById("card-blurb"),a=document.getElementById("card-facts"),l=document.getElementById("card-src"),c=document.getElementById("hud-list"),u=document.getElementById("tel-name"),d=document.getElementById("tel-dist"),h=document.getElementById("tel-temp"),f=document.getElementById("tel-grav");let p=null,g=null,_=null;const m=new Map;c&&(c.innerHTML="",jc.forEach((b,M)=>{const x=Ro[b],P=document.createElement("li");P.className="hud-item",P.dataset.key=b,P.innerHTML=`
        <button type="button" aria-label="${x.name}">
          <i class="hud-dot" style="--dot:${oT[b]}"></i>
          <span class="hud-name">${x.name}</span>
        </button>`,P.querySelector("button").addEventListener("click",()=>{t&&t(M)}),c.appendChild(P),m.set(b,P)}));function y(b){const M=Ro[b];if(!M)return;const x=jc.indexOf(b)+1;if(n&&(n.textContent=`المحطة ${x} من ${jc.length}`),i&&(i.innerHTML=M.name.split(" ").map(P=>`<span class="w">${P}</span>`).join(" ")),s&&(s.textContent=M.sub),o&&(o.textContent=M.blurb),a&&(a.innerHTML=M.rows.map(([P,N])=>`<li class="fact-row"><span class="fk">${P}</span><span class="fv">${N}</span></li>`).join("")),l){const P=rT[M.source];l.innerHTML=`المصدر: <a href="${P.url}" target="_blank" rel="noopener">${P.label}</a>`}}function S(b){if(!e||!Ro[b]||g===b)return;g=b,_==null||_.kill(),y(b);const M=e.querySelectorAll("#card-title .w"),x=e.querySelectorAll(".fact-row"),P=[s,o].filter(Boolean);_=so.timeline({paused:!0,defaults:{ease:"power2.out"}}),_.fromTo(e,{opacity:0,y:14},{opacity:1,y:0,duration:.38},0).from(M,{opacity:0,y:16,filter:"blur(8px)",duration:.5,stagger:.07},.06).from(P,{opacity:0,y:10,duration:.45,stagger:.07},.18).from(x,{opacity:0,x:16,duration:.4,stagger:.045},.28).from(e.querySelectorAll(".scat-src"),{opacity:0,duration:.4},.62),_.time(0),document.body.classList.add("card-on"),document.body.dataset.cardKey=b}function v(){!e||g===null||(g=null,_==null||_.kill(),_=so.timeline({paused:!0}),_.to(e,{opacity:0,y:10,duration:.25,ease:"power2.in"}),_.time(0),document.body.classList.remove("card-on"),delete document.body.dataset.cardKey)}function R(b,M){const x=sT[b];if(!x){u&&(u.textContent=M||"—"),d&&(d.textContent="—"),h&&(h.textContent="—"),f&&(f.textContent="—");return}const P=Ro[b];u&&(u.textContent=M||P.name),d&&(d.textContent=b==="sun"?"0 مليون كم":`${x.dist} مليون كم`),h&&(h.textContent=x.temp),f&&(f.textContent=x.grav)}function A(b=.016){_&&_.time()<_.duration()&&_.time(Math.min(_.duration(),_.time()+b));const M=r.state.focused;let x=null;M?x=M.isMoon?M.parent.key:M.key:x=r.stationKey(),x!==p&&(p=x,m.forEach((P,N)=>P.classList.toggle("active",N===x))),x&&Ro[x]?(S(x),R(x,M?M.name:null)):(v(),M&&R(null,M.name))}function T(){_&&_.time(_.duration())}return{update:A,showCard:S,hideCard:v,finish:T,jumpTo:b=>t==null?void 0:t(b)}}const P_=6371,pf=[{key:"sun",name:"الشمس",dia:1391400,map:"sunMap",color:16757575,sun:!0},{key:"jupiter",name:"المشتري",dia:142984,map:"jupiterMap",color:14264698},{key:"saturn",name:"زحل",dia:120536,map:"saturnMap",color:14930852},{key:"uranus",name:"أورانوس",dia:51118,map:"uranusMap",color:9426656},{key:"neptune",name:"نبتون",dia:49528,map:"neptuneMap",color:6000598},{key:"earth",name:"الأرض",dia:12756,map:"earthDay",color:6269183},{key:"venus",name:"الزهرة",dia:12104,map:"venusSurface",color:14200938},{key:"mars",name:"المريخ",dia:6792,map:"marsMap",color:12668974},{key:"mercury",name:"عطارد",dia:4879,map:"mercuryMap",color:10260356}],ol=r=>r.dia/2/P_,lT=r=>r.dia/2/P_,cT=r=>r.toLocaleString("en-US"),lp="http://www.w3.org/2000/svg";function uT({renderer:r,textures:t}){const e=new qp;e.background=new Vt(263692);const n=new Wl(-1,1,1,-1,-4e3,4e3);n.position.set(0,0,100),e.add(new tm(16777215,.55));const i=new zu(16773852,2.1);i.position.set(-.6,.8,1),e.add(i);const s=new zu(8956671,.45);s.position.set(.7,.2,.6),e.add(s);const o=new kn;e.add(o);const a=new Map,l=document.getElementById("cmp-labels"),c=document.getElementById("cmp-note"),u=document.getElementById("cmp-src"),d=document.querySelector(".cmp-bar"),h=document.getElementById("compare");let f=null;l&&(f=document.createElementNS(lp,"svg"),f.setAttribute("id","cmp-leaders"),f.setAttribute("aria-hidden","true"),l.appendChild(f));const p={active:!1,showSun:!1,duo:null,viewH:40,panX:0,rowWidth:0,maxR:1,labelRows:1,labelH:34,topPad:100,bottomPad:60,t:0},g=()=>p.labelH+6;function _(lt){const B=new ci(ol(lt),64,48),Z=lt.sun?new da({map:t[lt.map]||null,color:16777215}):new cr({map:t[lt.map]||null,roughness:.95,metalness:.02,color:16777215}),ot=new Ae(B,Z);return ot.userData.key=lt.key,ot}function m(){o.clear(),a.clear(),l&&l.querySelectorAll(".cmp-label").forEach(lt=>lt.remove()),f&&f.replaceChildren()}function y(lt){m();let B=0;lt.forEach((ot,it)=>{const yt=ol(ot);if(it>0){const Nt=ol(lt[it-1]);B+=Math.max(2.2,Math.min(yt,Nt)*.55+.6)}const vt=_(ot);if(vt.position.set(B+yt,yt,0),o.add(vt),a.set(ot.key,vt),B+=2*yt,l){const Nt=document.createElement("div");Nt.className="cmp-label",Nt.dataset.key=ot.key,Nt.innerHTML=`<b>${ot.name}</b><span>${cT(ot.dia)} كم · ${lT(ot).toFixed(1)}× الأرض</span>`,l.appendChild(Nt);const at=document.createElementNS(lp,"path");at.setAttribute("data-key",ot.key),at.setAttribute("opacity","0"),at.setAttribute("fill","none"),f==null||f.appendChild(at)}});let Z=0;l==null||l.querySelectorAll(".cmp-label").forEach(ot=>{const it=ot.getBoundingClientRect();ot.__w=Math.ceil(it.width)||120,ot.__h=Math.ceil(it.height)||32,Z=Math.max(Z,ot.__h)}),Z&&(p.labelH=Z),p.rowWidth=B,p.maxR=Math.max(...lt.map(ol))}function S(){const lt=d?d.getBoundingClientRect().height:90,B=u?u.getBoundingClientRect().height:34;p.topPad=lt+12,p.srcH=B+14}function v(){const lt=window.innerWidth,B=Math.max(1,window.innerHeight),Z=lt/B,ot=p.rowWidth*1.04/Math.max(.2,Z),it=p.maxR*2*1.55;p.viewH=Math.min(Math.max(ot,it),4e3),p.panX=p.rowWidth/2}function R(){const lt=window.innerWidth,B=Math.max(1,window.innerHeight),Z=lt/B,ot=p.maxR*2,it=g(),yt=10+Math.max(0,p.labelRows-1)*it+p.labelH,vt=p.topPad,Nt=B-p.srcH-8,at=Math.max(120,Nt-vt),gt=at-yt;if(gt>40){const Mt=ot*B/gt;p.viewH<Mt&&(p.viewH=Mt)}const xt=p.viewH/2,F=xt*Z;n.left=-F,n.right=F,n.top=xt,n.bottom=-xt,n.updateProjectionMatrix();const X=ot/p.viewH*B,et=Math.max(0,at-yt-X),L=vt+et/2+X,rt=(L-B/2)*p.viewH/B;p.bottomPad=B-L,n.position.set(p.panX,rt,100),n.lookAt(p.panX,rt,0),A()}function A(){const lt=window.innerWidth/Math.max(1,window.innerHeight),B=p.viewH/2*lt,Z=Math.min(B-16,p.rowWidth/2),ot=Math.max(p.rowWidth-B+16,p.rowWidth/2);p.panX=yi.clamp(p.panX,Z,ot)}function T(){if(p.duo){const[lt,B]=p.duo.map(Z=>pf.find(ot=>ot.key===Z));return[lt,B].filter(Boolean)}return pf.filter(lt=>!lt.sun||p.showSun)}const b=new D;function M(){if(!l)return p.labelRows;const lt=window.innerWidth,B=Math.max(1,window.innerHeight),Z=[];if(a.forEach((X,et)=>{const L=l.querySelector(`.cmp-label[data-key="${et}"]`);L&&(b.set(X.position.x,0,0).project(n),Z.push({k:et,el:L,ax:(b.x*.5+.5)*lt,ay:(-b.y*.5+.5)*B,w:L.__w||120}))}),!Z.length)return 1;Z.sort((X,et)=>X.ax-et.ax);const ot=8,it=lt<700?5:4,yt=g(),vt=[],Nt=lt,at=(X,et,L)=>X.every(rt=>Math.abs(rt.lx-et)>=rt.w/2+L+ot);Z.forEach(X=>{var E,V;const et=X.w/2,L=et+6,rt=Math.max(L,Nt-et-6),Mt=Math.min(Math.max(X.ax,L),rt);let ut=null;const C=Math.ceil(Nt/2/10)*10;for(let tt=0;tt<=C&&!ut;tt+=10){const Q=tt===0?[Mt]:[Mt-tt,Mt+tt];for(const J of Q)if(!(J<L-.5||J>rt+.5)){for(let dt=0;dt<it;dt++)if(!vt[dt]||at(vt[dt],J,et)){ut={row:dt,lx:J};break}if(ut)break}}if(!ut){let tt=0;for(let Q=1;Q<it;Q++)(((E=vt[Q])==null?void 0:E.length)||0)<(((V=vt[tt])==null?void 0:V.length)||0)&&(tt=Q);ut={row:tt,lx:Mt}}X.lx=ut.lx,X.row=ut.row,vt[ut.row]||(vt[ut.row]=[]),vt[ut.row].push(X)});const gt=Z[0].ay,xt=f?[...f.querySelectorAll("path")]:[],F=Z.map(X=>({key:X.k,x:X.lx-X.w/2-2,r:X.lx+X.w/2+2,y:gt+10+X.row*yt-3,b:gt+10+X.row*yt+(X.el.__h||32)+2}));return Z.forEach(X=>{const et=gt+10+X.row*yt,L=X.ax>-30&&X.ax<lt+30;X.el.style.left=`${X.lx.toFixed(1)}px`,X.el.style.top=`${et.toFixed(1)}px`,X.el.style.opacity=L?"1":"0";const rt=xt.find(J=>J.dataset.key===X.k);if(!rt)return;if(!L){rt.setAttribute("opacity","0");return}const Mt=X.ax,ut=gt+2,C=X.lx,E=et-3,V=48;let tt="",Q=null;for(let J=0;J<=V;J++){const dt=J/V,pt=Mt+(C-Mt)*dt,St=ut+(E-ut)*dt,Yt=F.some(ct=>ct.key!==X.k&&pt>ct.x&&pt<ct.r&&St>ct.y&&St<ct.b);if(!Yt&&Q===null&&(Q={px:pt,py:St}),(Yt||J===V)&&Q){const ct=Yt?(J-1)/V:1,_t=Mt+(C-Mt)*ct,kt=ut+(E-ut)*ct;tt+=`M${Q.px.toFixed(1)} ${Q.py.toFixed(1)}L${_t.toFixed(1)} ${kt.toFixed(1)}`,Q=null}}rt.setAttribute("d",tt),rt.setAttribute("opacity",tt?"1":"0")}),Math.max(1,vt.filter(Boolean).length)}function x(){S();for(let lt=0;lt<5;lt++){R();const B=M();if(B===p.labelRows)break;p.labelRows=B}}function P(){y(T()),v(),x(),N()}function N(){if(!c)return;const lt=window.innerWidth,B=Math.max(1,window.innerHeight),Z=lt/B,it=p.rowWidth<=p.viewH/2*Z*2-24?"":" · اسحب أفقيًا للتنقل";c.textContent=p.showSun?`الشمس 109.2 أضعاف قطر الأرض — لما تظهر، باقي الكواكب بتبقى نقاط صغيرة على نفس المقياس${it}`:`كل الأجسام على نفس المقياس بالظبط: نصف قطر الأرض = 1 وحدة${it}`}function z(lt){if(!p.active)return;lt.preventDefault();const B=Math.exp(lt.deltaY*.0012),Z=p.maxR*2*1.2;p.viewH=yi.clamp(p.viewH*B,Z,p.rowWidth*6+60),R(),M(),N()}let H=null;function q(lt){var B;p.active&&(H={x:lt.clientX,panX:p.panX},(B=h==null?void 0:h.setPointerCapture)==null||B.call(h,lt.pointerId))}function $(lt){if(!p.active||!H)return;const B=window.innerWidth/Math.max(1,window.innerHeight),Z=p.viewH*B/window.innerWidth;p.panX=H.panX-(lt.clientX-H.x)*Z,R(),M()}function W(){H=null}function G(){var lt,B;h==null||h.addEventListener("wheel",z,{passive:!1}),h==null||h.addEventListener("pointerdown",q),h==null||h.addEventListener("pointermove",$),h==null||h.addEventListener("pointerup",W),h==null||h.addEventListener("pointercancel",W),(lt=document.getElementById("cmp-zoom-in"))==null||lt.addEventListener("click",()=>{p.viewH=Math.max(p.maxR*2*1.2,p.viewH*.75),R(),M(),N()}),(B=document.getElementById("cmp-zoom-out"))==null||B.addEventListener("click",()=>{p.viewH=Math.min(p.rowWidth*6+60,p.viewH*1.33),R(),M(),N()})}G();function st(lt={}){p.active=!0,lt.duo!==void 0&&(p.duo=lt.duo),lt.showSun!==void 0&&(p.showSun=lt.showSun),h&&(h.hidden=!1),document.body.classList.add("cmp-on"),p.labelRows=1,P()}function I(){p.active=!1,p.duo=null,h&&(h.hidden=!0),document.body.classList.remove("cmp-on")}function ht(lt){p.active&&(p.t+=lt,a.forEach(B=>{B.rotation.y+=lt*.12}),r.render(e,n),M())}function Lt(){p.active&&(v(),x(),N())}return{state:p,open:st,close:I,update:ht,resize:Lt,toggleSun(lt){p.showSun=lt??!p.showSun,p.labelRows=1,P()},setDuo(lt,B){p.duo=lt&&B?[lt,B]:null,p.labelRows=1,P()},camera:n,scene:e}}function fT({bodies:r,sun:t,cam:e,camera:n,scroll:i,sound:s}){var T;const o=document.getElementById("core-btn"),a=document.getElementById("core-panel"),l=document.getElementById("core-title"),c=document.getElementById("core-sub"),u=document.getElementById("core-layers"),d=document.getElementById("core-note"),h=document.getElementById("core-src"),f=document.getElementById("core-close"),p=document.getElementById("core-back"),g=90;let _=null;const m=[t,...r];function y(b){return m.find(M=>M.key===b)||null}function S(b){const M=nf[b.key];M&&(l&&(l.textContent=b.name),c&&(c.textContent="ربع الكوكب مقطوع (90°) — بنبص من الجنب على وش المقطع"),u&&(u.innerHTML=M.layers.slice().reverse().map((x,P)=>`<li class="core-layer"><span class="cl-dot" style="background:${x.color}"></span><div><b>${x.name}</b><em>${x.note||""}</em></div></li>`).join("")),d&&(d.textContent=M.note||""),h&&(h.innerHTML=`المصدر: <a href="${M.src.url}" target="_blank" rel="noopener">${M.src.label}</a>`))}function v(b,M=g){const x=y(b);if(!x||x.isSun||!nf[x.key])return;_&&_!==x&&Hc(_,!1),_=x;const P=new D().subVectors(n.position,x.worldPos);P.y=0,P.lengthSq()<1e-6&&P.set(0,0,1),P.normalize();const N=P.clone().applyAxisAngle(new D(0,1,0),yi.degToRad(M)),z=window.innerWidth<=860,H=window.innerWidth>980;i.enterFocus(x,{side:!0,dir:P,shiftX:H?.2:0,shiftY:z?-.2:0,k:z?5.6:0}),Hc(x,!0,n,N),S(x),document.body.classList.add("core-on"),a&&(a.hidden=!1),o&&o.setAttribute("aria-pressed","true"),s==null||s.play("whoosh")}function R(){const b=_;b&&Hc(b,!1),_=null,b&&e.state.focused===b&&e.focus(b),document.body.classList.remove("core-on"),a&&(a.hidden=!0),o&&o.setAttribute("aria-pressed","false")}o==null||o.addEventListener("click",()=>{if(document.body.classList.contains("core-on")){R();return}const b=document.body.dataset.cardKey;b&&v(b)}),f==null||f.addEventListener("click",()=>{R(),s==null||s.play("click")}),p==null||p.addEventListener("click",()=>{R(),i.exitFocus()}),(T=document.getElementById("core-open-hud"))==null||T.addEventListener("click",()=>{const b=document.body.dataset.cardKey;b&&v(b)});function A(){_&&n_(_)}return{open:v,close:R,update:A,get active(){return _}}}function hT(){const r=new Audio(new URL("audio/ambient.mp3",document.baseURI).href);r.loop=!0,r.preload="auto",r.volume=0;const t=new Audio(new URL("audio/click.mp3",document.baseURI).href);t.preload="auto",t.volume=.5;const e=new Audio(new URL("audio/whoosh.mp3",document.baseURI).href);e.preload="auto",e.volume=.4;let n=!1,i=null;function s(c,u=700){i&&clearInterval(i);const d=r.volume,h=performance.now();i=setInterval(()=>{const f=Math.min(1,(performance.now()-h)/u);r.volume=Math.max(0,Math.min(1,d+(c-d)*f)),f>=1&&(clearInterval(i),i=null,c===0&&r.pause())},40)}async function o(){try{await r.play()}catch{return!1}return n=!0,s(.5,1200),!0}function a(){n=!1,s(0,500)}function l(c){if(!n)return;const u=c==="whoosh"?e:t;try{u.currentTime=0,u.play()}catch{}}return{get enabled(){return n},async toggle(){return n?(a(),!1):o()},play:l}}const cp=document.getElementById("scene"),up=document.getElementById("load-bar"),fp=document.getElementById("load-pct"),qs=document.getElementById("loader"),Kc=document.getElementById("scroll-track"),dT=2*Math.PI*52,Ni={timeScale:1,paused:!1,wall:0},oh=new Zp;oh.onProgress=(r,t,e)=>{const n=Math.min(1,t/Math.max(1,e));up&&(up.style.strokeDashoffset=String(dT*(1-n))),fp&&(fp.textContent=`${Math.round(n*100)}%`)};const pT=new Zy(oh),Sl={},mT=document.baseURI;Object.entries(CE).forEach(([r,t])=>{const e=pT.load(new URL(t.file,mT).href);e.colorSpace=t.srgb?Mn:ki,e.anisotropy=4,Sl[r]=e});oh.onLoad=()=>{try{_T()}catch(r){console.error(r);const t=document.getElementById("fatal");t&&(t.hidden=!1),qs==null||qs.classList.add("done")}};function _T(){var ot,it,yt,vt,Nt;Kc&&(Kc.style.height="820vh");const r=bE(cp,Sl),{renderer:t,scene:e,camera:n,composer:i,bloom:s}=r,{bodies:o,sun:a}=NE(e,Sl,r_),l=FE(e),c=BE({camera:n,bodies:o,sun:a,overview:PE});o.forEach(at=>{at.spinY=0,at.manual={x:0,y:0}});const u=iT({track:Kc,canvas:cp,cam:c,hooks:{onDrag:(at,gt)=>{const xt=c.state.focused;if(!xt)return;const F=xt.isSun?a:o.find(X=>X.key===xt.key);F&&(F.manual.y+=at*.006,F.manual.x=yi.clamp(F.manual.x+gt*.005,-1.1,1.1))},onFocus:()=>{var at;(at=document.getElementById("controls"))==null||at.classList.add("dim")},onUnfocus:()=>{var at;(at=document.getElementById("controls"))==null||at.classList.remove("dim")}}}),d=aT({cam:c,onJump:at=>{c.state.focused&&u.exitFocus();const xt=c.progressOfStation(at)*(document.documentElement.scrollHeight-window.innerHeight);window.scrollTo({top:xt,behavior:"smooth"})}}),h=uT({renderer:t,textures:Sl}),f=document.getElementById("cmp-sun"),p=document.getElementById("cmp-a"),g=document.getElementById("cmp-b");if(p&&g){const at='<option value="">—</option>'+pf.map(xt=>`<option value="${xt.key}">${xt.name}</option>`).join("");p.innerHTML=at,g.innerHTML=at,p.value="earth",g.value="jupiter";const gt=()=>h.setDuo(p.value||null,g.value||null);p.addEventListener("change",gt),g.addEventListener("change",gt)}(ot=document.getElementById("cmp-open"))==null||ot.addEventListener("click",()=>h.open()),(it=document.getElementById("cmp-close"))==null||it.addEventListener("click",()=>h.close()),f==null||f.addEventListener("click",()=>{h.toggleSun(),f.setAttribute("aria-pressed",String(h.state.showSun)),f.textContent=h.state.showSun?"إخفاء الشمس":"إظهار الشمس"}),window.addEventListener("keydown",at=>{at.key==="Escape"&&h.state.active&&h.close()});const _=hT(),m=document.getElementById("sound-btn");m==null||m.addEventListener("click",async()=>{const at=await _.toggle();m.setAttribute("aria-pressed",String(at)),m.title=at?"الصوت شغال — اضغط للكتم":"الصوت مفل — اضغط للتشغيل"});const y=fT({bodies:o,sun:a,cam:c,camera:n,scroll:u,sound:_}),S=new Qp(14214911,0,0,0);e.add(S);function v(){S.position.copy(n.position),S.intensity=y.active?1.9:0,l.group.visible=!y.active}const R={sun:109.2,mercury:.383,venus:.949,earth:1,mars:.532,jupiter:10.97,saturn:9.14,uranus:3.98,neptune:3.86},A=.128,T=document.getElementById("scale-btn"),b=document.getElementById("scale-note");let M=!1;function x(at){M=at,[a,...o].forEach(gt=>{const xt=gt.isSun?gt.mesh:gt.spin;if(!xt)return;const F=at?R[gt.key]*A/gt.radius:1;so.to(xt.scale,{x:F,y:F,z:F,duration:1.8,ease:"power2.inOut"})}),document.body.classList.toggle("true-scale",at),T&&(T.setAttribute("aria-pressed",String(at)),T.title=at?"رجوع للمقياس الفني":"المقياس الحقيقي"),b&&(b.hidden=!at),_.play(at?"whoosh":"click")}T==null||T.addEventListener("click",()=>x(!M));const P=document.getElementById("hud");function N(){P&&P.classList.toggle("hud-fade",P.scrollHeight-P.clientHeight>4)}N(),window.addEventListener("resize",N),(yt=document.getElementById("sc-toggle"))==null||yt.addEventListener("click",()=>setTimeout(N,460)),(vt=document.getElementById("cmp-open"))==null||vt.addEventListener("click",()=>_.play("click")),(Nt=document.getElementById("hud-list"))==null||Nt.addEventListener("click",()=>_.play("click"));const z=new D,H=new D;function q(at){Ni.wall+=at;const gt=Ni.paused?0:at*Ni.timeScale;o.forEach(L=>{if(L.isSun){L.material.uniforms.uTime.value+=at*.6,L.spinY=(L.spinY||0)+.03*gt,L.mesh.rotation.y=L.spinY+L.manual.y,L.mesh.rotation.x=L.manual.x;return}L.pivot.rotation.y+=L.data.orbitSpeed*gt*.3,L.spinY+=L.data.rotationSpeed*gt,L.mesh.rotation.y=L.spinY+L.manual.y,L.mesh.rotation.x=L.manual.x,L.cloudMesh&&(L.cloudMesh.rotation.y+=(L.data.clouds.speed??.05)*gt*1.6),L.moonPivots&&L.moonPivots.forEach(Mt=>{Mt.pivot.rotation.y+=Mt.data.speed*gt,Mt.mesh.getWorldPosition(Mt.worldPos)}),L.mesh.getWorldPosition(L.worldPos),z.copy(L.worldPos).normalize().negate(),L.atmosphereMaterial&&L.atmosphereMaterial.uniforms.uSunDir.value.copy(z);const rt=L.mesh.material.userData.shader;rt&&(H.copy(z).transformDirection(n.matrixWorldInverse).normalize(),rt.uniforms.uSunDir.value.copy(H))}),l.update(gt),c.update(at);const xt=n.position.length();if(s&&(s.strength=.62*yi.clamp((xt-10)/95,.26,1)),a.glowSprite){const L=yi.clamp(xt/95,.42,1);a.glowSprite.scale.setScalar(a.radius*7.4*L)}const F=n.position.length(),et=.05+.2*yi.clamp((F-22)/110,0,1);o.forEach(L=>{L.orbitLine&&(L.orbitLine.material.opacity=et)})}const $=new em;let W=null,G=!1;function st(){if(G)return;W=requestAnimationFrame(st);const at=Math.min($.getDelta(),.06);if(y.update(n),v(),h.state.active){h.update(at);return}q(at),u.update(),d.update(at),i.render()}function I(){const at=window.innerWidth,gt=window.innerHeight;n.aspect=at/gt,n.updateProjectionMatrix(),t.setSize(at,gt),i.setSize(at,gt),u.update(),h.resize()}window.addEventListener("resize",I);const ht=document.getElementById("pause-btn"),Lt=document.getElementById("speed"),lt=document.getElementById("speed-val"),B=document.getElementById("sc-toggle"),Z=document.getElementById("status-card");return window.innerWidth<860&&Z&&(Z.classList.add("collapsed"),B&&(B.textContent="+")),ht==null||ht.addEventListener("click",()=>{Ni.paused=!Ni.paused,ht.setAttribute("aria-pressed",String(Ni.paused)),ht.querySelector("span").textContent=Ni.paused?"تشغيل":"إيقاف"}),Lt==null||Lt.addEventListener("input",()=>{Ni.timeScale=Number(Lt.value),lt&&(lt.textContent=`${Ni.timeScale.toFixed(1)}×`)}),B==null||B.addEventListener("click",()=>{Z.classList.toggle("collapsed"),B.textContent=Z.classList.contains("collapsed")?"+":"−"}),qs==null||qs.classList.add("done"),window.setTimeout(()=>{so.to(c.state,{intro:1,duration:2.4,ease:"power2.inOut"})},120),st(),window.__app={freeze(){G=!0,W&&cancelAnimationFrame(W),W=null},advance(at){if(y.update(n),v(),h.state.active){h.update(at);return}q(at),u.update(),d.update(at),i.render()},setProgress(at){c.snap(at),window.scrollTo({top:at*(document.documentElement.scrollHeight-window.innerHeight),behavior:"auto"}),u.update(),i.render()},stepProgress(at,gt=.05){c.setTarget(at);for(let xt=0;xt<40;xt++)q(gt);u.update(),i.render()},focusKey(at){const gt=at==="sun"?c.targets.sun:c.targets.planets.get(at)||c.targets.moons.find(xt=>xt.key===at);return gt&&u.enterFocus(gt),!!gt},unfocus(){u.exitFocus()},get state(){return c.state},cam:c,scroll:u,ui:d,compare:h,interior:y,sound:_,setTrueScale:x,camera:n,scene:e,bodies:o},window.__ready=!0,{renderer:t,scene:e,camera:n,composer:i,bodies:o,sun:a,step:q}}
