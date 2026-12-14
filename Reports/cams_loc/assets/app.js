(()=>{var Bm=0,Qu=1,Pm=2;var Sr=1,Im=2,_a=3,ni=0,Wt=1,sn=2,Mr=0,va=1,ef=2,tf=3,nf=4,Lm=5;var wr=100,Dm=101,Nm=102,km=103,Fm=104,Um=200,Om=201,zm=202,Gm=203,sf=204,rf=205,Hm=206,Vm=207,Wm=208,qm=209,Xm=210,jm=211,Km=212,Ym=213,Jm=214,oc=0,lc=1,cc=2,ra=3,hc=4,uc=5,fc=6,dc=7,af=0,$m=1,Zm=2,pi=0,of=1,lf=2,cf=3,Sa=4,hf=5,uf=6,ff=7,Ou="attached",Qm="detached",df=300,Er=301,Ma=302,Bc=303,Pc=304,zi=1e3,fi=1001,aa=1002,Vt=1003,Ic=1004;var Tr=1005;var en=1006,wa=1007;var mi=1008;var Xn=1009,pf=1010,mf=1011,Ea=1012,Lc=1013,gi=1014,Ln=1015,ii=1016,Dc=1017,Nc=1018,Ar=1020,gf=35902,bf=35899,xf=1021,yf=1022,Vn=1023,fs=1026,Ss=1027,kc=1028,qo=1029,Xs=1030,Fc=1031;var Uc=1033,Xo=33776,jo=33777,Ko=33778,Yo=33779,Oc=35840,zc=35841,Gc=35842,Hc=35843,Vc=36196,Wc=37492,qc=37496,Xc=37488,jc=37489,Jo=37490,Kc=37491,Yc=37808,Jc=37809,$c=37810,Zc=37811,Qc=37812,eh=37813,th=37814,nh=37815,ih=37816,sh=37817,rh=37818,ah=37819,oh=37820,lh=37821,ch=36492,hh=36494,uh=36495,fh=36283,dh=36284,$o=36285,ph=36286;var gr=2300,br=2301,rc=2302,zu=2303,Gu=2400,Hu=2401,Vu=2402,eg=2500;var _f=0,Zo=1,Ta=2,tg=3200;var mh=0,ng=1,Ms="",Et="srgb",pn="srgb-linear",So="linear",pt="srgb";var ac=7680;var ig=519,sg=512,rg=513,ag=514,vf=515,og=516,lg=517,Sf=518,Mf=519,wf=35044;var Ef="300 es",di=2e3,oa=2001;function $b(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cg(){let i=la("canvas");return i.style.display="block",i}var Op={},ca=null;function Mo(...i){let e="THREE."+i.shift();ca?ca("log",e,...i):console.log(e,...i)}function hg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=hg(i);let e="THREE."+i.shift();if(ca)ca("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=hg(i);let e="THREE."+i.shift();if(ca)ca("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mr(...i){let e=i.join(" ");e in Op||(Op[e]=!0,Be(...i))}function ug(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fg={[oc]:oc,[cc]:fc,[hc]:hc,[ra]:uc,[lc]:lc,[fc]:cc,[dc]:dc,[uc]:ra},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zp=1234567,_o=Math.PI/180,xr=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Tf(i,e){return(i%e+e)%e}function Qb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ex(i,e,t){return i!==e?(t-i)/(e-i):0}function vo(i,e,t){return(1-t)*i+t*e}function tx(i,e,t,n){return vo(i,e,1-Math.exp(-t*n))}function nx(i,e=1){return e-Math.abs(Tf(i,e*2)-e)}function ix(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ax(i,e){return i+Math.random()*(e-i)}function ox(i){return i*(.5-Math.random())}function lx(i){i!==void 0&&(zp=i);let e=zp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cx(i){return i*_o}function hx(i){return i*xr}function ux(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function fx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Af(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(i,e){if(e.constructor===Float32Array)return i;let t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Cf(i,e){if(e.constructor===Float32Array)return i;let t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bh={DEG2RAD:_o,RAD2DEG:xr,generateUUID:Xi,clamp:qe,euclideanModulo:Tf,mapLinear:Qb,inverseLerp:ex,lerp:vo,damp:tx,pingpong:nx,smoothstep:ix,smootherstep:sx,randInt:rx,randFloat:ax,randFloatSpread:ox,seededRandom:lx,degToRad:cx,radToDeg:hx,isPowerOfTwo:ux,ceilPowerOfTwo:fx,floorPowerOfTwo:Af,setQuaternionFromProperEuler:dx,normalize:Cf,denormalize:Rf},Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),v=Math.sin(b);m=Math.sin(m*b)/v,o=Math.sin(o*b)/v,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uu.copy(this).projectOnVector(e),this.sub(uu)}reflect(e){return this.sub(uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uu=new B,Gp=new En,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],b=s[1],v=s[4],_=s[7],S=s[2],w=s[5],y=s[8];return r[0]=a*x+o*b+l*S,r[3]=a*g+o*v+l*w,r[6]=a*m+o*_+l*y,r[1]=c*x+h*b+u*S,r[4]=c*g+h*v+u*w,r[7]=c*m+h*_+u*y,r[2]=f*x+d*b+p*S,r[5]=f*g+d*v+p*w,r[8]=f*m+d*_+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fu.makeScale(e,t)),this}rotate(e){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fu.makeRotation(-e)),this}translate(e,t){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fu=new Ge,Hp=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vp=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function px(){let i={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pn]:{primaries:e,whitePoint:n,transfer:So,toXYZ:Hp,fromXYZ:Vp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Hp,fromXYZ:Vp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var Je=px();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hr,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=la("canvas")),Hr.width=e.width,Hr.height=e.height;let s=Hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mx=0,ha=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(du(s[a].image)):r.push(du(s[a]))}else r=du(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var gx=0,pu=new B,tn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,r=en,a=mi,o=Vn,l=Xn,c=i.DEFAULT_ANISOTROPY,h=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=Xi(),this.name="",this.source=new ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pu).x}get height(){return this.source.getSize(pu).y}get depth(){return this.source.getSize(pu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=df;tn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(d+1)/2,S=(m+1)/2,w=(h+f)/4,y=(u+x)/4,M=(p+g)/4;return v>_&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=y/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=M/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ha(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),a=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bx,e,xx)}lookAt(e,t,n){let s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),Ds.crossVectors(n,Qn),Ds.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),Ds.crossVectors(n,Qn)),Ds.normalize(),Pl.crossVectors(Qn,Ds),s[0]=Ds.x,s[4]=Pl.x,s[8]=Qn.x,s[1]=Ds.y,s[5]=Pl.y,s[9]=Qn.y,s[2]=Ds.z,s[6]=Pl.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],v=n[7],_=n[11],S=n[15],w=s[0],y=s[4],M=s[8],C=s[12],A=s[1],R=s[5],P=s[9],N=s[13],L=s[2],U=s[6],V=s[10],W=s[14],ne=s[3],X=s[7],Q=s[11],te=s[15];return r[0]=a*w+o*A+l*L+c*ne,r[4]=a*y+o*R+l*U+c*X,r[8]=a*M+o*P+l*V+c*Q,r[12]=a*C+o*N+l*W+c*te,r[1]=h*w+u*A+f*L+d*ne,r[5]=h*y+u*R+f*U+d*X,r[9]=h*M+u*P+f*V+d*Q,r[13]=h*C+u*N+f*W+d*te,r[2]=p*w+x*A+g*L+m*ne,r[6]=p*y+x*R+g*U+m*X,r[10]=p*M+x*P+g*V+m*Q,r[14]=p*C+x*N+g*W+m*te,r[3]=b*w+v*A+_*L+S*ne,r[7]=b*y+v*R+_*U+S*X,r[11]=b*M+v*P+_*V+S*Q,r[15]=b*C+v*N+_*W+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],b=l*d-c*f,v=o*d-c*u,_=o*f-l*u,S=a*d-c*h,w=a*f-l*h,y=a*u-o*h;return t*(x*b-g*v+m*_)-n*(p*b-g*S+m*w)+s*(p*v-x*S+m*y)-r*(p*_-x*w+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],b=t*o-n*a,v=t*l-s*a,_=t*c-r*a,S=n*l-s*o,w=n*c-r*o,y=s*c-r*l,M=h*x-u*p,C=h*g-f*p,A=h*m-d*p,R=u*g-f*x,P=u*m-d*x,N=f*m-d*g,L=b*N-v*P+_*R+S*A-w*C+y*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(o*N-l*P+c*R)*U,e[1]=(s*P-n*N-r*R)*U,e[2]=(x*y-g*w+m*S)*U,e[3]=(f*w-u*y-d*S)*U,e[4]=(l*A-a*N-c*C)*U,e[5]=(t*N-s*A+r*C)*U,e[6]=(g*_-p*y-m*v)*U,e[7]=(h*y-f*_+d*v)*U,e[8]=(a*P-o*A+c*M)*U,e[9]=(n*A-t*P-r*M)*U,e[10]=(p*w-x*_+m*b)*U,e[11]=(u*_-h*w-d*b)*U,e[12]=(o*C-a*R-l*M)*U,e[13]=(t*R-n*C+s*M)*U,e[14]=(x*v-p*S-g*b)*U,e[15]=(h*S-u*v+f*b)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,b=l*c,v=l*h,_=l*u,S=n.x,w=n.y,y=n.z;return s[0]=(1-(x+m))*S,s[1]=(d+_)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+m))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(p+v)*y,s[9]=(g-b)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===di)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===oa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=di,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===di)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===oa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new B,wi=new Se,bx=new B(0,0,0),xx=new B(1,1,1),Ds=new B,Pl=new B,Qn=new B,Wp=new Se,qp=new En,ds=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qp.setFromEuler(this),this.setFromQuaternion(qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yx=0,Xp=new B,Wr=new En,ss=new Se,Il=new B,ho=new B,_x=new B,vx=new En,jp=new B(1,0,0),Kp=new B(0,1,0),Yp=new B(0,0,1),Jp={type:"added"},Sx={type:"removed"},qr={type:"childadded",child:null},mu={type:"childremoved",child:null},Dt=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new ds,n=new En,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Ge}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(jp,e)}rotateY(e){return this.rotateOnAxis(Kp,e)}rotateZ(e){return this.rotateOnAxis(Yp,e)}translateOnAxis(e,t){return Xp.copy(e).applyQuaternion(this.quaternion),this.position.add(Xp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jp,e)}translateY(e){return this.translateOnAxis(Kp,e)}translateZ(e){return this.translateOnAxis(Yp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Il.copy(e):Il.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(ho,Il,this.up):ss.lookAt(Il,ho,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(ss),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jp),qr.child=e,this.dispatchEvent(qr),qr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sx),mu.child=e,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jp),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,_x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,vx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new B(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function gu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=Tf(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gu(a,r,e+1/3),this.g=gu(a,r,e),this.b=gu(a,r,e-1/3)}return Je.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=dg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Je.workingToColorSpace(Sn.copy(this),e),Math.round(qe(Sn.r*255,0,255))*65536+Math.round(qe(Sn.g*255,0,255))*256+Math.round(qe(Sn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Et){Je.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(Ll);let n=vo(Ns.h,Ll.h,t),s=vo(Ns.s,Ll.s,t),r=vo(Ns.l,Ll.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ae;Ae.NAMES=dg;var Eo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yr=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ds,this.environmentIntensity=1,this.environmentRotation=new ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new B,rs=new B,bu=new B,as=new B,Xr=new B,jr=new B,$p=new B,xu=new B,yu=new B,_u=new B,vu=new yt,Su=new yt,Mu=new yt,wn=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ei.subVectors(s,t),rs.subVectors(n,t),bu.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(rs),l=Ei.dot(bu),c=rs.dot(rs),h=rs.dot(bu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(a,as.y),l.addScaledVector(o,as.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return vu.setScalar(0),Su.setScalar(0),Mu.setScalar(0),vu.fromBufferAttribute(e,t),Su.fromBufferAttribute(e,n),Mu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vu,r.x),a.addScaledVector(Su,r.y),a.addScaledVector(Mu,r.z),a}static isFrontFacing(e,t,n,s){return Ei.subVectors(n,t),rs.subVectors(e,t),Ei.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ei.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Xr.subVectors(s,n),jr.subVectors(r,n),xu.subVectors(e,n);let l=Xr.dot(xu),c=jr.dot(xu);if(l<=0&&c<=0)return t.copy(n);yu.subVectors(e,s);let h=Xr.dot(yu),u=jr.dot(yu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Xr,a);_u.subVectors(e,r);let d=Xr.dot(_u),p=jr.dot(_u);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(jr,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return $p.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector($p,o);let m=1/(g+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Xr,a).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},st=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dl.copy(n.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),Nl.subVectors(this.max,uo),Kr.subVectors(e.a,uo),Yr.subVectors(e.b,uo),Jr.subVectors(e.c,uo),ks.subVectors(Yr,Kr),Fs.subVectors(Jr,Yr),hr.subVectors(Kr,Jr);let t=[0,-ks.z,ks.y,0,-Fs.z,Fs.y,0,-hr.z,hr.y,ks.z,0,-ks.x,Fs.z,0,-Fs.x,hr.z,0,-hr.x,-ks.y,ks.x,0,-Fs.y,Fs.x,0,-hr.y,hr.x,0];return!wu(t,Kr,Yr,Jr,Nl)||(t=[1,0,0,0,1,0,0,0,1],!wu(t,Kr,Yr,Jr,Nl))?!1:(kl.crossVectors(ks,Fs),t=[kl.x,kl.y,kl.z],wu(t,Kr,Yr,Jr,Nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new B,new B,new B,new B,new B,new B,new B,new B],Ti=new B,Dl=new st,Kr=new B,Yr=new B,Jr=new B,ks=new B,Fs=new B,hr=new B,uo=new B,Nl=new B,kl=new B,ur=new B;function wu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ur.fromArray(i,r);let o=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=e.dot(ur),c=t.dot(ur),h=n.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new B,Fl=new Le,wx=0,mt=class extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wf,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fl.fromBufferAttribute(this,t),Fl.applyMatrix3(e),this.setXY(t,Fl.x,Fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cf(e,this.array)}};var To=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ao=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ex=new st,fo=new B,Eu=new B,$t=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ex.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(Eu)),this.expandByPoint(fo.copy(e.center).sub(Eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tx=0,ui=new Se,Tu=new Dt,$r=new B,ei=new st,po=new st,hn=new B,_t=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($b(e)?Ao:To)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Tu.lookAt(e),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new st);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];po.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(ei.min,po.min),ei.expandByPoint(hn),hn.addVectors(ei.max,po.max),ei.expandByPoint(hn)):(ei.expandByPoint(po.min),ei.expandByPoint(po.max))}ei.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&($r.fromBufferAttribute(e,c),hn.add($r)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new B,l[C]=new B;let h=new B,u=new B,f=new B,d=new Le,p=new Le,x=new Le,g=new B,m=new B;function b(C,A,R){c[C]=c[A]=c[R]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(P),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(P),o[C].add(g),o[A].add(g),o[R].add(g),l[C].add(m),l[A].add(m),l[R].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,A=v.length;C<A;++C){let R=v[C],P=R.start,N=R.count;for(let L=P,U=P+N;L<U;L+=3)b(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new B,S=new B,w=new B,y=new B;function M(C){w.fromBufferAttribute(s,C),y.copy(w);let A=o[C];_.copy(A),_.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(y,A);let P=S.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,A=n.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new mt(f,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},da=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wf,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Pn=new B,pa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?gh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cf(e,this.data.array)}},Au=new B,Ax=new B,Rx=new Ge,In=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Au.subVectors(n,t).cross(Ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rx.getNormalMatrix(e),s=this.coplanarPoint(Au).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cx=0,Wn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=va,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sf,this.blendDst=rf,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ig,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ls=new B,Ru=new B,Ul=new B,Ol=new B,ti=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ru.copy(e).add(t).multiplyScalar(.5),Ul.copy(t).sub(e).normalize(),Ol.copy(this.origin).sub(Ru);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ul),o=Ol.dot(this.direction),l=-Ol.dot(Ul),c=Ol.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ru).addScaledVector(Ul,f),d}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,b=n.y-a.y,v=n.z-a.z,_=Math.abs(l),S=Math.abs(c),w=Math.abs(h),y,M,C,A,R,P,N,L,U,V,W,ne;if(_>=S&&_>=w?(C=l,P=u,U=p,ne=m,l>=0?(y=c,M=h,A=f,R=d,N=x,L=g,V=b,W=v):(y=h,M=c,A=d,R=f,N=g,L=x,V=v,W=b)):S>=w?(C=c,P=f,U=x,ne=b,c>=0?(y=h,M=l,A=d,R=u,N=g,L=p,V=v,W=m):(y=l,M=h,A=u,R=d,N=p,L=g,V=m,W=v)):(C=h,P=d,U=g,ne=v,h>=0?(y=l,M=c,A=u,R=f,N=p,L=x,V=m,W=b):(y=c,M=l,A=f,R=u,N=x,L=p,V=b,W=m)),C===0)return null;let X=y/C,Q=M/C,te=1/C,Me=A-X*P,ze=R-Q*P,J=N-X*U,fe=L-Q*U,ve=V-X*ne,Ne=W-Q*ne,ge=ve*fe-Ne*J,He=Me*Ne-ze*ve,Ot=J*ze-fe*Me;if(s){if(ge<0||He<0||Ot<0)return null}else if((ge<0||He<0||Ot<0)&&(ge>0||He>0||Ot>0))return null;let ke=ge+He+Ot;if(ke===0)return null;let lt=te*(ge*P+He*U+Ot*ne);return(ke>0?lt<0:lt>0)?null:this.at(lt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qp=new Se,fr=new ti,zl=new $t,em=new B,Gl=new B,Hl=new B,Vl=new B,Cu=new B,Wl=new B,tm=new B,ql=new B,Xe=class extends Dt{constructor(e=new _t,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Cu.fromBufferAttribute(u,e),a?Wl.addScaledVector(Cu,h):Wl.addScaledVector(Cu.sub(t),h))}t.add(Wl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(zl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(zl,em)===null||fr.origin.distanceToSquared(em)>(e.far-e.near)**2))&&(Qp.copy(r).invert(),fr.copy(e.ray).applyMatrix4(Qp),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),v=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,S=v;_<S;_+=3){let w=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);s=Xl(this,m,e,n,c,h,u,w,y,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=Xl(this,a,e,n,c,h,u,b,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,S=v;_<S;_+=3){let w=_,y=_+1,M=_+2;s=Xl(this,m,e,n,c,h,u,w,y,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let b=g,v=g+1,_=g+2;s=Xl(this,a,e,n,c,h,u,b,v,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bx(i,e,t,n,s,r,a,o){let l;if(e.side===Wt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ni,o),l===null)return null;ql.copy(o),ql.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ql);return c<t.near||c>t.far?null:{distance:c,point:ql.clone(),object:i}}function Xl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Gl),i.getVertexPosition(l,Hl),i.getVertexPosition(c,Vl);let h=Bx(i,e,t,n,Gl,Hl,Vl,tm);if(h){let u=new B;wn.getBarycoord(tm,Gl,Hl,Vl,u),s&&(h.uv=wn.getInterpolatedAttribute(s,o,l,c,u,new Le)),r&&(h.uv1=wn.getInterpolatedAttribute(r,o,l,c,u,new Le)),a&&(h.normal=wn.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};wn.getNormal(Gl,Hl,Vl,f.normal),h.face=f,h.barycoord=u}return h}var mo=new yt,nm=new yt,im=new yt,Px=new yt,sm=new Se,jl=new B,Bu=new $t,rm=new Se,Pu=new ti,Ro=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ou,this.bindMatrix=new Se,this.bindMatrixInverse=new Se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new st),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingBox.expandByPoint(jl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingSphere.expandByPoint(jl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bu.copy(this.boundingSphere),Bu.applyMatrix4(s),e.ray.intersectsSphere(Bu)!==!1&&(rm.copy(s).invert(),Pu.copy(e.ray).applyMatrix4(rm),!(this.boundingBox!==null&&Pu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Pu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ou?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Be("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;nm.fromBufferAttribute(s.attributes.skinIndex,e),im.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(mo.copy(t),t.set(0,0,0,0)):(mo.set(t.x,t.y,t.z,1),t.set(0,0,0)),mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=im.getComponent(r);if(a!==0){let o=nm.getComponent(r);sm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Px.copy(mo).applyMatrix4(sm),a)}}return t.isVector4&&(t.w=mo.w),t.applyMatrix4(this.bindMatrixInverse)}},ma=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},us=class extends tn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,h=Vt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},am=new Se,Ix=new Se,Co=class i{constructor(e=[],t=[]){this.uuid=Xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Be("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Se)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Se;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ix;am.multiplyMatrices(o,t[r]),am.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new us(t,e,e,Vn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Be("Skeleton: No bone found with UUID:",r),a=new ma),this.bones.push(a),this.boneInverses.push(new Se().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ps=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new Se,om=new Se,Kl=[],lm=new st,Lx=new Se,go=new Xe,bo=new $t,Bo=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new st),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),lm.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(lm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zr),bo.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),e.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),om.multiplyMatrices(n,Zr),go.matrixWorld=om,go.raycast(e,Kl);for(let a=0,o=Kl.length;a<o;a++){let l=Kl[a];l.instanceId=r,l.object=this,t.push(l)}Kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(s*this.count),s,this.count,kc,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dr=new $t,Dx=new Le(.5,.5),Yl=new B,Ai=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],b=r[12],v=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,d-h,m-p,S-b).normalize(),s[1].setComponents(c+a,d+h,m+p,S+b).normalize(),s[2].setComponents(c+o,d+u,m+x,S+v).normalize(),s[3].setComponents(c-o,d-u,m-x,S-v).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,m-g,S-_).normalize();else if(s[4].setComponents(c-l,d-f,m-g,S-_).normalize(),t===di)s[5].setComponents(c+l,d+f,m+g,S+_).normalize();else if(t===oa)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=Dx.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yl.x=s.normal.x>0?e.max.x:e.min.x,Yl.y=s.normal.y>0?e.max.y:e.min.y,Yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cm=new Se,Po=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ai),n[s].setFromProjectionMatrix(cm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ai),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};function Iu(i,e){return i-e}function Nx(i,e){return i.z-e.z}function kx(i,e){return e.z-i.z}var Wu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Hn=new Se,Fx=new Ae(1,1,1),Ux=new Ai,Ox=new Po,Jl=new st,pr=new $t,Lu=new B,hm=new B,um=new B,zx=new B,Du=new Wu,Mn=new Xe,$l=[];function Gx(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Fi(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var Io=class extends Xe{constructor(e,t,n=t*2,s){super(new _t,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new us(t,e,e,Vn,Ln);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new us(t,e,e,qo,gi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new us(t,e,e,Vn,Ln);n.colorSpace=Je.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new mt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new mt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new st);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Hn),this.getBoundingBoxAt(r,Jl).applyMatrix4(Hn),e.union(Jl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Hn),this.getBoundingSphereAt(r,pr).applyMatrix4(Hn),e.union(pr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Iu),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Hn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Fx.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Iu),l=this._availableGeometryIds.shift(),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);Gx(u,f,l);let d=u.itemSize;for(let p=u.count,x=c;p<x;p++){let g=l+p;for(let m=0;m<d;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,x=e-u;for(let g=h;g<h+f;g++)p[g]=p[g]+x;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:x,itemSize:g}=p;x.copyWithin(e*g,h*g,(h+u)*g),p.addUpdateRange(e*g,u*g),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new st,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Lu.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new $t;this.getBoundingBoxAt(e,Jl),Jl.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Lu.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Lu))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Iu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Fi(this._multiDrawCounts,s),Fi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Fi(this._mergedDrawCounts,a),Fi(this._mergedDrawStarts,o),Fi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._initIndirectTexture(),Fi(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),Fi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Fi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new _t,this._initializeGeometry(r));let a=this.geometry;r.index&&Fi(r.index.array,a.index.array);for(let o in r.attributes)Fi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Mn.material=this.material,Mn.geometry.index=a.index,Mn.geometry.attributes=a.attributes,Mn.geometry.boundingBox===null&&(Mn.geometry.boundingBox=new st),Mn.geometry.boundingSphere===null&&(Mn.geometry.boundingSphere=new $t);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];Mn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Mn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Mn.geometry.boundingBox),this.getBoundingSphereAt(c,Mn.geometry.boundingSphere),Mn.raycast(e,$l);for(let u=0,f=$l.length;u<f;u++){let d=$l[u];d.object=this,d.batchId=o,t.push(d)}$l.length=0}Mn.material=null,Mn.geometry.index=null,Mn.geometry.attributes={},Mn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=t.getIndex(),a=r===null?1:r.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._mergedDrawStarts,f=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,p=this._geometryInfo,x=this.perObjectFrustumCulled,g=this._indirectTexture,m=g.image.data,b=e.isArrayCamera?Ox:Ux;x&&(e.isArrayCamera?b.setFromArrayCamera(e):(Hn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),b.setFromProjectionMatrix(Hn,e.coordinateSystem,e.reversedDepth)));let v=0,_=0;if(this.sortObjects){Hn.copy(this.matrixWorld).invert(),hm.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Hn),um.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Hn);for(let y=0,M=l.length;y<M;y++)if(l[y].visible&&l[y].active){let C=l[y].geometryIndex;this.getMatrixAt(y,Hn),this.getBoundingSphereAt(C,pr).applyMatrix4(Hn);let A=!1;if(x&&(A=!b.intersectsSphere(pr)),!A){let R=p[C],P=zx.subVectors(pr.center,hm).dot(um);Du.push(R.start,R.count,P,y)}}let S=Du.list,w=this.customSort;w===null?S.sort(n.transparent?kx:Nx):w.call(this,S,e);for(let y=0,M=S.length;y<M;y++){let C=S[y],A=C.start*a*o,R=C.count*o;s==="merged"?_>0&&u[_-1]===A&&f[_-1]===R?d[_-1]++:(u[_]=A,f[_]=R,d[_]=1,_++):(c[v]=A,h[v]=R),m[v]=C.index,v++}Du.reset()}else for(let S=0,w=l.length;S<w;S++)if(l[S].visible&&l[S].active){let y=l[S].geometryIndex,M=!1;if(x&&(this.getMatrixAt(S,Hn),this.getBoundingSphereAt(y,pr).applyMatrix4(Hn),M=!b.intersectsSphere(pr)),!M){let C=p[y],A=C.start*a*o,R=C.count*o;s==="merged"?_>0&&u[_-1]===A&&f[_-1]===R?d[_-1]++:(u[_]=A,f[_]=R,d[_]=1,_++):(c[v]=A,h[v]=R),m[v]=S,v++}}g.needsUpdate=!0,this._multiDrawCount=v,this._mergedDrawCount=_,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,n,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(e,t,n,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},ms=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bc=new B,xc=new B,fm=new Se,xo=new ti,Zl=new $t,Nu=new B,dm=new B,Hi=class extends Dt{constructor(e=new _t,t=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bc.fromBufferAttribute(t,s-1),xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bc.distanceTo(xc);e.setAttribute("lineDistance",new xt(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zl.copy(n.boundingSphere),Zl.applyMatrix4(s),Zl.radius+=r,e.ray.intersectsSphere(Zl)===!1)return;fm.copy(s).invert(),xo.copy(e.ray).applyMatrix4(fm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),b=h.getX(x+1),v=Ql(this,e,xo,l,m,b,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Ql(this,e,xo,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=Ql(this,e,xo,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Ql(this,e,xo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ql(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(bc.fromBufferAttribute(o,s),xc.fromBufferAttribute(o,r),t.distanceSqToSegment(bc,xc,Nu,dm)>n)return;Nu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nu);if(!(c<e.near||c>e.far))return{distance:c,point:dm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var pm=new B,mm=new B,Ri=class extends Hi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pm.fromBufferAttribute(t,s),mm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pm.distanceTo(mm);e.setAttribute("lineDistance",new xt(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zs=class extends Hi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gs=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gm=new Se,qu=new ti,ec=new $t,tc=new B,Ci=class extends Dt{constructor(e=new _t,t=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,e.ray.intersectsSphere(ec)===!1)return;gm.copy(s).invert(),qu.copy(e.ray).applyMatrix4(gm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);tc.fromBufferAttribute(u,g),bm(tc,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)tc.fromBufferAttribute(u,p),bm(tc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bm(i,e,t,n,s,r,a){let o=qu.distanceSqToPoint(i);if(o<t){let l=new B;qu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Lo=class extends tn{constructor(e=[],t=Er,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends tn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends tn{constructor(e,t,n=gi,s,r,a,o=Vt,l=Vt,c,h=fs,u=1){if(h!==fs&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Do=class extends gs{constructor(e,t=gi,n=Er,s,r,a=Vt,o=Vt,l,c=fs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},No=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dn=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function p(x,g,m,b,v,_,S,w,y,M,C){let A=_/y,R=S/M,P=_/2,N=S/2,L=w/2,U=y+1,V=M+1,W=0,ne=0,X=new B;for(let Q=0;Q<V;Q++){let te=Q*R-N;for(let Me=0;Me<U;Me++){let ze=Me*A-P;X[x]=ze*b,X[g]=te*v,X[m]=L,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(Me/y),u.push(1-Q/M),W+=1}}for(let Q=0;Q<M;Q++)for(let te=0;te<y;te++){let Me=f+te+U*Q,ze=f+te+U*(Q+1),J=f+(te+1)+U*(Q+1),fe=f+(te+1)+U*Q;l.push(Me,ze,fe),l.push(ze,J,fe),ne+=6}o.addGroup(d,ne,C),d+=ne,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ga=class i extends _t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new B,h=new Le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bi=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;b(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(d,2));function b(){let _=new B,S=new B,w=0,y=(t-e)/n;for(let M=0;M<=r;M++){let C=[],A=M/r,R=A*(t-e)+e;for(let P=0;P<=s;P++){let N=P/s,L=N*l+o,U=Math.sin(L),V=Math.cos(L);S.x=R*U,S.y=-A*n+g,S.z=R*V,u.push(S.x,S.y,S.z),_.set(U,y,V).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-A),C.push(p++)}x.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let A=x[C][M],R=x[C+1][M],P=x[C+1][M+1],N=x[C][M+1];(e>0||C!==0)&&(h.push(A,R,N),w+=3),(t>0||C!==r-1)&&(h.push(R,P,N),w+=3)}c.addGroup(m,w,0),m+=w}function v(_){let S=p,w=new Le,y=new B,M=0,C=_===!0?e:t,A=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),p++;let R=p;for(let P=0;P<=s;P++){let L=P/s*l+o,U=Math.cos(L),V=Math.sin(L);y.x=C*V,y.y=g*A,y.z=C*U,u.push(y.x,y.y,y.z),f.push(0,A,0),w.x=U*.5+.5,w.y=V*.5*A+.5,d.push(w.x,w.y),p++}for(let P=0;P<s;P++){let N=S+P,L=R+P;_===!0?h.push(L,L+1,N):h.push(L+1,L,N),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vs=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*f-a;for(let v=0;v<c;v++){let _=v*u-r;p.push(_,-b,0),x.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let v=b+c*m,_=b+c*(m+1),S=b+1+c*(m+1),w=b+1+c*m;d.push(v,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ws=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,f=new B,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],v=m/n,_=a+v*o,S=e*Math.cos(_),w=Math.sqrt(e*e-S*S),y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let C=M/t,A=s+C*r;u.x=-w*Math.cos(A),u.y=S,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(C+y,1-v),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let v=h[m][b+1],_=h[m][b],S=h[m+1][b],w=h[m+1][b+1];(m!==0||a>0)&&d.push(v,_,w),(m!==n-1||l<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new xt(p,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xm(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Rr(i[t]);for(let s in n)e[s]=n[s]}return e}function xm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var xh={clone:Rr,merge:An},Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=Wx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=Hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yc=class extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kn=class extends nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _c=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function qx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ym(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Xx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gu,endingEnd:Gu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hu:r=e,o=2*t-n;break;case Vu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hu:a=e,l=2*n-t;break;case Vu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+b*a[c+S]+v*a[l+S]+_*a[u+S];return r}},Mc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},wc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ec=class extends Vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*f+p*2,b=u[m],v=u[m+1],_=e*f+p*2,S=h[_],w=h[_+1],y=Kx(n,t,b,S,s);r[p]=pg(y,x,v,w,g)}return r}};function pg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Kx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),yo(e.settings)&&(n.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case br:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break;case zu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return zu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;yo(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;yo(this.settings)&&(vm(this.settings.inTangents,e),vm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Zb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _m(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=br;var bs=class extends qn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=gr;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};ko.prototype.ValueTypeName="color";var xs=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};xs.prototype.ValueTypeName="number";var Tc=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},ys=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends qn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=gr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};qs.prototype.ValueTypeName="vector";var Fo=class{constructor(e="",t=-1,n=[],s=eg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Jx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=qx(l);l=ym(l,1,h),c=ym(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new xs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Yx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xs;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return ko;case"quaternion":return ys;case"bool":case"boolean":return bs;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Jx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Yx(i.type);if(i.times===void 0){let n=[],s=[];Xx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),yo(i.settings)&&(t.settings={inTangents:Os(i.settings.inTangents,Float32Array),outTangents:Os(i.settings.outTangents,Float32Array)}),t}var Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Sm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Sm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ac=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mg=new Ac,Wi=class{constructor(e){this.manager=e!==void 0?e:mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wi.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},Xu=class extends Error{constructor(e,t){super(e),this.response=t}},ba=class extends Wi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:s});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=cs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){b();function b(){u.read().then(({done:v,value:_})=>{if(v)m.close();else{x+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,y=h.length;w<y;w++){let M=h[w];M.onProgress&&M.onProgress(S)}m.enqueue(_),b()}},v=>{m.error(v)})}}});return new Response(g)}else throw new Xu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Oi.add(`file:${e}`,c);let h=cs[e];delete cs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=cs[e];if(h===void 0)throw this.manager.itemError(e),c;delete cs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qr=new WeakMap,Rc=class extends Wi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Qr.get(a);u===void 0&&(u=[],Qr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=la("img");function l(){h(),t&&t(this);let u=Qr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Qr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Oi.remove(`image:${e}`);let f=Qr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Uo=class extends Wi{constructor(e){super(e)}load(e,t,n,s){let r=new tn,a=new Rc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_r=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Oo=class extends _r{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ku=new Se,Mm=new B,wm=new B,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mm),wm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ku.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ku,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nc=new B,ic=new En,Ui=new B,zo=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nc,ic,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new B,Em=new Le,Tm=new Le,Yt=class extends zo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Em,Tm),t.subVectors(Tm,Em)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ju=class extends xa{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Go=class extends _r{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ku=class extends xa{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},Ho=class extends _r{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qi=class extends zo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yu=class extends xa{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends _r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Yu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fu=new WeakMap,Vo=class extends Wi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Be("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Be("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Oi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Fu.has(a)===!0?(s&&s(Fu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Fu.set(l,c),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ea=-90,ta=1,ya=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(ea,ta,e,t);s.layers=this.layers,this.add(s);let r=new Yt(ea,ta,e,t);r.layers=this.layers,this.add(r);let a=new Yt(ea,ta,e,t);a.layers=this.layers,this.add(a);let o=new Yt(ea,ta,e,t);o.layers=this.layers,this.add(o);let l=new Yt(ea,ta,e,t);l.layers=this.layers,this.add(l);let c=new Yt(ea,ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pf="\\[\\]\\.:\\/",$x=new RegExp("["+Pf+"]","g"),If="[^"+Pf+"]",Zx="[^"+Pf.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",If),ey=/(WCOD+)?/.source.replace("WCOD",Zx),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",If),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",If),iy=new RegExp("^"+Qx+ey+ty+ny+"$"),sy=["material","materials","bones","map"],Ju=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($x,"")}static parseTrackName(e){let t=iy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Ju;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qw=new Float32Array(1);var Am=new Se,Wo=class{constructor(e,t,n=0,s=1/0){this.ray=new ti(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Am.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Am),this}intersectObject(e,t=!0,n=[]){return $u(e,this,n,t),n.sort(Rm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)$u(e[s],this,n,t);return n.sort(Rm),n}};function Rm(i,e){return i.distance-e.distance}function $u(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)$u(r[a],e,t,!0)}}var Zu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Cm=new B,sc=new B,na=new B,ia=new B,Uu=new B,ry=new B,ay=new B,gn=class{constructor(e=new B,t=new B){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Cm.subVectors(e,this.start),sc.subVectors(this.end,this.start);let n=sc.dot(sc);if(n===0)return 0;let r=sc.dot(Cm)/n;return t&&(r=qe(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=ry,n=ay){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;na.subVectors(c,o),ia.subVectors(h,l),Uu.subVectors(o,l);let u=na.dot(na),f=ia.dot(ia),d=ia.dot(Uu);if(u<=s&&f<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(u<=s)r=0,a=d/f,a=qe(a,0,1);else{let p=na.dot(Uu);if(f<=s)a=0,r=qe(-p/u,0,1);else{let x=na.dot(ia),g=u*f-x*x;g!==0?r=qe((x*d-p*f)/g,0,1):r=0,a=(x*r+d)/f,a<0?(a=0,r=qe(-p/u,0,1)):a>1&&(a=1,r=qe((x-p)/u,0,1))}}return t.copy(o).addScaledVector(na,r),n.copy(l).addScaledVector(ia,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Lf(i,e,t,n){let s=oy(n);switch(t){case xf:return i*e;case kc:return i*e/s.components*s.byteLength;case qo:return i*e/s.components*s.byteLength;case Xs:return i*e*2/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case yf:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Uc:return i*e*4/s.components*s.byteLength;case Xo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:case Hc:return Math.max(i,16)*Math.max(e,8)/4;case Oc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Vc:case Wc:case Xc:case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qc:case Jo:case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ch:case hh:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fh:case dh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function oy(i){switch(i){case Xn:case pf:return{byteLength:1,components:1};case Ea:case mf:case ii:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case gi:case Lc:case Ln:return{byteLength:4,components:1};case gf:case bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Fg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ly(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var cy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hy=`#ifdef USE_ALPHAHASH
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
#endif`,uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,py=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,my=`#ifdef USE_AOMAP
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
#endif`,gy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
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
#endif`,xy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_y=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sy=`#ifdef USE_IRIDESCENCE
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
#endif`,My=`#ifdef USE_BUMPMAP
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
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,By=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Iy=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Ly=`vec3 transformedNormal = objectNormal;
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
#endif`,Dy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ky=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yy=`#ifdef USE_GRADIENTMAP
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
}`,Jy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qy=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,e_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,t_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,a_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,o_=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x_=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,__=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`#ifdef USE_MORPHTARGETS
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
#endif`,E_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,X_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,j_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,J_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ev=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`#include <common>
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
}`,mv=`#if DEPTH_PACKING == 3200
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
}`,gv=`#define DISTANCE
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
}`,bv=`#define DISTANCE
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
void main() {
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
}`,xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,vv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Mv=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define MATCAP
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define NORMAL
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
}`,Bv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,Dv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Ov=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:cy,alphahash_pars_fragment:hy,alphamap_fragment:uy,alphamap_pars_fragment:fy,alphatest_fragment:dy,alphatest_pars_fragment:py,aomap_fragment:my,aomap_pars_fragment:gy,batching_pars_vertex:by,batching_vertex:xy,begin_vertex:yy,beginnormal_vertex:_y,bsdfs:vy,iridescence_fragment:Sy,bumpmap_pars_fragment:My,clipping_planes_fragment:wy,clipping_planes_pars_fragment:Ey,clipping_planes_pars_vertex:Ty,clipping_planes_vertex:Ay,color_fragment:Ry,color_pars_fragment:Cy,color_pars_vertex:By,color_vertex:Py,common:Iy,defaultnormal_vertex:Ly,displacementmap_pars_vertex:Dy,displacementmap_vertex:Ny,emissivemap_fragment:ky,emissivemap_pars_fragment:Fy,colorspace_fragment:Uy,colorspace_pars_fragment:Oy,envmap_fragment:zy,envmap_common_pars_fragment:Gy,envmap_pars_fragment:Hy,envmap_pars_vertex:Vy,envmap_physical_pars_fragment:e_,envmap_vertex:Wy,fog_vertex:qy,fog_pars_vertex:Xy,fog_fragment:jy,fog_pars_fragment:Ky,gradientmap_pars_fragment:Yy,lightmap_pars_fragment:Jy,lights_lambert_fragment:$y,lights_lambert_pars_fragment:Zy,lights_pars_begin:Qy,lights_toon_fragment:t_,lights_toon_pars_fragment:n_,lights_phong_fragment:i_,lights_phong_pars_fragment:s_,lights_physical_fragment:r_,lights_physical_pars_fragment:a_,lights_fragment_begin:o_,lights_fragment_maps:l_,lights_fragment_end:c_,lightprobes_pars_fragment:h_,logdepthbuf_fragment:u_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:d_,logdepthbuf_vertex:p_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:b_,map_particle_pars_fragment:x_,metalnessmap_fragment:y_,metalnessmap_pars_fragment:__,morphinstance_vertex:v_,morphcolor_vertex:S_,morphnormal_vertex:M_,morphtarget_pars_vertex:w_,morphtarget_vertex:E_,normal_fragment_begin:T_,normal_fragment_maps:A_,normal_pars_fragment:R_,normal_pars_vertex:C_,normal_vertex:B_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:L_,clearcoat_pars_fragment:D_,iridescence_pars_fragment:N_,opaque_fragment:k_,packing:F_,premultiplied_alpha_fragment:U_,project_vertex:O_,dithering_fragment:z_,dithering_pars_fragment:G_,roughnessmap_fragment:H_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:q_,shadowmap_vertex:X_,shadowmask_pars_fragment:j_,skinbase_vertex:K_,skinning_pars_vertex:Y_,skinning_vertex:J_,skinnormal_vertex:$_,specularmap_fragment:Z_,specularmap_pars_fragment:Q_,tonemapping_fragment:ev,tonemapping_pars_fragment:tv,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:sv,uv_pars_vertex:rv,uv_vertex:av,worldpos_vertex:ov,background_vert:lv,background_frag:cv,backgroundCube_vert:hv,backgroundCube_frag:uv,cube_vert:fv,cube_frag:dv,depth_vert:pv,depth_frag:mv,distance_vert:gv,distance_frag:bv,equirect_vert:xv,equirect_frag:yv,linedashed_vert:_v,linedashed_frag:vv,meshbasic_vert:Sv,meshbasic_frag:Mv,meshlambert_vert:wv,meshlambert_frag:Ev,meshmatcap_vert:Tv,meshmatcap_frag:Av,meshnormal_vert:Rv,meshnormal_frag:Cv,meshphong_vert:Bv,meshphong_frag:Pv,meshphysical_vert:Iv,meshphysical_frag:Lv,meshtoon_vert:Dv,meshtoon_frag:Nv,points_vert:kv,points_frag:Fv,shadow_vert:Uv,shadow_frag:Ov,sprite_vert:zv,sprite_frag:Gv},xe={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ki={basic:{uniforms:An([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:An([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:An([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:An([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:An([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ae(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:An([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:An([xe.points,xe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:An([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:An([xe.common,xe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:An([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:An([xe.sprite,xe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:An([xe.common,xe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:An([xe.lights,xe.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ki.physical={uniforms:An([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var yh={r:0,b:0,g:0},Hv=new Se,Ug=new Ge;Ug.set(-1,0,0,0,1,0,0,0,1);function Vv(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let _=b.backgroundBlurriness>0;v=e.get(v,_)}return v}function p(b){let v=!1,_=d(b);_===null?g(a,o):_&&_.isColor&&(g(_,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,v){let _=d(v);_&&_.isCubeTexture?(c===void 0&&(c=new Xe(new Dn(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Rr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ug),c.material.toneMapped=Je.getTransfer(_.colorSpace)!==pt,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xe(new Vs(2,2),new Nn({name:"BackgroundMaterial",uniforms:Rr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Je.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,v){b.getRGB(yh,Bf(i)),t.buffers.color.setClear(yh.r,yh.g,yh.b,v,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:p,addToRenderList:x,dispose:m}}function Wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(R,P,N,L,U){let V=!1,W=u(R,L,N,P);r!==W&&(r=W,c(r.object)),V=d(R,L,N,U),V&&p(R,L,N,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(R,P,N,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,P,N,L){let U=L.wireframe===!0,V=n[P.id];V===void 0&&(V={},n[P.id]=V);let W=R.isInstancedMesh===!0?R.id:0,ne=V[W];ne===void 0&&(ne={},V[W]=ne);let X=ne[N.id];X===void 0&&(X={},ne[N.id]=X);let Q=X[U];return Q===void 0&&(Q=f(l()),X[U]=Q),Q}function f(R){let P=[],N=[],L=[];for(let U=0;U<t;U++)P[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:L,object:R,attributes:{},index:null}}function d(R,P,N,L){let U=r.attributes,V=P.attributes,W=0,ne=N.getAttributes();for(let X in ne)if(ne[X].location>=0){let te=U[X],Me=V[X];if(Me===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(Me=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(Me=R.instanceColor)),te===void 0||te.attribute!==Me||Me&&te.data!==Me.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function p(R,P,N,L){let U={},V=P.attributes,W=0,ne=N.getAttributes();for(let X in ne)if(ne[X].location>=0){let te=V[X];te===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let Me={};Me.attribute=te,te&&te.data&&(Me.data=te.data),U[X]=Me,W++}r.attributes=U,r.attributesNum=W,r.index=L}function x(){let R=r.newAttributes;for(let P=0,N=R.length;P<N;P++)R[P]=0}function g(R){m(R,0)}function m(R,P){let N=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;N[R]=1,L[R]===0&&(i.enableVertexAttribArray(R),L[R]=1),U[R]!==P&&(i.vertexAttribDivisor(R,P),U[R]=P)}function b(){let R=r.newAttributes,P=r.enabledAttributes;for(let N=0,L=P.length;N<L;N++)P[N]!==R[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function v(R,P,N,L,U,V,W){W===!0?i.vertexAttribIPointer(R,P,N,U,V):i.vertexAttribPointer(R,P,N,L,U,V)}function _(R,P,N,L){x();let U=L.attributes,V=N.getAttributes(),W=P.defaultAttributeValues;for(let ne in V){let X=V[ne];if(X.location>=0){let Q=U[ne];if(Q===void 0&&(ne==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),ne==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let te=Q.normalized,Me=Q.itemSize,ze=e.get(Q);if(ze===void 0)continue;let J=ze.buffer,fe=ze.type,ve=ze.bytesPerElement,Ne=fe===i.INT||fe===i.UNSIGNED_INT||Q.gpuType===Lc;if(Q.isInterleavedBufferAttribute){let ge=Q.data,He=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Ot=Q.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ke=0;ke<X.locationSize;ke++)m(X.location+ke,ge.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ke=0;ke<X.locationSize;ke++)g(X.location+ke);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ke=0;ke<X.locationSize;ke++)v(X.location+ke,Me/X.locationSize,fe,te,He*ve,(Ot+Me/X.locationSize*ke)*ve,Ne)}else{if(Q.isInstancedBufferAttribute){for(let ge=0;ge<X.locationSize;ge++)m(X.location+ge,Q.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ge=0;ge<X.locationSize;ge++)g(X.location+ge);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ge=0;ge<X.locationSize;ge++)v(X.location+ge,Me/X.locationSize,fe,te,Me*ve,Me/X.locationSize*ge*ve,Ne)}}else if(W!==void 0){let te=W[ne];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(X.location,te);break;case 3:i.vertexAttrib3fv(X.location,te);break;case 4:i.vertexAttrib4fv(X.location,te);break;default:i.vertexAttrib1fv(X.location,te)}}}}b()}function S(){C();for(let R in n){let P=n[R];for(let N in P){let L=P[N];for(let U in L){let V=L[U];for(let W in V)h(V[W].object),delete V[W];delete L[U]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let N in P){let L=P[N];for(let U in L){let V=L[U];for(let W in V)h(V[W].object),delete V[W];delete L[U]}}delete n[R.id]}function y(R){for(let P in n){let N=n[P];for(let L in N){let U=N[L];if(U[R.id]===void 0)continue;let V=U[R.id];for(let W in V)h(V[W].object),delete V[W];delete U[R.id]}}}function M(R){for(let P in n){let N=n[P],L=R.isInstancedMesh===!0?R.id:0,U=N[L];if(U!==void 0){for(let V in U){let W=U[V];for(let ne in W)h(W[ne].object),delete W[ne];delete U[V]}delete N[L],Object.keys(N).length===0&&delete n[P]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function qv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Vn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Xn&&y!==Ln&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,maxSamples:S,samples:w}}function jv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,v=b*4,_=m.clippingState||null;l.value=_,_=h(p,f,v,d);for(let S=0;S!==v;++S)_[S]=t[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,_=d;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(b,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var tl=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Mr});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=en),new ya(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},gg=256,Kv=3,Yv=20,Og=256,zg=16,Jv=3,$v=new B,Zv=new Ae,Ra=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ya(1,10,null),this._boxMesh=new Xe(new Dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=$v}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Zv));let g=new ya(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gg,Af(e))}_fromTexture(e,t){e.mapping===Er||e.mapping===Ma?this._setSize(e.image.length===0?gg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bg(e,!1,!1),n=Math.log2(e)-Kv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Er||e.mapping===Ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=yg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qv(),this._integrationMaterial=e1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Og*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function bg(i,e,t){return new tl(i,{minFilter:mi,generateMipmaps:e,type:ii,colorSpace:pn,depthBuffer:t})}function nl(i,e,t){return new Nn({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Wt,blending:Mr,depthTest:!1,depthWrite:!1})}function Qv(){return nl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Og}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function e1(){return nl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t1(){return nl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function xg(){return nl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yg(){return nl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function n1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Bc||d===Pc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new tl(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Bc||d===Pc,x=d===Er||d===Ma;if(p||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ra(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let b=f.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Ra(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===Bc?f.mapping=Er:d===Pc&&(f.mapping=Ma),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function i1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mr("WebGLRenderer: "+n+" extension not supported."),s}}}function s1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,v=g.count>=65535?Ao:To,_=new v(Math.ceil(b/3)*6,1),S=_.array;if(x!==null){let y=x.array;m=x.version;for(let M=0,C=0;M<b;M+=3){let A=y[M+0],R=y[M+1],P=y[M+2];S[C++]=A,S[C++]=R,S[C++]=R,S[C++]=P,S[C++]=P,S[C++]=A}}else{m=g.version;for(let y=0,M=0;y<b;y+=3){let C=y+0,A=y+1,R=y+2;S[M++]=C,S[M++]=A,S[M++]=A,S[M++]=R,S[M++]=R,S[M++]=C}}_.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,_)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function r1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,e,t){let n=new WeakMap,s=new yt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*u),y=new wo(w,_,S,u);y.type=Ln,y.needsUpdate=!0;let M=v*4;for(let A=0;A<u;A++){let R=g[A],P=m[A],N=b[A],L=_*S*4*A;for(let U=0;U<R.count;U++){let V=U*M;d===!0&&(s.fromBufferAttribute(R,U),w[L+V+0]=s.x,w[L+V+1]=s.y,w[L+V+2]=s.z,w[L+V+3]=0),p===!0&&(s.fromBufferAttribute(P,U),w[L+V+4]=s.x,w[L+V+5]=s.y,w[L+V+6]=s.z,w[L+V+7]=0),x===!0&&(s.fromBufferAttribute(N,U),w[L+V+8]=s.x,w[L+V+9]=s.y,w[L+V+10]=s.z,w[L+V+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Le(_,S)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function l1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var c1={[of]:"LINEAR_TONE_MAPPING",[lf]:"REINHARD_TONE_MAPPING",[cf]:"CINEON_TONE_MAPPING",[Sa]:"ACES_FILMIC_TONE_MAPPING",[uf]:"AGX_TONE_MAPPING",[ff]:"NEUTRAL_TONE_MAPPING",[hf]:"CUSTOM_TONE_MAPPING"};function h1(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _t;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let u=new yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xe(h,u),d=new qi(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,v=[],_=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let y=0;y<v.length;y++){let M=v[y];M.setSize&&M.setSize(S,w)}},this.setEffects=function(S){v=S,_=v.length>0&&v[0].isRenderPass===!0;let w=a.width,y=a.height;v.length>0&&o===null&&(o=new mn(w,y,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new mn(w,y,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&v.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new gs(w,y),r===!0&&(c.format=Ss,c.type=Ar)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<v.length;C++){let A=v[C];A.setSize&&A.setSize(w,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,w){if(g||S.toneMapping===pi&&v.length===0)return!1;if(b=w,w!==null){let y=w.width,M=w.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return _===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return _},this.end=function(S,w){S.toneMapping=m,g=!0;let y=a,M=o;for(let C=0;C<v.length;C++){let A=v[C];A.enabled!==!1&&(A.render(S,M,y,w),A.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},Je.getTransfer(p)===pt&&(u.defines.SRGB_TRANSFER="");let C=c1[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(b),S.render(f,d),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Gg=new tn,Hg=new gs(1,1),Vg=new Do(1),Wg=new wo,qg=new gc,Xg=new Lo,_g=[],vg=[],Sg=new Float32Array(16),Mg=new Float32Array(9),wg=new Float32Array(4);function Ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_g[s];if(r===void 0&&(r=new Float32Array(s),_g[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sh(i,e){let t=vg[e];t===void 0&&(t=new Int32Array(e),vg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function m1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;wg.set(n),i.uniformMatrix2fv(this.addr,!1,wg),an(t,n)}}function g1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Mg.set(n),i.uniformMatrix3fv(this.addr,!1,Mg),an(t,n)}}function b1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;Sg.set(n),i.uniformMatrix4fv(this.addr,!1,Sg),an(t,n)}}function x1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function S1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Mh(i){return i.version===0&&(i.compareFunction=Mf,i.needsUpdate=!0),i}function T1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mh(Hg):r=Gg,t.setTexture2D(e||r,s)}function A1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qg,s)}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mh(Vg):r=Xg,t.setTextureCube(e||r,s)}function C1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wg,s)}function B1(i){switch(i){case 5126:return u1;case 35664:return f1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return b1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return S1;case 36294:return M1;case 36295:return w1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return C1}}function P1(i,e){i.uniform1fv(this.addr,e)}function I1(i,e){let t=Ba(e,this.size,2);i.uniform2fv(this.addr,t)}function L1(i,e){let t=Ba(e,this.size,3);i.uniform3fv(this.addr,t)}function D1(i,e){let t=Ba(e,this.size,4);i.uniform4fv(this.addr,t)}function N1(i,e){let t=Ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k1(i,e){let t=Ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F1(i,e){let t=Ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function U1(i,e){i.uniform1iv(this.addr,e)}function O1(i,e){i.uniform2iv(this.addr,e)}function z1(i,e){i.uniform3iv(this.addr,e)}function G1(i,e){i.uniform4iv(this.addr,e)}function H1(i,e){i.uniform1uiv(this.addr,e)}function V1(i,e){i.uniform2uiv(this.addr,e)}function W1(i,e){i.uniform3uiv(this.addr,e)}function q1(i,e){i.uniform4uiv(this.addr,e)}function X1(i,e,t){let n=this.cache,s=e.length,r=Sh(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mh(Hg):a=Gg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function j1(i,e,t){let n=this.cache,s=e.length,r=Sh(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qg,r[a])}function K1(i,e,t){let n=this.cache,s=e.length,r=Sh(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mh(Vg):a=Xg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Y1(i,e,t){let n=this.cache,s=e.length,r=Sh(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wg,r[a])}function J1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return D1;case 35674:return N1;case 35675:return k1;case 35676:return F1;case 5124:case 35670:return U1;case 35667:case 35671:return O1;case 35668:case 35672:return z1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return V1;case 36295:return W1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return Y1}}var kf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B1(t.type)}},Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J1(t.type)}},Uf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Df=/(\w+)(\])?(\[|\.)?/g;function Eg(i,e){i.seq.push(e),i.map[e.id]=e}function $1(i,e,t){let n=i.name,s=n.length;for(Df.lastIndex=0;;){let r=Df.exec(n),a=Df.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Eg(t,c===void 0?new kf(o,i,e):new Ff(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Uf(o),Eg(t,u)),t=u}}}var Aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Tg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Z1=37297,Q1=0;function eS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ag=new Ge;function tS(i){Je._getMatrix(Ag,Je.workingColorSpace,i);let e=`mat3( ${Ag.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case So:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+eS(i.getShaderSource(e),o)}else return r}function nS(i,e){let t=tS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iS={[of]:"Linear",[lf]:"Reinhard",[cf]:"Cineon",[Sa]:"ACESFilmic",[uf]:"AgX",[ff]:"Neutral",[hf]:"Custom"};function sS(i,e){let t=iS[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _h=new B;function rS(){Je.getLuminanceCoefficients(_h);let i=_h.x.toFixed(4),e=_h.y.toFixed(4),t=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function oS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function el(i){return i!==""}function Cg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(i){return i.replace(cS,hS)}function hS(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Of(t)}var uS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pg(i){return i.replace(uS,fS)}function fS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ig(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var dS={[Sr]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function pS(i){return dS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mS={[Ma]:"ENVMAP_MODE_REFRACTION"};function gS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bS={[af]:"ENVMAP_BLENDING_MULTIPLY",[$m]:"ENVMAP_BLENDING_MIX",[Zm]:"ENVMAP_BLENDING_ADD"};function xS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bS[i.combine]||"ENVMAP_BLENDING_NONE"}function yS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gS(t),u=xS(t),f=aS(t),d=oS(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(el).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(el).join(`
`),g.length>0&&(g+=`
`)):(x=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),g=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?$e.tonemapping_pars_fragment:"",t.toneMapping!==pi?sS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,nS("linearToOutputTexel",t.outputColorSpace),rS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),a=Of(a),a=Cg(a,t),a=Bg(a,t),o=Of(o),o=Cg(o,t),o=Bg(o,t),a=Pg(a),o=Pg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,v=m+g+o,_=Tg(s,s.VERTEX_SHADER,b),S=Tg(s,s.FRAGMENT_SHADER,v);s.attachShader(p,_),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",L=R.trim(),U=P.trim(),V=N.trim(),W=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,S);else{let X=Rg(s,_,"vertex"),Q=Rg(s,S,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+X+`
`+Q)}else L!==""?Be("WebGLProgram: Program Info Log:",L):(U===""||V==="")&&(ne=!1);ne&&(A.diagnostics={runnable:W,programLog:L,vertexShader:{log:U,prefix:x},fragmentShader:{log:V,prefix:g}})}s.deleteShader(_),s.deleteShader(S),y=new Aa(s,p),M=lS(s,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Z1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var _S=0,zf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gf(e),t.set(e,n)),n}},Gf=class{constructor(e){this.id=_S++,this.code=e,this.usedTimes=0}};function vS(i){return i===Xs||i===Jo||i===$o}function SS(i,e,t,n,s,r){let a=new ua,o=new zf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,C,A,R,P){let N=A.fog,L=R.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||U,V),ne=f[y.type],X=n.precision;y.precision!==null&&(X=n.getMaxPrecision(y.precision),X!==y.precision&&Be("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=Q!==void 0?Q.length:0,Me=0;L.morphAttributes.position!==void 0&&(Me=1),L.morphAttributes.normal!==void 0&&(Me=2),L.morphAttributes.color!==void 0&&(Me=3);let ze,J,fe,ve;if(ne){let be=Ki[ne];ze=be.vertexShader,J=be.fragmentShader}else{ze=y.vertexShader,J=y.fragmentShader;let be=o.getVertexShaderStage(y),bt=o.getFragmentShaderStage(y);o.update(y,be,bt),fe=be.id,ve=bt.id}let Ne=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),He=R.isInstancedMesh===!0,Ot=R.isBatchedMesh===!0,ke=!!y.map,lt=!!y.matcap,St=!!W,tt=St&&W.isPMREMTexture===!0,fn=!!y.aoMap,Zt=!!y.lightMap,Gn=!!y.bumpMap&&y.wireframe===!1,kt=!!y.normalMap,ki=!!y.displacementMap,on=!!y.emissiveMap,oi=!!y.metalnessMap,li=!!y.roughnessMap,ci=y.anisotropy>0,F=y.clearcoat>0,hi=y.diffuseRoughness>0,It=y.dispersion>0,Lt=y.retroreflectivity>0,me=y.iridescence>0,Qt=y.sheen>0,Fe=y.transmission>0,Ve=ci&&!!y.anisotropyMap,I=F&&!!y.clearcoatMap,E=F&&!!y.clearcoatNormalMap,z=F&&!!y.clearcoatRoughnessMap,ie=hi&&!!y.diffuseRoughnessMap,Z=me&&!!y.iridescenceMap,oe=me&&!!y.iridescenceThicknessMap,de=Qt&&!!y.sheenColorMap,K=Qt&&!!y.sheenRoughnessMap,Y=!!y.specularMap,ce=!!y.specularColorMap,D=!!y.specularIntensityMap,$=Fe&&!!y.transmissionMap,j=Fe&&!!y.thicknessMap,he=!!y.gradientMap,re=!!y.alphaMap,le=y.alphaTest>0,Pe=!!y.alphaHash,Ye=!!y.extensions,se=pi;y.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(se=i.toneMapping);let Ie=tt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,je={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:ze,fragmentShader:J,defines:y.defines,customVertexShaderID:fe,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Ot,batchingColor:Ot&&R._colorsTexture!==null,instancing:He,instancingColor:He&&R.instanceColor!==null,instancingMorph:He&&R.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Je.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:lt,envMap:St,envMapMode:St&&W.mapping,envMapPMREM:tt,envMapMaxLod:tt?Ie.length-1:null,envMapSize:tt?Ie[0].width:null,aoMap:fn,lightMap:Zt,bumpMap:Gn,normalMap:kt,displacementMap:ki,emissiveMap:on,normalMapObjectSpace:kt&&y.normalMapType===ng,normalMapTangentSpace:kt&&y.normalMapType===mh,packedNormalMap:kt&&y.normalMapType===mh&&vS(y.normalMap.format),metalnessMap:oi,roughnessMap:li,anisotropy:ci,anisotropyMap:Ve,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:hi,diffuseRoughnessMap:ie,dispersion:It,retroreflection:Lt,iridescence:me,iridescenceMap:Z,iridescenceThicknessMap:oe,sheen:Qt,sheenColorMap:de,sheenRoughnessMap:K,specularMap:Y,specularColorMap:ce,specularIntensityMap:D,transmission:Fe,transmissionMap:$,thicknessMap:j,gradientMap:he,opaque:y.transparent===!1&&y.blending===va&&y.alphaToCoverage===!1,alphaMap:re,alphaTest:le,alphaHash:Pe,combine:y.combine,mapUv:ke&&d(y.map.channel),aoMapUv:fn&&d(y.aoMap.channel),lightMapUv:Zt&&d(y.lightMap.channel),bumpMapUv:Gn&&d(y.bumpMap.channel),normalMapUv:kt&&d(y.normalMap.channel),displacementMapUv:ki&&d(y.displacementMap.channel),emissiveMapUv:on&&d(y.emissiveMap.channel),metalnessMapUv:oi&&d(y.metalnessMap.channel),roughnessMapUv:li&&d(y.roughnessMap.channel),anisotropyMapUv:Ve&&d(y.anisotropyMap.channel),clearcoatMapUv:I&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(y.sheenRoughnessMap.channel),specularMapUv:Y&&d(y.specularMap.channel),specularColorMapUv:ce&&d(y.specularColorMap.channel),specularIntensityMapUv:D&&d(y.specularIntensityMap.channel),transmissionMapUv:$&&d(y.transmissionMap.channel),thicknessMapUv:j&&d(y.thicknessMap.channel),alphaMapUv:re&&d(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(kt||ci),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(ke||re),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&kt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:P.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&Je.getTransfer(y.map.colorSpace)===pt,decodeVideoTextureEmissive:on&&y.emissiveMap.isVideoTexture===!0&&Je.getTransfer(y.emissiveMap.colorSpace)===pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===Wt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ye&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&y.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function x(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)M.push(C),M.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(M,y),m(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function m(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let M=f[y.type],C;if(M){let A=Ki[M];C=xh.clone(A.uniforms)}else C=y.uniforms;return C}function v(y,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new yS(i,M,y,s),c.push(C),h.set(M,C)),C}function _(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:v,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:w}}function MS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=a(f),b.groupOrder=x,b.renderOrder=f.renderOrder,b.z=g,b.group=m),e++,b}function l(f,d,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let v=o(f,d,p,x,g,m);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(f,d,p,x,g,m){let b=o(f,d,p,x,g,m);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(f,d){t.length>1&&t.sort(f||wS),n.length>1&&n.sort(d||Lg),s.length>1&&s.sort(d||Lg)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ES(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Dg,i.set(n,[a])):s>=r.length?(a=new Dg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function TS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ae};break;case"SpotLight":t={position:new B,direction:new B,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function AS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var RS=0;function CS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function BS(i){let e=new TS,t=AS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new Se,a=new Se;function o(c){let h=0,u=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,b=0,v=0,_=0,S=0,w=0,y=0,M=0,C=0,A=0;c.sort(CS);for(let P=0,N=c.length;P<N;P++){let L=c[P],U=L.color,V=L.intensity,W=L.distance,ne=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Xs?ne=L.shadow.map.texture:ne=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*V,u+=U.g*V,f+=U.b*V;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],V);A++}else if(L.isSunLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=ne;let Me=Q.getViewportCount();for(let ze=0;ze<Me;ze++)n.sunShadowMatrix[x+ze]=Q.getMatrix(ze),n.sunShadowCascade[x+ze]=Q._cascadeData[ze];x+=Me,p++}n.sun[d]=X,d++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[g]=te,n.directionalShadowMap[g]=ne,n.directionalShadowMatrix[g]=L.shadow.matrix,S++}n.directional[g]=X,g++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(U).multiplyScalar(V),X.distance=W,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[b]=X;let Q=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,Q.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[b]=Q.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[b]=te,n.spotShadowMap[b]=ne,y++}b++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(U).multiplyScalar(V),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=X,v++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[m]=te,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=X,m++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(V),X.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[_]=X,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==b||R.rectAreaLength!==v||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==S||R.numPointShadows!==w||R.numSpotShadows!==y||R.numSpotMaps!==M||R.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=b,n.rectArea.length=v,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,R.sunLength=d,R.directionalLength=g,R.pointLength=m,R.spotLength=b,R.rectAreaLength=v,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=S,R.numPointShadows=w,R.numSpotShadows=y,R.numSpotMaps=M,R.numLightProbes=A,n.version=RS++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let _=c[b];if(_.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(_.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Ng(i){let e=new BS(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function PS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ng(i),e.set(s,[o])):r>=a.length?(o=new Ng(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var IS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LS=`uniform sampler2D shadow_pass;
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
}`,DS=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],NS=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],kg=new Se,Qo=new B,Nf=new B;function kS(i,e,t){let n=new Ai,s=new Le,r=new Le,a=new yt,o=new _c,l=new vc,c={},h=t.maxTextureSize,u={[ni]:Wt,[Wt]:ni,[sn]:sn},f=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:IS,fragmentShader:LS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new _t;p.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let m=this.type;this.render=function(w,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Im&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Mr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=m!==this.type;N&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=w.length;L<U;L++){let V=w[L],W=V.shadow;if(W===void 0){Be("WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ne=W.getFrameExtents();s.multiply(ne),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,W.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===_a){if(V.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new mn(s.x,s.y,{format:Xs,type:ii,minFilter:en,magFilter:en,generateMipmaps:!1}),W.map.texture.name=V.name+".shadowMap",W.map.depthTexture=new gs(s.x,s.y,Ln),W.map.depthTexture.name=V.name+".shadowMapDepth",W.map.depthTexture.format=fs,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vt,W.map.depthTexture.magFilter=Vt}else V.isPointLight?(W.map=new tl(s.x),W.map.depthTexture=new Do(s.x,gi)):(W.map=new mn(s.x,s.y),W.map.depthTexture=new gs(s.x,s.y,gi)),W.map.depthTexture.name=V.name+".shadowMap",W.map.depthTexture.format=fs,this.type===Sr?(W.map.depthTexture.compareFunction=X?Sf:vf,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vt,W.map.depthTexture.magFilter=Vt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();V.isPointLight!==!0&&W.updateMatrices(V,M);let te=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let Me=0;Me<Q;Me++){let ze=W.getCamera(Me);if(V.isPointLight){let J=W.camera,fe=W.matrix,ve=V.distance||J.far;ve!==J.far&&(J.far=ve,J.updateProjectionMatrix()),Qo.setFromMatrixPosition(V.matrixWorld),J.position.copy(Qo),Nf.copy(J.position),Nf.add(DS[Me]),J.up.copy(NS[Me]),J.lookAt(Nf),J.updateMatrixWorld(),fe.makeTranslation(-Qo.x,-Qo.y,-Qo.z),kg.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(kg,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(W.map),i.clear());let J=W.getViewport(Me);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(a)}n=W.getFrustum(Me),_(y,M,ze,V,te,this.type)}W.isPointLightShadow!==!0&&this.type===_a&&b(W,M),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,A,R)};function b(w,y){let M=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new mn(s.x,s.y,{format:Xs,type:ii}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(y,null,M,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(y,null,M,d,x,null)}function v(w,y,M,C){let A=null,R=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)A=R;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=A.uuid,N=y.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let U=L[N];U===void 0&&(U=A.clone(),L[N]=U,y.addEventListener("dispose",S)),A=U}if(A.visible=y.visible,A.wireframe=y.wireframe,C===_a?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=M}return A}function _(w,y,M,C,A,R){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===_a)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let L=e.update(w),U=w.material;if(Array.isArray(U)){let V=L.groups;for(let W=0,ne=V.length;W<ne;W++){let X=V[W],Q=U[X.materialIndex];if(Q&&Q.visible){let te=v(w,Q,C,R);w.onBeforeShadow(i,w,y,M,L,te,X),i.renderBufferDirect(M,null,L,te,w,X),w.onAfterShadow(i,w,y,M,L,te,X)}}}else if(U.visible){let V=v(w,U,C,R);w.onBeforeShadow(i,w,y,M,L,V,null),i.renderBufferDirect(M,null,L,V,w,null),w.onAfterShadow(i,w,y,M,L,V,null)}}let N=w.children;for(let L=0,U=N.length;L<U;L++)_(N[L],y,M,C,A,R)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let C=c[M],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function FS(i,e){function t(){let D=!1,$=new yt,j=null,he=new yt(0,0,0,0);return{setMask:function(re){j!==re&&!D&&(i.colorMask(re,re,re,re),j=re)},setLocked:function(re){D=re},setClear:function(re,le,Pe,Ye,se){se===!0&&(re*=Ye,le*=Ye,Pe*=Ye),$.set(re,le,Pe,Ye),he.equals($)===!1&&(i.clearColor(re,le,Pe,Ye),he.copy($))},reset:function(){D=!1,j=null,he.set(-1,0,0,0)}}}function n(){let D=!1,$=!1,j=null,he=null,re=null;return{setReversed:function(le){if($!==le){let Pe=e.get("EXT_clip_control");le?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),$=le;let Ye=re;re=null,this.setClear(Ye)}},getReversed:function(){return $},setTest:function(le){le?ge(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(le){j!==le&&!D&&(i.depthMask(le),j=le)},setFunc:function(le){if($&&(le=fg[le]),he!==le){switch(le){case oc:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case ra:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=le}},setLocked:function(le){D=le},setClear:function(le){re!==le&&(re=le,$&&(le=1-le),i.clearDepth(le))},reset:function(){D=!1,j=null,he=null,re=null,$=!1}}}function s(){let D=!1,$=null,j=null,he=null,re=null,le=null,Pe=null,Ye=null,se=null;return{setTest:function(Ie){D||(Ie?ge(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Ie){$!==Ie&&!D&&(i.stencilMask(Ie),$=Ie)},setFunc:function(Ie,je,be){(j!==Ie||he!==je||re!==be)&&(i.stencilFunc(Ie,je,be),j=Ie,he=je,re=be)},setOp:function(Ie,je,be){(le!==Ie||Pe!==je||Ye!==be)&&(i.stencilOp(Ie,je,be),le=Ie,Pe=je,Ye=be)},setLocked:function(Ie){D=Ie},setClear:function(Ie){se!==Ie&&(i.clearStencil(Ie),se=Ie)},reset:function(){D=!1,$=null,j=null,he=null,re=null,le=null,Pe=null,Ye=null,se=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,b=null,v=null,_=null,S=null,w=null,y=null,M=new Ae(0,0,0),C=0,A=!1,R=null,P=null,N=null,L=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ne=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=ne>=2);let Q=null,te={},Me=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),J=new yt().fromArray(Me),fe=new yt().fromArray(ze);function ve(D,$,j,he){let re=new Uint8Array(4),le=i.createTexture();i.bindTexture(D,le),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<j;Pe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,re):i.texImage2D($+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,re);return le}let Ne={};Ne[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(ra),Gn(!1),kt(Qu),ge(i.CULL_FACE),fn(Mr);function ge(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function He(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ot(D,$){return f[D]!==$?(i.bindFramebuffer(D,$),f[D]=$,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=$),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=$),!0):!1}function ke(D,$){let j=p,he=!1;if(D){j=d.get($),j===void 0&&(j=[],d.set($,j));let re=D.textures;if(j.length!==re.length||j[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Pe=re.length;le<Pe;le++)j[le]=i.COLOR_ATTACHMENT0+le;j.length=re.length,he=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,he=!0);he&&i.drawBuffers(j)}function lt(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let St={[wr]:i.FUNC_ADD,[Dm]:i.FUNC_SUBTRACT,[Nm]:i.FUNC_REVERSE_SUBTRACT};St[km]=i.MIN,St[Fm]=i.MAX;let tt={[Um]:i.ZERO,[Om]:i.ONE,[zm]:i.SRC_COLOR,[sf]:i.SRC_ALPHA,[Xm]:i.SRC_ALPHA_SATURATE,[Wm]:i.DST_COLOR,[Hm]:i.DST_ALPHA,[Gm]:i.ONE_MINUS_SRC_COLOR,[rf]:i.ONE_MINUS_SRC_ALPHA,[qm]:i.ONE_MINUS_DST_COLOR,[Vm]:i.ONE_MINUS_DST_ALPHA,[jm]:i.CONSTANT_COLOR,[Km]:i.ONE_MINUS_CONSTANT_COLOR,[Ym]:i.CONSTANT_ALPHA,[Jm]:i.ONE_MINUS_CONSTANT_ALPHA};function fn(D,$,j,he,re,le,Pe,Ye,se,Ie){if(D===Mr){g===!0&&(He(i.BLEND),g=!1);return}if(g===!1&&(ge(i.BLEND),g=!0),D!==Lm){if(D!==m||Ie!==A){if((b!==wr||S!==wr)&&(i.blendEquation(i.FUNC_ADD),b=wr,S=wr),Ie)switch(D){case va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFunc(i.ONE,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",D);break}else switch(D){case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tf:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nf:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",D);break}v=null,_=null,w=null,y=null,M.set(0,0,0),C=0,m=D,A=Ie}return}re=re||$,le=le||j,Pe=Pe||he,($!==b||re!==S)&&(i.blendEquationSeparate(St[$],St[re]),b=$,S=re),(j!==v||he!==_||le!==w||Pe!==y)&&(i.blendFuncSeparate(tt[j],tt[he],tt[le],tt[Pe]),v=j,_=he,w=le,y=Pe),(Ye.equals(M)===!1||se!==C)&&(i.blendColor(Ye.r,Ye.g,Ye.b,se),M.copy(Ye),C=se),m=D,A=!1}function Zt(D,$){D.side===sn?He(i.CULL_FACE):ge(i.CULL_FACE);let j=D.side===Wt;$&&(j=!j),Gn(j),D.blending===va&&D.transparent===!1?fn(Mr):fn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),on(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gn(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function kt(D){D!==Bm?(ge(i.CULL_FACE),D!==P&&(D===Qu?i.cullFace(i.BACK):D===Pm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),P=D}function ki(D){D!==N&&(W&&i.lineWidth(D),N=D)}function on(D,$,j){D?(ge(i.POLYGON_OFFSET_FILL),(L!==$||U!==j)&&(L=$,U=j,a.getReversed()&&($=-$,j=-j),i.polygonOffset($,j))):He(i.POLYGON_OFFSET_FILL)}function oi(D){D?ge(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function li(D){D===void 0&&(D=i.TEXTURE0+V-1),Q!==D&&(i.activeTexture(D),Q=D)}function ci(D,$,j){j===void 0&&(Q===null?j=i.TEXTURE0+V-1:j=Q);let he=te[j];he===void 0&&(he={type:void 0,texture:void 0},te[j]=he),(he.type!==D||he.texture!==$)&&(Q!==j&&(i.activeTexture(j),Q=j),i.bindTexture(D,$||Ne[D]),he.type=D,he.texture=$)}function F(){let D=te[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function hi(){try{i.compressedTexImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function me(){try{i.texSubImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Ve(){try{i.texStorage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function I(){try{i.texStorage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function E(){try{i.texImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function z(){try{i.texImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function ie(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function Z(D,$){u[D]!==$&&(i.pixelStorei(D,$),u[D]=$)}function oe(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function de(D){fe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),fe.copy(D))}function K(D,$){let j=c.get($);j===void 0&&(j=new WeakMap,c.set($,j));let he=j.get(D);he===void 0&&(he=i.getUniformBlockIndex($,D.name),i.uniformBlockBinding($,he,he),j.set(D,he))}function Y(D,$,j){let re=c.get($).get(D);l[re]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,re,j),l[re]=j)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,te={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,b=null,v=null,_=null,S=null,w=null,y=null,M=new Ae(0,0,0),C=0,A=!1,R=null,P=null,N=null,L=null,U=null,J.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:He,bindFramebuffer:Ot,drawBuffers:ke,useProgram:lt,setBlending:fn,setMaterial:Zt,setFlipSided:Gn,setCullFace:kt,setLineWidth:ki,setPolygonOffset:on,setScissorTest:oi,activeTexture:li,bindTexture:ci,unbindTexture:F,compressedTexImage2D:hi,compressedTexImage3D:It,texImage2D:E,texImage3D:z,pixelStorei:Z,getParameter:ie,updateUBOMapping:K,uniformBlockBinding:Y,texStorage2D:Ve,texStorage3D:I,texSubImage2D:Lt,texSubImage3D:me,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Fe,scissor:oe,viewport:de,reset:ce}}function US(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return g?new OffscreenCanvas(I,E):la("canvas")}function b(I,E,z){let ie=1,Z=Ve(I);if((Z.width>z||Z.height>z)&&(ie=z/Math.max(Z.width,Z.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(ie*Z.width),de=Math.floor(ie*Z.height);f===void 0&&(f=m(oe,de));let K=E?m(oe,de):f;return K.width=oe,K.height=de,K.getContext("2d").drawImage(I,0,0,oe,de),Be("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+oe+"x"+de+")."),K}else return"data"in I&&Be("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),I;return I}function v(I){return I.generateMipmaps}function _(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,E,z,ie,Z,oe=!1){if(I!==null){if(i[I]!==void 0)return i[I];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;ie&&(de=e.get("EXT_texture_norm16"),de||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&de&&(K=de.R16_EXT),z===i.SHORT&&de&&(K=de.R16_SNORM_EXT)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),E===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&de&&(K=de.RG16_EXT),z===i.SHORT&&de&&(K=de.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(z===i.UNSIGNED_SHORT&&de&&(K=de.RGB16_EXT),z===i.SHORT&&de&&(K=de.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let Y=oe?So:Je.getTransfer(Z);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Y===pt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&de&&(K=de.RGBA16_EXT),z===i.SHORT&&de&&(K=de.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(I,E){let z;return I?E===null||E===gi||E===Ar?z=i.DEPTH24_STENCIL8:E===Ln?z=i.DEPTH32F_STENCIL8:E===Ea&&(z=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===gi||E===Ar?z=i.DEPTH_COMPONENT24:E===Ln?z=i.DEPTH_COMPONENT32F:E===Ea&&(z=i.DEPTH_COMPONENT16),z}function M(I,E){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Vt&&I.minFilter!==en?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function C(I){let E=new WeakRef(I);n.get(I).__ref=E,p.add(E),x.register(I,E,E)}function A(I){let E=n.get(I).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function R(I){N(I.target)}function P(I){L(I.target)}function N(I){I.removeEventListener("dispose",R),A(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function L(I){I.removeEventListener("dispose",P),A(I),ne(I)}function U(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):N(E))}p.clear(),u.clear()}function V(I){let E=n.get(I);if(E.__webglInit===void 0)return;let z=I.source,ie=d.get(z);if(ie){let Z=ie[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&W(I),Object.keys(ie).length===0&&d.delete(z)}n.remove(I)}function W(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let z=I.source,ie=d.get(z);delete ie[E.__cacheKey],a.memory.textures--}function ne(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=I.depthTexture;if(z&&z.renderTarget===I&&N(z),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let oe=0;oe<E.__webglFramebuffer[Z].length;oe++)i.deleteFramebuffer(E.__webglFramebuffer[Z][oe]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ie=I.textures;for(let Z=0,oe=ie.length;Z<oe;Z++){let de=n.get(ie[Z]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(ie[Z])}n.remove(I)}let X=0;function Q(){X=0}function te(){return X}function Me(I){X=I}function ze(){let I=X;return I>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function J(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function fe(I,E){let z=n.get(I);if(I.isVideoTexture&&Qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let ie=I.image;if(ie===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(z,I,E);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function ve(I,E){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Zt(z,I,E);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function Ne(I,E){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Zt(z,I,E);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function ge(I,E){let z=n.get(I);if(I.version>0&&z.__version!==I.version){Gn(z,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}let He={[zi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},Ot={[Vt]:i.NEAREST,[Ic]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},ke={[sg]:i.NEVER,[Mf]:i.ALWAYS,[rg]:i.LESS,[vf]:i.LEQUAL,[ag]:i.EQUAL,[Sf]:i.GEQUAL,[og]:i.GREATER,[lg]:i.NOTEQUAL};function lt(I,E){if(E.type===Ln&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===en||E.magFilter===wa||E.magFilter===Tr||E.magFilter===mi||E.minFilter===en||E.minFilter===wa||E.minFilter===Tr||E.minFilter===mi)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,He[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,He[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,He[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ot[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ot[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ke[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Vt||E.minFilter!==Tr&&E.minFilter!==mi||E.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function St(I,E){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",R),C(E));let ie=E.source,Z=d.get(ie);Z===void 0&&(Z={},d.set(ie,Z));let oe=J(E);if(oe!==I.__cacheKey){Z[oe]===void 0&&(Z[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[oe].usedTimes++;let de=Z[I.__cacheKey];de!==void 0&&(Z[I.__cacheKey].usedTimes--,de.usedTimes===0&&W(E)),I.__cacheKey=oe,I.__webglTexture=Z[oe].texture}return z}function tt(I,E,z){return Math.floor(Math.floor(I/z)/E)}function fn(I,E,z,ie){let oe=I.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,z,ie,E.data);else{oe.sort((D,$)=>D.start-$.start);let de=0;for(let D=1;D<oe.length;D++){let $=oe[de],j=oe[D],he=$.start+$.count,re=tt(j.start,E.width,4),le=tt($.start,E.width,4);j.start<=he+1&&re===le&&tt(j.start+j.count-1,E.width,4)===re?$.count=Math.max($.count,j.start+j.count-$.start):(++de,oe[de]=j)}oe.length=de+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let D=0,$=oe.length;D<$;D++){let j=oe[D],he=Math.floor(j.start/4),re=Math.ceil(j.count/4),le=he%E.width,Pe=Math.floor(he/E.width),Ye=re,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,le,Pe,Ye,se,z,ie,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Zt(I,E,z){let ie=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ie=i.TEXTURE_3D);let Z=St(I,E),oe=E.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+z);let de=n.get(oe);if(oe.version!==de.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let se=Je.getPrimaries(Je.workingColorSpace),Ie=E.colorSpace===Ms?null:Je.getPrimaries(E.colorSpace),je=E.colorSpace===Ms||se===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Y=b(E.image,!1,s.maxTextureSize);Y=Fe(E,Y);let ce=r.convert(E.format,E.colorSpace),D=r.convert(E.type),$=w(E.internalFormat,ce,D,E.normalized,E.colorSpace,E.isVideoTexture);lt(ie,E);let j,he=E.mipmaps,re=E.isVideoTexture!==!0,le=de.__version===void 0||Z===!0,Pe=oe.dataReady,Ye=M(E,Y);if(E.isDepthTexture)$=y(E.format===Ss,E.type),le&&(re?t.texStorage2D(i.TEXTURE_2D,1,$,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,$,Y.width,Y.height,0,ce,D,null));else if(E.isDataTexture)if(he.length>0){re&&le&&t.texStorage2D(i.TEXTURE_2D,Ye,$,he[0].width,he[0].height);for(let se=0,Ie=he.length;se<Ie;se++)j=he[se],re?Pe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,j.width,j.height,ce,D,j.data):t.texImage2D(i.TEXTURE_2D,se,$,j.width,j.height,0,ce,D,j.data);E.generateMipmaps=!1}else re?(le&&t.texStorage2D(i.TEXTURE_2D,Ye,$,Y.width,Y.height),Pe&&fn(E,Y,ce,D)):t.texImage2D(i.TEXTURE_2D,0,$,Y.width,Y.height,0,ce,D,Y.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,$,he[0].width,he[0].height,Y.depth);for(let se=0,Ie=he.length;se<Ie;se++)if(j=he[se],E.format!==Vn)if(ce!==null)if(re){if(Pe)if(E.layerUpdates.size>0){let je=Lf(j.width,j.height,E.format,E.type);for(let be of E.layerUpdates){let bt=j.data.subarray(be*je/j.data.BYTES_PER_ELEMENT,(be+1)*je/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,be,j.width,j.height,1,ce,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,Y.depth,ce,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,$,j.width,j.height,Y.depth,0,j.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,Y.depth,ce,D,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,$,j.width,j.height,Y.depth,0,ce,D,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{re&&le&&t.texStorage2D(i.TEXTURE_2D,Ye,$,he[0].width,he[0].height);for(let se=0,Ie=he.length;se<Ie;se++)j=he[se],E.format!==Vn?ce!==null?re?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,j.width,j.height,ce,j.data):t.compressedTexImage2D(i.TEXTURE_2D,se,$,j.width,j.height,0,j.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Pe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,j.width,j.height,ce,D,j.data):t.texImage2D(i.TEXTURE_2D,se,$,j.width,j.height,0,ce,D,j.data)}else if(E.isDataArrayTexture)if(re){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,$,Y.width,Y.height,Y.depth),Pe)if(E.layerUpdates.size>0){let se=Lf(Y.width,Y.height,E.format,E.type);for(let Ie of E.layerUpdates){let je=Y.data.subarray(Ie*se/Y.data.BYTES_PER_ELEMENT,(Ie+1)*se/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,Y.width,Y.height,1,ce,D,je)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ce,D,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Y.width,Y.height,Y.depth,0,ce,D,Y.data);else if(E.isData3DTexture)re?(le&&t.texStorage3D(i.TEXTURE_3D,Ye,$,Y.width,Y.height,Y.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ce,D,Y.data)):t.texImage3D(i.TEXTURE_3D,0,$,Y.width,Y.height,Y.depth,0,ce,D,Y.data);else if(E.isFramebufferTexture){if(le)if(re)t.texStorage2D(i.TEXTURE_2D,Ye,$,Y.width,Y.height);else{let se=Y.width,Ie=Y.height;for(let je=0;je<Ye;je++)t.texImage2D(i.TEXTURE_2D,je,$,se,Ie,0,ce,D,null),se>>=1,Ie>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Y.parentNode!==se){se.appendChild(Y),u.add(E),se.onpaint=Ie=>{let je=Ie.changedElements;for(let be of u)je.includes(be.image)&&(be.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Y);else{let je=i.RGBA,be=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,be,bt,Y)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(re&&le){let se=Ve(he[0]);t.texStorage2D(i.TEXTURE_2D,Ye,$,se.width,se.height)}for(let se=0,Ie=he.length;se<Ie;se++)j=he[se],re?Pe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ce,D,j):t.texImage2D(i.TEXTURE_2D,se,$,ce,D,j);E.generateMipmaps=!1}else if(re){if(le){let se=Ve(Y);t.texStorage2D(i.TEXTURE_2D,Ye,$,se.width,se.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,D,Y)}else t.texImage2D(i.TEXTURE_2D,0,$,ce,D,Y);v(E)&&E.mipmapsAutoUpdate===!0&&_(ie),de.__version=oe.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Gn(I,E,z){if(E.image.length!==6)return;let ie=St(I,E),Z=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let oe=n.get(Z);if(Z.version!==oe.__version||ie===!0){t.activeTexture(i.TEXTURE0+z);let de=Je.getPrimaries(Je.workingColorSpace),K=E.colorSpace===Ms?null:Je.getPrimaries(E.colorSpace),Y=E.colorSpace===Ms||de===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ce=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,$=[];for(let be=0;be<6;be++)!ce&&!D?$[be]=b(E.image[be],!0,s.maxCubemapSize):$[be]=D?E.image[be].image:E.image[be],$[be]=Fe(E,$[be]);let j=$[0],he=r.convert(E.format,E.colorSpace),re=r.convert(E.type),le=w(E.internalFormat,he,re,E.normalized,E.colorSpace),Pe=E.isVideoTexture!==!0,Ye=oe.__version===void 0||ie===!0,se=Z.dataReady,Ie=M(E,j);lt(i.TEXTURE_CUBE_MAP,E);let je;if(E.isDepthTexture){if(le=y(E.format===Ss,E.type),Ye)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,j.width,j.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,le,j.width,j.height,0,he,re,null)}else if(ce){Pe&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,le,j.width,j.height);for(let be=0;be<6;be++){je=$[be].mipmaps;for(let bt=0;bt<je.length;bt++){let ln=je[bt];E.format!==Vn?he!==null?Pe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,bt,0,0,ln.width,ln.height,he,ln.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,bt,le,ln.width,ln.height,0,ln.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,bt,0,0,ln.width,ln.height,he,re,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,bt,le,ln.width,ln.height,0,he,re,ln.data)}}}else{if(je=E.mipmaps,Pe&&Ye){je.length>0&&Ie++;let be=Ve($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,le,be.width,be.height)}for(let be=0;be<6;be++)if(D){Pe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,$[be].width,$[be].height,he,re,$[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,le,$[be].width,$[be].height,0,he,re,$[be].data);for(let bt=0;bt<je.length;bt++){let Is=je[bt].image[be].image;Pe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,bt+1,0,0,Is.width,Is.height,he,re,Is.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,bt+1,le,Is.width,Is.height,0,he,re,Is.data)}}else{Pe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,he,re,$[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,le,he,re,$[be]);for(let bt=0;bt<je.length;bt++){let ln=je[bt];Pe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,bt+1,0,0,he,re,ln.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,bt+1,le,he,re,ln.image[be])}}}v(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),oe.__version=Z.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function kt(I,E,z,ie,Z,oe){let de=r.convert(z.format,z.colorSpace),K=r.convert(z.type),Y=w(z.internalFormat,de,K,z.normalized,z.colorSpace),ce=n.get(E),D=n.get(z);if(D.__renderTarget=E,!ce.__hasExternalTextures){let $=Math.max(1,E.width>>oe),j=Math.max(1,E.height>>oe);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,oe,Y,$,j,E.depth,0,de,K,null):t.texImage2D(Z,oe,Y,$,j,0,de,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),me(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Z,D.__webglTexture,0,Lt(E)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,Z,D.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ki(I,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ie=E.depthTexture,Z=ie&&ie.isDepthTexture?ie.type:null,oe=y(E.stencilBuffer,Z),de=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(E),oe,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(E),oe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,oe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,I)}else{let ie=E.textures;for(let Z=0;Z<ie.length;Z++){let oe=ie[Z],de=r.convert(oe.format,oe.colorSpace),K=r.convert(oe.type),Y=w(oe.internalFormat,de,K,oe.normalized,oe.colorSpace);me(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(E),Y,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(E),Y,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Y,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function on(I,E,z){let ie=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(E.depthTexture);Z.__renderTarget=E;let oe=ie?E.depthTexture.image[0]:E.depthTexture.image;(!Z.__webglTexture||oe.width!==E.width||oe.height!==E.height)&&(oe.width=E.width,oe.height=E.height,E.depthTexture.needsUpdate=!0),ie?ge(E.depthTexture,0):fe(E.depthTexture,0);let de=Z.__webglTexture,K=Lt(E),Y=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ce=E.depthTexture.format===Ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===fs)me(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Y,de,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Y,de,0);else if(E.depthTexture.format===Ss)me(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Y,de,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ce,Y,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oi(I){let E=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ie){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ie.removeEventListener("dispose",Z)};ie.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=ie}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let ie=0;ie<6;ie++)on(E.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?on(E.__webglFramebuffer[0],I,0):on(E.__webglFramebuffer,I,0);else if(z){E.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ie]),E.__webglDepthbuffer[ie]===void 0)E.__webglDepthbuffer[ie]=i.createRenderbuffer(),ki(E.__webglDepthbuffer[ie],I,!1);else{let Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,oe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ki(E.__webglDepthbuffer,I,!1);else{let Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function li(I,E,z){let ie=n.get(I);E!==void 0&&kt(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&oi(I)}function ci(I){let E=I.texture,z=n.get(I),ie=n.get(E);I.addEventListener("dispose",P),C(I);let Z=I.textures,oe=I.isWebGLCubeRenderTarget===!0,de=Z.length>1;if(de||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=E.version,a.memory.textures++),oe){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let Y=0;Y<E.mipmaps.length;Y++)z.__webglFramebuffer[K][Y]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(de)for(let K=0,Y=Z.length;K<Y;K++){let ce=n.get(Z[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&me(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){let Y=Z[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let ce=r.convert(Y.format,Y.colorSpace),D=r.convert(Y.type),$=w(Y.internalFormat,ce,D,Y.normalized,Y.colorSpace,I.isXRRenderTarget===!0),j=Lt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,$,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ki(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),lt(i.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)kt(z.__webglFramebuffer[K][Y],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Y);else kt(z.__webglFramebuffer[K],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);v(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(de){for(let K=0,Y=Z.length;K<Y;K++){let ce=Z[K],D=n.get(ce),$=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,D.__webglTexture),lt($,ce),kt(z.__webglFramebuffer,I,ce,i.COLOR_ATTACHMENT0+K,$,0),v(ce)&&_($)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),lt(K,E),E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)kt(z.__webglFramebuffer[Y],I,E,i.COLOR_ATTACHMENT0,K,Y);else kt(z.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,K,0);v(E)?_(K):E.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&oi(I)}function F(I){let E=I.textures;for(let z=0,ie=E.length;z<ie;z++){let Z=E[z];if(v(Z)&&Z.mipmapsAutoUpdate===!0){let oe=S(I),de=n.get(Z).__webglTexture;t.bindTexture(oe,de),_(oe),t.unbindTexture()}}}let hi=[];function It(I){if(I.samples>0){if(me(I)===!1){let E=I.textures,z=I.width,ie=I.height,Z=i.COLOR_BUFFER_BIT,oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(I),K=E.length>1;if(K)for(let ce=0;ce<E.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<E.length;ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let D=n.get(E[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,z,ie,0,0,z,ie,Z,i.NEAREST),l===!0&&(hi.length=0,hi.push(i.COLOR_ATTACHMENT0+ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&hi.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,hi))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<E.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);let D=n.get(E[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Lt(I){return Math.min(s.maxSamples,I.samples)}function me(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Qt(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Fe(I,E){let z=I.colorSpace,ie=I.format,Z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==pn&&z!==Ms&&(Je.getTransfer(z)===pt?(ie!==Vn||Z!==Xn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",z)),E}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=Me,this.setTexture2D=fe,this.setTexture2DArray=ve,this.setTexture3D=Ne,this.setTextureCube=ge,this.rebindTextures=li,this.setupRenderTarget=ci,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=oi,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=me,this.dispose=U}function OS(i,e){function t(n,s=Ms){let r,a=Je.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===Ea)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===xf)return i.ALPHA;if(n===yf)return i.RGB;if(n===Vn)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===Xo||n===jo||n===Ko||n===Yo)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===zc||n===Gc||n===Hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Wc||n===qc||n===Xc||n===jc||n===Jo||n===Kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Wc)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===Kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===Jc||n===$c||n===Zc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ih)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ah)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ch||n===hh||n===uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ch)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fh||n===dh||n===$o||n===ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GS=`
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

}`,Hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new No(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:zS,fragmentShader:GS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vf=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Hf,m={},b=t.getContextAttributes(),v=null,_=null,S=[],w=[],y=new Le,M=null,C=null,A=new Yt;A.viewport=new yt;let R=new Yt;R.viewport=new yt;let P=[A,R],N=new Cc,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=S[J];return fe===void 0&&(fe=new fa,S[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=S[J];return fe===void 0&&(fe=new fa,S[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=S[J];return fe===void 0&&(fe=new fa,S[J]=fe),fe.getHandSpace()};function V(J){let fe=w.indexOf(J.inputSource);if(fe===-1)return;let ve=S[fe];ve!==void 0&&(ve.update(J.inputSource,J.frame,c||a),ve.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ne);for(let J=0;J<S.length;J++){let fe=w[J];fe!==null&&(w[J]=null,S[J].disconnect(fe))}L=null,U=null,g.reset();for(let J in m)delete m[J];if(e.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ne=null,ge=null;b.depth&&(ge=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=b.stencil?Ss:fs,Ne=b.stencil?Ar:gi);let He={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new mn(f.textureWidth,f.textureHeight,{format:Vn,type:Xn,depthTexture:new gs(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new mn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(J){for(let fe=0;fe<J.removed.length;fe++){let ve=J.removed[fe],Ne=w.indexOf(ve);Ne>=0&&(w[Ne]=null,S[Ne].disconnect(ve))}for(let fe=0;fe<J.added.length;fe++){let ve=J.added[fe],Ne=w.indexOf(ve);if(Ne===-1){for(let He=0;He<S.length;He++)if(He>=w.length){w.push(ve),Ne=He;break}else if(w[He]===null){w[He]=ve,Ne=He;break}if(Ne===-1)break}let ge=S[Ne];ge&&ge.connect(ve)}}function X(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let fe=J.near,ve=J.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),N.near=R.near=A.near=fe,N.far=R.far=A.far=ve,(L!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,U=N.far),N.layers.mask=J.layers.mask|6,A.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;let Ne=J.parent,ge=N.cameras;X(N,Ne);for(let He=0;He<ge.length;He++)X(ge[He],Ne);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,N,Ne)};function Q(J,fe,ve){ve===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(ve.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=xr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return m[J]};let te=null;function Me(J,fe){if(h=fe.getViewerPose(c||a),p=fe,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ne=!1;ve.length!==N.cameras.length&&(N.cameras.length=0,Ne=!0);for(let ke=0;ke<ve.length;ke++){let lt=ve[ke],St=null;if(d!==null)St=d.getViewport(lt);else{let fn=u.getViewSubImage(f,lt);St=fn.viewport,ke===0&&(e.setRenderTargetTextures(_,fn.colorTexture,fn.depthStencilTexture),e.setRenderTarget(_))}let tt=P[ke];tt===void 0&&(tt=new Yt,tt.layers.enable(ke),tt.viewport=new yt,P[ke]=tt),tt.matrix.fromArray(lt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(lt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(St.x,St.y,St.width,St.height),ke===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ne===!0&&N.cameras.push(tt)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ke=u.getDepthInformation(ve[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ke=0;ke<ve.length;ke++){let lt=ve[ke].camera;if(lt){let St=m[lt];St||(St=new No,m[lt]=St);let tt=u.getCameraImage(lt);St.sourceTexture=tt}}}}for(let ve=0;ve<S.length;ve++){let Ne=w[ve],ge=S[ve];Ne!==null&&ge!==void 0&&ge.update(Ne,fe,c||a)}te&&te(J,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let ze=new Fg;ze.setAnimationLoop(Me),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},HS=new Se,jg=new Ge;jg.set(-1,0,0,0,1,0,0,0,1);function VS(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Bf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,v,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Wt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Wt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),v=b.envMap,_=b.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(HS.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(jg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function WS(i,e,t,n){let s={},r={};function a(b,v){let _=v.program;n.uniformBlockBinding(b,_,s[b.id])}function o(b,v){let _=s[b.id];_===void 0&&(p(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",g));let S=v.program;n.updateUBOMapping(b,S);let w=e.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let v=i.createBuffer(),_=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(b){let v=s[b.id],_=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,y=_.length;w<y;w++){let M=_[w];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],w,C,S);else h(M,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,v,_,S){if(f(b,v,_,S)===!0){let w=b.__offset,y=b.value;if(Array.isArray(y)){let M=0;for(let C=0;C<y.length;C++){let A=y[C],R=x(A,!0);u(A,b.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function u(b,v,_){typeof b=="number"||typeof b=="boolean"?v[_]=b:b.isMatrix3?(v[_]=b.elements[0],v[_+1]=b.elements[1],v[_+2]=b.elements[2],v[_+3]=0,v[_+4]=b.elements[3],v[_+5]=b.elements[4],v[_+6]=b.elements[5],v[_+7]=0,v[_+8]=b.elements[6],v[_+9]=b.elements[7],v[_+10]=b.elements[8],v[_+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-_),_):b.toArray(v,_)}function f(b,v,_,S){let w=b.value,y=v+"_"+_;if(Array.isArray(w)){S[y]===void 0&&(S[y]=[]);let M=S[y],C=!1;for(let A=0;A<w.length;A++)d(w[A],M,A)===!0&&(C=!0);return C}return d(w,S,y)}function d(b,v,_){if(v[_]===void 0)return typeof b=="number"||typeof b=="boolean"?v[_]=b:ArrayBuffer.isView(b)?v[_]=b.slice():v[_]=b.clone(),!0;{let S=v[_];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return v[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function p(b){let v=b.uniforms,_=0,S=16;for(let y=0,M=v.length;y<M;y++){let C=Array.isArray(v[y])?v[y]:[v[y]];for(let A=0,R=C.length;A<R;A++){let P=C[A],N=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(v[y])||Array.isArray(P.value),U=_;for(let W=0,ne=N.length;W<ne;W++){let X=N[W],Q=x(X,L),te=_%S,Me=te%Q.boundary,ze=te+Me;_+=Me,ze!==0&&S-ze<Q.storage&&(_+=S-ze),W===0&&(U=_),_+=Q.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((_-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let w=_%S;return w>0&&(_+=S-w),b.__size=_,b.__cache={},this}function x(b,v){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){let v=b.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var qS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function XS(){return ji===null&&(ji=new us(qS,16,16,Xs,ii),ji.name="DFG_LUT",ji.minFilter=en,ji.magFilter=en,ji.wrapS=fi,ji.wrapT=fi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var vh=class{constructor(e={}){let{canvas:t=cg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Uc,Fc,qo]),m=new Set([Xn,gi,Ea,Ar,Dc,Nc]),b=new Uint32Array(4),v=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,w=null,y=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,P=null,N=null,L=null,U=null;this._outputColorSpace=Et;let V=0,W=0,ne=null,X=-1,Q=null,te=new yt,Me=new yt,ze=null,J=new Ae(0),fe=0,ve=t.width,Ne=t.height,ge=1,He=null,Ot=null,ke=new yt(0,0,ve,Ne),lt=new yt(0,0,ve,Ne),St=!1,tt=new Ai,fn=new Po,Zt=!1,Gn=!1,kt=new Se,ki=new B,on=new yt,oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},li=!1;function ci(){return ne===null?ge:1}let F=n;function hi(T,k){return t.getContext(T,k)}let It,Lt,me,Qt,Fe,Ve,I,E,z,ie,Z,oe,de,K,Y,ce,D,$,j,he,re,le,Pe;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",be,!1),F===null){let k="webgl2";if(F=hi(k,T),F===null)throw hi(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(T){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ue("WebGLRenderer: "+T.message),T}function Ye(){It=new i1(F),It.init(),re=new OS(F,It),Lt=new Xv(F,It,e,re),me=new FS(F,It),Lt.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),N=F.createFramebuffer(),L=F.createFramebuffer(),U=F.createFramebuffer(),Qt=new a1(F),Fe=new MS,Ve=new US(F,It,me,Fe,Lt,re,Qt),I=new n1(A),E=new ly(F),le=new Wv(F,E),z=new s1(F,E,Qt,le),ie=new l1(F,z,E,le,Qt),$=new o1(F,Lt,Ve),Y=new jv(Fe),Z=new SS(A,I,It,Lt,le,Y),oe=new VS(A,Fe),de=new ES,K=new PS(It),D=new Vv(A,I,me,ie,p,l),ce=new kS(A,ie,Lt),Pe=new WS(F,Qt,Lt,me),j=new qv(F,It,Qt),he=new r1(F,It,Qt),Qt.programs=Z.programs,A.capabilities=Lt,A.extensions=It,A.properties=Fe,A.renderLists=de,A.shadowMap=ce,A.state=me,A.info=Qt}x!==Xn&&(C=new h1(x,t.width,t.height,o,s,r));let se=new Vf(A,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=It.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=It.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(ve,Ne,!1))},this.getSize=function(T){return T.set(ve,Ne)},this.setSize=function(T,k,q=!0){if(se.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=T,Ne=k,t.width=Math.floor(T*ge),t.height=Math.floor(k*ge),q===!0&&(t.style.width=T+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(ve*ge,Ne*ge).floor()},this.setDrawingBufferSize=function(T,k,q){ve=T,Ne=k,ge=q,t.width=Math.floor(T*q),t.height=Math.floor(k*q),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===Xn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(ke)},this.setViewport=function(T,k,q,O){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,k,q,O),me.viewport(te.copy(ke).multiplyScalar(ci()).round())},this.getScissor=function(T){return T.copy(lt)},this.setScissor=function(T,k,q,O){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,k,q,O),me.scissor(Me.copy(lt).multiplyScalar(ci()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(T){me.setScissorTest(St=T)},this.setOpaqueSort=function(T){He=T},this.setTransparentSort=function(T){Ot=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,q=!0){let O=0;if(T){let G=!1;if(ne!==null){let pe=ne.texture.format;G=g.has(pe)}if(G){let pe=ne.texture.type,we=m.has(pe),ue=D.getClearColor(),_e=D.getClearAlpha(),Re=ue.r,We=ue.g,nt=ue.b;we?(b[0]=Re,b[1]=We,b[2]=nt,b[3]=_e,F.clearBufferuiv(F.COLOR,0,b)):(v[0]=Re,v[1]=We,v[2]=nt,v[3]=_e,F.clearBufferiv(F.COLOR,0,v))}else O|=F.COLOR_BUFFER_BIT}k&&(O|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(O|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&F.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",be,!1),D.dispose(),de.dispose(),K.dispose(),Ve.dispose(),Fe.dispose(),I.dispose(),ie.dispose(),z.dispose(),le.dispose(),Pe.dispose(),Z.dispose(),se.dispose(),se.removeEventListener("sessionstart",Cp),se.removeEventListener("sessionend",Bp),or.stop()};function Ie(T){T.preventDefault(),Mo("WebGLRenderer: Context Lost."),R=!0}function je(){Mo("WebGLRenderer: Context Restored."),R=!1;let T=Qt.autoReset,k=ce.enabled,q=ce.autoUpdate,O=ce.needsUpdate,G=ce.type;Ye(),Qt.autoReset=T,ce.enabled=k,ce.autoUpdate=q,ce.needsUpdate=O,ce.type=G}function be(T){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function bt(T){let k=T.target;k.removeEventListener("dispose",bt),ln(k)}function ln(T){Is(T),Fe.remove(T)}function Is(T){let k=Fe.get(T).programs;k!==void 0&&(k.forEach(function(q){Z.releaseProgram(q)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,q,O,G,pe){k===null&&(k=oi);let we=G.isMesh&&G.matrixWorld.determinantAffine()<0,ue=Kb(T,k,q,O,G);me.setMaterial(O,we);let _e=q.index,Re=1;if(O.wireframe===!0){if(_e=z.getWireframeAttribute(q),_e===void 0)return;Re=2}let We=q.drawRange,nt=q.attributes.position,Ee=We.start*Re,it=(We.start+We.count)*Re;pe!==null&&(Ee=Math.max(Ee,pe.start*Re),it=Math.min(it,(pe.start+pe.count)*Re)),_e!==null?(Ee=Math.max(Ee,0),it=Math.min(it,_e.count)):nt!=null&&(Ee=Math.max(Ee,0),it=Math.min(it,nt.count));let jt=it-Ee;if(jt<0||jt===1/0)return;le.setup(G,O,ue,q,_e);let Rt,Mt=j;if(_e!==null&&(Rt=E.get(_e),Mt=he,Mt.setIndex(Rt)),G.isMesh)O.wireframe===!0?(me.setLineWidth(O.wireframeLinewidth*ci()),Mt.setMode(F.LINES)):Mt.setMode(F.TRIANGLES);else if(G.isLine){let yn=O.linewidth;yn===void 0&&(yn=1),me.setLineWidth(yn*ci()),G.isLineSegments?Mt.setMode(F.LINES):G.isLineLoop?Mt.setMode(F.LINE_LOOP):Mt.setMode(F.LINE_STRIP)}else G.isPoints?Mt.setMode(F.POINTS):G.isSprite&&Mt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Mt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let yn=G._multiDrawStarts,Te=G._multiDrawCounts,Bn=G._multiDrawCount,ut=_e?E.get(_e).bytesPerElement:1,lr=Fe.get(O).currentProgram.getUniforms();for(let _n=0;_n<Bn;_n++)lr.setValue(F,"_gl_DrawID",_n),Mt.render(yn[_n]/ut,Te[_n])}else if(G.isInstancedMesh)Mt.renderInstances(Ee,jt,G.count);else if(q.isInstancedBufferGeometry){let yn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,yn);Mt.renderInstances(Ee,jt,Te)}else Mt.render(Ee,jt)};function Rp(T,k,q,O){P!==null&&T.isNodeMaterial&&P.setObject(O,T),Zt===!0&&Y.setState(T,q,!1),T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=Wt,T.needsUpdate=!0,co(T,k,O),T.side=ni,T.needsUpdate=!0,co(T,k,O),T.side=sn):co(T,k,O)}this.compile=function(T,k,q=null){q===null&&(q=T),P!==null&&P.renderStart(T,k,q),w=K.get(q),w.init(k),M.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),Gn=this.localClippingEnabled,Zt=Y.init(this.clippingPlanes,Gn),Zt===!0&&Y.setGlobalState(this.clippingPlanes,k),P!==null&&ce.render(w.state.shadowsArray,q,k);let O=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pe=G.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){let ue=pe[we];Rp(ue,q,k,G),O.add(ue)}else Rp(pe,q,k,G),O.add(pe)}),w=M.pop(),P!==null&&P.renderEnd(),O},this.compileAsync=function(T,k,q=null){let O=this.compile(T,k,q);return new Promise(G=>{function pe(){if(O.forEach(function(we){let _e=Fe.get(we).currentProgram;(_e===void 0||_e.isReady())&&O.delete(we)}),O.size===0){G(T);return}setTimeout(pe,10)}It.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let cu=null;function Xb(T){cu&&cu(T)}function Cp(){or.stop()}function Bp(){or.start()}let or=new Fg;or.setAnimationLoop(Xb),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(T){cu=T,se.setAnimationLoop(T),T===null?or.stop():or.start()},se.addEventListener("sessionstart",Cp),se.addEventListener("sessionend",Bp),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(T,k);let q=se.enabled===!0&&se.isPresenting===!0,O=C!==null&&(ne===null||q)&&C.begin(A,ne);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(k),k=se.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,ne),w=K.get(T,M.length),w.init(k),w.state.textureUnits=Ve.getTextureUnits(),M.push(w),kt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?fn.setFromArrayCamera(k):tt.setFromProjectionMatrix(kt,di,k.reversedDepth),Gn=this.localClippingEnabled,Zt=Y.init(this.clippingPlanes,Gn),S=de.get(T,y.length),S.init(),y.push(S),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let we=A.xr.getDepthSensingMesh();we!==null&&hu(we,k,-1/0,A.sortObjects)}hu(T,k,0,A.sortObjects),S.finish(),P!==null&&P.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(He,Ot),li=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,li&&D.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&Y.beginShadows();let G=w.state.shadowsArray;if(ce.render(G,T,k),Zt===!0&&Y.endShadows(),(O&&C.hasRenderPass())===!1){let we=S.opaque,ue=S.transmissive;if(w.setupLights(),k.isArrayCamera){let _e=k.cameras;if(ue.length>0)for(let Re=0,We=_e.length;Re<We;Re++){let nt=_e[Re];Ip(we,ue,T,nt)}li&&D.render(T);for(let Re=0,We=_e.length;Re<We;Re++){let nt=_e[Re];Pp(S,T,nt,nt.viewport)}}else ue.length>0&&Ip(we,ue,T,k),li&&D.render(T),Pp(S,T,k)}ne!==null&&W===0&&(Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne)),O&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),le.resetDefaultState(),X=-1,Q=null,M.pop(),M.length>0?(w=M[M.length-1],Ve.setTextureUnits(w.state.textureUnits),Zt===!0&&Y.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,P!==null&&P.renderEnd()};function hu(T,k,q,O){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let we=k.isArrayCamera?fn:tt;if(!T.frustumCulled||T.intersectsFrustum(we)){O&&on.setFromMatrixPosition(T.matrixWorld).applyMatrix4(kt);let ue=ie.update(T),_e=T.material;_e.visible&&S.push(T,ue,_e,q,on.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let we=k.isArrayCamera?fn:tt;if(!T.frustumCulled||T.intersectsFrustum(we)){let ue=ie.update(T),_e=T.material;if(O&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),on.copy(T.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),on.copy(ue.boundingSphere.center)),on.applyMatrix4(T.matrixWorld).applyMatrix4(kt)),Array.isArray(_e)){let Re=ue.groups;for(let We=0,nt=Re.length;We<nt;We++){let Ee=Re[We],it=_e[Ee.materialIndex];it&&it.visible&&S.push(T,ue,it,q,on.z,Ee,k)}}else _e.visible&&S.push(T,ue,_e,q,on.z,null,k)}}}let pe=T.children;for(let we=0,ue=pe.length;we<ue;we++)hu(pe[we],k,q,O)}function Pp(T,k,q,O){let{opaque:G,transmissive:pe,transparent:we}=T;w.setupLightsView(q),Zt===!0&&Y.setGlobalState(A.clippingPlanes,q),O&&me.viewport(te.copy(O)),G.length>0&&Cl(G,k,q),pe.length>0&&Cl(pe,k,q),we.length>0&&Cl(we,k,q),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ip(T,k,q,O){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){let Ee=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new mn(1,1,{generateMipmaps:!0,type:Ee?ii:Xn,minFilter:mi,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Je.workingColorSpace})}let pe=w.state.transmissionRenderTarget[O.id],we=O.viewport||te;pe.setSize(we.z*A.transmissionResolutionScale,we.w*A.transmissionResolutionScale);let ue=A.getRenderTarget(),_e=A.getActiveCubeFace(),Re=A.getActiveMipmapLevel();A.setRenderTarget(pe),A.getClearColor(J),fe=A.getClearAlpha(),fe<1&&A.setClearColor(16777215,.5),A.clear(),li&&D.render(q);let We=A.toneMapping;A.toneMapping=pi;let nt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),Zt===!0&&Y.setGlobalState(A.clippingPlanes,O),Cl(T,q,O),Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let it=0,jt=k.length;it<jt;it++){let Rt=k[it],{object:Mt,geometry:yn,material:Te,group:Bn}=Rt;if(Te.side===sn&&Mt.layers.test(O.layers)){let ut=Te.side;Te.side=Wt,Te.needsUpdate=!0,Lp(Mt,q,O,yn,Te,Bn),Te.side=ut,Te.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe))}A.setRenderTarget(ue,_e,Re),A.setClearColor(J,fe),nt!==void 0&&(O.viewport=nt),A.toneMapping=We}function Cl(T,k,q){let O=k.isScene===!0?k.overrideMaterial:null;for(let G=0,pe=T.length;G<pe;G++){let we=T[G],{object:ue,geometry:_e,group:Re}=we,We=we.material;We.allowOverride===!0&&O!==null&&(We=O),ue.layers.test(q.layers)&&Lp(ue,k,q,_e,We,Re)}}function Lp(T,k,q,O,G,pe){P!==null&&G.isNodeMaterial&&P.setObject(T,G),T.onBeforeRender(A,k,q,O,G,pe),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(A,k,q,O,T,pe),G.transparent===!0&&G.side===sn&&G.forceSinglePass===!1?(G.side=Wt,G.needsUpdate=!0,A.renderBufferDirect(q,k,O,G,T,pe),G.side=ni,G.needsUpdate=!0,A.renderBufferDirect(q,k,O,G,T,pe),G.side=sn):A.renderBufferDirect(q,k,O,G,T,pe),T.onAfterRender(A,k,q,O,G,pe)}function Dp(T){let k=0;for(let q of T)q.texture!==null&&k++;return k}function co(T,k,q){k.isScene!==!0&&(k=oi);let O=Fe.get(T),G=w.state.lights,pe=w.state.shadowsArray,we=G.state.version,ue=Z.getParameters(T,G.state,pe,k,q,w.state.lightProbeGridArray),_e=Z.getProgramCacheKey(ue),Re=O.programs;O.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,O.fog=k.fog;let We=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;O.envMap=I.get(T.envMap||O.environment,We),O.envMapRotation=O.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Re===void 0&&(T.addEventListener("dispose",bt),Re=new Map,O.programs=Re,O.programVariants=new Map);let nt=Re.get(_e);if(nt!==void 0){if(O.currentProgram===nt&&O.lightsStateVersion===we)return kp(T,ue),nt}else ue.uniforms=Z.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,q,ue),T.onBeforeCompile(ue,A),nt=Z.acquireProgram(ue,_e),Re.set(_e,nt),O.uniforms=ue.uniforms;let Ee=O.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=Y.uniform),kp(T,ue),O.needsLights=Jb(T),O.lightsStateVersion=we,O.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.lightProbe.value=G.state.probe,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),O.numLightProbeGrids=Dp(w.state.lightProbeGridArray),O.currentProgram=nt,O.uniformsList=null,nt}function jb(T,k,q,O,G){let pe=Fe.get(T),we=pe.currentProgram.id+","+O+","+G,ue=pe.programVariants.get(we);return ue===void 0?(ue=co(T,k,q),pe.programVariants.set(we,ue)):(pe.currentProgram=ue,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=G),ue}function Np(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Aa.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function kp(T,k){let q=Fe.get(T);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Kb(T,k,q,O,G){k.isScene!==!0&&(k=oi),Ve.resetTextureUnits();let pe=k.fog,we=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?k.environment:null,ue=ne===null?A.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Je.workingColorSpace,_e=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Re=I.get(O.envMap||we,_e),We=O.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,nt=!!q.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ee=!!q.morphAttributes.position,it=!!q.morphAttributes.normal,jt=!!q.morphAttributes.color,Rt=pi;O.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Rt=A.toneMapping);let Mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yn=Mt!==void 0?Mt.length:0,Te=Fe.get(O),Bn=w.state.lights;if(Zt===!0&&(Gn===!0||T!==Q)){let Ft=T===Q&&O.id===X;Y.setState(O,T,Ft)}let ut=!1,lr=!1;O.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Bn.state.version||G.isBatchedMesh&&Te.batching===!1||!G.isBatchedMesh&&Te.batching===!0||G.isBatchedMesh&&Te.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Te.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Te.instancing===!1||!G.isInstancedMesh&&Te.instancing===!0||G.isSkinnedMesh&&Te.skinning===!1||!G.isSkinnedMesh&&Te.skinning===!0||G.isInstancedMesh&&Te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Te.instancingMorph===!1&&G.morphTexture!==null||Te.envMap!==Re||O.fog===!0&&Te.fog!==pe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Y.numPlanes||Te.numIntersection!==Y.numIntersection)||Te.vertexAlphas!==We||Te.vertexTangents!==nt||Te.morphTargets!==Ee||Te.morphNormals!==it||Te.morphColors!==jt||Te.morphTargetsCount!==yn||Te.numLightProbeGrids!==Dp(w.state.lightProbeGridArray)?ut=!0:(Te.outputColorSpace!==ue||Te.toneMapping!==Rt)&&(lr=!0):(ut=!0,Te.__version=O.version);let _n=Te.currentProgram;(ut===!0||lr===!0)&&(_n=lr===!0?jb(O,k,G,ue,Rt):co(O,k,G),P&&O.isNodeMaterial&&P.onUpdateProgram(O,_n,Te));let Bl=!1,Ls=!1,cr=!1,ct=_n.getUniforms(),dn=Te.uniforms;if(me.useProgram(_n.program)&&(Bl=!0,Ls=!0,cr=!0),O.id!==X&&(X=O.id,Ls=!0),Bl||Q!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ct.setValue(F,"projectionMatrix",T.projectionMatrix),ct.setValue(F,"viewMatrix",T.matrixWorldInverse);let cn=ct.map.cameraPosition;cn!==void 0&&cn.setValue(F,ki.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&ct.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ct.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ls=!0,cr=!0)}if(Te.needsLights&&(Bn.state.sunShadowMap.length>0&&ct.setValue(F,"sunShadowMap",Bn.state.sunShadowMap,Ve),Bn.state.directionalShadowMap.length>0&&ct.setValue(F,"directionalShadowMap",Bn.state.directionalShadowMap,Ve),Bn.state.spotShadowMap.length>0&&ct.setValue(F,"spotShadowMap",Bn.state.spotShadowMap,Ve),Bn.state.pointShadowMap.length>0&&ct.setValue(F,"pointShadowMap",Bn.state.pointShadowMap,Ve)),G.isSkinnedMesh){ct.setOptional(F,G,"bindMatrix"),ct.setOptional(F,G,"bindMatrixInverse");let Ft=G.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),ct.setValue(F,"boneTexture",Ft.boneTexture,Ve))}G.isBatchedMesh&&(ct.setOptional(F,G,"batchingTexture"),ct.setValue(F,"batchingTexture",G._matricesTexture,Ve),ct.setOptional(F,G,"batchingIdTexture"),ct.setValue(F,"batchingIdTexture",G._indirectTexture,Ve),ct.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&ct.setValue(F,"batchingColorTexture",G._colorsTexture,Ve));let Mi=q.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&$.update(G,q,_n),(Ls||Te.receiveShadow!==G.receiveShadow)&&(Te.receiveShadow=G.receiveShadow,ct.setValue(F,"receiveShadow",G.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&k.environment!==null&&(dn.envMapIntensity.value=k.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=XS()),Ls){if(ct.setValue(F,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&Yb(dn,cr),pe&&O.fog===!0&&oe.refreshFogUniforms(dn,pe),oe.refreshMaterialUniforms(dn,O,ge,Ne,w.state.transmissionRenderTarget[T.id]),Te.needsLights&&Te.numLightProbeGrids>0){let Ft=_,cn=0;for(let is of w.state.lightProbeGridArray)is.texture!==null&&(Ft.textures[cn]=is.texture,Ft.min[cn]=is.boundingBox.min,Ft.max[cn]=is.boundingBox.max,Ft.resolution[cn]=is.resolution,cn++);for(let is in Ft)Ft[is].length=cn;dn.probesSH.value=Ft.textures,dn.probesMin.value=Ft.min,dn.probesMax.value=Ft.max,dn.probesResolution.value=Ft.resolution}Aa.upload(F,Np(Te),dn,Ve)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Aa.upload(F,Np(Te),dn,Ve),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ct.setValue(F,"center",G.center),ct.setValue(F,"modelViewMatrix",G.modelViewMatrix),ct.setValue(F,"normalMatrix",G.normalMatrix),ct.setValue(F,"modelMatrix",G.matrixWorld),O.uniformsGroups!==void 0){let Ft=O.uniformsGroups;for(let cn=0,is=Ft.length;cn<is;cn++){let Up=Ft[cn];Pe.update(Up,_n),Pe.bind(Up,_n)}}return _n}function Yb(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Jb(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(T,k,q){let O=Fe.get(T);O.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Fe.get(T.texture).__webglTexture=k,Fe.get(T.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:q,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let q=Fe.get(T);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,q=0){ne=T,V=k,W=q;let O=null,G=!1,pe=!1;if(T){let ue=Fe.get(T);if(ue.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(F.FRAMEBUFFER,ue.__webglFramebuffer),te.copy(T.viewport),Me.copy(T.scissor),ze=T.scissorTest,me.viewport(te),me.scissor(Me),me.setScissorTest(ze),X=-1;return}else if(ue.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(ue.__hasExternalTextures)Ve.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(ue.__boundDepthTexture!==We){if(We!==null&&Fe.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let _e=T.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(pe=!0);let Re=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[k])?O=Re[k][q]:O=Re[k],G=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?O=Fe.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?O=Re[q]:O=Re,te.copy(T.viewport),Me.copy(T.scissor),ze=T.scissorTest}else te.copy(ke).multiplyScalar(ge).floor(),Me.copy(lt).multiplyScalar(ge).floor(),ze=St;if(q!==0&&(O=N),me.bindFramebuffer(F.FRAMEBUFFER,O)&&me.drawBuffers(T,O),me.viewport(te),me.scissor(Me),me.setScissorTest(ze),G){let ue=Fe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue.__webglTexture,q)}else if(pe){let ue=k;for(let _e=0;_e<T.textures.length;_e++){let Re=Fe.get(T.textures[_e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_e,Re.__webglTexture,q,ue)}}else if(T!==null&&q!==0){let ue=Fe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ue.__webglTexture,q)}X=-1};function Fp(T){let k=Fe.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Lt.textureFormatReadable(T.format),k.__typeReadable=Lt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,q,O,G,pe,we,ue=0){if(!(T&&T.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(_e=_e[we],Array.isArray(_e)&&(_e=_e[0])),_e){me.bindFramebuffer(F.FRAMEBUFFER,_e);try{let Re=T.textures[ue],We=Re.format,nt=Re.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let Ee=Fp(Re);if(Ee.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-O&&q>=0&&q<=T.height-G&&F.readPixels(k,q,O,G,re.convert(We),re.convert(nt),pe)}finally{let Re=ne!==null?Fe.get(ne).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(T,k,q,O,G,pe,we,ue=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(_e=_e[we],Array.isArray(_e)&&(_e=_e[0])),_e)if(k>=0&&k<=T.width-O&&q>=0&&q<=T.height-G){me.bindFramebuffer(F.FRAMEBUFFER,_e);let Re=T.textures[ue],We=Re.format,nt=Re.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ue);let Ee=Fp(Re);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(k,q,O,G,re.convert(We),re.convert(nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let jt=ne!==null?Fe.get(ne).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,jt);let Rt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ug(F,Rt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(it),F.deleteSync(Rt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,q=0){let O=Math.pow(2,-q),G=Math.floor(T.image.width*O),pe=Math.floor(T.image.height*O),we=k!==null?k.x:0,ue=k!==null?k.y:0;Ve.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,we,ue,G,pe),me.unbindTexture()},this.copyTextureToTexture=function(T,k,q=null,O=null,G=0,pe=0){let we,ue,_e,Re,We,nt,Ee,it,jt,Rt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(q!==null)we=q.max.x-q.min.x,ue=q.max.y-q.min.y,_e=q.isBox3?q.max.z-q.min.z:1,Re=q.min.x,We=q.min.y,nt=q.isBox3?q.min.z:0;else{let ct=Math.pow(2,-G);we=Math.floor(Rt.width*ct),ue=Math.floor(Rt.height*ct),T.isDataArrayTexture?_e=Rt.depth:T.isData3DTexture?_e=Math.floor(Rt.depth*ct):_e=1,Re=0,We=0,nt=0}O!==null?(Ee=O.x,it=O.y,jt=O.z):(Ee=0,it=0,jt=0);let Mt=re.convert(k.format),yn=re.convert(k.type),Te;k.isData3DTexture?(Ve.setTexture3D(k,0),Te=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ve.setTexture2DArray(k,0),Te=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(k,0),Te=F.TEXTURE_2D),me.activeTexture(F.TEXTURE0),me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),me.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let Bn=me.getParameter(F.UNPACK_ROW_LENGTH),ut=me.getParameter(F.UNPACK_IMAGE_HEIGHT),lr=me.getParameter(F.UNPACK_SKIP_PIXELS),_n=me.getParameter(F.UNPACK_SKIP_ROWS),Bl=me.getParameter(F.UNPACK_SKIP_IMAGES);me.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),me.pixelStorei(F.UNPACK_SKIP_PIXELS,Re),me.pixelStorei(F.UNPACK_SKIP_ROWS,We),me.pixelStorei(F.UNPACK_SKIP_IMAGES,nt);let Ls=T.isDataArrayTexture||T.isData3DTexture,cr=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let ct=Fe.get(T),dn=Fe.get(k),Mi=Fe.get(ct.__renderTarget),Ft=Fe.get(dn.__renderTarget);me.bindFramebuffer(F.READ_FRAMEBUFFER,Mi.__webglFramebuffer),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let cn=0;cn<_e;cn++)Ls&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(T).__webglTexture,G,nt+cn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(k).__webglTexture,pe,jt+cn)),F.blitFramebuffer(Re,We,Re+we,We+ue,Ee,it,Ee+we,it+ue,F.DEPTH_BUFFER_BIT,F.NEAREST);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Fe.has(T)){let ct=Fe.get(T),dn=Fe.get(k);me.bindFramebuffer(F.READ_FRAMEBUFFER,L),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let Mi=0;Mi<_e;Mi++)Ls?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ct.__webglTexture,G,nt+Mi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,G),cr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dn.__webglTexture,pe,jt+Mi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dn.__webglTexture,pe),G!==0?F.blitFramebuffer(Re,We,Re+we,We+ue,Ee,it,Ee+we,it+ue,F.COLOR_BUFFER_BIT,F.NEAREST):cr?F.copyTexSubImage3D(Te,pe,Ee,it,jt+Mi,Re,We,we,ue):F.copyTexSubImage2D(Te,pe,Ee,it,Re,We,we,ue);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else cr?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Te,pe,Ee,it,jt,we,ue,_e,Mt,yn,Rt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,pe,Ee,it,jt,we,ue,_e,Mt,Rt.data):F.texSubImage3D(Te,pe,Ee,it,jt,we,ue,_e,Mt,yn,Rt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,Ee,it,we,ue,Mt,yn,Rt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,Ee,it,Rt.width,Rt.height,Mt,Rt.data):F.texSubImage2D(F.TEXTURE_2D,pe,Ee,it,we,ue,Mt,yn,Rt);me.pixelStorei(F.UNPACK_ROW_LENGTH,Bn),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ut),me.pixelStorei(F.UNPACK_SKIP_PIXELS,lr),me.pixelStorei(F.UNPACK_SKIP_ROWS,_n),me.pixelStorei(F.UNPACK_SKIP_IMAGES,Bl),pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Te),me.unbindTexture()},this.initRenderTarget=function(T){Fe.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){V=0,W=0,ne=null,me.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};function Wf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Kg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=Kg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Kg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new mt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function qf(i,e){if(e===_f)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ta||e===Zo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ta)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Yg(i){let e=new Map,t=new Map,n=i.clone();return Jg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Jg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Jg(i.children[n],e.children[n],t)}var wh=class extends Wi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Eh(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Eh(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=vs.extractUrlBase(e);a=vs.resolveURL(c,this.path)}else a=vs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ba(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===t0){try{a[Qe.KHR_BINARY_GLTF]=new dd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _d(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:a[u]=new Jf;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new pd(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[u]=new md;break;case Qe.KHR_MESH_QUANTIZATION:a[u]=new gd;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function KS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ut(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yf=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],pn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new vr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ho(h),c.distance=u;break;case"spot":c=new Go(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Jf=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Tn}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],pn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Zf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(r,r)}return Promise.all(s)}},Qf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],pn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Et)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],pn),Promise.all(s)}},rd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ad=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],pn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Et)),Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},ld=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},cd=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},hd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},ud=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Eh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},fd=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==bi.TRIANGLES&&c.mode!==bi.TRIANGLE_STRIP&&c.mode!==bi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new Se,g=new B,m=new En,b=new B(1,1,1),v=new Bo(p.geometry,p.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&b.fromBufferAttribute(l.SCALE,S),v.setMatrixAt(S,x.compose(g,m,b));let _=null;for(let S in l)if(S==="_COLOR_0"){let w=l[S];v.instanceColor=new ps(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(_===null){let y=v.geometry;_=new _t,_.name=y.name;for(let M in y.attributes)_.setAttribute(M,y.attributes[M]);for(let M in y.morphAttributes)_.morphAttributes[M]=y.morphAttributes[M];y.index!==null&&_.setIndex(y.index),_.morphTargetsRelative=y.morphTargetsRelative;for(let M of y.groups)_.addGroup(M.start,M.count,M.materialIndex);y.boundingBox!==null&&(_.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(_.boundingSphere=y.boundingSphere.clone()),_.drawRange.start=y.drawRange.start,_.drawRange.count=y.drawRange.count,_.userData=Object.assign({},y.userData),v.geometry=_}let w=l[S];_.setAttribute(S,new ps(w.array,w.itemSize,w.normalized))}Dt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},t0="glTF",il=12,$g={JSON:1313821514,BIN:5130562},dd=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,il),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==t0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-il,r=new DataView(e,il),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===$g.JSON){let c=new Uint8Array(e,il+a,o);this.content=n.decode(c)}else if(l===$g.BIN){let c=il+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=xd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=xd[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Pa[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},o,c,pn,f)})})}},md=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},gd=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Th=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,b=1-g,v=m-f+u;for(let _=0;_!==o;_++){let S=a[x+_+o],w=a[x+_+l]*h,y=a[p+_+o],M=a[p+_]*h;r[_]=b*S+v*w+g*y+m*M}return r}},YS=new En,bd=class extends Th{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return YS.fromArray(r).normalize().toArray(r),r}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zg={9728:Vt,9729:en,9984:Ic,9985:wa,9986:Tr,9987:mi},Qg={33071:fi,33648:aa,10497:zi},Xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},JS={CUBICSPLINE:void 0,LINEAR:br,STEP:gr},jf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $S(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new nn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),i.DefaultMaterial}function Cr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function QS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function eM(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Kf(t.attributes):e=i.indices+":"+Kf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Kf(i.targets[n]);return e}function Kf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function yd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nM=new Se,_d=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new KS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Uo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Vo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ba(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Cr(r,o,s),Yi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(vs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Xf[s.type],o=Pa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new mt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Xf[s.type],c=Pa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,v=t.cache.get(b);v||(x=new c(o,m*d,s.count*d/h),v=new da(x,d/h),t.cache.add(b,v)),g=new pa(v,l,f%d/h,p)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),g=new mt(x,l,p);if(s.sparse!==void 0){let m=Xf.SCALAR,b=Pa[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,S=new b(a[1],v,s.sparse.count*m),w=new c(a[2],_,s.sparse.count*l);o!==null&&(g=new mt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let y=0,M=S.length;y<M;y++){let C=S[y];if(g.setX(C,w[y*l]),l>=2&&g.setY(C,w[y*l+1]),l>=3&&g.setZ(C,w[y*l+2]),l>=4&&g.setW(C,w[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Zg[f.magFilter]||en,h.minFilter=Zg[f.minFilter]||mi,h.wrapS=Qg[f.wrapS]||zi,h.wrapT=Qg[f.wrapT]||zi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new tn(g);m.needsUpdate=!0,d(m)}),t.load(vs.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Yi(f,a),f.userData.mimeType=a.mimeType||tM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Gs,Wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ms,Wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return nn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let u=s[Qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],pn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Et)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=sn);let h=r.alphaMode||jf.OPAQUE;if(h===jf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===jf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Tn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Tn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Tn){let u=r.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],pn)}return r.emissiveTexture!==void 0&&a!==Tn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Yi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Cr(s,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return e0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=eM(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=e0(new _t,c,t),c.mode===bi.TRIANGLE_STRIP?f=f.then(d=>qf(d,Zo)):c.mode===bi.TRIANGLE_FAN&&(f=f.then(d=>qf(d,Ta))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?$S(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=a[d],m,b=c[d];if(g.mode===bi.TRIANGLES||g.mode===bi.TRIANGLE_STRIP||g.mode===bi.TRIANGLE_FAN||g.mode===void 0){let v=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");v&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=v&&_?new Ro(x,b):new Xe(x,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===bi.LINES)m=new Ri(x,b);else if(g.mode===bi.LINE_STRIP)m=new Hi(x,b);else if(g.mode===bi.LINE_LOOP)m=new zs(x,b);else if(g.mode===bi.POINTS)m=new Ci(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&QS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Yi(m,r),g.extensions&&Cr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Cr(s,u[0],r),u[0];let f=new Jt;r.extensions&&Cr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(bh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new qi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Se;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Co(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,b=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let v=0,_=f.length;v<_;v++){let S=f[v],w=d[v],y=p[v],M=x[v],C=g[v];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let A=n._createAnimationTracks(S,w,y,M,C);if(A)for(let R=0;R<A.length;R++)m.push(A[R])}let b=new Fo(r,void 0,m);return Yi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,nM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new B().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ma:c.length>1?h=new Jt:c.length===1?h=c[0]:h=new Dt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Yi(h,r),r.extensions&&Cr(n,h,r),r.matrix!==void 0){let u=new Se;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Jt;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&Cr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Yg(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Wn||f instanceof tn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}js[r.path]===js.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(js[r.path]){case js.weights:h=xs;break;case js.rotation:h=ys;break;case js.translation:case js.scale:h=qs;break;default:n.itemSize===1?h=xs:h=qs;break}let u=s.interpolation!==void 0?JS[s.interpolation]:br,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new h(l[d]+"."+js[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ys?bd:Th;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iM(i,e,t){let n=e.attributes,s=new st;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),o.normalized){let h=yd(Pa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new B,l=new B;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=yd(Pa[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new $t;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function e0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=xd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Je.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Yi(i,e),iM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ZS(i,e.targets,t):i})}var vd=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),v=0;v<m.length;++v){var _=m.charCodeAt(v);b[v]=_>96?_-97:_>64?_-39:_+4}for(var S=0,v=0;v<m.length;++v)b[S++]=b[v]<60?n[b[v]]:(b[v]-60)*64+b[++v];return b.buffer.slice(0,S)}function l(m,b,v,_,S,w,y){var M=m.exports.sbrk,C=_+3&-4,A=M(C*S),R=M(w.length),P=new Uint8Array(m.exports.memory.buffer);P.set(w,R);var N=b(A,_,S,R,w.length);if(N==0&&y&&y(A,C,S),v.set(P.subarray(A,A+_*S)),M(A-M(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(v){var _=v.data;b.pending-=_.count,b.requests[_.id][_.action](_.value),delete b.requests[_.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),v=new Blob([b],{type:"text/javascript"}),_=URL.createObjectURL(v),S=u.length;S<m;++S)u[S]=d(_);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(_)}function x(m,b,v,_,S){for(var w=u[0],y=1;y<u.length;++y)u[y].pending<w.pending&&(w=u[y]);return new Promise(function(M,C){var A=new Uint8Array(v),R=++f;w.pending+=m,w.requests[R]={resolve:M,reject:C},w.object.postMessage({id:R,count:m,size:b,source:A,mode:_,filter:S},[A.buffer])})}function g(m){var b=m.data;self.ready.then(function(v){if(!b.id)return self.close();try{var _=new Uint8Array(b.count*b.size);l(v,v.exports[b.mode],_,b.count,b.size,b.source,v.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,v,_,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,b,v,_,r.exports[c[S]])},decodeIndexBuffer:function(m,b,v,_){l(r,r.exports.meshopt_decodeIndexBuffer,m,b,v,_)},decodeIndexSequence:function(m,b,v,_){l(r,r.exports.meshopt_decodeIndexSequence,m,b,v,_)},decodeGltfBuffer:function(m,b,v,_,S,w){l(r,r.exports[h[S]],m,b,v,_,r.exports[c[w]])},decodeGltfBufferAsync:function(m,b,v,_,S){return u.length>0?x(m,b,v,h[_],c[S]):a.then(function(){var w=new Uint8Array(m*b);return l(r,r.exports[h[_]],w,m,b,v,r.exports[c[S]]),w})}}})();var Ia=class i extends Xe{constructor(){let e=i.SkyShader,t=new Nn({name:e.name,uniforms:xh.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Wt,depthWrite:!1});super(new Dn(1,1,1),t),this.isSky=!0}};Ia.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new B},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var La=Math.pow(2,-24),sl=Symbol("SKIP_GENERATION"),Ah={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[sl]:!1};function Tt(i,e,t){return t.min.x=e[i],t.min.y=e[i+1],t.min.z=e[i+2],t.max.x=e[i+3],t.max.y=e[i+4],t.max.z=e[i+5],t}function rl(i){let e=-1,t=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>t&&(t=s,e=n)}return e}function Sd(i,e,t){for(let n=0;n<3;n++){let s=e[i+2*n],r=e[i+2*n+1],a=s-r,o=s+r;a<t[n]&&(t[n]=a),o>t[n+3]&&(t[n+3]=o)}}function Rh(i){let e=i[3]-i[0],t=i[4]-i[1],n=i[5]-i[2];return 2*(e*t+t*n+n*e)}function rt(i,e){return e[i+15]===65535}function gt(i,e){return e[i+6]}function vt(i,e){return e[i+14]}function ft(i){return i+8}function dt(i,e){let t=e[i+6];return i+t*8}function Da(i,e){return e[i+7]}function Ch(i,e,t,n,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,f=1/0,d=1/0,p=-1/0,x=-1/0,g=-1/0,m=i.offset||0;for(let b=(e-m)*6,v=(e+t-m)*6;b<v;b+=6){let _=i[b+0],S=i[b+1],w=_-S,y=_+S;w<r&&(r=w),y>l&&(l=y),_<u&&(u=_),_>p&&(p=_);let M=i[b+2],C=i[b+3],A=M-C,R=M+C;A<a&&(a=A),R>c&&(c=R),M<f&&(f=M),M>x&&(x=M);let P=i[b+4],N=i[b+5],L=P-N,U=P+N;L<o&&(o=L),U>h&&(h=U),P<d&&(d=P),P>g&&(g=P)}n[0]=r,n[1]=a,n[2]=o,n[3]=l,n[4]=c,n[5]=h,s[0]=u,s[1]=f,s[2]=d,s[3]=p,s[4]=x,s[5]=g}var $i=8,wd=8,Md=new Int32Array($i),Ji=new Float32Array($i*6),Na=new Float32Array($i*6),Pi=new Float32Array(6),Bh=new Float32Array(6),Ks=new Int32Array(wd),i0=new Float32Array(wd*6);function aM(i,e,t,n){for(let s=0;s<3;s++){let r=e[i+2*s],a=e[i+2*s+1],o=r-a,l=r+a;o<t[n+s]&&(t[n+s]=o),l>t[n+s+3]&&(t[n+s+3]=l)}}function s0(i,e){let t=i[e+3]-i[e],n=i[e+4]-i[e+1],s=i[e+5]-i[e+2];return 2*(t*n+n*s+s*t)}function r0(i,e,t,n,s,r){let a=-1,o=0;if(r===0)a=rl(e),a!==-1&&(o=(e[a]+e[a+3])/2);else if(r===1)a=rl(i),a!==-1&&(o=oM(t,n,s,a));else if(r===2){let l=Rh(i),c=1.25*s,h=t.offset||0,u=(n-h)*6,f=(n+s-h)*6;for(let d=0;d<3;d++){let p=e[d],m=(e[d+3]-p)/$i;if(s<wd){for(let b=0;b<s;b++){let v=u+b*6,_=t[v+2*d],S=b;for(;S>0&&t[Ks[S-1]+2*d]>_;)Ks[S]=Ks[S-1],S--;Ks[S]=v}for(let b=0;b<3;b++)Pi[b]=1/0,Pi[b+3]=-1/0,Bh[b]=1/0,Bh[b+3]=-1/0;for(let b=s-1;b>=0;b--)Sd(Ks[b],t,Bh),i0.set(Bh,b*6);for(let b=0;b<s-1;b++){Sd(Ks[b],t,Pi);let v=t[Ks[b+1]+2*d];if(t[Ks[b]+2*d]===v)continue;let _=b+1,S=s-_,w=Rh(Pi)/l,y=s0(i0,_*6)/l,M=1+1.25*(w*_+y*S);M<c&&(a=d,c=M,o=v)}}else{for(let _=0;_<$i;_++){Md[_]=0;for(let S=0;S<3;S++)Ji[_*6+S]=1/0,Ji[_*6+S+3]=-1/0}for(let _=u;_<f;_+=6){let y=~~((t[_+2*d]-p)/m);y>=$i&&(y=$i-1),Md[y]++,aM(_,t,Ji,y*6)}let b=($i-1)*6;for(let _=0;_<6;_++)Na[b+_]=Ji[b+_];for(let _=$i-2;_>=0;_--){let S=_*6,w=S+6;for(let y=0;y<3;y++)Na[S+y]=Math.min(Ji[S+y],Na[w+y]),Na[S+y+3]=Math.max(Ji[S+y+3],Na[w+y+3])}let v=0;for(let _=0;_<$i-1;_++){let S=_*6,w=Md[_];if(w!==0)for(let R=0;R<3;R++)v===0?(Pi[R]=Ji[S+R],Pi[R+3]=Ji[S+R+3]):(Pi[R]=Math.min(Pi[R],Ji[S+R]),Pi[R+3]=Math.max(Pi[R+3],Ji[S+R+3]));v+=w;let y=0,M=0;v!==0&&(y=Rh(Pi)/l);let C=s-v;C!==0&&(M=s0(Na,S+6)/l);let A=1+1.25*(y*v+M*C);A<c&&(a=d,c=A,o=p+m+_*m)}}}}else typeof r=="function"?{axis:a,pos:o}=r(i,e,t,n,s,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:a,pos:o}}function oM(i,e,t,n){let s=0,r=i.offset;for(let a=e,o=e+t;a<o;a++)s+=i[(a-r)*6+n*2];return s/t}function a0(i,e,t,n,s,r){let a=n,o=n+s-1,l=r.pos,c=r.axis*2,h=t.offset||0;for(;;){for(;a<=o&&t[(a-h)*6+c]<l;)a++;for(;a<=o&&t[(o-h)*6+c]>=l;)o--;if(a<o){for(let u=0;u<e;u++){let f=i[a*e+u];i[a*e+u]=i[o*e+u],i[o*e+u]=f}for(let u=0;u<6;u++){let f=a-h,d=o-h,p=t[f*6+u];t[f*6+u]=t[d*6+u],t[d*6+u]=p}a++,o--}else return a}}var lM=Math.pow(2,32),ka=new Float32Array(6),Ph=new Float32Array(6);function cM(i,e,t,n,s,r){let{maxDepth:a,verbose:o,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:f=!1}=s,d=i.primitiveBuffer,p=i.primitiveBufferStride,x=f?SharedArrayBuffer:ArrayBuffer,g=new x(32*Math.max(1,2*Math.ceil(n)-1)),m=new Float32Array(g),b=new Uint32Array(g),v=new Uint16Array(g),_=0,S=!1;return Ch(e,t,n,ka,Ph),M(t,n,0),g.slice(0,_*32);function w(C){u&&u((C-r.offset)/r.count)}function y(C,A,R){let P=C*2;b[C+6]=A,v[P+14]=R,v[P+15]=65535,w(A+R)}function M(C,A,R){let P=_++,N=P*8;m.set(ka,N),!S&&R>=a&&(S=!0,o&&console.warn(`BVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`));let L=A>c;if(A<=l&&!L||R>=a){y(N,C,A);return}let U=r0(ka,Ph,e,C,A,h),V=U.axis===-1?-1:a0(d,p,e,C,A,U);if(U.axis===-1||V===C||V===C+A){if(!L){y(N,C,A);return}U.axis=Math.max(0,rl(ka)),V=C+Math.max(1,Math.floor(A/2))}b[N+7]=U.axis;let W=V-C;Ch(e,C,W,ka,Ph),M(C,W,R+1);let ne=_-P;if(ne>lM)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");b[N+6]=ne;let X=A-W;Ch(e,V,X,ka,Ph),M(V,X,R+1)}}function o0(i,e){let t=i.getRootRanges(e.range),n=t[0],s=t[t.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},a=new Float32Array(6*r.count);a.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,a),i._roots=t.map(o=>cM(i,a,o.offset,o.count,e,r))}var Ys=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Ed=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},et=new Ed;var Js,Ua,Fa=[],Ih=new Ys(()=>new st);function l0(i,e,t,n,s,r){Js=Ih.getPrimitive(),Ua=Ih.getPrimitive(),Fa.push(Js,Ua),et.setBuffer(i._roots[e]);let a=Td(0,i.geometry,t,n,s,r);et.clearBuffer(),Ih.releasePrimitive(Js),Ih.releasePrimitive(Ua),Fa.pop(),Fa.pop();let o=Fa.length;return o>0&&(Ua=Fa[o-1],Js=Fa[o-2]),a}function Td(i,e,t,n,s=null,r=0,a=0){let{float32Array:o,uint16Array:l,uint32Array:c}=et,h=i*2;if(rt(h,l)){let f=gt(i,c),d=vt(h,l);return Tt(i,o,Js),n(f,d,!1,a,r+i/8,Js)}else{let A=function(P){let{uint16Array:N,uint32Array:L}=et,U=P*2;for(;!rt(U,N);)P=ft(P),U=P*2;return gt(P,L)},R=function(P){let{uint16Array:N,uint32Array:L}=et,U=P*2;for(;!rt(U,N);)P=dt(P,L),U=P*2;return gt(P,L)+vt(U,N)},f=ft(i),d=dt(i,c),p=f,x=d,g,m,b,v;if(s&&(b=Js,v=Ua,Tt(p,o,b),Tt(x,o,v),g=s(b),m=s(v),m<g)){p=d,x=f;let P=g;g=m,m=P,b=v}b||(b=Js,Tt(p,o,b));let _=rt(p*2,l),S=t(b,_,g,a+1,r+p/8),w;if(S===2){let P=A(p),L=R(p)-P;w=n(P,L,!0,a+1,r+p/8,b)}else w=S&&Td(p,e,t,n,s,r,a+1);if(w)return!0;v=Ua,Tt(x,o,v);let y=rt(x*2,l),M=t(v,y,m,a+1,r+x/8),C;if(M===2){let P=A(x),L=R(x)-P;C=n(P,L,!0,a+1,r+x/8,v)}else C=M&&Td(x,e,t,n,s,r,a+1);return!!C}}var al=new et.constructor,Lh=new et.constructor,$s=new Ys(()=>new st),Oa=new st,za=new st,Rd=new st,Cd=new st,Bd=!1;function c0(i,e,t,n){if(Bd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Bd=!0;let s=i._roots,r=e._roots,a,o=0,l=0,c=new Se().copy(t).invert();for(let h=0,u=s.length;h<u;h++){al.setBuffer(s[h]),l=0;let f=$s.getPrimitive();Tt(0,al.float32Array,f),f.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(Lh.setBuffer(r[d]),a=Ii(0,0,t,c,n,o,l,0,0,f),Lh.clearBuffer(),l+=r[d].byteLength/32,!a);d++);if($s.releasePrimitive(f),al.clearBuffer(),o+=s[h].byteLength/32,a)break}return Bd=!1,a}function Ii(i,e,t,n,s,r=0,a=0,o=0,l=0,c=null,h=!1){let u,f;h?(u=Lh,f=al):(u=al,f=Lh);let d=u.float32Array,p=u.uint32Array,x=u.uint16Array,g=f.float32Array,m=f.uint32Array,b=f.uint16Array,v=i*2,_=e*2,S=rt(v,x),w=rt(_,b),y=!1;if(w&&S)h?y=s(gt(e,m),vt(e*2,b),gt(i,p),vt(i*2,x),l,a+e/8,o,r+i/8):y=s(gt(i,p),vt(i*2,x),gt(e,m),vt(e*2,b),o,r+i/8,l,a+e/8);else if(w){let M=$s.getPrimitive();Tt(e,g,M),M.applyMatrix4(t);let C=ft(i),A=dt(i,p);Tt(C,d,Oa),Tt(A,d,za);let R=M.intersectsBox(Oa),P=M.intersectsBox(za);y=R&&Ii(e,C,n,t,s,a,r,l,o+1,M,!h)||P&&Ii(e,A,n,t,s,a,r,l,o+1,M,!h),$s.releasePrimitive(M)}else{let M=ft(e),C=dt(e,m);Tt(M,g,Rd),Tt(C,g,Cd);let A=c.intersectsBox(Rd),R=c.intersectsBox(Cd);if(A&&R)y=Ii(i,M,t,n,s,r,a,o,l+1,c,h)||Ii(i,C,t,n,s,r,a,o,l+1,c,h);else if(A)if(S)y=Ii(i,M,t,n,s,r,a,o,l+1,c,h);else{let P=$s.getPrimitive();P.copy(Rd).applyMatrix4(t);let N=ft(i),L=dt(i,p);Tt(N,d,Oa),Tt(L,d,za);let U=P.intersectsBox(Oa),V=P.intersectsBox(za);y=U&&Ii(M,N,n,t,s,a,r,l,o+1,P,!h)||V&&Ii(M,L,n,t,s,a,r,l,o+1,P,!h),$s.releasePrimitive(P)}else if(R)if(S)y=Ii(i,C,t,n,s,r,a,o,l+1,c,h);else{let P=$s.getPrimitive();P.copy(Cd).applyMatrix4(t);let N=ft(i),L=dt(i,p);Tt(N,d,Oa),Tt(L,d,za);let U=P.intersectsBox(Oa),V=P.intersectsBox(za);y=U&&Ii(C,N,n,t,s,a,r,l,o+1,P,!h)||V&&Ii(C,L,n,t,s,a,r,l,o+1,P,!h),$s.releasePrimitive(P)}}return y}var Dh=new class{constructor(){let i=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,a)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=a,this.buffer=i=r._roots[a],this.uint16Array=t=new Uint16Array(i),this.uint32Array=e=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let a=r*2;for(;!rt(a,t);)r=ft(r),a=r*2;return gt(r,e)},this.getRangeEnd=r=>{let a=r*2;for(;!rt(a,t);)r=dt(r,e),a=r*2;return gt(r,e)+vt(a,t)};let s=(r,a,o)=>{let l=a*2,c=rt(l,t);if(!r(o,c,a)&&!c){let u=ft(a),f=dt(a,e);s(r,u,o+1),s(r,f,o+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((a,o,l)=>{if(o){let c=l*2,h=e[l+6],u=t[c+14];return r(a,o,new Float32Array(i,l*4,6),h,u)}else{let c=Da(l,e);return r(a,o,new Float32Array(i,l*4,6),c)}})}}};var h0="0.10.0";var u0=new st,Ga=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=h0);var Nh=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Ah,...e},o0(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,s){let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=e,f=e+t;u<f;u++){this.writePrimitiveBounds(u,Ga,0);let[d,p,x,g,m,b]=Ga;d<r&&(r=d),g>l&&(l=g),p<a&&(a=p),m>c&&(c=m),x<o&&(o=x),b>h&&(h=b)}return n[s+0]=r,n[s+1]=a,n[s+2]=o,n[s+3]=l,n[s+4]=c,n[s+5]=h,n}computePrimitiveBounds(e,t,n){let s=n.offset||0;for(let r=e,a=e+t;r<a;r++){this.writePrimitiveBounds(r,Ga,0);let[o,l,c,h,u,f]=Ga,d=(o+h)/2,p=(l+u)/2,x=(c+f)/2,g=(h-o)/2,m=(u-l)/2,b=(f-c)/2,v=(r-s)*6;n[v+0]=d,n[v+1]=g+(Math.abs(d)+g)*La,n[v+2]=p,n[v+3]=m+(Math.abs(p)+m)*La,n[v+4]=x,n[v+5]=b+(Math.abs(x)+b)*La}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(n=>n+e>=2**16)){let n=t.buffer.constructor;t=new Uint32Array(new n(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,s=t.length;n<s;n++)t[n]+=e}else{let n=this._roots;for(let s=0;s<n.length;s++){let r=n[s],a=new Uint32Array(r),o=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let h=8*c,u=2*h;rt(u,o)&&(a[h+6]+=e)}}}}traverse(e,t=0){Dh.setBVH(this,t),Dh.traverse(e),Dh.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let s=e[t],r=new Uint32Array(s),a=new Uint16Array(s),o=new Float32Array(s),l=s.byteLength/32;for(let c=l-1;c>=0;c--){let h=c*8,u=h*2;if(rt(u,a)){let d=gt(h,r),p=vt(u,a);this.writePrimitiveRangeBounds(d,p,Ga,0),o.set(Ga,h)}else{let d=ft(h),p=dt(h,r);for(let x=0;x<3;x++){let g=o[d+x],m=o[d+x+3],b=o[p+x],v=o[p+x+3];o[h+x]=g<b?g:b,o[h+x+3]=m>v?m:v}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{Tt(0,new Float32Array(n),u0),e.union(u0)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:a,iterate:o}=e;if(s&&r){let u=s;s=(f,d,p,x,g)=>u(f,d,p,x,g)?!0:o(f,d,this,r,p,x,a)}else s||(r?s=(u,f,d,p)=>o(u,f,this,r,d,p,a):s=(u,f,d)=>d);let l=!1,c=0,h=this._roots;for(let u=0,f=h.length;u<f;u++){let d=h[u];if(l=l0(this,u,n,s,t,c),l)break;c+=d.byteLength/32}return l}bvhcast(e,t,n){let{intersectsRanges:s}=n;return c0(this,e,t,s)}};function f0(){return typeof SharedArrayBuffer<"u"}function Pd(i){return i.index?i.index.count:i.attributes.position.count}function Zs(i){return Pd(i)/3}function uM(i,e=ArrayBuffer){return i>65535?new Uint32Array(new e(4*i)):new Uint16Array(new e(2*i))}function d0(i,e){if(!i.index){let t=i.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=uM(t,n);i.setIndex(new mt(s,1));for(let r=0;r<t;r++)s[r]=r}}function fM(i,e,t){let n=Pd(i)/t,s=e||i.drawRange,r=s.start/t,a=(s.start+s.count)/t,o=Math.max(0,r),l=Math.min(n,a)-o;return{offset:Math.floor(o),count:Math.floor(l)}}function dM(i,e){return i.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function Id(i,e,t){let n=fM(i,e,t),s=dM(i,t);if(!s.length)return[n];let r=[],a=n.offset,o=n.offset+n.count,l=Pd(i)/t,c=[];for(let f of s){let{offset:d,count:p}=f,x=d,g=isFinite(p)?p:l-d,m=d+g;x<o&&m>a&&(c.push({pos:Math.max(a,x),isStart:!0}),c.push({pos:Math.min(o,m),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let h=0,u=null;for(let f of c){let d=f.pos;h!==0&&d!==u&&r.push({offset:u,count:d-u}),h+=f.isStart?1:-1,u=d}return r}function pM(i,e){let t=i[i.length-1],n=t.offset+t.count>2**16,s=i.reduce((c,h)=>c+h.count,0),r=n?4:2,a=e?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),o=n?new Uint32Array(a):new Uint16Array(a),l=0;for(let c=0;c<i.length;c++){let{offset:h,count:u}=i[c];for(let f=0;f<u;f++)o[l+f]=h+f;l+=u}return o}var kh=class extends Nh{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!f0())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Ah,...t},t[sl]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let s=Id(t,e.range,n),r=pM(s,e.useSharedArrayBuffer);this._indirectBuffer=r}else d0(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new st))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Id(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var ri=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,s=-1/0;for(let r=0,a=e.length;r<a;r++){let l=e[r][t];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(e,t){let n=1/0,s=-1/0;for(let r=0,a=t.length;r<a;r++){let o=t[r],l=e.dot(o);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};ri.prototype.setFromBox=(function(){let i=new B;return function(t,n){let s=n.min,r=n.max,a=1/0,o=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*h+r.z*(1-h);let u=t.dot(i);a=Math.min(u,a),o=Math.max(u,o)}this.min=a,this.max=o}})();var mM=(function(){let i=new B,e=new B,t=new B;return function(s,r,a){let o=s.start,l=i,c=r.start,h=e;t.subVectors(o,c),i.subVectors(s.end,s.start),e.subVectors(r.end,r.start);let u=t.dot(h),f=h.dot(l),d=h.dot(h),p=t.dot(l),g=l.dot(l)*d-f*f,m,b;g!==0?m=(u*f-p*d)/g:m=0,b=(u+m*f)/d,a.x=m,a.y=b}})(),ol=(function(){let i=new Le,e=new B,t=new B;return function(s,r,a,o){mM(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,a),r.at(c,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;let f=e,d=t;if(s.closestPointToPoint(u,!0,e),r.closestPointToPoint(h,!0,t),f.distanceToSquared(u)<=d.distanceToSquared(h)){a.copy(f),o.copy(u);return}else{a.copy(h),o.copy(d);return}}}})(),p0=(function(){let i=new B,e=new B,t=new In,n=new gn;return function(r,a){let{radius:o,center:l}=r,{a:c,b:h,c:u}=a;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=o))return!0;let x=a.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=o){let m=x.projectPoint(l,e);if(a.containsPoint(m))return!0}return!1}})();var gM=["x","y","z"],ws=1e-15,m0=ws*ws;function xi(i){return Math.abs(i)<ws}var bn=class extends wn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new B),this.satBounds=new Array(4).fill().map(()=>new ri),this.points=[this.a,this.b,this.c],this.plane=new In,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new gn,this.needsUpdate=!0}intersectsSphere(e){return p0(e,this)}update(){let e=this.a,t=this.b,n=this.c,s=this.points,r=this.satAxes,a=this.satBounds,o=r[0],l=a[0];this.getNormal(o),l.setFromPoints(o,s);let c=r[1],h=a[1];c.subVectors(e,t),h.setFromPoints(c,s);let u=r[2],f=a[2];u.subVectors(t,n),f.setFromPoints(u,s);let d=r[3],p=a[3];d.subVectors(n,e),p.setFromPoints(d,s);let x=c.length(),g=u.length(),m=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<ws?g<ws||m<ws?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):g<ws?m<ws?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):m<ws&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};bn.prototype.closestPointToSegment=(function(){let i=new B,e=new B,t=new gn;return function(s,r=null,a=null){this.needsUpdate&&this.update();let{start:o,end:l}=s,c=this.points,h,u=1/0,f=this.plane.distanceToPoint(o),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),a&&a.copy(i),0;for(let p=0;p<3;p++){let x=(p+1)%3;t.start.copy(c[p]),t.end.copy(c[x]),ol(t,s,i,e),h=i.distanceToSquared(e),h<u&&(u=h,r&&r.copy(i),a&&a.copy(e))}return this.closestPointToPoint(o,i),h=o.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),a&&a.copy(o)),this.closestPointToPoint(l,i),h=l.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),a&&a.copy(l)),Math.sqrt(u)}})();bn.prototype.intersectsTriangle=(function(){let i=new bn,e=new ri,t=new ri,n=new B,s=new B,r=new B,a=new B,o=new gn,l=new gn,c=new B,h=new Le,u=new Le;function f(v,_,S,w){let y=n;!v.isDegenerateIntoPoint&&!v.isDegenerateIntoSegment?y.copy(v.plane.normal):y.copy(_.plane.normal);let M=v.satBounds,C=v.satAxes;for(let P=1;P<4;P++){let N=M[P],L=C[P];if(e.setFromPoints(L,_.points),N.isSeparated(e)||(a.copy(y).cross(L),e.setFromPoints(a,v.points),t.setFromPoints(a,_.points),e.isSeparated(t)))return!1}let A=_.satBounds,R=_.satAxes;for(let P=1;P<4;P++){let N=A[P],L=R[P];if(e.setFromPoints(L,v.points),N.isSeparated(e)||(a.crossVectors(y,L),e.setFromPoints(a,v.points),t.setFromPoints(a,_.points),e.isSeparated(t)))return!1}return S&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),S.start.set(0,0,0),S.end.set(0,0,0)),!0}function d(v,_,S,w,y,M,C,A,R,P,N){let L=C/(C-A);P.x=w+(y-w)*L,N.start.subVectors(_,v).multiplyScalar(L).add(v),L=C/(C-R),P.y=w+(M-w)*L,N.end.subVectors(S,v).multiplyScalar(L).add(v)}function p(v,_,S,w,y,M,C,A,R,P,N){if(y>0)d(v.c,v.a,v.b,w,_,S,R,C,A,P,N);else if(M>0)d(v.b,v.a,v.c,S,_,w,A,C,R,P,N);else if(A*R>0||C!=0)d(v.a,v.b,v.c,_,S,w,C,A,R,P,N);else if(A!=0)d(v.b,v.a,v.c,S,_,w,A,C,R,P,N);else if(R!=0)d(v.c,v.a,v.b,w,_,S,R,C,A,P,N);else return!0;return!1}function x(v,_,S,w){let y=_.degenerateSegment,M=v.plane.distanceToPoint(y.start),C=v.plane.distanceToPoint(y.end);return xi(M)?xi(C)?f(v,_,S,w):(S&&(S.start.copy(y.start),S.end.copy(y.start)),v.containsPoint(y.start)):xi(C)?(S&&(S.start.copy(y.end),S.end.copy(y.end)),v.containsPoint(y.end)):v.plane.intersectLine(y,n)!=null?(S&&(S.start.copy(n),S.end.copy(n)),v.containsPoint(n)):!1}function g(v,_,S){let w=_.a;return xi(v.plane.distanceToPoint(w))&&v.containsPoint(w)?(S&&(S.start.copy(w),S.end.copy(w)),!0):!1}function m(v,_,S){let w=v.degenerateSegment,y=_.a;return w.closestPointToPoint(y,!0,n),y.distanceToSquared(n)<m0?(S&&(S.start.copy(y),S.end.copy(y)),!0):!1}function b(v,_,S,w){if(v.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){let y=v.degenerateSegment,M=_.degenerateSegment,C=s,A=r;y.delta(C),M.delta(A);let R=n.subVectors(M.start,y.start),P=C.x*A.y-C.y*A.x;if(xi(P))return!1;let N=(R.x*A.y-R.y*A.x)/P,L=-(C.x*R.y-C.y*R.x)/P;if(N<0||N>1||L<0||L>1)return!1;let U=y.start.z+C.z*N,V=M.start.z+A.z*L;return xi(U-V)?(S&&(S.start.copy(y.start).addScaledVector(C,N),S.end.copy(y.start).addScaledVector(C,N)),!0):!1}else return _.isDegenerateIntoPoint?m(v,_,S):x(_,v,S,w);else{if(v.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(v.a)<m0?(S&&(S.start.copy(v.a),S.end.copy(v.a)),!0):!1:_.isDegenerateIntoSegment?m(_,v,S):g(_,v,S);if(_.isDegenerateIntoPoint)return g(v,_,S);if(_.isDegenerateIntoSegment)return x(v,_,S,w)}}return function(_,S=null,w=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(i.copy(_),i.update(),_=i);let y=b(this,_,S,w);if(y!==void 0)return y;let M=this.plane,C=_.plane,A=C.distanceToPoint(this.a),R=C.distanceToPoint(this.b),P=C.distanceToPoint(this.c);xi(A)&&(A=0),xi(R)&&(R=0),xi(P)&&(P=0);let N=A*R,L=A*P;if(N>0&&L>0)return!1;let U=M.distanceToPoint(_.a),V=M.distanceToPoint(_.b),W=M.distanceToPoint(_.c);xi(U)&&(U=0),xi(V)&&(V=0),xi(W)&&(W=0);let ne=U*V,X=U*W;if(ne>0&&X>0)return!1;s.copy(M.normal),r.copy(C.normal);let Q=s.cross(r),te=0,Me=Math.abs(Q.x),ze=Math.abs(Q.y);ze>Me&&(Me=ze,te=1),Math.abs(Q.z)>Me&&(te=2);let fe=gM[te],ve=this.a[fe],Ne=this.b[fe],ge=this.c[fe],He=_.a[fe],Ot=_.b[fe],ke=_.c[fe];if(p(this,ve,Ne,ge,N,L,A,R,P,h,o))return f(this,_,S,w);if(p(_,He,Ot,ke,ne,X,U,V,W,u,l))return f(this,_,S,w);if(h.y<h.x){let lt=h.y;h.y=h.x,h.x=lt,c.copy(o.start),o.start.copy(o.end),o.end.copy(c)}if(u.y<u.x){let lt=u.y;u.y=u.x,u.x=lt,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(S&&(u.x>h.x?S.start.copy(l.start):S.start.copy(o.start),u.y<h.y?S.end.copy(l.end):S.end.copy(o.end)),!0)}})();bn.prototype.distanceToPoint=(function(){let i=new B;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();bn.prototype.distanceToTriangle=(function(){let i=new B,e=new B,t=["a","b","c"],n=new gn,s=new gn;return function(a,o=null,l=null){let c=o||l?n:null;if(this.intersectsTriangle(a,c,!0))return(o||l)&&(o&&c.getCenter(o),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let f,d=t[u],p=a[d];this.closestPointToPoint(p,i),f=p.distanceToSquared(i),f<h&&(h=f,o&&o.copy(i),l&&l.copy(p));let x=this[d];a.closestPointToPoint(x,i),f=x.distanceToSquared(i),f<h&&(h=f,o&&o.copy(x),l&&l.copy(i))}for(let u=0;u<3;u++){let f=t[u],d=t[(u+1)%3];n.set(this[f],this[d]);for(let p=0;p<3;p++){let x=t[p],g=t[(p+1)%3];s.set(a[x],a[g]),ol(n,s,i,e);let m=i.distanceToSquared(e);m<h&&(h=m,o&&o.copy(i),l&&l.copy(e))}}return Math.sqrt(h)}})();var zt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new B,this.max=new B,this.matrix=new Se,this.invMatrix=new Se,this.points=new Array(8).fill().map(()=>new B),this.satAxes=new Array(3).fill().map(()=>new B),this.satBounds=new Array(3).fill().map(()=>new ri),this.alignedSatBounds=new Array(3).fill().map(()=>new ri),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};zt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let f=1*c|2*h|4*u,d=s[f];d.x=c?n.x:t.x,d.y=h?n.y:t.y,d.z=u?n.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,a=this.satAxes,o=s[0];for(let c=0;c<3;c++){let h=a[c],u=r[c],f=1<<c,d=s[f];h.subVectors(o,d),u.setFromPoints(h,s)}let l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();zt.prototype.intersectsBox=(function(){let i=new ri;return function(t){this.needsUpdate&&this.update();let n=t.min,s=t.max,r=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,o[0].isSeparated(i)||(i.min=n.y,i.max=s.y,o[1].isSeparated(i))||(i.min=n.z,i.max=s.z,o[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){let c=a[l],h=r[l];if(i.setFromBox(c,t),h.isSeparated(i))return!1}return!0}})();zt.prototype.intersectsTriangle=(function(){let i=new bn,e=new Array(3),t=new ri,n=new ri,s=new B;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(i.copy(a),i.update(),a=i);let o=this.satBounds,l=this.satAxes;e[0]=a.a,e[1]=a.b,e[2]=a.c;for(let f=0;f<3;f++){let d=o[f],p=l[f];if(t.setFromPoints(p,e),d.isSeparated(t))return!1}let c=a.satBounds,h=a.satAxes,u=this.points;for(let f=0;f<3;f++){let d=c[f],p=h[f];if(t.setFromPoints(p,u),d.isSeparated(t))return!1}for(let f=0;f<3;f++){let d=l[f];for(let p=0;p<4;p++){let x=h[p];if(s.crossVectors(d,x),t.setFromPoints(s,e),n.setFromPoints(s,u),t.isSeparated(n))return!1}}return!0}})();zt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();zt.prototype.distanceToPoint=(function(){let i=new B;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();zt.prototype.distanceToBox=(function(){let i=["x","y","z"],e=new Array(12).fill().map(()=>new gn),t=new Array(12).fill().map(()=>new gn),n=new B,s=new B;return function(a,o=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(l||c)&&(a.getCenter(s),this.closestPointToPoint(s,n),a.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;let h=o*o,u=a.min,f=a.max,d=this.points,p=1/0;for(let g=0;g<8;g++){let m=d[g];s.copy(m).clamp(u,f);let b=m.distanceToSquared(s);if(b<p&&(p=b,l&&l.copy(m),c&&c.copy(s),b<h))return Math.sqrt(b)}let x=0;for(let g=0;g<3;g++)for(let m=0;m<=1;m++)for(let b=0;b<=1;b++){let v=(g+1)%3,_=(g+2)%3,S=m<<v|b<<_,w=1<<g|m<<v|b<<_,y=d[S],M=d[w];e[x].set(y,M);let A=i[g],R=i[v],P=i[_],N=t[x],L=N.start,U=N.end;L[A]=u[A],L[R]=m?u[R]:f[R],L[P]=b?u[P]:f[P],U[A]=f[A],U[R]=m?u[R]:f[R],U[P]=b?u[P]:f[P],x++}for(let g=0;g<=1;g++)for(let m=0;m<=1;m++)for(let b=0;b<=1;b++){s.x=g?f.x:u.x,s.y=m?f.y:u.y,s.z=b?f.z:u.z,this.closestPointToPoint(s,n);let v=s.distanceToSquared(n);if(v<p&&(p=v,l&&l.copy(n),c&&c.copy(s),v<h))return Math.sqrt(v)}for(let g=0;g<12;g++){let m=e[g];for(let b=0;b<12;b++){let v=t[b];ol(m,v,n,s);let _=n.distanceToSquared(s);if(_<p&&(p=_,l&&l.copy(n),c&&c.copy(s),_<h))return Math.sqrt(_)}}return Math.sqrt(p)}})();var Ld=class extends Ys{constructor(){super(()=>new bn)}},Fn=new Ld;var ll=new B,Dd=new B;function g0(i,e,t={},n=0,s=1/0){let r=n*n,a=s*s,o=1/0,l=null;if(i.shapecast({boundsTraverseOrder:h=>(ll.copy(e).clamp(h.min,h.max),ll.distanceToSquared(e)),intersectsBounds:(h,u,f)=>f<o&&f<a,intersectsTriangle:(h,u)=>{h.closestPointToPoint(e,ll);let f=e.distanceToSquared(ll);return f<o&&(Dd.copy(ll),o=f,l=u),f<r}}),o===1/0)return null;let c=Math.sqrt(o);return t.point?t.point.copy(Dd):t.point=Dd.clone(),t.distance=c,t.faceIndex=l,t}var Fh=parseInt("187")>=169,bM=parseInt("187")<=161,Br=new B,Pr=new B,Ir=new B,Uh=new Le,Oh=new Le,zh=new Le,b0=new B,x0=new B,y0=new B,cl=new B;function xM(i,e,t,n,s,r,a,o){let l;if(r===Wt?l=i.intersectTriangle(n,t,e,!0,s):l=i.intersectTriangle(e,t,n,r!==sn,s),l===null)return null;let c=i.origin.distanceTo(s);return c<a||c>o?null:{distance:c,point:s.clone()}}function _0(i,e,t,n,s,r,a,o,l,c,h){Br.fromBufferAttribute(e,r),Pr.fromBufferAttribute(e,a),Ir.fromBufferAttribute(e,o);let u=xM(i,Br,Pr,Ir,cl,l,c,h);if(u){if(n){Uh.fromBufferAttribute(n,r),Oh.fromBufferAttribute(n,a),zh.fromBufferAttribute(n,o),u.uv=new Le;let d=wn.getInterpolation(cl,Br,Pr,Ir,Uh,Oh,zh,u.uv);Fh||(u.uv=d)}if(s){Uh.fromBufferAttribute(s,r),Oh.fromBufferAttribute(s,a),zh.fromBufferAttribute(s,o),u.uv1=new Le;let d=wn.getInterpolation(cl,Br,Pr,Ir,Uh,Oh,zh,u.uv1);Fh||(u.uv1=d),bM&&(u.uv2=u.uv1)}if(t){b0.fromBufferAttribute(t,r),x0.fromBufferAttribute(t,a),y0.fromBufferAttribute(t,o),u.normal=new B;let d=wn.getInterpolation(cl,Br,Pr,Ir,b0,x0,y0,u.normal);u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1),Fh||(u.normal=d)}let f={a:r,b:a,c:o,normal:new B,materialIndex:0};if(wn.getNormal(Br,Pr,Ir,f.normal),u.face=f,u.faceIndex=r,Fh){let d=new B;wn.getBarycoord(cl,Br,Pr,Ir,d),u.barycoord=d}}return u}function v0(i){return i&&i.isMaterial?i.side:i}function Ha(i,e,t,n,s,r,a){let o=n*3,l=o+0,c=o+1,h=o+2,{index:u,groups:f}=i;i.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));let{position:d,normal:p,uv:x,uv1:g}=i.attributes;if(Array.isArray(e)){let m=n*3;for(let b=0,v=f.length;b<v;b++){let{start:_,count:S,materialIndex:w}=f[b];if(m>=_&&m<_+S){let y=v0(e[w]),M=_0(t,d,p,x,g,l,c,h,y,r,a);if(M)if(M.faceIndex=n,M.face.materialIndex=w,s)s.push(M);else return M}}}else{let m=v0(e),b=_0(t,d,p,x,g,l,c,h,m,r,a);if(b)if(b.faceIndex=n,b.face.materialIndex=0,s)s.push(b);else return b}return null}function Ct(i,e,t,n){let s=i.a,r=i.b,a=i.c,o=e,l=e+1,c=e+2;t&&(o=t.getX(o),l=t.getX(l),c=t.getX(c)),s.x=n.getX(o),s.y=n.getY(o),s.z=n.getZ(o),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),a.x=n.getX(c),a.y=n.getY(c),a.z=n.getZ(c)}function S0(i,e,t,n,s,r,a,o){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++)Ha(l,e,t,h,r,a,o)}function M0(i,e,t,n,s,r,a){let{geometry:o,_indirectBuffer:l}=i,c=1/0,h=null;for(let u=n,f=n+s;u<f;u++){let d;d=Ha(o,e,t,u,null,r,a),d&&d.distance<c&&(h=d,c=d.distance)}return h}function w0(i,e,t,n,s,r,a){let{geometry:o}=t,{index:l}=o,c=o.attributes.position;for(let h=i,u=e+i;h<u;h++){let f;if(f=h,Ct(a,f*3,l,c),a.needsUpdate=!0,n(a,f,s,r))return!0}return!1}function E0(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,a,o,l,c=0,h=i._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let x=f*2;if(rt(x,o)){let g=gt(f,a),m=vt(x,o),b=1/0,v=1/0,_=1/0,S=-1/0,w=-1/0,y=-1/0;for(let M=3*g,C=3*(g+m);M<C;M++){let A=n[M],R=s.getX(A),P=s.getY(A),N=s.getZ(A);R<b&&(b=R),R>S&&(S=R),P<v&&(v=P),P>w&&(w=P),N<_&&(_=N),N>y&&(y=N)}return l[f+0]!==b||l[f+1]!==v||l[f+2]!==_||l[f+3]!==S||l[f+4]!==w||l[f+5]!==y?(l[f+0]=b,l[f+1]=v,l[f+2]=_,l[f+3]=S,l[f+4]=w,l[f+5]=y,!0):!1}else{let g=ft(f),m=dt(f,a),b=p,v=!1,_=!1;if(e){if(!b){let A=g/8+d/32,R=m/8+d/32;v=e.has(A),_=e.has(R),b=!v&&!_}}else v=!0,_=!0;let S=b||v,w=b||_,y=!1;S&&(y=u(g,d,b));let M=!1;w&&(M=u(m,d,b));let C=y||M;if(C)for(let A=0;A<3;A++){let R=g+A,P=m+A,N=l[R],L=l[R+3],U=l[P],V=l[P+3];l[f+A]=N<U?N:U,l[f+A+3]=L>V?L:V}return C}}}function Rn(i,e,t,n,s){let r,a,o,l,c,h,u=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,p=t.origin.x,x=t.origin.y,g=t.origin.z,m=e[i],b=e[i+3],v=e[i+1],_=e[i+3+1],S=e[i+2],w=e[i+3+2];return u>=0?(r=(m-p)*u,a=(b-p)*u):(r=(b-p)*u,a=(m-p)*u),f>=0?(o=(v-x)*f,l=(_-x)*f):(o=(_-x)*f,l=(v-x)*f),r>l||o>a||((o>r||isNaN(r))&&(r=o),(l<a||isNaN(a))&&(a=l),d>=0?(c=(S-g)*d,h=(w-g)*d):(c=(w-g)*d,h=(S-g)*d),r>h||c>a)?!1:((c>r||r!==r)&&(r=c),(h<a||a!==a)&&(a=h),r<=s&&a>=n)}function T0(i,e,t,n,s,r,a,o){let{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++){let f=c?c[h]:h;Ha(l,e,t,f,r,a,o)}}function A0(i,e,t,n,s,r,a){let{geometry:o,_indirectBuffer:l}=i,c=1/0,h=null;for(let u=n,f=n+s;u<f;u++){let d;d=Ha(o,e,t,l?l[u]:u,null,r,a),d&&d.distance<c&&(h=d,c=d.distance)}return h}function R0(i,e,t,n,s,r,a){let{geometry:o}=t,{index:l}=o,c=o.attributes.position;for(let h=i,u=e+i;h<u;h++){let f;if(f=t.resolveTriangleIndex(h),Ct(a,f*3,l,c),a.needsUpdate=!0,n(a,f,s,r))return!0}return!1}function C0(i,e,t,n,s,r,a){et.setBuffer(i._roots[e]),Rn(0,et.float32Array,n,r,a)&&Nd(0,i,t,n,s,r,a),et.clearBuffer()}function Nd(i,e,t,n,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=et,h=i*2;if(rt(h,l)){let f=gt(i,c),d=vt(h,l);S0(e,t,n,f,d,s,r,a)}else{let f=ft(i);Rn(f,o,n,r,a)&&Nd(f,e,t,n,s,r,a);let d=dt(i,c);Rn(d,o,n,r,a)&&Nd(d,e,t,n,s,r,a)}}var yM=["x","y","z"];function B0(i,e,t,n,s,r){et.setBuffer(i._roots[e]);let a=null;return Rn(0,et.float32Array,n,s,r)&&(a=kd(0,i,t,n,s,r)),et.clearBuffer(),a}function kd(i,e,t,n,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=et,c=i*2;if(rt(c,o)){let u=gt(i,l),f=vt(c,o);return M0(e,t,n,u,f,s,r)}else{let u=Da(i,l),f=yM[u],p=n.direction[f]>=0,x,g;p?(x=ft(i),g=dt(i,l)):(x=dt(i,l),g=ft(i));let b=Rn(x,a,n,s,r)?kd(x,e,t,n,s,r):null;if(b){let S=b.point[f];if(p?S<=a[g+u]:S>=a[g+u+3])return b}let _=Rn(g,a,n,s,r)?kd(g,e,t,n,s,r):null;return b&&_?b.distance<=_.distance?b:_:b||_||null}}var Gh=new st,Va=new bn,Wa=new bn,hl=new Se,P0=new zt,Hh=new zt;function I0(i,e,t,n){et.setBuffer(i._roots[e]);let s=Fd(0,i,t,n);return et.clearBuffer(),s}function Fd(i,e,t,n,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=et,l=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),P0.set(t.boundingBox.min,t.boundingBox.max,n),s=P0),rt(l,a)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,p=t.attributes.position,x=gt(i,o),g=vt(l,a);if(hl.copy(n).invert(),t.boundsTree)return Tt(i,r,Hh),Hh.matrix.copy(hl),Hh.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:b=>Hh.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let v=x*3,_=(g+x)*3;v<_;v+=3)if(Ct(Wa,v,u,f),Wa.needsUpdate=!0,b.intersectsTriangle(Wa))return!0;return!1}});{let m=Zs(t);for(let b=x*3,v=(g+x)*3;b<v;b+=3){Ct(Va,b,u,f),Va.a.applyMatrix4(hl),Va.b.applyMatrix4(hl),Va.c.applyMatrix4(hl),Va.needsUpdate=!0;for(let _=0,S=m*3;_<S;_+=3)if(Ct(Wa,_,d,p),Wa.needsUpdate=!0,Va.intersectsTriangle(Wa))return!0}}}else{let h=ft(i),u=dt(i,o);return Tt(h,r,Gh),!!(s.intersectsBox(Gh)&&Fd(h,e,t,n,s)||(Tt(u,r,Gh),s.intersectsBox(Gh)&&Fd(u,e,t,n,s)))}}var Vh=new Se,Ud=new zt,ul=new zt,_M=new B,vM=new B,SM=new B,MM=new B;function L0(i,e,t,n={},s={},r=0,a=1/0){e.boundingBox||e.computeBoundingBox(),Ud.set(e.boundingBox.min,e.boundingBox.max,t),Ud.needsUpdate=!0;let o=i.geometry,l=o.attributes.position,c=o.index,h=e.attributes.position,u=e.index,f=Fn.getPrimitive(),d=Fn.getPrimitive(),p=_M,x=vM,g=null,m=null;s&&(g=SM,m=MM);let b=1/0,v=null,_=null;return Vh.copy(t).invert(),ul.matrix.copy(Vh),i.shapecast({boundsTraverseOrder:S=>Ud.distanceToBox(S),intersectsBounds:(S,w,y)=>y<b&&y<a?(w&&(ul.min.copy(S.min),ul.max.copy(S.max),ul.needsUpdate=!0),!0):!1,intersectsRange:(S,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:M=>ul.distanceToBox(M),intersectsBounds:(M,C,A)=>A<b&&A<a,intersectsRange:(M,C)=>{for(let A=M,R=M+C;A<R;A++){Ct(d,3*A,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let P=S,N=S+w;P<N;P++){Ct(f,3*P,c,l),f.needsUpdate=!0;let L=f.distanceToTriangle(d,p,g);if(L<b&&(x.copy(p),m&&m.copy(g),b=L,v=P,_=A),L<r)return!0}}}});{let y=Zs(e);for(let M=0,C=y;M<C;M++){Ct(d,3*M,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let A=S,R=S+w;A<R;A++){Ct(f,3*A,c,l),f.needsUpdate=!0;let P=f.distanceToTriangle(d,p,g);if(P<b&&(x.copy(p),m&&m.copy(g),b=P,v=A,_=M),P<r)return!0}}}}}),Fn.releasePrimitive(f),Fn.releasePrimitive(d),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=v,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(Vh),x.applyMatrix4(Vh),s.distance=x.sub(s.point).length(),s.faceIndex=_),n)}function D0(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,r,a,o,l,c=0,h=i._roots;for(let f=0,d=h.length;f<d;f++)r=h[f],a=new Uint32Array(r),o=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(f,d,p=!1){let x=f*2;if(rt(x,o)){let g=gt(f,a),m=vt(x,o),b=1/0,v=1/0,_=1/0,S=-1/0,w=-1/0,y=-1/0;for(let M=g,C=g+m;M<C;M++){let A=3*i.resolveTriangleIndex(M);for(let R=0;R<3;R++){let P=A+R;P=n?n[P]:P;let N=s.getX(P),L=s.getY(P),U=s.getZ(P);N<b&&(b=N),N>S&&(S=N),L<v&&(v=L),L>w&&(w=L),U<_&&(_=U),U>y&&(y=U)}}return l[f+0]!==b||l[f+1]!==v||l[f+2]!==_||l[f+3]!==S||l[f+4]!==w||l[f+5]!==y?(l[f+0]=b,l[f+1]=v,l[f+2]=_,l[f+3]=S,l[f+4]=w,l[f+5]=y,!0):!1}else{let g=ft(f),m=dt(f,a),b=p,v=!1,_=!1;if(e){if(!b){let A=g/8+d/32,R=m/8+d/32;v=e.has(A),_=e.has(R),b=!v&&!_}}else v=!0,_=!0;let S=b||v,w=b||_,y=!1;S&&(y=u(g,d,b));let M=!1;w&&(M=u(m,d,b));let C=y||M;if(C)for(let A=0;A<3;A++){let R=g+A,P=m+A,N=l[R],L=l[R+3],U=l[P],V=l[P+3];l[f+A]=N<U?N:U,l[f+A+3]=L>V?L:V}return C}}}function N0(i,e,t,n,s,r,a){et.setBuffer(i._roots[e]),Rn(0,et.float32Array,n,r,a)&&Od(0,i,t,n,s,r,a),et.clearBuffer()}function Od(i,e,t,n,s,r,a){let{float32Array:o,uint16Array:l,uint32Array:c}=et,h=i*2;if(rt(h,l)){let f=gt(i,c),d=vt(h,l);T0(e,t,n,f,d,s,r,a)}else{let f=ft(i);Rn(f,o,n,r,a)&&Od(f,e,t,n,s,r,a);let d=dt(i,c);Rn(d,o,n,r,a)&&Od(d,e,t,n,s,r,a)}}var wM=["x","y","z"];function k0(i,e,t,n,s,r){et.setBuffer(i._roots[e]);let a=null;return Rn(0,et.float32Array,n,s,r)&&(a=zd(0,i,t,n,s,r)),et.clearBuffer(),a}function zd(i,e,t,n,s,r){let{float32Array:a,uint16Array:o,uint32Array:l}=et,c=i*2;if(rt(c,o)){let u=gt(i,l),f=vt(c,o);return A0(e,t,n,u,f,s,r)}else{let u=Da(i,l),f=wM[u],p=n.direction[f]>=0,x,g;p?(x=ft(i),g=dt(i,l)):(x=dt(i,l),g=ft(i));let b=Rn(x,a,n,s,r)?zd(x,e,t,n,s,r):null;if(b){let S=b.point[f];if(p?S<=a[g+u]:S>=a[g+u+3])return b}let _=Rn(g,a,n,s,r)?zd(g,e,t,n,s,r):null;return b&&_?b.distance<=_.distance?b:_:b||_||null}}var Wh=new st,qa=new bn,Xa=new bn,fl=new Se,F0=new zt,qh=new zt;function U0(i,e,t,n){et.setBuffer(i._roots[e]);let s=Gd(0,i,t,n);return et.clearBuffer(),s}function Gd(i,e,t,n,s=null){let{float32Array:r,uint16Array:a,uint32Array:o}=et,l=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),F0.set(t.boundingBox.min,t.boundingBox.max,n),s=F0),rt(l,a)){let h=e.geometry,u=h.index,f=h.attributes.position,d=t.index,p=t.attributes.position,x=gt(i,o),g=vt(l,a);if(fl.copy(n).invert(),t.boundsTree)return Tt(i,r,qh),qh.matrix.copy(fl),qh.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:b=>qh.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let v=x,_=g+x;v<_;v++)if(Ct(Xa,3*e.resolveTriangleIndex(v),u,f),Xa.needsUpdate=!0,b.intersectsTriangle(Xa))return!0;return!1}});{let m=Zs(t);for(let b=x,v=g+x;b<v;b++){let _=e.resolveTriangleIndex(b);Ct(qa,3*_,u,f),qa.a.applyMatrix4(fl),qa.b.applyMatrix4(fl),qa.c.applyMatrix4(fl),qa.needsUpdate=!0;for(let S=0,w=m*3;S<w;S+=3)if(Ct(Xa,S,d,p),Xa.needsUpdate=!0,qa.intersectsTriangle(Xa))return!0}}}else{let h=ft(i),u=dt(i,o);return Tt(h,r,Wh),!!(s.intersectsBox(Wh)&&Gd(h,e,t,n,s)||(Tt(u,r,Wh),s.intersectsBox(Wh)&&Gd(u,e,t,n,s)))}}var Xh=new Se,Hd=new zt,dl=new zt,EM=new B,TM=new B,AM=new B,RM=new B;function O0(i,e,t,n={},s={},r=0,a=1/0){e.boundingBox||e.computeBoundingBox(),Hd.set(e.boundingBox.min,e.boundingBox.max,t),Hd.needsUpdate=!0;let o=i.geometry,l=o.attributes.position,c=o.index,h=e.attributes.position,u=e.index,f=Fn.getPrimitive(),d=Fn.getPrimitive(),p=EM,x=TM,g=null,m=null;s&&(g=AM,m=RM);let b=1/0,v=null,_=null;return Xh.copy(t).invert(),dl.matrix.copy(Xh),i.shapecast({boundsTraverseOrder:S=>Hd.distanceToBox(S),intersectsBounds:(S,w,y)=>y<b&&y<a?(w&&(dl.min.copy(S.min),dl.max.copy(S.max),dl.needsUpdate=!0),!0):!1,intersectsRange:(S,w)=>{if(e.boundsTree){let y=e.boundsTree;return y.shapecast({boundsTraverseOrder:M=>dl.distanceToBox(M),intersectsBounds:(M,C,A)=>A<b&&A<a,intersectsRange:(M,C)=>{for(let A=M,R=M+C;A<R;A++){let P=y.resolveTriangleIndex(A);Ct(d,3*P,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let N=S,L=S+w;N<L;N++){let U=i.resolveTriangleIndex(N);Ct(f,3*U,c,l),f.needsUpdate=!0;let V=f.distanceToTriangle(d,p,g);if(V<b&&(x.copy(p),m&&m.copy(g),b=V,v=N,_=A),V<r)return!0}}}})}else{let y=Zs(e);for(let M=0,C=y;M<C;M++){Ct(d,3*M,u,h),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let A=S,R=S+w;A<R;A++){let P=i.resolveTriangleIndex(A);Ct(f,3*P,c,l),f.needsUpdate=!0;let N=f.distanceToTriangle(d,p,g);if(N<b&&(x.copy(p),m&&m.copy(g),b=N,v=A,_=M),N<r)return!0}}}}}),Fn.releasePrimitive(f),Fn.releasePrimitive(d),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=v,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(Xh),x.applyMatrix4(Xh),s.distance=x.sub(s.point).length(),s.faceIndex=_),n)}function Vd(i,e,t){return i===null?null:(i.point.applyMatrix4(e.matrixWorld),i.distance=i.point.distanceTo(t.ray.origin),i.object=e,i)}var jh=new zt,Kh=new ti,z0=new B,G0=new Se,H0=new B,Wd=["getX","getY","getZ"],ja=class i extends kh{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,s=e._roots,r=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=s.map(l=>l.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=r?r.slice():null):(o.roots=s,o.index=a?a.array:null,o.indirectBuffer=r),o}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:a}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let o=new i(t,{...n,[sl]:!0});if(o._roots=r,o._indirectBuffer=a||null,n.setIndex){let c=t.getIndex();if(c===null){let h=new mt(e.index,1,!1);t.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return o;function l(c){for(let h=0;h<c.length;h++){let u=c[h],f=new Uint32Array(u),d=new Uint16Array(u);for(let p=0,x=u.byteLength/32;p<x;p++){let g=8*p,m=2*g;rt(m,d)||(f[g+6]=f[g+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,c=(r?r[e]:e)*3,h=c+0,u=c+1,f=c+2;o&&(h=o[h],u=o[u],f=o[f]);for(let d=0;d<3;d++){let p=a[Wd[d]](h),x=a[Wd[d]](u),g=a[Wd[d]](f),m=p;x<m&&(m=x),g<m&&(m=g);let b=p;x>b&&(b=x),g>b&&(b=g),t[n+d]=m,t[n+d+3]=b}return t}computePrimitiveBounds(e,t,n){let s=this.geometry,r=this._indirectBuffer,a=s.attributes.position,o=s.index?s.index.array:null,l=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=a.array,h=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let f=["getX","getY","getZ"],d=n.offset;for(let p=e,x=e+t;p<x;p++){let m=(r?r[p]:p)*3,b=(p-d)*6,v=m+0,_=m+1,S=m+2;o&&(v=o[v],_=o[_],S=o[S]),l||(v=v*u+h,_=_*u+h,S=S*u+h);for(let w=0;w<3;w++){let y,M,C;l?(y=a[f[w]](v),M=a[f[w]](_),C=a[f[w]](S)):(y=c[v+w],M=c[_+w],C=c[S+w]);let A=y;M<A&&(A=M),C<A&&(A=C);let R=y;M>R&&(R=M),C>R&&(R=C);let P=(R-A)/2,N=w*2;n[b+N+0]=A+P,n[b+N+1]=P+(Math.abs(A)+P)*La}}return n}raycastObject3D(e,t,n=[]){let{material:s}=e;if(s===void 0)return;G0.copy(e.matrixWorld).invert(),Kh.copy(t.ray).applyMatrix4(G0),H0.setFromMatrixScale(e.matrixWorld),z0.copy(Kh.direction).multiply(H0);let r=z0.length(),a=t.near/r,o=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(Kh,s,a,o);l=Vd(l,e,t),l&&n.push(l)}else{let l=this.raycast(Kh,s,a,o);for(let c=0,h=l.length;c<h;c++){let u=Vd(l[c],e,t);u&&n.push(u)}}return n}refit(e=null){return(this.indirect?D0:E0)(this,e)}raycast(e,t=ni,n=0,s=1/0){let r=this._roots,a=[],o=this.indirect?N0:C0;for(let l=0,c=r.length;l<c;l++)o(this,l,t,e,a,n,s);return a}raycastFirst(e,t=ni,n=0,s=1/0){let r=this._roots,a=null,o=this.indirect?k0:B0;for(let l=0,c=r.length;l<c;l++){let h=o(this,l,t,e,n,s);h!=null&&(a==null||h.distance<a.distance)&&(a=h)}return a}intersectsGeometry(e,t){let n=!1,s=this._roots,r=this.indirect?U0:I0;for(let a=0,o=s.length;a<o&&(n=r(this,a,e,t),!n);a++);return n}shapecast(e){let t=Fn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?R0:w0});return Fn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:s,intersectsTriangles:r}=n,a=Fn.getPrimitive(),o=this.geometry.index,l=this.geometry.attributes.position,c=Fn.getPrimitive(),h=e.geometry.index,u=e.geometry.attributes.position;if(r){if(!(e instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let f=(d,p,x,g,m,b,v,_)=>{for(let S=x,w=x+g;S<w;S++){let y=e.resolveTriangleIndex(S);Ct(c,y*3,h,u),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let M=d,C=d+p;M<C;M++){let A=this.resolveTriangleIndex(M);if(Ct(a,A*3,o,l),a.needsUpdate=!0,r(a,c,A,y,m,b,v,_))return!0}}return!1};if(s){let d=s;s=function(p,x,g,m,b,v,_,S){return d(p,x,g,m,b,v,_,S)?!0:f(p,x,g,m,b,v,_,S)}}else s=f}return super.bvhcast(e,t,{intersectsRanges:s})}intersectsBox(e,t){return jh.set(e.min,e.max,t),jh.needsUpdate=!0,this.shapecast({intersectsBounds:n=>jh.intersectsBox(n),intersectsTriangle:n=>jh.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},s={},r=0,a=1/0){return(this.indirect?O0:L0)(this,e,t,n,s,r,a)}closestPointToPoint(e,t={},n=0,s=1/0){return g0(this,e,t,n,s)}};var Q2=parseInt("187")>=166,Ka={Mesh:Xe.prototype.raycast,Line:Hi.prototype.raycast,LineSegments:Ri.prototype.raycast,LineLoop:zs.prototype.raycast,Points:Ci.prototype.raycast,BatchedMesh:Io.prototype.raycast},xn=new Xe,Yh=[];function V0(i,e){if(this.isBatchedMesh)CM.call(this,i,e);else{let{geometry:t}=this;if(t.boundsTree)t.boundsTree.raycastObject3D(this,i,e);else{let n;if(this instanceof Xe)n=Ka.Mesh;else if(this instanceof Ri)n=Ka.LineSegments;else if(this instanceof zs)n=Ka.LineLoop;else if(this instanceof Hi)n=Ka.Line;else if(this instanceof Ci)n=Ka.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,e)}}}function CM(i,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;xn.material=this.material,xn.geometry=this.geometry;let a=xn.geometry.boundsTree,o=xn.geometry.drawRange;xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new $t);for(let l=0,c=n.length;l<c;l++){if(!this.getVisibleAt(l))continue;let h=n[l].geometryIndex;if(xn.geometry.boundsTree=t[h],this.getMatrixAt(l,xn.matrixWorld).premultiply(r),!xn.geometry.boundsTree){this.getBoundingBoxAt(h,xn.geometry.boundingBox),this.getBoundingSphereAt(h,xn.geometry.boundingSphere);let u=s[h];xn.geometry.setDrawRange(u.start,u.count)}xn.raycast(i,Yh);for(let u=0,f=Yh.length;u<f;u++){let d=Yh[u];d.object=this,d.batchId=l,e.push(d)}Yh.length=0}xn.geometry.boundsTree=a,xn.geometry.drawRange=o,xn.material=null,xn.geometry=null}else Ka.BatchedMesh.call(this,i,e)}function W0(i={}){let{type:e=ja}=i;return this.boundsTree=new e(this,i),this.boundsTree}function q0(){this.boundsTree=null}var qd=[22.9,35,46.4,50.9,57.9,60.9,63.5,65.9,68.1,70.2,72.9,74.5,76,77.3,78.4,80.2,81.3,82.2,83.1,84.5,85.1,85.7,86.5,87,87.5,87.9,88.4,88.8,89.2,89.6,89.9,90.4,90.7,91,91.3,91.6,92.1,92.3,92.6,92.8,93.1,93.4,93.6,93.8,94,94.3,94.4,94.6,94.7,94.9,95.1,95.2,95.3,95.4,95.5,95.6,95.7,95.8,95.9,96,96,96.1,96.2,96.3,96.4,96.5,96.5,96.6,96.7,96.8,96.8,96.9,97,97,97.1,97.1,97.2,97.2,97.2,97.3,97.3,97.3,97.4,97.4,97.4,97.5,97.5,97.5,97.5,97.6,97.6,97.6,97.6,97.7,97.7,97.7,97.7,97.7,97.7,97.8,97.8,97.8,97.8,97.8,97.8,97.9],Zi=[{name:"Courtyard paddock 1",type:"bullet",mount:"wall",pos:[13.8,2.7,19.64],yaw:65,tilt:12,hfov:60,range:30},{name:"Arena 1",type:"bullet",mount:"wall",pos:[-36.2,2.7,-15.7],yaw:-65,tilt:12,hfov:60,range:30},{name:"Courtyard paddock 2",type:"bullet",mount:"wall",pos:[29.94,2.7,10.2],yaw:155,tilt:12,hfov:60,range:30},{name:"Lunging ring 1",type:"bullet",mount:"pole",pos:[-36.2,4.5,-6.8],yaw:0,tilt:12,hfov:60,range:30},{name:"Block B aisle E2 1",type:"bullet",mount:"wall",pos:[38.8,2.7,10.46],yaw:90,tilt:12,hfov:60,range:30},{name:"Block A aisle 1",type:"dome",mount:"ceiling",pos:[-45.2,3.6,-1.8],yaw:45,tilt:30,hfov:100,range:18},{name:"Block B aisle E3 1",type:"bullet",mount:"wall",pos:[45.8,2.7,9.52],yaw:90,tilt:12,hfov:60,range:30},{name:"Block A aisle 2",type:"dome",mount:"ceiling",pos:[-45.2,3.6,-4.8],yaw:-90,tilt:30,hfov:100,range:18},{name:"Site east 1",type:"bullet",mount:"wall",pos:[29.94,2.7,-4.8],yaw:-130,tilt:12,hfov:60,range:30},{name:"Arena 2",type:"bullet",mount:"pole",pos:[-4.2,4.5,5.2],yaw:135,tilt:12,hfov:60,range:30},{name:"Courtyard paddock 3",type:"bullet",mount:"wall",pos:[32.8,2.7,10.46],yaw:115,tilt:12,hfov:60,range:30},{name:"Site west 1",type:"bullet",mount:"wall",pos:[-38.62,2.7,-7.8],yaw:-75,tilt:12,hfov:60,range:30},{name:"Site north-east 1",type:"bullet",mount:"wall",pos:[52.3,2.2,-20.8],yaw:155,tilt:12,hfov:60,range:30},{name:"Site north-west 1",type:"bullet",mount:"wall",pos:[-52.2,2.7,-20.19],yaw:-65,tilt:12,hfov:60,range:30},{name:"Service yard 1",type:"bullet",mount:"pole",pos:[-8.2,4.5,21.2],yaw:45,tilt:40,hfov:100,range:18},{name:"Site south-east 1",type:"bullet",mount:"wall",pos:[20.81,2.7,20.2],yaw:0,tilt:12,hfov:60,range:30},{name:"Block B north aisle",type:"bullet",mount:"wall",pos:[32.73,2.7,-13.8],yaw:155,tilt:12,hfov:60,range:30},{name:"Block B cross passage 1",type:"bullet",mount:"wall",pos:[50.85,2.7,-2.8],yaw:-180,tilt:25,hfov:100,range:18},{name:"Lunging ring 2",type:"bullet",mount:"pole",pos:[-4.2,4.5,9.2],yaw:90,tilt:25,hfov:60,range:30},{name:"Block A stalls",type:"bullet",mount:"wall",pos:[-39.2,2.7,-19.85],yaw:-65,tilt:12,hfov:60,range:30},{name:"Courtyard paddock 4",type:"bullet",mount:"wall",pos:[29.94,2.7,-8.8],yaw:-180,tilt:12,hfov:60,range:30},{name:"Site south-west 1",type:"bullet",mount:"pole",pos:[-20.2,4.5,9.2],yaw:90,tilt:12,hfov:60,range:30},{name:"Site north-east 2",type:"bullet",mount:"wall",pos:[51.8,2.7,-22.72],yaw:-115,tilt:12,hfov:60,range:30},{name:"Site north 1",type:"bullet",mount:"wall",pos:[11.8,2.7,-22.23],yaw:-140,tilt:40,hfov:100,range:18},{name:"Block A tack room 1",type:"dome",mount:"ceiling",pos:[-50.2,3.54,-19.8],yaw:-45,tilt:50,hfov:100,range:18},{name:"Site north-west 2",type:"bullet",mount:"wall",pos:[-21.2,2.7,-21.72],yaw:-140,tilt:40,hfov:100,range:18},{name:"Block B store 1",type:"bullet",mount:"wall",pos:[46.96,2.7,-18.8],yaw:-155,tilt:40,hfov:100,range:18},{name:"Block B aisle E1",type:"bullet",mount:"wall",pos:[30.8,2.7,10.46],yaw:65,tilt:40,hfov:100,range:18},{name:"Site north 2",type:"bullet",mount:"wall",pos:[.8,2.7,-22.1],yaw:-65,tilt:12,hfov:60,range:30},{name:"Block B tack room",type:"bullet",mount:"wall",pos:[35.8,2.7,-16.28],yaw:90,tilt:40,hfov:100,range:18},{name:"Service yard 2",type:"bullet",mount:"pole",pos:[-4.2,4.5,21.2],yaw:135,tilt:40,hfov:100,range:18},{name:"Block B aisle E2 2",type:"bullet",mount:"wall",pos:[37.36,2.7,7.2],yaw:-50,tilt:25,hfov:100,range:18},{name:"Arena 3",type:"bullet",mount:"wall",pos:[-32.2,2.7,-15.7],yaw:-90,tilt:12,hfov:60,range:30},{name:"Site west 2",type:"dome",mount:"ceiling",pos:[-51.2,3.21,-1.8],yaw:45,tilt:30,hfov:100,range:18},{name:"Courtyard paddock 5",type:"bullet",mount:"wall",pos:[19.96,2.7,20.2],yaw:130,tilt:12,hfov:60,range:30},{name:"Lunging ring 3",type:"bullet",mount:"pole",pos:[-.2,4.5,-6.8],yaw:135,tilt:25,hfov:100,range:18},{name:"Block B aisle E3 2",type:"bullet",mount:"wall",pos:[45.8,2.7,9.52],yaw:65,tilt:40,hfov:100,range:18},{name:"Site north-east 3",type:"bullet",mount:"wall",pos:[40.1,2.7,-22.8],yaw:-155,tilt:12,hfov:60,range:30},{name:"Site north-west 3",type:"bullet",mount:"wall",pos:[-38.62,2.7,-8.8],yaw:75,tilt:25,hfov:100,range:18},{name:"Block B store 2",type:"bullet",mount:"wall",pos:[50.8,2.7,-16.28],yaw:140,tilt:40,hfov:100,range:18},{name:"Site south-west 2",type:"bullet",mount:"pole",pos:[-20.2,4.5,13.2],yaw:-180,tilt:12,hfov:60,range:30},{name:"Site south-east 2",type:"bullet",mount:"wall",pos:[27.18,2.7,18.2],yaw:-180,tilt:12,hfov:60,range:30},{name:"Block B cross passage 2",type:"bullet",mount:"wall",pos:[35.8,2.7,2.66],yaw:65,tilt:40,hfov:100,range:18},{name:"Site south-east 3",type:"bullet",mount:"wall",pos:[36.34,2.7,19.2],yaw:25,tilt:12,hfov:100,range:18},{name:"Lunging ring 4",type:"bullet",mount:"pole",pos:[-16.2,4.5,1.2],yaw:0,tilt:25,hfov:60,range:30},{name:"Site south-west 3",type:"dome",mount:"ceiling",pos:[-51.2,3.21,10.2],yaw:-90,tilt:30,hfov:100,range:18},{name:"Site north 3",type:"bullet",mount:"wall",pos:[5.8,2.7,-22.16],yaw:-140,tilt:40,hfov:100,range:18},{name:"Site east 2",type:"bullet",mount:"wall",pos:[32.73,2.7,6.2],yaw:-130,tilt:12,hfov:60,range:30},{name:"Lunging ring 5",type:"bullet",mount:"pole",pos:[-36.2,4.5,-2.8],yaw:0,tilt:12,hfov:60,range:30},{name:"Courtyard paddock 6",type:"bullet",mount:"pole",pos:[19.8,4.5,13.2],yaw:90,tilt:12,hfov:60,range:30},{name:"Block B cross passage 3",type:"bullet",mount:"wall",pos:[42.8,2.7,2.66],yaw:115,tilt:40,hfov:100,range:18},{name:"Block B aisle E3 3",type:"bullet",mount:"wall",pos:[44.8,2.7,10.56],yaw:65,tilt:40,hfov:100,range:18},{name:"Block B stalls 1",type:"bullet",mount:"wall",pos:[44.25,2.7,-13.8],yaw:155,tilt:40,hfov:100,range:18},{name:"Site north-east 4",type:"bullet",mount:"wall",pos:[40.54,2.7,-22.8],yaw:-25,tilt:40,hfov:100,range:18},{name:"Block B stalls 2",type:"bullet",mount:"wall",pos:[50.8,2.7,2.66],yaw:115,tilt:25,hfov:60,range:30},{name:"Site north-west 4",type:"bullet",mount:"wall",pos:[-30.2,2.7,-20.33],yaw:15,tilt:12,hfov:60,range:30},{name:"Site north-west 5",type:"bullet",mount:"wall",pos:[-24.23,2.7,-21.8],yaw:155,tilt:12,hfov:60,range:30},{name:"Site north 4",type:"bullet",mount:"wall",pos:[8.8,2.7,-22.2],yaw:-15,tilt:12,hfov:60,range:30},{name:"Block B aisle E2 3",type:"bullet",mount:"wall",pos:[33.8,2.7,-12.39],yaw:40,tilt:12,hfov:100,range:18},{name:"Site south-east 4",type:"bullet",mount:"wall",pos:[27.18,2.7,11.2],yaw:-130,tilt:25,hfov:100,range:18},{name:"Block B cross passage 4",type:"bullet",mount:"wall",pos:[37.36,2.7,-4.8],yaw:-50,tilt:12,hfov:100,range:18},{name:"Site south",type:"bullet",mount:"pole",pos:[-.2,4.5,9.2],yaw:-180,tilt:25,hfov:60,range:30},{name:"Block B aisle E3 4",type:"bullet",mount:"wall",pos:[46.96,2.7,-7.8],yaw:-105,tilt:12,hfov:60,range:30},{name:"Lunging ring 6",type:"bullet",mount:"pole",pos:[-20.2,4.5,5.2],yaw:45,tilt:12,hfov:60,range:30},{name:"Site north-west 6",type:"bullet",mount:"wall",pos:[-36.2,2.7,-20.33],yaw:165,tilt:12,hfov:60,range:30},{name:"Block A aisle 3",type:"dome",mount:"ceiling",pos:[-45.2,3.6,-2.8],yaw:-135,tilt:30,hfov:100,range:18},{name:"Site south-east 5",type:"bullet",mount:"wall",pos:[19.96,2.7,20.2],yaw:-180,tilt:12,hfov:60,range:30},{name:"Block B wash bay",type:"bullet",mount:"wall",pos:[44.99,2.7,-.8],yaw:0,tilt:12,hfov:60,range:30},{name:"Lunging ring 7",type:"bullet",mount:"pole",pos:[-.2,4.5,-10.8],yaw:-135,tilt:40,hfov:100,range:18},{name:"Arena 4",type:"bullet",mount:"wall",pos:[-38.62,2.7,-4.8],yaw:50,tilt:12,hfov:60,range:30},{name:"Block B stalls 3",type:"bullet",mount:"wall",pos:[33.8,2.7,10.46],yaw:15,tilt:40,hfov:60,range:30},{name:"Arena 5",type:"bullet",mount:"pole",pos:[-28.2,4.5,13.2],yaw:90,tilt:12,hfov:60,range:30},{name:"Lunging ring 8",type:"bullet",mount:"pole",pos:[-16.2,4.5,5.2],yaw:90,tilt:12,hfov:60,range:30},{name:"Block B store 3",type:"bullet",mount:"wall",pos:[44.8,2.7,-16.28],yaw:90,tilt:12,hfov:100,range:18},{name:"Water treatment",type:"bullet",mount:"pole",pos:[-4.2,4.5,17.2],yaw:-180,tilt:12,hfov:60,range:30},{name:"Block B stalls 4",type:"bullet",mount:"wall",pos:[33.8,2.7,-8.5],yaw:65,tilt:12,hfov:100,range:18},{name:"Site north 5",type:"bullet",mount:"wall",pos:[.8,2.7,-22.1],yaw:-140,tilt:25,hfov:100,range:18},{name:"Block B stalls 5",type:"bullet",mount:"wall",pos:[48.8,2.7,-12.39],yaw:90,tilt:25,hfov:60,range:30},{name:"Site north-west 7",type:"bullet",mount:"wall",pos:[-24.23,2.7,-21.8],yaw:-130,tilt:40,hfov:100,range:18},{name:"Block B aisle E3 5",type:"bullet",mount:"wall",pos:[44.99,2.7,6.2],yaw:50,tilt:40,hfov:100,range:18},{name:"Block B stalls 6",type:"bullet",mount:"wall",pos:[35.8,2.7,-4.61],yaw:90,tilt:40,hfov:60,range:30},{name:"Block A aisle 4",type:"bullet",mount:"wall",pos:[-46.4,2.7,3.2],yaw:-75,tilt:40,hfov:100,range:18},{name:"Arena 6",type:"bullet",mount:"pole",pos:[-36.2,4.5,13.2],yaw:45,tilt:12,hfov:60,range:30},{name:"Site north 6",type:"bullet",mount:"wall",pos:[14.8,2.7,-22.27],yaw:-165,tilt:12,hfov:60,range:30},{name:"Block A tack room 2",type:"dome",mount:"ceiling",pos:[-50.2,3.54,-16.8],yaw:45,tilt:30,hfov:100,range:18},{name:"Block B stalls 7",type:"bullet",mount:"wall",pos:[30.67,2.7,-12.8],yaw:50,tilt:40,hfov:100,range:18},{name:"Arena 7",type:"bullet",mount:"wall",pos:[-38.62,2.7,-8.8],yaw:0,tilt:12,hfov:60,range:30},{name:"Block B store 4",type:"bullet",mount:"wall",pos:[48.8,2.7,-16.28],yaw:40,tilt:25,hfov:60,range:30},{name:"Service yard 3",type:"bullet",mount:"pole",pos:[-4.2,4.5,9.2],yaw:-45,tilt:40,hfov:60,range:30},{name:"Service yard 4",type:"bullet",mount:"pole",pos:[-8.2,4.5,21.2],yaw:135,tilt:25,hfov:60,range:30},{name:"Service yard 5",type:"bullet",mount:"pole",pos:[-4.2,4.5,13.2],yaw:-180,tilt:25,hfov:60,range:30},{name:"Lockers forecourt",type:"bullet",mount:"pole",pos:[-16.2,4.5,-6.8],yaw:90,tilt:25,hfov:60,range:30},{name:"Block B stalls 8",type:"bullet",mount:"wall",pos:[35.8,2.7,6.56],yaw:90,tilt:40,hfov:60,range:30},{name:"Block A aisle 5",type:"dome",mount:"ceiling",pos:[-45.2,3.6,-1.8],yaw:-45,tilt:30,hfov:100,range:18},{name:"Block B aisle E2 4",type:"bullet",mount:"wall",pos:[42.8,2.7,-8.5],yaw:165,tilt:25,hfov:60,range:30},{name:"Site north 7",type:"bullet",mount:"wall",pos:[3.8,2.7,-22.14],yaw:-90,tilt:25,hfov:100,range:18},{name:"Site north 8",type:"bullet",mount:"wall",pos:[2.8,2.7,-22.12],yaw:-140,tilt:40,hfov:100,range:18},{name:"Courtyard paddock 7",type:"bullet",mount:"wall",pos:[32.73,2.7,6.2],yaw:130,tilt:12,hfov:60,range:30},{name:"Site north-west 8",type:"bullet",mount:"wall",pos:[-18.2,2.7,-21.87],yaw:-165,tilt:25,hfov:100,range:18},{name:"Block B stalls 9",type:"bullet",mount:"wall",pos:[42.8,2.7,6.51],yaw:115,tilt:25,hfov:100,range:18},{name:"Block B stalls 10",type:"bullet",mount:"wall",pos:[44.25,2.7,9.2],yaw:-155,tilt:40,hfov:60,range:30},{name:"Block B stalls 11",type:"bullet",mount:"wall",pos:[44.25,2.7,-5.8],yaw:-155,tilt:40,hfov:60,range:30},{name:"Block B west aisle",type:"bullet",mount:"wall",pos:[8.8,2.7,-22.2],yaw:-115,tilt:25,hfov:100,range:18},{name:"Lunging ring 9",type:"bullet",mount:"pole",pos:[-4.2,4.5,5.2],yaw:90,tilt:12,hfov:100,range:18},{name:"Service yard 6",type:"bullet",mount:"pole",pos:[-4.2,4.5,9.2],yaw:-135,tilt:40,hfov:100,range:18}],Xd=[{name:"Box A1",box:!0,type:"dome",mount:"wall",pos:[-48.8,2.9,10.98],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box A2",box:!0,type:"dome",mount:"wall",pos:[-39.17,2.6,10.96],yaw:135,tilt:37.5,hfov:90,range:6},{name:"Box A3",box:!0,type:"dome",mount:"wall",pos:[-48.91,2.9,7.11],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box A4",box:!0,type:"dome",mount:"wall",pos:[-39.17,2.6,7.1],yaw:135,tilt:37.5,hfov:90,range:6},{name:"Box A5",box:!0,type:"dome",mount:"wall",pos:[-48.79,2.9,3.22],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box A6",box:!0,type:"dome",mount:"wall",pos:[-39.18,2.6,3.24],yaw:135,tilt:37.5,hfov:90,range:6},{name:"Box A7",box:!0,type:"dome",mount:"wall",pos:[-48.79,2.9,-4.56],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box A8",box:!0,type:"dome",mount:"wall",pos:[-39.18,2.6,-4.61],yaw:135,tilt:37.5,hfov:90,range:6},{name:"Box A9",box:!0,type:"dome",mount:"wall",pos:[-48.9,2.9,-8.44],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box A10",box:!0,type:"dome",mount:"wall",pos:[-39.17,2.6,-8.46],yaw:135,tilt:37.5,hfov:90,range:6},{name:"Box A11",box:!0,type:"dome",mount:"wall",pos:[-48.91,2.9,-12.35],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box A12",box:!0,type:"dome",mount:"wall",pos:[-39.17,2.6,-12.34],yaw:135,tilt:37.5,hfov:90,range:6},{name:"Box A13",box:!0,type:"dome",mount:"wall",pos:[-34.87,2.9,-16.33],yaw:37.5,tilt:45.2,hfov:120,range:6},{name:"Box A14",box:!0,type:"dome",mount:"wall",pos:[-27.47,2.9,-18],yaw:-180,tilt:51.2,hfov:120,range:6},{name:"Box A15",box:!0,type:"dome",mount:"wall",pos:[-23.58,2.9,-18],yaw:-180,tilt:51.2,hfov:120,range:6},{name:"Box B1",box:!0,type:"dome",mount:"wall",pos:[5.97,2.9,8.72],yaw:-180,tilt:51.2,hfov:100,range:6},{name:"Box B2",box:!0,type:"dome",mount:"wall",pos:[5.85,2.9,3.23],yaw:-135,tilt:41.6,hfov:120,range:6},{name:"Box B3",box:!0,type:"dome",mount:"wall",pos:[6.08,2.9,.97],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B4",box:!0,type:"dome",mount:"wall",pos:[4.18,2.9,-7.94],yaw:-90,tilt:51.2,hfov:120,range:6},{name:"Box B5",box:!0,type:"dome",mount:"wall",pos:[4.12,2.9,-11.86],yaw:-90,tilt:51.5,hfov:120,range:6},{name:"Box B6",box:!0,type:"dome",mount:"wall",pos:[6.1,2.9,-14.06],yaw:-180,tilt:51.2,hfov:120,range:6},{name:"Box B7",box:!0,type:"dome",mount:"wall",pos:[8.3,2.9,-16.14],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box B8",box:!0,type:"dome",mount:"wall",pos:[12.2,2.9,-16.17],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box B9",box:!0,type:"dome",mount:"wall",pos:[16.1,2.9,-16.14],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box B10",box:!0,type:"dome",mount:"wall",pos:[23.35,2.9,-16.15],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box B11",box:!0,type:"dome",mount:"wall",pos:[25.51,2.9,-16.17],yaw:37.5,tilt:45.2,hfov:120,range:6},{name:"Box B12",box:!0,type:"dome",mount:"wall",pos:[31.13,2.9,-16.19],yaw:90,tilt:51.2,hfov:120,range:6},{name:"Box B13",box:!0,type:"dome",mount:"wall",pos:[36.8,2.9,-13.97],yaw:-180,tilt:51.2,hfov:120,range:6},{name:"Box B14",box:!0,type:"dome",mount:"wall",pos:[44.46,2.9,-13.97],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B15",box:!0,type:"dome",mount:"wall",pos:[50.93,2.9,-13.97],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B16",box:!0,type:"dome",mount:"wall",pos:[33.27,2.9,-10.08],yaw:0,tilt:51.2,hfov:110,range:6},{name:"Box B17",box:!0,type:"dome",mount:"wall",pos:[44.46,2.9,-10.07],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B18",box:!0,type:"dome",mount:"wall",pos:[51.05,2.9,-10.07],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B19",box:!0,type:"dome",mount:"wall",pos:[33.27,2.9,-6.18],yaw:0,tilt:51.2,hfov:110,range:6},{name:"Box B20",box:!0,type:"dome",mount:"wall",pos:[44.46,2.9,-6.18],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B21",box:!0,type:"dome",mount:"wall",pos:[51.05,2.9,-6.18],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B22",box:!0,type:"dome",mount:"wall",pos:[36.8,2.9,1.09],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B23",box:!0,type:"dome",mount:"wall",pos:[44.43,2.9,1.08],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B24",box:!0,type:"dome",mount:"wall",pos:[49.26,2.9,-.66],yaw:-90,tilt:51.2,hfov:120,range:6},{name:"Box B25",box:!0,type:"dome",mount:"wall",pos:[36.81,2.9,4.98],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B26",box:!0,type:"dome",mount:"wall",pos:[42.67,2.9,6.72],yaw:90,tilt:51.2,hfov:110,range:6},{name:"Box B27",box:!0,type:"dome",mount:"wall",pos:[51.05,2.9,4.98],yaw:-180,tilt:51.2,hfov:110,range:6},{name:"Box B28",box:!0,type:"dome",mount:"wall",pos:[36.79,2.6,10.62],yaw:135,tilt:37.5,hfov:90,range:6},{name:"Box B29",box:!0,type:"dome",mount:"wall",pos:[44.44,2.9,7.14],yaw:-135.3,tilt:41.5,hfov:120,range:6},{name:"Box B30",box:!0,type:"dome",mount:"wall",pos:[50.87,2.9,7.13],yaw:-135,tilt:41.6,hfov:110,range:6}];var X0=[[0,8],[8,10],[10,12],[12,14],[14,16],[16,18]],pl=(i,e,t,n=[])=>Array.from({length:t-e+1},(s,r)=>`Box ${i}${e+r}`).filter(s=>!n.includes(s)),BM=[["Box A7","Box B23"],pl("A",1,15,["Box A7"]),pl("B",1,8),pl("B",9,16),[...pl("B",17,22),"Box B24"],pl("B",25,30)],PM=["2 boxes (one in each block) and the 8 area cameras that see the most of the site","the rest of Block A and the next 2 area cameras","boxes B1 to B8 and 2 more area cameras","boxes B9 to B16 and 2 more area cameras","boxes B17 to B22 and B24, and 2 more area cameras","boxes B25 to B30, the last 2 area cameras and any extras"],IM=["Pilot","Block A","Block B \xB7 1","Block B \xB7 2","Block B \xB7 3","Block B \xB7 4"],Qs=BM.map((i,e)=>({n:e+1,title:IM[e],note:PM[e],names:[...i,...Zi.slice(...X0[e]).map(t=>t.name)]})),LM=new Map(Qs.flatMap(i=>i.names.map(e=>[e,i.n]))),DM=Qs.length;function ml(i){let e=LM.get(i.name);return e||(i.box?0:DM)}var gl=[0,...X0.map(i=>i[1])];var j0=[[-50.62,-16,0,"Block A tack room"],[-50.56,-16,180,"Block A tack room"],[-50.36,-19.5,0,"Block A tack room"],[-50.36,-17,0,"Block A tack room"],[-50.36,-16.5,0,"Block A tack room"],[-50,-19.65,-90,"Block A tack room"],[-50,-16.33,90,"Block A tack room"],[-50,-16.01,-90,"Block A tack room"],[-49.5,-19.65,-90,"Block A tack room"],[-49.5,-16.33,90,"Block A tack room"],[-49.5,-16.01,-90,"Block A tack room"],[-48.5,-19.65,-90,"Block A tack room"],[-48.5,-16.33,90,"Block A tack room"],[-48.5,-16.01,-90,"Block A tack room"],[-47.5,-19.65,-90,"Block A tack room"],[-47.5,-16.33,90,"Block A tack room"],[-47.5,-16.01,-90,"Block A tack room"],[-47.08,-19.5,180,"Block A tack room"],[-47.08,-18.5,180,"Block A tack room"],[-47.08,-17.5,180,"Block A tack room"],[-46.5,-19.65,-90,"Block A aisle"],[-46.5,-18.24,90,"Block A aisle"],[-46.5,-17.92,-90,"Block A aisle"],[-46.5,10.87,90,"Block A aisle"],[-46.46,-19.5,0,"Block A aisle"],[-46.46,-18.5,0,"Block A aisle"],[-46.46,-17.5,0,"Block A aisle"],[-46.46,-16,0,"Block A aisle"],[-46.46,-15.5,0,"Block A aisle"],[-46.46,-13,0,"Block A aisle"],[-46.46,-12.5,0,"Block A aisle"],[-46.46,-11.5,0,"Block A aisle"],[-46.46,-9,0,"Block A aisle"],[-46.46,-8.5,0,"Block A aisle"],[-46.46,-7.5,0,"Block A aisle"],[-46.46,-5,0,"Block A aisle"],[-46.46,-4.5,0,"Block A aisle"],[-46.46,-.5,0,"Block A aisle"],[-46.46,.5,0,"Block A aisle"],[-46.46,2.5,0,"Block A aisle"],[-46.46,3.5,0,"Block A aisle"],[-46.46,4.5,0,"Block A aisle"],[-46.46,6.5,0,"Block A aisle"],[-46.46,7.5,0,"Block A aisle"],[-46.46,8.5,0,"Block A aisle"],[-46.46,10.5,0,"Block A aisle"],[-45.5,-19.65,-90,"Block A aisle"],[-44.5,-19.65,-90,"Block A aisle"],[-43.5,-19.65,-90,"Block A aisle"],[-43.5,10.87,90,"Block A aisle"],[-43.42,-18,180,"Block A aisle"],[-43.19,-19.5,180,"Block A aisle"],[-43.19,-17.5,180,"Block A aisle"],[-43.19,-16,180,"Block A aisle"],[-43.19,-15.5,180,"Block A aisle"],[-43.19,-13,180,"Block A aisle"],[-43.19,-12.5,180,"Block A aisle"],[-43.19,-11.5,180,"Block A aisle"],[-43.19,-9,180,"Block A aisle"],[-43.19,-8.5,180,"Block A aisle"],[-43.19,-7.5,180,"Block A aisle"],[-43.19,-5.5,180,"Block A aisle"],[-43.19,-4.5,180,"Block A aisle"],[-43.19,0,180,"Block A aisle"],[-43.19,.5,180,"Block A aisle"],[-43.19,2.5,180,"Block A aisle"],[-43.19,3.5,180,"Block A aisle"],[-43.19,4.5,180,"Block A aisle"],[-43.19,6.5,180,"Block A aisle"],[-43.19,7.5,180,"Block A aisle"],[-43.19,10.5,180,"Block A aisle"],[-43,-18.36,90,"Block A aisle"],[-43,-18.04,-90,"Block A aisle"],[-43,-17.32,-90,"Block A aisle"],[-43,-16.22,90,"Block A aisle"],[-43,-15.9,-90,"Block A aisle"],[-43,-15.07,90,"Block A aisle"],[-43,-14.75,-90,"Block A aisle"],[-43,-13.49,90,"Block A aisle"],[-43,-13.17,-90,"Block A aisle"],[-43,-11.18,90,"Block A aisle"],[-43,-10.86,-90,"Block A aisle"],[-43,-9.59,90,"Block A aisle"],[-43,-9.27,-90,"Block A aisle"],[-43,-7.28,90,"Block A aisle"],[-43,-6.96,-90,"Block A aisle"],[-43,-5.7,90,"Block A aisle"],[-43,-5.38,-90,"Block A aisle"],[-43,-4.55,90,"Block A aisle"],[-43,-4.23,-90,"Block A aisle"],[-43,-.63,90,"Block A aisle"],[-43,-.31,-90,"Block A aisle"],[-43,.51,90,"Block A aisle"],[-43,.83,-90,"Block A aisle"],[-43,2.1,90,"Block A aisle"],[-43,2.42,-90,"Block A aisle"],[-43,4.4,90,"Block A aisle"],[-43,4.72,-90,"Block A aisle"],[-43,5.98,90,"Block A aisle"],[-43,6.3,-90,"Block A aisle"],[-43,8.29,90,"Block A aisle"],[-43,8.61,-90,"Block A aisle"],[-43,9.87,90,"Block A aisle"],[-43,10.19,-90,"Block A aisle"],[-42.99,-18,0,"Block A aisle"],[-23.5,-19.53,-90,"Block A feed store"],[-23.5,-16.5,90,"Block A feed store"],[-23.5,-16.18,-90,"Block A feed store"],[-23.5,-16.12,90,"Block A feed store"],[-23.47,-19.5,180,"Block A feed store"],[-23.47,-18.5,180,"Block A feed store"],[-23.47,-17.5,180,"Block A feed store"],[-23.47,-16.5,180,"Block A feed store"],[-23.35,-19.5,0,"Block A feed store"],[-23.35,-18.5,0,"Block A feed store"],[-23.35,-17.5,0,"Block A feed store"],[-23.35,-16.5,0,"Block A feed store"],[-22.5,-19.65,-90,"Block A feed store"],[-22.07,-16,0,"Block A feed store"],[-20.86,-16,180,"Block A feed store"],[-20.54,-16,0,"Block A feed store"],[-20.5,-19.65,-90,"Block A feed store"],[-20.5,-16.38,90,"Block A feed store"],[-20.5,-16.06,-90,"Block A feed store"],[-19.95,-16,180,"Block A feed store"],[-19.83,-19.5,180,"Block A feed store"],[-19.83,-18.5,180,"Block A feed store"],[-19.83,-17.5,180,"Block A feed store"],[-19.51,-19.5,0,"Block A feed store"],[-19.51,-18.5,0,"Block A feed store"],[-19.51,-17.5,0,"Block A feed store"],[-19.51,-16.5,0,"Block A feed store"],[-19.5,-19.53,-90,"Block A feed store"],[-19.5,-16.5,90,"Block A feed store"],[-19.5,-16.18,-90,"Block A feed store"],[-17.5,14.78,-90,"Service store"],[-17.5,16.95,90,"Generator room"],[-17.5,17.11,-90,"Generator room"],[-17.5,23.12,90,"Generator room"],[-17.47,15,0,"Service store"],[-17.47,15.5,0,"Service store"],[-17.47,16.5,0,"Service store"],[-17.47,17.5,0,"Generator room"],[-17.47,18.5,0,"Generator room"],[-17.47,19.5,0,"Generator room"],[-17.47,20.5,0,"Generator room"],[-17.47,21.5,0,"Generator room"],[-17.47,22.5,0,"Generator room"],[-16.5,14.78,-90,"Service store"],[-16.5,16.95,90,"Generator room"],[-16.5,17.11,-90,"Generator room"],[-16.5,23.12,90,"Generator room"],[-15.5,14.78,-90,"Service store"],[-15.5,16.95,90,"Generator room"],[-15.5,17.11,-90,"Generator room"],[-15.5,23.12,90,"Generator room"],[-14.55,-20.5,0,"Tie bays"],[-14.55,-19.5,0,"Tie bays"],[-14.55,-18,0,"Tie bays"],[-14.55,-17.5,0,"Tie bays"],[-14.55,-16.5,0,"Tie bays"],[-14.5,-18.58,90,"Tie bays"],[-14.5,-17.96,-90,"Tie bays"],[-14.5,14.78,-90,"Service store"],[-14.5,16.95,90,"Generator room"],[-14.5,17.11,-90,"Generator room"],[-14.5,23.12,90,"Generator room"],[-13.71,17.5,180,"Generator room"],[-13.71,18.5,180,"Generator room"],[-13.71,21.5,180,"Generator room"],[-13.71,22.5,180,"Generator room"],[-13.62,-20,180,"Tie bays"],[-13.62,-19.5,180,"Tie bays"],[-13.5,14.78,-90,"Service store"],[-13.5,17.11,-90,"Generator room"],[-13.5,18.92,90,"Generator room"],[-13.5,19.24,-90,"Generator room"],[-13.5,21.01,90,"Generator room"],[-13.5,21.33,-90,"Generator room"],[-13.5,23,90,"Generator room"],[-13.48,-18,180,"Tie bays"],[-13.48,-17.5,180,"Tie bays"],[-13.48,-16.5,180,"Tie bays"],[-13.39,17.5,0,"Generator room"],[-13.39,18.5,0,"Generator room"],[-13.39,21.5,0,"Generator room"],[-13.39,22.5,0,"Generator room"],[-13.35,21,180,"Generator room"],[-13.11,-20,0,"Tie bays"],[-13.11,-19.5,0,"Tie bays"],[-13,-18.58,90,"Tie bays"],[-13,-18,0,"Tie bays"],[-13,-17.96,-90,"Tie bays"],[-13,-17.5,0,"Tie bays"],[-13,-16.5,0,"Tie bays"],[-13,16.95,90,"Electrical room"],[-12.99,21,0,"Electrical room"],[-12.5,-18.58,90,"Tie bays"],[-12.5,-17.96,-90,"Tie bays"],[-12.5,16.95,90,"Electrical room"],[-12.5,17.11,-90,"Electrical room"],[-12.5,23.12,90,"Electrical room"],[-12.18,-20,180,"Tie bays"],[-12.18,-19.5,180,"Tie bays"],[-12.04,-18,180,"Tie bays"],[-12.04,-17.5,180,"Tie bays"],[-12.04,-16.5,180,"Tie bays"],[-12,-20.62,90,"Tie bays"],[-12,-20.3,-90,"Tie bays"],[-12,-18.32,90,"Tie bays"],[-11.86,-20,0,"Tie bays"],[-11.86,-19.5,0,"Tie bays"],[-11.62,17,180,"Electrical room"],[-11.55,-18,0,"Tie bays"],[-11.55,-17.5,0,"Tie bays"],[-11.55,-16.5,0,"Tie bays"],[-11.5,-18.58,90,"Tie bays"],[-11.5,-17.96,-90,"Tie bays"],[-11.5,15.5,180,"Service store"],[-11.5,16.5,180,"Service store"],[-11.5,16.95,90,"Electrical room"],[-11.5,17.11,-90,"Electrical room"],[-11.5,17.5,180,"Electrical room"],[-11.5,18.5,180,"Electrical room"],[-11.5,21.5,180,"Electrical room"],[-11.5,22.5,180,"Electrical room"],[-11.5,23.12,90,"Electrical room"],[-11.24,15,180,"Service store"],[-11.24,21,180,"Electrical room"],[-10.74,-20,180,"Tie bays"],[-10.74,-19.5,180,"Tie bays"],[-10.6,-18,180,"Tie bays"],[-10.6,-17.5,180,"Tie bays"],[-10.6,-16.5,180,"Tie bays"],[-10.5,-20.62,90,"Tie bays"],[-10.5,-20.3,-90,"Tie bays"],[-10.5,-18.7,90,"Tie bays"],[-10.5,-18.38,-90,"Tie bays"],[-10.5,-15.85,90,"Tie bays"],[-10.42,-20,0,"Tie bays"],[-10.42,-19.5,0,"Tie bays"],[-10.11,-18,0,"Tie bays"],[-10.11,-17.5,0,"Tie bays"],[-10.11,-16.5,0,"Tie bays"],[-9.5,-18.58,90,"Tie bays"],[-9.5,-17.96,-90,"Tie bays"],[-9.29,-20,180,"Tie bays"],[-9.29,-19.5,180,"Tie bays"],[-9.15,-18,180,"Tie bays"],[-9.15,-17.5,180,"Tie bays"],[-9.15,-16.5,180,"Tie bays"],[-9,-20.62,90,"Tie bays"],[-9,-20.3,-90,"Tie bays"],[-9,-18.32,90,"Tie bays"],[-9,-15.85,90,"Tie bays"],[-8.97,-20,0,"Tie bays"],[-8.97,-19.5,0,"Tie bays"],[-8.67,-18,0,"Tie bays"],[-8.67,-17.5,0,"Tie bays"],[-8.67,-16.5,0,"Tie bays"],[-8.5,-18.58,90,"Tie bays"],[-8.5,-17.96,-90,"Tie bays"],[-7.85,-20,180,"Tie bays"],[-7.85,-19.5,180,"Tie bays"],[-7.71,-18,180,"Tie bays"],[-7.71,-17.5,180,"Tie bays"],[-7.71,-16.5,180,"Tie bays"],[-7.53,-20,0,"Tie bays"],[-7.53,-19.5,0,"Tie bays"],[-7.5,-20.62,90,"Tie bays"],[-7.5,-20.3,-90,"Tie bays"],[-7.5,-18.7,90,"Tie bays"],[-7.5,-18.38,-90,"Tie bays"],[-7.5,-18.32,90,"Tie bays"],[-7.5,-15.68,90,"Tie bays"],[-7.39,-18,0,"Tie bays"],[-7.39,-17.5,0,"Tie bays"],[-7.39,-16.5,0,"Tie bays"],[-7.33,-20,0,"Tie bays"],[-7.33,-19.5,0,"Tie bays"],[-6.5,-18.58,90,"Tie bays"],[-6.5,-17.96,-90,"Tie bays"],[-6.41,-20,180,"Tie bays"],[-6.41,-19.5,180,"Tie bays"],[-6.27,-18,180,"Tie bays"],[-6.27,-17.5,180,"Tie bays"],[-6.27,-16.5,180,"Tie bays"],[-6,-18.32,90,"Tie bays"],[-6,-15.68,90,"Tie bays"],[-5.95,-18,0,"Tie bays"],[-5.95,-17.5,0,"Tie bays"],[-5.95,-16.5,0,"Tie bays"],[-5.89,-20,0,"Tie bays"],[-5.89,-19.5,0,"Tie bays"],[-5.5,-18.58,90,"Tie bays"],[-5.5,-17.96,-90,"Tie bays"],[-4.96,-20,180,"Tie bays"],[-4.96,-19.5,180,"Tie bays"],[-4.82,-18,180,"Tie bays"],[-4.82,-17.5,180,"Tie bays"],[-4.82,-16.5,180,"Tie bays"],[-4.5,-18.33,90,"Tie bays"],[-4.5,-17.96,-90,"Tie bays"],[-4.5,-15.85,90,"Tie bays"],[-4.45,-20,0,"Tie bays"],[-4.45,-19.5,0,"Tie bays"],[-4.34,-18,0,"Tie bays"],[-4.34,-17.5,0,"Tie bays"],[-4.34,-16.5,0,"Tie bays"],[-4,-18.58,90,"Tie bays"],[-3.52,-20,180,"Tie bays"],[-3.52,-19.5,180,"Tie bays"],[-3.5,-18.58,90,"Tie bays"],[-3.5,-17.96,-90,"Tie bays"],[-3.38,-18,180,"Tie bays"],[-3.38,-17.5,180,"Tie bays"],[-3.38,-16.5,180,"Tie bays"],[-3,-20,0,"Tie bays"],[-3,-19.5,0,"Tie bays"],[-3,-15.85,90,"Tie bays"],[-2.89,-18,0,"Tie bays"],[-2.89,-17.5,0,"Tie bays"],[-2.89,-16.5,0,"Tie bays"],[-2.5,-18.58,90,"Tie bays"],[-2.5,-17.96,-90,"Tie bays"],[-2.08,-20,180,"Tie bays"],[-2.08,-19.5,180,"Tie bays"],[-1.93,-18,180,"Tie bays"],[-1.93,-17.5,180,"Tie bays"],[-1.93,-16.5,180,"Tie bays"],[-1.56,-20,0,"Tie bays"],[-1.56,-19.5,0,"Tie bays"],[-1.5,-18.58,90,"Tie bays"],[-1.5,-17.96,-90,"Tie bays"],[-1.45,-18,0,"Tie bays"],[-1.45,-17.5,0,"Tie bays"],[-1.45,-16.5,0,"Tie bays"],[-.63,-21,180,"Tie bays"],[-.63,-20.5,180,"Tie bays"],[-.63,-19.5,180,"Tie bays"],[-.5,-18.32,90,"Tie bays"],[-.5,-18,180,"Tie bays"],[-.5,-17.96,-90,"Tie bays"],[-.5,-17.5,180,"Tie bays"],[-.5,-16.5,180,"Tie bays"],[-.37,-18.5,180,"Tie bays"],[6.35,-15.5,180,"Block B west aisle"],[6.35,-13,180,"Block B west aisle"],[6.35,-12.5,180,"Block B west aisle"],[6.35,-11.5,180,"Block B west aisle"],[6.35,-9.5,180,"Block B west aisle"],[6.35,-8.5,180,"Block B west aisle"],[6.35,-7.5,180,"Block B west aisle"],[6.35,-5.5,180,"Block B west aisle"],[6.35,-4.5,180,"Block B west aisle"],[6.35,-1,180,"Block B west aisle"],[6.35,-.5,180,"Block B west aisle"],[6.35,2,180,"Block B west aisle"],[6.35,2.5,180,"Block B west aisle"],[6.35,3.5,180,"Block B west aisle"],[6.35,6,180,"Block B west aisle"],[6.35,6.5,180,"Block B west aisle"],[6.35,7.5,180,"Block B west aisle"],[6.37,-15.5,0,"Block B west aisle"],[6.37,-13,0,"Block B west aisle"],[6.37,-12.5,0,"Block B west aisle"],[6.37,-11.5,0,"Block B west aisle"],[6.37,-9.5,0,"Block B west aisle"],[6.37,-8.5,0,"Block B west aisle"],[6.37,-7.5,0,"Block B west aisle"],[6.37,-5.5,0,"Block B west aisle"],[6.37,-4.5,0,"Block B west aisle"],[6.37,-.5,0,"Block B west aisle"],[6.37,2,0,"Block B west aisle"],[6.37,2.5,0,"Block B west aisle"],[6.37,3.5,0,"Block B west aisle"],[6.37,6,0,"Block B west aisle"],[6.37,6.5,0,"Block B west aisle"],[6.37,7.5,0,"Block B west aisle"],[6.48,9.5,0,"Block B west aisle"],[6.48,10.5,0,"Block B west aisle"],[6.5,-15.49,-90,"Block B west aisle"],[6.5,-14.95,90,"Block B west aisle"],[6.5,-13.63,90,"Block B west aisle"],[6.5,-13.31,-90,"Block B west aisle"],[6.5,-11.06,90,"Block B west aisle"],[6.5,-10.74,-90,"Block B west aisle"],[6.5,-9.73,90,"Block B west aisle"],[6.5,-9.41,-90,"Block B west aisle"],[6.5,-7.14,90,"Block B west aisle"],[6.5,-6.82,-90,"Block B west aisle"],[6.5,-5.82,90,"Block B west aisle"],[6.5,-5.5,-90,"Block B west aisle"],[6.5,-4.41,90,"Block B west aisle"],[6.5,-4.09,-90,"Block B west aisle"],[6.5,-1.17,90,"Block B west aisle"],[6.5,-.85,-90,"Block B west aisle"],[6.5,.08,90,"Block B west aisle"],[6.5,.4,-90,"Block B west aisle"],[6.5,1.4,90,"Block B west aisle"],[6.5,1.72,-90,"Block B west aisle"],[6.5,3.99,90,"Block B west aisle"],[6.5,4.31,-90,"Block B west aisle"],[6.5,5.41,90,"Block B west aisle"],[6.5,5.73,-90,"Block B west aisle"],[6.5,7.99,90,"Block B west aisle"],[6.5,8.31,-90,"Block B west aisle"],[6.5,10.5,90,"Block B west aisle"],[6.51,5.5,0,"Block B west aisle"],[6.63,-12,0,"Block B west aisle"],[6.63,-8,0,"Block B west aisle"],[6.63,-1,0,"Block B west aisle"],[6.63,3,0,"Block B west aisle"],[6.63,7,0,"Block B west aisle"],[6.67,-15.5,0,"Block B west aisle"],[6.67,-13,0,"Block B west aisle"],[6.67,-11.5,0,"Block B west aisle"],[6.67,-9.5,0,"Block B west aisle"],[6.67,-7.5,0,"Block B west aisle"],[6.67,-5.5,0,"Block B west aisle"],[6.67,-4.5,0,"Block B west aisle"],[6.67,-.5,0,"Block B west aisle"],[6.67,2,0,"Block B west aisle"],[6.67,3.5,0,"Block B west aisle"],[6.67,7.5,0,"Block B west aisle"],[7,-15.61,-90,"Block B west aisle"],[7.5,10.5,90,"Block B west aisle"],[8.43,-13,180,"Block B west aisle"],[8.43,-12.5,180,"Block B west aisle"],[8.43,-11.5,180,"Block B west aisle"],[8.43,-9,180,"Block B west aisle"],[8.43,-8.5,180,"Block B west aisle"],[8.43,-7.5,180,"Block B west aisle"],[8.43,-5,180,"Block B west aisle"],[8.43,-4.5,180,"Block B west aisle"],[8.43,-1,180,"Block B west aisle"],[8.43,-.5,180,"Block B west aisle"],[8.43,2.5,180,"Block B west aisle"],[8.43,3.5,180,"Block B west aisle"],[8.43,6.5,180,"Block B west aisle"],[8.43,7.5,180,"Block B west aisle"],[8.43,10,180,"Block B west aisle"],[8.43,10.5,180,"Block B west aisle"],[9,-15.61,-90,"Block B north aisle"],[9,-13.78,90,"Block B north aisle"],[9.5,-15.61,-90,"Block B north aisle"],[9.5,-13.78,90,"Block B north aisle"],[10.5,-15.61,-90,"Block B north aisle"],[10.5,-13.78,90,"Block B north aisle"],[13,-15.61,-90,"Block B north aisle"],[13.5,-15.61,-90,"Block B north aisle"],[13.5,-13.78,90,"Block B north aisle"],[14.5,-15.61,-90,"Block B north aisle"],[14.5,-13.78,90,"Block B north aisle"],[17,-15.61,-90,"Block B north aisle"],[17.5,-15.61,-90,"Block B north aisle"],[17.5,-13.78,90,"Block B north aisle"],[18,-19.38,-90,"Block B passage"],[18,-16.34,90,"Block B passage"],[18.03,-19.5,180,"Block B passage"],[18.03,-18.5,180,"Block B passage"],[18.03,-17.5,180,"Block B passage"],[18.03,-16.5,180,"Block B passage"],[18.05,-19.5,0,"Block B passage"],[18.05,-18.5,0,"Block B passage"],[18.05,-17.5,0,"Block B passage"],[18.05,-16.5,0,"Block B passage"],[18.5,-19.5,-90,"Block B passage"],[19.5,-19.5,-90,"Block B passage"],[20.5,-19.5,-90,"Block B passage"],[21,-13.78,90,"Block B north aisle"],[21.08,-16.5,180,"Block B passage"],[21.09,-18.5,180,"Block B passage"],[21.09,-17.5,180,"Block B passage"],[21.1,-19.5,180,"Block B passage"],[21.5,-15.61,-90,"Block B north aisle"],[21.5,-13.78,90,"Block B north aisle"],[22.5,-15.61,-90,"Block B north aisle"],[24,-15.61,-90,"Block B north aisle"],[24.5,-15.61,-90,"Block B north aisle"],[24.5,-13.78,90,"Block B north aisle"],[25.5,-15.61,-90,"Block B north aisle"],[25.5,-13.78,90,"Block B north aisle"],[28,-15.61,-90,"Block B north aisle"],[28.5,-15.61,-90,"Block B north aisle"],[28.5,-13.78,90,"Block B north aisle"],[29.5,-15.61,-90,"Block B north aisle"],[29.5,-13.78,90,"Block B north aisle"],[30.45,-1.5,0,"Block B aisle E1"],[30.45,2,0,"Block B aisle E1"],[30.45,6,0,"Block B aisle E1"],[30.61,-13,0,"Block B aisle E1"],[30.61,-12.5,0,"Block B aisle E1"],[30.61,-11.5,0,"Block B aisle E1"],[30.61,-9,0,"Block B aisle E1"],[30.61,-8.5,0,"Block B aisle E1"],[30.61,-7.5,0,"Block B aisle E1"],[30.61,-5,0,"Block B aisle E1"],[30.61,-4.5,0,"Block B aisle E1"],[30.61,-1,0,"Block B aisle E1"],[30.61,-.5,0,"Block B aisle E1"],[30.61,2.5,0,"Block B aisle E1"],[30.61,3.5,0,"Block B aisle E1"],[30.61,6.5,0,"Block B aisle E1"],[30.61,7.5,0,"Block B aisle E1"],[30.61,10,0,"Block B aisle E1"],[30.61,10.5,0,"Block B aisle E1"],[31,10.52,90,"Block B aisle E1"],[31.5,10.52,90,"Block B aisle E1"],[32,-15.61,-90,"Block B north aisle"],[32.5,-15.61,-90,"Block B north aisle"],[32.5,10.52,90,"Block B aisle E1"],[32.78,10.5,180,"Block B aisle E1"],[32.79,-15.5,180,"Block B north aisle"],[32.79,-12.5,180,"Block B aisle E1"],[32.79,-11.5,180,"Block B aisle E1"],[32.79,-9.5,180,"Block B aisle E1"],[32.79,-8.5,180,"Block B aisle E1"],[32.79,-7.5,180,"Block B aisle E1"],[32.79,-5.5,180,"Block B aisle E1"],[32.79,-4.5,180,"Block B aisle E1"],[32.79,-.5,180,"Block B aisle E1"],[32.79,2.5,180,"Block B aisle E1"],[32.79,3.5,180,"Block B aisle E1"],[32.79,5.5,180,"Block B aisle E1"],[32.79,6.5,180,"Block B aisle E1"],[32.79,7.5,180,"Block B aisle E1"],[32.79,9.5,180,"Block B aisle E1"],[32.93,-13.5,180,"Block B aisle E1"],[32.93,1.5,180,"Block B aisle E1"],[32.95,-1,180,"Block B aisle E1"],[33,-15.49,-90,"Block B north aisle"],[33,-14.87,90,"Block B north aisle"],[33,-13.55,90,"Block B aisle E1"],[33,-13.23,-90,"Block B aisle E1"],[33,-12.45,90,"Block B aisle E1"],[33,-12.13,-90,"Block B aisle E1"],[33,-11.04,90,"Block B aisle E1"],[33,-10.72,-90,"Block B aisle E1"],[33,-9.72,90,"Block B aisle E1"],[33,-9.4,-90,"Block B aisle E1"],[33,-8.56,90,"Block B aisle E1"],[33,-8.24,-90,"Block B aisle E1"],[33,-8.02,90,"Block B aisle E1"],[33,-7.14,90,"Block B aisle E1"],[33,-6.82,-90,"Block B aisle E1"],[33,-5.83,90,"Block B aisle E1"],[33,-5.51,-90,"Block B aisle E1"],[33,-4.67,90,"Block B aisle E1"],[33,-4.35,-90,"Block B aisle E1"],[33,-.73,90,"Block B aisle E1"],[33,-.41,-90,"Block B aisle E1"],[33,.1,90,"Block B aisle E1"],[33,1.42,90,"Block B aisle E1"],[33,1.74,-90,"Block B aisle E1"],[33,2.62,90,"Block B aisle E1"],[33,2.94,-90,"Block B aisle E1"],[33,4.01,90,"Block B aisle E1"],[33,4.33,-90,"Block B aisle E1"],[33,5.33,90,"Block B aisle E1"],[33,5.65,-90,"Block B aisle E1"],[33,6.5,90,"Block B aisle E1"],[33,6.82,-90,"Block B aisle E1"],[33,7.04,90,"Block B aisle E1"],[33,7.91,90,"Block B aisle E1"],[33,8.23,-90,"Block B aisle E1"],[33,9.23,90,"Block B aisle E1"],[33,9.55,-90,"Block B aisle E1"],[33,10.39,90,"Block B aisle E1"],[33.27,-1,0,"Block B cross passage"],[33.41,-19.5,0,"Block B tack room"],[33.41,-18.5,0,"Block B tack room"],[33.41,-17.5,0,"Block B tack room"],[33.41,-16.5,0,"Block B tack room"],[33.5,-19.49,-90,"Block B tack room"],[33.5,-16.22,90,"Block B tack room"],[33.5,-15.9,-90,"Block B tack room"],[33.5,-3.93,-90,"Block B cross passage"],[33.5,-1.17,90,"Block B cross passage"],[33.5,-.85,-90,"Block B cross passage"],[33.53,-16,0,"Block B tack room"],[34.5,-16.22,90,"Block B tack room"],[34.5,-15.9,-90,"Block B tack room"],[34.5,-3.93,-90,"Block B cross passage"],[34.5,-1.17,90,"Block B cross passage"],[34.5,-.85,-90,"Block B cross passage"],[35.5,-19.65,-90,"Block B tack room"],[35.5,-16.22,90,"Block B tack room"],[35.5,-15.9,-90,"Block B tack room"],[35.5,-3.93,-90,"Block B cross passage"],[35.5,-1.17,90,"Block B cross passage"],[35.5,-.85,-90,"Block B cross passage"],[36,-19.49,-90,"Block B tack room"],[36.5,-19.49,-90,"Block B tack room"],[36.5,-16.22,90,"Block B tack room"],[36.5,-15.9,-90,"Block B tack room"],[36.5,-3.93,-90,"Block B cross passage"],[36.5,-1.17,90,"Block B cross passage"],[36.5,-.85,-90,"Block B cross passage"],[36.56,-16,180,"Block B tack room"],[36.56,-1,180,"Block B cross passage"],[36.68,-19.5,180,"Block B tack room"],[36.68,-18.5,180,"Block B tack room"],[36.68,-17,180,"Block B tack room"],[36.94,-4.5,180,"Block B aisle E2"],[36.98,-15.5,180,"Block B aisle E2"],[36.98,-13,180,"Block B aisle E2"],[36.98,-12.5,180,"Block B aisle E2"],[36.98,-11.5,180,"Block B aisle E2"],[36.98,-9,180,"Block B aisle E2"],[36.98,-8.5,180,"Block B aisle E2"],[36.98,-7.5,180,"Block B aisle E2"],[36.98,-5.5,180,"Block B aisle E2"],[36.98,-.5,180,"Block B aisle E2"],[36.98,2,180,"Block B aisle E2"],[36.98,2.5,180,"Block B aisle E2"],[36.98,3.5,180,"Block B aisle E2"],[36.98,6,180,"Block B aisle E2"],[36.98,6.5,180,"Block B aisle E2"],[36.98,7.5,180,"Block B aisle E2"],[36.98,10.5,180,"Block B aisle E2"],[36.99,10,180,"Block B aisle E2"],[37,-19.5,0,"Block B aisle E2"],[37,-18.62,90,"Block B aisle E2"],[37,-18.5,0,"Block B aisle E2"],[37,-18.3,-90,"Block B aisle E2"],[37,-17.41,90,"Block B aisle E2"],[37,-17.09,-90,"Block B aisle E2"],[37,-17,0,"Block B aisle E2"],[37,-16.5,0,"Block B aisle E2"],[37,-15.5,0,"Block B aisle E2"],[37,-15.49,-90,"Block B aisle E2"],[37,-15.07,90,"Block B aisle E2"],[37,-13.49,90,"Block B aisle E2"],[37,-13.17,-90,"Block B aisle E2"],[37,-13,0,"Block B aisle E2"],[37,-12.5,0,"Block B aisle E2"],[37,-12.46,90,"Block B aisle E2"],[37,-12.14,-90,"Block B aisle E2"],[37,-11.5,0,"Block B aisle E2"],[37,-11.18,90,"Block B aisle E2"],[37,-10.86,-90,"Block B aisle E2"],[37,-9.59,90,"Block B aisle E2"],[37,-9.27,-90,"Block B aisle E2"],[37,-9,0,"Block B aisle E2"],[37,-8.56,90,"Block B aisle E2"],[37,-8.5,0,"Block B aisle E2"],[37,-8.24,-90,"Block B aisle E2"],[37,-8.02,90,"Block B aisle E2"],[37,-7.5,0,"Block B aisle E2"],[37,-7.28,90,"Block B aisle E2"],[37,-6.96,-90,"Block B aisle E2"],[37,-5.7,90,"Block B aisle E2"],[37,-5.5,0,"Block B aisle E2"],[37,-5.38,-90,"Block B aisle E2"],[37,-4.67,90,"Block B aisle E2"],[37,-1.73,90,"Block B cross passage"],[37,-1.5,0,"Block B cross passage"],[37,-.5,0,"Block B aisle E2"],[37,-.43,-90,"Block B aisle E2"],[37,-.06,90,"Block B aisle E2"],[37,1.53,90,"Block B aisle E2"],[37,1.85,-90,"Block B aisle E2"],[37,2,0,"Block B aisle E2"],[37,2.5,0,"Block B aisle E2"],[37,2.59,90,"Block B aisle E2"],[37,2.91,-90,"Block B aisle E2"],[37,3.5,0,"Block B aisle E2"],[37,3.85,90,"Block B aisle E2"],[37,4.17,-90,"Block B aisle E2"],[37,5.44,90,"Block B aisle E2"],[37,5.76,-90,"Block B aisle E2"],[37,6,0,"Block B aisle E2"],[37,6.5,90,"Block B aisle E2"],[37,6.5,0,"Block B aisle E2"],[37,6.82,-90,"Block B aisle E2"],[37,7.04,90,"Block B aisle E2"],[37,7.5,0,"Block B aisle E2"],[37,7.77,90,"Block B aisle E2"],[37,8.09,-90,"Block B aisle E2"],[37,9.35,90,"Block B aisle E2"],[37,9.67,-90,"Block B aisle E2"],[37,10,0,"Block B aisle E2"],[37,10.4,90,"Block B aisle E2"],[37,10.5,0,"Block B aisle E2"],[37.3,-4.5,0,"Block B aisle E2"],[37.5,-19.49,-90,"Block B aisle E2"],[37.5,10.52,90,"Block B aisle E2"],[38.5,10.52,90,"Block B aisle E2"],[39.5,10.52,90,"Block B aisle E2"],[40,-19.49,-90,"Block B aisle E2"],[40.41,10.5,180,"Block B aisle E2"],[40.42,-19.5,180,"Block B aisle E2"],[40.42,-18.5,180,"Block B aisle E2"],[40.42,-17.5,180,"Block B aisle E2"],[40.42,-16.5,180,"Block B aisle E2"],[40.42,-15.5,180,"Block B aisle E2"],[40.42,-13,180,"Block B aisle E2"],[40.42,-12.5,180,"Block B aisle E2"],[40.42,-11.5,180,"Block B aisle E2"],[40.42,-9,180,"Block B aisle E2"],[40.42,-8.5,180,"Block B aisle E2"],[40.42,-7.5,180,"Block B aisle E2"],[40.42,-5.5,180,"Block B aisle E2"],[40.42,-4.5,180,"Block B aisle E2"],[40.42,-.5,180,"Block B aisle E2"],[40.42,2,180,"Block B aisle E2"],[40.42,2.5,180,"Block B aisle E2"],[40.42,3.5,180,"Block B aisle E2"],[40.42,6,180,"Block B aisle E2"],[40.42,6.5,180,"Block B aisle E2"],[40.42,7.5,180,"Block B aisle E2"],[40.42,10,180,"Block B aisle E2"],[40.5,-19.75,-90,"Block B aisle E2"],[40.58,-1,180,"Block B cross passage"],[40.85,-16,180,"Block B store"],[40.9,-1,0,"Block B cross passage"],[41,-19.49,-90,"Block B store"],[41,-15.95,90,"Block B store"],[41,-3.93,-90,"Block B cross passage"],[41,-1.17,90,"Block B cross passage"],[41,-.85,-90,"Block B cross passage"],[41.04,-19.5,0,"Block B store"],[41.04,-18.5,0,"Block B store"],[41.05,-17.5,0,"Block B store"],[41.05,-16.5,0,"Block B store"],[41.5,-19.49,-90,"Block B store"],[41.5,-16.22,90,"Block B store"],[41.5,-15.9,-90,"Block B store"],[41.5,-3.93,-90,"Block B cross passage"],[41.5,-1.17,90,"Block B cross passage"],[41.5,-.85,-90,"Block B cross passage"],[42,-19.65,-90,"Block B store"],[42.5,-16.22,90,"Block B store"],[42.5,-15.9,-90,"Block B store"],[42.5,-3.93,-90,"Block B cross passage"],[42.5,-1.17,90,"Block B cross passage"],[42.5,-.85,-90,"Block B cross passage"],[43.5,-19.49,-90,"Block B store"],[43.5,-16.22,90,"Block B store"],[43.5,-15.9,-90,"Block B store"],[43.5,-3.93,-90,"Block B cross passage"],[43.5,-1.17,90,"Block B cross passage"],[43.5,-.85,-90,"Block B cross passage"],[44.19,-16,180,"Block B store"],[44.45,-1,180,"Block B cross passage"],[44.5,-19.49,-90,"Block B store"],[44.5,-16.22,90,"Block B store"],[44.5,-3.93,-90,"Block B cross passage"],[44.5,-1.17,90,"Block B cross passage"],[44.5,-.85,-90,"Block B cross passage"],[44.51,-16,0,"Block B store"],[44.73,-16,180,"Block B store"],[44.77,-1,0,"Block B cross passage"],[44.93,-15.5,0,"Block B aisle E3"],[44.93,-14.5,0,"Block B aisle E3"],[44.93,-13.5,0,"Block B aisle E3"],[44.93,-12.5,0,"Block B aisle E3"],[44.93,-11.5,0,"Block B aisle E3"],[44.93,-10.5,0,"Block B aisle E3"],[44.93,-9.5,0,"Block B aisle E3"],[44.93,-8.5,0,"Block B aisle E3"],[44.93,-7.5,0,"Block B aisle E3"],[44.93,-6.5,0,"Block B aisle E3"],[44.93,-5.5,0,"Block B aisle E3"],[44.93,-4.5,0,"Block B aisle E3"],[44.93,-.5,0,"Block B aisle E3"],[44.93,.5,0,"Block B aisle E3"],[44.93,1.5,0,"Block B aisle E3"],[44.93,2.5,0,"Block B aisle E3"],[44.93,3.5,0,"Block B aisle E3"],[44.93,4.5,0,"Block B aisle E3"],[44.93,5.5,0,"Block B aisle E3"],[44.93,6.5,0,"Block B aisle E3"],[44.93,7.5,0,"Block B aisle E3"],[44.93,8.5,0,"Block B aisle E3"],[44.93,9.5,0,"Block B aisle E3"],[44.93,10.5,0,"Block B aisle E3"],[45,-15.9,-90,"Block B store"],[45,9.58,90,"Block B aisle E3"],[45,9.9,-90,"Block B aisle E3"],[45,10.62,90,"Block B aisle E3"],[45.5,-19.49,-90,"Block B store"],[45.5,-16.22,90,"Block B store"],[45.5,-15.9,-90,"Block B store"],[45.5,9.58,90,"Block B aisle E3"],[45.5,9.9,-90,"Block B aisle E3"],[45.5,10.62,90,"Block B aisle E3"],[46.5,-19.49,-90,"Block B store"],[46.5,-16.22,90,"Block B store"],[46.5,-15.9,-90,"Block B store"],[46.5,9.58,90,"Block B aisle E3"],[46.5,9.9,-90,"Block B aisle E3"],[46.5,10.62,90,"Block B aisle E3"],[46.9,-16,180,"Block B store"],[46.9,10,180,"Block B aisle E3"],[47.02,-19.5,180,"Block B store"],[47.02,-18.5,180,"Block B store"],[47.02,-17.5,180,"Block B store"],[47.02,-15.5,180,"Block B aisle E3"],[47.02,-13,180,"Block B aisle E3"],[47.02,-12.5,180,"Block B aisle E3"],[47.02,-11.5,180,"Block B aisle E3"],[47.02,-9,180,"Block B aisle E3"],[47.02,-8.5,180,"Block B aisle E3"],[47.02,-7.5,180,"Block B aisle E3"],[47.02,-5.5,180,"Block B aisle E3"],[47.02,-4.5,180,"Block B aisle E3"],[47.02,-1.5,180,"Block B cross passage"],[47.02,-.5,180,"Block B aisle E3"],[47.02,2,180,"Block B aisle E3"],[47.02,2.5,180,"Block B aisle E3"],[47.02,3.5,180,"Block B aisle E3"],[47.02,6,180,"Block B aisle E3"],[47.02,6.5,180,"Block B aisle E3"],[47.02,7.5,180,"Block B aisle E3"],[47.02,10.5,180,"Block B aisle E3"],[47.22,-16,0,"Block B store"],[47.5,-19.75,-90,"Block B store"],[47.63,-19.5,0,"Block B store"],[47.63,-18.5,0,"Block B store"],[47.63,-17.5,0,"Block B store"],[47.75,-16,0,"Block B store"],[48,-19.49,-90,"Block B store"],[48,-16.22,90,"Block B store"],[48,-15.9,-90,"Block B store"],[48.5,-19.49,-90,"Block B store"],[48.5,-16.22,90,"Block B store"],[48.5,-15.9,-90,"Block B store"],[49.5,-19.49,-90,"Block B store"],[49.5,-16.22,90,"Block B store"],[49.5,-15.9,-90,"Block B store"],[50.5,-19.49,-90,"Block B store"],[50.5,-16.22,90,"Block B store"],[50.5,-15.9,-90,"Block B store"],[50.91,-19.5,180,"Block B store"],[50.91,-18.5,180,"Block B store"],[50.91,-17.5,180,"Block B store"],[50.91,-16.5,180,"Block B store"],[51,-19.75,-90,"Block B store"],[51.11,-16,0,"Block B store"]];Xe.prototype.raycast=V0;_t.prototype.computeBoundsTree=W0;_t.prototype.disposeBoundsTree=q0;var ee=(i,e=document)=>e.querySelector(i),$n=(i,e=document)=>[...e.querySelectorAll(i)],Ze=Math.PI/180,Gt=(i,e,t)=>Math.max(e,Math.min(t,i)),fb="hcs_alain_stud_cams_v5",ir=1,Bs=3,iu=4,fp=ee("#gl"),Ce=null,Ts="";fp.addEventListener("webglcontextcreationerror",i=>{Ts=i.statusMessage||Ts},{once:!0});try{Ce=new vh({canvas:fp,antialias:!1,powerPreference:"default"}),Ce.capabilities.isWebGL2||(Ce.dispose(),Ce=null,Ts=Ts||"WebGL 2 is not supported")}catch(i){Ce=null,Ts=Ts||i.message||""}var Jn=!Ce,oo=!!Ce&&!/[?&]hq/.test(location.search)&&(()=>{let i=Ce.getContext(),e=i.getExtension("WEBGL_debug_renderer_info"),t=e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER);return/SwiftShader|llvmpipe|softpipe|Basic Render|Software/i.test(String(t))})(),kM=oo?.75:Math.min(window.devicePixelRatio||1,1.25),FM=oo?320:480;Ce&&(Ce.setPixelRatio(kM),Ce.setSize(window.innerWidth,window.innerHeight,!1),Ce.outputColorSpace=Et,Ce.toneMapping=Sa,Ce.toneMappingExposure=.8,Ce.shadowMap.enabled=!oo,Ce.shadowMap.type=Sr,Ce.shadowMap.autoUpdate=!1,Ce.autoClear=!1,fp.addEventListener("webglcontextlost",i=>{i.preventDefault(),ee("#hint").textContent="The browser stopped the 3D graphics. Reload the page to continue.",ee("#hint").hidden=!1}));var ot=new yr;ot.fog=new Eo(14212576,80,600);var dC=new Ae(1446673),db=new Ia;db.scale.setScalar(4e3);var Tl=new B;{let i=db.material.uniforms;i.turbidity.value=4,i.rayleigh.value=1.8,i.mieCoefficient.value=.004,i.mieDirectionalG.value=.8,Tl.setFromSphericalCoords(1,42*Ze,215*Ze),i.sunPosition.value.copy(Tl)}var UM=new Ae(14212576),OM=new Ae(6263753),Al=new Xe(new Ws(1500,32,16),new Nn({side:Wt,depthWrite:!1,fog:!1,uniforms:{h:{value:UM},z:{value:OM},sunDir:{value:Tl.clone().normalize()}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 h; uniform vec3 z; uniform vec3 sunDir; varying vec3 vD;
    void main(){ float t = clamp(vD.y, 0., 1.); vec3 c = mix(h, z, pow(t, 0.55));
      float s = max(dot(normalize(vD), sunDir), 0.); c += vec3(1.,.93,.8) * (pow(s, 600.) * 2.0 + pow(s, 12.) * 0.12);
      gl_FragColor = vec4(c, 1.); }`}));Al.renderOrder=-10;Al.frustumCulled=!1;Al.layers.enableAll();ot.add(Al);var K0=Al,Di=new Xe(new ga(2500,48),new nn({color:12887155,roughness:1}));Di.rotation.x=-Math.PI/2;Di.position.y=-.05;Di.receiveShadow=!1;Di.layers.enableAll();ot.add(Di);var zM=new Oo(16774372,10257506,1.1);ot.add(zM);var ns=new vr(16773336,2.6);ns.position.copy(Tl).multiplyScalar(120);ns.castShadow=!0;ns.shadow.mapSize.set(2048,2048);Object.assign(ns.shadow.camera,{left:-70,right:70,top:45,bottom:-45,near:1,far:320});ns.shadow.bias=-4e-4;ns.shadow.radius=2.5;ns.shadow.normalBias=.035;ns.shadow.camera.layers.enable(ir);ot.add(ns);ot.add(ns.target);if(Ce&&!oo){let i=new Ra(Ce),e=new yr,t=new Ia;t.scale.setScalar(1e3),Object.assign(t.material.uniforms.turbidity,{value:6}),t.material.uniforms.sunPosition.value.copy(Tl),e.add(t),ot.environment=i.fromScene(e,.02).texture,ot.environmentIntensity=.14}function $a(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function GM(i,e,t){let n=$a(t),s=new Float32Array((e+1)*(e+1));for(let a=0;a<s.length;a++)s[a]=n();for(let a=0;a<=e;a++)s[a*(e+1)+e]=s[a*(e+1)],s[e*(e+1)+a]=s[a];let r=new Float32Array(i*i);for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i*e,c=a/i*e,h=l|0,u=c|0,f=l-h,d=c-u;f=f*f*(3-2*f),d=d*d*(3-2*d);let p=s[u*(e+1)+h],x=s[u*(e+1)+h+1],g=s[(u+1)*(e+1)+h],m=s[(u+1)*(e+1)+h+1];r[a*i+o]=p+(x-p)*f+(g-p)*d+(p-x-g+m)*f*d}return r}function yi(i,e,t,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<t;o++){let l=GM(i,e<<o,n+o*17);for(let c=0;c<s.length;c++)s[c]+=l[c]*r;a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function _i(i,e,t,n=!0){let s=document.createElement("canvas");s.width=s.height=e;let r=s.getContext("2d"),a=r.createImageData(e,e);t(a.data,e,r),r.putImageData(a,0,0),t.post&&t.post(r,e);let o=new Hs(s);return o.colorSpace=Et,o.anisotropy=8,n&&(o.wrapS=o.wrapT=zi),o.name=i,o}var vi=(i,e,t)=>{t=Gt(t,0,255),i[e*4]=i[e*4+1]=i[e*4+2]=t,i[e*4+3]=255},jn={};function HM(){jn.plaster=_i("plaster",256,(e,t)=>{let n=yi(t,6,5,3),s=$a(3);for(let r=0;r<t*t;r++)vi(e,r,228+(n[r]-.5)*34+(s()-.5)*10)}),jn.concrete=_i("concrete",256,(e,t)=>{let n=yi(t,5,5,9),s=$a(5);for(let r=0;r<t*t;r++)vi(e,r,215+(n[r]-.5)*50+(s()-.5)*18)}),jn.sand=_i("sand",256,(e,t)=>{let n=yi(t,3,6,21),s=$a(7);for(let r=0;r<t*t;r++)vi(e,r,205+(n[r]-.5)*90+(s()-.5)*40)}),jn.shavings=_i("shavings",256,(e,t)=>{let n=yi(t,16,3,33),s=$a(11);for(let r=0;r<t*t;r++)vi(e,r,200+(n[r]-.5)*110+(s()-.5)*50)}),jn.tile=_i("tile",256,(e,t)=>{let n=yi(t,4,3,41);for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=s*t+r,o=r%(t/2)<2||s%(t/2)<2?150:228+(n[a]-.5)*30;vi(e,a,o)}}),jn.pavers=_i("pavers",256,(e,t)=>{let n=yi(t,6,3,51),s=t/4,r=t/8;for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a/r|0,h=(o+l%2*s/2)%s<3||a%r<3?120:205+(n[a*t+o]-.5)*60;vi(e,a*t+o,h)}}),jn.wood=_i("wood",256,(e,t)=>{let n=yi(t,8,4,61),s=t/6;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=r*t+a,l=a/s|0,h=175+(Math.sin(r/t*60+n[o]*12+l*3.1)*.5+.5)*55+(n[o]-.5)*40+l*37%23-11;a%s<2&&(h=90),vi(e,o,h)}}),jn.boards=_i("boards",256,(e,t)=>{let n=yi(t,8,4,71),s=t/8;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=r*t+a,l=185+Math.sin(r/t*40+n[o]*10)*25+(a/s|0)*29%30-15;a%s<2&&(l=95),vi(e,o,l)}}),jn.seam=_i("seam",256,(e,t)=>{let n=yi(t,4,3,81),s=t/8;for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=r*t+a,l=a%s,c=210+(n[o]-.5)*30;l<3?c=150:l<5&&(c=245),vi(e,o,c)}}),jn.marble=_i("marble",256,(e,t)=>{let n=yi(t,3,6,91);for(let s=0;s<t*t;s++){let r=Math.abs(Math.sin(n[s]*22));vi(e,s,238-Math.pow(1-r,8)*70)}}),jn.bark=_i("bark",256,(e,t)=>{let n=yi(t,6,4,101);for(let s=0;s<t;s++)for(let r=0;r<t;r++){let a=s*t+r;vi(e,a,170+Math.sin(s/t*50+n[a]*4)*45+(n[a]-.5)*50)}}),jn.stone=_i("stone",256,(e,t)=>{let n=yi(t,5,5,111),s=$a(13);for(let r=0;r<t*t;r++)vi(e,r,200+(n[r]-.5)*100+(s()-.5)*30)})}var Zd={Plaster_Cream:{c:13811872,r:.92,t:"plaster",m:2.5},Boundary_Wall_Stone:{c:13875347,r:.95,t:"stone",m:2.5},Concrete_Aisle:{c:10196620,r:.85,t:"concrete",m:2.5},Floor_Tile_Light:{c:13617598,r:.4,t:"tile",m:1.2},Wash_Bay_Tile:{c:8229272,r:.25,t:"tile",m:.8},Arena_Sand:{c:13940360,r:1,t:"sand",m:3},Desert:{c:13216121,r:1,t:"sand",m:18},Site_Compacted_Sand:{c:12558194,r:1,t:"sand",m:6},Steel_Black_Powdercoat:{c:1710879,r:.5,mt:.35},Steel_Post:{c:2763566,r:.4,mt:.6},Wood_Teak:{c:8013860,r:.55,t:"wood",m:1.2},Ceiling_Timber_Boards:{c:7227948,r:.8,t:"boards",m:2.4},Flat_Roof_Membrane:{c:12433582,r:.9,t:"concrete",m:3},Roof_Standing_Seam_Terracotta:{c:10109990,r:.45,mt:.3,t:"seam",m:4,seam:!0},Marble_Majlis:{c:15920870,r:.2,t:"marble",m:3},Bedding_Shavings:{c:15389594,r:1,t:"shavings",m:1.5},Asphalt:{c:3815997,r:.9,t:"concrete",m:2},Interlock_Paving:{c:10656656,r:.85,t:"pavers",m:.8},Steel_Galvanised:{c:11843774,r:.35,mt:.85},Brass_Plaque:{c:14067276,r:.3,mt:.9},Glass:{c:10470354,r:.05,mt:.1,op:.35},Paint_White:{c:15000798,r:.5},Lamp_Emissive:{c:16774108,r:.4,e:16774108,ei:2.2},Label_White:{c:16777215,r:.6},Palm_Trunk:{c:8019518,r:.95,t:"bark",m:1.5},Palm_Frond:{c:4683819,r:.7,ds:!0},Horse_Bay:{c:5909522,r:.5},Horse_Chestnut:{c:9060889,r:.5},Horse_Grey:{c:13618116,r:.55},Horse_Black:{c:1577743,r:.45}},jd={};function VM(i){if(jd[i])return jd[i];let e=Zd[i]||{c:13421772,r:.8},t=new nn({color:e.c,roughness:e.r,metalness:e.mt||0});return e.t&&(t.map=jn[e.t]),e.e&&(t.emissive=new Ae(e.e),t.emissiveIntensity=e.ei),e.op&&(t.transparent=!0,t.opacity=e.op,t.depthWrite=!1),e.ds&&(t.side=sn),t.name=i,jd[i]=t,t}function WM(i){let e=new _t,t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*3),r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++)s[a*3]=t.getX(a),s[a*3+1]=t.getY(a),s[a*3+2]=t.getZ(a),n&&(r[a*3]=n.getX(a),r[a*3+1]=n.getY(a),r[a*3+2]=n.getZ(a));if(e.setAttribute("position",new mt(s,3)),e.setAttribute("normal",new mt(r,3)),i.index){let a=new Uint32Array(i.index.count);for(let o=0;o<a.length;o++)a[o]=i.index.getX(o);e.setIndex(new mt(a,1))}else{let a=new Uint32Array(t.count);for(let o=0;o<a.length;o++)a[o]=o;e.setIndex(new mt(a,1))}return n||e.computeVertexNormals(),e}function qM(i,e,t){let n=i.attributes.position,s=i.attributes.normal,r=new Float32Array(n.count*2),a=1/e;for(let o=0;o<n.count;o++){let l=n.getX(o),c=n.getY(o),h=n.getZ(o),u=Math.abs(s.getX(o)),f=Math.abs(s.getY(o)),d=Math.abs(s.getZ(o)),p,x;t?u>d?(p=h,x=l):(p=l,x=h):f>=u&&f>=d?(p=l,x=h):u>=d?(p=h,x=c):(p=l,x=c),r[o*2]=p*a,r[o*2+1]=x*a}i.setAttribute("uv",new mt(r,2))}var H={mode:"walk",placing:null,selected:null,showCoverage:!1,showCables:!1,showRoofs:!0,mountHeight:2.8,walkFov:65,cams:[],nextId:1},De={pos:new B(12.5,0,5.2),yaw:38*Ze,pitch:-3*Ze,vel:new B,eye:1.65,flyY:1.65},ht={target:new B(0,0,0),radius:95,theta:-30*Ze,phi:52*Ze},Qi=null,Zh=new Set,Ke=new Yt(65,1,.05,900);Ke.layers.enable(ir);Ke.layers.enable(Bs);ot.add(Ke);var Ps=null,er=[],XM=[],pb=[],Qd=new Jt;ot.add(Qd);function jM(i){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d");t.beginPath(),t.arc(32,32,26,0,7),t.fillStyle=i,t.fill(),t.lineWidth=8,t.strokeStyle="#161311",t.stroke();let n=new Hs(e);return n.colorSpace=Et,n}var mb=(i,e)=>new Gs({size:i,sizeAttenuation:!1,map:jM(e),transparent:!0,alphaTest:.35,depthWrite:!1,toneMapped:!1,fog:!1}),ep=new Ci(new _t,mb(11,"#ecbf84")),Qh=new Ci(new _t,mb(18,"#2ecc71"));for(let i of[ep,Qh])i.layers.set(Bs),i.frustumCulled=!1,i.renderOrder=6,ot.add(i);var Fr=!0,gb="hcs_alain_stud_phase_v1",Kn=(()=>{try{let i=localStorage.getItem(gb),e=i===null?1:+i;return e>=0&&e<=Qs.length?e:1}catch{return 1}})(),lu=!1,Si=i=>!Kn||!ml(i)||ml(i)<=Kn,lo=()=>H.cams.filter(Si);function KM(){Fr=!1;let i=H.cams.filter(t=>t!==H.selected&&Si(t));ep.geometry.setAttribute("position",new xt(i.flatMap(t=>[t.pos.x,t.pos.y,t.pos.z]),3)),Qh.geometry.setAttribute("position",new xt(H.selected&&Si(H.selected)?H.selected.pos.toArray():[],3));let e=H.mode==="overview";for(let t of[ep,Qh])t.material.depthTest=!e,t.material.needsUpdate=!0;Qh.material.depthTest=!1,typeof Cs<"u"&&(Cs.material.depthTest=!e,Cs.renderOrder=e?5:0)}async function YM(){es(8,"Decoding model\u2026");let i=window.STABLE_GLB_B64,e=Uint8Array.from(atob(i),u=>u.charCodeAt(0));await vd.ready;let t=new wh;t.setMeshoptDecoder(vd),es(25,"Parsing geometry\u2026");let n=await new Promise((u,f)=>t.parse(e.buffer,"",u,f));es(45,"Building materials\u2026"),HM(),n.scene.updateMatrixWorld(!0);let s=new Map,r=[],a=/^(Walls_|Doors_|Lintels_|Windows_|Arena_Fence|Lunging_Ring_Wall|Lunging_Ring_CenterPost|Horse_|Stall_Feeders|Stall_HayRacks|FlatRoof_.*_Parapet|Roof_.*_GableWalls)/,o=[];n.scene.traverse(u=>{u.isMesh&&o.push(u)});for(let u of o){let f=u.parent&&u.parent!==n.scene?u.parent.name:u.name,d=u.material&&u.material.name||"Default",p=WM(u.geometry);if(p.applyMatrix4(u.matrixWorld),/^Palm_/.test(f)&&d==="Palm_Trunk"){p.computeBoundingBox();let m=p.boundingBox.getCenter(new B);pb.push([m.x,m.z,.45])}let x=/^(Roof_|FlatRoof_)/.test(f),g=d+(x?"|roof":"");if(s.has(g)||s.set(g,{mat:d,roof:x,geoms:[]}),s.get(g).geoms.push(p),a.test(f)){let m=new _t;m.setAttribute("position",p.attributes.position),m.setIndex(p.index),r.push(m)}}es(65,"Merging & lighting\u2026");for(let[u,f]of s){let d=Wf(f.geoms,!1),p=Zd[f.mat]||{};p.t&&qM(d,p.m||2,p.seam),d.computeBoundsTree();let x=new Xe(d,VM(f.mat));x.name=u;let g=/Desert|Site_Compacted/.test(f.mat);x.receiveShadow=!0,x.castShadow=!g&&f.mat!=="Glass"&&f.mat!=="Lamp_Emissive",f.roof&&(x.layers.set(ir),XM.push(x)),ot.add(x),er.push(x)}let l=er.find(u=>u.material.name==="Desert");l&&(ot.remove(l),er=er.filter(u=>u!==l));let c=jn.sand.clone();c.needsUpdate=!0,c.repeat.set(5e3/18,5e3/18),Di.material=new nn({color:Zd.Desert.c,roughness:1,map:c}),Di.receiveShadow=!0,Di.position.y=-.02,er.push(Di);let h=Wf(r.map(u=>(u.index,u)),!1);Ps=new ja(h),es(80,"Preparing minimap\u2026"),Ce.shadowMap.needsUpdate=!0}var As=(()=>{let i=new Jt,e=(c,h=.85)=>new Tn({color:c}),t=(c,h,u,f,d,p=i)=>{let x=new Xe(c,e(h));return x.position.set(u,f,d),p.add(x),x},n=(c,h,u,f,d,p)=>{let x=new Jt;return x.position.set(f,d,p),i.add(x),t(new Dn(c,h,c),u,0,-h/2,0,x),x},s=n(.15,.82,2762274,-.11,.86,0),r=n(.15,.82,2762274,.11,.86,0);t(new Dn(.46,.6,.24),11747375,0,1.18,0);let a=n(.11,.58,11747375,-.3,1.46,0),o=n(.11,.58,11747375,.3,1.46,0);t(new Ws(.115,16,12),14462598,0,1.64,0),t(new Ws(.12,16,8,0,Math.PI*2,0,Math.PI/2),15515524,0,1.665,0);let l=new Xe(new ga(.42,24),new Tn({color:0,transparent:!0,opacity:.28,depthWrite:!1}));return l.rotation.x=-Math.PI/2,l.position.y=.03,i.add(l),i.traverse(c=>c.layers.set(iu)),i.userData={legL:s,legR:r,armL:a,armR:o,phase:0},ot.add(i),i})();function JM(i){let e=As.userData,t=Math.hypot(De.vel.x,De.vel.z);As.position.set(De.pos.x,H.mode==="fly"?Math.max(0,De.flyY-De.eye):0,De.pos.z),t>.15?As.rotation.y=Math.atan2(De.vel.x,De.vel.z):As.rotation.y=Math.atan2(Math.cos(De.yaw),-Math.sin(De.yaw)),e.phase+=t*i*2.6;let n=Math.sin(e.phase)*Math.min(1,t/2.2)*.75;e.legL.rotation.x=n,e.legR.rotation.x=-n,e.armL.rotation.x=-n*.8,e.armR.rotation.x=n*.8,H.mode==="walk"||H.mode==="fly"?Ke.layers.disable(iu):Ke.layers.enable(iu)}var bl=.3,Es=new gn,Ya=new st,Y0=new B,J0=new B;function dp(i){if(Ps)for(let e=0;e<3;e++){Es.start.set(i.x,.3,i.z),Es.end.set(i.x,1.55,i.z),Ya.makeEmpty(),Ya.expandByPoint(Es.start),Ya.expandByPoint(Es.end),Ya.min.addScalar(-bl),Ya.max.addScalar(bl);let t=!1;Ps.shapecast({intersectsBounds:n=>n.intersectsBox(Ya),intersectsTriangle:n=>{let s=n.closestPointToSegment(Es,Y0,J0);if(s<bl){let r=J0.sub(Y0);if(r.y=0,r.lengthSq()<1e-8)return;r.normalize();let a=bl-s;Es.start.addScaledVector(r,a),Es.end.addScaledVector(r,a),t=!0}}}),i.x=Es.start.x,i.z=Es.start.z;for(let[n,s,r]of pb){let a=i.x-n,o=i.z-s,l=Math.hypot(a,o),c=r+bl;l<c&&l>1e-4&&(i.x=n+a/l*c,i.z=s+o/l*c,t=!0)}if(!t)break}}var vl=16/9,$M=5.37,pp=i=>$M/2/Math.tan(i*Ze/2),tp={body:new nn({color:15922165,roughness:.35,metalness:.1}),dark:new nn({color:724240,roughness:.15,metalness:.4}),glass:new nn({color:1712683,roughness:.05,metalness:.2,transparent:!0,opacity:.85}),pole:new nn({color:7040885,roughness:.4,metalness:.7}),ghost:new Tn({color:15515524,transparent:!0,opacity:.55,depthTest:!1})};function bb(i,e=!1){let t=new Jt,n=new Jt;t.add(n),t.userData.head=n;let s=r=>e?tp.ghost:tp[r];if(i==="dome"){let r=new Xe(new Bi(.11,.11,.04,28),s("body"));r.position.y=0,t.add(r);let a=new Xe(new Ws(.095,28,14,0,Math.PI*2,Math.PI/2,Math.PI/2),s("glass"));a.position.y=-.02,t.add(a);let o=new Xe(new Bi(.025,.03,.05,16),s("dark"));o.rotation.x=Math.PI/2,o.position.z=-.03,n.add(o),n.position.y=-.05,t.userData.domeBase=!0}else{let r=new Xe(new Dn(.1,.095,.27),s("body"));r.position.z=-.03,n.add(r);let a=new Xe(new Dn(.12,.012,.3),s("body"));a.position.set(0,.055,-.05),n.add(a);let o=new Xe(new Bi(.032,.032,.02,20),s("dark"));o.rotation.x=Math.PI/2,o.position.z=-.17,n.add(o);let l=new Xe(new Bi(.015,.015,.16,10),s("body"));l.rotation.x=Math.PI/2,l.position.set(0,0,.16),t.add(l);let c=new Xe(new Bi(.05,.05,.02,16),s("body"));c.rotation.x=Math.PI/2,c.position.z=.24,t.add(c)}return t.traverse(r=>{r.layers.set(Bs),r.isMesh&&(r.castShadow=!1,r.renderOrder=e?999:0)}),t}function xb(i,e){return new B(Math.cos(e)*Math.cos(i),-Math.sin(e),-Math.cos(e)*Math.sin(i))}var np=(i,e)=>2*Math.atan(Math.tan(i*Ze/2)/e)/Ze,ip=class{constructor(e){this.id=e.id??H.nextId++,H.nextId=Math.max(H.nextId,this.id+1),this.name=e.name||`Camera ${String(this.id).padStart(2,"0")}`,this.box=!!e.box,this.type=e.type||"bullet",this.mount=e.mount||"wall",this.pos=new B().fromArray(e.pos),this.yaw=e.yaw??0,this.tilt=e.tilt??20,this.hfov=e.hfov??90,this.range=e.range??18,this.cam=new Yt(np(this.hfov,vl),vl,.08,400),this.cam.layers.enable(ir),this.cam.layers.enable(iu),this.dirty=2,this.group=new Jt,Qd.add(this.group),this.buildVisual(),this.frustum=new Ri(new _t,new ms({color:15515524,transparent:!0,opacity:.9,depthTest:!0})),this.frustum.layers.set(Bs),this.frustum.frustumCulled=!1,ot.add(this.frustum),this.label=document.createElement("div"),this.label.className="cam-label",ee("#labels").appendChild(this.label),this.label.addEventListener("click",t=>{t.stopPropagation(),Ni(this,!0)}),this.update()}buildVisual(){if(this.model&&this.group.remove(this.model),this.pole&&(this.group.remove(this.pole),this.pole=null),this.model=bb(this.type),this.group.add(this.model),this.mount==="pole"){let e=this.pos.y;this.pole=new Xe(new Bi(.05,.07,e,12),tp.pole),this.pole.position.set(0,-e/2-.12,0),this.pole.layers.set(Bs),this.group.add(this.pole)}}update(){let e=xb(this.yaw*Ze,this.tilt*Ze);if(this.cam.position.copy(this.pos).addScaledVector(e,.2),this.cam.up.set(0,1,0),this.cam.lookAt(this.cam.position.clone().add(e)),this.cam.fov=np(this.hfov,vl),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.group.position.copy(this.pos),this.type==="dome"?(this.model.rotation.set(0,0,0),this.model.userData.head.quaternion.copy(this.cam.quaternion)):this.model.quaternion.copy(this.cam.quaternion),this.pole){this.pole.geometry.dispose();let c=this.pos.y;this.pole.geometry=new Bi(.05,.07,c,12),this.pole.position.set(0,-c/2-.05,0)}let t=this.range,n=Math.tan(this.hfov*Ze/2)*t,s=Math.tan(this.cam.fov*Ze/2)*t,r=new B(0,0,0),a=[[-n,-s],[n,-s],[n,s],[-n,s]].map(([c,h])=>new B(c,h,-t)),o=[];a.forEach(c=>o.push(r,c));for(let c=0;c<4;c++)o.push(a[c],a[(c+1)%4]);let l=o.map(c=>c.clone().applyMatrix4(this.cam.matrixWorld));this.frustum.geometry.setFromPoints(l),this.frustum.geometry.computeBoundingSphere(),this.syncVisibility(),this.label.textContent=this.name,this.dirty=2,this.card&&Tb(this),Cn=!0,ar=!0,Fr=!0,un(),Jn&&this.card&&H.selected===this&&Vb(this),this.card&&!this.box&&Rb()}syncVisibility(){let e=H.selected===this;this.frustum.visible=e&&!H.showCoverage,ar=!0,Fr=!0,this.frustum.material.opacity=e?.95:.4,this.frustum.material.color.set(e?15515524:16768436),this.label.classList.toggle("sel",e),this.card?.classList.toggle("sel",e),un()}dispose(){Qd.remove(this.group),ot.remove(this.frustum),this.frustum.geometry.dispose(),this.label.remove(),this.card?.remove()}toJSON(){return{id:this.id,name:this.name,...this.box?{box:!0}:{},type:this.type,mount:this.mount,pos:this.pos.toArray().map(e=>+e.toFixed(3)),yaw:+this.yaw.toFixed(2),tilt:+this.tilt.toFixed(2),hfov:+this.hfov.toFixed(1),range:this.range}}bearing(){return((90-this.yaw)%360+360)%360}},sp=[{name:"Electrical room",x0:-13.2,x1:-11,z0:16.7,z1:23.3},{name:"Service store",x0:-17.7,x1:-11,z0:14.6,z1:16.7},{name:"Block A tack room",x0:-50.7,x1:-46.8,z0:-19.9,z1:-15.9},{name:"Block A feed store",x0:-23.6,x1:-19.5,z0:-19.9,z1:-15.9},{name:"Block B tack room",x0:33.1,x1:36.9,z0:-19.9,z1:-15.9},{name:"Block B store",x0:40.8,x1:51.1,z0:-19.9,z1:-15.9}],nr=3,yb=1.2,Rs=2.2,_b=.45,mp=3,zn=90,gp=305,Kd=.0445,su=["#5fa8e8","#e8875f","#7cc96b","#c58be0","#e8c547","#4dd0c4","#f28fb1","#b9a68c","#8fa3ff","#ff9f5a"],Sl=j0.map(([i,e,t,n])=>({x:i,z:e,yaw:t,room:n})),ae={pos:new B(-12.1,0,22.6),yaw:180,room:"Electrical room",pinned:!1},ye={ports:24,switches:[],sel:-1},Cn=!0,ru="",au=new Jt;ot.add(au);var Cs=new Ri(new _t,new ms({vertexColors:!0,transparent:!0,opacity:.95}));Cs.layers.set(Bs);Cs.frustumCulled=!1;Cs.visible=!1;ot.add(Cs);var io=(i,e,t)=>Math.abs(i.pos.x-e)+Math.abs(i.pos.z-t)+Math.abs(i.pos.y-nr)+(nr-Rs)+mp,bp=(i,e,t=ae.pos.x,n=ae.pos.z)=>Math.abs(i-t)+Math.abs(e-n)+(nr-Rs)+(nr-yb)+mp;function xp(i){let e=ye.switches[i.sw];return e?io(i,e.pos.x,e.pos.z):ye.switches.length?Math.min(...ye.switches.map(t=>io(i,t.pos.x,t.pos.z))):0}var ai=i=>`SW${i+1}`,zr=i=>su[i%su.length];function ZM(i,e,t){let n=e.length,s=new Array(n).fill(0),r=new Array(i.length).fill(-1),a=i.map((l,c)=>{let h=e.map(d=>io(l,d.x,d.z)),u=1/0,f=1/0;for(let d of h)d<u?(f=u,u=d):d<f&&(f=d);return{i:c,d:h,r:isFinite(f)?f-u:0}}).sort((l,c)=>c.r-l.r),o=0;for(let{i:l,d:c}of a){let h=-1;for(let u=0;u<n;u++)s[u]<t&&(h<0||c[u]<c[h])&&(h=u);if(h<0){o++;continue}s[h]++,r[l]=h}return{of:r,load:s,over:o}}function yp(i={}){let e={pos:new B(i.x??ae.pos.x,0,i.z??ae.pos.z),yaw:i.yaw??0,room:i.room||"Custom spot",pinned:!!i.pinned,group:new Jt,label:document.createElement("div")};return ot.add(e.group),e.label.className="net-label",ee("#labels").appendChild(e.label),e.label.addEventListener("click",t=>{t.stopPropagation(),Mb(ye.switches.indexOf(e))}),ye.switches.push(e),ru="",Cn=!0,e}function _p(){let i=ye.switches.pop();i&&(ot.remove(i.group),i.label.remove(),ye.sel>=ye.switches.length&&(ye.sel=-1),ru="",Cn=!0)}function Ml(i,e){i.pos.set(e.x,0,e.z),i.yaw=e.yaw??i.yaw,i.room=e.room||vb(e.x,e.z),Cn=!0}function vb(i,e){let t=null,n=3;for(let s of Sl){let r=Math.hypot(s.x-i,s.z-e);r<n&&(n=r,t=s)}return t?t.room:vp(i,e)?.name||"Custom spot"}var Sb=(i,e,t)=>{let n=null,s=t;for(let r of Sl){let a=Math.hypot(r.x-i,r.z-e);a<s&&(s=a,n=r)}return n},$0=i=>{let e=[...i].sort((t,n)=>t-n);return e.length?e[e.length>>1]:0},QM=(i,e,t)=>[Gt(e,i.x0+.45,i.x1-.45),Gt(t,i.z0+.45,i.z1-.45)];function vp(i,e){return sp.find(t=>i>=t.x0-.3&&i<=t.x1+.3&&e>=t.z0-.3&&e<=t.z1+.3)}function rp(i,e,t){let n=[{d:e-i.x0,x:i.x0+.42,z:t,yaw:0},{d:i.x1-e,x:i.x1-.42,z:t,yaw:180},{d:t-i.z0,x:e,z:i.z0+.42,yaw:-90},{d:i.z1-t,x:e,z:i.z1-.42,yaw:90}].sort((s,r)=>s.d-r.d)[0];return{x:n.x,z:n.z,yaw:n.yaw,room:i.name}}function Yd(i){if(!i.length)return rp(sp[0],-12.1,20);let e=$0(i.map(s=>s.x)),t=$0(i.map(s=>s.z)),n=null;for(let s of sp){let[r,a]=QM(s,e,t),o=0;for(let l of i)o+=bp(l.x,l.z,r,a);(!n||o<n.tot)&&(n={r:s,x:r,z:a,tot:o})}return rp(n.r,n.x,n.z)}function sr(i,e,t,n){ae.pos.set(i,0,e),ae.yaw=t,ae.room=n||vp(i,e)?.name||"Custom spot",Cn=!0}function so(){let i=lo(),e=ye.ports,t=ye.switches.length,n=i.length;if(!t){if(!ae.pinned){let p=Yd([]);sr(p.x,p.z,p.yaw,p.room)}return}let s=Sl.slice(),r=ye.switches.map(p=>p.pinned?(s.push({x:p.pos.x,z:p.pos.z,yaw:p.yaw,room:p.room,pin:!0}),s.length-1):-1),a=s.length,o=new Float32Array(n*a);for(let p=0;p<n;p++)for(let x=0;x<a;x++){let g=io(i[p],s[x].x,s[x].z);o[p*a+x]=g>zn?g+(g-zn)*4:g}let l=ae.pos.x,c=ae.pos.z,h=new Int32Array(t),u=()=>{let p=0;h.fill(0);for(let x=0;x<t;x++)if(r[x]>=0){let g=bp(s[r[x]].x,s[r[x]].z,l,c);p+=g>zn?g*1.5:g}for(let x=0;x<n;x++){let g=1e9,m=-1;for(let b=0;b<t;b++)if(r[b]>=0){let v=o[x*a+r[b]];v<g&&(g=v,m=b)}if(m<0){p+=1e3;continue}p+=g,h[m]++}for(let x=0;x<t;x++)h[x]>e&&(p+=(h[x]-e)*80);return p},f=(p,x)=>r.every((g,m)=>m===x||g<0||Math.abs(s[g].x-s[p].x)+Math.abs(s[g].z-s[p].z)>4);for(let p=0;p<t;p++)if(r[p]<0){let x=-1,g=1/0;for(let m=0;m<Sl.length;m++){if(!f(m,p))continue;r[p]=m;let b=u();b<g&&(g=b,x=m)}r[p]=x}for(let p=0;p<3;p++){if(!ae.pinned){let b=Yd(r.filter(v=>v>=0).map(v=>s[v]));l=b.x,c=b.z}let x=u(),g=!0,m=0;for(;g&&m++<8;){g=!1;for(let b=0;b<t;b++){if(r[b]<0||s[r[b]].pin)continue;let v=r[b];for(let _=0;_<Sl.length;_++){if(_===v||!f(_,b))continue;r[b]=_;let S=u();S<x-.01&&(x=S,v=_,g=!0)}r[b]=v}}}if(!ae.pinned){let p=Yd(r.filter(x=>x>=0).map(x=>s[x]));sr(p.x,p.z,p.yaw,p.room)}let d=r.map((p,x)=>x);ye.switches.some(p=>p.pinned)||d.sort((p,x)=>s[r[p]].x-s[r[x]].x||s[r[p]].z-s[r[x]].z),d.forEach((p,x)=>{let g=s[r[p]];g&&!g.pin&&Ml(ye.switches[x],g)}),ye.sel=-1,Cn=!0}function ap(i,e=!0){for(i=Gt(Math.round(i),1,su.length);ye.switches.length>i;)_p();for(;ye.switches.length<i;)yp();e&&so()}function ew(i,e,t){let n=document.createElement("canvas");n.width=512,n.height=Math.max(32,32*t);let s=n.getContext("2d");if(s.fillStyle="#1b1917",s.fillRect(0,0,n.width,n.height),s.fillStyle="#3a342d",s.fillRect(0,0,18,n.height),s.fillRect(n.width-18,0,18,n.height),s.fillStyle="#ecbf84",s.font=`600 ${Math.min(18,12+t*3)}px Segoe UI, Arial, sans-serif`,s.textBaseline="middle",s.fillText(i,30,n.height/2),e==="switch")for(let a=0;a<24;a++){let o=210+a*11.5;s.fillStyle="#0c0b0a",s.fillRect(o,n.height/2-6,9,12),s.fillStyle=a%3?"#3fbf6a":"#e0a33a",s.fillRect(o+2,n.height/2-11,3,3)}else for(let a=0;a<3;a++)s.fillStyle=a===0?"#3fbf6a":"#5a5148",s.beginPath(),s.arc(n.width-40-a*14,n.height/2,3.5,0,7),s.fill();let r=new Hs(n);return r.colorSpace=Et,r}function Z0(i,e,t,n){let s=Math.max(6,Math.ceil((e.reduce((f,d)=>f+d.u,0)+e.length*.5+2)/3)*3);i.clear();let r=.6,a=s*Kd+.18,o=new nn({color:2367774,roughness:.6,metalness:.4}),l=(f,d,p,x,g,m,b)=>{let v=new Xe(new Dn(f,d,p),b);return v.position.set(x,g,m),v.castShadow=!0,i.add(v),v};l(r,.08,t,0,.04,0,o),l(r,.03,t,0,a-.015,0,o),l(.03,a,t,-r/2+.015,a/2,0,o),l(.03,a,t,r/2-.015,a/2,0,o),l(r,a,.02,0,a/2,-t/2+.01,o);let c=new nn({color:10466495,transparent:!0,opacity:.12,roughness:.05,metalness:.1,depthWrite:!1});l(r-.04,a-.12,.01,0,a/2+.02,t/2-.005,c),n&&l(r,.035,.012,0,a-.02,t/2+.006,new Tn({color:n}));let h=a-.06,u=new nn({color:1775895,roughness:.5,metalness:.3});for(let f of e){let d=f.u*Kd;h-=d+Kd*.5;let p=new nn({map:ew(f.label,f.kind,f.u),roughness:.5,metalness:.2}),x=new Xe(new Dn(r-.07,d-.004,t-.12),[u,u,u,u,p,u]);x.position.set(0,h+d/2,.02),i.add(x)}i.userData={totalU:s,units:e,depth:t,height:a}}var tw=[{label:"Core switch",kind:"switch",u:1},{label:"Server",kind:"pc",u:2}];function nw(){Z0(au,tw,.8),ye.switches.forEach((i,e)=>Z0(i.group,[{label:`${ai(e)} \xB7 ${ye.ports}-port PoE`,kind:"switch",u:1}],_b,zr(e)))}function iw(){return{watts:Math.round(lo().length*7/.9+ye.switches.length*25+30+250)}}function Yn(){Cn=!1,un();let i=lo(),e=ye.switches,t=ZM(i,e.map(b=>({x:b.pos.x,z:b.pos.z})),ye.ports);H.cams.forEach(b=>{b.sw=-1}),i.forEach((b,v)=>{b.sw=t.of[v],b.cable=xp(b)});let n=`${e.length}|${ye.ports}`;n!==ru&&(ru=n,nw()),au.position.copy(ae.pos),au.rotation.y=(ae.yaw+90)*Ze;for(let b of e){let v=new B(Math.cos(b.yaw*Ze),0,-Math.sin(b.yaw*Ze)),_=_b/2+.01-.16;b.group.position.set(b.pos.x+v.x*_,Rs-.3,b.pos.z+v.z*_),b.group.rotation.y=(b.yaw+90)*Ze}let s=[],r=[],a=new Ae(14252138),o=new Ae(16777215),l=new Ae(8378111),c=(b,v,_,S,w)=>{let y=[b.clone(),new B(b.x,nr,b.z),new B(v,nr,b.z),new B(v,nr,_),new B(v,S,_)];for(let M=0;M<y.length-1;M++)s.push(...y[M].toArray(),...y[M+1].toArray()),r.push(w.r,w.g,w.b,w.r,w.g,w.b)},h=e.map(()=>({n:0,drop:0,longest:0})),u=0,f=0,d=0;for(let b of i){let v=b.cable;u+=v,f=Math.max(f,v),v>zn&&d++;let _=b.sw>=0?b.sw:e.reduce((S,w,y)=>io(b,w.pos.x,w.pos.z)<io(b,e[S].pos.x,e[S].pos.z)?y:S,0);b.sw>=0&&(h[_].n++,h[_].drop+=v,h[_].longest=Math.max(h[_].longest,v)),e[_]&&(ye.sel<0||ye.sel===_)&&c(b.pos,e[_].pos.x,e[_].pos.z,Rs,v>zn||b.sw<0?a:new Ae(zr(_)))}let p=0,x=0;e.forEach((b,v)=>{let _=bp(b.pos.x,b.pos.z);Object.assign(b,h[v],{uplink:_,fibre:_>zn}),_>zn?x+=_:p+=_,(ye.sel<0||ye.sel===v)&&c(new B(b.pos.x,Rs,b.pos.z),ae.pos.x,ae.pos.z,yb,_>zn?l:o)});let g=Cs.geometry;g.setAttribute("position",new xt(s,3)),g.setAttribute("color",new xt(r,3)),g.computeBoundingSphere();let m=u+p;Object.assign(ae,{total:m+x,drop:u,upCat:p,upFib:x,cat6:m,boxes:Math.ceil(m/gp),longest:f,over:d,noPort:t.over,eq:iw()}),op()}var Nt=i=>`${Math.round(i).toLocaleString()} m`;function op(){ee("#rackRoom").textContent=ae.room,ee("#rackPin").classList.toggle("on",ae.pinned),ee("#swN").textContent=ye.switches.length,document.activeElement!==ee("#swPorts")&&(ee("#swPorts").value=ye.ports);let i=[];ae.over&&i.push(`<span class="warn" title="Camera runs over ${zn} m need a PoE extender or a closer switch">${ae.over} camera run${ae.over>1?"s":""} over ${zn} m</span>`),ae.noPort&&i.push(`<span class="warn" title="Add a switch or choose more ports">${ae.noPort} camera${ae.noPort>1?"s":""} without a free port</span>`),ae.upFib&&i.push(`<span class="fib" title="Uplinks over ${zn} m need fibre (or a switch closer to the rack)">fibre uplinks ${Nt(ae.upFib)}</span>`),ee("#rackCable").innerHTML=lo().length?`Cat6 \u2248 <b>${Nt(ae.cat6)}</b> \xB7 <b>${ae.boxes}</b> box${ae.boxes===1?"":"es"} of ${gp} m<div class="rsub">cameras \u2192 switches ${Nt(ae.drop)} \xB7 switches \u2192 rack ${Nt(ae.upCat+ae.upFib)} \xB7 longest camera run ${Nt(ae.longest)}</div>`+(i.length?`<div class="rsub">${i.join(" \xB7 ")}</div>`:""):"No cameras yet";let e=Lr.pin,t=Lr.move,n=Lr.eye;ee("#swList").innerHTML=ye.switches.map((s,r)=>`<div class="nrow${ye.sel===r?" sel":""}" data-sw="${r}" title="Click to show only the cameras on ${ai(r)}">
    <i class="sq" style="background:${zr(r)}"></i><span class="nname">${ai(r)}</span><span class="nroom">${s.room}</span>
    <span class="nmeta${s.n>ye.ports?" warn":""}" title="${s.n} cameras on ${ye.ports} ports \xB7 camera cable ${Nt(s.drop||0)} \xB7 uplink ${Nt(s.uplink||0)}${s.fibre?" (fibre)":""}">${s.n}/${ye.ports} \xB7 ${Nt((s.drop||0)+(s.uplink||0))}</span>
    <button class="ib${s.pinned?" on":""}" data-a="pin" title="${s.pinned?"Pinned: Best layout keeps it here. Click to free it":"Pin it here so Best layout keeps it"}">${e}</button>
    <button class="ib" data-a="move" title="Move: click its new wall spot">${t}</button>
    <button class="ib go" data-a="go" title="Walk to it">${n}</button></div>`).join("")}function Mb(i){ye.sel=ye.sel===i?-1:i,ye.sel>=0&&!H.showCables&&wb(!0),Cn=!0,un()}function wb(i){H.showCables=i,Cs.visible=i,ee("#btnCables").classList.toggle("active",i),un()}function Eb(i,e,t=2.2){H.mode!=="walk"&&eu("walk");let n=new B(Math.cos(e*Ze),0,-Math.sin(e*Ze));De.pos.set(i.x+n.x*t,0,i.z+n.z*t),De.yaw=Math.atan2(n.z,-n.x),De.pitch=-6*Ze,De.vel.set(0,0,0)}function sw(){Eb(ae.pos,ae.yaw),De.pitch=-12*Ze}var Jh=i=>+i.toFixed(2);function rw(){return{pos:[Jh(ae.pos.x),0,Jh(ae.pos.z)],yaw:ae.yaw,room:ae.room,pinned:ae.pinned,ports:ye.ports,switches:ye.switches.map(i=>({pos:[Jh(i.pos.x),0,Jh(i.pos.z)],yaw:i.yaw,room:i.room,pinned:i.pinned}))}}function Q0(i){for(ae.pinned=!!i?.pinned,i&&Array.isArray(i.pos)&&sr(i.pos[0],i.pos[2],i.yaw??0,i.room),ye.ports=[8,16,24,48].includes(i?.ports)?i.ports:24;ye.switches.length;)_p();i&&Array.isArray(i.switches)&&i.switches.length?i.switches.forEach(e=>yp({x:e.pos[0],z:e.pos[2],yaw:e.yaw,room:e.room,pinned:e.pinned})):ap(5),Cn=!0}var Ur=ee("#feeds");function aw(i){let e=document.createElement("div");e.className="card",e.dataset.id=i.id,e.innerHTML=`
    <div class="feed" tabindex="0" title="Drag to turn the camera \xB7 double-click to look through it">
      <canvas class="screen"></canvas>
      <div class="vignette"></div>
    </div>
    <div class="bar">
      <span class="rid"></span><span class="ph"></span><input class="name" spellcheck="false" maxlength="40" aria-label="Camera name"/>
      <button class="ib" data-act="through" title="Look through this camera">${Lr.eye}</button>
      <button class="ib" data-act="aim" title="Point at: click what it should look at">${Lr.target}</button>
      <button class="ib" data-act="move" title="Move: click a new spot for it">${Lr.move}</button>
      <button class="ib danger" data-act="del" title="Delete camera">${Lr.trash}</button>
    </div>
    <div class="edit">
      <label>Type<select data-k="type"><option value="bullet">Bullet</option><option value="dome">Dome</option></select></label>
      <label>Mount<select data-k="mount"><option value="wall">Wall</option><option value="ceiling">Ceiling</option><option value="pole">Pole</option></select></label>
      <div class="sl"><span>Pan</span><input type="range" data-k="yaw" min="-180" max="180" step="0.5"><output></output></div>
      <div class="sl"><span>Tilt</span><input type="range" data-k="tilt" min="-15" max="90" step="0.5"><output></output></div>
      <div class="sl"><span>Zoom</span><input type="range" data-k="hfov" min="20" max="120" step="0.5"><output></output></div>
      <div class="sl"><span>Height</span><input type="range" data-k="h" min="0.5" max="8" step="0.05"><output></output></div>
    </div>`,Ur.appendChild(e),i.card=e,i.screen=ee(".screen",e),i.sctx=i.screen.getContext("2d");let t=ee(".feed",e);e.addEventListener("pointerdown",()=>{if(H.selected===i)return;let r=e.getBoundingClientRect().top;Ni(i,!1),Ur.scrollTop+=e.getBoundingClientRect().top-r}),ee(".name",e).addEventListener("input",r=>{i.name=r.target.value||i.name,i.label.textContent=i.name,Bt()}),$n(".edit select",e).forEach(r=>r.addEventListener("change",()=>{i[r.dataset.k]=r.value,r.dataset.k==="mount"&&r.value==="ceiling"&&i.type!=="dome"&&(i.type="dome"),i.buildVisual(),i.update(),Bt()})),$n(".edit input[type=range]",e).forEach(r=>r.addEventListener("input",()=>{let a=+r.value,o=r.dataset.k;o==="h"?i.pos.y=a:i[o]=a,i.update(),Bt()})),$n(".bar .ib",e).forEach(r=>r.addEventListener("click",a=>{a.stopPropagation();let o=r.dataset.act;o==="through"&&Or(i),o==="aim"&&eo({kind:"aim",cam:i}),o==="move"&&eo({kind:"move",cam:i}),o==="del"&&(r.classList.contains("confirm")?lw(i):(r.classList.add("confirm"),r.title="Click again to delete",Pt(`Click the bin again to delete \u201C${i.name}\u201D`),setTimeout(()=>{r.classList.remove("confirm"),r.title="Delete camera"},2500)))}));let n=null;t.addEventListener("pointerdown",r=>{r.button===0&&(n={x:r.clientX,y:r.clientY,yaw:i.yaw,tilt:i.tilt,on:!1},t.setPointerCapture(r.pointerId))}),t.addEventListener("pointermove",r=>{if(!n)return;if(!n.on){if(Math.hypot(r.clientX-n.x,r.clientY-n.y)<6)return;n.on=!0,t.classList.add("grab")}let a=i.hfov/t.clientWidth;i.yaw=wl(n.yaw+(r.clientX-n.x)*a),i.tilt=Gt(n.tilt+(r.clientY-n.y)*a,-15,90),i.update()});let s=()=>{n&&(n.on&&Bt(),n=null,t.classList.remove("grab"))};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("dblclick",()=>Or(i)),Tb(i)}function wl(i){return((i+180)%360+360)%360-180}function Tb(i){let e=i.card;if(!e)return;ee(".rid",e).textContent=String(i.id).padStart(2,"0");let t=ml(i),n=ee(".ph",e);n.textContent=t?`P${t}`:"",n.title=t?`Rollout phase ${t}: ${Qs[t-1].title}`:"";let s=ee(".name",e);document.activeElement!==s&&(s.value=i.name),ee("[data-k=type]",e).value=i.type,ee("[data-k=mount]",e).value=i.mount;let r=(a,o,l)=>{let c=ee(`[data-k=${a}]`,e);document.activeElement!==c&&(c.value=o),c.nextElementSibling.textContent=l};r("yaw",i.yaw,`${i.bearing().toFixed(0)}\xB0 ${ow(i.bearing())}`),r("tilt",i.tilt,`${i.tilt.toFixed(0)}\xB0 down`),r("hfov",i.hfov,`${i.hfov.toFixed(0)}\xB0`),r("h",i.pos.y,`${i.pos.y.toFixed(2)} m`)}var ow=i=>["N","NE","E","SE","S","SW","W","NW"][Math.round(i/45)%8];function Ni(i,e){if(i&&i.card?.hidden&&(Nr="all",lu=!1,ro()),H.selected=i,i&&!i.shown&&(i.shown=!0,Vb(i)&&!Jn&&!i.live&&(i.dirty=0)),H.cams.forEach(t=>t.syncVisibility()),i&&e&&i.card){let t=Math.abs(i.card.getBoundingClientRect().top-Ur.getBoundingClientRect().top)>1500;i.card.scrollIntoView({behavior:t?"auto":"smooth",block:"nearest"})}rr()}function Dr(i,e=!0){let t=new ip(i);return H.cams.push(t),aw(t),Cn=!0,Nr!=="all"&&(t.card.hidden=Nr==="box"!==t.box),e&&Ni(t,!0),rr(),Bt(),t}function lw(i){H.mode==="through"&&At===i&&Or(null),H.cams=H.cams.filter(e=>e!==i),i.dispose(),Cn=!0,ar=!0,Fr=!0,un(),H.selected===i&&(H.selected=null),rr(),Bt(),Pt(`Deleted ${i.name}`)}var cw=i=>new Set(Zi.slice(0,i).map(e=>Rl({pos:new B(...e.pos),yaw:e.yaw,tilt:e.tilt,hfov:e.hfov})));function Ab(){return H.cams.filter(i=>!i.box)}function Rb(){let i=Kn>0;for(let a of["#areaN","#areaMinus","#areaPlus"])ee(a).disabled=i;if(ee("#areaCtl").classList.toggle("locked",i),i){ee("#areaN").value=lo().filter(a=>!a.box).length,ee("#areaCov").textContent="set by the phase \xB7 All to change";return}let e=Ab(),t=e.length,n=cw(t),s=t<=Zi.length&&e.every(a=>n.has(Rl(a)));document.activeElement!==ee("#areaN")&&(ee("#areaN").value=t);let r=Sp(H.cams);ee("#areaCov").textContent=r===null?s?`${qd[t]}% of the site covered`:"your own layout":`${r}% of the site ground in view${s?"":" \xB7 your own layout"}`}function Sp(i){if(!Zn||!Zn.cells.length)return null;let e=new Set;for(let t of i){let n=Tp(t);if(n)for(let s of n)e.add(s)}return Math.round(e.size/Zn.cells.length*100)}function Cb(){if(!Kn)return!1;let i=gl[gl.length-1],e=new Set(H.cams.map(t=>t.name));return Zi.slice(0,i).every(t=>e.has(t.name))?!1:(_l(Math.max(Ab().length,i),!0),!0)}var eb=0;function _l(i,e=!1){i=Gt(Math.round(+i||0),0,Zi.length),ee("#areaN").value=i,ee("#areaCov").textContent="\u2026",clearTimeout(eb);let t=()=>{let n=H.cams.filter(s=>s.box).map(s=>{let r=s.toJSON();return delete r.id,r});H.cams.slice().forEach(s=>s.dispose()),H.cams=[],H.selected=null,H.nextId=1,Bb(i,n.length?n:Xd).forEach(s=>Dr(s,!1)),so(),Yn(),rr(),ro();{let s=H.cams.find(Si);s&&Ni(s,!1)}Bt(),Pt(`${i} area cameras + ${H.cams.filter(s=>s.box).length} box cameras \xB7 ${Sp(H.cams)??qd[i]}% of the ground in view \xB7 switches and rack re-placed (pinned ones stay)`)};e?t():eb=setTimeout(t,350)}var Nr="all";function ro(){for(let i of H.cams)i.card&&(i.card.hidden=Nr!=="all"&&Nr==="box"!==i.box||!Si(i)||lu&&Kn>0&&ml(i)!==Kn);$n("#camFilter button").forEach(i=>i.classList.toggle("active",i.dataset.f===Nr)),hw()}function hw(){$n("#phaseBar button").forEach(o=>o.classList.toggle("active",+o.dataset.p===Kn)),$n("#phaseView button").forEach(o=>o.classList.toggle("active",o.dataset.v==="new"===lu));let i=ee("#phaseInfo");if(!i)return;let e=H.cams.filter(Si),t=e.filter(o=>o.box).length,n=e.length-t,s=Kn&&e.length?Sp(e):null,r=s===null?"":` \xB7 ${s}% of the site ground in view`,a=Kn?`Phase ${Kn} of ${Qs.length} \xB7 ${Qs[Kn-1].title}`:"All six phases";i.innerHTML=`<b>${a}</b> \xB7 ${e.length} cameras live (${t} boxes, ${n} area)${r}${Kn?`<small>New in this phase: ${Qs[Kn-1].note}</small>`:""}`,ee("#camCount").textContent=e.length}function uw(i){Kn=i;try{localStorage.setItem(gb,String(i))}catch{}if(Cb()&&Pt(`The layout had too few area cameras for the phases: the plan's ${gl[gl.length-1]} ranked area cameras are back`),H.selected&&!Si(H.selected)&&Ni(null,!1),rr(),Cn=!0,Fr=!0,ar=!0,H.cams.forEach(e=>e.syncVisibility()),un(),!H.selected){let e=H.cams.find(Si);e&&Ni(e,!1)}Ur.scrollTop=0}function rr(){Rb(),ee("#emptyFeeds").hidden=H.cams.length>0,ro()}function Bt(){try{localStorage.setItem(fb,JSON.stringify({v:2,cams:H.cams.map(i=>i.toJSON()),nextId:H.nextId,rack:rw()}))}catch{}}function fw(){try{let i=JSON.parse(localStorage.getItem(fb)||"null");if(i&&Array.isArray(i.cams))return i}catch{}return null}function Bb(i,e=Xd){return[...Zi.slice(0,i).sort((n,s)=>n.pos[0]-s.pos[0]||n.pos[2]-s.pos[2]),...e].map((n,s)=>({...n,id:s+1}))}var tb=Bb(18),Un=new Wo;Un.firstHitOnly=!0;Un.layers.enable(ir);var nb=new Le,Li=null;function ao(){return ee("#view").getBoundingClientRect()}function Pb(i,e){let t=ao();nb.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Un.setFromCamera(nb,Ke),Un.layers.set(0),H.showRoofs&&Un.layers.enable(ir);let n=Un.intersectObjects(er.filter(a=>a.material.name!=="Glass"),!1);if(!n.length)return null;let s=n[0],r=s.face.normal.clone();return r.dot(Un.ray.direction)>0&&r.negate(),{point:s.point,normal:r}}function Ib(i){let e=i.normal,t=i.point.clone();if(e.y>.7){let r=t.y>2.5,a=r?t.y+.6:Math.max(H.mountHeight+.7,3.5);return{pos:new B(t.x,a,t.z),mount:r?"wall":"pole",type:"bullet",yaw:De.yaw/Ze,tilt:25}}if(e.y<-.6)return{pos:t.addScaledVector(e,.06),mount:"ceiling",type:"dome",yaw:De.yaw/Ze,tilt:40};let n=new B(e.x,0,e.z).normalize(),s=Math.max(t.y,H.mountHeight);return{pos:new B(t.x,s,t.z).addScaledVector(n,.26),mount:"wall",type:"bullet",yaw:Math.atan2(-n.z,n.x)/Ze,tilt:22}}function eo(i){H.mode==="through"&&Or(null),H.placing=i,document.body.classList.add("placing");let e=i.kind==="rack"?"Click the floor where the rack should stand \xB7 Esc to cancel":i.kind==="switch"?`Click the wall where ${ai(i.j)} should hang \xB7 Esc to cancel`:i.kind==="new"?"Click a wall, ceiling or the ground to place the camera \xB7 Esc to cancel":i.kind==="move"?`Click the new mounting point for \u201C${i.cam.name}\u201D \xB7 Esc to cancel`:`Click the point \u201C${i.cam.name}\u201D should look at \xB7 Esc to cancel`;ee("#hint").textContent=e,ee("#hint").hidden=!1,!Jn&&i.kind!=="aim"&&i.kind!=="rack"&&i.kind!=="switch"&&(Li=bb("bullet",!0),ot.add(Li),Li.visible=!1),ee("#btnAdd").classList.toggle("active",i.kind==="new")}function On(){H.placing=null,document.body.classList.remove("placing"),ee("#hint").hidden=!0,Li&&(ot.remove(Li),Li=null),un(),ee("#btnAdd").classList.remove("active")}function dw(i){if(!H.placing||!Li)return;let e=Pb(i.clientX,i.clientY);if(!e){Li.visible=!1;return}let t=Ib(e);Li.visible=!0,Li.position.copy(t.pos),un(),Li.quaternion.setFromRotationMatrix(new Se().lookAt(new B,xb(t.yaw*Ze,t.tilt*Ze),new B(0,1,0)))}function pw(i){let e=H.placing,t=Pb(i.clientX,i.clientY);if(!t)return;if(e.kind==="rack"){let r=t.normal.y>.7?t.point.clone():t.point.clone().addScaledVector(t.normal,.45).setY(0),a=null;for(let[o,l]of[[1,0],[-1,0],[0,1],[0,-1]]){Un.set(new B(r.x,1,r.z),new B(o,0,l)),Un.far=1.5;let c=Un.intersectObjects(er,!1)[0];c&&(!a||c.distance<a.d)&&(a={d:c.distance,dx:o,dz:l,p:c.point})}Un.far=1/0,a?sr(a.p.x-a.dx*.42,a.p.z-a.dz*.42,Math.atan2(a.dz,-a.dx)/Ze):sr(r.x,r.z,ae.yaw),ae.pinned=!0,Yn(),Bt(),On(),Pt(`Rack moved and pinned \xB7 Cat6 \u2248 ${Nt(ae.cat6)}`);return}if(e.kind==="switch"){let r=t.normal.y>.7?t.point.clone():t.point.clone().addScaledVector(t.normal,.3),a=ye.switches[e.j],o=Sb(r.x,r.z,2.5);if(o)Ml(a,o);else{let l=null;for(let[c,h]of[[1,0],[-1,0],[0,1],[0,-1]]){Un.set(new B(r.x,Rs,r.z),new B(c,0,h)),Un.far=1.5;let u=Un.intersectObjects(er,!1)[0];u&&(!l||u.distance<l.d)&&(l={d:u.distance,dx:c,dz:h,p:u.point})}Un.far=1/0,l?Ml(a,{x:l.p.x-l.dx*.16,z:l.p.z-l.dz*.16,yaw:Math.atan2(l.dz,-l.dx)/Ze}):Ml(a,{x:r.x,z:r.z})}a.pinned=!0,Yn(),Bt(),On(),Pt(`${ai(e.j)} moved to ${a.room} and pinned \xB7 Cat6 \u2248 ${Nt(ae.cat6)}`);return}if(e.kind==="aim"){let r=t.point.clone().sub(e.cam.pos);e.cam.yaw=Math.atan2(-r.z,r.x)/Ze,e.cam.tilt=Gt(Math.atan2(-r.y,Math.hypot(r.x,r.z))/Ze,-15,90),e.cam.update(),Bt(),On(),Pt(`${e.cam.name} aimed`);return}let n=Ib(t);if(e.kind==="move"){Object.assign(e.cam,{mount:n.mount,yaw:n.yaw,tilt:n.tilt}),e.cam.pos.copy(n.pos),n.mount==="ceiling"&&(e.cam.type="dome"),e.cam.buildVisual(),e.cam.update(),Bt(),On(),Pt(`${e.cam.name} moved`);return}let s=Dr({pos:n.pos.toArray(),mount:n.mount,type:n.type,yaw:n.yaw,tilt:n.tilt,hfov:n.type==="dome"?100:90,range:18});Pt(`${s.name} added \u2014 drag its screen to turn it`),i.shiftKey||On()}var At=null;function eu(i){H.mode==="through"&&(At=null,ee("#throughBar").hidden=!0);let e=H.mode;if(H.mode=i,Fr=!0,un(),$n(".seg button").forEach(t=>t.classList.toggle("active",t.dataset.mode===i)),document.body.dataset.mode=i,i==="overview"&&e!=="overview"){let t={p:Ke.position.clone(),q:Ke.quaternion.clone()};ht.target.set(De.pos.x*.3,0,De.pos.z*.3),Qi={from:t,t:0,dur:.9}}else(i==="walk"||i==="fly")&&e==="overview"&&(Qi={from:{p:Ke.position.clone(),q:Ke.quaternion.clone()},t:0,dur:.8});i==="walk"&&(De.flyY=De.eye,dp(De.pos)),e!==i&&Pt({walk:"Arrow keys to walk \xB7 drag to look around",overview:"Drag to rotate \xB7 scroll to zoom \xB7 right-drag to move"}[i]||"")}function Or(i){if(!Jn){if(!i||H.mode==="through"&&At===i){At=null,H.mode="walk",document.body.dataset.mode="walk",ee("#throughBar").hidden=!0,$n(".seg button").forEach(e=>e.classList.toggle("active",e.dataset.mode==="walk"));return}At=i,H.mode="through",document.body.dataset.mode="through",un(),$n(".seg button").forEach(e=>e.classList.remove("active")),Ni(i,!0),ee("#throughName").textContent=`CAM-${String(i.id).padStart(2,"0")} \xB7 ${i.name}`,ee("#throughBar").hidden=!1}}function Lb(i,e){let t=H.mode==="fly"?De.flyY:De.eye;i.set(De.pos.x,t,De.pos.z);let n=new B(Math.cos(De.pitch)*Math.cos(De.yaw),Math.sin(De.pitch),-Math.cos(De.pitch)*Math.sin(De.yaw)),s=new Se().lookAt(i,i.clone().add(n),new B(0,1,0));e.setFromRotationMatrix(s)}function mw(i,e){let t=ht.target;i.set(t.x+ht.radius*Math.sin(ht.phi)*Math.cos(ht.theta),t.y+ht.radius*Math.cos(ht.phi),t.z+ht.radius*Math.sin(ht.phi)*Math.sin(ht.theta));let n=new Se().lookAt(i,t,new B(0,1,0));e.setFromRotationMatrix(n)}var xl=new B,yl=new En;function gw(i){Xt&&(Xt.edgeX||Xt.edgeY)&&Db(Xt.edgeX*500*i,Xt.edgeY*500*i);let e=document.activeElement&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName),t=n=>!e&&Zh.has(n);if(H.mode==="walk"||H.mode==="fly"){let n=H.mode==="fly",s=(t("ArrowLeft")?1:0)-(t("ArrowRight")?1:0);De.yaw+=s*1.9*i;let r=(t("ArrowUp")||t("KeyW")?1:0)-(t("ArrowDown")||t("KeyS")?1:0),a=(t("KeyD")?1:0)-(t("KeyA")?1:0);r+=tu.fw,a+=tu.st,De.yaw+=tu.turn*1.9*i;let o=(t("ShiftLeft")||t("ShiftRight")?2.4:1)*(n?9:3.4),l=new B(Math.cos(De.yaw),0,-Math.sin(De.yaw)),c=new B(Math.sin(De.yaw),0,Math.cos(De.yaw)),h=l.multiplyScalar(r).add(c.multiplyScalar(a));h.lengthSq()>1&&h.normalize(),h.multiplyScalar(o),De.vel.lerp(h,1-Math.exp(-i*10));let u=De.vel.length()*i,f=Math.max(1,Math.ceil(u/.2));for(let d=0;d<f;d++)De.pos.addScaledVector(De.vel,i/f),n||dp(De.pos);if(n){let d=(t("KeyE")||t("PageUp")?1:0)-(t("KeyQ")||t("PageDown")?1:0);De.flyY=Gt(De.flyY+d*6*i,.6,80)}Lb(xl,yl)}else if(H.mode==="overview"){let n=(t("ArrowLeft")?1:0)-(t("ArrowRight")?1:0);ht.theta-=n*i*1.2;let s=(t("ArrowUp")||t("KeyW")?1:0)-(t("ArrowDown")||t("KeyS")?1:0);ht.radius=Gt(ht.radius*(1-s*i*1.2),12,220),mw(xl,yl)}else H.mode==="through"&&At&&(xl.copy(At.cam.position),yl.copy(At.cam.quaternion));if(Qi){Qi.t+=i;let n=Gt(Qi.t/Qi.dur,0,1),s=n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;Ke.position.lerpVectors(Qi.from.p,xl,s),Ke.quaternion.slerpQuaternions(Qi.from.q,yl,s),n>=1&&(Qi=null)}else Ke.position.copy(xl),Ke.quaternion.copy(yl)}var Xt=null;function Db(i,e){if(H.mode==="overview")if(Xt.button===2||Xt.shift){let t=ht.radius*.0016,n=new B(Math.cos(ht.theta),0,Math.sin(ht.theta)),s=new B(-Math.sin(ht.theta),0,Math.cos(ht.theta));ht.target.addScaledVector(s,-i*t).addScaledVector(n,-e*t),ht.target.x=Gt(ht.target.x,-70,70),ht.target.z=Gt(ht.target.z,-45,45)}else ht.theta+=i*.005,ht.phi=Gt(ht.phi-e*.004,8*Ze,85*Ze);else if(H.mode==="walk"||H.mode==="fly")De.yaw-=i*.0032,De.pitch=Gt(De.pitch-e*.0028,-85*Ze,85*Ze);else if(H.mode==="through"&&At){let t=At.hfov/ee("#view").clientWidth;At.yaw=wl(At.yaw-i*t),At.tilt=Gt(At.tilt-e*t,-15,90),At.update()}}function bw(){let i=ee("#view");i.addEventListener("contextmenu",t=>t.preventDefault()),i.addEventListener("pointerdown",t=>{if(!t.target.closest("#minimapWrap, #pad, #throughBar, .cam-label")){if(i.focus(),H.placing){t.button===0&&pw(t);return}Xt={x:t.clientX,y:t.clientY,button:t.button,moved:0},i.setPointerCapture(t.pointerId),i.classList.add("grab")}}),i.addEventListener("pointermove",t=>{if(H.placing){dw(t);return}if(!Xt)return;let n=t.clientX-Xt.x,s=t.clientY-Xt.y;Xt.x=t.clientX,Xt.y=t.clientY,Xt.moved+=Math.abs(n)+Math.abs(s),Xt.edgeX=t.screenX<=1?-1:t.screenX>=screen.width-2?1:0,Xt.edgeY=t.screenY<=1?-1:t.screenY>=screen.height-2?1:0,Xt.shift=t.shiftKey,Db(n,s)});let e=t=>{if(Xt&&Xt.moved<4&&H.mode!=="through"){let n=ao(),s=null,r=28;for(let a of H.cams){let o=a.pos.clone().project(Ke);if(o.z>1)continue;let l=(o.x+1)/2*n.width+n.left,c=(1-o.y)/2*n.height+n.top,h=Math.hypot(l-t.clientX,c-t.clientY);h<r&&(r=h,s=a)}s&&Ni(s,!0)}Xt&&H.mode==="through"&&At&&Bt(),Xt=null,i.classList.remove("grab")};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("wheel",t=>{t.preventDefault(),H.mode==="overview"?ht.radius=Gt(ht.radius*(1+Math.sign(t.deltaY)*.1),12,220):H.mode==="through"&&At&&(At.hfov=Gt(At.hfov+Math.sign(t.deltaY)*3,20,120),At.update(),Bt())},{passive:!1}),window.addEventListener("keydown",t=>{if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName||"")){t.key==="Escape"&&document.activeElement.blur();return}(t.code.startsWith("Arrow")||t.code==="Space"||t.code==="PageUp"||t.code==="PageDown")&&t.preventDefault(),Zh.add(t.code),t.key==="Escape"&&(H.placing?On():H.mode==="through"?Or(null):ee("#help").hidden?El():ee("#help").hidden=!0)}),window.addEventListener("keyup",t=>Zh.delete(t.code)),window.addEventListener("blur",()=>Zh.clear())}var tu={fw:0,st:0,turn:0};function xw(){$n("#pad button").forEach(i=>{let e=n=>{let[s,r]=i.dataset.pad.split(":");tu[s]=n?+r:0};i.addEventListener("pointerdown",n=>{n.preventDefault(),i.setPointerCapture(n.pointerId),e(!0),i.classList.add("on")});let t=()=>{e(!1),i.classList.remove("on")};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("lostpointercapture",t)})}var Oe={minX:-57,maxX:57,minZ:-27.5,maxZ:27.5},lp=null;function Mp(i){let e=i,t=Math.round(i*(Oe.maxZ-Oe.minZ)/(Oe.maxX-Oe.minX)),n=new qi(Oe.minX,Oe.maxX,-Oe.minZ,-Oe.maxZ,1,200);n.position.set(0,100,0),n.up.set(0,0,-1),n.lookAt(0,0,0),n.layers.set(0),n.top=-Oe.minZ,n.bottom=-Oe.maxZ,n.left=Oe.minX,n.right=Oe.maxX,n.updateProjectionMatrix();let s=new mn(e,t,{samples:4});s.texture.colorSpace=Et;let r=ot.fog;ot.fog=null,K0.visible=!1,Di.visible=!1;let a=ot.background;ot.background=new Ae(13349772),Ce.setRenderTarget(s),Ce.setScissorTest(!1),Ce.clear(),Ce.render(ot,n);let o=new Uint8Array(e*t*4);Ce.readRenderTargetPixels(s,0,0,e,t,o),Ce.setRenderTarget(null),ot.fog=r,K0.visible=!0,Di.visible=!0,ot.background=a,s.dispose();let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d"),h=c.createImageData(e,t);for(let u=0;u<t;u++)h.data.set(o.subarray((t-1-u)*e*4,(t-u)*e*4),u*e*4);return c.putImageData(h,0,0),l}var ts=(i,e,t,n)=>[(i-Oe.minX)/(Oe.maxX-Oe.minX)*t,(e-Oe.minZ)/(Oe.maxZ-Oe.minZ)*n];function wp(i,e,t,n={}){if(Zn)if(n.allCones){let s=document.createElement("canvas");s.width=kr.width,s.height=kr.height,n.missing=kb(s,H.cams),i.drawImage(s,0,0,e,t)}else ar&&Ub(),n.missing=Fb,i.drawImage(kr,0,0,e,t);if(n.cables){i.save(),i.lineWidth=n.lw||1;let s=(r,a,o,l)=>{i.beginPath(),i.moveTo(...ts(r,a,e,t)),i.lineTo(...ts(o,a,e,t)),i.lineTo(...ts(o,l,e,t)),i.stroke()};for(let r of H.cams){let a=ye.switches[r.sw];!a||ye.sel>=0&&ye.sel!==r.sw||(i.strokeStyle=(r.cable||0)>zn?"rgba(217,120,106,0.95)":zr(r.sw),s(r.pos.x,r.pos.z,a.pos.x,a.pos.z))}i.lineWidth=(n.lw||1)*2.2,i.setLineDash([6*(n.lw||1),4*(n.lw||1)]),ye.switches.forEach((r,a)=>{ye.sel>=0&&ye.sel!==a||(i.strokeStyle=r.fibre?"#3aa6d9":"#161311",s(r.pos.x,r.pos.z,ae.pos.x,ae.pos.z))}),i.restore()}for(let s of n.allCones?H.cams:lo()){let[r,a]=ts(s.pos.x,s.pos.z,e,t),o=-s.yaw*Ze,l=s.hfov*Ze/2,c=Math.min(s.range,30)/(Oe.maxX-Oe.minX)*e*(n.coneScale||1),h=H.selected===s;if((h||H.showCoverage||n.allCones)&&(!Zn||(n.missing||[]).includes(s))&&(i.beginPath(),i.moveTo(r,a),i.arc(r,a,c,o-l,o+l),i.closePath(),i.fillStyle=h?"rgba(236,191,132,0.35)":"rgba(236,191,132,0.18)",i.fill(),i.strokeStyle=h?"rgba(236,191,132,0.95)":"rgba(236,191,132,0.5)",i.lineWidth=n.lw||1,i.stroke()),i.beginPath(),i.arc(r,a,n.dot||3.5,0,Math.PI*2),i.fillStyle=h?"#ecbf84":"#c59b63",i.fill(),i.strokeStyle="#fff",i.lineWidth=n.lw||1,i.stroke(),n.labels){i.font=`600 ${n.font||11}px Inter, system-ui, sans-serif`,i.fillStyle="#161311",i.strokeStyle="rgba(255,255,255,0.9)",i.lineWidth=3;let u=`CAM-${String(s.id).padStart(2,"0")}`;i.strokeText(u,r+7,a-7),i.fillText(u,r+7,a-7)}}}var Zn=null,ar=!0,Za=new Map,Nb=6,kr=document.createElement("canvas");kr.width=Math.round((Oe.maxX-Oe.minX)*Nb);kr.height=Math.round((Oe.maxZ-Oe.minZ)*Nb);var Ep=new Hs(kr);Ep.colorSpace=Et;var Gr=new Xe(new Vs(Oe.maxX-Oe.minX,Oe.maxZ-Oe.minZ),new Tn({map:Ep,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));Gr.rotation.x=-Math.PI/2;Gr.position.set((Oe.minX+Oe.maxX)/2,.12,(Oe.minZ+Oe.maxZ)/2);Gr.layers.set(Bs);Gr.renderOrder=2;Gr.visible=!1;ot.add(Gr);function Tp(i){if(!Zn)return null;let e=Rl(i);if(Zn.cams[e])return Zn.cams[e];if(Za.has(e))return Za.get(e);if(!Ps)return null;i.cam.updateMatrixWorld();let t=new Ai().setFromProjectionMatrix(new Se().multiplyMatrices(i.cam.projectionMatrix,i.cam.matrixWorldInverse)),n=i.box?9:2688/(124*Math.tan(i.hfov*Ze/2)),s=i.cam.position,r=new ti,a=new B,o=[];return Zn.cells.forEach(([l,c],h)=>{a.set(l,1,c);let u=a.distanceTo(s);if(u>n||!t.containsPoint(a))return;r.origin.copy(s),r.direction.copy(a).sub(s).divideScalar(u);let f=Ps.raycastFirst(r,sn);(!f||f.distance>u-.15)&&o.push(h)}),Za.size>200&&Za.clear(),Za.set(e,o),o}var Ja=document.createElement("canvas");function kb(i,e){let t=i.width,n=i.height,s=t/(Oe.maxX-Oe.minX),r=Zn?Zn.cell/2:.5;(Ja.width!==t||Ja.height!==n)&&(Ja.width=t,Ja.height=n);let a=Ja.getContext("2d");a.clearRect(0,0,t,n),a.fillStyle="#2ecc71";let o=[];for(let c of e){let h=Tp(c);if(!h){o.push(c);continue}for(let u of h){let[f,d]=Zn.cells[u];a.fillRect((f-r-Oe.minX)*s,(d-r-Oe.minZ)*s,2*r*s+.5,2*r*s+.5)}}let l=i.getContext("2d");return l.clearRect(0,0,t,n),l.globalAlpha=e.length===1?.75:.5,l.drawImage(Ja,0,0),l.globalAlpha=1,o}var Fb=[];function Ub(){ar=!1;let i=H.showCoverage?H.cams.filter(Si):H.selected?[H.selected]:[];Fb=kb(kr,i),Ep.needsUpdate=!0,Gr.visible=!!Zn&&i.length>0,un()}function Ap(i,e,t,n=1){let[s,r]=ts(ae.pos.x,ae.pos.z,e,t);i.fillStyle="#ecbf84",i.strokeStyle="#161311",i.lineWidth=1.5*n,i.fillRect(s-5*n,r-5*n,10*n,10*n),i.strokeRect(s-5*n,r-5*n,10*n,10*n),i.font=`700 ${7*n}px Segoe UI, sans-serif`,i.textAlign="center",i.textBaseline="middle",ye.switches.forEach((a,o)=>{let[l,c]=ts(a.pos.x,a.pos.z,e,t),h=(ye.sel===o?6:4.5)*n;i.fillStyle=zr(o),i.fillRect(l-h,c-h,2*h,2*h),i.strokeRect(l-h,c-h,2*h,2*h),i.fillStyle="#161311",i.fillText(String(o+1),l,c+.5*n)}),i.textAlign="start",i.textBaseline="alphabetic"}function yw(){let i=ee("#minimap"),e=i.getContext("2d"),t=i.width,n=i.height;e.clearRect(0,0,t,n),lp&&e.drawImage(lp,0,0,t,n),wp(e,t,n,{dot:3.2*(t/300),cables:H.showCables}),Ap(e,t,n,t/300);let s,r,a;H.mode==="overview"?(s=ht.target.x,r=ht.target.z,a=Math.PI/2-ht.theta-Math.PI/2,a=-ht.theta+Math.PI):(s=De.pos.x,r=De.pos.z,a=De.yaw),H.mode==="through"&&At&&(s=At.pos.x,r=At.pos.z,a=At.yaw*Ze);let[o,l]=ts(s,r,t,n),c=t/300;e.save(),e.translate(o,l),e.rotate(-a),e.beginPath(),e.moveTo(9*c,0),e.lineTo(-6*c,5.5*c),e.lineTo(-3*c,0),e.lineTo(-6*c,-5.5*c),e.closePath(),e.fillStyle="#d9786a",e.fill(),e.strokeStyle="#fff",e.lineWidth=1.5,e.stroke(),e.restore()}function _w(){let i=ee("#minimap");i.addEventListener("click",e=>{let t=i.getBoundingClientRect(),n=(e.clientX-t.left)/t.width,s=(e.clientY-t.top)/t.height,r=Oe.minX+n*(Oe.maxX-Oe.minX),a=Oe.minZ+s*(Oe.maxZ-Oe.minZ);if(H.mode==="overview"){ht.target.set(r,0,a);return}H.mode==="through"&&Or(null);let o={p:Ke.position.clone(),q:Ke.quaternion.clone()};De.pos.set(r,0,a),H.mode==="walk"&&dp(De.pos),De.vel.set(0,0,0),Qi={from:o,t:0,dur:.6}})}var Ob=new yr,vw=new qi(-1,1,1,-1,0,1),zb=new Nn({uniforms:{map:{value:null},t:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D map; uniform float t; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + t) * 43758.5453); }
    void main(){ vec3 c = texture2D(map, vUv).rgb;
      // ACES-ish tone map + sRGB, slight CCTV grade
      c *= 0.8; c = (c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14); c = clamp(c,0.,1.);
      c = pow(c, vec3(1.0/2.2));
      float l = dot(c, vec3(0.299,0.587,0.114)); c = mix(vec3(l), c, 0.88);
      c += (h(vUv*vec2(640.,360.)) - 0.5) * 0.035;
      gl_FragColor = vec4(c, 1.0); }`,depthTest:!1,depthWrite:!1});Ob.add(new Xe(new Vs(2,2),zb));var Qa=new mn(640,360,{samples:0,type:ii});Qa.texture.colorSpace=pn;function Sw(i){if(!i.card||i.card.hidden)return!1;let e=i.screen.getBoundingClientRect(),t=Ur.getBoundingClientRect();return e.bottom>t.top&&e.top<t.bottom&&e.width>0}function Gb(i,e,t){let n=window.innerHeight,s=ao(),r=Ce.getPixelRatio(),a=Ce.domElement.height;t=Math.max(2,Math.min(t,Math.floor(s.width*r)));let o=Math.round(t/vl);(Qa.width!==t||Qa.height!==o)&&Qa.setSize(t,o),Ce.setRenderTarget(Qa),Ce.setScissorTest(!1),Ce.toneMapping=pi,Ce.clear(),Ce.render(ot,i.cam),Ce.toneMapping=Sa,Ce.setRenderTarget(null),(e.width!==t||e.height!==o)&&(e.width=t,e.height=o);let l=t/r,c=o/r;Ce.setViewport(s.left,n-s.bottom,l,c),Ce.setScissor(s.left,n-s.bottom,l,c),Ce.setScissorTest(!0),zb.uniforms.map.value=Qa.texture,Ce.render(Ob,vw),e.getContext("2d").drawImage(Ce.domElement,Math.round(s.left*r),a-Math.round((n-s.bottom)*r)-o,t,o,0,0,t,o),Ce.setScissorTest(!1)}function Mw(i){let e=H.cams.filter(Sw);if(!e.length)return!1;let t=[],n=H.selected;n&&n.dirty>0&&e.includes(n)&&t.push(n);for(let s of e)t.length<i&&s.dirty>0&&s!==n&&t.push(s);if(!t.length)return!1;for(let s of t)Gb(s,s.screen,Math.min(FM,Math.round(s.screen.getBoundingClientRect().width*Ce.getPixelRatio()))),s.dirty=0,s.live=!0;return!0}var nu=null,Ht=null,Rl=i=>[i.pos.x.toFixed(2),i.pos.y.toFixed(2),i.pos.z.toFixed(2),(+i.yaw).toFixed(1),(+i.tilt).toFixed(1),(+i.hfov).toFixed(0)].join("|"),cp=i=>{let e=nu?.views?.[Rl(i)];return e?{url:e}:null},ib=new Map;function Hb(i){return new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i})}function Jd(i){return new Promise(e=>{let t=document.createElement("script");t.src=i,t.onload=()=>e(!0),t.onerror=()=>e(!1),document.head.appendChild(t)})}function Vb(i){let e=cp(i);if(!i.screen)return!1;if(!e){if(Jn){let s=i.screen.getContext("2d");i.screen.width=480,i.screen.height=270,s.fillStyle="#0d0b0a",s.fillRect(0,0,480,270),s.fillStyle="#a39686",s.font="16px Segoe UI, sans-serif",s.textAlign="center",s.fillText("View changed \xB7 the picture updates in the 3D view",240,140)}return!1}let t=s=>{cp(i)?.url!==e.url||i.live&&!Jn||(i.screen.width=s.width,i.screen.height=s.height,i.screen.getContext("2d").drawImage(s,0,0))},n=ib.get(e.url);return n?t(n):Hb(e.url).then(s=>{ib.set(e.url,s),t(s)}).catch(()=>{}),!0}function ww(i){if(!Ht&&Ce)return Mp(i);let e=document.createElement("canvas");return e.width=i,e.height=Math.round(i*Ht.height/Ht.width),e.getContext("2d").drawImage(Ht,0,0,e.width,e.height),e}function Ew(){As.visible=!1;let i={};for(let e of H.cams){let t=document.createElement("canvas");Gb(e,t,400),i[Rl(e)]=t.toDataURL("image/jpeg",.75)}return As.visible=!0,un(),{plan:Mp(1600).toDataURL("image/jpeg",.85),views:i}}var no=new ti,Tw=0;function Aw(){let i=H.cams.length;if(!(!i||!Ps))for(let e=0;e<i;e++){let t=H.cams[Tw++%i],n=t.pos.clone().sub(Ke.position),s=n.length();no.origin.copy(Ke.position),no.direction.copy(n.divideScalar(s||1));let r=H.mode==="overview"?null:Ps.raycastFirst(no,sn);t.hidden=!!(r&&r.distance<s-.4)}}var to=document.createElement("div");to.className="net-label rack";to.textContent="Rack";function sb(i,e,t,n,s,r,a){let o=new B(e,t,n),l=Ke.position.distanceTo(o),c=H.mode==="through"||H.mode!=="overview"&&l>45;if(!c&&H.mode!=="overview"&&Ps){no.origin.copy(Ke.position),no.direction.copy(o).sub(Ke.position).divideScalar(l||1);let h=Ps.raycastFirst(no,sn);c=!!(h&&h.distance<l-.6)}if(o.project(Ke),c||o.z>1||o.z<-1){i.style.display="none";return}i.style.display="",i.textContent!==s&&(i.textContent=s),i.style.borderColor=r,i.style.transform=`translate(${(o.x+1)/2*a.width}px, ${(1-o.y)/2*a.height}px) translate(-50%, -100%)`}function Rw(){Aw();{let e=ao();to.parentNode||(ee("#labels").appendChild(to),to.addEventListener("click",t=>{t.stopPropagation(),ye.sel=-1,Cn=!0})),sb(to,ae.pos.x,2.2,ae.pos.z,"Rack \xB7 core switch + server","#ecbf84",e),ye.switches.forEach((t,n)=>{sb(t.label,t.pos.x,Rs+.45,t.pos.z,`${ai(n)} \xB7 ${t.n||0}/${ye.ports}`,zr(n),e),t.label.classList.toggle("sel",ye.sel===n)})}let i=ao();for(let e of H.cams){let t=e.pos.clone();t.y+=.35,t.project(Ke);let n=t.z>1||t.z<-1||H.mode==="through"&&At===e,s=Ke.position.distanceTo(e.pos),r=H.selected!==e&&(H.mode==="overview"||s>30||e.hidden)||!Si(e);if(n||r){e.label.style.display="none";continue}e.label.style.display="",e.label.style.transform=`translate(${(t.x+1)/2*i.width}px, ${(1-t.y)/2*i.height}px) translate(-50%, -100%)`,e.label.style.opacity=H.selected===e?1:Gt(1.3-s/30,.35,1)}}var hp=1,rb=0,$h={p:new B(1e9,0,0),q:new En};function un(){hp++,Jn&&ou()}var ab=new B(1e9,0,0);function Cw(i,e){let t=e.clone().sub(i.cam.position),n=t.length();if(n>i.range+2)return!1;let s=new B;return i.cam.getWorldDirection(s),t.dot(s)/(n||1)>Math.cos(Math.min(85,Math.max(i.hfov,i.cam.fov)/2+12)*Ze)}function Bw(){if(ab.distanceToSquared(As.position)<.0025)return;ab.copy(As.position);let i=As.position.clone().setY(1);for(let e of H.cams){let t=Cw(e,i);(t||e.sawAvatar)&&(e.dirty=Math.max(e.dirty,1)),e.sawAvatar=t}(H.mode==="overview"||H.mode==="through")&&un()}var up=performance.now();var Pw=0;function Wb(i){requestAnimationFrame(Wb);let e=Math.min(.05,(i-up)/1e3);up=i,gw(e),JM(e),Bw(),Cn&&Yn(),ar&&Ub(),Fr&&(KM(),un());let t=window.innerWidth,n=window.innerHeight,s=ao(),a=Ke.position.distanceToSquared($h.p)>1e-8||Math.abs(Ke.quaternion.dot($h.q))<.9999999||rb!==hp;Pw++;let o=Mw(oo?1:2);!a&&!o||(Ke.aspect=s.width/s.height,H.mode==="through"&&At?(Ke.fov=np(At.hfov,Ke.aspect),Ke.layers.disable(Bs)):(Ke.fov=H.walkFov,Ke.layers.enable(Bs)),Ke.updateProjectionMatrix(),Ce.setViewport(s.left,n-s.bottom,s.width,s.height),Ce.setScissor(s.left,n-s.bottom,s.width,s.height),Ce.setScissorTest(!0),Ce.setClearColor(1446673,1),Ce.clear(),Ce.render(ot,Ke),Ce.setScissorTest(!1),$h.p.copy(Ke.position),$h.q.copy(Ke.quaternion),rb=hp,Rw(),yw())}var tr=i=>String(i).padStart(2,"0");function Iw(){let i=new Date;return`${i.getFullYear()}-${tr(i.getMonth()+1)}-${tr(i.getDate())}  ${tr(i.getHours())}:${tr(i.getMinutes())}:${tr(i.getSeconds())}`}function ob(){H.showRoofs?Ke.layers.enable(ir):Ke.layers.disable(ir),ee("#btnRoofs").classList.toggle("active",H.showRoofs),un()}function qb(i,e,t){let n=document.createElement("a");n.href=typeof e=="string"&&e.startsWith("data:")?e:URL.createObjectURL(new Blob([e],{type:t})),n.download=i,document.body.appendChild(n),n.click(),setTimeout(()=>{n.remove()},100)}function Lw(){return H.cams.map(i=>({ID:`CAM-${tr(i.id)}`,Name:i.name,Type:i.type,Mount:i.mount,E_m:i.pos.x.toFixed(2),N_m:(-i.pos.z).toFixed(2),Height_m:i.pos.y.toFixed(2),Bearing_deg:i.bearing().toFixed(0),Tilt_deg:i.tilt.toFixed(0),HFOV_deg:i.hfov.toFixed(0),Lens_mm:pp(i.hfov).toFixed(1),Range_m:i.range,Switch:ye.switches[i.sw]?ai(i.sw):"\u2014",Cable_m:Math.round(xp(i))}))}var Dw=["ID","Name","Kind","Mount","Type","East_m","North_m","Height_m","Pan_bearing_deg","Tilt_down_deg","Field_of_view_deg","Range_m","Lens_mm","Cable_m","Switch"];function lb(){let i=H.cams.map(s=>[s.id,s.name,s.box?"box":"area",s.mount,s.type,s.pos.x.toFixed(3),(-s.pos.z).toFixed(3),s.pos.y.toFixed(3),s.bearing().toFixed(2),s.tilt.toFixed(2),s.hfov.toFixed(1),s.range,pp(s.hfov).toFixed(1),Math.round(xp(s)),ye.switches[s.sw]?ai(s.sw):""]),e=s=>(((90-s)%360+360)%360).toFixed(0);ye.switches.forEach((s,r)=>i.push(["",ai(r),"switch","wall",`${ye.ports}-port PoE`,s.pos.x.toFixed(3),(-s.pos.z).toFixed(3),Rs.toFixed(2),e(s.yaw),"","","","",Math.round(s.uplink||0),s.room])),i.push(["","Network rack (core switch + server)","rack","","",ae.pos.x.toFixed(3),(-ae.pos.z).toFixed(3),"",e(ae.yaw),"","","","","",ae.room]);let t=s=>/[",\n]/.test(String(s))?`"${String(s).replace(/"/g,'""')}"`:s,n="\uFEFF"+[Dw.join(","),...i.map(s=>s.map(t).join(","))].join(`\r
`);qb(`AlAinStud_camera_layout_${new Date().toISOString().slice(0,10)}.csv`,n,"text/csv"),Pt(`Exported ${H.cams.length} cameras, ${ye.switches.length} switches and the rack \xB7 edit the file and use \u22EF \u2192 Import edited file`)}function Nw(i){let e=[],t=[],n="",s=!1;i=i.replace(/^\ufeff/,"");let r=(i.split(/\r?\n/)[0].match(/;/g)||[]).length>(i.split(/\r?\n/)[0].match(/,/g)||[]).length?";":",";for(let a=0;a<i.length;a++){let o=i[a];s?o==='"'&&i[a+1]==='"'?(n+='"',a++):o==='"'?s=!1:n+=o:o==='"'?s=!0:o===r?(t.push(n),n=""):o===`
`||o==="\r"?(o==="\r"&&i[a+1]===`
`&&a++,t.push(n),n="",t.some(l=>l.trim()!=="")&&e.push(t),t=[]):n+=o}return t.push(n),t.some(a=>a.trim()!=="")&&e.push(t),e}function cb(i,e,t,n=[],s){if(H.cams.slice().forEach(r=>r.dispose()),H.cams=[],H.selected=null,H.nextId=1,i.forEach(r=>Dr(r,!1)),[8,16,24,48].includes(s)&&(ye.ports=s),ae.pinned=!!e,e&&sr(e.x,e.z,e.yaw,null),n.length){for(;ye.switches.length;)_p();n.forEach(r=>yp({...r,room:vb(r.x,r.z),pinned:!0})),e||so()}else so();Yn(),rr(),ro();{let r=H.cams.find(Si);r&&Ni(r,!1)}Bt(),Pt(`Imported ${i.length} cameras${n.length?`, ${n.length} switches`:""}${e?" and the rack":""}${t?` \xB7 ${t} rows skipped (missing numbers)`:""}`)}function kw(i){let e=new FileReader;e.onload=()=>{let t=String(e.result);try{if(t.trim().startsWith("{")){let x=JSON.parse(t),g=x.cameras||x.cams;if(!Array.isArray(g))throw new Error("no cameras");let m=x.rack&&Array.isArray(x.rack.pos)?{x:x.rack.pos[0],z:x.rack.pos[2],yaw:x.rack.yaw??0}:null;return cb(g.map(b=>({id:b.id,name:b.name,box:!!b.box,type:b.type,mount:b.mount,pos:b.pos,yaw:b.yaw,tilt:b.tilt,hfov:b.hfov,range:b.range})),m,0)}let n=Nw(t);if(n.length<2)throw new Error("empty");let s=n[0].map(x=>x.trim().toLowerCase()),r=x=>s.indexOf(x.toLowerCase()),a=(x,g)=>{let m=r(g);return m<0?NaN:parseFloat(String(x[m]).replace(",","."))},o=(x,g)=>{let m=r(g);return m<0?"":String(x[m]||"").trim()};if(r("East_m")<0||r("North_m")<0)throw new Error("no position columns");let l=[],c=[],h=null,u=0,f;for(let x of n.slice(1)){let g=o(x,"Kind").toLowerCase(),m=a(x,"East_m"),b=-a(x,"North_m");if(!isFinite(m)||!isFinite(b)){u++;continue}let v=a(x,"Pan_bearing_deg");if(g==="rack"){h={x:m,z:b,yaw:isFinite(v)?wl(90-v):ae.yaw};continue}if(g==="switch"){c.push({x:m,z:b,yaw:isFinite(v)?wl(90-v):0}),f=parseInt(o(x,"Type"),10)||f;continue}let _=a(x,"Height_m"),S=a(x,"Tilt_down_deg"),w=a(x,"Field_of_view_deg"),y=a(x,"Range_m"),M=parseInt(o(x,"ID"),10),C=["wall","ceiling","pole"].includes(o(x,"Mount").toLowerCase())?o(x,"Mount").toLowerCase():"wall",A=["bullet","dome"].includes(o(x,"Type").toLowerCase())?o(x,"Type").toLowerCase():C==="ceiling"?"dome":"bullet";l.push({id:isFinite(M)?M:void 0,name:o(x,"Name")||void 0,box:g==="box",mount:C,type:A,pos:[m,isFinite(_)?Gt(_,.5,12):H.mountHeight,b],yaw:isFinite(v)?wl(90-v):0,tilt:isFinite(S)?Gt(S,-15,90):25,hfov:isFinite(w)?Gt(w,20,120):90,range:isFinite(y)?y:g==="box"?6:18})}if(!l.length)throw new Error("no cameras");let d=new Set,p=1;for(let x of l){if(x.id===void 0||d.has(x.id)){for(;d.has(p);)p++;x.id=p}d.add(x.id)}cb(l,h,u,c.slice(0,su.length),f)}catch{Pt("That file is not a camera layout (expected the file from Export)")}},e.readAsText(i)}function Fw(i,e=640){let t=cp(i);if(t)return t.url;if(Jn)return null;let n=Math.round(e/vl),s=new mn(e,n,{samples:4});s.texture.colorSpace=Et,Ce.setRenderTarget(s),Ce.setScissorTest(!1),Ce.clear(),Ce.render(ot,i.cam);let r=new Uint8Array(e*n*4);Ce.readRenderTargetPixels(s,0,0,e,n,r),Ce.setRenderTarget(null),s.dispose();let a=document.createElement("canvas");a.width=e,a.height=n;let o=a.getContext("2d"),l=o.createImageData(e,n);for(let c=0;c<n;c++)l.data.set(r.subarray((n-1-c)*e*4,(n-c)*e*4),c*e*4);return o.putImageData(l,0,0),o.font="600 15px Inter, system-ui, sans-serif",o.fillStyle="rgba(0,0,0,0.45)",o.fillRect(0,0,e,26),o.fillStyle="#fff",o.fillText(`CAM-${tr(i.id)}  ${i.name}`,10,18),o.textAlign="right",o.fillText(Iw(),e-10,18),a.toDataURL("image/jpeg",.9)}function hb(){if(!H.cams.length)return Pt("Add at least one camera first");let i=ww(1600),e=i.getContext("2d");Yn(),wp(e,i.width,i.height,{labels:!0,dot:7,lw:2,font:18,cables:!0,allCones:!0}),Ap(e,i.width,i.height,2.4);let t=i.toDataURL("image/jpeg",.9),n=Lw(),s=Object.keys(n[0]),r=H.cams.map(c=>({c,url:Fw(c)})),a=c=>String(c).replace(/[&<>]/g,h=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[h]),o=`<!doctype html><html><head><meta charset="utf-8"><title>Al Ain Stud \u2014 CCTV camera locations</title>
  <style>body{font:14px/1.45 Inter,system-ui,Segoe UI,sans-serif;color:#201a15;margin:32px auto;max-width:1100px;padding:0 24px}
  h1{font-size:24px;margin:0}h2{font-size:17px;margin:28px 0 10px;border-bottom:2px solid #c59b63;padding-bottom:4px}
  .sub{color:#475569;margin-top:4px}img.plan{width:100%;border:1px solid #d2c4b5;border-radius:6px}
  table{border-collapse:collapse;width:100%;font-size:12.5px}th,td{border:1px solid #d2c4b5;padding:5px 7px;text-align:left}th{background:#f1f5f9}
  .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.grid figure{margin:0}.grid img{width:100%;border-radius:6px;border:1px solid #d2c4b5}
  figcaption{font-size:12px;color:#334155;margin-top:4px}.btn{position:fixed;top:16px;right:16px;background:#c59b63;color:#fff;border:0;border-radius:6px;padding:8px 14px;font-weight:600;cursor:pointer}
  @media print{.btn{display:none}body{margin:0}h2{break-after:avoid}figure{break-inside:avoid}}</style></head><body>
  <button class="btn" onclick="print()">Print / Save PDF</button>
  <h1>Al Ain Stud \u2014 CCTV camera location plan</h1><div class="sub">Prepared ${a(new Date().toLocaleString())} \xB7 ${H.cams.length} cameras \xB7 coordinates in metres (E = east, N = north from site centre; bearing measured clockwise from north)</div>
  <h2>Site plan</h2><img class="plan" src="${t}">
  <h2>Network</h2><p><b>Rack: ${a(ae.room)}</b> \xB7 E ${ae.pos.x.toFixed(1)} m, N ${(-ae.pos.z).toFixed(1)} m (gold square on the plan) \xB7 core switch and server.</p>
  <p>${ye.switches.length} PoE switches (${ye.ports} ports each) on walls at ${Rs} m, coloured squares on the plan. Each camera is cabled to the switch of its colour; each switch has one uplink to the core switch (dashed).</p>
  <table><thead><tr><th>Switch</th><th>Where</th><th>E m</th><th>N m</th><th>Cameras / ports</th><th>Camera cable</th><th>Longest camera run</th><th>Uplink to rack</th></tr></thead><tbody>${ye.switches.map((c,h)=>`<tr><td><span style="display:inline-block;width:10px;height:10px;background:${zr(h)};border:1px solid #161311;margin-right:5px"></span><b>${ai(h)}</b></td><td>${a(c.room)}</td><td>${c.pos.x.toFixed(1)}</td><td>${(-c.pos.z).toFixed(1)}</td><td>${c.n} / ${ye.ports}</td><td>${Nt(c.drop)}</td><td>${Nt(c.longest)}</td><td>${Nt(c.uplink)} ${c.fibre?"fibre":"Cat6"}</td></tr>`).join("")}</tbody></table>
  <p>Cable: about <b>${Nt(ae.cat6)} of Cat6</b> (${ae.boxes} boxes of ${gp} m): ${Nt(ae.drop)} from cameras to switches and ${Nt(ae.upCat)} of switch uplinks${ae.upFib?`, plus <b>${Nt(ae.upFib)} of fibre</b> for uplinks over ${zn} m`:""}. Longest camera run ${Nt(ae.longest)}${ae.over?`; <b>${ae.over} runs are over ${zn} m and need a PoE extender</b> (red on the plan)`:` (all within ${zn} m)`}${ae.noPort?`; <b>${ae.noPort} cameras have no free switch port</b>`:""}. Runs are estimated along the roof space at ${nr} m plus ${mp} m slack each. Estimated power: about ${ae.eq.watts} W (cameras on PoE, switches, core switch, server).</p>
  <h2>Camera schedule</h2><table><thead><tr>${s.map(c=>`<th>${a(c.replace(/_/g," "))}</th>`).join("")}</tr></thead><tbody>${n.map(c=>`<tr>${s.map(h=>`<td>${a(c[h])}</td>`).join("")}</tr>`).join("")}</tbody></table>
  <h2>Camera views</h2><div class="grid">${r.map(c=>`<figure>${c.url?`<img src="${c.url}">`:'<div style="aspect-ratio:16/9;border:1px dashed #d2c4b5;border-radius:6px;display:grid;place-items:center;color:#766a5e">No picture (view changed)</div>'}<figcaption><b>CAM-${tr(c.c.id)}</b> ${a(c.c.name)} \u2014 ${c.c.type}, ${c.c.mount} mount, ${c.c.pos.y.toFixed(1)} m high, bearing ${c.c.bearing().toFixed(0)}\xB0, tilt ${c.c.tilt.toFixed(0)}\xB0, ${c.c.hfov.toFixed(0)}\xB0 (${pp(c.c.hfov).toFixed(1)} mm)</figcaption></figure>`).join("")}</div>
  </body></html>`,l=window.open("","_blank");l?(l.document.open(),l.document.write(o),l.document.close()):qb(`AlAinStud_CCTV_report_${new Date().toISOString().slice(0,10)}.html`,o,"text/html")}function El(){let i=ee("#menu");i&&(i.hidden=!0)}var ub=null;function Pt(i){if(!i)return;let e=ee("#toast");e.textContent=i,e.classList.add("show"),clearTimeout(ub),ub=setTimeout(()=>e.classList.remove("show"),2600)}function es(i,e){ee("#loadBar").style.width=i+"%",e&&(ee("#loadMsg").textContent=e)}var Lr={eye:'<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',target:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg>',move:'<svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3M2 12l3-3M2 12l3 3M22 12l-3-3M22 12l-3 3"/></svg>',pin:'<svg viewBox="0 0 24 24"><path d="M9 3h6l-1 6 4 4H6l4-4zM12 13v8"/></svg>',trash:'<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>'};function Uw(){Ce&&Ce.setSize(window.innerWidth,window.innerHeight,!1),H.cams.forEach(i=>i.dirty=Math.max(i.dirty,1)),un()}async function Ow(){try{if(es(4,"Loading pictures\u2026"),await Jd("assets/views_data.js"),nu=window.HCS_VIEWS||null,await Jd("assets/coverage_data.js"),Zn=window.HCS_COVERAGE||null,nu?.plan&&(Ht=await Hb(nu.plan).catch(()=>null)),Jn)document.body.classList.add("plan-mode"),es(70,"Preparing the plan\u2026");else{if(es(6,"Loading model\u2026"),!await Jd("assets/stable_data.js"))throw new Error("the model file could not be loaded");await YM(),lp=Ht||Mp(600)}es(92,"Placing cameras\u2026");let i=fw();(i?i.cams:tb).forEach(t=>Dr(t,!1)),i?.nextId&&(H.nextId=Math.max(H.nextId,i.nextId)),Q0(i?.rack),Yn(),Cb();{let t=H.cams.find(Si);t&&Ni(t,!1)}Jn?Ww():(bw(),xw(),_w()),$n(".seg button").forEach(t=>t.addEventListener("click",()=>eu(t.dataset.mode))),ee("#btnAdd").addEventListener("click",()=>H.placing?On():eo({kind:"new"})),ee("#btnCov").addEventListener("click",()=>{H.showCoverage=!H.showCoverage,ee("#btnCov").classList.toggle("active",H.showCoverage),H.cams.forEach(t=>t.syncVisibility()),ar=!0,un()}),ee("#btnRoofs").addEventListener("click",()=>{H.showRoofs=!H.showRoofs,ob()}),ee("#btnCables").addEventListener("click",()=>{H.showCables&&(ye.sel=-1),wb(!H.showCables),Cn=!0});let e=t=>{ee("#rackCard").classList.toggle("collapsed",!t),ee("#netToggle").setAttribute("aria-expanded",t);try{localStorage.setItem("hcs_alain_net_open",t?"1":"0")}catch{}};e(localStorage.getItem("hcs_alain_net_open")!=="0"),ee("#netToggle").addEventListener("click",()=>e(ee("#rackCard").classList.contains("collapsed"))),ee("#netBest").addEventListener("click",()=>{let t=ae.cat6;so(),Yn(),Bt(),Pt(`Best layout \xB7 Cat6 \u2248 ${Nt(ae.cat6)}${t>ae.cat6+1?` (${Nt(t-ae.cat6)} less)`:""}${ye.switches.some(n=>n.pinned)||ae.pinned?" \xB7 pinned ones stayed":""}`)}),ee("#rackMove").addEventListener("click",()=>H.placing?On():eo({kind:"rack"})),ee("#rackGo").addEventListener("click",sw),ee("#rackPin").addEventListener("click",()=>{ae.pinned=!ae.pinned,op(),Bt(),Pt(ae.pinned?"Rack pinned: Best layout keeps it here":"Rack free: Best layout may move it")}),ee("#swMinus").addEventListener("click",()=>{ap(ye.switches.length-1),Yn(),Bt(),Pt(`${ye.switches.length} switches \xB7 Cat6 \u2248 ${Nt(ae.cat6)}`)}),ee("#swPlus").addEventListener("click",()=>{ap(ye.switches.length+1),Yn(),Bt(),Pt(`${ye.switches.length} switches \xB7 Cat6 \u2248 ${Nt(ae.cat6)}`)}),ee("#swPorts").addEventListener("change",t=>{ye.ports=+t.target.value,Cn=!0,Yn(),Bt()}),ee("#swList").addEventListener("click",t=>{let n=t.target.closest(".nrow");if(!n)return;let s=+n.dataset.sw,r=ye.switches[s],a=t.target.closest("button")?.dataset.a;a==="pin"?(r.pinned=!r.pinned,op(),Bt(),Pt(r.pinned?`${ai(s)} pinned: Best layout keeps it here`:`${ai(s)} free: Best layout may move it`)):a==="move"?H.placing?On():eo({kind:"switch",j:s}):a==="go"?Jn||Eb(r.pos,r.yaw,2.4):Mb(s)}),$n("#phaseBar button").forEach(t=>t.addEventListener("click",()=>uw(+t.dataset.p))),$n("#phaseView button").forEach(t=>t.addEventListener("click",()=>{lu=t.dataset.v==="new",ro(),Ur.scrollTop=0})),$n("#camFilter button").forEach(t=>t.addEventListener("click",()=>{Nr=t.dataset.f,ro(),Ur.scrollTop=0})),ee("#areaN").max=Zi.length,ee("#areaMinus").addEventListener("click",()=>_l(+ee("#areaN").value-1)),ee("#areaPlus").addEventListener("click",()=>_l(+ee("#areaN").value+1)),ee("#areaN").addEventListener("change",()=>_l(ee("#areaN").value,!0)),ee("#areaN").addEventListener("keydown",t=>{t.key==="Enter"&&t.target.blur()}),ee("#btnMenu").addEventListener("click",t=>{t.stopPropagation(),ee("#menu").hidden=!ee("#menu").hidden}),ee("#menu").addEventListener("click",t=>{t.target.closest("button")&&!t.target.closest("#btnReset")&&El()}),document.addEventListener("pointerdown",t=>{t.target.closest("#menu, #btnMenu")||El()}),ee("#btnExport").addEventListener("click",lb),ee("#btnReport").addEventListener("click",hb),ee("#btnImport").addEventListener("click",()=>ee("#fileIn").click()),ee("#fileIn").addEventListener("change",t=>{t.target.files[0]&&kw(t.target.files[0]),t.target.value=""}),ee("#btnHelp").addEventListener("click",()=>ee("#help").hidden=!ee("#help").hidden),ee("#help").addEventListener("click",t=>{(t.target.id==="help"||t.target.closest(".close"))&&(ee("#help").hidden=!0)}),ee("#throughExit").addEventListener("click",()=>Or(null)),ee("#btnReset").addEventListener("click",()=>{let t=ee("#btnReset");if(!t.classList.contains("confirm")){t.classList.add("confirm"),t.textContent="Click again to confirm",setTimeout(()=>{t.classList.remove("confirm"),t.textContent="Start over"},2500);return}t.classList.remove("confirm"),t.textContent="Start over",El(),H.cams.slice().forEach(n=>n.dispose()),H.cams=[],H.nextId=1,H.selected=null,tb.forEach(n=>Dr(n,!1)),Q0(null),rr(),Bt(),Pt("Reset to default cameras")}),window.addEventListener("resize",Uw),rr(),es(100,"Ready"),setTimeout(()=>ee("#loader").classList.add("done"),250),Jn?(zw(),ou()):(ob(),eu("walk"),Lb(Ke.position,Ke.quaternion),requestAnimationFrame(t=>{up=t,Wb(t)})),window.__app={state:H,player:De,net:ye,rack:ae,optimizeNet:so,updateRack:Yn,addCam:Dr,setMode:eu,startPlacing:eo,scene:ot,renderer:Ce,openReport:hb,exportViews:Ew,exportLayout:lb,setAreaCount:_l,maxArea:Zi.length,coverOf:Tp,liveCover:Za,soft:oo,planOnly:Jn,planPoint:t=>{let n=H.cams.find(o=>o.id===t),s=ee("#plan2d").getBoundingClientRect(),[r,a]=ts(n.pos.x,n.pos.z,Ht.width,Ht.height);return[s.left+at.x+r*at.s,s.top+at.y+a*at.s]}}}catch(i){console.error(i),ee("#loadMsg").textContent="Could not start: "+i.message,ee("#loader").classList.add("error")}}Ow();var at={s:1,x:0,y:0,fitted:!1},$d=!1;function zw(){let i=/blocked|context loss|lost/i.test(Ts);ee("#planWhy").textContent=i?"Edge has blocked 3D graphics for this page after earlier graphics resets. Close every Edge window and open the planner again to get the 3D view back.":"This browser is not giving the page 3D graphics"+(Ts?` (${Ts.replace(/\.$/,"")})`:"")+'. Close every browser window and open the planner again. If this still shows, turn on Settings \u2192 System \u2192 "Use graphics acceleration when available" and restart the browser.',ee("#planNote").hidden=!1}function ou(){!Jn||$d||($d=!0,requestAnimationFrame(()=>{$d=!1,Hw()}))}function Gw(){let i=ee("#plan2d").getBoundingClientRect();!Ht||!i.width||(at.s=Math.min(i.width/Ht.width,i.height/Ht.height)*.96,at.x=(i.width-Ht.width*at.s)/2,at.y=(i.height-Ht.height*at.s)/2,at.fitted=!0)}function Hw(){let i=ee("#plan2d"),e=i.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2);(i.width!==Math.round(e.width*t)||i.height!==Math.round(e.height*t))&&(i.width=Math.round(e.width*t),i.height=Math.round(e.height*t));let n=i.getContext("2d");if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#161311",n.fillRect(0,0,i.width,i.height),!Ht){n.fillStyle="#a39686",n.font=`${14*t}px Segoe UI, sans-serif`,n.fillText("Plan picture missing (assets/views_data.js)",20*t,30*t);return}at.fitted||Gw();let s=1/at.s,r=Ht.width,a=Ht.height;n.setTransform(t*at.s,0,0,t*at.s,t*at.x,t*at.y),n.drawImage(Ht,0,0),wp(n,r,a,{dot:4*s,lw:1.2*s,cables:H.showCables}),Ap(n,r,a,1.4*s);let o=H.selected;if(o){let[l,c]=ts(o.pos.x,o.pos.z,r,a);n.font=`600 ${13*s}px Segoe UI, sans-serif`,n.lineWidth=3*s,n.strokeStyle="rgba(22,19,17,0.9)",n.fillStyle="#ecbf84",n.strokeText(o.name,l+8*s,c-8*s),n.fillText(o.name,l+8*s,c-8*s)}}function Vw(i,e){let t=ee("#plan2d").getBoundingClientRect(),n=(i-t.left-at.x)/at.s,s=(e-t.top-at.y)/at.s;return{x:Oe.minX+n/Ht.width*(Oe.maxX-Oe.minX),z:Oe.minZ+s/Ht.height*(Oe.maxZ-Oe.minZ)}}function Ww(){let i=ee("#plan2d"),e=null;i.addEventListener("pointerdown",t=>{e={x:t.clientX,y:t.clientY,moved:0},i.setPointerCapture(t.pointerId)}),i.addEventListener("pointermove",t=>{if(!e)return;let n=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY,e.moved+=Math.abs(n)+Math.abs(s),e.moved>4&&(at.x+=n,at.y+=s,i.classList.add("grab"),ou())}),i.addEventListener("pointerup",t=>{let n=e&&e.moved<=4;if(e=null,i.classList.remove("grab"),!n||!Ht)return;let s=Vw(t.clientX,t.clientY),r=H.placing;if(r){if(r.kind==="new"){let c=Dr({pos:[s.x,H.mountHeight,s.z],mount:"wall",type:"bullet",yaw:0,tilt:25,hfov:90,range:18});Pt(`${c.name} added \xB7 use Point at to aim it`),t.shiftKey||On()}else if(r.kind==="move")r.cam.pos.x=s.x,r.cam.pos.z=s.z,r.cam.update(),Bt(),On(),Pt(`${r.cam.name} moved`);else if(r.kind==="aim")r.cam.yaw=Math.atan2(-(s.z-r.cam.pos.z),s.x-r.cam.pos.x)/Ze,r.cam.update(),Bt(),On(),Pt(`${r.cam.name} aimed`);else if(r.kind==="rack"){let c=vp(s.x,s.z);if(c){let h=rp(c,s.x,s.z);sr(h.x,h.z,h.yaw,h.room)}else sr(s.x,s.z,ae.yaw);ae.pinned=!0,Yn(),Bt(),On(),Pt(`Rack moved and pinned \xB7 Cat6 \u2248 ${Nt(ae.cat6)}`)}else if(r.kind==="switch"){let c=ye.switches[r.j];Ml(c,Sb(s.x,s.z,3)||{x:s.x,z:s.z}),c.pinned=!0,Yn(),Bt(),On(),Pt(`${ai(r.j)} moved to ${c.room} and pinned \xB7 Cat6 \u2248 ${Nt(ae.cat6)}`)}return}let a=i.getBoundingClientRect(),o=null,l=14;for(let c of H.cams){let[h,u]=ts(c.pos.x,c.pos.z,Ht.width,Ht.height),f=Math.hypot(a.left+at.x+h*at.s-t.clientX,a.top+at.y+u*at.s-t.clientY);f<l&&(l=f,o=c)}o&&Ni(o,!0)}),i.addEventListener("wheel",t=>{t.preventDefault();let n=i.getBoundingClientRect(),s=t.clientX-n.left,r=t.clientY-n.top,a=Math.exp(-Math.sign(t.deltaY)*.15),o=Gt(at.s*a,.2,12);at.x=s-(s-at.x)*o/at.s,at.y=r-(r-at.y)*o/at.s,at.s=o,ou()},{passive:!1}),window.addEventListener("keydown",t=>{t.key==="Escape"&&(H.placing?On():ee("#help").hidden?El():ee("#help").hidden=!0)})}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
