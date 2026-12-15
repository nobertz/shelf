(()=>{var ag=Object.defineProperty;var nf=(i,t)=>{for(var e in t)ag(i,e,{get:t[e],enumerable:!0})};var Ed={};nf(Ed,{_bookCloseup:()=>SS,_dropAt:()=>wS,_shoot:()=>fS,_throw:()=>bS,afterOpen:()=>gS,bookRect:()=>vS,debug:()=>MS,hoopReset:()=>hS,hoopSpot:()=>cS,hoopState:()=>uS,init:()=>rS,open:()=>mS,scrollToTop:()=>yS,setActive:()=>pS,setBooks:()=>oS,setHoopBest:()=>dS,setInsets:()=>aS,setMode:()=>lS,showOptions:()=>xS,stats:()=>_S});var Yf=0,nu=1,Zf=2;var Fs=1,$f=2,Rr=3,Wn=0,Je=1,je=2,Bs=0,Cr=1,We=2,iu=3,su=4,Jf=5;var Ds=100,Kf=101,jf=102,Qf=103,tp=104,ep=200,np=201,ip=202,sp=203,ru=204,ou=205,rp=206,op=207,ap=208,lp=209,cp=210,hp=211,up=212,dp=213,fp=214,al=0,ll=1,cl=2,pr=3,hl=4,ul=5,dl=6,fl=7,au=0,pp=1,mp=2,xi=0,lu=1,cu=2,hu=3,Us=4,uu=5,du=6,fu=7;var pu=300,Os=301,Pr=302,Xl=303,Yl=304,wn=1e3,di=1001,pl=1002,an=1003,gp=1004;var qo=1005;var yn=1006,Zl=1007;var Oi=1008;var Tn=1009,mu=1010,gu=1011,Ir=1012,$l=1013,ni=1014,qn=1015,ii=1016,Jl=1017,Kl=1018,zs=1020,xu=35902,vu=35899,yu=1021,_u=1022,si=1023,Ni=1026,zi=1027,jl=1028,Ql=1029,us=1030,tc=1031;var ec=1033,Xo=33776,Yo=33777,Zo=33778,$o=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,lc=37496,cc=37488,hc=37489,Jo=37490,uc=37491,dc=37808,fc=37809,pc=37810,mc=37811,gc=37812,xc=37813,vc=37814,yc=37815,_c=37816,Mc=37817,bc=37818,wc=37819,Sc=37820,Ec=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,Ko=36285,Ic=36286;var vo=2300,ml=2301,sl=2302,Gh=2303,Wh=2400,qh=2401,Xh=2402;var xp=3200;var Nc=0,vp=1,ki="",Se="srgb",yo="srgb-linear",_o="linear",Ae="srgb";var rl=7680;var yp=519,_p=512,Mp=513,bp=514,Mu=515,wp=516,Sp=517,bu=518,wu=519,Su=35044;var Eu="300 es",Vn=2e3,mr=2001;function lg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ep(){let i=gr("canvas");return i.style.display="block",i}var sf={},xr=null;function Mo(...i){let t="THREE."+i.shift();xr?xr("log",t,...i):console.log(t,...i)}function Tp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Tp(i);let t="THREE."+i.shift();if(xr)xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Tp(i);let t="THREE."+i.shift();if(xr)xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mo(...i){let t=i.join(" ");t in sf||(sf[t]=!0,Kt(...i))}function Ap(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rp={[al]:al,[cl]:dl,[hl]:hl,[pr]:ul,[ll]:ll,[dl]:cl,[fl]:fl,[ul]:pr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,gl=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function hg(i,t){return(i%t+t)%t}function xh(i,t,e){return(1-e)*i+e*t}function Cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(i,t){if(t.constructor===Float32Array)return i;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ip(i,t){if(t.constructor===Float32Array)return i;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Iu=class Iu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Iu.prototype.isVector2=!0;var pt=Iu,Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==d||c!==p||h!==g){let m=l*d+c*p+h*g+f*v;m<0&&(d=-d,p=-p,g=-g,v=-v,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);x=Math.sin(x*y)/w,a=Math.sin(a*y)/w,l=l*x+d*a,c=c*x+p*a,h=h*x+g*a,f=f*x+v*a}else{l=l*x+d*a,c=c*x+p*a,h=h*x+g*a,f=f*x+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*p-c*d,t[e+1]=l*g+h*d+c*f-a*p,t[e+2]=c*g+h*p+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var N=Nu,vh=new N,rf=new Ve,Lu=class Lu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],x=s[6],y=s[1],w=s[4],b=s[7],A=s[2],T=s[5],M=s[8];return r[0]=o*v+a*y+l*A,r[3]=o*m+a*w+l*T,r[6]=o*x+a*b+l*M,r[1]=c*v+h*y+f*A,r[4]=c*m+h*w+f*T,r[7]=c*x+h*b+f*M,r[2]=d*v+p*y+g*A,r[5]=d*m+p*w+g*T,r[8]=d*x+p*b+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(t,e)),this}rotate(t){return mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Lu.prototype.isMatrix3=!0;var re=Lu,yh=new re,of=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ug(){let i={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yo]:{primaries:t,whitePoint:n,transfer:_o,toXYZ:of,fromXYZ:af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:of,fromXYZ:af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}var ve=ug();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=gr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_h(s[o].image)):r.push(_h(s[o]))}else r=_h(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var fg=0,Mh=new N,Ye=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=yn,o=Oi,a=si,l=Tn,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=ds(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=pu;Ye.DEFAULT_ANISOTROPY=1;var Fu=class Fu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(p+1)/2,A=(x+1)/2,T=(h+d)/4,M=(f+v)/4,E=(g+m)/4;return w>b&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=M/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=M/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fu.prototype.isVector4=!0;var Ie=Fu,vl=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bo=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ql=class ql{constructor(t,e,n,s,r,o,a,l,c,h,f,d,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,p,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,f,d,p,g,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=d,x[3]=p,x[7]=g,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ql().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,g=c*h,v=c*f;e[0]=d+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,g=c*h,v=c*f;e[0]=d-v*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+g,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+v,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pg,t,mg)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Qi.crossVectors(n,Pn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Qi.crossVectors(n,Pn)),Qi.normalize(),Ra.crossVectors(Pn,Qi),s[0]=Qi.x,s[4]=Ra.x,s[8]=Pn.x,s[1]=Qi.y,s[5]=Ra.y,s[9]=Pn.y,s[2]=Qi.z,s[6]=Ra.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],x=n[14],y=n[3],w=n[7],b=n[11],A=n[15],T=s[0],M=s[4],E=s[8],F=s[12],I=s[1],B=s[5],H=s[9],O=s[13],P=s[2],D=s[6],U=s[10],q=s[14],J=s[3],W=s[7],Z=s[11],j=s[15];return r[0]=o*T+a*I+l*P+c*J,r[4]=o*M+a*B+l*D+c*W,r[8]=o*E+a*H+l*U+c*Z,r[12]=o*F+a*O+l*q+c*j,r[1]=h*T+f*I+d*P+p*J,r[5]=h*M+f*B+d*D+p*W,r[9]=h*E+f*H+d*U+p*Z,r[13]=h*F+f*O+d*q+p*j,r[2]=g*T+v*I+m*P+x*J,r[6]=g*M+v*B+m*D+x*W,r[10]=g*E+v*H+m*U+x*Z,r[14]=g*F+v*O+m*q+x*j,r[3]=y*T+w*I+b*P+A*J,r[7]=y*M+w*B+b*D+A*W,r[11]=y*E+w*H+b*U+A*Z,r[15]=y*F+w*O+b*q+A*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],x=t[15],y=l*p-c*d,w=a*p-c*f,b=a*d-l*f,A=o*p-c*h,T=o*d-l*h,M=o*f-a*h;return e*(v*y-m*w+x*b)-n*(g*y-m*A+x*T)+s*(g*w-v*A+x*M)-r*(g*b-v*T+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],x=t[15],y=e*a-n*o,w=e*l-s*o,b=e*c-r*o,A=n*l-s*a,T=n*c-r*a,M=s*c-r*l,E=h*v-f*g,F=h*m-d*g,I=h*x-p*g,B=f*m-d*v,H=f*x-p*v,O=d*x-p*m,P=y*O-w*H+b*B+A*I-T*F+M*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=(a*O-l*H+c*B)*D,t[1]=(s*H-n*O-r*B)*D,t[2]=(v*M-m*T+x*A)*D,t[3]=(d*T-f*M-p*A)*D,t[4]=(l*I-o*O-c*F)*D,t[5]=(e*O-s*I+r*F)*D,t[6]=(m*b-g*M-x*w)*D,t[7]=(h*M-d*b+p*w)*D,t[8]=(o*H-a*I+c*E)*D,t[9]=(n*I-e*H-r*E)*D,t[10]=(g*T-v*b+x*y)*D,t[11]=(f*b-h*T-p*y)*D,t[12]=(a*F-o*B-l*E)*D,t[13]=(e*B-n*F+s*E)*D,t[14]=(v*w-g*A-m*y)*D,t[15]=(h*A-f*w+d*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,g=r*f,v=o*h,m=o*f,x=a*f,y=l*c,w=l*h,b=l*f,A=n.x,T=n.y,M=n.z;return s[0]=(1-(v+x))*A,s[1]=(p+b)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(p-b)*T,s[5]=(1-(d+x))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+w)*M,s[9]=(m-y)*M,s[10]=(1-(d+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=$s.set(s[0],s[1],s[2]).length(),a=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,f=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===mr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Vn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===mr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ql.prototype.isMatrix4=!0;var me=ql,$s=new N,jn=new me,pg=new N(0,0,0),mg=new N(1,1,1),Qi=new N,Ra=new N,Pn=new N,lf=new me,cf=new Ve,Ge=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cf.setFromEuler(this),this.setFromQuaternion(cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gg=0,hf=new N,Js=new Ve,Ei=new me,Ca=new N,io=new N,xg=new N,vg=new Ve,uf=new N(1,0,0),df=new N(0,1,0),ff=new N(0,0,1),pf={type:"added"},yg={type:"removed"},Ks={type:"childadded",child:null},bh={type:"childremoved",child:null},Ke=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Ge,n=new Ve,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new re}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(uf,t)}rotateY(t){return this.rotateOnAxis(df,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return hf.copy(t).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uf,t)}translateY(t){return this.translateOnAxis(df,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(io,Ca,this.up):Ei.lookAt(Ca,io,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ei),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yg),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pf),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new N(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=hg(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wh(o,r,t+1/3),this.g=wh(o,r,t),this.b=wh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=Np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return ve.workingToColorSpace(pn.copy(this),t),Math.round(pe(pn.r*255,0,255))*65536+Math.round(pe(pn.g*255,0,255))*256+Math.round(pe(pn.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Se){ve.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Pa);let n=xh(ts.h,Pa.h,e),s=xh(ts.s,Pa.s,e),r=xh(ts.l,Pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new wt;wt.NAMES=Np;var Ts=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Li=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new N,Ti=new N,Sh=new N,Ai=new N,js=new N,Qs=new N,mf=new N,Eh=new N,Th=new N,Ah=new N,Rh=new Ie,Ch=new Ie,Ph=new Ie,Pi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ti.subVectors(n,e),Sh.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ti),l=Qn.dot(Sh),c=Ti.dot(Ti),h=Ti.dot(Sh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Rh.setScalar(0),Ch.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Ch,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ti.subVectors(t,e),Qn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Qn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),Eh.subVectors(t,n);let l=js.dot(Eh),c=Qs.dot(Eh);if(l<=0&&c<=0)return e.copy(n);Th.subVectors(t,s);let h=js.dot(Th),f=Qs.dot(Th);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(js,o);Ah.subVectors(t,r);let p=js.dot(Ah),g=Qs.dot(Ah);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Qs,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return mf.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(mf,a);let x=1/(m+v+d);return o=v*x,a=d*x,e.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),Na.subVectors(this.max,so),tr.subVectors(t.a,so),er.subVectors(t.b,so),nr.subVectors(t.c,so),es.subVectors(er,tr),ns.subVectors(nr,er),Ms.subVectors(tr,nr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Ms.z,Ms.y,es.z,0,-es.x,ns.z,0,-ns.x,Ms.z,0,-Ms.x,-es.y,es.x,0,-ns.y,ns.x,0,-Ms.y,Ms.x,0];return!Ih(e,tr,er,nr,Na)||(e=[1,0,0,0,1,0,0,0,1],!Ih(e,tr,er,nr,Na))?!1:(La.crossVectors(es,ns),e=[La.x,La.y,La.z],Ih(e,tr,er,nr,Na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new N,new N,new N,new N,new N,new N,new N,new N],ti=new N,Ia=new pi,tr=new N,er=new N,nr=new N,es=new N,ns=new N,Ms=new N,so=new N,Na=new N,La=new N,bs=new N;function Ih(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new N,Fa=new pt,Mg=0,Le=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?Lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ip(t,this.array)}};var wo=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var So=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},bg=new pi,ro=new N,Nh=new N,mi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Nh)),this.expandByPoint(ro.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wg=0,Hn=new me,Lh=new Ke,ir=new N,In=new pi,oo=new pi,rn=new N,Re=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lg(t)?So:wo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(In.min,oo.min),In.expandByPoint(rn),rn.addVectors(In.max,oo.max),In.expandByPoint(rn)):(In.expandByPoint(oo.min),In.expandByPoint(oo.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)rn.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),rn.add(ir)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new N,l[F]=new N;let h=new N,f=new N,d=new N,p=new pt,g=new pt,v=new pt,m=new N,x=new N;function y(F,I,B){c[F]=c[I]=c[B]=1,h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,I),d.fromBufferAttribute(n,B),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,I),v.fromBufferAttribute(r,B),f.sub(h),d.sub(h),g.sub(p),v.sub(p);let H=1/(g.x*v.y-v.x*g.y);isFinite(H)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(H),x.copy(d).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(H),a[F].add(m),a[I].add(m),a[B].add(m),l[F].add(x),l[I].add(x),l[B].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,I=w.length;F<I;++F){let B=w[F],H=B.start,O=B.count;for(let P=H,D=H+O;P<D;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new N,A=new N,T=new N,M=new N;function E(F){T.fromBufferAttribute(s,F),M.copy(T);let I=a[F];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),A.crossVectors(M,I);let H=A.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,H)}for(let F=0,I=n.count;F<I;++F)c[F]&&E(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let x=0;x<h;x++)d[g++]=c[p++]}return new Le(d,h,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ds()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new N,Eo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Lc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ip(t,this.data.array)}},Fh=new N,Sg=new N,Eg=new re,mn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fh.subVectors(n,e).cross(Sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eg.getNormalMatrix(t),s=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tg=0,ei=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Cr,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Sn=class extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sr,ao=new N,rr=new N,or=new N,ar=new pt,lo=new pt,Lp=new me,Ba=new N,co=new N,Da=new N,xf=new pt,Bh=new pt,vf=new pt,Ln=class extends Ke{constructor(t=new Sn){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _l(e,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Eo(n,3,0,!1)),sr.setAttribute("uv",new Eo(n,2,3,!1))}this.geometry=sr,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ua(Ba.set(-.5,-.5,0),or,o,rr,s,r),Ua(co.set(.5,-.5,0),or,o,rr,s,r),Ua(Da.set(.5,.5,0),or,o,rr,s,r),xf.set(0,0),Bh.set(1,0),vf.set(1,1);let a=t.ray.intersectTriangle(Ba,co,Da,!1,ao);if(a===null&&(Ua(co.set(-.5,.5,0),or,o,rr,s,r),Bh.set(0,1),a=t.ray.intersectTriangle(Ba,Da,co,!1,ao),a===null))return;let l=t.ray.origin.distanceTo(ao);l<t.near||l>t.far||e.push({distance:l,point:ao.clone(),uv:Pi.getInterpolation(ao,Ba,co,Da,xf,Bh,vf,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Ua(i,t,e,n,s,r){ar.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lo.x=r*ar.x-s*ar.y,lo.y=s*ar.x+r*ar.y):lo.copy(ar),i.copy(t),i.x+=lo.x,i.y+=lo.y,i.applyMatrix4(Lp)}var Ci=new N,Dh=new N,Oa=new N,za=new N,As=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dh.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),za.copy(this.origin).sub(Dh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Oa),a=za.dot(this.direction),l=-za.dot(Oa),c=za.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let v=1/h;f*=v,d*=v,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Dh).addScaledVector(Oa,d),p}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,p=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,x=n.x-o.x,y=n.y-o.y,w=n.z-o.z,b=Math.abs(l),A=Math.abs(c),T=Math.abs(h),M,E,F,I,B,H,O,P,D,U,q,J;if(b>=A&&b>=T?(F=l,H=f,D=g,J=x,l>=0?(M=c,E=h,I=d,B=p,O=v,P=m,U=y,q=w):(M=h,E=c,I=p,B=d,O=m,P=v,U=w,q=y)):A>=T?(F=c,H=d,D=v,J=y,c>=0?(M=h,E=l,I=p,B=f,O=m,P=g,U=w,q=x):(M=l,E=h,I=f,B=p,O=g,P=m,U=x,q=w)):(F=h,H=p,D=m,J=w,h>=0?(M=l,E=c,I=f,B=d,O=g,P=v,U=x,q=y):(M=c,E=l,I=d,B=f,O=v,P=g,U=y,q=x)),F===0)return null;let W=M/F,Z=E/F,j=1/F,rt=I-W*H,yt=B-Z*H,$=O-W*D,dt=P-Z*D,bt=U-W*J,Ft=q-Z*J,vt=bt*dt-Ft*$,Ot=rt*Ft-yt*bt,de=$*yt-dt*rt;if(s){if(vt<0||Ot<0||de<0)return null}else if((vt<0||Ot<0||de<0)&&(vt>0||Ot>0||de>0))return null;let Gt=vt+Ot+de;if(Gt===0)return null;let Pt=j*(vt*H+Ot*D+de*J);return(Gt>0?Pt<0:Pt>0)?null:this.at(Pt/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yf=new me,ws=new As,ka=new mi,_f=new N,Ha=new N,Va=new N,Ga=new N,Uh=new N,Wa=new N,Mf=new N,qa=new N,et=class extends Ke{constructor(t=new Re,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Uh.fromBufferAttribute(f,t),o?Wa.addScaledVector(Uh,h):Wa.addScaledVector(Uh.sub(e),h))}e.add(Wa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(ka.containsPoint(ws.origin)===!1&&(ws.intersectSphere(ka,_f)===null||ws.origin.distanceToSquared(_f)>(t.far-t.near)**2))&&(yf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],x=o[m.materialIndex],y=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,A=w;b<A;b+=3){let T=a.getX(b),M=a.getX(b+1),E=a.getX(b+2);s=Xa(this,x,t,n,c,h,f,T,M,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let y=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=Xa(this,o,t,n,c,h,f,y,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],x=o[m.materialIndex],y=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=y,A=w;b<A;b+=3){let T=b,M=b+1,E=b+2;s=Xa(this,x,t,n,c,h,f,T,M,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,x=v;m<x;m+=3){let y=m,w=m+1,b=m+2;s=Xa(this,o,t,n,c,h,f,y,w,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ag(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wn,a),l===null)return null;qa.copy(a),qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qa);return c<e.near||c>e.far?null:{distance:c,point:qa.clone(),object:i}}function Xa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ha),i.getVertexPosition(l,Va),i.getVertexPosition(c,Ga);let h=Ag(i,t,e,n,Ha,Va,Ga,Mf);if(h){let f=new N;Pi.getBarycoord(Mf,Ha,Va,Ga,f),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,l,c,f,new pt)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,l,c,f,new pt)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};Pi.getNormal(Ha,Va,Ga,d.normal),h.face=d,h.barycoord=f}return h}var To=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,c=an,h=an,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ao=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new me,bf=new me,Ya=[],wf=new pi,Rg=new me,ho=new et,uo=new mi,ss=class extends et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),wf.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),uo.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),bf.multiplyMatrices(n,lr),ho.matrixWorld=bf,ho.raycast(t,Ya);for(let o=0,a=Ya.length;o<a;o++){let l=Ya[o];l.instanceId=r,l.object=this,e.push(l)}Ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new To(new Float32Array(s*this.count),s,this.count,jl,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new mi,Cg=new pt(.5,.5),Za=new N,rs=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],v=r[9],m=r[10],x=r[11],y=r[12],w=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,x-g,A-y).normalize(),s[1].setComponents(c+o,p+h,x+g,A+y).normalize(),s[2].setComponents(c+a,p+f,x+v,A+w).normalize(),s[3].setComponents(c-a,p-f,x-v,A-w).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,p-d,x-m,A-b).normalize();else if(s[4].setComponents(c-l,p-d,x-m,A-b).normalize(),e===Vn)s[5].setComponents(c+l,p+d,x+m,A+b).normalize();else if(e===mr)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=Cg.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sf=new me,Ml=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Sf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(Sf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Mr=class extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bl=new N,wl=new N,Ef=new me,fo=new As,$a=new mi,Oh=new N,Tf=new N,Sl=class extends Ke{constructor(t=new Re,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)bl.fromBufferAttribute(e,s-1),wl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bl.distanceTo(wl);t.setAttribute("lineDistance",new ye(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;Ef.copy(s).invert(),fo.copy(t.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let x=h.getX(v),y=h.getX(v+1),w=Ja(this,t,fo,l,x,y,v);w&&e.push(w)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),x=Ja(this,t,fo,l,v,m,g-1);x&&e.push(x)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let x=Ja(this,t,fo,l,v,v+1,v);x&&e.push(x)}if(this.isLineLoop){let v=Ja(this,t,fo,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ja(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(bl.fromBufferAttribute(a,s),wl.fromBufferAttribute(a,r),e.distanceSqToSegment(bl,wl,Oh,Tf)>n)return;Oh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oh);if(!(c<t.near||c>t.far))return{distance:c,point:Tf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Af=new N,Rf=new N,Rs=class extends Sl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Af.fromBufferAttribute(e,s),Rf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Af.distanceTo(Rf);t.setAttribute("lineDistance",new ye(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gn=class extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cf=new me,Yh=new As,Ka=new mi,ja=new N,Fn=class extends Ke{constructor(t=new Re,e=new Gn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;Cf.copy(s).invert(),Yh.copy(t.ray).applyMatrix4(Cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,v=p;g<v;g++){let m=c.getX(g);ja.fromBufferAttribute(f,m),Pf(ja,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,v=p;g<v;g++)ja.fromBufferAttribute(f,g),Pf(ja,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pf(i,t,e,n,s,r,o){let a=Yh.distanceSqToPoint(i);if(a<e){let l=new N;Yh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ro=class extends Ye{constructor(t=[],e=Os,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bn=class extends Ye{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Ye{constructor(t,e,n=ni,s,r,o,a=an,l=an,c,h=Ni,f=1){if(h!==Ni&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Co=class extends Fi{constructor(t,e=ni,n=Os,s,r,o=an,a=an,l,c=Ni){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ae=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2));function g(v,m,x,y,w,b,A,T,M,E,F){let I=b/M,B=A/E,H=b/2,O=A/2,P=T/2,D=M+1,U=E+1,q=0,J=0,W=new N;for(let Z=0;Z<U;Z++){let j=Z*B-O;for(let rt=0;rt<D;rt++){let yt=rt*I-H;W[v]=yt*y,W[m]=j*w,W[x]=P,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[x]=T>0?1:-1,h.push(W.x,W.y,W.z),f.push(rt/M),f.push(1-Z/E),q+=1}}for(let Z=0;Z<E;Z++)for(let j=0;j<M;j++){let rt=d+j+D*Z,yt=d+j+D*(Z+1),$=d+(j+1)+D*(Z+1),dt=d+(j+1)+D*Z;l.push(rt,yt,dt),l.push(yt,$,dt),J+=6}a.addGroup(p,J,F),p+=J,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bi=class i extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(a,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fe=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,v=[],m=n/2,x=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(p,2));function y(){let b=new N,A=new N,T=0,M=(e-t)/n;for(let E=0;E<=r;E++){let F=[],I=E/r,B=I*(e-t)+t;for(let H=0;H<=s;H++){let O=H/s,P=O*l+a,D=Math.sin(P),U=Math.cos(P);A.x=B*D,A.y=-I*n+m,A.z=B*U,f.push(A.x,A.y,A.z),b.set(D,M,U).normalize(),d.push(b.x,b.y,b.z),p.push(O,1-I),F.push(g++)}v.push(F)}for(let E=0;E<s;E++)for(let F=0;F<r;F++){let I=v[F][E],B=v[F+1][E],H=v[F+1][E+1],O=v[F][E+1];(t>0||F!==0)&&(h.push(I,B,O),T+=3),(e>0||F!==r-1)&&(h.push(B,H,O),T+=3)}c.addGroup(x,T,0),x+=T}function w(b){let A=g,T=new pt,M=new N,E=0,F=b===!0?t:e,I=b===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),g++;let B=g;for(let H=0;H<=s;H++){let P=H/s*l+a,D=Math.cos(P),U=Math.sin(P);M.x=F*U,M.y=m*I,M.z=F*D,f.push(M.x,M.y,M.z),d.push(0,I,0),T.x=D*.5+.5,T.y=U*.5*I+.5,p.push(T.x,T.y),g++}for(let H=0;H<s;H++){let O=A+H,P=B+H;b===!0?h.push(P,P+1,O):h.push(P+1,P,O),E+=3}c.addGroup(x,E,b===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class i extends fe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new N,b=new N,A=new N;for(let T=0;T<e.length;T+=3)p(e[T+0],w),p(e[T+1],b),p(e[T+2],A),l(w,b,A,y)}function l(y,w,b,A){let T=A+1,M=[];for(let E=0;E<=T;E++){M[E]=[];let F=y.clone().lerp(b,E/T),I=w.clone().lerp(b,E/T),B=T-E;for(let H=0;H<=B;H++)H===0&&E===T?M[E][H]=F:M[E][H]=F.clone().lerp(I,H/B)}for(let E=0;E<T;E++)for(let F=0;F<2*(T-E)-1;F++){let I=Math.floor(F/2);F%2===0?(d(M[E][I+1]),d(M[E+1][I]),d(M[E][I])):(d(M[E][I+1]),d(M[E+1][I+1]),d(M[E+1][I]))}}function c(y){let w=new N;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(y),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let y=new N;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let b=m(y)/2/Math.PI+.5,A=x(y)/Math.PI+.5;o.push(b,1-A)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let w=o[y+0],b=o[y+2],A=o[y+4],T=Math.max(w,b,A),M=Math.min(w,b,A);T>.9&&M<.1&&(w<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,w){let b=y*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function g(){let y=new N,w=new N,b=new N,A=new N,T=new pt,M=new pt,E=new pt;for(let F=0,I=0;F<r.length;F+=9,I+=6){y.set(r[F+0],r[F+1],r[F+2]),w.set(r[F+3],r[F+4],r[F+5]),b.set(r[F+6],r[F+7],r[F+8]),T.set(o[I+0],o[I+1]),M.set(o[I+2],o[I+3]),E.set(o[I+4],o[I+5]),A.copy(y).add(w).add(b).divideScalar(3);let B=m(A);v(T,I+0,y,B),v(M,I+2,w,B),v(E,I+4,b,B)}}function v(y,w,b,A){A<0&&y.x===1&&(o[w]=y.x-1),b.x===0&&b.z===0&&(o[w]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new me;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(pe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tl=class extends br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var If=new N,Nf=new N,zh=new Tu,kh=new Tu,Hh=new Tu,os=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Nf.subVectors(s[0],s[1]).add(s[0]),c=Nf);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(If.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=If),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),zh.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,v,m),kh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,v,m),Hh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),kh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Hh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(zh.calc(l),kh.calc(l),Hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Pg(i,t){let e=1-i;return e*e*t}function Ig(i,t){return 2*(1-i)*i*t}function Ng(i,t){return i*i*t}function go(i,t,e,n){return Pg(i,t)+Ig(i,e)+Ng(i,n)}function Lg(i,t){let e=1-i;return e*e*e*t}function Fg(i,t){let e=1-i;return 3*e*e*i*t}function Bg(i,t){return 3*(1-i)*i*i*t}function Dg(i,t){return i*i*i*t}function xo(i,t,e,n,s){return Lg(i,t)+Fg(i,e)+Bg(i,n)+Dg(i,s)}var No=class extends Dn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends Dn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y),xo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Dn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends Dn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends Dn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends Dn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(go(t,s.x,r.x,o.x),go(t,s.y,r.y,o.y),go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Lf(a,l.x,c.x,h.x,f.x),Lf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:os,CubicBezierCurve:No,CubicBezierCurve3:Al,EllipseCurve:br,LineCurve:Lo,LineCurve3:Rl,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:Bo,SplineCurve:Do}),Pl=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cs=class extends Pl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lo(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Fo(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new No(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Do(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new br(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wr=class extends Cs{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cs().fromJSON(s))}return this}};function Ug(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Vg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let d=e;d<s;d+=e){let p=i[d],g=i[d+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Uo(r,o,e,a,l,c,0),o}function Fp(i,t,e,n,s){let r;if(s===Qg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ff(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ff(o/n|0,i[o],i[o+1],r);return r&&Sr(r,r.next)&&(zo(r),r=r.next),r}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||He(e.prev,e,e.next)===0)){if(zo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Uo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Yg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?zg(i,n,s,r):Og(i)){t.push(l.i,i.i,c.i),zo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=kg(Ps(i),t),Uo(i,t,e,n,s,r,2)):o===2&&Hg(i,t,e,n,s,r):Uo(Ps(i),t,e,n,s,r,1);break}}}function Og(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=p&&po(s,a,r,l,o,c,g.x,g.y)&&He(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(He(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,f,d),v=Math.max(a,l,c),m=Math.max(h,f,d),x=Zh(p,g,t,e,n),y=Zh(v,m,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=x&&b&&b.z<=y;){if(w.x>=p&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&po(a,h,l,f,c,d,w.x,w.y)&&He(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&po(a,h,l,f,c,d,b.x,b.y)&&He(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=x;){if(w.x>=p&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&po(a,h,l,f,c,d,w.x,w.y)&&He(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&po(a,h,l,f,c,d,b.x,b.y)&&He(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function kg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Sr(n,s)&&Dp(n,e,e.next,s)&&Oo(n,s)&&Oo(s,n)&&(t.push(n.i,e.i,s.i),zo(e),zo(e.next),e=i=s),e=e.next}while(e!==i);return Ps(e)}function Hg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jg(o,a)){let l=Up(o,a);o=Ps(o,o.next),l=Ps(l,l.next),Uo(o,t,e,n,s,r,0),Uo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Vg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Fp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push($g(c))}s.sort(Gg);for(let r=0;r<s.length;r++)e=Wg(s[r],e);return e}function Gg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Wg(i,t){let e=qg(i,t);if(!e)return t;let n=Up(e,i);return Ps(n,n.next),Ps(e,e.next)}function qg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Sr(i,e))return e;do{if(Sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Bp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Oo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Xg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Xg(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function Yg(i,t,e,n){let s=i;do s.z===0&&(s.z=Zh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zg(s)}function Zg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Zh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function po(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Bp(i,t,e,n,s,r,o,a)}function Jg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Kg(i,t)&&(Oo(i,t)&&Oo(t,i)&&jg(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||Sr(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Sr(i,t){return i.x===t.x&&i.y===t.y}function Dp(i,t,e,n){let s=tl(He(i,t,e)),r=tl(He(i,t,n)),o=tl(He(e,n,i)),a=tl(He(e,n,t));return!!(s!==r&&o!==a||s===0&&Qa(i,e,t)||r===0&&Qa(i,n,t)||o===0&&Qa(e,i,n)||a===0&&Qa(e,t,n))}function Qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function tl(i){return i>0?1:i<0?-1:0}function Kg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Dp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oo(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function jg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Up(i,t){let e=$h(i.i,i.x,i.y),n=$h(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ff(i,t,e,n){let s=$h(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $h(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jh=class{static triangulate(t,e,n=2){return Ug(t,e,n)}},Es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bf(t),Df(n,t);let o=t.length;e.forEach(Bf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Df(n,e[l]);let a=Jh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Df(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ko=class i extends Re{constructor(t=new wr([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:tx,w,b=!1,A,T,M,E;if(x){w=x.getSpacedPoints(h),b=!0,d=!1;let st=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,st),T=new N,M=new N,E=new N}d||(m=0,p=0,g=0,v=0);let F=a.extractPoints(c),I=F.shape,B=F.holes;if(!Es.isClockWise(I)){I=I.reverse();for(let st=0,at=B.length;st<at;st++){let ut=B[st];Es.isClockWise(ut)&&(B[st]=ut.reverse())}}function O(st){let ut=10000000000000001e-36,Et=st[0];for(let xt=1;xt<=st.length;xt++){let Yt=xt%st.length,Ut=st[Yt],jt=Ut.x-Et.x,ce=Ut.y-Et.y,le=jt*jt+ce*ce,G=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Et.x),Math.abs(Et.y)),Oe=ut*G*G;if(le<=Oe){st.splice(Yt,1),xt--;continue}Et=Ut}}O(I),B.forEach(O);let P=B.length,D=I;for(let st=0;st<P;st++){let at=B[st];I=I.concat(at)}function U(st,at,ut){return at||ee("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(at,ut)}let q=I.length;function J(st,at,ut){let Et,xt,Yt,Ut=st.x-at.x,jt=st.y-at.y,ce=ut.x-st.x,le=ut.y-st.y,G=Ut*Ut+jt*jt,Oe=Ut*le-jt*ce;if(Math.abs(Oe)>Number.EPSILON){let he=Math.sqrt(G),Te=Math.sqrt(ce*ce+le*le),Tt=at.x-jt/he,Be=at.y+Ut/he,Zt=ut.x-le/Te,te=ut.y+ce/Te,L=((Zt-Tt)*le-(te-Be)*ce)/(Ut*le-jt*ce);Et=Tt+Ut*L-st.x,xt=Be+jt*L-st.y;let S=Et*Et+xt*xt;if(S<=2)return new pt(Et,xt);Yt=Math.sqrt(S/2)}else{let he=!1;Ut>Number.EPSILON?ce>Number.EPSILON&&(he=!0):Ut<-Number.EPSILON?ce<-Number.EPSILON&&(he=!0):Math.sign(jt)===Math.sign(le)&&(he=!0),he?(Et=-jt,xt=Ut,Yt=Math.sqrt(G)):(Et=Ut,xt=jt,Yt=Math.sqrt(G/2))}return new pt(Et/Yt,xt/Yt)}let W=[];for(let st=0,at=D.length,ut=at-1,Et=st+1;st<at;st++,ut++,Et++)ut===at&&(ut=0),Et===at&&(Et=0),W[st]=J(D[st],D[ut],D[Et]);let Z=[],j,rt=W.concat();for(let st=0,at=P;st<at;st++){let ut=B[st];j=[];for(let Et=0,xt=ut.length,Yt=xt-1,Ut=Et+1;Et<xt;Et++,Yt++,Ut++)Yt===xt&&(Yt=0),Ut===xt&&(Ut=0),j[Et]=J(ut[Et],ut[Yt],ut[Ut]);Z.push(j),rt=rt.concat(j)}let yt;if(m===0)yt=Es.triangulateShape(D,B);else{let st=[],at=[];for(let ut=0;ut<m;ut++){let Et=ut/m,xt=p*Math.cos(Et*Math.PI/2),Yt=g*Math.sin(Et*Math.PI/2)+v;for(let Ut=0,jt=D.length;Ut<jt;Ut++){let ce=U(D[Ut],W[Ut],Yt);Ot(ce.x,ce.y,-xt),Et===0&&st.push(ce)}for(let Ut=0,jt=P;Ut<jt;Ut++){let ce=B[Ut];j=Z[Ut];let le=[];for(let G=0,Oe=ce.length;G<Oe;G++){let he=U(ce[G],j[G],Yt);Ot(he.x,he.y,-xt),Et===0&&le.push(he)}Et===0&&at.push(le)}}yt=Es.triangulateShape(st,at)}let $=yt.length,dt=g+v;for(let st=0;st<q;st++){let at=d?U(I[st],rt[st],dt):I[st];b?(M.copy(A.normals[0]).multiplyScalar(at.x),T.copy(A.binormals[0]).multiplyScalar(at.y),E.copy(w[0]).add(M).add(T),Ot(E.x,E.y,E.z)):Ot(at.x,at.y,0)}for(let st=1;st<=h;st++)for(let at=0;at<q;at++){let ut=d?U(I[at],rt[at],dt):I[at];b?(M.copy(A.normals[st]).multiplyScalar(ut.x),T.copy(A.binormals[st]).multiplyScalar(ut.y),E.copy(w[st]).add(M).add(T),Ot(E.x,E.y,E.z)):Ot(ut.x,ut.y,f/h*st)}for(let st=m-1;st>=0;st--){let at=st/m,ut=p*Math.cos(at*Math.PI/2),Et=g*Math.sin(at*Math.PI/2)+v;for(let xt=0,Yt=D.length;xt<Yt;xt++){let Ut=U(D[xt],W[xt],Et);Ot(Ut.x,Ut.y,f+ut)}for(let xt=0,Yt=B.length;xt<Yt;xt++){let Ut=B[xt];j=Z[xt];for(let jt=0,ce=Ut.length;jt<ce;jt++){let le=U(Ut[jt],j[jt],Et);b?Ot(le.x,le.y+w[h-1].y,w[h-1].x+ut):Ot(le.x,le.y,f+ut)}}}bt(),Ft();function bt(){let st=s.length/3;if(d){let at=0,ut=q*at;for(let Et=0;Et<$;Et++){let xt=yt[Et];de(xt[2]+ut,xt[1]+ut,xt[0]+ut)}at=h+m*2,ut=q*at;for(let Et=0;Et<$;Et++){let xt=yt[Et];de(xt[0]+ut,xt[1]+ut,xt[2]+ut)}}else{for(let at=0;at<$;at++){let ut=yt[at];de(ut[2],ut[1],ut[0])}for(let at=0;at<$;at++){let ut=yt[at];de(ut[0]+q*h,ut[1]+q*h,ut[2]+q*h)}}n.addGroup(st,s.length/3-st,0)}function Ft(){let st=s.length/3,at=0;vt(D,at),at+=D.length;for(let ut=0,Et=B.length;ut<Et;ut++){let xt=B[ut];vt(xt,at),at+=xt.length}n.addGroup(st,s.length/3-st,1)}function vt(st,at){let ut=st.length;for(;--ut>=0;){let Et=ut,xt=ut-1;xt<0&&(xt=st.length-1);for(let Yt=0,Ut=h+m*2;Yt<Ut;Yt++){let jt=q*Yt,ce=q*(Yt+1),le=at+Et+jt,G=at+xt+jt,Oe=at+xt+ce,he=at+Et+ce;Gt(le,G,Oe,he)}}}function Ot(st,at,ut){l.push(st),l.push(at),l.push(ut)}function de(st,at,ut){Pt(st),Pt(at),Pt(ut);let Et=s.length/3,xt=y.generateTopUV(n,s,Et-3,Et-2,Et-1);It(xt[0]),It(xt[1]),It(xt[2])}function Gt(st,at,ut,Et){Pt(st),Pt(at),Pt(Et),Pt(at),Pt(ut),Pt(Et);let xt=s.length/3,Yt=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);It(Yt[0]),It(Yt[1]),It(Yt[3]),It(Yt[1]),It(Yt[2]),It(Yt[3])}function Pt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function It(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ex(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,t.options)}},tx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-f),new pt(d,1-g),new pt(v,1-x)]:[new pt(a,1-l),new pt(h,1-f),new pt(p,1-g),new pt(m,1-x)]}};function ex(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var as=class i extends El{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $t=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,p=[],g=[],v=[],m=[];for(let x=0;x<h;x++){let y=x*d-o;for(let w=0;w<c;w++){let b=w*f-r;g.push(b,-y,0),v.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let w=y+c*x,b=y+c*(x+1),A=y+1+c*(x+1),T=y+1+c*x;p.push(w,b,T),p.push(b,A,T)}this.setIndex(p),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var En=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,d=new N,p=[],g=[],v=[],m=[];for(let x=0;x<=n;x++){let y=[],w=x/n,b=o+w*a,A=t*Math.cos(b),T=Math.sqrt(t*t-A*A),M=0;x===0&&o===0?M=.5/e:x===n&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let F=E/e,I=s+F*r;f.x=-T*Math.cos(I),f.y=A,f.z=T*Math.sin(I),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),m.push(F+M,1-w),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let w=h[x][y+1],b=h[x][y],A=h[x+1][y],T=h[x+1][y+1];(x!==0||o>0)&&p.push(w,b,T),(x!==n-1||l<Math.PI)&&p.push(b,A,T)}this.setIndex(p),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Di=class i extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new N,p=new N,g=new N;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let x=0;x<=s;x++){let y=x/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),g.subVectors(p,d).normalize(),h.push(g.x,g.y,g.z),f.push(x/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let x=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,w=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(x,y,b),l.push(y,w,b)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Is=class i extends Re{constructor(t=new Bo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new pt,h=new N,f=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(p,2));function v(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),y(),x()}function m(w){h=t.getPointAt(w/e,h);let b=o.normals[w],A=o.binormals[w];for(let T=0;T<=s;T++){let M=T/s*Math.PI*2,E=Math.sin(M),F=-Math.cos(M);l.x=F*b.x+E*A.x,l.y=F*b.y+E*A.y,l.z=F*b.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let w=1;w<=e;w++)for(let b=1;b<=s;b++){let A=(s+1)*(w-1)+(b-1),T=(s+1)*w+(b-1),M=(s+1)*w+b,E=(s+1)*(w-1)+b;g.push(A,T,E),g.push(T,M,E)}}function y(){for(let w=0;w<=e;w++)for(let b=0;b<=s;b++)c.x=w/e,c.y=b/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Cl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uf(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Op={clone:ks,merge:gn},ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ix,this.fragmentShader=sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=nx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Il=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bt=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Nl=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fl=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=t,a=2*e-n;break;case Xh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=t,l=2*n-e;break;case Xh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,x=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,w=(-1-p)*m+(1.5+p)*v+.5*g,b=p*m-p*v;for(let A=0;A!==a;++A)r[A]=x*o[h+A]+y*o[c+A]+w*o[l+A]+b*o[f+A];return r}},Bl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Dl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ul=class extends ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let d=a*2,p=t-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],x=p*d+g*2,y=f[x],w=f[x+1],b=t*d+g*2,A=h[b],T=h[b+1],M=ox(n,e,y,A,s);r[g]=zp(M,v,w,T,m)}return r}};function zp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ox(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=zp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=rx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),el(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break;case Gh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;el(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;el(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[d+g]||v!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=ml;var cs=class extends Un{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=vo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="color";var zl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="number";var kl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ho=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Un{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=vo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};Hl.prototype.ValueTypeName="vector";var ol={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(kf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!kf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new Vl,Er=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=new WeakMap,Gl=class extends Er{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ol.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=hr.get(o);f===void 0&&(f=[],hr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=gr("img");function l(){h(),e&&e(this);let f=hr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}hr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),ol.remove(`image:${t}`);let d=hr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}hr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ol.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var gi=class extends Er{constructor(t){super(t)}load(t,e,n,s){let r=new Ye,o=new Gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Tr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ui=class extends Tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new me,Hf=new N,Vf=new N,Vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nl=new N,il=new Ve,ui=new N,Go=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nl,il,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(nl,il,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},is=new N,Gf=new pt,Wf=new pt,on=class extends Go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Gf,Wf),e.subVectors(Wf,Gf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kh=class extends Vo{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},_n=class extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Wo=class extends Go{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends Vo{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ur=-90,dr=1,Ar=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(ur,dr,t,e);s.layers=this.layers,this.add(s);let r=new on(ur,dr,t,e);r.layers=this.layers,this.add(r);let o=new on(ur,dr,t,e);o.layers=this.layers,this.add(o);let a=new on(ur,dr,t,e);a.layers=this.layers,this.add(a);let l=new on(ur,dr,t,e);l.layers=this.layers,this.add(l);let c=new on(ur,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wl=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ru="\\[\\]\\.:\\/",ax=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",lx="[^"+Ru.replace("\\.","")+"]",cx=/((?:WC+[\/:])*)/.source.replace("WC",Cu),hx=/(WCOD+)?/.source.replace("WCOD",lx),ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),fx=new RegExp("^"+cx+hx+ux+dx+"$"),px=["material","materials","bones","map"],Qh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ax,"")}static parseTrackName(t){let e=fx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);px.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Qh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $E=new Float32Array(1);var qf=new me,Ls=class{constructor(t,e,n=0,s=1/0){this.ray=new As(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qf),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(Xf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(Xf),n}};function Xf(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)tu(r[o],t,e,!0)}}var Bu=class Bu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Bu.prototype.isMatrix2=!0;var eu=Bu;function Pu(i,t,e,n){let s=mx(n);switch(e){case yu:return i*t;case jl:return i*t/s.components*s.byteLength;case Ql:return i*t/s.components*s.byteLength;case us:return i*t*2/s.components*s.byteLength;case tc:return i*t*2/s.components*s.byteLength;case _u:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case ec:return i*t*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(t,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(t,8)/2;case oc:case ac:case cc:case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lc:case Jo:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ko:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mx(i){switch(i){case Tn:case mu:return{byteLength:1,components:1};case Ir:case gu:case ii:return{byteLength:2,components:1};case Jl:case Kl:return{byteLength:2,components:4};case ni:case $l:case qn:return{byteLength:4,components:1};case xu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xx(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let v=f[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,_x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sx=`#ifdef USE_AOMAP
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
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tx=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hx=`#define PI 3.141592653589793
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
} // validated`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sv=`#ifdef USE_GRADIENTMAP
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
}`,rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cv=`#ifdef USE_ENVMAP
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
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`uniform sampler2D dfgLUT;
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
}`,gv=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Av=`#if defined( USE_POINTS_UV )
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
#endif`,Rv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kv=`#ifdef USE_NORMALMAP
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
#endif`,Hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform float backgroundBlurriness;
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,Sy=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,Ty=`#define DISTANCE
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Ly=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,Dy=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,Oy=`#define NORMAL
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
}`,zy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,Hy=`#define STANDARD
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
}`,Vy=`#define STANDARD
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
}`,Gy=`#define TOON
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
}`,Wy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,$y=`uniform float rotation;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:vx,alphahash_pars_fragment:yx,alphamap_fragment:_x,alphamap_pars_fragment:Mx,alphatest_fragment:bx,alphatest_pars_fragment:wx,aomap_fragment:Sx,aomap_pars_fragment:Ex,batching_pars_vertex:Tx,batching_vertex:Ax,begin_vertex:Rx,beginnormal_vertex:Cx,bsdfs:Px,iridescence_fragment:Ix,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Bx,clipping_planes_vertex:Dx,color_fragment:Ux,color_pars_fragment:Ox,color_pars_vertex:zx,color_vertex:kx,common:Hx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Wx,emissivemap_fragment:qx,emissivemap_pars_fragment:Xx,colorspace_fragment:Yx,colorspace_pars_fragment:Zx,envmap_fragment:$x,envmap_common_pars_fragment:Jx,envmap_pars_fragment:Kx,envmap_pars_vertex:jx,envmap_physical_pars_fragment:cv,envmap_vertex:Qx,fog_vertex:tv,fog_pars_vertex:ev,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:sv,lightmap_pars_fragment:rv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:lv,lights_toon_fragment:hv,lights_toon_pars_fragment:uv,lights_phong_fragment:dv,lights_phong_pars_fragment:fv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:xv,lights_fragment_end:vv,lightprobes_pars_fragment:yv,logdepthbuf_fragment:_v,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:bv,logdepthbuf_vertex:wv,map_fragment:Sv,map_pars_fragment:Ev,map_particle_fragment:Tv,map_particle_pars_fragment:Av,metalnessmap_fragment:Rv,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Pv,morphcolor_vertex:Iv,morphnormal_vertex:Nv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Fv,normal_fragment_begin:Bv,normal_fragment_maps:Dv,normal_pars_fragment:Uv,normal_pars_vertex:Ov,normal_vertex:zv,normalmap_pars_fragment:kv,clearcoat_normal_fragment_begin:Hv,clearcoat_normal_fragment_maps:Vv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Wv,opaque_fragment:qv,packing:Xv,premultiplied_alpha_fragment:Yv,project_vertex:Zv,dithering_fragment:$v,dithering_pars_fragment:Jv,roughnessmap_fragment:Kv,roughnessmap_pars_fragment:jv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:ty,shadowmap_vertex:ey,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:sy,skinning_vertex:ry,skinnormal_vertex:oy,specularmap_fragment:ay,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:hy,transmission_fragment:uy,transmission_pars_fragment:dy,uv_pars_fragment:fy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:xy,background_frag:vy,backgroundCube_vert:yy,backgroundCube_frag:_y,cube_vert:My,cube_frag:by,depth_vert:wy,depth_frag:Sy,distance_vert:Ey,distance_frag:Ty,equirect_vert:Ay,equirect_frag:Ry,linedashed_vert:Cy,linedashed_frag:Py,meshbasic_vert:Iy,meshbasic_frag:Ny,meshlambert_vert:Ly,meshlambert_frag:Fy,meshmatcap_vert:By,meshmatcap_frag:Dy,meshnormal_vert:Uy,meshnormal_frag:Oy,meshphong_vert:zy,meshphong_frag:ky,meshphysical_vert:Hy,meshphysical_frag:Vy,meshtoon_vert:Gy,meshtoon_frag:Wy,points_vert:qy,points_frag:Xy,shadow_vert:Yy,shadow_frag:Zy,sprite_vert:$y,sprite_frag:Jy},Nt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},yi={basic:{uniforms:gn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:gn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:gn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:gn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:gn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new wt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:gn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:gn([Nt.points,Nt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:gn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:gn([Nt.common,Nt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:gn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:gn([Nt.sprite,Nt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:gn([Nt.common,Nt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:gn([Nt.lights,Nt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};yi.physical={uniforms:gn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Fc={r:0,b:0,g:0},Ky=new me,cm=new re;cm.set(-1,0,0,0,1,0,0,0,1);function jy(i,t,e,n,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function p(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let b=y.backgroundBlurriness>0;w=t.get(w,b)}return w}function g(y){let w=!1,b=p(y);b===null?m(o,a):b&&b.isColor&&(m(b,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,w){let b=p(w);b&&b.isCubeTexture?(c===void 0&&(c=new et(new ae(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:ks(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cm),c.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ae,(h!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new et(new $t(2,2),new $e({name:"BackgroundMaterial",uniforms:ks(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ve.getTransfer(b.colorSpace)!==Ae,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(Fc,Au(i)),e.buffers.color.setClear(Fc.r,Fc.g,Fc.b,w,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:v,dispose:x}}function Qy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(B,H,O,P,D){let U=!1,q=f(B,P,O,H);r!==q&&(r=q,c(r.object)),U=p(B,P,O,D),U&&g(B,P,O,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(B,H,O,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function f(B,H,O,P){let D=P.wireframe===!0,U=n[H.id];U===void 0&&(U={},n[H.id]=U);let q=B.isInstancedMesh===!0?B.id:0,J=U[q];J===void 0&&(J={},U[q]=J);let W=J[O.id];W===void 0&&(W={},J[O.id]=W);let Z=W[D];return Z===void 0&&(Z=d(l()),W[D]=Z),Z}function d(B){let H=[],O=[],P=[];for(let D=0;D<e;D++)H[D]=0,O[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:O,attributeDivisors:P,object:B,attributes:{},index:null}}function p(B,H,O,P){let D=r.attributes,U=H.attributes,q=0,J=O.getAttributes();for(let W in J)if(J[W].location>=0){let j=D[W],rt=U[W];if(rt===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(rt=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(rt=B.instanceColor)),j===void 0||j.attribute!==rt||rt&&j.data!==rt.data)return!0;q++}return r.attributesNum!==q||r.index!==P}function g(B,H,O,P){let D={},U=H.attributes,q=0,J=O.getAttributes();for(let W in J)if(J[W].location>=0){let j=U[W];j===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(j=B.instanceColor));let rt={};rt.attribute=j,j&&j.data&&(rt.data=j.data),D[W]=rt,q++}r.attributes=D,r.attributesNum=q,r.index=P}function v(){let B=r.newAttributes;for(let H=0,O=B.length;H<O;H++)B[H]=0}function m(B){x(B,0)}function x(B,H){let O=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;O[B]=1,P[B]===0&&(i.enableVertexAttribArray(B),P[B]=1),D[B]!==H&&(i.vertexAttribDivisor(B,H),D[B]=H)}function y(){let B=r.newAttributes,H=r.enabledAttributes;for(let O=0,P=H.length;O<P;O++)H[O]!==B[O]&&(i.disableVertexAttribArray(O),H[O]=0)}function w(B,H,O,P,D,U,q){q===!0?i.vertexAttribIPointer(B,H,O,D,U):i.vertexAttribPointer(B,H,O,P,D,U)}function b(B,H,O,P){v();let D=P.attributes,U=O.getAttributes(),q=H.defaultAttributeValues;for(let J in U){let W=U[J];if(W.location>=0){let Z=D[J];if(Z===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor)),Z!==void 0){let j=Z.normalized,rt=Z.itemSize,yt=t.get(Z);if(yt===void 0)continue;let $=yt.buffer,dt=yt.type,bt=yt.bytesPerElement,Ft=dt===i.INT||dt===i.UNSIGNED_INT||Z.gpuType===$l;if(Z.isInterleavedBufferAttribute){let vt=Z.data,Ot=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,de=Z.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Gt=0;Gt<W.locationSize;Gt++)x(W.location+Gt,vt.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Gt=0;Gt<W.locationSize;Gt++)m(W.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Gt=0;Gt<W.locationSize;Gt++)w(W.location+Gt,rt/W.locationSize,dt,j,Ot*bt,(de+rt/W.locationSize*Gt)*bt,Ft)}else{if(Z.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)x(W.location+vt,Z.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let vt=0;vt<W.locationSize;vt++)m(W.location+vt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let vt=0;vt<W.locationSize;vt++)w(W.location+vt,rt/W.locationSize,dt,j,rt*bt,rt/W.locationSize*vt*bt,Ft)}}else if(q!==void 0){let j=q[J];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(W.location,j);break;case 3:i.vertexAttrib3fv(W.location,j);break;case 4:i.vertexAttrib4fv(W.location,j);break;default:i.vertexAttrib1fv(W.location,j)}}}}y()}function A(){F();for(let B in n){let H=n[B];for(let O in H){let P=H[O];for(let D in P){let U=P[D];for(let q in U)h(U[q].object),delete U[q];delete P[D]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let H=n[B.id];for(let O in H){let P=H[O];for(let D in P){let U=P[D];for(let q in U)h(U[q].object),delete U[q];delete P[D]}}delete n[B.id]}function M(B){for(let H in n){let O=n[H];for(let P in O){let D=O[P];if(D[B.id]===void 0)continue;let U=D[B.id];for(let q in U)h(U[q].object),delete U[q];delete D[B.id]}}}function E(B){for(let H in n){let O=n[H],P=B.isInstancedMesh===!0?B.id:0,D=O[P];if(D!==void 0){for(let U in D){let q=D[U];for(let J in q)h(q[J].object),delete q[J];delete D[U]}delete O[P],Object.keys(O).length===0&&delete n[H]}}}function F(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function t_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==si&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let E=M===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Tn&&M!==qn&&!E&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:T}}function n_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,w=y*4,b=x.clippingState||null;l.value=b,b=h(g,d,w,p);for(let A=0;A!==w;++A)b[A]=e[A];x.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let x=p+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,b=p;w!==v;++w,b+=4)o.copy(f[w]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var ta=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ae(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Bs});r.uniforms.tEquirect.value=e;let o=new et(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=yn),new Ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Hp=256,i_=3,s_=20,hm=256,um=16,r_=3,o_=new N,a_=new wt,Lr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new et(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=o_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(a_));let m=new Ar(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hp,Cp(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===Pr?this._setSize(t.image.length===0?Hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vp(t,!1,!1),n=Math.log2(t)-i_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Os||t.mapping===Pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l_(),this._integrationMaterial=c_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/um);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-r_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Vp(i,t,e){return new ta(i,{minFilter:Oi,generateMipmaps:t,type:ii,colorSpace:yo,depthBuffer:e})}function ea(i,t,e){return new $e({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Je,blending:Bs,depthTest:!1,depthWrite:!1})}function l_(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hm}u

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
	`)}function c_(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:um}},`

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
	`)}function h_(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s_}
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
	`)}function Gp(){return ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wp(){return ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function u_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Xl||p===Yl)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new ta(g.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===Xl||p===Yl,v=p===Os||p===Pr;if(g||v){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Lr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Lr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,p){return p===Xl?d.mapping=Os:p===Yl&&(d.mapping=Pr),d}function l(d){let p=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function d_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mo("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?So:wo,b=new w(Math.ceil(y/3)*6,1),A=b.array;if(v!==null){let M=v.array;x=v.version;for(let E=0,F=0;E<y;E+=3){let I=M[E+0],B=M[E+1],H=M[E+2];A[F++]=I,A[F++]=B,A[F++]=B,A[F++]=H,A[F++]=H,A[F++]=I}}else{x=m.version;for(let M=0,E=0;M<y;M+=3){let F=M+0,I=M+1,B=M+2;A[E++]=F,A[E++]=I,A[E++]=I,A[E++]=B,A[E++]=B,A[E++]=F}}b.version=x;let T=r.get(g);T&&t.remove(T),r.set(g,b)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function p_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function m_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g_(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let F=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let b=a.attributes.position.count*w,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*A*4*f),M=new bo(T,b,A,f);M.type=qn,M.needsUpdate=!0;let E=w*4;for(let I=0;I<f;I++){let B=m[I],H=x[I],O=y[I],P=b*A*4*I;for(let D=0;D<B.count;D++){let U=D*E;p===!0&&(s.fromBufferAttribute(B,D),T[P+U+0]=s.x,T[P+U+1]=s.y,T[P+U+2]=s.z,T[P+U+3]=0),g===!0&&(s.fromBufferAttribute(H,D),T[P+U+4]=s.x,T[P+U+5]=s.y,T[P+U+6]=s.z,T[P+U+7]=0),v===!0&&(s.fromBufferAttribute(O,D),T[P+U+8]=s.x,T[P+U+9]=s.y,T[P+U+10]=s.z,T[P+U+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:M,size:new pt(b,A)},n.set(a,d),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var v_={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[Us]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function y_(i,t,e,n,s,r){let o=new Nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Re;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let f=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new et(h,f),p=new Wo(-1,1,1,-1,0,1),g=null,v=null,m=!1,x,y=null,w=[],b=!1;this.setSize=function(A,T){o.setSize(A,T),a!==null&&a.setSize(A,T),l!==null&&l.setSize(A,T);for(let M=0;M<w.length;M++){let E=w[M];E.setSize&&E.setSize(A,T)}},this.setEffects=function(A){w=A,b=w.length>0&&w[0].isRenderPass===!0;let T=o.width,M=o.height;w.length>0&&a===null&&(a=new Nn(T,M,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(T,M,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(F=>F.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new Fi(T,M),r===!0&&(c.format=zi,c.type=zs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let F=0;F<w.length;F++){let I=w[F];I.setSize&&I.setSize(T,M),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(A,T){if(m||A.toneMapping===xi&&w.length===0)return!1;if(y=T,T!==null){let M=T.width,E=T.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return b===!1&&A.setRenderTarget(o),x=A.toneMapping,A.toneMapping=xi,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=x,m=!0;let M=o,E=a;for(let F=0;F<w.length;F++){let I=w[F];I.enabled!==!1&&(I.render(A,E,M,T),I.needsSwap!==!1&&(M=E,E=E===a?l:a))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,f.defines={},ve.getTransfer(g)===Ae&&(f.defines.SRGB_TRANSFER="");let F=v_[v];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,A.setRenderTarget(y),A.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var dm=new Ye,fm=new Fi(1,1),pm=new Co(1),mm=new bo,gm=new yl,xm=new Ro,qp=[],Xp=[],Yp=new Float32Array(16),Zp=new Float32Array(9),$p=new Float32Array(4);function Br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Dc(i,t){let e=Xp[t];e===void 0&&(e=new Int32Array(t),Xp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function __(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function S_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;$p.set(n),i.uniformMatrix2fv(this.addr,!1,$p),tn(e,n)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Zp.set(n),i.uniformMatrix3fv(this.addr,!1,Zp),tn(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Yp.set(n),i.uniformMatrix4fv(this.addr,!1,Yp),tn(e,n)}}function A_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function Uc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uc(fm):r=dm,e.setTexture2D(t||r,s)}function D_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gm,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uc(pm):r=xm,e.setTextureCube(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mm,s)}function z_(i){switch(i){case 5126:return __;case 35664:return M_;case 35665:return b_;case 35666:return w_;case 35674:return S_;case 35675:return E_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return N_;case 36295:return L_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return O_}}function k_(i,t){i.uniform1fv(this.addr,t)}function H_(i,t){let e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function V_(i,t){let e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function G_(i,t){let e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function W_(i,t){let e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q_(i,t){let e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y_(i,t){i.uniform1iv(this.addr,t)}function Z_(i,t){i.uniform2iv(this.addr,t)}function $_(i,t){i.uniform3iv(this.addr,t)}function J_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function j_(i,t){i.uniform2uiv(this.addr,t)}function Q_(i,t){i.uniform3uiv(this.addr,t)}function tM(i,t){i.uniform4uiv(this.addr,t)}function eM(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Uc(fm):o=dm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function nM(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gm,r[o])}function iM(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Uc(pm):o=xm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sM(i,t,e){let n=this.cache,s=t.length,r=Dc(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mm,r[o])}function rM(i){switch(i){case 5126:return k_;case 35664:return H_;case 35665:return V_;case 35666:return G_;case 35674:return W_;case 35675:return q_;case 35676:return X_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return $_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return j_;case 36295:return Q_;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}var Ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z_(e.type)}},zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rM(e.type)}},ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function Jp(i,t){i.seq.push(t),i.map[t.id]=t}function oM(i,t,e){let n=i.name,s=n.length;for(Du.lastIndex=0;;){let r=Du.exec(n),o=Du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jp(e,c===void 0?new Ou(a,i,t):new zu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ku(a),Jp(e,f)),e=f}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);oM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var aM=37297,lM=0;function cM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jp=new re;function hM(i){ve._getMatrix(jp,ve.workingColorSpace,i);let t=`mat3( ${jp.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case _o:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cM(i.getShaderSource(t),a)}else return r}function uM(i,t){let e=hM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dM={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[Us]:"ACESFilmic",[du]:"AgX",[fu]:"Neutral",[uu]:"Custom"};function fM(i,t){let e=dM[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new N;function pM(){ve.getLuminanceCoefficients(Bc);let i=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function gM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qo(i){return i!==""}function tm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function em(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(vM,yM)}function yM(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hu(e)}var _M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nm(i){return i.replace(_M,MM)}function MM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function im(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var bM={[Fs]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function wM(i){return bM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SM={[Pr]:"ENVMAP_MODE_REFRACTION"};function EM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":SM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var TM={[au]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};function AM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":TM[i.combine]||"ENVMAP_BLENDING_NONE"}function RM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=wM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=EM(e),f=AM(e),d=mM(e),p=gM(r),g=s.createProgram(),v,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qo).join(`
`),m.length>0&&(m+=`
`)):(v=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),m=[im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ue.tonemapping_pars_fragment:"",e.toneMapping!==xi?fM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,uM("linearToOutputTexel",e.outputColorSpace),pM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qo).join(`
`)),o=Hu(o),o=tm(o,e),o=em(o,e),a=Hu(a),a=tm(a,e),a=em(a,e),o=nm(o),a=nm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+v+o,w=x+m+a,b=Kp(s,s.VERTEX_SHADER,y),A=Kp(s,s.FRAGMENT_SHADER,w);s.attachShader(g,b),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(A)||"",P=B.trim(),D=H.trim(),U=O.trim(),q=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,A);else{let W=Qp(s,b,"vertex"),Z=Qp(s,A,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+W+`
`+Z)}else P!==""?Kt("WebGLProgram: Program Info Log:",P):(D===""||U==="")&&(J=!1);J&&(I.diagnostics={runnable:q,programLog:P,vertexShader:{log:D,prefix:v},fragmentShader:{log:U,prefix:m}})}s.deleteShader(b),s.deleteShader(A),M=new Nr(s,g),E=xM(s,g)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,aM)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var CM=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gu(t),e.set(t,n)),n}},Gu=class{constructor(t){this.id=CM++,this.code=t,this.usedTimes=0}};function PM(i){return i===us||i===Jo||i===Ko}function IM(i,t,e,n,s,r){let o=new yr,a=new Vu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,E,F,I,B,H){let O=I.fog,P=B.geometry,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=t.get(M.envMap||D,U),J=d[M.type],W=n.precision;M.precision!==null&&(W=n.getMaxPrecision(M.precision),W!==M.precision&&Kt("WebGLProgram.getParameters:",M.precision,"not supported, using",W,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=Z!==void 0?Z.length:0,rt=0;P.morphAttributes.position!==void 0&&(rt=1),P.morphAttributes.normal!==void 0&&(rt=2),P.morphAttributes.color!==void 0&&(rt=3);let yt,$,dt,bt;if(J){let Ct=yi[J];yt=Ct.vertexShader,$=Ct.fragmentShader}else{yt=M.vertexShader,$=M.fragmentShader;let Ct=a.getVertexShaderStage(M),_e=a.getFragmentShaderStage(M);a.update(M,Ct,_e),dt=Ct.id,bt=_e.id}let Ft=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ot=B.isInstancedMesh===!0,de=B.isBatchedMesh===!0,Gt=!!M.map,Pt=!!M.matcap,It=!!q,st=It&&q.isPMREMTexture===!0,at=!!M.aoMap,ut=!!M.lightMap,Et=!!M.bumpMap&&M.wireframe===!1,xt=!!M.normalMap,Yt=!!M.displacementMap,Ut=!!M.emissiveMap,jt=!!M.metalnessMap,ce=!!M.roughnessMap,le=M.anisotropy>0,G=M.clearcoat>0,Oe=M.diffuseRoughness>0,he=M.dispersion>0,Te=M.retroreflectivity>0,Tt=M.iridescence>0,Be=M.sheen>0,Zt=M.transmission>0,te=le&&!!M.anisotropyMap,L=G&&!!M.clearcoatMap,S=G&&!!M.clearcoatNormalMap,z=G&&!!M.clearcoatRoughnessMap,Q=Oe&&!!M.diffuseRoughnessMap,K=Tt&&!!M.iridescenceMap,ct=Tt&&!!M.iridescenceThicknessMap,ht=Be&&!!M.sheenColorMap,nt=Be&&!!M.sheenRoughnessMap,ot=!!M.specularMap,Mt=!!M.specularColorMap,k=!!M.specularIntensityMap,lt=Zt&&!!M.transmissionMap,it=Zt&&!!M.thicknessMap,_t=!!M.gradientMap,gt=!!M.alphaMap,ft=M.alphaTest>0,Wt=!!M.alphaHash,se=!!M.extensions,mt=xi;M.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Xt=st?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Qt={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:yt,fragmentShader:$,defines:M.defines,customVertexShaderID:dt,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:W,batching:de,batchingColor:de&&B._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&B.instanceColor!==null,instancingMorph:Ot&&B.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Gt,matcap:Pt,envMap:It,envMapMode:It&&q.mapping,envMapPMREM:st,envMapMaxLod:st?Xt.length-1:null,envMapSize:st?Xt[0].width:null,aoMap:at,lightMap:ut,bumpMap:Et,normalMap:xt,displacementMap:Yt,emissiveMap:Ut,normalMapObjectSpace:xt&&M.normalMapType===vp,normalMapTangentSpace:xt&&M.normalMapType===Nc,packedNormalMap:xt&&M.normalMapType===Nc&&PM(M.normalMap.format),metalnessMap:jt,roughnessMap:ce,anisotropy:le,anisotropyMap:te,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Oe,diffuseRoughnessMap:Q,dispersion:he,retroreflection:Te,iridescence:Tt,iridescenceMap:K,iridescenceThicknessMap:ct,sheen:Be,sheenColorMap:ht,sheenRoughnessMap:nt,specularMap:ot,specularColorMap:Mt,specularIntensityMap:k,transmission:Zt,transmissionMap:lt,thicknessMap:it,gradientMap:_t,opaque:M.transparent===!1&&M.blending===Cr&&M.alphaToCoverage===!1,alphaMap:gt,alphaTest:ft,alphaHash:Wt,combine:M.combine,mapUv:Gt&&p(M.map.channel),aoMapUv:at&&p(M.aoMap.channel),lightMapUv:ut&&p(M.lightMap.channel),bumpMapUv:Et&&p(M.bumpMap.channel),normalMapUv:xt&&p(M.normalMap.channel),displacementMapUv:Yt&&p(M.displacementMap.channel),emissiveMapUv:Ut&&p(M.emissiveMap.channel),metalnessMapUv:jt&&p(M.metalnessMap.channel),roughnessMapUv:ce&&p(M.roughnessMap.channel),anisotropyMapUv:te&&p(M.anisotropyMap.channel),clearcoatMapUv:L&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(M.sheenRoughnessMap.channel),specularMapUv:ot&&p(M.specularMap.channel),specularColorMapUv:Mt&&p(M.specularColorMap.channel),specularIntensityMapUv:k&&p(M.specularIntensityMap.channel),transmissionMapUv:lt&&p(M.transmissionMap.channel),thicknessMapUv:it&&p(M.thicknessMap.channel),alphaMapUv:gt&&p(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(xt||le),vertexNormals:!!P.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(Gt||gt),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&xt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:vt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:rt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:H.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Gt&&M.map.isVideoTexture===!0&&ve.getTransfer(M.map.colorSpace)===Ae,decodeVideoTextureEmissive:Ut&&M.emissiveMap.isVideoTexture===!0&&ve.getTransfer(M.emissiveMap.colorSpace)===Ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===je,flipSided:M.side===Je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function v(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)E.push(F),E.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(m(E,M),x(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function m(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){let E=d[M.type],F;if(E){let I=yi[E];F=Op.clone(I.uniforms)}else F=M.uniforms;return F}function w(M,E){let F=h.get(E);return F!==void 0?++F.usedTimes:(F=new RM(i,E,M,s),c.push(F),h.set(E,F)),F}function b(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function A(M){a.remove(M)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:T}}function NM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function LM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,v,m,x){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:x},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=g,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=x),t++,y}function l(d,p,g,v,m,x,y){y.reversedDepth===!0&&(m=-m);let w=a(d,p,g,v,m,x);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function c(d,p,g,v,m,x){let y=a(d,p,g,v,m,x);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,p){e.length>1&&e.sort(d||LM),n.length>1&&n.sort(p||sm),s.length>1&&s.sort(p||sm)}function f(){for(let d=t,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function FM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rm,i.set(n,[o])):s>=r.length?(o=new rm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function BM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new wt};break;case"SpotLight":e={position:new N,direction:new N,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function DM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var UM=0;function OM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zM(i){let t=new BM,e=DM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new me,o=new me;function a(c){let h=0,f=0,d=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let p=0,g=0,v=0,m=0,x=0,y=0,w=0,b=0,A=0,T=0,M=0,E=0,F=0,I=0;c.sort(OM);for(let H=0,O=c.length;H<O;H++){let P=c[H],D=P.color,U=P.intensity,q=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===us?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*U,f+=D.g*U,d+=D.b*U;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],U);I++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=J;let rt=Z.getViewportCount();for(let yt=0;yt<rt;yt++)n.sunShadowMatrix[v+yt]=Z.getMatrix(yt),n.sunShadowCascade[v+yt]=Z._cascadeData[yt];v+=rt,g++}n.sun[p]=W,p++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=P.shadow.matrix,A++}n.directional[m]=W,m++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(D).multiplyScalar(U),W.distance=q,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[y]=W;let Z=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,Z.updateMatrices(P),P.castShadow&&F++),n.spotLightMatrix[y]=Z.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=J,M++}y++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(D).multiplyScalar(U),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=W,w++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Z=P.shadow,j=e.get(P);j.shadowIntensity=Z.intensity,j.shadowBias=Z.bias,j.shadowNormalBias=Z.normalBias,j.shadowRadius=Z.radius,j.shadowMapSize=Z.mapSize,j.shadowCameraNear=Z.camera.near,j.shadowCameraFar=Z.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=J,n.pointShadowMatrix[x]=P.shadow.matrix,T++}n.point[x]=W,x++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(U),W.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[b]=W,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let B=n.hash;(B.sunLength!==p||B.directionalLength!==m||B.pointLength!==x||B.spotLength!==y||B.rectAreaLength!==w||B.hemiLength!==b||B.numSunShadows!==g||B.numDirectionalShadows!==A||B.numPointShadows!==T||B.numSpotShadows!==M||B.numSpotMaps!==E||B.numLightProbes!==I)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=x,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+E-F,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,B.sunLength=p,B.directionalLength=m,B.pointLength=x,B.spotLength=y,B.rectAreaLength=w,B.hemiLength=b,B.numSunShadows=g,B.numDirectionalShadows=A,B.numPointShadows=T,B.numSpotShadows=M,B.numSpotMaps=E,B.numLightProbes=I,n.version=UM++)}function l(c,h){let f=0,d=0,p=0,g=0,v=0,m=0,x=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let b=c[y];if(b.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),f++}else if(b.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),d++}else if(b.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),g++}else if(b.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function om(i){let t=new zM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new om(i),t.set(s,[a])):r>=o.length?(a=new om(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var HM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VM=`uniform sampler2D shadow_pass;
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
}`,GM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],WM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],am=new me,jo=new N,Uu=new N;function qM(i,t,e){let n=new rs,s=new pt,r=new pt,o=new Ie,a=new Nl,l=new Ll,c={},h=e.maxTextureSize,f={[Wn]:Je,[Je]:Wn,[je]:je},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:HM,fragmentShader:VM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let x=this.type;this.render=function(T,M,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===$f&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Bs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=x!==this.type;O&&M.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=T.length;P<D;P++){let U=T[P],q=U.shadow;if(q===void 0){Kt("WebGLShadowMap:",U,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let J=q.getFrameExtents();s.multiply(J),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,q.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=W,q.map===null||O===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Rr){if(U.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Nn(s.x,s.y,{format:us,type:ii,minFilter:yn,magFilter:yn,generateMipmaps:!1}),q.map.texture.name=U.name+".shadowMap",q.map.depthTexture=new Fi(s.x,s.y,qn),q.map.depthTexture.name=U.name+".shadowMapDepth",q.map.depthTexture.format=Ni,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=an,q.map.depthTexture.magFilter=an}else U.isPointLight?(q.map=new ta(s.x),q.map.depthTexture=new Co(s.x,ni)):(q.map=new Nn(s.x,s.y),q.map.depthTexture=new Fi(s.x,s.y,ni)),q.map.depthTexture.name=U.name+".shadowMap",q.map.depthTexture.format=Ni,this.type===Fs?(q.map.depthTexture.compareFunction=W?bu:Mu,q.map.depthTexture.minFilter=yn,q.map.depthTexture.magFilter=yn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=an,q.map.depthTexture.magFilter=an);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let Z=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();U.isPointLight!==!0&&q.updateMatrices(U,E);let j=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let rt=0;rt<Z;rt++){let yt=q.getCamera(rt);if(U.isPointLight){let $=q.camera,dt=q.matrix,bt=U.distance||$.far;bt!==$.far&&($.far=bt,$.updateProjectionMatrix()),jo.setFromMatrixPosition(U.matrixWorld),$.position.copy(jo),Uu.copy($.position),Uu.add(GM[rt]),$.up.copy(WM[rt]),$.lookAt(Uu),$.updateMatrixWorld(),dt.makeTranslation(-jo.x,-jo.y,-jo.z),am.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),q._frustum.setFromProjectionMatrix(am,$.coordinateSystem,$.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(q.map),i.clear());let $=q.getViewport(rt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),H.viewport(o)}n=q.getFrustum(rt),b(M,E,yt,U,j,this.type)}q.isPointLightShadow!==!0&&this.type===Rr&&y(q,E),q.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(F,I,B)};function y(T,M){let E=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Nn(s.x,s.y,{format:us,type:ii}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(M,null,E,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(M,null,E,p,v,null)}function w(T,M,E,F){let I=null,B=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)I=B;else if(I=E.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let H=I.uuid,O=M.uuid,P=c[H];P===void 0&&(P={},c[H]=P);let D=P[O];D===void 0&&(D=I.clone(),P[O]=D,M.addEventListener("dispose",A)),I=D}if(I.visible=M.visible,I.wireframe=M.wireframe,F===Rr?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:f[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=i.properties.get(I);H.light=E}return I}function b(T,M,E,F,I,B){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Rr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let P=t.update(T),D=T.material;if(Array.isArray(D)){let U=P.groups;for(let q=0,J=U.length;q<J;q++){let W=U[q],Z=D[W.materialIndex];if(Z&&Z.visible){let j=w(T,Z,F,B);T.onBeforeShadow(i,T,M,E,P,j,W),i.renderBufferDirect(E,null,P,j,T,W),T.onAfterShadow(i,T,M,E,P,j,W)}}}else if(D.visible){let U=w(T,D,F,B);T.onBeforeShadow(i,T,M,E,P,U,null),i.renderBufferDirect(E,null,P,U,T,null),T.onAfterShadow(i,T,M,E,P,U,null)}}let O=T.children;for(let P=0,D=O.length;P<D;P++)b(O[P],M,E,F,I,B)}function A(T){T.target.removeEventListener("dispose",A);for(let E in c){let F=c[E],I=T.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function XM(i,t){function e(){let k=!1,lt=new Ie,it=null,_t=new Ie(0,0,0,0);return{setMask:function(gt){it!==gt&&!k&&(i.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){k=gt},setClear:function(gt,ft,Wt,se,mt){mt===!0&&(gt*=se,ft*=se,Wt*=se),lt.set(gt,ft,Wt,se),_t.equals(lt)===!1&&(i.clearColor(gt,ft,Wt,se),_t.copy(lt))},reset:function(){k=!1,it=null,_t.set(-1,0,0,0)}}}function n(){let k=!1,lt=!1,it=null,_t=null,gt=null;return{setReversed:function(ft){if(lt!==ft){let Wt=t.get("EXT_clip_control");ft?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),lt=ft;let se=gt;gt=null,this.setClear(se)}},getReversed:function(){return lt},setTest:function(ft){ft?vt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(ft){it!==ft&&!k&&(i.depthMask(ft),it=ft)},setFunc:function(ft){if(lt&&(ft=Rp[ft]),_t!==ft){switch(ft){case al:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=ft}},setLocked:function(ft){k=ft},setClear:function(ft){gt!==ft&&(gt=ft,lt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){k=!1,it=null,_t=null,gt=null,lt=!1}}}function s(){let k=!1,lt=null,it=null,_t=null,gt=null,ft=null,Wt=null,se=null,mt=null;return{setTest:function(Xt){k||(Xt?vt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Xt){lt!==Xt&&!k&&(i.stencilMask(Xt),lt=Xt)},setFunc:function(Xt,Qt,Ct){(it!==Xt||_t!==Qt||gt!==Ct)&&(i.stencilFunc(Xt,Qt,Ct),it=Xt,_t=Qt,gt=Ct)},setOp:function(Xt,Qt,Ct){(ft!==Xt||Wt!==Qt||se!==Ct)&&(i.stencilOp(Xt,Qt,Ct),ft=Xt,Wt=Qt,se=Ct)},setLocked:function(Xt){k=Xt},setClear:function(Xt){mt!==Xt&&(i.clearStencil(Xt),mt=Xt)},reset:function(){k=!1,lt=null,it=null,_t=null,gt=null,ft=null,Wt=null,se=null,mt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,g=[],v=null,m=!1,x=null,y=null,w=null,b=null,A=null,T=null,M=null,E=new wt(0,0,0),F=0,I=!1,B=null,H=null,O=null,P=null,D=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=J>=2);let Z=null,j={},rt=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),$=new Ie().fromArray(rt),dt=new Ie().fromArray(yt);function bt(k,lt,it,_t){let gt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(k,ft),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<it;Wt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(lt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return ft}let Ft={};Ft[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),vt(i.DEPTH_TEST),o.setFunc(pr),Et(!1),xt(nu),vt(i.CULL_FACE),at(Bs);function vt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ot(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function de(k,lt){return d[k]!==lt?(i.bindFramebuffer(k,lt),d[k]=lt,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=lt),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Gt(k,lt){let it=g,_t=!1;if(k){it=p.get(lt),it===void 0&&(it=[],p.set(lt,it));let gt=k.textures;if(it.length!==gt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Wt=gt.length;ft<Wt;ft++)it[ft]=i.COLOR_ATTACHMENT0+ft;it.length=gt.length,_t=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,_t=!0);_t&&i.drawBuffers(it)}function Pt(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let It={[Ds]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};It[Qf]=i.MIN,It[tp]=i.MAX;let st={[ep]:i.ZERO,[np]:i.ONE,[ip]:i.SRC_COLOR,[ru]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[rp]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[ou]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[fp]:i.ONE_MINUS_CONSTANT_ALPHA};function at(k,lt,it,_t,gt,ft,Wt,se,mt,Xt){if(k===Bs){m===!0&&(Ot(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),k!==Jf){if(k!==x||Xt!==I){if((y!==Ds||A!==Ds)&&(i.blendEquation(i.FUNC_ADD),y=Ds,A=Ds),Xt)switch(k){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case We:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",k);break}else switch(k){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case We:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",k);break}w=null,b=null,T=null,M=null,E.set(0,0,0),F=0,x=k,I=Xt}return}gt=gt||lt,ft=ft||it,Wt=Wt||_t,(lt!==y||gt!==A)&&(i.blendEquationSeparate(It[lt],It[gt]),y=lt,A=gt),(it!==w||_t!==b||ft!==T||Wt!==M)&&(i.blendFuncSeparate(st[it],st[_t],st[ft],st[Wt]),w=it,b=_t,T=ft,M=Wt),(se.equals(E)===!1||mt!==F)&&(i.blendColor(se.r,se.g,se.b,mt),E.copy(se),F=mt),x=k,I=!1}function ut(k,lt){k.side===je?Ot(i.CULL_FACE):vt(i.CULL_FACE);let it=k.side===Je;lt&&(it=!it),Et(it),k.blending===Cr&&k.transparent===!1?at(Bs):at(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let _t=k.stencilWrite;a.setTest(_t),_t&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ut(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(k){B!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),B=k)}function xt(k){k!==Yf?(vt(i.CULL_FACE),k!==H&&(k===nu?i.cullFace(i.BACK):k===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),H=k}function Yt(k){k!==O&&(q&&i.lineWidth(k),O=k)}function Ut(k,lt,it){k?(vt(i.POLYGON_OFFSET_FILL),(P!==lt||D!==it)&&(P=lt,D=it,o.getReversed()&&(lt=-lt,it=-it),i.polygonOffset(lt,it))):Ot(i.POLYGON_OFFSET_FILL)}function jt(k){k?vt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ce(k){k===void 0&&(k=i.TEXTURE0+U-1),Z!==k&&(i.activeTexture(k),Z=k)}function le(k,lt,it){it===void 0&&(Z===null?it=i.TEXTURE0+U-1:it=Z);let _t=j[it];_t===void 0&&(_t={type:void 0,texture:void 0},j[it]=_t),(_t.type!==k||_t.texture!==lt)&&(Z!==it&&(i.activeTexture(it),Z=it),i.bindTexture(k,lt||Ft[k]),_t.type=k,_t.texture=lt)}function G(){let k=j[Z];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Oe(){try{i.compressedTexImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function Te(){try{i.texSubImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function te(){try{i.texStorage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function L(){try{i.texStorage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function S(){try{i.texImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function z(){try{i.texImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function Q(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function K(k,lt){f[k]!==lt&&(i.pixelStorei(k,lt),f[k]=lt)}function ct(k){$.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function ht(k){dt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),dt.copy(k))}function nt(k,lt){let it=c.get(lt);it===void 0&&(it=new WeakMap,c.set(lt,it));let _t=it.get(k);_t===void 0&&(_t=i.getUniformBlockIndex(lt,k.name),i.uniformBlockBinding(lt,_t,_t),it.set(k,_t))}function ot(k,lt,it){let gt=c.get(lt).get(k);l[gt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,it),l[gt]=it)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,j={},d={},l={},p=new WeakMap,g=[],v=null,m=!1,x=null,y=null,w=null,b=null,A=null,T=null,M=null,E=new wt(0,0,0),F=0,I=!1,B=null,H=null,O=null,P=null,D=null,$.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:vt,disable:Ot,bindFramebuffer:de,drawBuffers:Gt,useProgram:Pt,setBlending:at,setMaterial:ut,setFlipSided:Et,setCullFace:xt,setLineWidth:Yt,setPolygonOffset:Ut,setScissorTest:jt,activeTexture:ce,bindTexture:le,unbindTexture:G,compressedTexImage2D:Oe,compressedTexImage3D:he,texImage2D:S,texImage3D:z,pixelStorei:K,getParameter:Q,updateUBOMapping:nt,uniformBlockBinding:ot,texStorage2D:te,texStorage3D:L,texSubImage2D:Te,texSubImage3D:Tt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Zt,scissor:ct,viewport:ht,reset:Mt}}function YM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,f=new Set,d,p=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,S){return m?new OffscreenCanvas(L,S):gr("canvas")}function y(L,S,z){let Q=1,K=te(L);if((K.width>z||K.height>z)&&(Q=z/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ct=Math.floor(Q*K.width),ht=Math.floor(Q*K.height);d===void 0&&(d=x(ct,ht));let nt=S?x(ct,ht):d;return nt.width=ct,nt.height=ht,nt.getContext("2d").drawImage(L,0,0,ct,ht),Kt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ct+"x"+ht+")."),nt}else return"data"in L&&Kt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),L;return L}function w(L){return L.generateMipmaps}function b(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,S,z,Q,K,ct=!1){if(L!==null){if(i[L]!==void 0)return i[L];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ht;Q&&(ht=t.get("EXT_texture_norm16"),ht||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=S;if(S===i.RED&&(z===i.FLOAT&&(nt=i.R32F),z===i.HALF_FLOAT&&(nt=i.R16F),z===i.UNSIGNED_BYTE&&(nt=i.R8),z===i.UNSIGNED_SHORT&&ht&&(nt=ht.R16_EXT),z===i.SHORT&&ht&&(nt=ht.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.R8UI),z===i.UNSIGNED_SHORT&&(nt=i.R16UI),z===i.UNSIGNED_INT&&(nt=i.R32UI),z===i.BYTE&&(nt=i.R8I),z===i.SHORT&&(nt=i.R16I),z===i.INT&&(nt=i.R32I)),S===i.RG&&(z===i.FLOAT&&(nt=i.RG32F),z===i.HALF_FLOAT&&(nt=i.RG16F),z===i.UNSIGNED_BYTE&&(nt=i.RG8),z===i.UNSIGNED_SHORT&&ht&&(nt=ht.RG16_EXT),z===i.SHORT&&ht&&(nt=ht.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.RG8UI),z===i.UNSIGNED_SHORT&&(nt=i.RG16UI),z===i.UNSIGNED_INT&&(nt=i.RG32UI),z===i.BYTE&&(nt=i.RG8I),z===i.SHORT&&(nt=i.RG16I),z===i.INT&&(nt=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),z===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),z===i.UNSIGNED_INT&&(nt=i.RGB32UI),z===i.BYTE&&(nt=i.RGB8I),z===i.SHORT&&(nt=i.RGB16I),z===i.INT&&(nt=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),z===i.UNSIGNED_INT&&(nt=i.RGBA32UI),z===i.BYTE&&(nt=i.RGBA8I),z===i.SHORT&&(nt=i.RGBA16I),z===i.INT&&(nt=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&ht&&(nt=ht.RGB16_EXT),z===i.SHORT&&ht&&(nt=ht.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),S===i.RGBA){let ot=ct?_o:ve.getTransfer(K);z===i.FLOAT&&(nt=i.RGBA32F),z===i.HALF_FLOAT&&(nt=i.RGBA16F),z===i.UNSIGNED_BYTE&&(nt=ot===Ae?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ht&&(nt=ht.RGBA16_EXT),z===i.SHORT&&ht&&(nt=ht.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(L,S){let z;return L?S===null||S===ni||S===zs?z=i.DEPTH24_STENCIL8:S===qn?z=i.DEPTH32F_STENCIL8:S===Ir&&(z=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ni||S===zs?z=i.DEPTH_COMPONENT24:S===qn?z=i.DEPTH_COMPONENT32F:S===Ir&&(z=i.DEPTH_COMPONENT16),z}function E(L,S){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==an&&L.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function F(L){let S=new WeakRef(L);n.get(L).__ref=S,g.add(S),v.register(L,S,S)}function I(L){let S=n.get(L).__ref;S!==void 0&&(g.delete(S),v.unregister(S))}function B(L){O(L.target)}function H(L){P(L.target)}function O(L){L.removeEventListener("dispose",B),I(L),U(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function P(L){L.removeEventListener("dispose",H),I(L),J(L)}function D(){for(let L of g){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):O(S))}g.clear(),f.clear()}function U(L){let S=n.get(L);if(S.__webglInit===void 0)return;let z=L.source,Q=p.get(z);if(Q){let K=Q[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&q(L),Object.keys(Q).length===0&&p.delete(z)}n.remove(L)}function q(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let z=L.source,Q=p.get(z);delete Q[S.__cacheKey],o.memory.textures--}function J(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=L.depthTexture;if(z&&z.renderTarget===L&&O(z),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ct=0;ct<S.__webglFramebuffer[K].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[K][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Q=L.textures;for(let K=0,ct=Q.length;K<ct;K++){let ht=n.get(Q[K]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(Q[K])}n.remove(L)}let W=0;function Z(){W=0}function j(){return W}function rt(L){W=L}function yt(){let L=W;return L>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,L}function $(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function dt(L,S){let z=n.get(L);if(L.isVideoTexture&&Be(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&z.__version!==L.version){let Q=L.image;if(Q===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(z,L,S);return}}else L.isExternalTexture&&(z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function bt(L,S){let z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){ut(z,L,S);return}else L.isExternalTexture&&(z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Ft(L,S){let z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&z.__version!==L.version){ut(z,L,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function vt(L,S){let z=n.get(L);if(L.version>0&&z.__version!==L.version){Et(z,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let Ot={[wn]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},de={[an]:i.NEAREST,[gp]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Zl]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},Gt={[_p]:i.NEVER,[wu]:i.ALWAYS,[Mp]:i.LESS,[Mu]:i.LEQUAL,[bp]:i.EQUAL,[bu]:i.GEQUAL,[wp]:i.GREATER,[Sp]:i.NOTEQUAL};function Pt(L,S){if(S.type===qn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===yn||S.magFilter===Zl||S.magFilter===qo||S.magFilter===Oi||S.minFilter===yn||S.minFilter===Zl||S.minFilter===qo||S.minFilter===Oi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Ot[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ot[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ot[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,de[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,de[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===an||S.minFilter!==qo&&S.minFilter!==Oi||S.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function It(L,S){let z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",B),F(S));let Q=S.source,K=p.get(Q);K===void 0&&(K={},p.set(Q,K));let ct=$(S);if(ct!==L.__cacheKey){K[ct]===void 0&&(K[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[ct].usedTimes++;let ht=K[L.__cacheKey];ht!==void 0&&(K[L.__cacheKey].usedTimes--,ht.usedTimes===0&&q(S)),L.__cacheKey=ct,L.__webglTexture=K[ct].texture}return z}function st(L,S,z){return Math.floor(Math.floor(L/z)/S)}function at(L,S,z,Q){let ct=L.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,Q,S.data);else{ct.sort((k,lt)=>k.start-lt.start);let ht=0;for(let k=1;k<ct.length;k++){let lt=ct[ht],it=ct[k],_t=lt.start+lt.count,gt=st(it.start,S.width,4),ft=st(lt.start,S.width,4);it.start<=_t+1&&gt===ft&&st(it.start+it.count-1,S.width,4)===gt?lt.count=Math.max(lt.count,it.start+it.count-lt.start):(++ht,ct[ht]=it)}ct.length=ht+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let k=0,lt=ct.length;k<lt;k++){let it=ct[k],_t=Math.floor(it.start/4),gt=Math.ceil(it.count/4),ft=_t%S.width,Wt=Math.floor(_t/S.width),se=gt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(i.TEXTURE_2D,0,ft,Wt,se,mt,z,Q,S.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function ut(L,S,z){let Q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=i.TEXTURE_3D);let K=It(L,S),ct=S.source;e.bindTexture(Q,L.__webglTexture,i.TEXTURE0+z);let ht=n.get(ct);if(ct.version!==ht.__version||K===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let mt=ve.getPrimaries(ve.workingColorSpace),Xt=S.colorSpace===ki?null:ve.getPrimaries(S.colorSpace),Qt=S.colorSpace===ki||mt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ot=y(S.image,!1,s.maxTextureSize);ot=Zt(S,ot);let Mt=r.convert(S.format,S.colorSpace),k=r.convert(S.type),lt=T(S.internalFormat,Mt,k,S.normalized,S.colorSpace,S.isVideoTexture);Pt(Q,S);let it,_t=S.mipmaps,gt=S.isVideoTexture!==!0,ft=ht.__version===void 0||K===!0,Wt=ct.dataReady,se=E(S,ot);if(S.isDepthTexture)lt=M(S.format===zi,S.type),ft&&(gt?e.texStorage2D(i.TEXTURE_2D,1,lt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,lt,ot.width,ot.height,0,Mt,k,null));else if(S.isDataTexture)if(_t.length>0){gt&&ft&&e.texStorage2D(i.TEXTURE_2D,se,lt,_t[0].width,_t[0].height);for(let mt=0,Xt=_t.length;mt<Xt;mt++)it=_t[mt],gt?Wt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,Mt,k,it.data):e.texImage2D(i.TEXTURE_2D,mt,lt,it.width,it.height,0,Mt,k,it.data);S.generateMipmaps=!1}else gt?(ft&&e.texStorage2D(i.TEXTURE_2D,se,lt,ot.width,ot.height),Wt&&at(S,ot,Mt,k)):e.texImage2D(i.TEXTURE_2D,0,lt,ot.width,ot.height,0,Mt,k,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){gt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,lt,_t[0].width,_t[0].height,ot.depth);for(let mt=0,Xt=_t.length;mt<Xt;mt++)if(it=_t[mt],S.format!==si)if(Mt!==null)if(gt){if(Wt)if(S.layerUpdates.size>0){let Qt=Pu(it.width,it.height,S.format,S.type);for(let Ct of S.layerUpdates){let _e=it.data.subarray(Ct*Qt/it.data.BYTES_PER_ELEMENT,(Ct+1)*Qt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ct,it.width,it.height,1,Mt,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,ot.depth,Mt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,lt,it.width,it.height,ot.depth,0,it.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,ot.depth,Mt,k,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,lt,it.width,it.height,ot.depth,0,Mt,k,it.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{gt&&ft&&e.texStorage2D(i.TEXTURE_2D,se,lt,_t[0].width,_t[0].height);for(let mt=0,Xt=_t.length;mt<Xt;mt++)it=_t[mt],S.format!==si?Mt!==null?gt?Wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,Mt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,lt,it.width,it.height,0,it.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Wt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,it.width,it.height,Mt,k,it.data):e.texImage2D(i.TEXTURE_2D,mt,lt,it.width,it.height,0,Mt,k,it.data)}else if(S.isDataArrayTexture)if(gt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,lt,ot.width,ot.height,ot.depth),Wt)if(S.layerUpdates.size>0){let mt=Pu(ot.width,ot.height,S.format,S.type);for(let Xt of S.layerUpdates){let Qt=ot.data.subarray(Xt*mt/ot.data.BYTES_PER_ELEMENT,(Xt+1)*mt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,ot.width,ot.height,1,Mt,k,Qt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Mt,k,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,lt,ot.width,ot.height,ot.depth,0,Mt,k,ot.data);else if(S.isData3DTexture)gt?(ft&&e.texStorage3D(i.TEXTURE_3D,se,lt,ot.width,ot.height,ot.depth),Wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Mt,k,ot.data)):e.texImage3D(i.TEXTURE_3D,0,lt,ot.width,ot.height,ot.depth,0,Mt,k,ot.data);else if(S.isFramebufferTexture){if(ft)if(gt)e.texStorage2D(i.TEXTURE_2D,se,lt,ot.width,ot.height);else{let mt=ot.width,Xt=ot.height;for(let Qt=0;Qt<se;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,lt,mt,Xt,0,Mt,k,null),mt>>=1,Xt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),ot.parentNode!==mt){mt.appendChild(ot),f.add(S),mt.onpaint=Xt=>{let Qt=Xt.changedElements;for(let Ct of f)Qt.includes(Ct.image)&&(Ct.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ot);else{let Qt=i.RGBA,Ct=i.RGBA,_e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,Ct,_e,ot)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(gt&&ft){let mt=te(_t[0]);e.texStorage2D(i.TEXTURE_2D,se,lt,mt.width,mt.height)}for(let mt=0,Xt=_t.length;mt<Xt;mt++)it=_t[mt],gt?Wt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Mt,k,it):e.texImage2D(i.TEXTURE_2D,mt,lt,Mt,k,it);S.generateMipmaps=!1}else if(gt){if(ft){let mt=te(ot);e.texStorage2D(i.TEXTURE_2D,se,lt,mt.width,mt.height)}Wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,k,ot)}else e.texImage2D(i.TEXTURE_2D,0,lt,Mt,k,ot);w(S)&&S.mipmapsAutoUpdate===!0&&b(Q),ht.__version=ct.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Et(L,S,z){if(S.image.length!==6)return;let Q=It(L,S),K=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+z);let ct=n.get(K);if(K.version!==ct.__version||Q===!0){e.activeTexture(i.TEXTURE0+z);let ht=ve.getPrimaries(ve.workingColorSpace),nt=S.colorSpace===ki?null:ve.getPrimaries(S.colorSpace),ot=S.colorSpace===ki||ht===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Mt=S.isCompressedTexture||S.image[0].isCompressedTexture,k=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!k?lt[Ct]=y(S.image[Ct],!0,s.maxCubemapSize):lt[Ct]=k?S.image[Ct].image:S.image[Ct],lt[Ct]=Zt(S,lt[Ct]);let it=lt[0],_t=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),ft=T(S.internalFormat,_t,gt,S.normalized,S.colorSpace),Wt=S.isVideoTexture!==!0,se=ct.__version===void 0||Q===!0,mt=K.dataReady,Xt=E(S,it);Pt(i.TEXTURE_CUBE_MAP,S);let Qt;if(S.isDepthTexture){if(ft=M(S.format===zi,S.type),se)if(Wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,it.width,it.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,ft,it.width,it.height,0,_t,gt,null)}else if(Mt){Wt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ft,it.width,it.height);for(let Ct=0;Ct<6;Ct++){Qt=lt[Ct].mipmaps;for(let _e=0;_e<Qt.length;_e++){let ze=Qt[_e];S.format!==si?_t!==null?Wt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,0,0,ze.width,ze.height,_t,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,ft,ze.width,ze.height,0,ze.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,0,0,ze.width,ze.height,_t,gt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e,ft,ze.width,ze.height,0,_t,gt,ze.data)}}}else{if(Qt=S.mipmaps,Wt&&se){Qt.length>0&&Xt++;let Ct=te(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ft,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(k){Wt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,lt[Ct].width,lt[Ct].height,_t,gt,lt[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,ft,lt[Ct].width,lt[Ct].height,0,_t,gt,lt[Ct].data);for(let _e=0;_e<Qt.length;_e++){let Ki=Qt[_e].image[Ct].image;Wt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,0,0,Ki.width,Ki.height,_t,gt,Ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,ft,Ki.width,Ki.height,0,_t,gt,Ki.data)}}else{Wt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,_t,gt,lt[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,ft,_t,gt,lt[Ct]);for(let _e=0;_e<Qt.length;_e++){let ze=Qt[_e];Wt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,0,0,_t,gt,ze.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,_e+1,ft,_t,gt,ze.image[Ct])}}}w(S)&&S.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ct.__version=K.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function xt(L,S,z,Q,K,ct){let ht=r.convert(z.format,z.colorSpace),nt=r.convert(z.type),ot=T(z.internalFormat,ht,nt,z.normalized,z.colorSpace),Mt=n.get(S),k=n.get(z);if(k.__renderTarget=S,!Mt.__hasExternalTextures){let lt=Math.max(1,S.width>>ct),it=Math.max(1,S.height>>ct);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ct,ot,lt,it,S.depth,0,ht,nt,null):e.texImage2D(K,ct,ot,lt,it,0,ht,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,k.__webglTexture,0,Te(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,k.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(L,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let Q=S.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,ct=M(S.stencilBuffer,K),ht=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(S),ct,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(S),ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,L)}else{let Q=S.textures;for(let K=0;K<Q.length;K++){let ct=Q[K],ht=r.convert(ct.format,ct.colorSpace),nt=r.convert(ct.type),ot=T(ct.internalFormat,ht,nt,ct.normalized,ct.colorSpace);Tt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(S),ot,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(S),ot,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ot,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(L,S,z){let Q=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(S.depthTexture);K.__renderTarget=S;let ct=Q?S.depthTexture.image[0]:S.depthTexture.image;(!K.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),Q?vt(S.depthTexture,0):dt(S.depthTexture,0);let ht=K.__webglTexture,nt=Te(S),ot=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,Mt=S.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ni)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,ot,ht,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,ot,ht,0);else if(S.depthTexture.format===zi)Tt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,ot,ht,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,ot,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(L){let S=n.get(L),z=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let Q=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=Q}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let Q=0;Q<6;Q++)Ut(S.__webglFramebuffer[Q],L,Q);else L.texture.mipmaps.length>0?Ut(S.__webglFramebuffer[0],L,0):Ut(S.__webglFramebuffer,L,0);else if(z){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=i.createRenderbuffer(),Yt(S.__webglDepthbuffer[Q],L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ct)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Yt(S.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(L,S,z){let Q=n.get(L);S!==void 0&&xt(Q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&jt(L)}function le(L){let S=L.texture,z=n.get(L),Q=n.get(S);L.addEventListener("dispose",H),F(L);let K=L.textures,ct=L.isWebGLCubeRenderTarget===!0,ht=K.length>1;if(ht||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=S.version,o.memory.textures++),ct){z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0){z.__webglFramebuffer[nt]=[];for(let ot=0;ot<S.mipmaps.length;ot++)z.__webglFramebuffer[nt][ot]=i.createFramebuffer()}else z.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let nt=0;nt<S.mipmaps.length;nt++)z.__webglFramebuffer[nt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ht)for(let nt=0,ot=K.length;nt<ot;nt++){let Mt=n.get(K[nt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Tt(L)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let nt=0;nt<K.length;nt++){let ot=K[nt];z.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[nt]);let Mt=r.convert(ot.format,ot.colorSpace),k=r.convert(ot.type),lt=T(ot.internalFormat,Mt,k,ot.normalized,ot.colorSpace,L.isXRRenderTarget===!0),it=Te(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,lt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,z.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,S);for(let nt=0;nt<6;nt++)if(S.mipmaps.length>0)for(let ot=0;ot<S.mipmaps.length;ot++)xt(z.__webglFramebuffer[nt][ot],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ot);else xt(z.__webglFramebuffer[nt],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);w(S)?b(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let nt=0,ot=K.length;nt<ot;nt++){let Mt=K[nt],k=n.get(Mt),lt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(lt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,k.__webglTexture),Pt(lt,Mt),xt(z.__webglFramebuffer,L,Mt,i.COLOR_ATTACHMENT0+nt,lt,0),w(Mt)&&b(lt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,Q.__webglTexture),Pt(nt,S),S.mipmaps.length>0)for(let ot=0;ot<S.mipmaps.length;ot++)xt(z.__webglFramebuffer[ot],L,S,i.COLOR_ATTACHMENT0,nt,ot);else xt(z.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,nt,0);w(S)?b(nt):S.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&jt(L)}function G(L){let S=L.textures;for(let z=0,Q=S.length;z<Q;z++){let K=S[z];if(w(K)&&K.mipmapsAutoUpdate===!0){let ct=A(L),ht=n.get(K).__webglTexture;e.bindTexture(ct,ht),b(ct),e.unbindTexture()}}}let Oe=[];function he(L){if(L.samples>0){if(Tt(L)===!1){let S=L.textures,z=L.width,Q=L.height,K=i.COLOR_BUFFER_BIT,ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(L),nt=S.length>1;if(nt)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Mt]);let k=n.get(S[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,z,Q,0,0,z,Q,K,i.NEAREST),l===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+Mt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Oe.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Mt]);let k=n.get(S[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Te(L){return Math.min(s.maxSamples,L.samples)}function Tt(L){let S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Be(L){let S=o.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function Zt(L,S){let z=L.colorSpace,Q=L.format,K=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||z!==yo&&z!==ki&&(ve.getTransfer(z)===Ae?(Q!==si||K!==Tn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",z)),S}function te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=Z,this.getTextureUnits=j,this.setTextureUnits=rt,this.setTexture2D=dt,this.setTexture2DArray=bt,this.setTexture3D=Ft,this.setTextureCube=vt,this.rebindTextures=ce,this.setupRenderTarget=le,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Tt,this.dispose=D}function ZM(i,t){function e(n,s=ki){let r,o=ve.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===$l)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===_u)return i.RGB;if(n===si)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===us)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===ec)return i.RGBA_INTEGER;if(n===Xo||n===Yo||n===Zo||n===$o)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===lc||n===cc||n===hc||n===Jo||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===ac)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cc)return r.COMPRESSED_R11_EAC;if(n===hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jo)return r.COMPRESSED_RG11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===bc||n===wc||n===Sc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===Ac||n===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cc||n===Pc||n===Ko||n===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JM=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:$M,fragmentShader:JM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new et(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Wu,x={},y=e.getContextAttributes(),w=null,b=null,A=[],T=[],M=new pt,E=null,F=null,I=new on;I.viewport=new Ie;let B=new on;B.viewport=new Ie;let H=[I,B],O=new Wl,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let dt=A[$];return dt===void 0&&(dt=new _r,A[$]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function($){let dt=A[$];return dt===void 0&&(dt=new _r,A[$]=dt),dt.getGripSpace()},this.getHand=function($){let dt=A[$];return dt===void 0&&(dt=new _r,A[$]=dt),dt.getHandSpace()};function U($){let dt=T.indexOf($.inputSource);if(dt===-1)return;let bt=A[dt];bt!==void 0&&(bt.update($.inputSource,$.frame,c||o),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",J);for(let $=0;$<A.length;$++){let dt=T[$];dt!==null&&(T[$]=null,A[$].disconnect(dt))}P=null,D=null,m.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(w),p=null,d=null,f=null,s=null,b=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),F!==null){let $=F.camera;$.fov=F.fov,$.zoom=F.zoom,$.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",q),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ft=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?zi:Ni,Ft=y.stencil?zs:ni);let Ot={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Nn(d.textureWidth,d.textureHeight,{format:si,type:Tn,depthTexture:new Fi(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Nn(p.framebufferWidth,p.framebufferHeight,{format:si,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let dt=0;dt<$.removed.length;dt++){let bt=$.removed[dt],Ft=T.indexOf(bt);Ft>=0&&(T[Ft]=null,A[Ft].disconnect(bt))}for(let dt=0;dt<$.added.length;dt++){let bt=$.added[dt],Ft=T.indexOf(bt);if(Ft===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=T.length){T.push(bt),Ft=Ot;break}else if(T[Ot]===null){T[Ot]=bt,Ft=Ot;break}if(Ft===-1)break}let vt=A[Ft];vt&&vt.connect(bt)}}function W($,dt){dt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(dt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let dt=$.near,bt=$.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),O.near=B.near=I.near=dt,O.far=B.far=I.far=bt,(P!==O.near||D!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,D=O.far),O.layers.mask=$.layers.mask|6,I.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let Ft=$.parent,vt=O.cameras;W(O,Ft);for(let Ot=0;Ot<vt.length;Ot++)W(vt[Ot],Ft);O.projectionMatrix.copy(I.projectionMatrix),O.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&$.isPerspectiveCamera&&(F={camera:$,fov:$.fov,zoom:$.zoom}),Z($,O,Ft)};function Z($,dt,bt){bt===null?$.matrix.copy(dt.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(dt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(dt.projectionMatrix),$.projectionMatrixInverse.copy(dt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=gl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return x[$]};let j=null;function rt($,dt){if(h=dt.getViewerPose(c||o),g=dt,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Ft=!1;bt.length!==O.cameras.length&&(O.cameras.length=0,Ft=!0);for(let Gt=0;Gt<bt.length;Gt++){let Pt=bt[Gt],It=null;if(p!==null)It=p.getViewport(Pt);else{let at=f.getViewSubImage(d,Pt);It=at.viewport,Gt===0&&(t.setRenderTargetTextures(b,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(b))}let st=H[Gt];st===void 0&&(st=new on,st.layers.enable(Gt),st.viewport=new Ie,H[Gt]=st),st.matrix.fromArray(Pt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Pt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(It.x,It.y,It.width,It.height),Gt===0&&(O.matrix.copy(st.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ft===!0&&O.cameras.push(st)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Gt=f.getDepthInformation(bt[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,s.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Gt=0;Gt<bt.length;Gt++){let Pt=bt[Gt].camera;if(Pt){let It=x[Pt];It||(It=new Po,x[Pt]=It);let st=f.getCameraImage(Pt);It.sourceTexture=st}}}}for(let bt=0;bt<A.length;bt++){let Ft=T[bt],vt=A[bt];Ft!==null&&vt!==void 0&&vt.update(Ft,dt,c||o)}j&&j($,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let yt=new lm;yt.setAnimationLoop(rt),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},KM=new me,vm=new re;vm.set(-1,0,0,0,1,0,0,0,1);function jM(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Au(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,w,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&p(m,x,b)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Je&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Je&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),w=y.envMap,b=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(KM.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vm),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Je&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function QM(i,t,e,n){let s={},r={};function o(y,w){let b=w.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,w){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(y,A);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let w=i.createBuffer(),b=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],b=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,M=b.length;T<M;T++){let E=b[T];if(Array.isArray(E))for(let F=0,I=E.length;F<I;F++)h(E[F],T,F,A);else h(E,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,b,A){if(d(y,w,b,A)===!0){let T=y.__offset,M=y.value;if(Array.isArray(M)){let E=0;for(let F=0;F<M.length;F++){let I=M[F],B=v(I,!0);f(I,y.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function f(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function d(y,w,b,A){let T=y.value,M=w+"_"+b;if(Array.isArray(T)){A[M]===void 0&&(A[M]=[]);let E=A[M],F=!1;for(let I=0;I<T.length;I++)p(T[I],E,I)===!0&&(F=!0);return F}return p(T,A,M)}function p(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let A=w[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let w=y.uniforms,b=0,A=16;for(let M=0,E=w.length;M<E;M++){let F=Array.isArray(w[M])?w[M]:[w[M]];for(let I=0,B=F.length;I<B;I++){let H=F[I],O=Array.isArray(H.value)?H.value:[H.value],P=Array.isArray(w[M])||Array.isArray(H.value),D=b;for(let q=0,J=O.length;q<J;q++){let W=O[q],Z=v(W,P),j=b%A,rt=j%Z.boundary,yt=j+rt;b+=rt,yt!==0&&A-yt<Z.storage&&(b+=A-yt),q===0&&(D=b),b+=Z.storage}let U=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new U((b-D)/Float32Array.BYTES_PER_ELEMENT),H.__offset=D}}let T=b%A;return T>0&&(b+=A-T),y.__size=b,y.__cache={},this}function v(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var tb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function eb(){return vi===null&&(vi=new To(tb,16,16,us,ii),vi.name="DFG_LUT",vi.minFilter=yn,vi.magFilter=yn,vi.wrapS=di,vi.wrapT=di,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Fr=class{constructor(t={}){let{canvas:e=Ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Tn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=p,m=new Set([ec,tc,Ql]),x=new Set([Tn,ni,Ir,zs,Jl,Kl]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},A=null,T=null,M=[],E=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,H=null,O=null,P=null,D=null;this._outputColorSpace=Se;let U=0,q=0,J=null,W=-1,Z=null,j=new Ie,rt=new Ie,yt=null,$=new wt(0),dt=0,bt=e.width,Ft=e.height,vt=1,Ot=null,de=null,Gt=new Ie(0,0,bt,Ft),Pt=new Ie(0,0,bt,Ft),It=!1,st=new rs,at=new Ml,ut=!1,Et=!1,xt=new me,Yt=new N,Ut=new Ie,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function le(){return J===null?vt:1}let G=n;function Oe(R,V){return e.getContext(R,V)}let he,Te,Tt,Be,Zt,te,L,S,z,Q,K,ct,ht,nt,ot,Mt,k,lt,it,_t,gt,ft,Wt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),G===null){let V="webgl2";if(G=Oe(V,R),G===null)throw Oe(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(R){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ee("WebGLRenderer: "+R.message),R}function se(){he=new d_(G),he.init(),gt=new ZM(G,he),Te=new e_(G,he,t,gt),Tt=new XM(G,he),Te.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),O=G.createFramebuffer(),P=G.createFramebuffer(),D=G.createFramebuffer(),Be=new m_(G),Zt=new NM,te=new YM(G,he,Tt,Zt,Te,gt,Be),L=new u_(I),S=new xx(G),ft=new Qy(G,S),z=new f_(G,S,Be,ft),Q=new x_(G,z,S,ft,Be),lt=new g_(G,Te,te),ot=new n_(Zt),K=new IM(I,L,he,Te,ft,ot),ct=new jM(I,Zt),ht=new FM,nt=new kM(he),k=new jy(I,L,Tt,Q,g,l),Mt=new qM(I,Q,Te),Wt=new QM(G,Be,Te,Tt),it=new t_(G,he,Be),_t=new p_(G,he,Be),Be.programs=K.programs,I.capabilities=Te,I.extensions=he,I.properties=Zt,I.renderLists=ht,I.shadowMap=Mt,I.state=Tt,I.info=Be}v!==Tn&&(F=new y_(v,e.width,e.height,a,s,r));let mt=new qu(I,G);this.xr=mt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=he.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=he.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(R){R!==void 0&&(vt=R,this.setSize(bt,Ft,!1))},this.getSize=function(R){return R.set(bt,Ft)},this.setSize=function(R,V,tt=!0){if(mt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=R,Ft=V,e.width=Math.floor(R*vt),e.height=Math.floor(V*vt),tt===!0&&(e.style.width=R+"px",e.style.height=V+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(bt*vt,Ft*vt).floor()},this.setDrawingBufferSize=function(R,V,tt){bt=R,Ft=V,vt=tt,e.width=Math.floor(R*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(v===Tn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(j)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,V,tt,X){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,V,tt,X),Tt.viewport(j.copy(Gt).multiplyScalar(le()).round())},this.getScissor=function(R){return R.copy(Pt)},this.setScissor=function(R,V,tt,X){R.isVector4?Pt.set(R.x,R.y,R.z,R.w):Pt.set(R,V,tt,X),Tt.scissor(rt.copy(Pt).multiplyScalar(le()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(R){Tt.setScissorTest(It=R)},this.setOpaqueSort=function(R){Ot=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,tt=!0){let X=0;if(R){let Y=!1;if(J!==null){let Rt=J.texture.format;Y=m.has(Rt)}if(Y){let Rt=J.texture.type,zt=x.has(Rt),At=k.getClearColor(),Lt=k.getClearAlpha(),qt=At.r,oe=At.g,ge=At.b;zt?(y[0]=qt,y[1]=oe,y[2]=ge,y[3]=Lt,G.clearBufferuiv(G.COLOR,0,y)):(w[0]=qt,w[1]=oe,w[2]=ge,w[3]=Lt,G.clearBufferiv(G.COLOR,0,w))}else X|=G.COLOR_BUFFER_BIT}V&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),H=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),k.dispose(),ht.dispose(),nt.dispose(),te.dispose(),Zt.dispose(),L.dispose(),Q.dispose(),z.dispose(),ft.dispose(),Wt.dispose(),K.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Xd),mt.removeEventListener("sessionend",Yd),vs.stop()};function Xt(R){R.preventDefault(),Mo("WebGLRenderer: Context Lost."),B=!0}function Qt(){Mo("WebGLRenderer: Context Restored."),B=!1;let R=Be.autoReset,V=Mt.enabled,tt=Mt.autoUpdate,X=Mt.needsUpdate,Y=Mt.type;se(),Be.autoReset=R,Mt.enabled=V,Mt.autoUpdate=tt,Mt.needsUpdate=X,Mt.type=Y}function Ct(R){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function _e(R){let V=R.target;V.removeEventListener("dispose",_e),ze(V)}function ze(R){Ki(R),Zt.remove(R)}function Ki(R){let V=Zt.get(R).programs;V!==void 0&&(V.forEach(function(tt){K.releaseProgram(tt)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,tt,X,Y,Rt){V===null&&(V=jt);let zt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,At=sg(R,V,tt,X,Y);Tt.setMaterial(X,zt);let Lt=tt.index,qt=1;if(X.wireframe===!0){if(Lt=z.getWireframeAttribute(tt),Lt===void 0)return;qt=2}let oe=tt.drawRange,ge=tt.attributes.position,Ht=oe.start*qt,xe=(oe.start+oe.count)*qt;Rt!==null&&(Ht=Math.max(Ht,Rt.start*qt),xe=Math.min(xe,(Rt.start+Rt.count)*qt)),Lt!==null?(Ht=Math.max(Ht,0),xe=Math.min(xe,Lt.count)):ge!=null&&(Ht=Math.max(Ht,0),xe=Math.min(xe,ge.count));let qe=xe-Ht;if(qe<0||qe===1/0)return;ft.setup(Y,X,At,tt,Lt);let Fe,Ne=it;if(Lt!==null&&(Fe=S.get(Lt),Ne=_t,Ne.setIndex(Fe)),Y.isMesh)X.wireframe===!0?(Tt.setLineWidth(X.wireframeLinewidth*le()),Ne.setMode(G.LINES)):Ne.setMode(G.TRIANGLES);else if(Y.isLine){let un=X.linewidth;un===void 0&&(un=1),Tt.setLineWidth(un*le()),Y.isLineSegments?Ne.setMode(G.LINES):Y.isLineLoop?Ne.setMode(G.LINE_LOOP):Ne.setMode(G.LINE_STRIP)}else Y.isPoints?Ne.setMode(G.POINTS):Y.isSprite&&Ne.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let un=Y._multiDrawStarts,Vt=Y._multiDrawCounts,xn=Y._multiDrawCount,Ee=Lt?S.get(Lt).bytesPerElement:1,ys=Zt.get(X).currentProgram.getUniforms();for(let dn=0;dn<xn;dn++)ys.setValue(G,"_gl_DrawID",dn),Ne.render(un[dn]/Ee,Vt[dn])}else if(Y.isInstancedMesh)Ne.renderInstances(Ht,qe,Y.count);else if(tt.isInstancedBufferGeometry){let un=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Vt=Math.min(tt.instanceCount,un);Ne.renderInstances(Ht,qe,Vt)}else Ne.render(Ht,qe)};function qd(R,V,tt,X){H!==null&&R.isNodeMaterial&&H.setObject(X,R),ut===!0&&ot.setState(R,tt,!1),R.transparent===!0&&R.side===je&&R.forceSinglePass===!1?(R.side=Je,R.needsUpdate=!0,no(R,V,X),R.side=Wn,R.needsUpdate=!0,no(R,V,X),R.side=je):no(R,V,X)}this.compile=function(R,V,tt=null){tt===null&&(tt=R),H!==null&&H.renderStart(R,V,tt),T=nt.get(tt),T.init(V),E.push(T),tt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),R!==tt&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),Et=this.localClippingEnabled,ut=ot.init(this.clippingPlanes,Et),ut===!0&&ot.setGlobalState(this.clippingPlanes,V),H!==null&&Mt.render(T.state.shadowsArray,tt,V);let X=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Rt=Y.material;if(Rt)if(Array.isArray(Rt))for(let zt=0;zt<Rt.length;zt++){let At=Rt[zt];qd(At,tt,V,Y),X.add(At)}else qd(Rt,tt,V,Y),X.add(Rt)}),T=E.pop(),H!==null&&H.renderEnd(),X},this.compileAsync=function(R,V,tt=null){let X=this.compile(R,V,tt);return new Promise(Y=>{function Rt(){if(X.forEach(function(zt){let Lt=Zt.get(zt).currentProgram;(Lt===void 0||Lt.isReady())&&X.delete(zt)}),X.size===0){Y(R);return}setTimeout(Rt,10)}he.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ph=null;function ng(R){ph&&ph(R)}function Xd(){vs.stop()}function Yd(){vs.start()}let vs=new lm;vs.setAnimationLoop(ng),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(R){ph=R,mt.setAnimationLoop(R),R===null?vs.stop():vs.start()},mt.addEventListener("sessionstart",Xd),mt.addEventListener("sessionend",Yd),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(R,V);let tt=mt.enabled===!0&&mt.isPresenting===!0,X=F!==null&&(J===null||tt)&&F.begin(I,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,V,J),T=nt.get(R,E.length),T.init(V),T.state.textureUnits=te.getTextureUnits(),E.push(T),xt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?at.setFromArrayCamera(V):st.setFromProjectionMatrix(xt,Vn,V.reversedDepth),Et=this.localClippingEnabled,ut=ot.init(this.clippingPlanes,Et),A=ht.get(R,M.length),A.init(),M.push(A),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let zt=I.xr.getDepthSensingMesh();zt!==null&&mh(zt,V,-1/0,I.sortObjects)}mh(R,V,0,I.sortObjects),A.finish(),H!==null&&H.updateLights(T.state.lightsArray),I.sortObjects===!0&&A.sort(Ot,de),ce=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ce&&k.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),ut===!0&&ot.beginShadows();let Y=T.state.shadowsArray;if(Mt.render(Y,R,V),ut===!0&&ot.endShadows(),(X&&F.hasRenderPass())===!1){let zt=A.opaque,At=A.transmissive;if(T.setupLights(),V.isArrayCamera){let Lt=V.cameras;if(At.length>0)for(let qt=0,oe=Lt.length;qt<oe;qt++){let ge=Lt[qt];$d(zt,At,R,ge)}ce&&k.render(R);for(let qt=0,oe=Lt.length;qt<oe;qt++){let ge=Lt[qt];Zd(A,R,ge,ge.viewport)}}else At.length>0&&$d(zt,At,R,V),ce&&k.render(R),Zd(A,R,V)}J!==null&&q===0&&(te.updateMultisampleRenderTarget(J),te.updateRenderTargetMipmap(J)),X&&F.end(I),R.isScene===!0&&R.onAfterRender(I,R,V),ft.resetDefaultState(),W=-1,Z=null,E.pop(),E.length>0?(T=E[E.length-1],te.setTextureUnits(T.state.textureUnits),ut===!0&&ot.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?A=M[M.length-1]:A=null,H!==null&&H.renderEnd()};function mh(R,V,tt,X){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let zt=V.isArrayCamera?at:st;if(!R.frustumCulled||R.intersectsFrustum(zt)){X&&Ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(xt);let At=Q.update(R),Lt=R.material;Lt.visible&&A.push(R,At,Lt,tt,Ut.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let zt=V.isArrayCamera?at:st;if(!R.frustumCulled||R.intersectsFrustum(zt)){let At=Q.update(R),Lt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ut.copy(R.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ut.copy(At.boundingSphere.center)),Ut.applyMatrix4(R.matrixWorld).applyMatrix4(xt)),Array.isArray(Lt)){let qt=At.groups;for(let oe=0,ge=qt.length;oe<ge;oe++){let Ht=qt[oe],xe=Lt[Ht.materialIndex];xe&&xe.visible&&A.push(R,At,xe,tt,Ut.z,Ht,V)}}else Lt.visible&&A.push(R,At,Lt,tt,Ut.z,null,V)}}}let Rt=R.children;for(let zt=0,At=Rt.length;zt<At;zt++)mh(Rt[zt],V,tt,X)}function Zd(R,V,tt,X){let{opaque:Y,transmissive:Rt,transparent:zt}=R;T.setupLightsView(tt),ut===!0&&ot.setGlobalState(I.clippingPlanes,tt),X&&Tt.viewport(j.copy(X)),Y.length>0&&Ta(Y,V,tt),Rt.length>0&&Ta(Rt,V,tt),zt.length>0&&Ta(zt,V,tt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function $d(R,V,tt,X){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[X.id]===void 0){let Ht=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[X.id]=new Nn(1,1,{generateMipmaps:!0,type:Ht?ii:Tn,minFilter:Oi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Rt=T.state.transmissionRenderTarget[X.id],zt=X.viewport||j;Rt.setSize(zt.z*I.transmissionResolutionScale,zt.w*I.transmissionResolutionScale);let At=I.getRenderTarget(),Lt=I.getActiveCubeFace(),qt=I.getActiveMipmapLevel();I.setRenderTarget(Rt),I.getClearColor($),dt=I.getClearAlpha(),dt<1&&I.setClearColor(16777215,.5),I.clear(),ce&&k.render(tt);let oe=I.toneMapping;I.toneMapping=xi;let ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),T.setupLightsView(X),ut===!0&&ot.setGlobalState(I.clippingPlanes,X),Ta(R,tt,X),te.updateMultisampleRenderTarget(Rt),te.updateRenderTargetMipmap(Rt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let xe=0,qe=V.length;xe<qe;xe++){let Fe=V[xe],{object:Ne,geometry:un,material:Vt,group:xn}=Fe;if(Vt.side===je&&Ne.layers.test(X.layers)){let Ee=Vt.side;Vt.side=Je,Vt.needsUpdate=!0,Jd(Ne,tt,X,un,Vt,xn),Vt.side=Ee,Vt.needsUpdate=!0,Ht=!0}}Ht===!0&&(te.updateMultisampleRenderTarget(Rt),te.updateRenderTargetMipmap(Rt))}I.setRenderTarget(At,Lt,qt),I.setClearColor($,dt),ge!==void 0&&(X.viewport=ge),I.toneMapping=oe}function Ta(R,V,tt){let X=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,Rt=R.length;Y<Rt;Y++){let zt=R[Y],{object:At,geometry:Lt,group:qt}=zt,oe=zt.material;oe.allowOverride===!0&&X!==null&&(oe=X),At.layers.test(tt.layers)&&Jd(At,V,tt,Lt,oe,qt)}}function Jd(R,V,tt,X,Y,Rt){H!==null&&Y.isNodeMaterial&&H.setObject(R,Y),R.onBeforeRender(I,V,tt,X,Y,Rt),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(I,V,tt,X,R,Rt),Y.transparent===!0&&Y.side===je&&Y.forceSinglePass===!1?(Y.side=Je,Y.needsUpdate=!0,I.renderBufferDirect(tt,V,X,Y,R,Rt),Y.side=Wn,Y.needsUpdate=!0,I.renderBufferDirect(tt,V,X,Y,R,Rt),Y.side=je):I.renderBufferDirect(tt,V,X,Y,R,Rt),R.onAfterRender(I,V,tt,X,Y,Rt)}function Kd(R){let V=0;for(let tt of R)tt.texture!==null&&V++;return V}function no(R,V,tt){V.isScene!==!0&&(V=jt);let X=Zt.get(R),Y=T.state.lights,Rt=T.state.shadowsArray,zt=Y.state.version,At=K.getParameters(R,Y.state,Rt,V,tt,T.state.lightProbeGridArray),Lt=K.getProgramCacheKey(At),qt=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,X.fog=V.fog;let oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=L.get(R.envMap||X.environment,oe),X.envMapRotation=X.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",_e),qt=new Map,X.programs=qt,X.programVariants=new Map);let ge=qt.get(Lt);if(ge!==void 0){if(X.currentProgram===ge&&X.lightsStateVersion===zt)return Qd(R,At),ge}else At.uniforms=K.getUniforms(R),H!==null&&R.isNodeMaterial&&H.build(R,tt,At),R.onBeforeCompile(At,I),ge=K.acquireProgram(At,Lt),qt.set(Lt,ge),X.uniforms=At.uniforms;let Ht=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=ot.uniform),Qd(R,At),X.needsLights=og(R),X.lightsStateVersion=zt,X.needsLights&&(Ht.ambientLightColor.value=Y.state.ambient,Ht.lightProbe.value=Y.state.probe,Ht.sunLights.value=Y.state.sun,Ht.sunLightShadows.value=Y.state.sunShadow,Ht.directionalLights.value=Y.state.directional,Ht.directionalLightShadows.value=Y.state.directionalShadow,Ht.spotLights.value=Y.state.spot,Ht.spotLightShadows.value=Y.state.spotShadow,Ht.rectAreaLights.value=Y.state.rectArea,Ht.ltc_1.value=Y.state.rectAreaLTC1,Ht.ltc_2.value=Y.state.rectAreaLTC2,Ht.pointLights.value=Y.state.point,Ht.pointLightShadows.value=Y.state.pointShadow,Ht.hemisphereLights.value=Y.state.hemi,Ht.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ht.sunShadowCascade.value=Y.state.sunShadowCascade,Ht.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ht.spotLightMatrix.value=Y.state.spotLightMatrix,Ht.spotLightMap.value=Y.state.spotLightMap,Ht.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Kd(T.state.lightProbeGridArray),X.currentProgram=ge,X.uniformsList=null,ge}function ig(R,V,tt,X,Y){let Rt=Zt.get(R),zt=Rt.currentProgram.id+","+X+","+Y,At=Rt.programVariants.get(zt);return At===void 0?(At=no(R,V,tt),Rt.programVariants.set(zt,At)):(Rt.currentProgram=At,Rt.uniformsList=null,Rt.outputColorSpace=X,Rt.toneMapping=Y),At}function jd(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Nr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Qd(R,V){let tt=Zt.get(R);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function sg(R,V,tt,X,Y){V.isScene!==!0&&(V=jt),te.resetTextureUnits();let Rt=V.fog,zt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?V.environment:null,At=J===null?I.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ve.workingColorSpace,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,qt=L.get(X.envMap||zt,Lt),oe=X.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ge=!!tt.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ht=!!tt.morphAttributes.position,xe=!!tt.morphAttributes.normal,qe=!!tt.morphAttributes.color,Fe=xi;X.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Fe=I.toneMapping);let Ne=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,un=Ne!==void 0?Ne.length:0,Vt=Zt.get(X),xn=T.state.lights;if(ut===!0&&(Et===!0||R!==Z)){let ke=R===Z&&X.id===W;ot.setState(X,R,ke)}let Ee=!1,ys=!1;X.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==xn.state.version||Y.isBatchedMesh&&Vt.batching===!1||!Y.isBatchedMesh&&Vt.batching===!0||Y.isBatchedMesh&&Vt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Vt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Vt.instancing===!1||!Y.isInstancedMesh&&Vt.instancing===!0||Y.isSkinnedMesh&&Vt.skinning===!1||!Y.isSkinnedMesh&&Vt.skinning===!0||Y.isInstancedMesh&&Vt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Vt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Vt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Vt.instancingMorph===!1&&Y.morphTexture!==null||Vt.envMap!==qt||X.fog===!0&&Vt.fog!==Rt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ot.numPlanes||Vt.numIntersection!==ot.numIntersection)||Vt.vertexAlphas!==oe||Vt.vertexTangents!==ge||Vt.morphTargets!==Ht||Vt.morphNormals!==xe||Vt.morphColors!==qe||Vt.morphTargetsCount!==un||Vt.numLightProbeGrids!==Kd(T.state.lightProbeGridArray)?Ee=!0:(Vt.outputColorSpace!==At||Vt.toneMapping!==Fe)&&(ys=!0):(Ee=!0,Vt.__version=X.version);let dn=Vt.currentProgram;(Ee===!0||ys===!0)&&(dn=ys===!0?ig(X,V,Y,At,Fe):no(X,V,Y),H&&X.isNodeMaterial&&H.onUpdateProgram(X,dn,Vt));let Aa=!1,ji=!1,_s=!1,be=dn.getUniforms(),cn=Vt.uniforms;if(Tt.useProgram(dn.program)&&(Aa=!0,ji=!0,_s=!0),X.id!==W&&(W=X.id,ji=!0),Aa||Z!==R){Tt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),be.setValue(G,"projectionMatrix",R.projectionMatrix),be.setValue(G,"viewMatrix",R.matrixWorldInverse);let sn=be.map.cameraPosition;sn!==void 0&&sn.setValue(G,Yt.setFromMatrixPosition(R.matrixWorld)),Te.logarithmicDepthBuffer&&be.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,ji=!0,_s=!0)}if(Vt.needsLights&&(xn.state.sunShadowMap.length>0&&be.setValue(G,"sunShadowMap",xn.state.sunShadowMap,te),xn.state.directionalShadowMap.length>0&&be.setValue(G,"directionalShadowMap",xn.state.directionalShadowMap,te),xn.state.spotShadowMap.length>0&&be.setValue(G,"spotShadowMap",xn.state.spotShadowMap,te),xn.state.pointShadowMap.length>0&&be.setValue(G,"pointShadowMap",xn.state.pointShadowMap,te)),Y.isSkinnedMesh){be.setOptional(G,Y,"bindMatrix"),be.setOptional(G,Y,"bindMatrixInverse");let ke=Y.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),be.setValue(G,"boneTexture",ke.boneTexture,te))}Y.isBatchedMesh&&(be.setOptional(G,Y,"batchingTexture"),be.setValue(G,"batchingTexture",Y._matricesTexture,te),be.setOptional(G,Y,"batchingIdTexture"),be.setValue(G,"batchingIdTexture",Y._indirectTexture,te),be.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&be.setValue(G,"batchingColorTexture",Y._colorsTexture,te));let Kn=tt.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&lt.update(Y,tt,dn),(ji||Vt.receiveShadow!==Y.receiveShadow)&&(Vt.receiveShadow=Y.receiveShadow,be.setValue(G,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&V.environment!==null&&(cn.envMapIntensity.value=V.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=eb()),ji){if(be.setValue(G,"toneMappingExposure",I.toneMappingExposure),Vt.needsLights&&rg(cn,_s),Rt&&X.fog===!0&&ct.refreshFogUniforms(cn,Rt),ct.refreshMaterialUniforms(cn,X,vt,Ft,T.state.transmissionRenderTarget[R.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let ke=b,sn=0;for(let Si of T.state.lightProbeGridArray)Si.texture!==null&&(ke.textures[sn]=Si.texture,ke.min[sn]=Si.boundingBox.min,ke.max[sn]=Si.boundingBox.max,ke.resolution[sn]=Si.resolution,sn++);for(let Si in ke)ke[Si].length=sn;cn.probesSH.value=ke.textures,cn.probesMin.value=ke.min,cn.probesMax.value=ke.max,cn.probesResolution.value=ke.resolution}Nr.upload(G,jd(Vt),cn,te)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Nr.upload(G,jd(Vt),cn,te),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(G,"center",Y.center),be.setValue(G,"modelViewMatrix",Y.modelViewMatrix),be.setValue(G,"normalMatrix",Y.normalMatrix),be.setValue(G,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let ke=X.uniformsGroups;for(let sn=0,Si=ke.length;sn<Si;sn++){let ef=ke[sn];Wt.update(ef,dn),Wt.bind(ef,dn)}}return dn}function rg(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function og(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,V,tt){let X=Zt.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Zt.get(R.texture).__webglTexture=V,Zt.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:tt,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let tt=Zt.get(R);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,tt=0){J=R,U=V,q=tt;let X=null,Y=!1,Rt=!1;if(R){let At=Zt.get(R);if(At.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(G.FRAMEBUFFER,At.__webglFramebuffer),j.copy(R.viewport),rt.copy(R.scissor),yt=R.scissorTest,Tt.viewport(j),Tt.scissor(rt),Tt.setScissorTest(yt),W=-1;return}else if(At.__webglFramebuffer===void 0)te.setupRenderTarget(R);else if(At.__hasExternalTextures)te.rebindTextures(R,Zt.get(R.texture).__webglTexture,Zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let oe=R.depthTexture;if(At.__boundDepthTexture!==oe){if(oe!==null&&Zt.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(R)}}let Lt=R.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Rt=!0);let qt=Zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?X=qt[V][tt]:X=qt[V],Y=!0):R.samples>0&&te.useMultisampledRTT(R)===!1?X=Zt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?X=qt[tt]:X=qt,j.copy(R.viewport),rt.copy(R.scissor),yt=R.scissorTest}else j.copy(Gt).multiplyScalar(vt).floor(),rt.copy(Pt).multiplyScalar(vt).floor(),yt=It;if(tt!==0&&(X=O),Tt.bindFramebuffer(G.FRAMEBUFFER,X)&&Tt.drawBuffers(R,X),Tt.viewport(j),Tt.scissor(rt),Tt.setScissorTest(yt),Y){let At=Zt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,tt)}else if(Rt){let At=V;for(let Lt=0;Lt<R.textures.length;Lt++){let qt=Zt.get(R.textures[Lt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,tt,At)}}else if(R!==null&&tt!==0){let At=Zt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,tt)}W=-1};function tf(R){let V=Zt.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=Te.textureFormatReadable(R.format),V.__typeReadable=Te.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,tt,X,Y,Rt,zt,At=0){if(!(R&&R.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){Tt.bindFramebuffer(G.FRAMEBUFFER,Lt);try{let qt=R.textures[At],oe=qt.format,ge=qt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Ht=tf(qt);if(Ht.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-X&&tt>=0&&tt<=R.height-Y&&G.readPixels(V,tt,X,Y,gt.convert(oe),gt.convert(ge),Rt)}finally{let qt=J!==null?Zt.get(J).__webglFramebuffer:null;Tt.bindFramebuffer(G.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,V,tt,X,Y,Rt,zt,At=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(V>=0&&V<=R.width-X&&tt>=0&&tt<=R.height-Y){Tt.bindFramebuffer(G.FRAMEBUFFER,Lt);let qt=R.textures[At],oe=qt.format,ge=qt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Ht=tf(qt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,xe),G.bufferData(G.PIXEL_PACK_BUFFER,Rt.byteLength,G.STREAM_READ),G.readPixels(V,tt,X,Y,gt.convert(oe),gt.convert(ge),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let qe=J!==null?Zt.get(J).__webglFramebuffer:null;Tt.bindFramebuffer(G.FRAMEBUFFER,qe);let Fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ap(G,Fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,xe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Rt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(xe),G.deleteSync(Fe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,tt=0){let X=Math.pow(2,-tt),Y=Math.floor(R.image.width*X),Rt=Math.floor(R.image.height*X),zt=V!==null?V.x:0,At=V!==null?V.y:0;te.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,zt,At,Y,Rt),Tt.unbindTexture()},this.copyTextureToTexture=function(R,V,tt=null,X=null,Y=0,Rt=0){let zt,At,Lt,qt,oe,ge,Ht,xe,qe,Fe=R.isCompressedTexture?R.mipmaps[Rt]:R.image;if(tt!==null)zt=tt.max.x-tt.min.x,At=tt.max.y-tt.min.y,Lt=tt.isBox3?tt.max.z-tt.min.z:1,qt=tt.min.x,oe=tt.min.y,ge=tt.isBox3?tt.min.z:0;else{let be=Math.pow(2,-Y);zt=Math.floor(Fe.width*be),At=Math.floor(Fe.height*be),R.isDataArrayTexture?Lt=Fe.depth:R.isData3DTexture?Lt=Math.floor(Fe.depth*be):Lt=1,qt=0,oe=0,ge=0}X!==null?(Ht=X.x,xe=X.y,qe=X.z):(Ht=0,xe=0,qe=0);let Ne=gt.convert(V.format),un=gt.convert(V.type),Vt;V.isData3DTexture?(te.setTexture3D(V,0),Vt=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(te.setTexture2DArray(V,0),Vt=G.TEXTURE_2D_ARRAY):(te.setTexture2D(V,0),Vt=G.TEXTURE_2D),Tt.activeTexture(G.TEXTURE0),Tt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),Tt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Tt.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let xn=Tt.getParameter(G.UNPACK_ROW_LENGTH),Ee=Tt.getParameter(G.UNPACK_IMAGE_HEIGHT),ys=Tt.getParameter(G.UNPACK_SKIP_PIXELS),dn=Tt.getParameter(G.UNPACK_SKIP_ROWS),Aa=Tt.getParameter(G.UNPACK_SKIP_IMAGES);Tt.pixelStorei(G.UNPACK_ROW_LENGTH,Fe.width),Tt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe.height),Tt.pixelStorei(G.UNPACK_SKIP_PIXELS,qt),Tt.pixelStorei(G.UNPACK_SKIP_ROWS,oe),Tt.pixelStorei(G.UNPACK_SKIP_IMAGES,ge);let ji=R.isDataArrayTexture||R.isData3DTexture,_s=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let be=Zt.get(R),cn=Zt.get(V),Kn=Zt.get(be.__renderTarget),ke=Zt.get(cn.__renderTarget);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,Kn.__webglFramebuffer),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let sn=0;sn<Lt;sn++)ji&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Zt.get(R).__webglTexture,Y,ge+sn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Zt.get(V).__webglTexture,Rt,qe+sn)),G.blitFramebuffer(qt,oe,qt+zt,oe+At,Ht,xe,Ht+zt,xe+At,G.DEPTH_BUFFER_BIT,G.NEAREST);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||Zt.has(R)){let be=Zt.get(R),cn=Zt.get(V);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,P),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let Kn=0;Kn<Lt;Kn++)ji?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.__webglTexture,Y,ge+Kn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,Y),_s?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,cn.__webglTexture,Rt,qe+Kn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,cn.__webglTexture,Rt),Y!==0?G.blitFramebuffer(qt,oe,qt+zt,oe+At,Ht,xe,Ht+zt,xe+At,G.COLOR_BUFFER_BIT,G.NEAREST):_s?G.copyTexSubImage3D(Vt,Rt,Ht,xe,qe+Kn,qt,oe,zt,At):G.copyTexSubImage2D(Vt,Rt,Ht,xe,qt,oe,zt,At);Tt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else _s?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Vt,Rt,Ht,xe,qe,zt,At,Lt,Ne,un,Fe.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Vt,Rt,Ht,xe,qe,zt,At,Lt,Ne,Fe.data):G.texSubImage3D(Vt,Rt,Ht,xe,qe,zt,At,Lt,Ne,un,Fe):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Rt,Ht,xe,zt,At,Ne,un,Fe.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Rt,Ht,xe,Fe.width,Fe.height,Ne,Fe.data):G.texSubImage2D(G.TEXTURE_2D,Rt,Ht,xe,zt,At,Ne,un,Fe);Tt.pixelStorei(G.UNPACK_ROW_LENGTH,xn),Tt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ee),Tt.pixelStorei(G.UNPACK_SKIP_PIXELS,ys),Tt.pixelStorei(G.UNPACK_SKIP_ROWS,dn),Tt.pixelStorei(G.UNPACK_SKIP_IMAGES,Aa),Rt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(Vt),Tt.unbindTexture()},this.initRenderTarget=function(R){Zt.get(R).__webglFramebuffer===void 0&&te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?te.setTextureCube(R,0):R.isData3DTexture?te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?te.setTexture2DArray(R,0):te.setTexture2D(R,0),Tt.unbindTexture()},this.resetState=function(){U=0,q=0,J=null,Tt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var ps=class i{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new C);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new C);let n=this.elements,s=t.x,r=t.y,o=t.z;return e.x=n[0]*s+n[1]*r+n[2]*o,e.y=n[3]*s+n[4]*r+n[5]*o,e.z=n[6]*s+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new i);let n=this.elements,s=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],f=n[5],d=n[6],p=n[7],g=n[8],v=s[0],m=s[1],x=s[2],y=s[3],w=s[4],b=s[5],A=s[6],T=s[7],M=s[8];return r[0]=o*v+a*y+l*A,r[1]=o*m+a*w+l*T,r[2]=o*x+a*b+l*M,r[3]=c*v+h*y+f*A,r[4]=c*m+h*w+f*T,r[5]=c*x+h*b+f*M,r[6]=d*v+p*y+g*A,r[7]=d*m+p*w+g*T,r[8]=d*x+p*b+g*M,e}scale(t,e){e===void 0&&(e=new i);let n=this.elements,s=e.elements;for(let r=0;r!==3;r++)s[3*r+0]=t.x*n[3*r+0],s[3*r+1]=t.y*n[3*r+1],s[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new C);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,h,f=4,d;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){h=f;do d=f-h,r[d+s*o]+=r[d+s*a];while(--h);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){let p=r[o+s*a]/r[o+s*o];h=f;do d=f-h,r[d+s*a]=d<=o?0:r[d+s*a]-r[d+s*o]*p;while(--h)}}while(--l);if(e.z=r[2*s+3]/r[2*s+2],e.y=(r[1*s+3]-r[1*s+2]*e.z)/r[1*s+1],e.x=(r[0*s+3]-r[0*s+2]*e.z-r[0*s+1]*e.y)/r[0*s+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new i);let e=3,n=6,s=nb,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,l=a,c,h=n,f;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=h;do f=h-c,s[f+n*r]+=s[f+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){let d=s[r+n*o]/s[r+n*r];c=h;do f=h-c,s[f+n*o]=f<=r?0:s[f+n*o]-s[f+n*r]*d;while(--c)}}while(--a);r=2;do{o=r-1;do{let d=s[r+n*o]/s[r+n*r];c=n;do f=n-c,s[f+n*o]=s[f+n*o]-s[f+n*r]*d;while(--c)}while(o--)}while(--r);r=2;do{let d=1/s[r+n*r];c=n;do f=n-c,s[f+n*r]=s[f+n*r]*d;while(--c)}while(r--);r=2;do{o=2;do{if(f=s[e+o+n*r],isNaN(f)||f===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,f)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,s=t.z,r=t.w,o=e+e,a=n+n,l=s+s,c=e*o,h=e*a,f=e*l,d=n*a,p=n*l,g=s*l,v=r*o,m=r*a,x=r*l,y=this.elements;return y[0]=1-(d+g),y[1]=h-x,y[2]=f+m,y[3]=h+x,y[4]=1-(c+g),y[5]=p-v,y[6]=f-m,y[7]=p+v,y[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new i);let e=this.elements,n=t.elements,s;return n[0]=e[0],n[4]=e[4],n[8]=e[8],s=e[1],n[1]=e[3],n[3]=s,s=e[2],n[2]=e[6],n[6]=s,s=e[5],n[5]=e[7],n[7]=s,t}},nb=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],C=class i{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new i);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*s,e.y=l*n-o*r,e.z=o*s-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new i(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new i(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new ps([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,s=Math.sqrt(t*t+e*e+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=Math.sqrt(e*e+n*n+s*s);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=s*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s)}scale(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z;return e.x=t*n,e.y=t*s,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new i),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new i),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let s=ib,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=sb;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,t)):(o.set(0,1,0),s.cross(o,t)),s.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let s=this.x,r=this.y,o=this.z;n.x=s+(t.x-s)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(ym),ym.almostEquals(t,e)}clone(){return new i(this.x,this.y,this.z)}};C.ZERO=new C(0,0,0);C.UNIT_X=new C(1,0,0);C.UNIT_Y=new C(0,1,0);C.UNIT_Z=new C(0,0,1);var ib=new C,sb=new C,ym=new C,On=class i{constructor(t){t===void 0&&(t={}),this.lowerBound=new C,this.upperBound=new C,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,_m),c=_m),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new i().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound,o=s.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound;return e.x<=s.x&&n.x>=r.x&&e.y<=s.y&&n.y>=r.y&&e.z<=s.z&&n.z>=r.z}getCorners(t,e,n,s,r,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),s.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=Mm,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(s,r,o,a,l,c,h,f);for(let d=0;d!==8;d++){let p=n[d];t.pointToLocal(p,p)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Mm,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(s,r,o,a,l,c,h,f);for(let d=0;d!==8;d++){let p=n[d];t.pointToWorld(p,p)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,s=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,f=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(f,d)),g=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(f,d));return!(g<0||p>g)}},_m=new C,Mm=[new C,new C,new C,new C,new C,new C,new C,new C],Gc=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:s}=e;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(t,e,n){let{index:s}=t,{index:r}=e;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Wc=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let s=n[t].indexOf(e);return s!==-1&&n[t].splice(s,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,t)}return this}},hn=class i{constructor(t,e,n,s){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=t,this.y=e,this.z=n,this.w=s}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new C),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=rb,s=ob;t.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+s*c-r*l,e.y=s*h+o*l+r*a-n*c,e.z=r*h+o*c+n*l-s*a,e.w=o*h-n*a-s*l-r*c,e}inverse(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+s*s+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new C);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*s,f=c*s+l*n-o*r,d=c*r+o*s-a*n,p=-o*n-a*s-l*r;return e.x=h*c+p*-o+f*-l-d*-a,e.y=f*c+p*-a+d*-o-h*-l,e.z=d*c+p*-l+h*-a-f*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,s,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){let f=o*o,d=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*d-2*p),s=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*f-2*p)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=s,t.x=r}setFromEuler(t,e,n,s){s===void 0&&(s="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):s==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,f=t.w,d,p,g,v,m;return p=s*l+r*c+o*h+a*f,p<0&&(p=-p,l=-l,c=-c,h=-h,f=-f),1-p>1e-6?(d=Math.acos(p),g=Math.sin(d),v=Math.sin((1-e)*d)/g,m=Math.sin(e*d)/g):(v=1-e,m=e),n.x=v*s+m*l,n.y=v*r+m*c,n.z=v*o+m*h,n.w=v*a+m*f,n}integrate(t,e,n,s){s===void 0&&(s=new i);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,f=this.w,d=e*.5;return s.x+=d*(r*f+o*h-a*c),s.y+=d*(o*f+a*l-r*h),s.z+=d*(a*f+r*c-o*l),s.w+=d*(-r*l-o*c-a*h),s}},rb=new C,ob=new C,ab={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},kt=class i{constructor(t){t===void 0&&(t={}),this.id=i.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};kt.idCounter=0;kt.types=ab;var Ce=class i{constructor(t){t===void 0&&(t={}),this.position=new C,this.quaternion=new hn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return i.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return i.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),n.vsub(t,s),e.conjugate(bm),bm.vmult(s,s),s}static pointToWorldFrame(t,e,n,s){return s===void 0&&(s=new C),e.vmult(n,s),s.vadd(t,s),s}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new C),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),e.w*=-1,e.vmult(n,s),e.w*=-1,s}},bm=new hn,ju=class i extends kt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=t;super({type:kt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let s=new C;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],s),s.normalize();let h=!1;for(let f=0;f!==n.length;f++)if(n[f].almostEquals(s)||n[f].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let s=0;s<this.faces[t].length;s++)if(!this.vertices[this.faces[t][s]])throw new Error(`Vertex ${this.faces[t][s]} not found!`);let e=this.faceNormals[t]||new C;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[t].length;s++)console.warn(`.vertices[${this.faces[t][s]}] = Vec3(${this.vertices[this.faces[t][s]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,e)}static computeNormal(t,e,n,s){let r=new C,o=new C;e.vsub(t,o),n.vsub(e,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(t,e,n,s,r,o,a,l,c){let h=new C,f=-1,d=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),r.vmult(h,h);let v=h.dot(o);v>d&&(d=v,f=g)}let p=[];for(let g=0;g<n.faces[f].length;g++){let v=n.vertices[n.faces[f][g]],m=new C;m.copy(v),r.vmult(m,m),s.vadd(m,m),p.push(m)}f>=0&&this.clipFaceAgainstHull(o,t,e,p,a,l,c)}findSeparatingAxis(t,e,n,s,r,o,a,l){let c=new C,h=new C,f=new C,d=new C,p=new C,g=new C,v=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let x=0;x!==m.uniqueAxes.length;x++){n.vmult(m.uniqueAxes[x],c);let y=m.testSepAxis(c,t,e,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(c))}else{let x=a?a.length:m.faces.length;for(let y=0;y<x;y++){let w=a?a[y]:y;c.copy(m.faceNormals[w]),n.vmult(c,c);let b=m.testSepAxis(c,t,e,n,s,r);if(b===!1)return!1;b<v&&(v=b,o.copy(c))}}if(t.uniqueAxes)for(let x=0;x!==t.uniqueAxes.length;x++){r.vmult(t.uniqueAxes[x],h);let y=m.testSepAxis(h,t,e,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(h))}else{let x=l?l.length:t.faces.length;for(let y=0;y<x;y++){let w=l?l[y]:y;h.copy(t.faceNormals[w]),r.vmult(h,h);let b=m.testSepAxis(h,t,e,n,s,r);if(b===!1)return!1;b<v&&(v=b,o.copy(h))}}for(let x=0;x!==m.uniqueEdges.length;x++){n.vmult(m.uniqueEdges[x],d);for(let y=0;y!==t.uniqueEdges.length;y++)if(r.vmult(t.uniqueEdges[y],p),d.cross(p,g),!g.almostZero()){g.normalize();let w=m.testSepAxis(g,t,e,n,s,r);if(w===!1)return!1;w<v&&(v=w,o.copy(g))}}return s.vsub(e,f),f.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,s,r,o){let a=this;i.project(a,t,n,s,Xu),i.project(e,t,r,o,Yu);let l=Xu[0],c=Xu[1],h=Yu[0],f=Yu[1];if(l<f||h<c)return!1;let d=l-f,p=h-c;return d<p?d:p}calculateLocalInertia(t,e){let n=new C,s=new C;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],s=this.vertices[e[0]];return-n.dot(s)}clipFaceAgainstHull(t,e,n,s,r,o,a){let l=new C,c=new C,h=new C,f=new C,d=new C,p=new C,g=new C,v=new C,m=this,x=[],y=s,w=x,b=-1,A=Number.MAX_VALUE;for(let I=0;I<m.faces.length;I++){l.copy(m.faceNormals[I]),n.vmult(l,l);let B=l.dot(t);B<A&&(A=B,b=I)}if(b<0)return;let T=m.faces[b];T.connectedFaces=[];for(let I=0;I<m.faces.length;I++)for(let B=0;B<m.faces[I].length;B++)T.indexOf(m.faces[I][B])!==-1&&I!==b&&T.connectedFaces.indexOf(I)===-1&&T.connectedFaces.push(I);let M=T.length;for(let I=0;I<M;I++){let B=m.vertices[T[I]],H=m.vertices[T[(I+1)%M]];B.vsub(H,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),f.copy(this.faceNormals[b]),n.vmult(f,f),e.vadd(f,f),h.cross(f,d),d.negate(d),p.copy(B),n.vmult(p,p),e.vadd(p,p);let O=T.connectedFaces[I];g.copy(this.faceNormals[O]);let P=this.getPlaneConstantOfFace(O);v.copy(g),n.vmult(v,v);let D=P-v.dot(e);for(this.clipFaceAgainstPlane(y,w,v,D);y.length;)y.shift();for(;w.length;)y.push(w.shift())}g.copy(this.faceNormals[b]);let E=this.getPlaneConstantOfFace(b);v.copy(g),n.vmult(v,v);let F=E-v.dot(e);for(let I=0;I<y.length;I++){let B=v.dot(y[I])+F;if(B<=r&&(console.log(`clamped: depth=${B} to minDist=${r}`),B=r),B<=o){let H=y[I];if(B<=1e-6){let O={point:H,normal:v,depth:B};a.push(O)}}}}clipFaceAgainstPlane(t,e,n,s){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+s;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+s,r<0)if(o<0){let f=new C;f.copy(c),e.push(f)}else{let f=new C;l.lerp(c,r/(r-o),f),e.push(f)}else if(o<0){let f=new C;l.lerp(c,r/(r-o),f),e.push(f),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new C);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],s[r]),t.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new C);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let s=e[n].lengthSquared();s>t&&(t=s)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,s){let r=this.vertices,o,a,l,c,h,f,d=new C;for(let p=0;p<r.length;p++){d.copy(r[p]),e.vmult(d,d),t.vadd(d,d);let g=d;(o===void 0||g.x<o)&&(o=g.x),(c===void 0||g.x>c)&&(c=g.x),(a===void 0||g.y<a)&&(a=g.y),(h===void 0||g.y>h)&&(h=g.y),(l===void 0||g.z<l)&&(l=g.z),(f===void 0||g.z>f)&&(f=g.z)}n.set(o,a,l),s.set(c,h,f)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new C);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,s=this.vertices;if(e){for(let r=0;r<n;r++){let o=s[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=s[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new C;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=s[a],c=e[n[a][0]],h=new C;t.vsub(c,h);let f=l.dot(h),d=new C;o.vsub(c,d);let p=l.dot(d);if(f<0&&p>0||f>0&&p<0)return!1}return r?1:-1}static project(t,e,n,s,r){let o=t.vertices.length,a=cb,l=0,c=0,h=hb,f=t.vertices;h.setZero(),Ce.vectorToLocalFrame(n,s,e,a),Ce.pointToLocalFrame(n,s,h,h);let d=h.dot(a);c=l=f[0].dot(a);for(let p=1;p<o;p++){let g=f[p].dot(a);g>l&&(l=g),g<c&&(c=g)}if(c-=d,l-=d,c>l){let p=c;c=l,l=p}r[0]=l,r[1]=c}},Xu=[],Yu=[],lb=new C,cb=new C,hb=new C,Mn=class i extends kt{constructor(t){super({type:kt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,s=C,r=[new s(-t,-e,-n),new s(t,-e,-n),new s(t,e,-n),new s(-t,e,-n),new s(-t,-e,n),new s(t,-e,n),new s(t,e,n),new s(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new ju({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new C),i.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let s=t;n.x=1/12*e*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*e*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*e*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(t,e){let n=t,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)fs.set(r[o][0],r[o][1],r[o][2]),e.vmult(fs,fs),t.vadd(fs,fs),n(fs.x,fs.y,fs.z)}calculateWorldAABB(t,e,n,s){let r=this.halfExtents;_i[0].set(r.x,r.y,r.z),_i[1].set(-r.x,r.y,r.z),_i[2].set(-r.x,-r.y,r.z),_i[3].set(-r.x,-r.y,-r.z),_i[4].set(r.x,-r.y,-r.z),_i[5].set(r.x,r.y,-r.z),_i[6].set(-r.x,r.y,-r.z),_i[7].set(r.x,-r.y,r.z);let o=_i[0];e.vmult(o,o),t.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=_i[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,f=l.z;c>s.x&&(s.x=c),h>s.y&&(s.y=h),f>s.z&&(s.z=f),c<n.x&&(n.x=c),h<n.y&&(n.y=h),f<n.z&&(n.z=f)}}},fs=new C,_i=[new C,new C,new C,new C,new C,new C,new C,new C],ld={DYNAMIC:1,STATIC:2,KINEMATIC:4},cd={AWAKE:0,SLEEPY:1,SLEEPING:2},ne=class i extends Wc{constructor(t){t===void 0&&(t={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new C,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new C,this.previousPosition=new C,this.interpolatedPosition=new C,this.initPosition=new C,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new C,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new C,this.force=new C;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?i.STATIC:i.DYNAMIC,typeof t.type==typeof i.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new C,this.quaternion=new hn,this.initQuaternion=new hn,this.previousQuaternion=new hn,this.interpolatedQuaternion=new hn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new C,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new C,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new C,this.invInertia=new C,this.invInertiaWorld=new ps,this.invMassSolve=0,this.invInertiaSolve=new C,this.invInertiaWorldSolve=new ps,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new C(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new C(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new On,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new C,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,t===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;e===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(i.sleepyEvent)):e===i.SLEEPY&&n>s?this.wakeUp():e===i.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new C),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new C),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}addShape(t,e,n){let s=new C,r=new hn;return e&&s.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,s=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,s=t.length,r=ub,o=db,a=this.quaternion,l=this.aabb,c=fb;for(let h=0;h!==s;h++){let f=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),f.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=pb,s=mb;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(e,n),n.mmult(s,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=xb;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=vb,s=yb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyForce(n,s)}applyTorque(t){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=e,s=_b;s.copy(t),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=Mb;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=bb,s=wb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyImpulse(n,s)}updateMassProperties(){let t=Sb;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Mn.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new C;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,f=this.invInertiaWorld,d=this.linearFactor,p=h*t;s.x+=a.x*p*d.x,s.y+=a.y*p*d.y,s.z+=a.z*p*d.z;let g=f.elements,v=this.angularFactor,m=l.x*v.x,x=l.y*v.y,y=l.z*v.z;r.x+=t*(g[0]*m+g[1]*x+g[2]*y),r.y+=t*(g[3]*m+g[4]*x+g[5]*y),r.z+=t*(g[6]*m+g[7]*x+g[8]*y),o.x+=s.x*t,o.y+=s.y*t,o.z+=s.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};ne.idCounter=0;ne.COLLIDE_EVENT_NAME="collide";ne.DYNAMIC=ld.DYNAMIC;ne.STATIC=ld.STATIC;ne.KINEMATIC=ld.KINEMATIC;ne.AWAKE=cd.AWAKE;ne.SLEEPY=cd.SLEEPY;ne.SLEEPING=cd.SLEEPING;ne.wakeupEvent={type:"wakeup"};ne.sleepyEvent={type:"sleepy"};ne.sleepEvent={type:"sleep"};var ub=new C,db=new hn,fb=new On,pb=new ps,mb=new ps,gb=new ps,xb=new C,vb=new C,yb=new C,_b=new C,Mb=new C,bb=new C,wb=new C,Sb=new C,qc=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&ne.STATIC)!==0||t.sleepState===ne.SLEEPING)&&((e.type&ne.STATIC)!==0||e.sleepState===ne.SLEEPING))}intersectionTest(t,e,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,s):this.doBoundingSphereBroadphase(t,e,n,s)}doBoundingSphereBroadphase(t,e,n,s){let r=Eb;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),s.push(e))}doBoundingBoxBroadphase(t,e,n,s){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),s.push(e))}makePairsUnique(t,e){let n=Tb,s=Ab,r=Rb,o=t.length;for(let a=0;a!==o;a++)s[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=s[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(s[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new C;t.position.vsub(e.position,n);let s=t.shapes[0],r=e.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Eb=new C;new C;new hn;new C;var Tb={keys:[]},Ab=[],Rb=[];new C;var XR=new C;new C;var Qu=class extends qc{constructor(){super()}collisionPairs(t,e,n){let s=t.bodies,r=s.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let s=0;s<t.bodies.length;s++){let r=t.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},zr=class{constructor(){this.rayFromWorld=new C,this.rayToWorld=new C,this.hitNormalWorld=new C,this.hitPointWorld=new C,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,s,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},Fm,Bm,Dm,Um,Om,zm,km,hd={CLOSEST:1,ANY:2,ALL:4};Fm=kt.types.SPHERE;Bm=kt.types.PLANE;Dm=kt.types.BOX;Um=kt.types.CYLINDER;Om=kt.types.CONVEXPOLYHEDRON;zm=kt.types.HEIGHTFIELD;km=kt.types.TRIMESH;var Xn=class i{get[Fm](){return this._intersectSphere}get[Bm](){return this._intersectPlane}get[Dm](){return this._intersectBox}get[Um](){return this._intersectConvex}get[Om](){return this._intersectConvex}get[zm](){return this._intersectHeightfield}get[km](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new C),e===void 0&&(e=new C),this.from=t.clone(),this.to=e.clone(),this.direction=new C,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new zr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||i.ANY,this.result=e.result||new zr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(wm),Zu.length=0,t.broadphase.aabbQuery(t,wm,Zu),this.intersectBodies(Zu),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=Cb,r=Pb;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],s),s.vadd(t.position,s),this.intersectShape(l,r,s,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,s=t.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,s){let r=this.from;if(Xb(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,s,t)}_intersectBox(t,e,n,s,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,s,r)}_intersectPlane(t,e,n,s,r){let o=this.from,a=this.to,l=this.direction,c=new C(0,0,1);e.vmult(c,c);let h=new C;o.vsub(n,h);let f=h.dot(c);a.vsub(n,h);let d=h.dot(c);if(f*d>0||o.distanceTo(a)<f)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let g=new C,v=new C,m=new C;o.vsub(n,g);let x=-c.dot(g)/p;l.scale(x,v),o.vadd(v,m),this.reportIntersection(c,m,r,s,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,s=this.to,r=this.from;e.x=Math.min(s.x,r.x),e.y=Math.min(s.y,r.y),e.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(t,e,n,s,r){t.data,t.elementSize;let o=Ib;o.from.copy(this.from),o.to.copy(this.to),Ce.pointToLocalFrame(n,e,o.from,o.from),Ce.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=Nb,l,c,h,f;l=c=0,h=f=t.data.length-1;let d=new On;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),f=Math.min(f,a[1]+1);for(let p=l;p<h;p++)for(let g=c;g<f;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(p,g,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(p,g,!1),Ce.pointToWorldFrame(n,e,t.pillarOffset,Oc),this._intersectConvex(t.pillarConvex,e,Oc,s,r,Sm),this.result.shouldStop)return;t.getConvexTrianglePillar(p,g,!0),Ce.pointToWorldFrame(n,e,t.pillarOffset,Oc),this._intersectConvex(t.pillarConvex,e,Oc,s,r,Sm)}}}_intersectSphere(t,e,n,s,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),f=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,d=h**2-4*c*f,p=Lb,g=Fb;if(!(d<0))if(d===0)o.lerp(a,d,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,r,s,-1);else{let v=(-h-Math.sqrt(d))/(2*c),m=(-h+Math.sqrt(d))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,p),p.vsub(n,g),g.normalize(),this.reportIntersection(g,p,r,s,-1))}}_intersectConvex(t,e,n,s,r,o){let a=Bb,l=Em,c=o&&o.faceList||null,h=t.faces,f=t.vertices,d=t.faceNormals,p=this.direction,g=this.from,v=this.to,m=g.distanceTo(v),x=c?c.length:h.length,y=this.result;for(let w=0;!y.shouldStop&&w<x;w++){let b=c?c[w]:w,A=h[b],T=d[b],M=e,E=n;l.copy(f[A[0]]),M.vmult(l,l),l.vadd(E,l),l.vsub(g,l),M.vmult(T,a);let F=p.dot(a);if(Math.abs(F)<this.precision)continue;let I=a.dot(l)/F;if(!(I<0)){p.scale(I,An),An.vadd(g,An),ri.copy(f[A[0]]),M.vmult(ri,ri),E.vadd(ri,ri);for(let B=1;!y.shouldStop&&B<A.length-1;B++){Mi.copy(f[A[B]]),bi.copy(f[A[B+1]]),M.vmult(Mi,Mi),M.vmult(bi,bi),E.vadd(Mi,Mi),E.vadd(bi,bi);let H=An.distanceTo(g);!(i.pointInTriangle(An,ri,Mi,bi)||i.pointInTriangle(An,Mi,ri,bi))||H>m||this.reportIntersection(a,An,r,s,b)}}}}_intersectTrimesh(t,e,n,s,r,o){let a=Ob,l=Wb,c=qb,h=Em,f=zb,d=kb,p=Hb,g=Gb,v=Vb,m=t.indices;t.vertices;let x=this.from,y=this.to,w=this.direction;c.position.copy(n),c.quaternion.copy(e),Ce.vectorToLocalFrame(n,e,w,f),Ce.pointToLocalFrame(n,e,x,d),Ce.pointToLocalFrame(n,e,y,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,p.vsub(d,f),f.normalize();let b=d.distanceSquared(p);t.tree.rayQuery(this,c,l);for(let A=0,T=l.length;!this.result.shouldStop&&A!==T;A++){let M=l[A];t.getNormal(M,a),t.getVertex(m[M*3],ri),ri.vsub(d,h);let E=f.dot(a),F=a.dot(h)/E;if(F<0)continue;f.scale(F,An),An.vadd(d,An),t.getVertex(m[M*3+1],Mi),t.getVertex(m[M*3+2],bi);let I=An.distanceSquared(d);!(i.pointInTriangle(An,Mi,ri,bi)||i.pointInTriangle(An,ri,Mi,bi))||I>b||(Ce.vectorToWorldFrame(e,a,v),Ce.pointToWorldFrame(n,e,An,g),this.reportIntersection(v,g,r,s,M))}l.length=0}reportIntersection(t,e,n,s,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(o,a,t,e,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,s){s.vsub(e,Vs),n.vsub(e,na),t.vsub(e,$u);let r=Vs.dot(Vs),o=Vs.dot(na),a=Vs.dot($u),l=na.dot(na),c=na.dot($u),h,f;return(h=l*a-o*c)>=0&&(f=r*c-o*a)>=0&&h+f<r*l-o*o}};Xn.CLOSEST=hd.CLOSEST;Xn.ANY=hd.ANY;Xn.ALL=hd.ALL;var wm=new On,Zu=[],na=new C,$u=new C,Cb=new C,Pb=new hn,An=new C,ri=new C,Mi=new C,bi=new C;new C;new zr;var Sm={faceList:[0]},Oc=new C,Ib=new Xn,Nb=[],Lb=new C,Fb=new C,Bb=new C,Db=new C,Ub=new C,Em=new C,Ob=new C,zb=new C,kb=new C,Hb=new C,Vb=new C,Gb=new C;new On;var Wb=[],qb=new Ce,Vs=new C,zc=new C;function Xb(i,t,e){e.vsub(i,Vs);let n=Vs.dot(t);return t.scale(n,zc),zc.vadd(i,zc),e.distanceTo(zc)}var kr=class i extends qc{static checkBounds(t,e,n){let s,r;n===0?(s=t.position.x,r=e.position.x):n===1?(s=t.position.y,r=e.position.y):n===2&&(s=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=s+o;return r-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let s=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=s}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let s=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=s}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let s=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=s}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let s=e.indexOf(n.body);s!==-1&&e.splice(s,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let s=this.axisList,r=s.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=s[a];for(l=a+1;l<r;l++){let h=s[l];if(this.needBroadphaseCollision(c,h)){if(!i.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let s=0;s!==n;s++){let r=t[s];r.aabbNeedsUpdate&&r.updateAABB()}e===0?i.insertionSortX(t):e===1?i.insertionSortY(t):e===2&&i.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,s=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let g=a[p],v=g.position.x;t+=v,e+=v*v;let m=g.position.y;n+=m,s+=m*m;let x=g.position.z;r+=x,o+=x*x}let h=e-t*t*c,f=s-n*n*c,d=o-r*r*c;h>f?h>d?this.axisIndex=0:this.axisIndex=2:f>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let s=this.axisIndex,r="x";s===1&&(r="y"),s===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},Xc=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},td=class i{constructor(t,e,n){n===void 0&&(n={}),n=Xc.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};td.idCounter=0;var Yc=class{constructor(){this.spatial=new C,this.rotational=new C}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},oa=class i{constructor(t,e,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Yc,this.jacobianElementB=new Yc,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let s=e,r=t,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(t,e,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-s*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,h=s.invMassSolve;return r.scale(c,Tm),a.scale(h,Am),n.invInertiaWorldSolve.vmult(o,Rm),s.invInertiaWorldSolve.vmult(l,Cm),t.multiplyVectors(Tm,Rm)+e.multiplyVectors(Am,Cm)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,kc),c+=kc.dot(t.rotational),l.vmult(e.rotational,kc),c+=kc.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=Yb;s.vlambda.addScaledVector(s.invMassSolve*t,e.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(e.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};oa.idCounter=0;var Tm=new C,Am=new C,Rm=new C,Cm=new C,kc=new C,Yb=new C,ed=class extends oa{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new C,this.rj=new C,this.ni=new C}computeB(t){let e=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=Zb,c=$b,h=s.velocity,f=s.angularVelocity;s.force,s.torque;let d=r.velocity,p=r.angularVelocity;r.force,r.torque;let g=Jb,v=this.jacobianElementA,m=this.jacobianElementB,x=this.ni;o.cross(x,l),a.cross(x,c),x.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(x),m.rotational.copy(c),g.copy(r.position),g.vadd(a,g),g.vsub(s.position,g),g.vsub(o,g);let y=x.dot(g),w=this.restitution+1,b=w*d.dot(x)-w*h.dot(x)+p.dot(c)-f.dot(l),A=this.computeGiMf();return-y*e-b*n-t*A}getImpactVelocityAlongNormal(){let t=Kb,e=jb,n=Qb,s=tw,r=ew;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(s,e),t.vsub(e,r),this.ni.dot(r)}},Zb=new C,$b=new C,Jb=new C,Kb=new C,jb=new C,Qb=new C,tw=new C,ew=new C;var YR=new C,ZR=new C;var $R=new C,JR=new C;new C;new C;var KR=new C,jR=new C;var QR=new C,t2=new C,Zc=class extends oa{constructor(t,e,n){super(t,e,-n,n),this.ri=new C,this.rj=new C,this.t=new C}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=nw,o=iw,a=this.t;n.cross(a,r),s.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),f=this.computeGiMf();return-h*e-t*f}},nw=new C,iw=new C,oi=class i{constructor(t,e,n){n=Xc.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};oi.idCounter=0;var ai=class i{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=i.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};ai.idCounter=0;var e2=new C,n2=new C,i2=new C,s2=new C,r2=new C,o2=new C,a2=new C,l2=new C,c2=new C,h2=new C,u2=new C;var d2=new C,f2=new C;new C;new C;new C;var p2=new C,m2=new C,g2=new C;new Xn;new C;var x2=new C,v2=new C,y2=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],_2=new C;var M2=new C,b2=new C,w2=new C;var S2=new C,E2=new C,T2=new C,A2=new C;var R2=new C,C2=new C,P2=new C;var I2=new C,N2=new C;var L2=new C,F2=new C,B2=new C,D2=new C,U2=new C,O2=new C,z2=new C;var Hr=class extends kt{constructor(){super({type:kt.types.PLANE}),this.worldNormal=new C,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new C),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,s){Hi.set(0,0,1),e.vmult(Hi,Hi);let r=Number.MAX_VALUE;n.set(-r,-r,-r),s.set(r,r,r),Hi.x===1?s.x=t.x:Hi.x===-1&&(n.x=t.x),Hi.y===1?s.y=t.y:Hi.y===-1&&(n.y=t.y),Hi.z===1?s.z=t.z:Hi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Hi=new C;var k2=new C,H2=new C,V2=new C,G2=new C,W2=new C,q2=new C,X2=new C,Y2=new C,Z2=new C;var $2=new C,J2=new On;var K2=new C,j2=new On,Q2=new C,tC=new C,eC=new C,nC=new C,iC=new C,sC=new C,rC=new C,oC=new On,aC=new C,lC=new Ce,cC=new On,nd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},id=class extends nd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,f,d,p,g,v,m;if(a!==0)for(let b=0;b!==c;b++)l[b].updateSolveMassProperties();let x=rw,y=ow,w=sw;x.length=a,y.length=a,w.length=a;for(let b=0;b!==a;b++){let A=o[b];w[b]=0,y[b]=A.computeB(h),x[b]=1/A.computeC()}if(a!==0){for(let T=0;T!==c;T++){let M=l[T],E=M.vlambda,F=M.wlambda;E.set(0,0,0),F.set(0,0,0)}for(n=0;n!==s;n++){g=0;for(let T=0;T!==a;T++){let M=o[T];f=y[T],d=x[T],m=w[T],v=M.computeGWlambda(),p=d*(f-v-M.eps*m),m+p<M.minForce?p=M.minForce-m:m+p>M.maxForce&&(p=M.maxForce-m),w[T]+=p,g+=p>0?p:-p,M.addToWlambda(p)}if(g*g<r)break}for(let T=0;T!==c;T++){let M=l[T],E=M.velocity,F=M.angularVelocity;M.vlambda.vmul(M.linearFactor,M.vlambda),E.vadd(M.vlambda,E),M.wlambda.vmul(M.angularFactor,M.wlambda),F.vadd(M.wlambda,F)}let b=o.length,A=1/h;for(;b--;)o[b].multiplier=w[b]*A}return n}},sw=[],rw=[],ow=[];var hC=ne.STATIC;var sd=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},rd=class extends sd{constructor(){super(...arguments),this.type=C}constructObject(){return new C}},Ue={sphereSphere:kt.types.SPHERE,spherePlane:kt.types.SPHERE|kt.types.PLANE,boxBox:kt.types.BOX|kt.types.BOX,sphereBox:kt.types.SPHERE|kt.types.BOX,planeBox:kt.types.PLANE|kt.types.BOX,convexConvex:kt.types.CONVEXPOLYHEDRON,sphereConvex:kt.types.SPHERE|kt.types.CONVEXPOLYHEDRON,planeConvex:kt.types.PLANE|kt.types.CONVEXPOLYHEDRON,boxConvex:kt.types.BOX|kt.types.CONVEXPOLYHEDRON,sphereHeightfield:kt.types.SPHERE|kt.types.HEIGHTFIELD,boxHeightfield:kt.types.BOX|kt.types.HEIGHTFIELD,convexHeightfield:kt.types.CONVEXPOLYHEDRON|kt.types.HEIGHTFIELD,sphereParticle:kt.types.PARTICLE|kt.types.SPHERE,planeParticle:kt.types.PLANE|kt.types.PARTICLE,boxParticle:kt.types.BOX|kt.types.PARTICLE,convexParticle:kt.types.PARTICLE|kt.types.CONVEXPOLYHEDRON,cylinderCylinder:kt.types.CYLINDER,sphereCylinder:kt.types.SPHERE|kt.types.CYLINDER,planeCylinder:kt.types.PLANE|kt.types.CYLINDER,boxCylinder:kt.types.BOX|kt.types.CYLINDER,convexCylinder:kt.types.CONVEXPOLYHEDRON|kt.types.CYLINDER,heightfieldCylinder:kt.types.HEIGHTFIELD|kt.types.CYLINDER,particleCylinder:kt.types.PARTICLE|kt.types.CYLINDER,sphereTrimesh:kt.types.SPHERE|kt.types.TRIMESH,planeTrimesh:kt.types.PLANE|kt.types.TRIMESH},od=class{get[Ue.sphereSphere](){return this.sphereSphere}get[Ue.spherePlane](){return this.spherePlane}get[Ue.boxBox](){return this.boxBox}get[Ue.sphereBox](){return this.sphereBox}get[Ue.planeBox](){return this.planeBox}get[Ue.convexConvex](){return this.convexConvex}get[Ue.sphereConvex](){return this.sphereConvex}get[Ue.planeConvex](){return this.planeConvex}get[Ue.boxConvex](){return this.boxConvex}get[Ue.sphereHeightfield](){return this.sphereHeightfield}get[Ue.boxHeightfield](){return this.boxHeightfield}get[Ue.convexHeightfield](){return this.convexHeightfield}get[Ue.sphereParticle](){return this.sphereParticle}get[Ue.planeParticle](){return this.planeParticle}get[Ue.boxParticle](){return this.boxParticle}get[Ue.convexParticle](){return this.convexParticle}get[Ue.cylinderCylinder](){return this.convexConvex}get[Ue.sphereCylinder](){return this.sphereConvex}get[Ue.planeCylinder](){return this.planeConvex}get[Ue.boxCylinder](){return this.boxConvex}get[Ue.convexCylinder](){return this.convexConvex}get[Ue.heightfieldCylinder](){return this.heightfieldCylinder}get[Ue.particleCylinder](){return this.particleCylinder}get[Ue.sphereTrimesh](){return this.sphereTrimesh}get[Ue.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new rd,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new ed(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=s.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(t,e){let n=t.bi,s=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,f=o.material||s.material;if(h&&f&&h.friction>=0&&f.friction>=0&&(c=h.friction*f.friction),c>0){let d=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+s.invMass;p>0&&(p=1/p);let g=this.frictionEquationPool,v=g.length?g.pop():new Zc(n,s,d*p),m=g.length?g.pop():new Zc(n,s,d*p);return v.bi=m.bi=n,v.bj=m.bj=s,v.minForce=m.minForce=-d*p,v.maxForce=m.maxForce=d*p,v.ri.copy(t.ri),v.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=m.enabled=t.enabled,e.push(v,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];Hs.setZero(),Ur.setZero(),Or.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Hs.vadd(e.ni,Hs),Ur.vadd(e.ri,Ur),Or.vadd(e.rj,Or)):(Hs.vsub(e.ni,Hs),Ur.vadd(e.rj,Ur),Or.vadd(e.ri,Or));let o=1/t;Ur.scale(o,n.ri),Or.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),Hs.normalize(),Hs.tangents(n.t,s.t)}getContacts(t,e,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let l=cw,c=hw,h=aw,f=lw;for(let d=0,p=t.length;d!==p;d++){let g=t[d],v=e[d],m=null;g.material&&v.material&&(m=n.getContactMaterial(g.material,v.material)||null);let x=g.type&ne.KINEMATIC&&v.type&ne.STATIC||g.type&ne.STATIC&&v.type&ne.KINEMATIC||g.type&ne.KINEMATIC&&v.type&ne.KINEMATIC;for(let y=0;y<g.shapes.length;y++){g.quaternion.mult(g.shapeOrientations[y],l),g.quaternion.vmult(g.shapeOffsets[y],h),h.vadd(g.position,h);let w=g.shapes[y];for(let b=0;b<v.shapes.length;b++){v.quaternion.mult(v.shapeOrientations[b],c),v.quaternion.vmult(v.shapeOffsets[b],f),f.vadd(v.position,f);let A=v.shapes[b];if(!(w.collisionFilterMask&A.collisionFilterGroup&&A.collisionFilterMask&w.collisionFilterGroup)||h.distanceTo(f)>w.boundingSphereRadius+A.boundingSphereRadius)continue;let T=null;w.material&&A.material&&(T=n.getContactMaterial(w.material,A.material)||null),this.currentContactMaterial=T||m||n.defaultContactMaterial;let M=w.type|A.type,E=this[M];if(E){let F=!1;w.type<A.type?F=E.call(this,w,A,h,f,l,c,g,v,w,A,x):F=E.call(this,A,w,f,h,c,l,v,g,w,A,x),F&&x&&(n.shapeOverlapKeeper.set(w.id,A.id),n.bodyOverlapKeeper.set(g.id,v.id))}}}}}sphereSphere(t,e,n,s,r,o,a,l,c,h,f){if(f)return n.distanceSquared(s)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,l,t,e,c,h);s.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(s,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,s,r,o,a,l,c,h,f){let d=this.createContactEquation(a,l,t,e,c,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(s,Hc),d.ni.scale(d.ni.dot(Hc),Pm),Hc.vsub(Pm,d.rj),-Hc.dot(d.ni)<=t.radius){if(f)return!0;let p=d.ri,g=d.rj;p.vadd(n,p),p.vsub(a.position,p),g.vadd(s,g),g.vsub(l.position,g),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,f)}sphereBox(t,e,n,s,r,o,a,l,c,h,f){let d=this.v3pool,p=Dw;n.vsub(s,Vc),e.getSideNormals(p,o);let g=t.radius,v=!1,m=Ow,x=zw,y=kw,w=null,b=0,A=0,T=0,M=null;for(let U=0,q=p.length;U!==q&&v===!1;U++){let J=Lw;J.copy(p[U]);let W=J.length();J.normalize();let Z=Vc.dot(J);if(Z<W+g&&Z>0){let j=Fw,rt=Bw;j.copy(p[(U+1)%3]),rt.copy(p[(U+2)%3]);let yt=j.length(),$=rt.length();j.normalize(),rt.normalize();let dt=Vc.dot(j),bt=Vc.dot(rt);if(dt<yt&&dt>-yt&&bt<$&&bt>-$){let Ft=Math.abs(Z-W-g);if((M===null||Ft<M)&&(M=Ft,A=dt,T=bt,w=W,m.copy(J),x.copy(j),y.copy(rt),b++,f))return!0}}}if(b){v=!0;let U=this.createContactEquation(a,l,t,e,c,h);m.scale(-g,U.ri),U.ni.copy(m),U.ni.negate(U.ni),m.scale(w,m),x.scale(A,x),m.vadd(x,m),y.scale(T,y),m.vadd(y,U.rj),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),U.rj.vadd(s,U.rj),U.rj.vsub(l.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}let E=d.get(),F=Uw;for(let U=0;U!==2&&!v;U++)for(let q=0;q!==2&&!v;q++)for(let J=0;J!==2&&!v;J++)if(E.set(0,0,0),U?E.vadd(p[0],E):E.vsub(p[0],E),q?E.vadd(p[1],E):E.vsub(p[1],E),J?E.vadd(p[2],E):E.vsub(p[2],E),s.vadd(E,F),F.vsub(n,F),F.lengthSquared()<g*g){if(f)return!0;v=!0;let W=this.createContactEquation(a,l,t,e,c,h);W.ri.copy(F),W.ri.normalize(),W.ni.copy(W.ri),W.ri.scale(g,W.ri),W.rj.copy(E),W.ri.vadd(n,W.ri),W.ri.vsub(a.position,W.ri),W.rj.vadd(s,W.rj),W.rj.vsub(l.position,W.rj),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}d.release(E),E=null;let I=d.get(),B=d.get(),H=d.get(),O=d.get(),P=d.get(),D=p.length;for(let U=0;U!==D&&!v;U++)for(let q=0;q!==D&&!v;q++)if(U%3!==q%3){p[q].cross(p[U],I),I.normalize(),p[U].vadd(p[q],B),H.copy(n),H.vsub(B,H),H.vsub(s,H);let J=H.dot(I);I.scale(J,O);let W=0;for(;W===U%3||W===q%3;)W++;P.copy(n),P.vsub(O,P),P.vsub(B,P),P.vsub(s,P);let Z=Math.abs(J),j=P.length();if(Z<p[W].length()&&j<g){if(f)return!0;v=!0;let rt=this.createContactEquation(a,l,t,e,c,h);B.vadd(O,rt.rj),rt.rj.copy(rt.rj),P.negate(rt.ni),rt.ni.normalize(),rt.ri.copy(rt.rj),rt.ri.vadd(s,rt.ri),rt.ri.vsub(n,rt.ri),rt.ri.normalize(),rt.ri.scale(g,rt.ri),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),rt.rj.vadd(s,rt.rj),rt.rj.vsub(l.position,rt.rj),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult)}}d.release(I,B,H,O,P)}planeBox(t,e,n,s,r,o,a,l,c,h,f){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,f)}convexConvex(t,e,n,s,r,o,a,l,c,h,f,d,p){let g=e1;if(!(n.distanceTo(s)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,s,o,g,d,p)){let v=[],m=n1;t.clipAgainstHull(n,r,e,s,o,g,-100,100,v);let x=0;for(let y=0;y!==v.length;y++){if(f)return!0;let w=this.createContactEquation(a,l,t,e,c,h),b=w.ri,A=w.rj;g.negate(w.ni),v[y].normal.negate(m),m.scale(v[y].depth,m),v[y].point.vadd(m,b),A.copy(v[y].point),b.vsub(n,b),A.vsub(s,A),b.vadd(n,b),b.vsub(a.position,b),A.vadd(s,A),A.vsub(l.position,A),this.result.push(w),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(w,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(t,e,n,s,r,o,a,l,c,h,f){let d=this.v3pool;n.vsub(s,Hw);let p=e.faceNormals,g=e.faces,v=e.vertices,m=t.radius,x=!1;for(let y=0;y!==v.length;y++){let w=v[y],b=qw;o.vmult(w,b),s.vadd(b,b);let A=Ww;if(b.vsub(n,A),A.lengthSquared()<m*m){if(f)return!0;x=!0;let T=this.createContactEquation(a,l,t,e,c,h);T.ri.copy(A),T.ri.normalize(),T.ni.copy(T.ri),T.ri.scale(m,T.ri),b.vsub(s,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(a.position,T.ri),T.rj.vadd(s,T.rj),T.rj.vsub(l.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);return}}for(let y=0,w=g.length;y!==w&&x===!1;y++){let b=p[y],A=g[y],T=Xw;o.vmult(b,T);let M=Yw;o.vmult(v[A[0]],M),M.vadd(s,M);let E=Zw;T.scale(-m,E),n.vadd(E,E);let F=$w;E.vsub(M,F);let I=F.dot(T),B=Jw;if(n.vsub(M,B),I<0&&B.dot(T)>0){let H=[];for(let O=0,P=A.length;O!==P;O++){let D=d.get();o.vmult(v[A[O]],D),s.vadd(D,D),H.push(D)}if(Nw(H,T,n)){if(f)return!0;x=!0;let O=this.createContactEquation(a,l,t,e,c,h);T.scale(-m,O.ri),T.negate(O.ni);let P=d.get();T.scale(-I,P);let D=d.get();T.scale(-m,D),n.vsub(s,O.rj),O.rj.vadd(D,O.rj),O.rj.vadd(P,O.rj),O.rj.vadd(s,O.rj),O.rj.vsub(l.position,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),d.release(P),d.release(D),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult);for(let U=0,q=H.length;U!==q;U++)d.release(H[U]);return}else for(let O=0;O!==A.length;O++){let P=d.get(),D=d.get();o.vmult(v[A[(O+1)%A.length]],P),o.vmult(v[A[(O+2)%A.length]],D),s.vadd(P,P),s.vadd(D,D);let U=Vw;D.vsub(P,U);let q=Gw;U.unit(q);let J=d.get(),W=d.get();n.vsub(P,W);let Z=W.dot(q);q.scale(Z,J),J.vadd(P,J);let j=d.get();if(J.vsub(n,j),Z>0&&Z*Z<U.lengthSquared()&&j.lengthSquared()<m*m){if(f)return!0;let rt=this.createContactEquation(a,l,t,e,c,h);J.vsub(s,rt.rj),J.vsub(n,rt.ni),rt.ni.normalize(),rt.ni.scale(m,rt.ri),rt.rj.vadd(s,rt.rj),rt.rj.vsub(l.position,rt.rj),rt.ri.vadd(n,rt.ri),rt.ri.vsub(a.position,rt.ri),this.result.push(rt),this.createFrictionEquationsFromContact(rt,this.frictionResult);for(let yt=0,$=H.length;yt!==$;yt++)d.release(H[yt]);d.release(P),d.release(D),d.release(J),d.release(j),d.release(W);return}d.release(P),d.release(D),d.release(J),d.release(j),d.release(W)}for(let O=0,P=H.length;O!==P;O++)d.release(H[O])}}}planeConvex(t,e,n,s,r,o,a,l,c,h,f){let d=Kw,p=jw;p.set(0,0,1),r.vmult(p,p);let g=0,v=Qw;for(let m=0;m!==e.vertices.length;m++)if(d.copy(e.vertices[m]),o.vmult(d,d),s.vadd(d,d),d.vsub(n,v),p.dot(v)<=0){if(f)return!0;let y=this.createContactEquation(a,l,t,e,c,h),w=t1;p.scale(p.dot(v),w),d.vsub(w,w),w.vsub(n,y.ri),y.ni.copy(p),d.vsub(s,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(s,y.rj),y.rj.vsub(l.position,y.rj),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,f)}sphereHeightfield(t,e,n,s,r,o,a,l,c,h,f){let d=e.data,p=t.radius,g=e.elementSize,v=p1,m=f1;Ce.pointToLocalFrame(s,o,n,m);let x=Math.floor((m.x-p)/g)-1,y=Math.ceil((m.x+p)/g)+1,w=Math.floor((m.y-p)/g)-1,b=Math.ceil((m.y+p)/g)+1;if(y<0||b<0||x>d.length||w>d[0].length)return;x<0&&(x=0),y<0&&(y=0),w<0&&(w=0),b<0&&(b=0),x>=d.length&&(x=d.length-1),y>=d.length&&(y=d.length-1),b>=d[0].length&&(b=d[0].length-1),w>=d[0].length&&(w=d[0].length-1);let A=[];e.getRectMinMax(x,w,y,b,A);let T=A[0],M=A[1];if(m.z-p>M||m.z+p<T)return;let E=this.result;for(let F=x;F<y;F++)for(let I=w;I<b;I++){let B=E.length,H=!1;if(e.getConvexTrianglePillar(F,I,!1),Ce.pointToWorldFrame(s,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(H=this.sphereConvex(t,e.pillarConvex,n,v,r,o,a,l,t,e,f)),f&&H||(e.getConvexTrianglePillar(F,I,!0),Ce.pointToWorldFrame(s,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(H=this.sphereConvex(t,e.pillarConvex,n,v,r,o,a,l,t,e,f)),f&&H))return!0;if(E.length-B>2)return}}boxHeightfield(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,f)}convexHeightfield(t,e,n,s,r,o,a,l,c,h,f){let d=e.data,p=e.elementSize,g=t.boundingSphereRadius,v=u1,m=d1,x=h1;Ce.pointToLocalFrame(s,o,n,x);let y=Math.floor((x.x-g)/p)-1,w=Math.ceil((x.x+g)/p)+1,b=Math.floor((x.y-g)/p)-1,A=Math.ceil((x.y+g)/p)+1;if(w<0||A<0||y>d.length||b>d[0].length)return;y<0&&(y=0),w<0&&(w=0),b<0&&(b=0),A<0&&(A=0),y>=d.length&&(y=d.length-1),w>=d.length&&(w=d.length-1),A>=d[0].length&&(A=d[0].length-1),b>=d[0].length&&(b=d[0].length-1);let T=[];e.getRectMinMax(y,b,w,A,T);let M=T[0],E=T[1];if(!(x.z-g>E||x.z+g<M))for(let F=y;F<w;F++)for(let I=b;I<A;I++){let B=!1;if(e.getConvexTrianglePillar(F,I,!1),Ce.pointToWorldFrame(s,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.convexConvex(t,e.pillarConvex,n,v,r,o,a,l,null,null,f,m,null)),f&&B||(e.getConvexTrianglePillar(F,I,!0),Ce.pointToWorldFrame(s,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.convexConvex(t,e.pillarConvex,n,v,r,o,a,l,null,null,f,m,null)),f&&B))return!0}}sphereParticle(t,e,n,s,r,o,a,l,c,h,f){let d=o1;if(d.set(0,0,1),s.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(f)return!0;let g=this.createContactEquation(l,a,e,t,c,h);d.normalize(),g.rj.copy(d),g.rj.scale(t.radius,g.rj),g.ni.copy(d),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,s,r,o,a,l,c,h,f){let d=i1;d.set(0,0,1),a.quaternion.vmult(d,d);let p=s1;if(s.vsub(a.position,p),d.dot(p)<=0){if(f)return!0;let v=this.createContactEquation(l,a,e,t,c,h);v.ni.copy(d),v.ni.negate(v.ni),v.ri.set(0,0,0);let m=r1;d.scale(d.dot(s),m),s.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,f)}convexParticle(t,e,n,s,r,o,a,l,c,h,f){let d=-1,p=l1,g=c1,v=null,m=a1;if(m.copy(s),m.vsub(n,m),r.conjugate(Im),Im.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let x=0,y=t.faces.length;x!==y;x++){let w=[t.worldVertices[t.faces[x][0]]],b=t.worldFaceNormals[x];s.vsub(w[0],Nm);let A=-b.dot(Nm);if(v===null||Math.abs(A)<Math.abs(v)){if(f)return!0;v=A,d=x,p.copy(b)}}if(d!==-1){let x=this.createContactEquation(l,a,e,t,c,h);p.scale(v,g),g.vadd(s,g),g.vsub(n,g),x.rj.copy(g),p.negate(x.ni),x.ri.set(0,0,0);let y=x.ri,w=x.rj;y.vadd(s,y),y.vsub(l.position,y),w.vadd(n,w),w.vsub(a.position,w),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,s,r,o,a,l,c,h,f){return this.convexHeightfield(e,t,s,n,o,r,l,a,c,h,f)}particleCylinder(t,e,n,s,r,o,a,l,c,h,f){return this.convexParticle(e,t,s,n,o,r,l,a,c,h,f)}sphereTrimesh(t,e,n,s,r,o,a,l,c,h,f){let d=vw,p=yw,g=_w,v=Mw,m=bw,x=ww,y=Aw,w=xw,b=mw,A=Rw;Ce.pointToLocalFrame(s,o,n,m);let T=t.radius;y.lowerBound.set(m.x-T,m.y-T,m.z-T),y.upperBound.set(m.x+T,m.y+T,m.z+T),e.getTrianglesInAABB(y,A);let M=gw,E=t.radius*t.radius;for(let O=0;O<A.length;O++)for(let P=0;P<3;P++)if(e.getVertex(e.indices[A[O]*3+P],M),M.vsub(m,b),b.lengthSquared()<=E){if(w.copy(M),Ce.pointToWorldFrame(s,o,w,M),M.vsub(n,b),f)return!0;let D=this.createContactEquation(a,l,t,e,c,h);D.ni.copy(b),D.ni.normalize(),D.ri.copy(D.ni),D.ri.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.copy(M),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}for(let O=0;O<A.length;O++)for(let P=0;P<3;P++){e.getVertex(e.indices[A[O]*3+P],d),e.getVertex(e.indices[A[O]*3+(P+1)%3],p),p.vsub(d,g),m.vsub(p,x);let D=x.dot(g);m.vsub(d,x);let U=x.dot(g);if(U>0&&D<0&&(m.vsub(d,x),v.copy(g),v.normalize(),U=x.dot(v),v.scale(U,x),x.vadd(d,x),x.distanceTo(m)<t.radius)){if(f)return!0;let J=this.createContactEquation(a,l,t,e,c,h);x.vsub(m,J.ni),J.ni.normalize(),J.ni.scale(t.radius,J.ri),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),Ce.pointToWorldFrame(s,o,x,x),x.vsub(l.position,J.rj),Ce.vectorToWorldFrame(o,J.ni,J.ni),Ce.vectorToWorldFrame(o,J.ri,J.ri),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}}let F=Sw,I=Ew,B=Tw,H=pw;for(let O=0,P=A.length;O!==P;O++){e.getTriangleVertices(A[O],F,I,B),e.getNormal(A[O],H),m.vsub(F,x);let D=x.dot(H);if(H.scale(D,x),m.vsub(x,x),D=x.distanceTo(m),Xn.pointInTriangle(x,F,I,B)&&D<t.radius){if(f)return!0;let U=this.createContactEquation(a,l,t,e,c,h);x.vsub(m,U.ni),U.ni.normalize(),U.ni.scale(t.radius,U.ri),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),Ce.pointToWorldFrame(s,o,x,x),x.vsub(l.position,U.rj),Ce.vectorToWorldFrame(o,U.ni,U.ni),Ce.vectorToWorldFrame(o,U.ri,U.ri),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}}A.length=0}planeTrimesh(t,e,n,s,r,o,a,l,c,h,f){let d=new C,p=uw;p.set(0,0,1),r.vmult(p,p);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,d);let v=new C;v.copy(d),Ce.pointToWorldFrame(s,o,v,d);let m=dw;if(d.vsub(n,m),p.dot(m)<=0){if(f)return!0;let y=this.createContactEquation(a,l,t,e,c,h);y.ni.copy(p);let w=fw;p.scale(m.dot(p),w),d.vsub(w,w),y.ri.copy(w),y.ri.vsub(a.position,y.ri),y.rj.copy(d),y.rj.vsub(l.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},Hs=new C,Ur=new C,Or=new C,aw=new C,lw=new C,cw=new hn,hw=new hn,uw=new C,dw=new C,fw=new C,pw=new C,mw=new C;new C;var gw=new C,xw=new C,vw=new C,yw=new C,_w=new C,Mw=new C,bw=new C,ww=new C,Sw=new C,Ew=new C,Tw=new C,Aw=new On,Rw=[],Hc=new C,Pm=new C,Cw=new C,Pw=new C,Iw=new C;function Nw(i,t,e){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=Cw;i[(r+1)%s].vsub(o,a);let l=Pw;a.cross(t,l);let c=Iw;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Vc=new C,Lw=new C,Fw=new C,Bw=new C,Dw=[new C,new C,new C,new C,new C,new C],Uw=new C,Ow=new C,zw=new C,kw=new C,Hw=new C,Vw=new C,Gw=new C,Ww=new C,qw=new C,Xw=new C,Yw=new C,Zw=new C,$w=new C,Jw=new C;new C;new C;var Kw=new C,jw=new C,Qw=new C,t1=new C,e1=new C,n1=new C,i1=new C,s1=new C,r1=new C,o1=new C,Im=new hn,a1=new C;new C;var l1=new C,Nm=new C,c1=new C,h1=new C,u1=new C,d1=[0],f1=new C,p1=new C,$c=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>s[a];)a++;c=h===s[a],c||Lm(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=s[l];for(;h>n[a];)a++;c=n[a]===h,c||Lm(e,h)}}};function Lm(i,t){i.push((t&4294901760)>>16,t&65535)}var Ju=(i,t)=>i<t?`${i}-${t}`:`${t}-${i}`,ad=class{constructor(){this.data={keys:[]}}get(t,e){let n=Ju(t,e);return this.data[n]}set(t,e,n){let s=Ju(t,e);this.get(t,e)||this.data.keys.push(s),this.data[s]=n}delete(t,e){let n=Ju(t,e),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Vr=class extends Wc{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new C,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new C,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Qu,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new id,this.constraints=[],this.narrowphase=new od(this),this.collisionMatrix=new Gc,this.collisionMatrixPrevious=new Gc,this.bodyOverlapKeeper=new $c,this.shapeOverlapKeeper=new $c,this.contactmaterials=[],this.contactMaterialTable=new ad,this.defaultMaterial=new ai("default"),this.defaultContactMaterial=new oi(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof zr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,s){return n===void 0&&(n={}),n.mode=Xn.ALL,n.from=t,n.to=e,n.callback=s,Ku.intersectWorld(this,n)}raycastAny(t,e,n,s){return n===void 0&&(n={}),n.mode=Xn.ANY,n.from=t,n.to=e,n.result=s,Ku.intersectWorld(this,n)}raycastClosest(t,e,n,s){return n===void 0&&(n={}),n.mode=Xn.CLOSEST,n.from=t,n.to=e,n.result=s,Ku.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ne&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,s=n.indexOf(t);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let s=e[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=en.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let s=n-this.lastCallTime;this.step(t,s,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let s=en.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(en.now()-s>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=y1,s=_1,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,f=ne.DYNAMIC,d=-1/0,p=this.constraints,g=v1;l.length();let v=l.x,m=l.y,x=l.z,y=0;for(c&&(d=en.now()),y=0;y!==r;y++){let O=o[y];if(O.type===f){let P=O.force,D=O.mass;P.x+=D*v,P.y+=D*m,P.z+=D*x}}for(let O=0,P=this.subsystems.length;O!==P;O++)this.subsystems[O].update();c&&(d=en.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(h.broadphase=en.now()-d);let w=p.length;for(y=0;y!==w;y++){let O=p[y];if(!O.collideConnected)for(let P=n.length-1;P>=0;P-=1)(O.bodyA===n[P]&&O.bodyB===s[P]||O.bodyB===n[P]&&O.bodyA===s[P])&&(n.splice(P,1),s.splice(P,1))}this.collisionMatrixTick(),c&&(d=en.now());let b=x1,A=e.length;for(y=0;y!==A;y++)b.push(e[y]);e.length=0;let T=this.frictionEquations.length;for(y=0;y!==T;y++)g.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,e,b,this.frictionEquations,g),c&&(h.narrowphase=en.now()-d),c&&(d=en.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);let M=e.length;for(let O=0;O!==M;O++){let P=e[O],D=P.bi,U=P.bj,q=P.si,J=P.sj,W;if(D.material&&U.material?W=this.getContactMaterial(D.material,U.material)||this.defaultContactMaterial:W=this.defaultContactMaterial,W.friction,D.material&&U.material&&(D.material.friction>=0&&U.material.friction>=0&&D.material.friction*U.material.friction,D.material.restitution>=0&&U.material.restitution>=0&&(P.restitution=D.material.restitution*U.material.restitution)),a.addEquation(P),D.allowSleep&&D.type===ne.DYNAMIC&&D.sleepState===ne.SLEEPING&&U.sleepState===ne.AWAKE&&U.type!==ne.STATIC){let Z=U.velocity.lengthSquared()+U.angularVelocity.lengthSquared(),j=U.sleepSpeedLimit**2;Z>=j*2&&(D.wakeUpAfterNarrowphase=!0)}if(U.allowSleep&&U.type===ne.DYNAMIC&&U.sleepState===ne.SLEEPING&&D.sleepState===ne.AWAKE&&D.type!==ne.STATIC){let Z=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),j=D.sleepSpeedLimit**2;Z>=j*2&&(U.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(D,U,!0),this.collisionMatrixPrevious.get(D,U)||(ia.body=U,ia.contact=P,D.dispatchEvent(ia),ia.body=D,U.dispatchEvent(ia)),this.bodyOverlapKeeper.set(D.id,U.id),this.shapeOverlapKeeper.set(q.id,J.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=en.now()-d,d=en.now()),y=0;y!==r;y++){let O=o[y];O.wakeUpAfterNarrowphase&&(O.wakeUp(),O.wakeUpAfterNarrowphase=!1)}for(w=p.length,y=0;y!==w;y++){let O=p[y];O.update();for(let P=0,D=O.equations.length;P!==D;P++){let U=O.equations[P];a.addEquation(U)}}a.solve(t,this),c&&(h.solve=en.now()-d),a.removeAllEquations();let E=Math.pow;for(y=0;y!==r;y++){let O=o[y];if(O.type&f){let P=E(1-O.linearDamping,t),D=O.velocity;D.scale(P,D);let U=O.angularVelocity;if(U){let q=E(1-O.angularDamping,t);U.scale(q,U)}}}this.dispatchEvent(g1),c&&(d=en.now());let I=this.stepnumber%(this.quatNormalizeSkip+1)===0,B=this.quatNormalizeFast;for(y=0;y!==r;y++)o[y].integrate(t,I,B);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=en.now()-d),this.stepnumber+=1,this.dispatchEvent(m1);let H=!0;if(this.allowSleep)for(H=!1,y=0;y!==r;y++){let O=o[y];O.sleepTick(this.time),O.sleepState!==ne.SLEEPING&&(H=!0)}this.hasActiveBodies=H}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Vi,Gi),t){for(let r=0,o=Vi.length;r<o;r+=2)sa.bodyA=this.getBodyById(Vi[r]),sa.bodyB=this.getBodyById(Vi[r+1]),this.dispatchEvent(sa);sa.bodyA=sa.bodyB=null}if(e){for(let r=0,o=Gi.length;r<o;r+=2)ra.bodyA=this.getBodyById(Gi[r]),ra.bodyB=this.getBodyById(Gi[r+1]),this.dispatchEvent(ra);ra.bodyA=ra.bodyB=null}Vi.length=Gi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(Vi,Gi),n){for(let r=0,o=Vi.length;r<o;r+=2){let a=this.getShapeById(Vi[r]),l=this.getShapeById(Vi[r+1]);Wi.shapeA=a,Wi.shapeB=l,a&&(Wi.bodyA=a.body),l&&(Wi.bodyB=l.body),this.dispatchEvent(Wi)}Wi.bodyA=Wi.bodyB=Wi.shapeA=Wi.shapeB=null}if(s){for(let r=0,o=Gi.length;r<o;r+=2){let a=this.getShapeById(Gi[r]),l=this.getShapeById(Gi[r+1]);qi.shapeA=a,qi.shapeB=l,a&&(qi.bodyA=a.body),l&&(qi.bodyB=l.body),this.dispatchEvent(qi)}qi.bodyA=qi.bodyB=qi.shapeA=qi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let s=t[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new On;var Ku=new Xn,en=globalThis.performance||{};if(!en.now){let i=Date.now();en.timing&&en.timing.navigationStart&&(i=en.timing.navigationStart),en.now=()=>Date.now()-i}new C;var m1={type:"postStep"},g1={type:"preStep"},ia={type:ne.COLLIDE_EVENT_NAME,body:null,contact:null},x1=[],v1=[],y1=[],_1=[],Vi=[],Gi=[],sa={type:"beginContact",bodyA:null,bodyB:null},ra={type:"endContact",bodyA:null,bodyB:null},Wi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},qi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Xi=40,li=3.05,Gs=.2286,Jc=.24,Ws=[{name:"Layup",d:1.6,a:-.5,pts:1},{name:"Free throw",d:4.6,a:0,pts:2},{name:"Left elbow",d:4.9,a:-.42,pts:2},{name:"Right elbow",d:4.9,a:.42,pts:2},{name:"Left wing three",d:6.9,a:-.75,pts:3},{name:"Top of the key three",d:7.1,a:0,pts:3},{name:"Right corner three",d:6.8,a:1.3,pts:3},{name:"Half court",d:14,a:.05,pts:5}],aa=(i,t,e)=>Math.max(t,Math.min(e,i));function ud(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Bn(n);return s.colorSpace=Se,s.anisotropy=4,s}function M1(){return ud(512,300,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#4a2a14"),n.addColorStop(1,"#2e1a0c"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<400;s++)i.fillStyle=`rgba(0,0,0,${Math.random()*.12})`,i.fillRect(0,Math.random()*e,t,1);i.strokeStyle="#d9a64a",i.lineWidth=10,i.strokeRect(10,10,t-20,e-20),i.lineWidth=3,i.strokeRect(26,26,t-52,e-52),i.lineWidth=7,i.strokeRect(t/2-90,e-150,180,120),i.fillStyle="#d9a64a",i.font="italic 600 30px Georgia, serif",i.textAlign="center",i.fillText("Ex Libris",t/2,70)})}function b1(){return ud(1024,1024,(i,t,e)=>{i.clearRect(0,0,t,e);let n=t/16,s=o=>t/2+o*n,r=o=>1.6*n+o*n;i.strokeStyle="rgba(232,186,96,.75)",i.lineWidth=6,i.beginPath(),i.arc(s(0),r(0),6.75*n,Math.PI*.08,Math.PI*.92),i.stroke(),i.strokeRect(s(-2.45),r(-1.6),4.9*n,5.8*n),i.beginPath(),i.arc(s(0),r(4.2),1.8*n,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(s(-8),r(12.4)),i.lineTo(s(8),r(12.4)),i.stroke(),i.beginPath(),i.arc(s(0),r(14.2),1.8*n,Math.PI,Math.PI*2),i.stroke()})}function w1(){return ud(512,1024,(i,t,e)=>{i.fillStyle="#1e1008",i.fillRect(0,0,t,e);let n=7,s=e/n,r=["#5a1d14","#2c3d2a","#6b4a1e","#1f2a3d","#7a2f1c","#3d2a14","#4a3a24","#26322a","#5e3b1c","#2e1f33"];for(let o=0;o<n;o++){let a=6,l=(o+1)*s-14;for(;a<t-10;){let c=12+Math.random()*22,h=s*(.62+Math.random()*.3);i.fillStyle=r[Math.random()*r.length|0],i.fillRect(a,l-h,c,h),i.fillStyle="rgba(220,170,80,.55)",i.fillRect(a+2,l-h+10,c-4,3),i.fillRect(a+2,l-18,c-4,3),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(a+c-3,l-h,3,h),a+=c+(Math.random()<.1?14:1)}i.fillStyle="#4a2c16",i.fillRect(0,l,t,14),i.fillStyle="rgba(255,200,120,.15)",i.fillRect(0,l,t,2)}})}function Vm(i,t){let{woodMat:e,glowTex:n,dotTex:s}=t,r=new Me;r.position.set(Xi,0,0),i.scene.add(r);let o=new et(new $t(16,20),e(new wt(10119742),4,5,0,.45));o.rotation.x=-Math.PI/2,o.position.z=8.4,o.receiveShadow=!0,r.add(o);let a=new et(new $t(16,16),new Bt({map:b1(),transparent:!0,roughness:.5,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,.004,6.4),a.receiveShadow=!0,r.add(a);let l=new et(new $t(16,9),e(new wt(3810324),5,3,Math.PI/2,.85));l.position.set(0,4.5,-1.6),l.receiveShadow=!0,r.add(l);for(let W of[-1,1]){let Z=new et(new $t(20,9),e(new wt(3021840),6,3,Math.PI/2,.85));Z.position.set(W*7,4.5,8.4),Z.rotation.y=-W*Math.PI/2,Z.receiveShadow=!0,r.add(Z)}let c=w1(),h=e(new wt(4860950),.5,2,Math.PI/2);for(let W of[-1,1])for(let Z of[0,1]){let j=W*(2.9+Z*2.4),rt=new et(new ae(2.3,4.6,.5),h);rt.position.set(j,2.3,-1.3),rt.castShadow=rt.receiveShadow=!0,r.add(rt);let yt=new et(new $t(2.05,4.3),new Bt({map:c,roughness:.8}));yt.position.set(j,2.3,-1.04),r.add(yt);for(let $ of[-1,1]){let dt=new Ln(new Sn({map:n,color:16756832,transparent:!0,depthWrite:!1,blending:We,opacity:.6}));dt.position.set(j+$*1.2,3.4,-.95),dt.scale.set(.8,.8,1),r.add(dt)}}let f=new Bt({color:2759698,metalness:.7,roughness:.4}),d=new Bt({color:14263882,metalness:.9,roughness:.28,emissive:3809288}),p=new et(new fe(.07,.09,3.6,16),f);p.position.set(0,1.8,-1.05),p.castShadow=!0,r.add(p);let g=new et(new ae(.12,.12,.65),f);g.position.set(0,3.3,-.72),r.add(g);let v=new et(new ae(1.83,1.07,.05),[f,f,f,f,new Bt({map:M1(),roughness:.5}),f]);v.position.set(0,2.9+.535,-.405),v.castShadow=!0,v.receiveShadow=!0,r.add(v);let m=new et(new Di(Gs,.011,10,40),d);m.rotation.x=Math.PI/2,m.position.set(0,li,0),m.castShadow=!0,r.add(m);let x=new et(new ae(.1,.05,.16),d);x.position.set(0,li-.02,-.3),r.add(x);let y=14,w=Gs,b=.12,A=.42,T=[];for(let W=0;W<y;W++){let Z=W/y*Math.PI*2,j=(W+.5)/y*Math.PI*2,rt=(W+1)/y*Math.PI*2;for(let yt=0;yt<3;yt++){let $=-yt*A/3,dt=-(yt+1)*A/3,bt=w+(b-w)*yt/3,Ft=w+(b-w)*(yt+1)/3,vt=yt%2?j:Z,Ot=yt%2?Z+(rt-Z):j;T.push(Math.cos(vt)*bt,$,Math.sin(vt)*bt,Math.cos(Ot)*Ft,dt,Math.sin(Ot)*Ft),T.push(Math.cos(Ot)*bt,$,Math.sin(Ot)*bt,Math.cos(vt)*Ft,dt,Math.sin(vt)*Ft)}}let M=new Re;M.setAttribute("position",new ye(T,3));let E=new Rs(M,new Mr({color:15918796,transparent:!0,opacity:.85}));E.position.set(0,li,0),r.add(E);let F=new Vr({gravity:new C(0,-9.8,0)});F.allowSleep=!0,F.broadphase=new kr(F);let I=new ai("book"),B=new ai("floor"),H=new ai("rim"),O=new ai("board");F.addContactMaterial(new oi(I,B,{friction:.55,restitution:.08})),F.addContactMaterial(new oi(I,H,{friction:.3,restitution:.2})),F.addContactMaterial(new oi(I,O,{friction:.3,restitution:.3})),F.addContactMaterial(new oi(I,I,{friction:.5,restitution:.05}));let P=(W,Z,j,rt,yt,$)=>{let dt=new ne({mass:0,material:yt||B});return dt.addShape(W),dt.position.set(Z,j,rt),$&&dt.quaternion.copy($),F.addBody(dt),dt},D=new ne({mass:0,material:B});D.addShape(new Hr),D.quaternion.setFromEuler(-Math.PI/2,0,0),F.addBody(D),P(new Mn(new C(.915,.535,.15)),0,2.9+.535,-.38-.15,O),P(new Mn(new C(8,5,.5)),0,5,-1.6),P(new Mn(new C(.5,5,12)),-7.4,5,8),P(new Mn(new C(.5,5,12)),7.4,5,8),P(new Mn(new C(8,5,.5)),0,5,18.9),P(new Mn(new C(.05,.025,.08)),0,li-.02,-.3,H);let U=24,q=2*Math.PI*Gs/U*1.08;for(let W=0;W<U;W++){let Z=(W+.5)/U*Math.PI*2,j=new hn;j.setFromEuler(0,-Z,0),P(new Mn(new C(.011,.011,q/2)),Math.cos(Z)*Gs,li,Math.sin(Z)*Gs,H,j)}let J={R:i,H:r,world:F,mat:I,acc:0,net:E,rim:m,shots:[],ready:null,readyIdx:0,spot:1,score:0,streak:0,best:0,made:0,att:0,cam:{p:new N,t:new N},camFrom:null,camT:1,aim:null,swish:0,flash:0,sparks:null,dotTex:s};return Gm(J,J.spot,J.cam),J}function Gm(i,t,e){let n=Ws[t];e.p.set(Xi+Math.sin(n.a)*n.d,1.62,Math.cos(n.a)*n.d);let s=n.d>10?2.4:2.55;return e.t.set(Xi,s+(n.d<3?.25:0),0),e}function S1(i){let t=Ws[i.spot];return{name:t.name,pts:t.pts,index:i.spot,count:Ws.length}}function Kc(i,t){i.camFrom={p:i.cam.p.clone(),t:i.cam.t.clone()},i.camT=0,i.spot=(t+Ws.length)%Ws.length}function E1(i){let t=[...i.R.books.values()],e=t.length?t[i.readyIdx++%t.length]:null,n=new Me,s=e?e.wv||e.w:.68,r=1,o=e?e.t:.16,a=e?e.spineMat:new Bt({color:5905684,roughness:.6}),l=e?e.coverMat:a,c=new Bt({map:i.R.tex.edge,roughness:.9}),h=new et(new ae(s,r,o),[c,a,c,c,l,a]);return h.castShadow=!0,n.add(h),n.scale.setScalar(Jc),n.userData.half=new C(s/2*Jc,r/2*Jc,o/2*Jc),i.R.scene.add(n),n}function la(i){i.ready||(i.ready=E1(i))}function Wm(i,t,e){la(i),i.aim={x0:t,y0:e,x:t,y:e,hist:[{x:t,y:e,t:performance.now()}]}}function qm(i,t,e){let n=i.aim;if(n)for(n.x=t,n.y=e,n.hist.push({x:t,y:e,t:performance.now()});n.hist.length>24;)n.hist.shift()}function Xm(i,t,e,n){let s=i.aim;if(i.aim=null,!s||!i.ready)return;let r=performance.now(),o=s.hist.filter(d=>r-d.t<110);if(o.length<2)return;let a=o[o.length-1],l=o[0],c=Math.max(30,a.t-l.t)/1e3,h=(a.x-l.x)/c,f=(a.y-l.y)/c;-f<350||a.y-s.y0>-25||dd(i,h,f,n)}function dd(i,t,e,n){let s=i.R,r=i.ready;i.ready=null;let o=Ws[i.spot],a=r.position.clone();a.x-=Xi;let l=new N(-a.x,0,-a.z).normalize(),c=aa(t/Math.max(600,-e),-1,1)*.28*.45;l.applyAxisAngle(new N(0,1,0),-c);let h=Math.hypot(a.x,a.z),f=(61+aa((4-h)*5,0,12))*Math.PI/180,d=aa(2.6+-e*.0023,2.5,15.5),p=li+.03-a.y,g=Math.cos(f),v=2*g*g*(h*Math.tan(f)-p);if(v>0){let w=Math.sqrt(9.8*h*h/v),b=(d-w)/w;Math.abs(b)<.3?d=w*(1+b*.3):d=w*(1+Math.sign(b)*(.09+(Math.abs(b)-.3)))}let m=l.multiplyScalar(d*Math.cos(f));m.y=d*Math.sin(f);let x=new ne({mass:.45,material:i.mat,linearDamping:.03,angularDamping:.08,allowSleep:!0,sleepSpeedLimit:.15,sleepTimeLimit:.4});x.addShape(new Mn(r.userData.half)),x.position.set(a.x,a.y,a.z),x.quaternion.copy(r.quaternion),x.velocity.set(m.x,m.y,m.z);let y=new N(l.z,0,-l.x).normalize();for(x.angularVelocity.set(y.x*-4+(Math.random()-.5)*1.5,(Math.random()-.5)*1.5,y.z*-4+(Math.random()-.5)*1.5),i.world.addBody(x),i.att++,i.shots.push({g:r,body:x,t:0,prevY:a.y,scored:!1,done:!1,cover:0});i.shots.length>7;){let w=i.shots.shift();i.world.removeBody(w.body),s.scene.remove(w.g),w.done||Ym(i,w,n)}setTimeout(()=>la(i),450),n&&n({type:"shot"})}function Ym(i,t,e){t.done||(t.done=!0,t.scored||(i.streak=0,e&&e({type:"miss"})))}function Zm(i,t,e,n){let s=Gm(i,i.spot,{p:new N,t:new N});if(i.camT<1&&i.camFrom){i.camT=Math.min(1,i.camT+t/.9);let r=i.camT<.5?4*i.camT**3:1-Math.pow(-2*i.camT+2,3)/2;i.cam.p.lerpVectors(i.camFrom.p,s.p,r),i.cam.t.lerpVectors(i.camFrom.t,s.t,r)}else i.cam.p.copy(s.p),i.cam.t.copy(s.t);if(i.ready){let r=new N;e.getWorldDirection(r);let o=new N(0,1,0).applyQuaternion(e.quaternion),a=new N(1,0,0).applyQuaternion(e.quaternion),l=0,c=0;i.aim&&(l=aa((i.aim.x-i.aim.x0)/400,-.25,.25),c=aa((i.aim.y-i.aim.y0)/400,-.3,.3));let h=e.position.clone().addScaledVector(r,.85).addScaledVector(o,-.34-c*.5).addScaledVector(a,l*.5);i.ready.position.lerp(h,.45);let f=e.quaternion.clone().multiply(new Ve().setFromEuler(new Ge(-.35+c,l*1.2,l*-.6)));i.ready.quaternion.slerp(f,.4)}if(i.shots.length)for(i.acc=Math.min((i.acc||0)+t,.1);i.acc>=1/240;){i.world.step(1/240),i.acc-=1/240;for(let r of i.shots){let o=r.body,a=o.position,l=Math.hypot(a.x,a.z);a.y<li&&a.y>li-.45&&l<Gs*1.05&&(o.velocity.x*=.985,o.velocity.z*=.985,o.velocity.y<-2.5&&(o.velocity.y*=.992),o.velocity.x-=a.x*.35,o.velocity.z-=a.z*.35),a.y<.25&&o.angularVelocity.scale(.995,o.angularVelocity)}}for(let r of i.shots){let o=r.body,a=o.position;if(r.t+=t,r.g.position.set(a.x+Xi,a.y,a.z),r.g.quaternion.copy(o.quaternion),!r.scored&&r.prevY>li&&a.y<=li&&Math.hypot(a.x,a.z)<Gs-.02&&o.velocity.y<0){r.scored=!0,r.done=!0;let l=Ws[i.spot].pts*(i.streak>=2?2:1);i.score+=l,i.streak++,i.made++,i.best=Math.max(i.best,i.score),i.swish=1,i.flash=1,T1(i),n&&n({type:"make",pts:l,onFire:i.streak>=3}),setTimeout(()=>Kc(i,i.spot+1),650)}r.prevY=a.y,!r.done&&(r.t>4.5||a.y<.5&&r.t>1.2||o.sleepState===ne.SLEEPING)&&Ym(i,r,n)}if(i.swish>0){i.swish=Math.max(0,i.swish-t*1.6);let r=i.swish;i.net.scale.set(1-r*.25,1+Math.sin(r*18)*.12*r,1-r*.25),i.net.rotation.y+=t*r*6}if(i.flash>0&&(i.flash=Math.max(0,i.flash-t*1.5),i.rim.material.emissive.setRGB(.23+i.flash*.9,.12+i.flash*.55,.03+i.flash*.1)),i.sparks){let r=i.sparks;r.t+=t;let o=r.pts.geometry.attributes.position;for(let a=0;a<o.count;a++)o.setXYZ(a,o.getX(a)+r.v[a].x*t,o.getY(a)+r.v[a].y*t,o.getZ(a)+r.v[a].z*t),r.v[a].y-=3*t;o.needsUpdate=!0,r.pts.material.opacity=Math.max(0,1-r.t/1.2),r.t>1.3&&(i.R.scene.remove(r.pts),r.pts.geometry.dispose(),i.sparks=null)}}function T1(i){i.sparks&&i.R.scene.remove(i.sparks.pts);let t=60,e=new Re,n=new Float32Array(t*3),s=[];for(let o=0;o<t;o++){n[o*3]=Xi,n[o*3+1]=li,n[o*3+2]=0;let a=Math.random()*Math.PI*2,l=.6+Math.random()*1.6;s.push(new N(Math.cos(a)*l,.5+Math.random()*2,Math.sin(a)*l))}e.setAttribute("position",new Le(n,3));let r=new Fn(e,new Gn({map:i.dotTex,color:16767120,size:.09,transparent:!0,depthWrite:!1,blending:We}));r.frustumCulled=!1,i.R.scene.add(r),i.sparks={pts:r,v:s,t:0}}function fd(i){return{score:i.score,streak:i.streak,best:i.best,made:i.made,att:i.att,...S1(i)}}function $m(i){i.score=0,i.streak=0,i.made=0,i.att=0,Kc(i,1)}function Jm(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Bn(s);return n&&(r.colorSpace=Se),r.anisotropy=4,r}function Km(){return Jm(384,768,(i,t,e)=>{let r=[],o=["#f4b841","#e89a2c","#f6d37a","#7fb04a","#4c8a3a","#2f6b3a","#b8452f","#d06a2a","#3f6fa8","#f2e4b0","#9fc75a","#c98a2e"];for(let d=0;d<70;d++)r.push([Math.random()*168,Math.random()*336,o[Math.random()*o.length|0]]);for(let d=0;d<12;d++){let p=d/12*Math.PI*2;r.push([168/2+Math.cos(p)*168*.19,336*.27+Math.sin(p)*168*.19,d%2?"#b8452f":"#f4b841"])}r.push([168/2,336*.27,"#3f6fa8"]);let a=i.createImageData(168,336),l=a.data,c=d=>[parseInt(d.slice(1,3),16),parseInt(d.slice(3,5),16),parseInt(d.slice(5,7),16)];for(let d=0;d<336;d++)for(let p=0;p<168;p++){let g=1e9,v=1e9,m=null;for(let A of r){let T=(A[0]-p)**2+(A[1]-d)**2;T<g?(v=g,g=T,m=A[2]):T<v&&(v=T)}let x=(d*168+p)*4;if(Math.sqrt(v)-Math.sqrt(g)<2.1){l[x]=30,l[x+1]=22,l[x+2]=14,l[x+3]=255;continue}let w=c(m),b=(Math.random()-.5)*18+(1-Math.sqrt(g)/24)*22;l[x]=Math.min(255,w[0]+b),l[x+1]=Math.min(255,w[1]+b),l[x+2]=Math.min(255,w[2]+b),l[x+3]=255}let h=document.createElement("canvas");h.width=168,h.height=336,h.getContext("2d").putImageData(a,0,0),i.imageSmoothingEnabled=!0,i.drawImage(h,0,0,t,e),i.strokeStyle="#1e160e",i.lineWidth=14,i.beginPath(),i.moveTo(7,e),i.lineTo(7,t/2),i.arc(t/2,t/2,t/2-7,Math.PI,0),i.lineTo(t-7,e),i.closePath(),i.stroke(),i.lineWidth=9,i.beginPath(),i.moveTo(t/2,t*.55),i.lineTo(t/2,e),i.stroke();for(let d of[e*.48,e*.74])i.beginPath(),i.moveTo(0,d),i.lineTo(t,d),i.stroke();i.beginPath(),i.arc(t/2,t*.54,t*.22,0,Math.PI*2),i.stroke();let f=i.createRadialGradient(t/2,e*.42,10,t/2,e*.42,e*.6);f.addColorStop(0,"rgba(255,250,220,.22)"),f.addColorStop(1,"rgba(255,250,220,0)"),i.fillStyle=f,i.fillRect(0,0,t,e),i.globalCompositeOperation="destination-in",i.fillStyle="#000",i.beginPath(),i.moveTo(0,e),i.lineTo(0,t/2),i.arc(t/2,t/2,t/2,Math.PI,0),i.lineTo(t,e),i.closePath(),i.fill()})}function jm(){return Jm(512,1024,(i,t,e)=>{i.fillStyle="#1e1008",i.fillRect(0,0,t,e);let n=7,s=e/n,r=["#5a1d14","#2c3d2a","#6b4a1e","#1f2a3d","#7a2f1c","#3d2a14","#4a3a24","#26322a","#5e3b1c","#2e1f33","#3a4a2a"];for(let o=0;o<n;o++){let a=6,l=(o+1)*s-14;for(;a<t-10;){if(Math.random()<.04){let d=s*.7;i.save(),i.translate(a,l),i.rotate(-.25),i.fillStyle=r[Math.random()*r.length|0],i.fillRect(0,-d,16,d),i.restore(),a+=30;continue}let c=12+Math.random()*22,h=s*(.62+Math.random()*.3);i.fillStyle=r[Math.random()*r.length|0],i.fillRect(a,l-h,c,h),i.fillStyle="rgba(220,170,80,.55)",i.fillRect(a+2,l-h+10,c-4,3),i.fillRect(a+2,l-18,c-4,3),c>22&&(i.fillStyle="rgba(220,170,80,.4)",i.fillRect(a+c/2-1,l-h*.7,2,h*.35)),i.fillStyle="rgba(255,255,255,.06)",i.fillRect(a+2,l-h,3,h),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(a+c-3,l-h,3,h),a+=c+(Math.random()<.1?14:1)}i.fillStyle="#4a2c16",i.fillRect(0,l,t,14),i.fillStyle="rgba(255,200,120,.15)",i.fillRect(0,l,t,2)}})}var Gr=-40;function Qm(i,t,e){let n=new wr;return n.moveTo(-i/2,0),n.lineTo(-i/2,t-e),n.absarc(0,t-e,e,Math.PI,0,!0),n.lineTo(i/2,0),n.lineTo(-i/2,0),n}function t0(i,t){let{woodMat:e,glowTex:n,shaftTex:s,rugTex:r,paperTex:o}=t,a=new Me;a.position.set(Gr,0,0),i.scene.add(a);let l=(Pt,It,st,at,ut=!0)=>(Pt.position.set(It,st,at),Pt.castShadow=ut,Pt.receiveShadow=!0,a.add(Pt),Pt),c=new et(new $t(10,10),e(new wt(9067058),3,3,0,.5));c.rotation.x=-Math.PI/2,l(c,0,0,3,!1);let h=new et(new Bi(1.3,48),new Bt({map:r,roughness:1}));h.rotation.x=-Math.PI/2,h.scale.set(1.3,1,1),l(h,-.1,.006,1.7,!1);let f=new et(new $t(10,8),e(new wt(3810326),4,3,Math.PI/2,.85));l(f,0,4,-.62,!1);let d=1.5,p=2.9,g=1.05,v=new et(new $t(d,d*2*(p/d)/2*1),new Ze({map:Km(),transparent:!0,alphaTest:.4,toneMapped:!1,fog:!1}));v.geometry=new $t(d,p),v.material.color.setRGB(1.05,1,.92),l(v,0,g+p/2,-.58,!1);let m=new Ln(new Sn({map:n,color:16767392,transparent:!0,opacity:.3,depthWrite:!1,blending:We}));m.scale.set(3.6,4.6,1),l(m,0,g+p*.55,-.2,!1);let x=Qm(d+.34,p+.17,(d+.34)/2),y=Qm(d,p,d/2);x.holes.push(new Cs(y.getPoints(40).reverse()));let w=new ko(x,{depth:.24,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:40}),b=e(new wt(4860950),.6,.6,0,.6);l(new et(w,b),0,g,-.66),l(new et(new ae(d+.6,.08,.5),b),0,g-.04,-.38),l(new et(new ae(2.3,.5,.7),e(new wt(5911576),1,.3)),0,.25,-.25);let A=new Bt({color:2902566,roughness:.92,metalness:0,sheen:1}),T=new et(new ae(2.2,.14,.64),A);l(T,0,.57,-.24);let M=(Pt,It,st)=>{let at=new et(new En(.22,20,14),new Bt({color:It,roughness:.9}));at.scale.set(1.1,.85,.45),at.rotation.z=st,l(at,Pt,.82,-.43)};M(-.88,3103274,.25),M(-.6,12092974,-.1),M(.95,6956056,-.2);let E=new Me,F=new Bt({map:o,roughness:.95,side:je});for(let Pt of[-1,1]){let It=new et(new ae(.2,.012,.27),F);It.position.set(Pt*.1,.008,0),It.rotation.z=Pt*-.12,It.castShadow=!0,E.add(It)}let I=new et(new ae(.43,.008,.29),new Bt({color:5905684,roughness:.6}));I.position.y=-.004,E.add(I),E.position.set(.28,.655,-.12),E.rotation.y=.35,a.add(E);let B=new et(new fe(.045,.035,.08,20),new Bt({color:15919832,roughness:.3}));l(B,.55,g+.04,-.3);let H=jm(),O=e(new wt(4860950),.5,2,Math.PI/2);for(let Pt of[-1,1]){let It=Pt*1.85;l(new et(new ae(1.6,4.6,.5),O),It,2.3,-.4);let st=new et(new $t(1.4,4.3),new Bt({map:H,roughness:.8}));l(st,It,2.3,-.14,!1),l(new et(new ae(1.75,.14,.62),O),It,4.65,-.36)}let P=new Bt({color:13145406,metalness:.85,roughness:.3});l(new et(new fe(.018,.018,1.55,10),P),-1.05,.78,.55),l(new et(new fe(.16,.18,.03,24),P),-1.05,.015,.55);let D=new et(new fe(.14,.26,.3,28,1,!0),new Bt({color:15913882,emissive:16752704,emissiveIntensity:1.6,side:je,roughness:.8}));l(D,-1.05,1.62,.55,!1);let U=new Ln(new Sn({map:n,color:16756832,transparent:!0,opacity:.85,depthWrite:!1,blending:We}));U.scale.set(1.6,1.6,1),l(U,-1.05,1.58,.6,!1);let q=new Me;q.position.set(1.15,0,1.75),a.add(q);let J=e(new wt(6963748),.3,.3),W=new Bt({color:1709072,metalness:.7,roughness:.45}),Z=24,j=.19,rt=.32,yt=.82,$=new et(new fe(.05,.05,Z*j+1.2,12),W);$.position.y=(Z*j+1.2)/2,$.castShadow=!0,q.add($);let dt=[];for(let Pt=0;Pt<Z;Pt++){let It=2.3+Pt*rt,st=(Pt+1)*j,at=new et(new ae(yt,.045,.34),J);at.position.set(Math.cos(It)*yt/2,st,-Math.sin(It)*yt/2),at.rotation.y=It,at.castShadow=at.receiveShadow=!0,q.add(at),dt.push(new N(Math.cos(It)*(yt-.04),st+.45,-Math.sin(It)*(yt-.04)))}let bt=new ss(new fe(.01,.01,.9,6),W,dt.length),Ft=new me;dt.forEach((Pt,It)=>{Ft.makeTranslation(Pt.x,Pt.y,Pt.z),bt.setMatrixAt(It,Ft)}),bt.castShadow=!0,q.add(bt);let vt=new os(Array.from({length:Z+1},(Pt,It)=>{let st=2.3+It*rt;return new N(Math.cos(st)*(yt-.04),(It+1)*j+.9,-Math.sin(st)*(yt-.04))})),Ot=new et(new Is(vt,160,.028,8,!1),e(new wt(5911576),.2,2));Ot.castShadow=!0,q.add(Ot);let de=new Me;a.add(de);for(let Pt=0;Pt<5;Pt++){let It=new et(new $t(.45+Math.random()*.4,5.5),new Ze({map:s,color:[16765066,16769704,14217376,16760944,16771256][Pt],transparent:!0,opacity:.1,depthWrite:!1,blending:We,side:je}));It.geometry.translate(0,-2.75,0),It.position.set(-.5+Pt*.25,g+p*.7-Pt%2*.4,-.5),It.rotation.set(-.95-Math.random()*.2,(Math.random()-.5)*.35,.12-Pt*.06),de.add(It)}let Gt=new et(new $t(1.6,2.6),new Ze({map:v.material.map,transparent:!0,opacity:.16,depthWrite:!1,blending:We}));return Gt.rotation.x=-Math.PI/2,Gt.rotation.z=.15,Gt.position.set(.1,.012,1.9),a.add(Gt),{G:a,rays:de,halo:m,lampGlow:U,shade:D,pose:{p:new N(Gr+.1,1.85,6.2),t:new N(Gr-.05,1.55,0)},lampPos:new N(Gr-1.05,1.62,.6)}}function e0(i,t){i.rays.children.forEach((n,s)=>{n.material.opacity=.075+Math.sin(t*.35+s*1.9)*.03}),i.halo.material.opacity=.28+Math.sin(t*.4)*.05;let e=.92+Math.sin(t*6.1)*.03+Math.sin(t*11.7)*.02;i.lampGlow.material.opacity=.8*e,i.shade.material.emissiveIntensity=1.6*e}var vd=1,Yn=1.42,ln=.62,qs=.075,hi=.14,C1=-26,qr=ln/2,fa=qr+.55,ua=Math.PI*2,nn=(i,t,e)=>Math.max(t,Math.min(e,i)),ca=(i,t,e)=>i+(t-i)*e,pd=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,P1=i=>1-Math.pow(1-i,3),_;function n0(i,t=!0){let e=new gi().load(i,()=>{_&&(_.dirty=!0,_.texN=(_.texN||0)+1,_.texN>=2&&(_.woodReady=!0,yd(_.rows||4),Zr()))});return t&&(e.colorSpace=Se),e.wrapS=e.wrapT=wn,e.anisotropy=4,e}function gs(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Bn(s);return n&&(r.colorSpace=Se),r.anisotropy=4,r}function I1(){return gs(256,64,(i,t,e)=>{i.fillStyle="#efe2c4",i.fillRect(0,0,t,e);for(let s=0;s<e;s+=1){let r=200+Math.random()*40|0;i.fillStyle=`rgba(${r-40},${r-60},${r-100},${Math.random()*.35})`,i.fillRect(0,s,t,1)}let n=i.createLinearGradient(0,0,t,0);n.addColorStop(0,"rgba(120,80,30,.25)"),n.addColorStop(.08,"rgba(0,0,0,0)"),n.addColorStop(.92,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(120,80,30,.25)"),i.fillStyle=n,i.fillRect(0,0,t,e)})}function N1(){return gs(256,256,(i,t,e)=>{i.fillStyle="#f2e4c6",i.fillRect(0,0,t,e);let n=i.getImageData(0,0,t,e),s=n.data;for(let o=0;o<s.length;o+=4){let a=(Math.random()-.5)*14;s[o]+=a,s[o+1]+=a,s[o+2]+=a*.8}i.putImageData(n,0,0);let r=i.createRadialGradient(t/2,e/2,t*.2,t/2,e/2,t*.75);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(110,70,20,.28)"),i.fillStyle=r,i.fillRect(0,0,t,e),i.fillStyle="rgba(60,40,20,.16)";for(let o=40;o<e-30;o+=11)i.fillRect(28,o,t-56-(Math.random()*40|0),2)})}function l0(){return gs(64,64,(i,t,e)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.55)"),n.addColorStop(.6,"rgba(255,255,255,.12)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)},!1)}function L1(){return gs(128,512,(i,t,e)=>{let n=i.createLinearGradient(0,0,t,0);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.3,"rgba(255,255,255,.7)"),n.addColorStop(.5,"rgba(255,255,255,1)"),n.addColorStop(.7,"rgba(255,255,255,.7)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e),i.globalCompositeOperation="destination-in";let s=i.createLinearGradient(0,0,0,e);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.6,"rgba(0,0,0,.45)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,t,e)},!1)}function F1(i="255,190,100"){return gs(128,128,(t,e,n)=>{let s=t.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,`rgba(${i},1)`),s.addColorStop(.2,`rgba(${i},.55)`),s.addColorStop(.55,`rgba(${i},.12)`),s.addColorStop(1,`rgba(${i},0)`),t.fillStyle=s,t.fillRect(0,0,e,n)},!1)}function B1(i,t){return gs(360,520,(e,n,s)=>{let r=`hsl(${t},45%,22%)`;e.fillStyle=r,e.fillRect(0,0,n,s);let o=e.getImageData(0,0,n,s),a=o.data;for(let g=0;g<a.length;g+=4){let v=(Math.random()-.5)*18;a[g]+=v,a[g+1]+=v,a[g+2]+=v}e.putImageData(o,0,0),e.strokeStyle="rgba(232,186,96,.85)",e.lineWidth=4,e.strokeRect(22,22,n-44,s-44),e.lineWidth=1.5,e.strokeRect(32,32,n-64,s-64),e.fillStyle="#e8ba60",e.textAlign="center",e.font="600 34px Georgia, serif";let l=String(i).split(/\s+/),c=[],h="";for(let g of l){let v=h?h+" "+g:g;e.measureText(v).width>n-90&&h?(c.push(h),h=g):h=v}h&&c.push(h);let f=c.slice(0,6),d=s/2-(f.length-1)*21;for(let g of f)e.fillText(g,n/2,d),d+=42;let p=e.createLinearGradient(0,0,n,0);p.addColorStop(0,"rgba(0,0,0,.45)"),p.addColorStop(.07,"rgba(255,255,255,.06)"),p.addColorStop(.12,"rgba(0,0,0,0)"),e.fillStyle=p,e.fillRect(0,0,n,s)})}function D1(i,t){return gs(256,72,(e,n,s)=>{e.clearRect(0,0,n,s);let r=14,o=8,a=8,l=n-16,c=s-16;e.beginPath(),e.roundRect(o,a,l,c,r);let h=e.createLinearGradient(0,a,0,a+c);t==="new"?(h.addColorStop(0,"#c8a6ff"),h.addColorStop(1,"#6b3fd6")):(h.addColorStop(0,"#f8dc98"),h.addColorStop(.5,"#d9a64a"),h.addColorStop(1,"#9a6a22")),e.fillStyle=h,e.fill(),e.strokeStyle="rgba(60,30,5,.6)",e.lineWidth=2,e.stroke(),e.fillStyle="rgba(255,255,255,.35)",e.fillRect(o+10,a+4,l-20,3),e.fillStyle=t==="new"?"#fff":"#2a1608",e.font="700 34px -apple-system, Helvetica, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,n/2,s/2+2),e.fillStyle="rgba(40,20,5,.7)";for(let f of[o+14,o+l-14])e.beginPath(),e.arc(f,s/2,4,0,ua),e.fill()})}function U1(i){let t=new Re,e=new Float32Array(i*3),n=new Float32Array(i);for(let o=0;o<i;o++)e[o*3]=Math.random(),e[o*3+1]=Math.random(),e[o*3+2]=Math.random(),n[o]=Math.random();t.setAttribute("position",new Le(e,3)),t.setAttribute("seed",new Le(n,1));let s=new $e({transparent:!0,depthWrite:!1,blending:We,uniforms:{uTime:{value:0},uBox:{value:new N(6,7,4)},uOrigin:{value:new N},uMap:{value:l0()},uPx:{value:1},uFocus:{value:4},uAlpha:{value:1}},vertexShader:`
      attribute float seed; uniform float uTime; uniform vec3 uBox; uniform vec3 uOrigin; uniform float uPx; uniform float uFocus;
      varying float vA; varying float vS;
      void main(){
        vec3 p = position * uBox;
        float t = uTime * (0.03 + seed * 0.05);
        p.y += t * uBox.y * 0.35;
        p.x += sin(uTime * 0.21 + seed * 40.0) * 0.18 + sin(uTime*0.07+seed*9.0)*0.3;
        p.z += cos(uTime * 0.17 + seed * 31.0) * 0.12;
        vec3 rel = mod(p - uOrigin + uBox*0.5, uBox) - uBox*0.5;   // wrap around camera
        vec3 w = uOrigin + rel;
        vec4 mv = modelViewMatrix * vec4(w, 1.0);
        float dist = -mv.z;
        float blur = abs(dist - uFocus);
        vS = blur;
        float tw = 0.55 + 0.45 * sin(uTime * (0.8 + seed * 1.7) + seed * 60.0);
        // brighter inside the diagonal window light
        float shaft = smoothstep(1.6, 0.0, abs((w.x - uOrigin.x) + (w.y - uOrigin.y) * 0.45 + 0.6));
        vA = tw * (0.25 + 0.75 * shaft) / (1.0 + blur * 0.9);
        gl_PointSize = uPx * (3.0 + seed * 3.5 + blur * 9.0) * (4.0 / max(dist, 0.5));
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D uMap; uniform float uAlpha; varying float vA; varying float vS;
      void main(){
        vec4 c = texture2D(uMap, gl_PointCoord);
        vec3 col = mix(vec3(1.0, 0.86, 0.6), vec3(1.0, 0.7, 0.4), clamp(vS*0.3,0.0,1.0));
        gl_FragColor = vec4(col * c.a * vA * uAlpha, c.a * vA * uAlpha);
      }`}),r=new Fn(t,s);return r.frustumCulled=!1,r.renderOrder=10,r}var fC=new Ve;function O1(i){try{let e=document.createElement("canvas");e.width=e.height=24;let n=e.getContext("2d");n.drawImage(i,0,0,24,24);let s=n.getImageData(0,0,24,24).data,r=(c,h)=>{let f=0,d=0,p=0,g=0;for(let v=0;v<24;v++)for(let m=c;m<h;m++){let x=(v*24+m)*4;f+=s[x],d+=s[x+1],p+=s[x+2],g++}return[f/g,d/g,p/g]},o=r(0,3),a=r(0,24),l=[0,1,2].map(c=>(o[c]*.7+a[c]*.3)/255);return new wt().setRGB(l[0],l[1],l[2],Se)}catch{return new wt(.3,.15,.08)}}function z1(i){let t=0;for(let e of String(i))t=t*31+e.charCodeAt(0)|0;return[8,18,28,140,160,210,350,0][Math.abs(t)%8]}function k1(i){let t=i.ratio||1.45,e=1,n=nn(e/t,.55,.85),s=nn(.07+(i.pages||200)*75e-5,.09,.32)*(1+.95*(i.swell||0)),r=.018,o=new Me;o.userData.id=i.id;let a=new Me;o.add(a);let l=new Bt({color:3807756,roughness:.55,metalness:.05}),c=new Bt({map:_.tex.edge,roughness:.9}),h=new Bt({map:_.tex.paper,roughness:.95}),f=-n/2+.006,d=n-.04,p=s-r*2-.008,g=new et(new ae(d,e-.04,p),[c,l,c,c,h,h]);g.position.x=n/2-.008-d/2,g.castShadow=!0,g.receiveShadow=!0,a.add(g);let v=new et(new ae(g.position.x-d/2-f,e-.04,p),l);v.position.x=f+(g.position.x-d/2-f)/2,a.add(v);let m=new Me;m.position.set(f,0,-s/2+r/2),a.add(m);let x=new et(new ae(n-.006,e,r),[l,l,l,l,_.paperInside||l,l]);x.position.x=(n-.006)/2,x.castShadow=!0,m.add(x);let y=new fe(s/2+.002,s/2+.002,e+.002,14,1,!1,Math.PI,Math.PI),w=new et(y,l);w.position.x=f,w.scale.x=.38,w.castShadow=!0,a.add(w);let b=new Me;b.position.set(f,0,s/2-r/2),a.add(b);let A=new Bt({color:16777215,roughness:.45,metalness:0}),T=new Bt({map:_.tex.paper,roughness:.95}),M=new et(new ae(n-.006,e,r),[l,l,l,l,A,T]);M.position.x=(n-.006)/2,M.castShadow=!0,b.add(M);let E=new et(new $t(n*1.6,e*1.3),new Ze({map:_.tex.glow,transparent:!0,opacity:0,depthWrite:!1,blending:We}));E.position.set(.02,0,s/2-r*1.5+.004),a.add(E);let F=new et(new $t(.52,.146),new Bt({transparent:!0,roughness:.35,metalness:.6,emissive:2759173}));_.scene.add(F);let I={id:i.id,edgeMat:c,paperMat:h,insideMat:T,grp:o,inner:a,hinge:b,backHinge:m,backAng:0,backV:0,frontV:0,ph:Math.random()*10,front:M,coverMat:A,spineMat:l,glow:E,plate:F,w:n,h:e,t:s,info:{},state:"shelf",slot:-1,coverAng:0,coverVel:0,body:null,target:new N,yaw:(Math.random()<.5?-1:1)*(.12+Math.random()*.16),lean:-.05-Math.random()*.04,lift:0};return _.scene.add(o),c0(I,i),I}function c0(i,t){if(i.info.cover!==t.cover||i.info.title!==t.title)if(i.coverMat.map&&i.coverMat.map.dispose(),t.cover){let e=new Image;e.onload=()=>{let n=new Ye(e);n.colorSpace=Se,n.anisotropy=4,n.needsUpdate=!0,i.coverMat.map=n,i.coverMat.color.set(16777215),i.coverMat.needsUpdate=!0;let s=O1(e);s.multiplyScalar(.92),i.spineMat.color.copy(s),_.dirty=!0;let r=nn(i.h/(e.height/e.width),.5,.9);i.inner.scale.x=r/i.w,i.wv=r},e.src=t.cover}else{let e=z1(t.title);i.coverMat.map=B1(t.title||"Untitled",e),i.coverMat.needsUpdate=!0,i.spineMat.color.setHSL(e/360,.45,.2,Se)}if((i.info.plate!==t.plate||i.info.plateKind!==t.plateKind)&&(i.plate.material.map&&i.plate.material.map.dispose(),i.plate.material.map=D1(t.plate||"",t.plateKind),i.plate.material.needsUpdate=!0),(i.info.burn||0)!==(t.burn||0)||(i.info.swell||0)!==(t.swell||0)||(i.info.wet||0)!==(t.wet||0)){let e=nn(t.burn||0,0,1),n=new wt(1,1,1).lerp(new wt(.16,.11,.08),Math.pow(e,.7));n.multiply(new wt(1,1,1).lerp(new wt(.9,.8,.6),(t.swell||0)*.6).lerp(new wt(.6,.62,.6),(t.wet||0)*.7)),i.edgeMat.color.copy(n),i.paperMat.color.copy(n),i.insideMat.color.copy(new wt(1,1,1).lerp(new wt(.5,.38,.28),e)),_.dirty=!0}i.info={...t}}function i0(i){_.scene.remove(i.grp),_.scene.remove(i.plate),i.grp.traverse(t=>{t.geometry&&t.geometry.dispose()}),i.coverMat.map&&i.coverMat.map.dispose(),i.plate.material.map&&i.plate.material.map.dispose(),i.body&&_.world.removeBody(i.body)}function ms(i,t=1,e=1,n=0,s=.62){if(!_.woodReady)return new Bt({color:i.clone().multiplyScalar(1.6),roughness:s});let r=_.tex.wood.clone();r.repeat.set(t,e),r.rotation=n;let o=_.tex.woodBump.clone();return o.repeat.set(t,e),o.rotation=n,new Bt({map:r,bumpMap:o,bumpScale:1.2,color:i,roughness:s,metalness:0})}function wi(i,t,e,n,s,r,o,a=!0){let l=new et(new ae(i,t,e),n);return l.position.set(s,r,o),l.castShadow=a,l.receiveShadow=!0,_.caseGroup.add(l),l}function Wr(i,t,e,n,s,r){let o=new ne({mass:0,type:ne.STATIC,material:_.physMat});return o.addShape(new Mn(new C(i/2,t/2,e/2))),o.position.set(n,s,r),_.world.addBody(o),_.caseBodies.push(o),o}function yd(i){_.caseGroup&&(_.scene.remove(_.caseGroup),_.caseGroup.traverse(w=>{w.geometry&&w.geometry.dispose()}));for(let w of _.caseBodies)_.world.removeBody(w);_.caseBodies=[],_.caseGroup=new Me,_.scene.add(_.caseGroup),_.rows=i;let t=_.cols,e=t*vd+.16,n=0,s=-i*Yn;_.caseW=e,_.caseTop=n,_.caseBottom=s,_.floorY=s-.32;let r=new wt(6175264),o=new wt(4532506),a=new wt(8213556),l=ms(o,.5,2.2,Math.PI/2),c=ms(a,.9,.125),h=ms(new wt(3810838),1.3,i*.55,Math.PI/2,.75),f=ms(r,1,.2),d=wi(e+.02,i*Yn+.1,.05,h,0,(n+s)/2,-ln/2-.03,!1);for(let w of[-1,1]){let b=w*(e/2+hi/2);wi(hi,i*Yn+.5,ln+.12,l,b,(n+s)/2+.05,.02),wi(hi*.45,i*Yn+.4,.03,f,b,(n+s)/2+.05,ln/2+.09,!1),Wr(hi,i*Yn+4,ln+2.2,b,(n+s)/2,.5)}wi(e+hi*2+.22,.14,ln+.3,f,0,n+.32,.06),wi(e+hi*2+.12,.1,ln+.22,l,0,n+.2,.05),wi(e+hi*2+.3,.05,ln+.36,f,0,n+.415,.07);for(let w=0;w<=i;w++){let b=n-w*Yn;wi(e,qs,ln,c,0,b-qs/2,0),wi(e,qs*1.5,.045,f,0,b-qs*.6,ln/2+.02),Wr(e,qs,ln,0,b-qs/2,0)}wi(e+hi*2+.06,.26,ln+.16,l,0,s-.2,.04),Wr(e+hi*2+.06,.26,ln+.16,0,s-.2,.04);let p=ms(new wt(2758154),4,6,Math.PI/2,.85),g=new et(new $t(e+12,i*Yn+14),p);g.position.set(0,(n+s)/2,-ln/2-.1),g.receiveShadow=!0,_.caseGroup.add(g);let v=ms(new wt(8014374),3,3,0,.55),m=new et(new $t(e+12,10),v);m.rotation.x=-Math.PI/2,m.position.set(0,_.floorY,3),m.receiveShadow=!0,_.caseGroup.add(m);let x=new et(new Bi(1.5,48),new Bt({map:_.tex.rug,roughness:1}));x.rotation.x=-Math.PI/2,x.position.set(0,_.floorY+.005,1.6),x.scale.set(1.4,1,1),x.receiveShadow=!0,_.caseGroup.add(x);let y=new ne({mass:0,material:_.physMat});y.addShape(new Hr),y.quaternion.setFromEuler(-Math.PI/2,0,0),y.position.set(0,_.floorY,0),_.world.addBody(y),_.caseBodies.push(y),Wr(e+8,i*Yn+20,.2,0,(n+s)/2,-ln/2-.12),Wr(e+8,i*Yn+20,.2,0,(n+s)/2,fa+.9),Wr(e+8,.2,6,0,n+3,0),_.sconces=[];for(let w=1;w<i;w+=3)for(let b of[-1,1]){let A=b*(e/2+hi+.02),T=n-w*Yn+.2,M=wi(.05,.26,.08,new Bt({color:9071152,metalness:.8,roughness:.35}),A,T-.1,ln/2+.12,!1),E=new Ln(new Sn({map:_.tex.glow,color:16756832,transparent:!0,depthWrite:!1,blending:We}));E.position.set(A,T+.08,ln/2+.16),E.scale.set(.9,.9,1),_.caseGroup.add(E);let F=new Ln(new Sn({map:_.tex.glow,color:16773312,transparent:!0,depthWrite:!1,blending:We}));F.position.copy(E.position),F.scale.set(.16,.24,1),_.caseGroup.add(F),_.sconces.push({flame:E,core:F,ph:Math.random()*10})}}function H1(){return gs(512,512,(i,t,e)=>{i.fillStyle="#3a0f0c",i.fillRect(0,0,t,e);let n=t/2,s=e/2,r=["#6a1a14","#c8923c","#1d2a3a","#7a2218","#d6a24a","#203024","#5a1410"];for(let l=0;l<7;l++)i.strokeStyle=r[l],i.lineWidth=10+l*2,i.beginPath(),i.arc(n,s,240-l*30,0,ua),i.stroke();for(let l=0;l<3;l++)for(let c=0;c<24;c++){let h=c/24*ua+l*.13,f=200-l*55;i.fillStyle=["#e0b05a","#9a2a1a","#2a4a5a"][l],i.beginPath(),i.ellipse(n+Math.cos(h)*f,s+Math.sin(h)*f,9,4,h,0,ua),i.fill()}let o=i.getImageData(0,0,t,e),a=o.data;for(let l=0;l<a.length;l+=4){let c=(Math.random()-.5)*30;a[l]+=c,a[l+1]+=c,a[l+2]+=c}i.putImageData(o,0,0)})}function V1(i,t){let e=Math.floor(i/_.cols),n=i%_.cols,s=-_.caseW/2+.08+(n+.5)*vd,r=_.caseTop-(e+1)*Yn+t.h/2+.005,o=qr-.13-t.t/2;return new N(s,r,o)}function da(){let i=[];for(let t of _.books.values())t.state==="shelf"&&i.push(t);return i}function Xr(i){let t=new Map;for(let e of da())e!==i&&e.slot>=0&&t.set(e.slot,e);return t}function eh(i,t=0){let e=t;for(;i.has(e);)e++;return e}function h0(i,t,e){let n=Xr(t),s=new Map;s.set(t,i);let r=n.get(i);if(!r)return s;let o=Math.floor(i/_.cols),a=o*_.cols,l=a+_.cols-1,c=-1;for(let h=i+1;h<=l;h++)if(!n.has(h)){c=h;break}if(c>=0){for(let h=i;h<c;h++)s.set(n.get(h),h+1);return s}for(let h=i-1;h>=a;h--)if(!n.has(h)){c=h;break}if(c>=0){for(let h=c+1;h<=i;h++)s.set(n.get(h),h-1);return s}return e!=null&&e>=0?(s.set(r,e),s):(s.set(r,eh(n,i+1)),s)}function Zr(){let i=_.drag&&_.drag.plan;for(let t of da()){t.slot<0&&(t.slot=eh(Xr(t)));let e=i&&i.has(t)?i.get(t):t.slot;t.target.copy(V1(e,t))}_.order=da().sort((t,e)=>t.slot-e.slot).map(t=>t.id)}function G1(){let i=da(),t=-1;for(let n of i)t=Math.max(t,n.slot);let e=i.length+(_.drag?1:0);return Math.max(5,Math.ceil(e/_.cols)+1,Math.floor(t/_.cols)+1)}function W1(){let i={};for(let t of da())t.slot>=0&&(i[t.id]=t.slot);return i}function md(){Zr(),_.cb.onOrder&&_.cb.onOrder(_.order.slice(),j1(),W1())}function $r(i,t){i.body&&_.world.removeBody(i.body);let e=new ne({mass:t==="dyn"?1:0,type:t==="dyn"?ne.DYNAMIC:ne.KINEMATIC,material:_.physMat,linearDamping:.08,angularDamping:.12,allowSleep:!0,sleepSpeedLimit:.25,sleepTimeLimit:.6});return e.addShape(new Mn(new C(i.w/2,i.h/2,i.t/2))),e.position.copy(i.grp.position),e.quaternion.copy(i.grp.quaternion),e.userData={book:i},t==="dyn"&&e.addEventListener("collide",n=>q1(i,n)),_.world.addBody(e),i.body=e,e}function q1(i,t){let e=t.body.userData?.book,n=0;try{n=Math.abs(t.contact.getImpactVelocityAlongNormal())}catch{}n>2.2&&_.cb.onImpact&&_.cb.onImpact(Math.min(1,n/10)),e&&e.state==="shelf"&&n>4.2&&_.knock.push({b:e,v:i.body.velocity.clone()})}function Qc(i,t,e){i.state="loose";let n=$r(i,"dyn");t&&n.velocity.copy(t),e&&n.angularVelocity.copy(e),n.wakeUp()}var th=new Ls,_d=new pt;function u0(i,t){let e=_.canvas.getBoundingClientRect();_d.set((i-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1)}function X1(i,t){u0(i,t),th.setFromCamera(_d,_.camera);let e=[];for(let r of _.books.values())r.grp.visible&&e.push(r.grp);let n=th.intersectObjects(e,!0)[0];if(!n)return null;let s=n.object;for(;s&&!s.userData.id;)s=s.parent;return s?_.books.get(s.userData.id):null}function Y1(i,t){let e=_.canvas.getBoundingClientRect(),n=null,s=70;for(let r of _.books.values()){if(r.state!=="loose"||!r.body||r.body.velocity.length()<.6)continue;let o=r.grp.position.clone().project(_.camera),a=(o.x+1)/2*e.width+e.left,l=(1-o.y)/2*e.height+e.top,c=Math.hypot(a-i,l-t);c<s&&(s=c,n=r)}return n}function Md(i,t,e){u0(i,t),th.setFromCamera(_d,_.camera);let n=new mn(new N(0,0,1),-e),s=new N;return th.ray.intersectPlane(n,s)||s.set(0,0,e)}function Z1(i){if(_.active&&_.view==="hoops"&&_.mode==="hoops"&&_.hoop&&!_.xfading){_.canvas.setPointerCapture?.(i.pointerId),_.hptr={id:i.pointerId,sx:i.clientX,sy:i.clientY},Wm(_.hoop,i.clientX,i.clientY);return}if(_.active&&!_.opening&&_.mode==="home"&&_.view==="nook"){_.canvas.setPointerCapture?.(i.pointerId),_.ptr={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),sx:i.clientX,sy:i.clientY,hist:[],mode:"pending",book:null,homeOnly:!0};return}if(!_.active||_.opening||_.mode!=="library"||_.view!=="room")return;_.canvas.setPointerCapture?.(i.pointerId);let t={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),sx:i.clientX,sy:i.clientY,hist:[],mode:"pending"};if(t.book=X1(i.clientX,i.clientY)||Y1(i.clientX,i.clientY),_.ptr=t,_.scrollVel=0,t.book&&t.book.state==="loose"&&t.book.body&&t.book.body.velocity.length()>.6){r0(t);return}t.book&&(t.timer=setTimeout(()=>{_.ptr===t&&t.mode==="pending"&&r0(t)},230))}function $1(i){if(_.hptr&&_.hptr.id===i.pointerId){qm(_.hoop,i.clientX,i.clientY);return}let t=_.ptr;if(!t||t.id!==i.pointerId)return;let e=performance.now();for(t.hist.push({x:i.clientX,y:i.clientY,t:e});t.hist.length>8;)t.hist.shift();let n=i.clientX-t.sx,s=i.clientY-t.sy;if(t.mode==="pending"&&Math.hypot(n,s)>9&&(clearTimeout(t.timer),t.mode=Math.abs(n)>Math.abs(s)*1.4?"hswipe":"scroll"),t.mode==="scroll"&&!t.homeOnly)_.scroll=nn(_.scroll-(i.clientY-t.y)*_.wpp,_.scrollMin-.4,_.scrollMax+.4),_.dirty=!0;else if(t.mode==="hold"){let r=Md(i.clientX,i.clientY,fa);_.drag.goal.copy(r),_.drag.sx=i.clientX,_.drag.sy=i.clientY,bd()}t.x=i.clientX,t.y=i.clientY}function J1(i){let t=i.hist;if(t.length<2)return{vx:0,vy:0};let e=t[0],n=t[t.length-1],s=Math.max(16,n.t-e.t)/1e3;return performance.now()-n.t>90?{vx:0,vy:0}:{vx:(n.x-e.x)/s,vy:(n.y-e.y)/s}}function s0(i){if(_.hptr&&_.hptr.id===i.pointerId){let n=_.hptr;_.hptr=null;let s=i.clientX-n.sx,r=i.clientY-n.sy;if(Math.abs(s)>80&&Math.abs(s)>Math.abs(r)*2){_.hoop.aim=null,_.cb.onSwipe&&_.cb.onSwipe(s<0?1:-1);return}Xm(_.hoop,i.clientX,i.clientY,pa);return}let t=_.ptr;if(!t||t.id!==i.pointerId)return;_.ptr=null,clearTimeout(t.timer);let e=J1(t);if(t.mode==="pending"){t.book&&_.cb.onOpen&&_.cb.onOpen(t.book.id);return}if(!(t.homeOnly&&t.mode!=="hswipe")){if(t.mode==="scroll"){_.scrollVel=-e.vy*_.wpp;return}if(t.mode==="hswipe"){let n=i.clientX-t.sx;Math.abs(n)>60&&_.cb.onSwipe&&_.cb.onSwipe(n<0?1:-1);return}t.mode==="hold"&&wd(i.clientX,i.clientY,e)}}function r0(i){let t=i.book;i.mode="hold";let e=t.state==="shelf";t.body&&t.state==="loose"&&(_.world.removeBody(t.body),t.body=null),t.state="held";let n=Md(i.x,i.y,fa);_.drag={b:t,goal:n,insert:void 0,plan:null,from:e?t.slot:-1,sx:i.x,sy:i.y,x0:i.x,y0:i.y,wasShelf:e,prev:t.grp.position.clone()},$r(t,"kin"),_.cb.onHold&&_.cb.onHold(!0),navigator.vibrate&&navigator.vibrate(8),bd(),_.dirty=!0}function d0(i,t){let e=_.optEl;if(!e)return!1;let n=e.getBoundingClientRect();return i>n.left-20&&i<n.right+20&&t>n.top-20&&t<n.bottom+30}function K1(i){let t=Math.floor((_.caseTop-i.y)/Yn);if(t<0||t>=_.rows||Math.abs(i.x)>_.caseW/2+.2)return null;let e=nn(Math.floor((i.x+_.caseW/2-.08)/vd),0,_.cols-1);return t*_.cols+e}function bd(){let i=_.drag;if(!i)return;let t=d0(i.sx,i.sy);_.optEl&&_.optEl.classList.toggle("hot",t);let e=t?null:K1(i.goal);e!==i.insert&&(i.insert=e,i.plan=e==null?null:h0(e,i.b,i.from),Zr())}function wd(i,t,e){let n=_.drag,s=n.b,r=n.plan;_.drag=null,_.cb.onHold&&_.cb.onHold(!1);let o=Math.hypot(e.vx,e.vy),l=n.x0!=null&&Math.hypot(i-n.x0,t-n.y0)<14&&o<400||d0(i,t),c=_.wpp;if(l)o0(s,n.wasShelf?n.from:-1),_.cb.onMenu&&_.cb.onMenu(s.id);else if(o>650){let h=new C(e.vx*c*1.15,-e.vy*c*1.15+2,-(1.5+Math.random()*2.5)),f=o*c*.9;s.slot=-1,Qc(s,h,new C((Math.random()-.5)*f,(Math.random()-.5)*f,(Math.random()-.5)*f)),s.coverVel+=.4}else if(r){for(let[h,f]of r)h.slot=f;o0(s,r.get(s))}else s.slot=-1,Qc(s,new C(e.vx*c*.5,-e.vy*c*.5,-1),null);f0(),md(),_.dirty=!0}function o0(i,t){i.body&&(_.world.removeBody(i.body),i.body=null),i.state="shelf",i.slot=t!=null&&t>=0&&!Xr(i).has(t)?t:eh(Xr(i)),$r(i,"kin")}function j1(){let i={};for(let t of _.books.values())if(t.state==="loose"&&t.body){let e=t.body.position,n=t.body.quaternion;i[t.id]=[e.x,e.y,e.z,n.x,n.y,n.z,n.w].map(s=>+s.toFixed(3))}return i}function f0(){let i=G1();i!==_.rows&&(yd(i),Zr(),p0())}function p0(){let i=_.visH;isFinite(_.scroll)||(_.scroll=0),isFinite(i)&&(_.scrollMin=0,_.scrollMax=Math.max(0,_.caseTop-_.floorY+.9-(i-_.insetTopW-_.insetBotW)),_.scroll=nn(_.scroll,_.scrollMin,_.scrollMax))}function Yr(){let i=_.canvas.clientWidth,t=_.canvas.clientHeight;!i||!t||(_.renderer.setSize(i,t,!1),_.camera.aspect=i/t,_.camera.fov=44,Q1(i,t),_.view&&_.view!=="room"&&Sd())}function Q1(i,t){let e=_.camera.fov*Math.PI/180,n=_.caseW+hi*2+.45;_.dist=n/(2*Math.tan(e/2)*_.camera.aspect),_.visH=2*_.dist*Math.tan(e/2),_.wpp=_.visH/t,_.insetTopW=_.insetTop*_.wpp,_.insetBotW=_.insetBot*_.wpp,_.camera.updateProjectionMatrix(),_.scene.fog.near=_.dist+1.5,_.scene.fog.far=_.dist+14,_.dust.material.uniforms.uBox.value.set(6,7,4);let s=_.key.shadow.camera;s.top=_.visH/2+.8,s.bottom=-_.visH/2-.8,s.left=-2.8,s.right=2.8,s.far=20,s.updateProjectionMatrix(),_.dust.material.uniforms.uPx.value=_.renderer.getPixelRatio()*t/700,p0(),_.dirty=!0}function tS(i){let e=_.caseTop+.55-_.scroll+_.insetTopW-_.visH/2,n={p:new N(0,e+.12,qr+_.dist),t:new N(0,e,0)},s={p:new N(-.5,_.caseTop-1.2,qr+_.dist+3.2),t:new N(.2,_.caseTop-1.9,0)},r=pd(_.modeT);return i.p.lerpVectors(s.p,n.p,r),i.t.lerpVectors(s.t,n.t,r),i}function eS(i){let t=_.books.get(i);return!t||_.opening?Promise.resolve(!1):new Promise(e=>{_.opening={b:t,t0:performance.now(),from:t.grp.position.clone(),fromQ:t.grp.quaternion.clone(),res:e,fired:!1,sparks:[]},t.body&&(_.world.removeBody(t.body),t.body=null),t.state="opening",_.dirty=!0,nS()})}function nS(){let t=new Re,e=new Float32Array(120);t.setAttribute("position",new Le(e,3));let n=new Gn({map:_.tex.dot,color:16767120,size:.05,transparent:!0,depthWrite:!1,blending:We,opacity:0}),s=new Fn(t,n);s.frustumCulled=!1,_.scene.add(s);let r=[];for(let o=0;o<40;o++){let a=Math.random()*ua,l=.4+Math.random()*1.2;r.push(new N(Math.cos(a)*l,Math.sin(a)*l+.6,(Math.random()-.2)*.6))}_.sparks={pts:s,vel:r,t:0,started:!1}}function iS(i,t){let e=_.opening;if(!e){a0(t);return}let n=e.b,s=(i-e.t0)/1e3,r=_.camera,o=new N;r.getWorldDirection(o);let a=new N().crossVectors(o,r.up).normalize(),l=Math.tan(r.fov*Math.PI/360),c=Math.max(2.2,2*n.w/(.88*2*l*r.aspect));e.od=c;let h=r.position.clone().addScaledVector(o,c),f=r.quaternion.clone(),d=.5,p=1.25,g=1.75;if(s<d){let v=P1(s/d);n.grp.position.lerpVectors(e.from,h,v),n.grp.position.y+=Math.sin(v*Math.PI)*.25,n.grp.quaternion.slerpQuaternions(e.fromQ,f,v),n.grp.scale.setScalar(1+v*.05),_.dim=v*.82}else if(s<p){let v=pd((s-d)/(p-d));if(n.grp.position.copy(h).addScaledVector(a,n.w/2*v),n.grp.quaternion.copy(f),n.coverAng=-Math.PI*.985*v,n.glow.material.opacity=nn((s-d-.25)/.4,0,1)*.95,!e.fired&&s>d+.15&&(e.fired=!0,_.cb.onOpenStart&&_.cb.onOpenStart(n.id)),_.sparks&&!_.sparks.started&&s>d+.3){_.sparks.started=!0;let m=n.grp.position.clone().addScaledVector(o,-.05),x=_.sparks.pts.geometry.attributes.position;for(let y=0;y<x.count;y++)x.setXYZ(y,m.x+n.w/2,m.y,m.z);_.sparks.pts.material.opacity=1,x.needsUpdate=!0}}else if(s<g){let v=pd((s-p)/(g-p)),m=h.clone().addScaledVector(a,n.w/2),x=r.position.clone().addScaledVector(o,.3);n.grp.position.lerpVectors(m,x,v),n.grp.quaternion.copy(f),_.fade=nn((s-p-.22)/.28,0,1)}else{_.fade=1;let v=e.res;_.opening=null,v(!0)}a0(t)}function a0(i){if(!_.sparks||!_.sparks.started)return;let t=_.sparks;t.t+=i;let e=t.pts.geometry.attributes.position;for(let n=0;n<e.count;n++)e.setXYZ(n,e.getX(n)+t.vel[n].x*i,e.getY(n)+t.vel[n].y*i,e.getZ(n)+t.vel[n].z*i),t.vel[n].y-=.6*i;e.needsUpdate=!0,t.pts.material.opacity=Math.max(0,1-t.t/1.1),t.t>1.2&&m0()}function m0(){_.sparks&&(_.scene.remove(_.sparks.pts),_.sparks.pts.geometry.dispose(),_.sparks.pts.material.dispose(),_.sparks=null)}function sS(i){let t=_.books.get(i);if(!t)return;m0(),t.coverAng=0,t.backAng=0,t.frontV=t.backV=0,t.glow.material.opacity=0,t.grp.scale.setScalar(1),t.state==="opening"&&(t.state="shelf",(t.slot<0||Xr(t).has(t.slot))&&(t.slot=eh(Xr(t))),$r(t,"kin")),Zr();let e=t.target;t.grp.position.copy(e),_.dim=0,_.fade=0,_.dirty=!0}function gd(){return _.hoop||(_.hoop=Vm(_,{woodMat:ms,glowTex:_.tex.glow,dotTex:_.tex.dot}),_.hoopBest&&(_.hoop.best=_.hoopBest),la(_.hoop)),_.hoop}function xd(){return _.nook&&(_.nook.wood||!_.woodReady)||(_.nook&&(_.scene.remove(_.nook.G),_.nook.G.traverse(i=>{i.geometry&&i.geometry.dispose()})),_.nook=t0(_,{woodMat:ms,glowTex:_.tex.glow,shaftTex:_.tex.shaft,rugTex:_.tex.rug,paperTex:_.tex.paper}),_.nook.wood=!!_.woodReady),_.nook}function Sd(){let i=_.key.shadow.camera;if(_.view==="nook"){_.scene.fog.near=7,_.scene.fog.far=24,i.top=5,i.bottom=-3,i.left=-4,i.right=4,i.far=22,_.camera.fov=50,_.dust.material.uniforms.uBox.value.set(5,5,6),i.updateProjectionMatrix(),_.camera.updateProjectionMatrix();return}if(_.view==="hoops")_.scene.fog.near=16,_.scene.fog.far=40,i.top=6,i.bottom=-6,i.left=-7,i.right=7,i.far=30,_.camera.fov=58;else{_.camera.fov=44,Yr();return}i.updateProjectionMatrix(),_.camera.updateProjectionMatrix(),_.dust.material.uniforms.uBox.value.set(9,6,9)}function pa(i){_.cb.onHoop&&_.cb.onHoop(i,fd(_.hoop))}var ci={p:new N,t:new N},ha=new Ve,jc=new Ge;function g0(i){if(!_.active){_.raf=0;return}_.raf=requestAnimationFrame(g0);let t=Math.min(.05,(i-(_.last||i))/1e3);_.last=i;let e=_.canvas.clientWidth,n=_.canvas.clientHeight;e&&n&&(e!==_.lastW||n!==_.lastH)&&(_.lastW=e,_.lastH=n,Yr()),_.time+=t;let s=_.mode==="hoops"?"hoops":_.mode==="home"?"nook":"room";s!==_.view?(_.xfading=!0,_.xf=Math.min(1,_.xf+t/.22),_.xf>=1&&(s==="hoops"&&gd(),s==="nook"&&xd(),_.view=s,Sd())):_.xf>0&&(_.xf=Math.max(0,_.xf-t/.3),_.xf===0&&(_.xfading=!1));let r=1;if(_.modeT!==r&&(_.modeT=r>_.modeT?Math.min(1,_.modeT+t/.55):Math.max(0,_.modeT-t/.55)),isFinite(_.scroll)||(_.scroll=0),isFinite(_.scrollVel)||(_.scrollVel=0),(!_.ptr||_.ptr.mode!=="scroll")&&(_.scroll+=_.scrollVel*t,_.scrollVel*=Math.pow(.04,t),_.scroll<_.scrollMin&&(_.scroll=ca(_.scroll,_.scrollMin,1-Math.pow(5e-4,t)),_.scrollVel=0),_.scroll>_.scrollMax&&(_.scroll=ca(_.scroll,_.scrollMax,1-Math.pow(5e-4,t)),_.scrollVel=0)),_.drag){let h=_.canvas.clientHeight,f=_.drag.sy,d=90;f<_.insetTop+d?_.scroll=nn(_.scroll-(1-(f-_.insetTop)/d)*3.5*t,_.scrollMin,_.scrollMax):f>h-_.insetBot-d&&(_.scroll=nn(_.scroll+(1-(h-_.insetBot-f)/d)*3.5*t,_.scrollMin,_.scrollMax)),_.drag.goal.copy(Md(_.drag.sx,_.drag.sy,fa)),bd()}if(_.view==="hoops"&&_.hoop)ci.p.copy(_.hoop.cam.p),ci.t.copy(_.hoop.cam.t);else if(_.view==="nook"&&_.nook)xd(),ci.p.copy(_.nook.pose.p),ci.t.copy(_.nook.pose.t),ci.p.x+=Math.sin(_.time*.11)*.08,ci.p.y+=Math.sin(_.time*.17)*.04;else if(_.closeup){let h=_.closeup.grp.position;ci.t.copy(h),ci.p.set(h.x-1.5,h.y+.35,h.z+2.4)}else tS(ci);for(_.camera.position.copy(ci.p),_.camera.position.x+=Math.sin(_.time*.23)*.012,_.camera.position.y+=Math.sin(_.time*.31)*.008,_.camera.lookAt(ci.t);_.knock.length;){let h=_.knock.shift();if(h.b.state!=="shelf")continue;h.b.slot=-1;let f=h.v;Qc(h.b,new C(f.x*.5,f.y*.3+1,f.z*.5),new C(Math.random()*3,Math.random()*3,Math.random()*3)),md()}if(_.drag){let h=_.drag.b,f=h.grp,d=f.position.clone();f.position.lerp(_.drag.goal,1-Math.pow(1e-4,t));let p=f.position.clone().sub(d).divideScalar(Math.max(t,.001));jc.set(nn(-p.y*.05,-.5,.5)+.15,nn(p.x*.04,-.5,.5),nn(-p.x*.06,-.6,.6)),ha.setFromEuler(jc),f.quaternion.slerp(ha,1-Math.pow(.002,t)),f.scale.setScalar(ca(f.scale.x,1.12,1-Math.pow(.001,t))),h.body&&(h.body.position.copy(f.position),h.body.quaternion.copy(f.quaternion),h.body.velocity.set(p.x,p.y,p.z)),h.coverVel+=nn(p.length()*.02,0,.3)*t*8}let o=!1;for(let h of _.books.values())if(h.state==="loose"&&h.body&&h.body.sleepState!==ne.SLEEPING){o=!0;break}o||_.drag?(_.world.step(1/60,t,3),_.dirty=!0,_.settled=!1):_.settled||(_.settled=!0,md());for(let h of _.books.values()){if(h.state==="shelf"){let f=h.grp;f.position.lerp(h.target,1-Math.pow(2e-5,t)),jc.set(h.lean,h.yaw,0),ha.setFromEuler(jc),f.quaternion.slerp(ha,1-Math.pow(5e-4,t)),f.scale.setScalar(ca(f.scale.x,1,1-Math.pow(.001,t))),h.body&&(h.body.position.copy(h.target),h.body.quaternion.copy(ha)),h.plate.visible=!0,h.plate.position.set(h.target.x,h.target.y-h.h/2-qs*.62,ln/2+.046),h.plate.scale.setScalar(.85)}else if(h.plate.visible=!1,h.state==="loose"&&h.body){h.grp.position.copy(h.body.position),h.grp.quaternion.copy(h.body.quaternion),h.grp.scale.setScalar(ca(h.grp.scale.x,1,.2));let f=h.body.angularVelocity.length(),d=h.body.velocity.length();h.body.sleepState!==ne.SLEEPING&&(h.coverVel+=nn(f*.05+d*.02,0,.6)*t*10)}if(h.state!=="opening"){let f=nn(h.coverVel,0,1.3);h.coverVel*=Math.pow(.08,t);let d=-f*(.75+.25*Math.sin(_.time*7.1+h.ph)),p=f*(.6+.4*Math.sin(_.time*5.7+h.ph*1.7));h.frontV+=((d-h.coverAng)*70-h.frontV*9)*t,h.coverAng=nn(h.coverAng+h.frontV*t,-2.9,0),h.backV+=((p-h.backAng)*55-h.backV*8)*t,h.backAng=nn(h.backAng+h.backV*t,0,2.9),(h.coverAng===0||h.coverAng===-2.9)&&(h.frontV*=-.3),(h.backAng===0||h.backAng===2.9)&&(h.backV*=-.3)}h.hinge.rotation.y=h.coverAng,h.backHinge.rotation.y=h.backAng}iS(i,t),_.view==="hoops"&&_.hoop&&Zm(_.hoop,t,_.camera,pa);let a=_.camera.position.y-.12;if(_.view==="nook"&&_.nook){let h=Gr;e0(_.nook,_.time),_.key.position.set(h-1.6,6.5,-4.5),_.key.target.position.set(h+.6,0,2.2),_.key.target.updateMatrixWorld(),_.lampL.position.copy(_.nook.lampPos),_.lampR.position.set(h+1.6,2.6,2.2)}else if(_.view==="hoops"){let h=Xi;_.key.position.set(h-4,9,7),_.key.target.position.set(h,1.5,1.5),_.key.target.updateMatrixWorld(),_.lampL.position.set(h-2.6,3.6,.6),_.lampR.position.set(h+2.6,3.2,1.2)}else _.key.position.set(-3.2,a+4.5,4.5),_.key.target.position.set(.3,a-.6,0),_.key.target.updateMatrixWorld(),_.lampL.position.set(-_.caseW/2-.1,a+1.1,1.4),_.lampR.position.set(_.caseW/2+.2,a-1.2,1.5);let l=.9+Math.sin(_.time*7.3)*.04+Math.sin(_.time*13.1)*.03+Math.sin(_.time*2.1)*.03;_.lampL.intensity=2.3*l,_.lampR.intensity=1.7*(1.9-l);for(let h of _.sconces){let f=.85+Math.sin(_.time*9+h.ph)*.08+Math.sin(_.time*23+h.ph)*.05;h.flame.material.opacity=f,h.core.scale.set(.16*f,.24*f,1)}_.shafts.visible=_.view==="room",_.view==="hoops"?_.shafts.position.set(Xi-1,2.5,1.5):_.shafts.position.set(_.camera.position.x*.5,_.camera.position.y+.4,qr+.5),_.shafts.children.forEach((h,f)=>{h.material.opacity=(.055+Math.sin(_.time*.4+f*1.7)*.02)*(1-_.dim)});let c=_.dust.material.uniforms;c.uTime.value=_.time,c.uOrigin.value.set(_.camera.position.x,_.camera.position.y-.3,qr+1.2),c.uFocus.value=_.dist*.55,c.uAlpha.value=1-_.dim*.7,_.dimPlane.material.opacity=_.dim,_.dimPlane.position.copy(_.camera.position).add(new N(0,0,-(_.opening&&_.opening.od||3)-.5).applyQuaternion(_.camera.quaternion)),_.dimPlane.quaternion.copy(_.camera.quaternion),_.canvas.style.opacity=String(1-Math.max(_.fade,_.xf)),_.renderer.render(_.scene,_.camera)}function rS(i,t){let e=new Fr({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});e.setPixelRatio(Math.min(devicePixelRatio||1,2)),e.outputColorSpace=Se,e.toneMapping=Us,e.toneMappingExposure=1.45,e.shadowMap.enabled=!0,e.shadowMap.type=Fs;let n=new Li;n.background=new wt(853764),n.fog=new Ts(853764,12,30);let s=new on(44,1,.05,80),r=new Vr({gravity:new C(0,C1,0)});r.allowSleep=!0,r.broadphase=new kr(r);let o=new ai("m");r.addContactMaterial(new oi(o,o,{friction:.45,restitution:.22})),r.defaultContactMaterial.friction=.45,_={canvas:i,renderer:e,scene:n,camera:s,world:r,physMat:o,cb:t||{},books:new Map,order:[],cols:3,rows:0,caseBodies:[],knock:[],scroll:0,scrollVel:0,scrollMin:0,scrollMax:0,insetTop:120,insetBot:100,mode:"library",view:"room",xf:0,xfading:!1,modeT:1,time:0,active:!1,dim:0,fade:0,dirty:!0,settled:!0,sconces:[]},_.tex={wood:n0(t.assetBase+"wood.jpg"),woodBump:n0(t.assetBase+"wood_bump.jpg",!1),edge:I1(),paper:N1(),dot:l0(),glow:F1(),rug:H1()},_.paperInside=new Bt({map:_.tex.paper,roughness:.95}),n.add(new Ui(16769720,2757640,.75));let a=new Ns(16766362,3.2);a.castShadow=!0,a.shadow.mapSize.set(1024,1024);let l=a.shadow.camera;l.left=-3,l.right=3,l.top=4,l.bottom=-4,l.near=1,l.far=14,a.shadow.bias=-8e-4,a.shadow.normalBias=.02,a.shadow.radius=4,n.add(a),n.add(a.target),_.key=a,_.lampL=new _n(16751168,2.3,5.5,1.6),n.add(_.lampL),_.lampR=new _n(16747056,1.7,5,1.6),n.add(_.lampR);let c=new Me,h=L1();_.tex.shaft=h;for(let f=0;f<3;f++){let d=new et(new $t(.55+f*.25,7),new Ze({map:h,color:16765066,transparent:!0,opacity:.06,depthWrite:!1,blending:We,side:je}));d.position.set(-1.3+f*.75,1.6,-.2-f*.25),d.rotation.z=-.55,c.add(d)}n.add(c),_.shafts=c,_.dust=U1(260),n.add(_.dust),_.dimPlane=new et(new $t(30,30),new Ze({color:525314,transparent:!0,opacity:0,depthWrite:!1})),_.dimPlane.renderOrder=5,n.add(_.dimPlane),yd(4),_.optEl=document.createElement("div"),_.optEl.className="l3-opt",_.optEl.innerHTML="<span>\u22EF</span> Book options",_.optEl.hidden=!0,i.parentElement.appendChild(_.optEl),i.style.touchAction="none",i.addEventListener("pointerdown",Z1),i.addEventListener("pointermove",$1),i.addEventListener("pointerup",s0),i.addEventListener("pointercancel",s0),addEventListener("resize",()=>setTimeout(Yr,50)),Yr()}function oS(i,t={}){if(!_)return;t.cols&&t.cols!==_.cols&&(_.cols=t.cols);let e=new Set(i.map(a=>a.id));for(let[a,l]of _.books)e.has(a)||(i0(l),_.books.delete(a));let n=t.loose||{};for(let a of i){let l=_.books.get(a.id);if(l&&l.state==="shelf"&&(l.info.swell||0)!==(a.swell||0)){let c=l.slot;i0(l),_.books.delete(a.id),l=null,_.reslot=_.reslot||{},_.reslot[a.id]=c}if(l)c0(l,a);else{l=k1(a),_.books.set(a.id,l),_.reslot&&_.reslot[a.id]!=null&&(l.slot=_.reslot[a.id],delete _.reslot[a.id]);let c=n[a.id];c&&(l.grp.position.set(c[0],c[1],c[2]),l.grp.quaternion.set(c[3],c[4],c[5],c[6]),Qc(l))}}let s=t.slots||{},r=new Set;for(let a of i){let l=_.books.get(a.id);if(l.state!=="shelf")continue;let c=s[a.id];Number.isInteger(c)&&c>=0&&!r.has(c)?(l.slot=c,r.add(c)):l.slot>=0&&!r.has(l.slot)?r.add(l.slot):l.slot=-1}for(let a of i){let l=_.books.get(a.id);if(l.state==="shelf"&&l.slot<0){let c=0;for(;r.has(c);)c++;l.slot=c,r.add(c)}}for(let a of _.books.values())a.state==="shelf"&&!a.body&&$r(a,"kin");let o=!_.rows||_.firstLayout!==!0;if(f0(),Zr(),Yr(),o){for(let a of _.books.values())a.state==="shelf"&&a.grp.position.copy(a.target);_.firstLayout=!0}for(let a of _.books.values())a.state==="shelf"&&a.grp.position.lengthSq()===0&&a.grp.position.copy(a.target);_.dirty=!0}function aS(i,t){_&&(_.insetTop=i,_.insetBot=t,Yr())}function lS(i,t){_&&(_.mode=i,t&&(_.view=i==="hoops"?"hoops":i==="home"?"nook":"room",_.view==="hoops"&&gd(),_.view==="nook"&&xd(),Sd()),i==="hoops"&&_.woodReady&&gd())}function cS(i){_&&_.hoop&&(Kc(_.hoop,_.hoop.spot+i),pa({type:"spot"}))}function hS(){_&&_.hoop&&($m(_.hoop),pa({type:"reset"}))}function uS(){return _&&_.hoop?fd(_.hoop):null}function dS(i){_&&(_.hoopBest=i,_.hoop&&(_.hoop.best=Math.max(_.hoop.best,i)))}function fS(i,t){_&&_.hoop&&(la(_.hoop),_.hoop.ready.position.copy(_.camera.position).add(new N(0,-.34,-.85).applyQuaternion(_.camera.quaternion)),dd(_.hoop,i,t,pa))}function pS(i){_&&(_.active=i,i&&!_.raf&&(_.last=0,_.raf=requestAnimationFrame(g0)))}function mS(i){return eS(i)}function gS(i){sS(i)}function xS(i){_&&_.optEl&&(_.optEl.hidden=!i,_.optEl.classList.remove("hot"))}function vS(i){let t=_&&_.books.get(i);if(!t)return null;let e=t.grp.position.clone().project(_.camera),n=_.canvas.getBoundingClientRect();return{x:(e.x+1)/2*n.width+n.left,y:(1-e.y)/2*n.height+n.top}}function yS(){_&&(_.scroll=0,_.scrollVel=0)}function _S(){return _?{calls:_.renderer.info.render.calls,tris:_.renderer.info.render.triangles,books:_.books.size,rows:_.rows,scroll:_.scroll,scrollMax:_.scrollMax,order:_.order.slice(),states:[..._.books.values()].map(i=>i.state)}:null}function MS(){return _}function bS(i,t,e){let n=_.books.get(i);n&&(_.drag={b:n,goal:n.grp.position.clone(),insert:null,sx:0,sy:0,wasShelf:!0,from:n.slot},n.state="held",n.grp.position.z=fa,$r(n,"kin"),wd(200,400,{vx:t,vy:e}))}function wS(i,t){let e=_.books.get(i);if(!e)return;let n=e.state==="shelf"?e.slot:-1;e.state="held",_.drag={b:e,goal:e.grp.position.clone(),insert:t,plan:h0(t,e,n),from:n,sx:0,sy:0,wasShelf:n>=0},wd(200,400,{vx:0,vy:0})}function SS(i){let t=_.books.get(i);_.closeup=t}var Wd={};nf(Wd,{_ballScreen:()=>qE,_burn:()=>VE,_close:()=>YE,_hold:()=>HE,_poke:()=>kE,_screen:()=>OE,_soak:()=>XE,_standScreen:()=>GE,_throw:()=>zE,_throwBall:()=>WE,active:()=>UE,close:()=>NE,init:()=>PE,open:()=>IE,refreshPages:()=>FE,setPage:()=>LE,setView:()=>BE,state:()=>DE,turnPage:()=>sh});var Zn=Math.PI;function xs(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ma(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function ga(i,t=!0,e){let n=new Bn(i);return t&&(n.colorSpace=Se),n.anisotropy=8,e&&(n.wrapS=n.wrapT=wn),n}var St={porchY:0,edgeZ:-1.3,eaveZ:-1.65,eaveY:1.5,groundY:-.5,porchW:4.5,puddles:[{x:.1,z:-5.6,rx:1.35,rz:.85},{x:-2.25,z:-4.3,rx:.55,rz:.3},{x:2.5,z:-7.3,rx:.75,rz:.38}]};function ih(i,t,e=0){for(let n of St.puddles)if(((i-n.x)/(n.rx+e))**2+((t-n.z)/(n.rz+e))**2<.8)return n;return null}var M0=`
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}`;function ES(){let t=ma(1024,1024),e=ma(1024,1024),n=t.getContext("2d"),s=e.getContext("2d"),r=xs(41);n.fillStyle="#4b4c4a",n.fillRect(0,0,1024,1024),s.fillStyle="#808080",s.fillRect(0,0,1024,1024);for(let o=0;o<1024;o+=16){for(let[a,l,c]of[["rgba(0,0,0,.28)",0,5],["rgba(255,255,255,.07)",7,4]]){n.strokeStyle=a,n.lineWidth=c,n.beginPath();for(let h=0;h<=1024;h+=16){let f=o+l+Math.sin(h*.011+o*.3)*1.2;h?n.lineTo(h,f):n.moveTo(h,f)}n.stroke()}s.strokeStyle="rgba(0,0,0,.55)",s.lineWidth=6,s.beginPath(),s.moveTo(0,o+1),s.lineTo(1024,o+1),s.stroke(),s.strokeStyle="rgba(255,255,255,.35)",s.lineWidth=5,s.beginPath(),s.moveTo(0,o+9),s.lineTo(1024,o+9),s.stroke()}for(let o=0;o<26e3;o++){let a=r()*1024,l=r()*1024,c=1+r()*2.6,h=30+r()*45,f=r()<.5;n.fillStyle=`hsl(${30+r()*30},${4+r()*6}%,${f?h*.7:h}%)`,n.beginPath(),n.ellipse(a,l,c,c*(.6+r()*.4),r()*3,0,7),n.fill(),r()<.3&&(n.fillStyle="rgba(255,255,255,.18)",n.fillRect(a-c*.3,l-c*.5,1,1)),s.fillStyle=`rgba(255,255,255,${.1+r()*.2})`,s.beginPath(),s.arc(a,l,c,0,7),s.fill()}return{map:ga(t,!0,1),bump:ga(e,!1,1)}}function Ad(i,t,e,n=256,s=6e3){let r=ma(n,n),o=r.getContext("2d"),a=xs(e);o.fillStyle=i,o.fillRect(0,0,n,n);for(let l=0;l<s;l++){let c=a();o.fillStyle=t(c,a),o.fillRect(a()*n,a()*n,1+a()*3,1+a()*3)}return ga(r,!0,1)}var TS=()=>Ad("#3e5a26",(i,t)=>`hsla(${80+t()*30},${35+t()*25}%,${16+i*26}%,.7)`,7,256,9e3),nh=(i,t)=>Ad(`hsl(${i},38%,${t}%)`,(e,n)=>`hsla(${i-10+n()*25},${30+n()*30}%,${t*.5+e*t*1.1}%,.75)`,i|0,256,7e3),AS=()=>Ad("#6c6d68",(i,t)=>t()<.12?`hsla(90,30%,${25+i*15}%,.5)`:`hsla(40,${t()*8}%,${25+i*45}%,.45)`,13,256,9e3);function x0(){let i=ma(256,512),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,512);e.addColorStop(0,"#f6d9a2"),e.addColorStop(1,"#e8b56a"),t.fillStyle=e,t.fillRect(0,0,256,512),t.strokeStyle="#3a2716",t.lineWidth=7;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,512),t.stroke();for(let n=0;n<=512;n+=64)t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();return ga(i)}function RS(i=3,t=.18,e=3.1){let n=new as(1,i),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r),c=1+t*(Math.sin(o*e*1.7+a*2.3)*Math.sin(a*e*1.3+l*2.9)*Math.sin(l*e*1.9+o*1.1))+t*.5*Math.sin(o*11+l*13+a*7);s.setXYZ(r,o*c,a*c,l*c)}return n.computeVertexNormals(),n}function Td(i,t=.6){let e=new as(1,2),n=e.attributes.position,s=i*1.37;for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),l=n.getZ(r),c=1+.22*Math.sin(o*2.3+s)*Math.cos(l*2.1-s)+.1*Math.sin(a*5+o*4+s);n.setXYZ(r,o*c,Math.max(-.2,a)*c*t,l*c)}return e.computeVertexNormals(),e}function v0(){return new $e({uniforms:{T:{value:0}},side:Je,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision mediump float;varying vec3 vD;uniform float T;${M0}
void main(){float y=vD.y;vec2 q=vD.xz/(max(y,0.)+.18)*1.4+vec2(T*.012,T*.004);
 float c=fbm(q)*.75+fbm(q*2.7-vec2(T*.02,0.))*.35;
 vec3 lo=vec3(.42,.46,.49),hi=vec3(.74,.77,.79);
 vec3 col=mix(lo,hi,smoothstep(.35,.85,c));
 col=mix(col,vec3(.6,.64,.66),smoothstep(.25,-.02,y)); // rain haze at the horizon
 gl_FragColor=vec4(col,1.);}`})}function CS(i,t){return new $e({uniforms:{T:i.T,IMP:i.IMP,C:{value:new Ie(t.x,t.z,t.rx,t.rz)},FOG:i.FOG},transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW;varying float vZ;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 v=viewMatrix*w;vZ=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:`precision highp float;varying vec3 vW;varying float vZ;uniform float T;uniform vec4 IMP[6];uniform vec4 C;uniform vec4 FOG;${M0}
vec2 rings(vec2 p,float sc,float sp){vec2 g=floor(p/sc),acc=vec2(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 c=g+vec2(float(i),float(j));vec2 hh=h2(c);vec2 ctr=(c+hh)*sc;
  float ph=fract(T*sp+hh.x*7.3+hh.y*3.1);vec2 d=p-ctr;float L=length(d)+1e-4;float r=ph*sc*.55;
  float w=exp(-pow((L-r)*90./sc*.35,2.))*(1.-ph)*(1.-ph);acc+=d/L*w*sin((L-r)*120.);}
 return acc;}
void main(){
 vec2 e=(vW.xz-C.xy)/C.zw;float ang=atan(e.y,e.x);float edge=.88+.09*sin(ang*3.+C.x*7.)+.05*sin(ang*7.+C.y*3.);
 float L=length(e);float a=smoothstep(edge,edge-.08,L);if(a<.01)discard;
 vec2 nr=rings(vW.xz,.22,1.15)*.16+rings(vW.xz+7.,.13,1.6)*.1;
 for(int k=0;k<6;k++){vec4 I=IMP[k];float age=T-I.z;if(I.w<=0.||age<0.||age>4.)continue;vec2 d=vW.xz-I.xy;float dl=length(d)+1e-4;float r=age*.45;
  nr+=d/dl*sin((dl-r)*55.)*exp(-pow((dl-r)*7.,2.))*exp(-age*1.1)*I.w*.6;}
 vec3 n=normalize(vec3(nr.x,1.,nr.y));vec3 v=normalize(cameraPosition-vW);vec3 r=reflect(-v,n);
 float fres=.25+.75*pow(1.-max(dot(n,v),0.),3.);
 float trees=smoothstep(.02,.2,r.y);vec3 sky=mix(vec3(.17,.2,.17),mix(vec3(.6,.64,.66),vec3(.72,.75,.77),smoothstep(.2,.7,r.y)),trees);
 sky+=vec3(1.,.72,.4)*.15*smoothstep(.97,1.,dot(r,normalize(vec3(-.25,.12,-1.))));
 vec3 col=mix(vec3(.07,.075,.07),sky*.92,fres);
 col+=vec3(.7)*smoothstep(.05,.3,length(nr))*.12;
 col=mix(col,FOG.rgb,smoothstep(3.,FOG.a,vZ)*.85);
 gl_FragColor=vec4(col,a*.95);
}`})}function y0(i,t,e){let n=xs(e.seed||5),s=new Float32Array(i*6),r=new Float32Array(i*8),o=new Float32Array(i*2);for(let h=0;h<i;h++){let f=e.xs?e.xs(h,n):t.x0+n()*(t.x1-t.x0),d=e.zs?e.zs(h,n):t.z0+Math.pow(n(),e.bias||1.5)*(t.z1-t.z0),p=n(),g=e.sp*(.8+n()*.4);for(let v=0;v<2;v++)r.set([f,p,d,g],(h*2+v)*4),o[h*2+v]=v}let a=new Re;a.setAttribute("position",new Le(s,3)),a.setAttribute("a",new Le(r,4)),a.setAttribute("e",new Le(o,1));let l=new $e({uniforms:{T:e.T,Y0:{value:t.y0},Y1:{value:t.y1},LEN:{value:e.len},AL:{value:e.alpha}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 a;attribute float e;uniform float T,Y0,Y1,LEN;varying float vA;
void main(){float H=Y1-Y0;float y=Y0+mod(a.y*H-T*a.w,H);vec3 p=vec3(a.x+(y-Y0)*.04,y+e*LEN*a.w/7.,a.z);
 vA=1.-e*.85;vec4 mv=modelViewMatrix*vec4(p,1.);vA*=smoothstep(30.,6.,-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"precision mediump float;varying float vA;uniform float AL;void main(){gl_FragColor=vec4(.82,.86,.9,vA*AL);}"}),c=new Rs(a,l);return c.frustumCulled=!1,c}var b0={value:600};function _0(i,t,e,n=1){let s=xs(77),r=new Float32Array(i*3),o=new Float32Array(i);for(let h=0;h<i;h++){let f=e(s);r.set(f,h*3),o[h]=s()}let a=new Re;a.setAttribute("position",new Le(r,3)),a.setAttribute("s",new Le(o,1));let l=new $e({uniforms:{T:t,SZ:{value:n},PX:b0},transparent:!0,depthWrite:!1,vertexShader:`attribute float s;uniform float T,SZ,PX;varying float vT;
float hh(float n){return fract(sin(n)*43758.5453);}
void main(){float c=T*1.6+s*17.;float k=floor(c);vT=fract(c);vec3 p=position+vec3(hh(k+s*91.)-.5,0.,hh(k*1.3+s*37.)-.5)*.6;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(.02+vT*.09)*SZ*PX/-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:`precision mediump float;varying float vT;void main(){vec2 q=gl_PointCoord*2.-1.;q.y*=2.4;float d=length(q);
 float a=smoothstep(.55,.85,d)*smoothstep(1.,.85,d)*(1.-vT)*.55;if(a<.01)discard;gl_FragColor=vec4(.85,.88,.9,a);}`}),c=new Fn(a,l);return c.frustumCulled=!1,c}function w0(i,t,e){let n=new Me;i.add(n);let s={value:0},r={value:Array.from({length:6},()=>new Ie(0,0,-99,0))},o={value:new Ie(.486,.525,.545,24)},a={T:s,IMP:r,FOG:o},l=null;try{let S=new Li;S.add(new et(new En(10,32,16),v0()));let z=new et(new Bi(10,24),new Ze({color:1842971}));z.rotation.x=-Zn/2,z.position.y=-.4,S.add(z);let Q=new Lr(t);l=Q.fromScene(S,.03).texture,Q.dispose()}catch{}let c=S=>new Bt(Object.assign({envMap:l,envMapIntensity:.7},S)),h=new et(new En(26,32,16),v0());h.renderOrder=-1,n.add(h);let f=new gi().load(e+"wood.jpg");f.colorSpace=Se,f.wrapS=f.wrapT=wn,f.repeat.set(3,1.4),f.anisotropy=8;let d=new gi().load(e+"wood_bump.jpg");d.wrapS=d.wrapT=wn,d.repeat.copy(f.repeat);let p=c({map:f,bumpMap:d,bumpScale:1.5,color:8018498,roughness:.42}),g=new et(new ae(St.porchW*2,.08,2.9),p);g.position.set(0,-.04,St.edgeZ+1.45),n.add(g);let v=c({map:f,color:3877406,roughness:.55}),m=new et(new ae(St.porchW*2,.2,.14),v);m.position.set(0,-.15,St.edgeZ+.05),n.add(m);let x=new et(new $t(St.porchW*2,.3),new Ze({color:723464}));x.position.set(0,-.4,St.edgeZ+.12),n.add(x);for(let S of[-2.1,.4,3.3]){let z=new et(new ae(.11,St.eaveY+.2,.11),v);z.position.set(S,(St.eaveY+.2)/2-.02,St.edgeZ+.07),n.add(z)}let y=new Bt({color:2759956,roughness:.8}),w=new et(new $t(St.porchW*2.2,3.6),y);w.position.set(0,St.eaveY+.32,St.eaveZ+1.75),w.rotation.x=Zn/2-.17,n.add(w);for(let S=-4.8;S<=4.8;S+=.32){let z=new et(new ae(.05,.07,3.6),y);z.position.set(S,St.eaveY+.27,St.eaveZ+1.75),z.rotation.x=-.17,n.add(z)}let b=new et(new ae(St.porchW*2.2,.16,.05),v);b.position.set(0,St.eaveY+.02,St.eaveZ),n.add(b);let A=new et(new ae(St.porchW*2,.1,.1),v);A.position.set(0,St.eaveY-.05,St.edgeZ+.07),n.add(A);let T=new et(new $t(2.6,1.85),new Bt({map:x0(),emissive:16760944,emissiveIntensity:.9,emissiveMap:null,roughness:1}));T.material.emissiveMap=T.material.map,T.position.set(1.15,.93,1.6),T.rotation.y=Zn,n.add(T);let M=ES();M.map.repeat.set(6,5),M.bump.repeat.set(6,5);let E=new et(new $t(30,25),c({map:M.map,bumpMap:M.bump,bumpScale:2.5,color:6974052,roughness:.78,envMapIntensity:.12}));E.rotation.x=-Zn/2,E.position.set(0,St.groundY,-12.4),n.add(E);let F=St.puddles.map(S=>{let z=new et(new $t(S.rx*2.3,S.rz*2.3),CS(a,S));return z.rotation.x=-Zn/2,z.position.set(S.x,St.groundY+.006,S.z),z.renderOrder=1,n.add(z),z}),I=c({map:AS(),color:10132114,roughness:.5,envMapIntensity:.5}),B=new Bt({map:TS(),color:11057296,roughness:.95});[[-.45,-1.85,.26],[-.75,-2.55,.24],[-.5,-3.3,.27],[-.95,-4,.23],[-1.35,-4.75,.25]].forEach(([S,z,Q],K)=>{let ct=new et(Td(K+3,.25),I);ct.scale.set(Q,Q,Q*.85),ct.position.set(S,St.groundY-.01,z),ct.rotation.y=K,n.add(ct)}),[[1.2,-4.6,.32],[-1.9,-6,.45],[2.1,-5.4,.25],[.9,-8.2,.5],[-3.2,-7.4,.38]].forEach(([S,z,Q],K)=>{let ct=new et(Td(K+11,.7),I);ct.scale.setScalar(Q),ct.position.set(S,St.groundY-.05,z),ct.rotation.y=K*1.7,n.add(ct);let ht=new et(Td(K+31,.35),B);ht.scale.set(Q*.8,Q*.8,Q*.75),ht.position.set(S+.02,St.groundY+Q*.35,z),n.add(ht)});let H=RS(3,.12,2.4);[[1.9,-6.4,.75,.35],[-.8,-7.6,.9,.38],[2.9,-8.6,.8,.4],[-2.6,-8.4,.7,.3],[.4,-7,.45,.18]].forEach(([S,z,Q,K])=>{let ct=new et(H,B);ct.scale.set(Q,K,Q*.8),ct.position.set(S,St.groundY-.03,z),n.add(ct)});let O=new Bt({map:nh(105,22),color:13161648,roughness:.9});[[2.4,-6.2,.55],[1.6,-7,.45],[-2.2,-7.2,.5],[-1.4,-8.2,.62],[3.6,-6.8,.6],[-3.5,-6,.55]].forEach(([S,z,Q],K)=>{let ct=new et(H,O);ct.scale.set(Q,Q*.7,Q*.85),ct.position.set(S,St.groundY+Q*.35,z),ct.rotation.y=K,n.add(ct)});let P=new Me;P.position.set(-1.45,St.groundY,-6.55),n.add(P);let D=I,U=(S,z,Q=1,K=Q)=>{let ct=new et(S,D);return ct.position.y=z,ct.scale.set(Q,1,K),P.add(ct),ct};U(new fe(.24,.27,.12,6),.06),U(new fe(.075,.09,.5,10),.37),U(new fe(.22,.16,.09,6),.66),U(new ae(.24,.24,.24),.82),U(new fe(.04,.36,.2,6),1.04),U(new En(.05,10,8),1.17);let q=new Ze({color:16757335});for(let S=0;S<4;S++){let z=new et(new $t(.13,.13),q),Q=S*Zn/2;z.position.set(Math.sin(Q)*.1205,.82,Math.cos(Q)*.1205),z.rotation.y=Q,P.add(z)}let J=new _n(16754768,1.6,4,1.6);J.position.set(-1.45,St.groundY+.82,-6.3),n.add(J);let W=new Bt({color:2826523,roughness:.9}),Z=new Bt({map:nh(110,14),color:11846820,roughness:.9}),j=new Bt({map:nh(88,28),color:13687984,roughness:.9}),rt=(S,z,Q,K,ct,ht,nt=.3)=>{let ot=xs(ht),Mt=[];for(let ft=0;ft<=5;ft++)Mt.push(new N(Math.sin(ft*1.1+ht)*nt*ft/5,ft/5*Q,Math.cos(ft*.9+ht)*nt*.5*ft/5));let k=new os(Mt),lt=new et(new Is(k,16,Q*.03,7),W);lt.position.set(S,St.groundY,z),n.add(lt);for(let ft=0;ft<ct;ft++){let Wt=.45+.55*ft/Math.max(1,ct-1),se=k.getPoint(Math.min(1,Wt)),mt=ot()*Zn*2,Xt=(1-Wt)*Q*.45+.15,Qt=new N(se.x+Math.cos(mt)*Xt,se.y+.05,se.z+Math.sin(mt)*Xt*.6),Ct=new et(new fe(Q*.008,Q*.014,Xt,5),W);Ct.position.set(S+(se.x+Qt.x)/2,St.groundY+(se.y+Qt.y)/2,z+(se.z+Qt.z)/2),Ct.lookAt(S+Qt.x,St.groundY+Qt.y,z+Qt.z),Ct.rotateX(Zn/2),n.add(Ct);let _e=(.35+ot()*.25)*Q*.32+.2,ze=new et(H,K);ze.scale.set(_e,_e*.38,_e*.8),ze.position.set(S+Qt.x,St.groundY+Qt.y+_e*.12,z+Qt.z),ze.rotation.y=ot()*6,n.add(ze)}let it=k.getPoint(1),_t=new et(H,K),gt=Q*.17+.2;_t.scale.set(gt,gt*.5,gt*.8),_t.position.set(S+it.x,St.groundY+it.y+gt*.1,z+it.z),n.add(_t)};rt(-2.6,-8.9,2.6,Z,5,3,.5),rt(2,-9.4,3.2,j,7,8,.35),rt(-.4,-10.2,2.2,Z,4,12,.4),rt(3.9,-7.6,2.4,Z,4,21,.6);let yt=new Bt({map:nh(115,12),color:9083528,roughness:1});for(let S=0;S<14;S++){let z=xs(S+90),Q=new et(H,yt),K=1.4+z()*1.4;Q.scale.set(K,K*(.7+z()*.4),K),Q.position.set(-11+S*1.7+z(),St.groundY+K*.35+z()*.6,-13.5-z()*3.5),n.add(Q)}for(let S=0;S<6;S++){let z=xs(S+140),Q=-9+S*3.4+z(),K=2.6+z()*1.6,ct=new et(new fe(.08,.14,K,6),W);ct.position.set(Q,St.groundY+K/2,-12.6-z()),n.add(ct);let ht=new et(H,yt),nt=1.4+z();ht.scale.set(nt*1.3,nt*.8,nt),ht.position.set(Q,St.groundY+K,-12.6),n.add(ht)}let $=new Bt({color:8220232,roughness:.55}),dt=new fe(.02,.02,1.6,6),bt=-10.9,Ft=Math.round(16/.045),vt=new ss(dt,$,Ft),Ot=new me;for(let S=0;S<Ft;S++)Ot.makeTranslation(-8+S*.045,St.groundY+.8,bt+S%2*.01),vt.setMatrixAt(S,Ot);n.add(vt);for(let S of[.35,.95,1.45]){let z=new et(new fe(.03,.03,16,8),$);z.rotation.z=Zn/2,z.position.set(0,St.groundY+S,bt+.05),n.add(z)}for(let S=-7.2;S<=7.2;S+=1.8){let z=new et(new fe(.045,.045,1.75,8),W);z.position.set(S,St.groundY+.87,bt+.07),n.add(z)}let de=new Me;de.position.set(3.4,St.groundY,-9.6),de.rotation.y=-.5,n.add(de);let Gt=new et(new ae(1.5,1.15,1.2),new Bt({color:4865072,roughness:.9}));Gt.position.y=.575,de.add(Gt);let Pt=new et(new $t(.9,.55),new Ze({map:x0(),color:16765072}));Pt.position.set(0,.65,.601),de.add(Pt);let It=new et(new Io(1.25,.7,4),new Bt({color:2301980,roughness:.6,envMap:l,envMapIntensity:.4}));It.position.y=1.5,It.rotation.y=Zn/4,It.scale.set(1.15,1,1),de.add(It);let st=new _n(16756832,1.2,3,1.5);st.position.set(3.2,St.groundY+.7,-9),n.add(st);let at=y0(2600,{x0:-7,x1:7,z0:St.eaveZ-.05,z1:-15,y0:St.groundY,y1:7},{T:s,sp:7.5,len:.2,alpha:.42,bias:1.6,seed:5});n.add(at);let ut=y0(70,{y0:St.groundY,y1:St.eaveY-.04},{T:s,sp:4.2,len:.09,alpha:.8,seed:9,xs:(S,z)=>-4.5+S*.13+z()*.03,zs:()=>St.eaveZ-.02});n.add(ut);let Et=_0(700,s,S=>{let z=-1.9-Math.pow(S(),1.3)*11;return[(S()-.5)*(6+-z*1.1),St.groundY+.01,z]});n.add(Et);let xt=_0(60,s,S=>[-4.5+S()*9,St.groundY+.01,St.eaveZ-.02],1.3);n.add(xt);let Yt=120,Ut=new Float32Array(Yt*3),jt=[];for(let S=0;S<Yt;S++)jt.push({life:9,x:0,y:-99,z:0,vx:0,vy:0,vz:0});let ce=new Re;ce.setAttribute("position",new Le(Ut,3));let le=new Fn(ce,new Gn({color:13621468,size:.018,transparent:!0,opacity:.8,depthWrite:!1}));le.frustumCulled=!1,n.add(le);let G=0,Oe=0;function he(S,z=1){let Q=Math.round(14+40*z);for(let K=0;K<Q;K++){let ct=jt[G=(G+1)%Yt],ht=Math.random()*Zn*2,nt=(.4+Math.random()*1.2)*(.5+z*.6);Object.assign(ct,{life:0,x:S.x,y:St.groundY+.02,z:S.z,vx:Math.cos(ht)*nt*.6,vz:Math.sin(ht)*nt*.6,vy:1+Math.random()*2.2*z})}Te(S.x,S.z,z)}function Te(S,z,Q=.5){r.value[Oe=(Oe+1)%6].set(S,z,s.value,Q)}let Tt=new Ui(12174796,3948600,1.05);n.add(Tt);let Be=new Ns(14081506,.5);Be.position.set(1.5,6,-2),n.add(Be);let Zt=new _n(16761992,1.3,0,1.4);Zt.position.set(.4,1.3,1.2),n.add(Zt);let te=new pt;function L(S,z,Q){s.value=S,h.material.uniforms.T.value=S,Q&&(t.getDrawingBufferSize(te),b0.value=te.y/(2*Math.tan(Q.fov*Zn/360))),J.intensity=1.6*(.92+.08*Math.sin(S*9.1)*Math.sin(S*3.7));let K=le.geometry.attributes.position;for(let ct=0;ct<Yt;ct++){let ht=jt[ct];ht.life<1.2&&(ht.life+=z,ht.vy-=9.8*z,ht.x+=ht.vx*z,ht.y+=ht.vy*z,ht.z+=ht.vz*z,ht.y<St.groundY&&(ht.life=9,ht.y=-99)),K.setXYZ(ct,ht.x,ht.life<1.2?ht.y:-99,ht.z)}K.needsUpdate=!0}return{grp:n,update:L,splash:he,ripple:Te,envMap:l}}function S0(){let t=ma(512,512),e=t.getContext("2d"),n=xs(4);e.fillStyle="#1d2a44",e.fillRect(0,0,512,512);let s=e.getImageData(0,0,512,512),r=s.data;for(let a=0;a<r.length;a+=4){let l=(n()-.5)*16;r[a]+=l,r[a+1]+=l,r[a+2]+=l*1.2}e.putImageData(s,0,0),e.strokeStyle="rgba(225,228,235,.75)",e.lineWidth=2.2,e.setLineDash([7,5]);for(let a=0;a<=512;a+=32)e.beginPath(),e.moveTo(a,0),e.lineTo(a,512),e.stroke(),e.beginPath(),e.moveTo(0,a),e.lineTo(512,a),e.stroke();e.setLineDash([]),e.lineWidth=2;for(let a=16;a<512;a+=32)for(let l=16;l<512;l+=32)e.beginPath(),e.moveTo(a-6,l),e.lineTo(a+6,l),e.moveTo(a,l-6),e.lineTo(a,l+6),e.stroke();return ga(t,!0,1)}var ie=(i,t,e)=>Math.max(t,Math.min(e,i)),Ys=(i,t,e)=>i+(t-i)*e,hh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Dt=Math.PI,u=null;function uh(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Jn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function bn(i,t=!0,e){let n=new Bn(i);return t&&(n.colorSpace=Se),n.anisotropy=8,e&&(n.wrapS=n.wrapT=wn),n}function E0(i,t=0){let n=Jn(1024,1024),s=Jn(1024,1024),r=n.getContext("2d"),o=s.getContext("2d"),a=uh(i);r.fillStyle="#2c251f",r.fillRect(0,0,1024,1024),o.fillStyle="#000",o.fillRect(0,0,1024,1024);let l=[],c=0;for(;c<1024;){let h=64+a()*60;1024-c-h<50&&(h=1024-c),l.push([c,h]),c+=h}for(let[h,f]of l){let d=-a()*120,p=d,g=[];for(;d<1024+p;){let v=f*(1+a()*1.4);g.push([d,v]),d+=v}for(let[v,m]of g)for(let x of[0,1024,-1024]){let y=v+x+3+a()*3,w=v+x+m-3-a()*3,b=h+3+a()*3,A=h+f-3-a()*3;if(w<0||y>1024)continue;let T=Math.min(w-y,A-b)*(.12+a()*.14),M=()=>(a()-.5)*8,E=[[y+T,b+M()],[(y+w)/2+M()*2,b+M()*.6],[w-T,b+M()],[w+M()*.5,b+T],[w+M()*.6,(b+A)/2],[w+M()*.5,A-T],[w-T,A+M()],[(y+w)/2,A+M()*.6],[y+T,A+M()],[y+M()*.5,A-T],[y+M()*.6,(b+A)/2],[y+M()*.5,b+T]],F=P=>{P.beginPath(),E.forEach((D,U)=>U?P.lineTo(D[0],D[1]):P.moveTo(D[0],D[1])),P.closePath()},I=20+a()*22,B=4+a()*12+t,H=26+a()*22;F(r),r.fillStyle=`hsl(${I},${B}%,${H}%)`,r.fill(),r.save(),F(r),r.clip();let O=r.createLinearGradient(y,b,w*.3+y*.7,A);O.addColorStop(0,"rgba(255,240,220,.12)"),O.addColorStop(1,"rgba(0,0,0,.18)"),r.fillStyle=O,r.fillRect(y-5,b-5,w-y+10,A-b+10);for(let P=0;P<220;P++)r.fillStyle=`rgba(${a()<.55?"0,0,0":"255,235,210"},${a()*.08})`,r.fillRect(y+a()*(w-y),b+a()*(A-b),1+a()*3,1+a()*2.5);for(let P=0;P<3;P++){r.strokeStyle="rgba(0,0,0,.22)",r.lineWidth=1,r.beginPath();let D=y+a()*(w-y),U=b+a()*(A-b);r.moveTo(D,U),r.lineTo(D+(a()-.5)*60,U+(a()-.5)*30),r.stroke()}r.lineWidth=3,r.strokeStyle="rgba(0,0,0,.2)",F(r),r.stroke(),r.restore(),F(o),o.fillStyle=`rgb(${190+a()*50|0},${190+a()*50|0},${190+a()*50|0})`,o.fill(),o.save(),F(o),o.clip(),o.lineWidth=14,o.strokeStyle="rgba(0,0,0,.55)",F(o),o.stroke();for(let P=0;P<160;P++)o.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*.12})`,o.fillRect(y+a()*(w-y),b+a()*(A-b),1+a()*3,1+a()*3);o.restore()}}return{map:bn(n,!0,1),bump:bn(s,!1,1)}}function PS(){let t=Jn(512,512),e=t.getContext("2d");e.fillStyle="#2a2e38",e.fillRect(0,0,512,512);let n=[[0,60,"rgba(70,78,96,.7)"],[90,14,"rgba(150,130,110,.45)"],[140,40,"rgba(25,28,36,.7)"],[210,8,"rgba(160,60,40,.35)"],[260,60,"rgba(70,78,96,.7)"],[350,14,"rgba(150,130,110,.45)"],[400,40,"rgba(25,28,36,.7)"],[470,8,"rgba(160,60,40,.35)"]];for(let[o,a,l]of n)e.fillStyle=l,e.fillRect(o,0,a,512),e.fillRect(0,o,512,a);let s=e.getImageData(0,0,512,512),r=s.data;for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=(a+o)%4<2?10:-10,h=(Math.random()-.5)*26+c;r[l]+=h,r[l+1]+=h,r[l+2]+=h}return e.putImageData(s,0,0),bn(t,!0,1)}function IS(){let i=Jn(256,512),t=i.getContext("2d"),e=uh(3);t.fillStyle="#2b1a0f",t.fillRect(0,0,256,512);for(let n=0;n<300;n++)t.fillStyle=`rgba(${e()<.5?"10,6,3":"90,60,36"},${.2+e()*.4})`,t.fillRect(e()*256,e()*512,2+e()*6,20+e()*90);return bn(i,!0,1)}function NS(){let i=Jn(256,512),t=i.getContext("2d"),e=uh(9);t.fillStyle="#000",t.fillRect(0,0,256,512);for(let n=0;n<90;n++){let s=e()*256,r=e()*512;t.strokeStyle=`rgba(255,${80+e()*100|0},20,${.4+e()*.6})`,t.lineWidth=1+e()*2.5,t.beginPath(),t.moveTo(s,r),t.lineTo(s+(e()-.5)*20,r+10+e()*50),t.stroke()}return bn(i,!0,1)}function LS(){let i=Jn(128,128),t=i.getContext("2d");t.fillStyle="#7a5030",t.fillRect(0,0,128,128);for(let e=1;e<9;e++)t.strokeStyle=`rgba(50,25,10,${.25+e%2*.2})`,t.lineWidth=2,t.beginPath(),t.arc(64,64,e*7,0,7),t.stroke();return t.strokeStyle="#140a05",t.lineWidth=10,t.beginPath(),t.arc(64,64,62,0,7),t.stroke(),bn(i)}function FS(){let i=Jn(256,256),t=i.getContext("2d");t.fillStyle="#4a2414",t.fillRect(0,0,256,256);let e=t.getImageData(0,0,256,256),n=e.data;for(let s=0;s<n.length;s+=4){let r=(Math.random()-.5)*18;n[s]+=r,n[s+1]+=r*.7,n[s+2]+=r*.5}return t.putImageData(e,0,0),bn(i,!0,1)}function BS(){let i=Jn(64,256),t=i.getContext("2d");t.fillStyle="#e9dcc0",t.fillRect(0,0,64,256);for(let e=0;e<64;e++)t.fillStyle=`rgba(120,95,60,${Math.random()*.35})`,t.fillRect(e,0,1,256);return bn(i)}function DS(){let i=Jn(128,128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),bn(i)}function Rd(i){let t=Jn(256,380),e=t.getContext("2d");return e.fillStyle="#f4ecdc",e.fillRect(0,0,256,380),i&&(e.fillStyle="rgba(120,90,50,.45)",e.font="italic 22px Georgia,serif",e.textAlign="center",e.fillText(i,128,196)),bn(t)}var I0=`
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return v;}`;function Ud(i){return new $e({uniforms:{T:{value:0},S:{value:i},P:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision mediump float;varying vec2 vUv;uniform float T,S,P;${I0}
void main(){
 float x=vUv.x,y=vUv.y,t=T+S*13.;
 float base=smoothstep(.0,.3,x)*smoothstep(1.,.7,x);
 float wx=fbm(vec2(x*3.+S,y*2.-t*1.2))-.5;
 float xd=x+wx*.22*y;
 vec2 q=vec2(xd*6.+S*3.,y*3.6-t*2.6);
 float d=fbm(q+vec2(fbm(q*.5+t*.2)*1.5,0.));
 float tong=n(vec2(xd*5.+S*7.,t*1.3))*.7+n(vec2(xd*2.5,t*.6+5.+S))*.3;
 tong=smoothstep(.2,.85,tong);
 float top=(.38+.6*tong)*base*P;
 float heat=1.-y/max(top,.02)+(d-.5)*1.1;
 heat*=smoothstep(0.,.25,base);
 heat=clamp(heat,0.,1.);
 vec3 c=mix(vec3(.5,.04,0.),vec3(1.,.36,.03),smoothstep(.1,.45,heat));
 c=mix(c,vec3(1.,.72,.26),smoothstep(.45,.75,heat));
 c=mix(c,vec3(1.,.94,.75),smoothstep(.85,1.,heat));
 float a=smoothstep(.06,.42,heat);
 gl_FragColor=vec4(c*a*1.25,1.);
}`,transparent:!0,depthWrite:!1,blending:We,side:je})}function US(){return new $e({uniforms:{T:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision mediump float;varying vec2 vUv;uniform float T;${I0}
void main(){vec2 p=vUv*vec2(14.,6.);float c=n(p*2.+vec2(0.,T*.2));float g=n(p*.7-vec2(T*.15,0.));
 float k=smoothstep(.45,.9,c*.6+g*.6);float e=smoothstep(.5,.1,length((vUv-.5)*vec2(1.,1.8)));
 vec3 col=mix(vec3(.08,.05,.04),vec3(1.,.32,.05),k)+vec3(1.,.7,.3)*pow(k,4.)*.6;
 gl_FragColor=vec4(col*e,e);}`,transparent:!0,depthWrite:!1})}var Jt={z:-3,w:1.6,h:1.1,y0:.32,depth:.75};function T0(i,t=1.6){let e=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;for(let r=0;r<s.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=e.getX(r),c=e.getY(r),h=e.getZ(r);a>.5?s.setXY(r,l/t,h/t):o>.5?s.setXY(r,h/t,c/t):s.setXY(r,l/t,c/t)}return i}function Jr(i,t,e,n,s,r){let o=new $t(e-t,s-n);o.translate((t+e)/2,(n+s)/2,r);let a=o.attributes.uv,l=o.attributes.position;for(let c=0;c<a.count;c++)a.setXY(c,l.getX(c)/1.6,l.getY(c)/1.6);return new et(o,i)}function OS(i,t){let e=E0(11),n=E0(23,6),s=new Bt({map:e.map,bumpMap:e.bump,bumpScale:2,roughness:.95,color:11576474}),r=new Bt({map:n.map,bumpMap:n.bump,bumpScale:2,roughness:.95,color:6180936}),{z:o,w:a,h:l,y0:c,depth:h}=Jt,f=-a/2,d=a/2,p=c+l,g=4.5,v=3.4,m=new Me;i.add(m),m.add(Jr(s,-g,f,0,v,o),Jr(s,d,g,0,v,o),Jr(s,f,d,p,v,o),Jr(s,f,d,0,c,o));let x=Jr(r,f+.2,d-.2,c,p,o-h);m.add(x);for(let at of[-1,1]){let ut=new $t(Math.hypot(h,.2),l),Et=new et(ut,r);Et.position.set(at*(a/2-.1),c+l/2,o-h/2),Et.rotation.y=at*(Dt/2-Math.atan2(.2,h)*-1)*-1,Et.rotation.y=-at*(Dt/2)+at*Math.atan2(.2,h),m.add(Et)}let y=new et(new $t(a,h),new Bt({color:2761244,roughness:1}));y.rotation.x=-Dt/2,y.position.set(0,c+.001,o-h/2),m.add(y);let w=new et(new $t(a,h),new Bt({color:788486,roughness:1}));w.rotation.x=Dt/2,w.position.set(0,p,o-h/2),m.add(w);let b=new et(T0(new ae(a+.5,.26,.2)),s);b.position.set(0,p+.13,o+.06),m.add(b);let A=new Bt({map:e.map,bumpMap:e.bump,bumpScale:2,roughness:.9,color:10127480}),T=new et(T0(new ae(a+1.4,c,.75),1.1),A);T.position.set(0,c/2,o+.37),m.add(T);let M=new Ye,E=new gi().load(t+"wood.jpg",at=>{M.image=at.image,M.needsUpdate=!0});E.colorSpace=Se,E.wrapS=E.wrapT=wn,E.repeat.set(3,3),E.anisotropy=8;let F=new et(new $t(12,12),new Bt({map:E,color:6965812,roughness:.8}));F.rotation.x=-Dt/2,F.position.z=-2,m.add(F),M.colorSpace=Se,M.wrapS=M.wrapT=wn,M.repeat.set(4,.5),M.anisotropy=8;let I=new Bt({map:M,color:5913124,roughness:.75}),B=new et(new ae(g*2,.3,.32),I);B.position.set(0,v-.15,o+.12),m.add(B);for(let at of[-1.4,1.4]){let ut=new et(new ae(.28,.26,4),I);ut.position.set(at,v+.1,o+2),m.add(ut)}let H=new et(new $t(12,8),new Bt({color:1313799,roughness:1}));H.rotation.x=Dt/2,H.position.set(0,v+.24,-1),m.add(H);for(let at of[-1,1]){let ut=Jr(s,-4,4,0,v,0);ut.rotation.y=-at*Dt/2,ut.position.set(at*g,0,o+4),ut.scale.set(1,1,1),m.add(ut)}let O=new Bt({color:1315088,roughness:.5,metalness:.7}),P=o-h*.48,D=c+.1;for(let at=0;at<7;at++){let ut=new et(new fe(.009,.009,.34,6),O);ut.rotation.x=Dt/2,ut.position.set(-.33+at*.11,D,P),m.add(ut)}for(let at of[-1,1]){let ut=new et(new fe(.011,.011,.72,6),O);ut.rotation.z=Dt/2,ut.position.set(0,D,P+at*.17),m.add(ut);for(let Et of[-.36,.36]){let xt=new et(new fe(.012,.012,at>0?.26:.14,6),O);if(xt.position.set(Et,D+(at>0?.1:.04),P+at*.17),m.add(xt),at>0){let Ut=new et(new En(.024,10,8),O);Ut.position.set(Et,D+.24,P+.17),m.add(Ut)}let Yt=new et(new fe(.01,.01,.12,6),O);Yt.position.set(Et,c+.05,P+at*.17),m.add(Yt)}}let U=new et(new $t(.9,.5),US());U.rotation.x=-Dt/2,U.position.set(0,c+.006,P),m.add(U);let q=IS(),J=NS(),W=LS(),Z=new Bt({map:q,emissiveMap:J,emissive:16742960,emissiveIntensity:1,roughness:.9,color:9075306}),j=new Bt({map:W,emissiveMap:W,emissive:4200456,roughness:.9}),rt=[[-.05,D+.06,P+.02,.62,.055,0,.25,0],[.05,D+.065,P-.06,.58,.05,0,-.4,.05],[0,D+.14,P-.02,.5,.045,.9,.1,.35]],yt=[];for(let[at,ut,Et,xt,Yt,Ut,jt,ce]of rt){let le=new et(new fe(Yt,Yt*1.08,xt,14,1),[Z,j,j]);le.rotation.set(Ut,jt,Dt/2+ce),le.position.set(at,ut,Et),m.add(le),yt.push({m:le,r:Yt,len:xt,v:new N,roll:0,home:le.position.clone()})}let $=[];[[0,0,.78,1.05,0],[-.12,.03,.55,.8,.6],[.14,-.03,.55,.85,-.55],[0,-.08,.7,.95,.25]].forEach(([at,ut,Et,xt,Yt],Ut)=>{let jt=new et(new $t(Et,xt),Ud(Ut*1.37+.2));jt.position.set(at,D+.04+xt/2,P+ut),jt.rotation.y=Yt,jt.renderOrder=2,jt.userData.home=jt.position.clone(),m.add(jt),$.push(jt)});let bt=DS(),Ft=new Ln(new Sn({map:bt,color:16742960,transparent:!0,opacity:.5,depthWrite:!1,blending:We}));Ft.scale.set(2.6,2,1),Ft.position.set(0,D+.35,P-.3),m.add(Ft);let vt=70,Ot=new Float32Array(vt*3),de=[];for(let at=0;at<vt;at++)de.push({life:Math.random()*3,max:1.5+Math.random()*2,x:0,y:0,z:0,vx:0,vy:0});let Gt=new Re;Gt.setAttribute("position",new Le(Ot,3));let Pt=new Fn(Gt,new Gn({map:bt,color:16752704,size:.025,transparent:!0,depthWrite:!1,blending:We}));m.add(Pt);let It=new _n(16754792,11,0,1.7);It.position.set(0,D+.45,P-.02),m.add(It);let st=new _n(16742960,1.2,0,2);return st.position.set(0,D+.2,P-.1),m.add(st),i.add(new Ui(5914672,1050628,.35)),{flames:$,ember:U,embers:Pt,ev:de,fire:It,fire2:st,halo:Ft,logMat:Z,fz:P,gy:D,logs:yt}}function zS(i){let t=new $t(1.6,1.1,40,30),e=t.attributes.position;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),l=Math.exp(-Math.pow((o-.17)/.17,2))*.07+Math.exp(-Math.pow((o+.17)/.17,2))*.07,c=Math.sin(o*9+a*4)*.012+Math.sin(o*23-a*7)*.005,h=-Math.pow(Math.max(0,Math.abs(o)-.32),2)*1.6;e.setZ(r,l*(1-Math.max(0,a-.2))+c+h)}t.computeVertexNormals();let n=PS();n.repeat.set(2.4,1.7);let s=new et(t,new Bt({map:n,roughness:1,color:12630192}));return s.rotation.x=-Dt/2,s.position.set(0,.44,-.26),i.add(s),s}var we={pw:.16,ph:.235},Qr=.0022,N0=new wt(16769732);function L0(i){let t=new $t(we.pw,we.ph,24,12);return t.translate(i*we.pw/2,0,0),t}function F0(i,t){let e=.0065*(u&&u.crinkle||0);return e?e*Math.min(1,i*4)*(1+Math.sin(i*9+t*26+1.3)*.6+Math.sin(t*41-i*6)*.4)*.5:0}function A0(i,t,e){let n=i.attributes.position;for(let s=0;s<n.count;s++){let r=Math.abs(n.getX(s))/we.pw;n.setZ(s,e-Math.min(e+.001,.007)*Math.exp(-r*12)+.006*Math.sin(Dt*Math.min(1,r*1.1))*(1-r*.4)+F0(r,n.getY(s)))}n.needsUpdate=!0,i.computeVertexNormals()}function xa(i=Wn){return new Bt({roughness:.92,emissive:N0,emissiveIntensity:.3,side:i,alphaTest:.5})}function kS(i){let t=new Me;i.add(t);let e=new Bt({map:FS(),roughness:.7}),n=new Bt({map:BS(),roughness:.95}),s=new Bt({roughness:.55,color:16777215,emissive:16767152,emissiveIntensity:.22}),r=new Bt({map:u.endpaper,roughness:.95}),o=new et(new ae(1,1,.003),e);o.position.z=-.0025,t.add(o);let a=new Me;t.add(a);let l=new et(new ae(1,1,.003),[e,e,e,e,s,r]);a.add(l);let c=new et(new fe(.01,.01,1,12,1,!1,0,Dt),e);c.rotation.y=Dt/2,c.position.z=-.004,t.add(c);let h=[-1,1].map(T=>{let M=new et(new ae(1,1,1),n);return t.add(M),M}),f=T=>{let M=new et(L0(T),xa());return t.add(M),M},d=f(-1),p=f(1),g=new $t(we.pw,we.ph,32,10),v=g.clone(),m=v.attributes.uv;for(let T=0;T<m.count;T++)m.setX(T,1-m.getX(T));let x=new et(g,xa(Wn)),y=new et(v,xa(Je));x.visible=y.visible=!1,t.add(x,y);let w=new _n(16758904,.8,0,1.2);w.position.set(-.2,.28,.38),t.add(w);let b=new _n(16747072,1.4,0,1.4);b.position.set(.35,.05,.5),t.add(b);let A=new Bt({roughness:1,alphaTest:.5,color:16777215});return{grp:t,left:d,right:p,blocks:h,turnF:x,turnB:y,lamp:w,glow:b,back:o,hinge:a,front:l,spine:c,coverMat:s,edge:n,leather:e,body:A,inside:r}}function HS(){let i=u.book,{pw:t,ph:e}=we,n=t+Qr,s=e+Qr*2;i.back.scale.set(n,s,1),i.back.position.x=n/2,i.front.scale.set(n,s,1),i.front.position.x=n/2,i.spine.scale.y=s,i.blocks.forEach((r,o)=>{let a=o?1:-1;r.scale.x=t-.022,r.scale.y=e-.003,r.position.x=a*(t/2+.0095)})}function B0(i){let t=u.cache;if(i<u.first||i>=u.num)return i<u.first?u.endBurnt||u.endpaper:u.blank;let e=t.get(i);if(!e){let n=u.stale.get(i);u.stale.delete(i),e={tex:null,loading:!0,used:0,old:n},t.set(i,e),Promise.resolve(u.hooks.pageCanvas&&u.hooks.pageCanvas(i,1100,{side:ch(i)})).then(s=>{if(!(!u||!s||u.cache.get(i)!==e)){if(e.loading=!1,e.tex=bn(s),e.tex.anisotropy=u.renderer.capabilities.getMaxAnisotropy(),e.old){let r=e.old;e.old=null,setTimeout(()=>r.dispose(),0)}for(let r of u.mats)r.userData.p===i&&Rn(r,i)}}).catch(()=>{e.loading=!1})}if(e.used=performance.now(),t.size>10){let n=[...t.entries()].filter(([s])=>!u.mats.some(r=>r.userData.p===s)).sort((s,r)=>s[1].used-r[1].used);for(;t.size>10&&n.length;){let[s,r]=n.shift();r.tex&&r.tex.dispose(),r.old&&r.old.dispose(),t.delete(s)}}return e.tex||e.old||u.loadingTex}function Rn(i,t){i.userData.p=t;let e=B0(t);i.map=e,i.emissiveMap=e,i.needsUpdate=!0}var $i=i=>u.first+2*i-1,Ji=i=>u.first+2*i,rh=i=>Ji(i)<u.num;function VS(){let i=u.spread;for(let t of[Ji(i)+1,Ji(i)+2,$i(i)-1,$i(i)-2])t>=u.first&&t<u.num&&B0(t)}var D0=i=>Math.floor((Math.max(i,u.first)-u.first+1)/2),U0=()=>Math.floor((u.num-u.first)/2);function eo(i){u.spread=i=ie(i,0,U0()),Rn(u.book.left.material,$i(i)),Rn(u.book.right.material,Ji(i));let t=u.num>1?ie(2*i/(u.num-u.first),0,1):0,e=ie(u.num*9e-5,.006,.028)*(1+.9*(u.crinkle||0));u.lift.T=e;let n=Math.max(.0012,e*t),s=Math.max(.0012,e*(1-t));u.lift.l=n,u.lift.r=s;let[r,o]=u.book.blocks;r.scale.z=n,r.position.z=n/2,o.scale.z=s,o.position.z=s/2,A0(u.book.left.geometry,-1,n+4e-4),A0(u.book.right.geometry,1,s+4e-4),VS()}function Od(i){let{pw:t}=we,e=[u.book.turnF.geometry,u.book.turnB.geometry],n=Ys(u.lift.r,u.lift.l,i/Dt)+.0012,s=33,r=t/(s-1),o=Math.sin(i)*.9,a=[],l=[],c=0,h=n;for(let f=0;f<s;f++){let d=f/(s-1);a.push(c),l.push(h);let p=i+o*d*d*(u.turn&&u.turn.dir<0?-1:1);c+=Math.cos(p)*r,h+=Math.sin(p)*r}for(let f of e){let d=f.attributes.position;for(let p=0;p<d.count;p++){let g=p%s;d.setX(p,a[g]),d.setZ(p,l[g]+F0(g/(s-1),d.getY(p)))}d.needsUpdate=!0,f.computeVertexNormals()}}function O0(i){let t=u.spread;if(i>0&&t>=U0()||i<0&&t<=0)return null;let e=u.book;return i>0?(Rn(e.turnF.material,Ji(t)),Rn(e.turnB.material,Ji(t)+1),Rn(e.right.material,Ji(t)+2)):(Rn(e.turnF.material,$i(t)-1),Rn(e.turnB.material,$i(t)),Rn(e.left.material,$i(t)-2)),e.turnF.visible=e.turnB.visible=!0,u.turn={dir:i,theta:i>0?0:Dt,target:null,from:t,follow:u.view.side===(i>0?1:-1)?u.view.side:0},Od(u.turn.theta),u.turn}function GS(i){let t=u.turn;if(!t)return;u.turn=null;let e=u.book;e.turnF.visible=e.turnB.visible=!1,eo(i?t.from+t.dir:t.from),t.follow&&(i&&(u.view.side=-t.follow),kn(!0)),i&&(u.hooks.onTurn&&u.hooks.onTurn(t.dir),zd())}function WS(i){let t=u.turn;if(!t||t.target==null)return;let e=t.target-t.theta;t.theta+=Math.sign(e)*Math.min(Math.abs(e),5.5*i*(.35+Math.abs(e))),Od(t.theta),Math.abs(t.target-t.theta)<.002&&GS(t.target===(t.dir>0?Dt:0))}function sh(i){if(u.turn||u.rip||u.soaking||u.closed||u.fly||u.burning||u.toss||u.grounded)return!1;let t=O0(i);return t?(t.target=i>0?Dt:0,!0):!1}function zd(){let i=u.spread,e=u.view.side<0?$i(i):Ji(i);e>=u.num&&(e=$i(i)),e<u.first&&(e=u.first),u.page=ie(e,0,u.num-1),u.hooks.onPage&&u.hooks.onPage(u.page)}function va(){u.turn||u.rip||u.fly||u.burning||u.soaking||u.ashes||(u.viewBefore=u.view.side,u.cover.target=0,u.closing=!0,Cn(0),u.hooks.sfx&&u.hooks.sfx("swish"))}function z0(){u.cover.target=Dt,u.closed=!1,u.viewBefore&&Cn(u.viewBefore),u.hooks.sfx&&u.hooks.sfx("swish")}function qS(){return-(we.pw+Qr)/2*(1-u.cover.ang/Dt)}function k0(){let i=Hd().q;return{p:Ma.clone().add(new N(qS(),0,0).applyQuaternion(i)),q:i}}function H0(i){let t=u.cover,e=u.book;if(t.ang!==t.target){let a=t.target-t.ang;t.ang+=Math.sign(a)*Math.min(Math.abs(a),i*4.2*(.3+Math.abs(a)/Dt)),Math.abs(t.target-t.ang)<.003&&(t.ang=t.target)}t.ang===0&&u.closing&&(u.closing=!1,u.closed=!0);let n=t.ang/Dt,s=Ys(u.lift.T,u.lift.r,n),r=e.blocks[1];r.scale.z=s,r.position.z=s/2,e.hinge.rotation.y=-t.ang,e.hinge.position.z=Ys(u.lift.T+.0017,-.0025,n);let o=t.ang>Dt-.01;if(e.left.visible=o,e.blocks[0].visible=o,e.right.visible=t.ang>Dt*.5,!u.fly&&!u.burning&&!u.soaking&&!u.lifting&&!u.toss&&!u.grounded){let a=k0();e.grp.position.copy(a.p),e.grp.quaternion.copy(a.q)}}function XS(){let i=u.hooks.coverInfo?u.hooks.coverInfo():null;if(!i)return;u.coverInfo=i,u.burnL=i.burn||0,u.wetL=i.wet||0,u.crinkle=i.crinkle||0,u.charrer=null,kd(),u.endBurnt=null,u.book.inside.map=u.endpaper,u.book.inside.alphaTest=0,u.book.inside.needsUpdate=!0;let t=e=>{if(!(!u||u.coverInfo!==i)&&(u.charrer=u.hooks.makeCharrer?u.hooks.makeCharrer(e,i.seed,i.title):null,!!u.charrer&&(dh(u.burnL,!1,0),u.burnL>=.999&&(u.ashes=!0,u.book.grp.visible=!1,V0(Ma.clone().add(new N(0,-.03,.02)),1.4),Pe("Only ashes left. Tap here to buy a new copy",!0)),u.coverTex&&u.coverTex.dispose(),u.coverTex=bn(u.charrer.canvas),u.book.coverMat.map=u.coverTex,u.book.coverMat.emissiveMap=u.coverTex,u.book.coverMat.needsUpdate=!0,oh(u.burnL),u.burnL>0&&u.hooks.charPage))){let n=Jn(u.endpaper.image.width*2,u.endpaper.image.height*2);n.getContext("2d").drawImage(u.endpaper.image,0,0,n.width,n.height),Promise.resolve(u.hooks.charPage(n,-1)).then(()=>{if(!(!u||u.coverInfo!==i)){u.endBurnt=bn(n),u.book.inside.map=u.endBurnt,u.book.inside.alphaTest=.5,u.book.inside.needsUpdate=!0;for(let s of u.mats)s.userData.p!=null&&s.userData.p<u.first&&Rn(s,s.userData.p)}})}};if(i.src){let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=i.src}else t(null)}function dh(i,t,e){u.charrer.set(i,t,e),(u.wetL>0||u.crinkle>0)&&u.hooks.wetCover&&u.hooks.wetCover(u.charrer.canvas,u.wetL,u.crinkle,u.coverInfo?u.coverInfo.seed:1)}function YS(){if(!u.charrer)return;let i=u.charrer.canvas,t=i.width,e=i.height;(!u.bodyCv||u.bodyCv.width!==t||u.bodyCv.height!==e)&&(u.bodyCv=Jn(t,e),u.bodyTex&&u.bodyTex.dispose(),u.bodyTex=bn(u.bodyCv),u.book.body.map=u.bodyTex,u.book.body.needsUpdate=!0);let n=i.getContext("2d").getImageData(0,0,t,e),s=n.data;for(let r=0;r<s.length;r+=4){let o=(r*2654435761>>>24)/255;s[r]=18+o*22,s[r+1]=13+o*14,s[r+2]=10+o*10}u.bodyCv.getContext("2d").putImageData(n,0,0),u.bodyTex.needsUpdate=!0}function oh(i){let t=ie(i/.7,0,1),e=u.book;e.edge.color.copy(new wt(1,1,1).lerp(new wt(.26,.17,.11),Math.pow(t,.8))),e.leather.color.copy(new wt(1,1,1).lerp(new wt(.3,.22,.17),t));let n=1-.3*ie((i-.4)/.6,0,1);e.back.scale.x=(we.pw+Qr)*n,e.back.scale.y=(we.ph+Qr*2)*n,e.back.position.x=(we.pw+Qr)/2,e.blocks.forEach(a=>{a.scale.y=(we.ph-.003)*n}),e.blocks[1].scale.x=(we.pw-.022)*n,e.coverMat.alphaTest=i>.4?.5:0,e.coverMat.needsUpdate=!0;let s=i>.45&&u.charrer;s&&YS(),e.blocks.forEach(a=>{a.material=s?e.body:e.edge}),e.back.material=s?e.body:e.leather;for(let a=0;a<4;a++)e.front.material[a]=s?e.body:e.leather;e.front.material[5]=s?e.body:e.inside,e.spine.visible=i<.6,i>.7&&e.edge.color.lerp(new wt(.08,.06,.05),ie((i-.7)/.2,0,1));let r=u.wetL||0,o=u.crinkle||0;(r||o)&&(e.edge.color.multiply(new wt(1,1,1).lerp(new wt(.9,.82,.64),o*.6).lerp(new wt(.62,.62,.58),r*.8)),e.leather.color.multiplyScalar(1-.45*r))}function kd(){oh(u.burnL);let i=Math.round((u.crinkle||0)*30);i!==u.swellK&&(u.swellK=i,u.turn||eo(u.spread))}function ya(){let i=Math.round(u.burnL*100),t=u.burnL;return`${t<.3?`Scorched ${i}%`:t<.7?`On fire! ${i}%`:`Charred black ${i}%`}. Tap the book to pull it out, or tap here to grab the poker`}function Pe(i,t){u.label.textContent=i||"",u.label.style.opacity=i?1:0,u.label.style.pointerEvents=t?"auto":"none",u.labelAct=typeof t=="function"?t:t?()=>u.hooks.onNewCopy&&u.hooks.onNewCopy():null}function ZS(){let i=new En(1,24,12,0,Dt*2,0,Dt/2),t=i.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),o=t.getZ(n),a=1+.25*Math.sin(s*9)*Math.cos(o*7)+.15*Math.sin(s*23+o*19);t.setXYZ(n,s*a,r*.35*a,o*a)}i.computeVertexNormals();let e=new et(i,new Bt({color:5920080,roughness:1,emissive:16730640,emissiveIntensity:.25}));return e.visible=!1,u.scene.add(e),e}function V0(i,t){let e=u.ash;e.visible=t>0,e.position.copy(i),e.position.y-=.02,e.scale.set(.09*t+.001,.09*t+.001,.07*t+.001)}function G0(i,t){let e=ie(-t,0,4.5)*(u.env==="rain"?1.25:1),n=ie(i*1.4,-2.2,2.2);u.lifting=null,u.watch=null,u.toss={v:new N(n*.95,.45+e*1.15,-e*1.85),w:new N(-1.5-e*1.6+(Math.random()-.5)*2,n*1.5+(Math.random()-.5),(Math.random()-.5)*3),still:0,inBox:!1},kn(),u.hooks.sfx&&u.hooks.sfx("tap")}var Cd=()=>wa()+.1;function $S(i){let t=u.toss;if(!t)return;if(u.env==="rain")return wE(i);let e=u.book.grp,n=.06,s=Jt.y0+Jt.h,r=Jt.z+.745,o=(Jt.w+1.4)/2,a=!1,l=0,c=4,h=i/c;for(let f=0;f<c;f++){let d=e.position,p=d.z;t.v.y-=9.8*h,d.addScaledVector(t.v,h),t.w.lengthSq()>1e-4&&e.rotateOnWorldAxis(t.w.clone().normalize(),t.w.length()*h);let g=Math.abs(d.x)<Jt.w/2-.07&&d.y<s-.05&&d.y>Jt.y0-.05;if(p-n>=Jt.z&&d.z-n<Jt.z&&!g&&(d.z=Jt.z+n,l=Math.max(l,Math.abs(t.v.z)),t.v.z=-t.v.z*.3,t.v.x*=.8,t.w.multiplyScalar(.6)),d.z<Jt.z){t.inBox=!0;let v=Jt.z-Jt.depth+.09,m=Jt.w/2-.12;d.z<v&&(d.z=v,l=Math.max(l,Math.abs(t.v.z)),t.v.z=-t.v.z*.3),Math.abs(d.x)>m&&(d.x=Math.sign(d.x)*m,t.v.x=-t.v.x*.3),d.y>s-.06&&(d.y=s-.06,t.v.y=-Math.abs(t.v.y)*.2),d.y<Cd()&&(d.y=Cd(),a=!0,l=Math.max(l,-t.v.y),t.v.y=Math.abs(t.v.y)>.6?-t.v.y*.25:0,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.6))}else{let v=d.z<=r&&Math.abs(d.x)<o,m=v?Jt.y0+.02:.02;d.y<m&&(d.y=m,a=!0,l=Math.max(l,-t.v.y),t.v.y=Math.abs(t.v.y)>.6?-t.v.y*.3:0,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.55)),Math.abs(d.x)>4.2&&(d.x=Math.sign(d.x)*4.2,t.v.x*=-.3),d.z>.8&&(d.z=.8,t.v.z*=-.3)}}if(l>1.1&&u.hooks.sfx&&u.hooks.sfx("thud",Math.min(1,l/4)),t.still=a&&t.v.length()<.3?t.still+i:0,t.still>.25){u.toss=null;let f=new Ge().setFromQuaternion(e.quaternion,"YXZ").y;e.position.z<Jt.z?(u.restQ=new Ve().setFromEuler(new Ge(-.62,ie(f,-.6,.6),0,"YXZ")),e.position.y=Cd(),u.bookVel.set(0,0,0),u.bookSpin=0,u.burning={t:0,rt:0},u.fireSpot=e.position.clone(),u.watch="fire",kn(),u.hooks.sfx&&(u.hooks.sfx("whoosh"),u.hooks.sfx("fireLevel",.9)),Sa(e.position,40,1.2),Pe(ya(),()=>zn(!0))):(u.grounded={q:new Ve().setFromEuler(new Ge(-Dt/2,f,0,"YXZ")),t:u.time},Pe("Missed!"))}}function to(i=.8,t=.4){let e=k0();u.fly={t:0,dur:i,from:{p:u.book.grp.position.clone(),q:u.book.grp.quaternion.clone()},to:e,arc:t,spin:0,then:"lap"}}function JS(i){let t=u.fly;if(!t)return;t.t=Math.min(1,t.t+i/t.dur);let e=t.then==="fire"?t.t:hh(t.t),n=u.book.grp;if(n.position.lerpVectors(t.from.p,t.to.p,e),n.position.y+=t.arc*4*e*(1-e),n.quaternion.slerpQuaternions(t.from.q,t.to.q,e),t.spin&&n.rotateZ(t.spin*Math.sin(e*Dt)),t.t>=1)if(u.fly=null,t.then==="fire"){u.burning={t:0,rt:0},u.fireSpot=u.book.grp.position.clone(),u.restQ=u.book.grp.quaternion.clone(),u.hooks.sfx&&(u.hooks.sfx("thud"),u.hooks.sfx("whoosh"),u.hooks.sfx("fireLevel",.9));for(let s of u.room.ev)s.life=s.max;Pe(ya(),()=>zn(!0))}else u.watch=null,kn()}function KS(i){let t=u.burning,e=u.room,n=!!(t||u.toss&&u.toss.inBox),s=n?.45:1;u.litK!==s&&(u.litK=s,u.book.coverMat.color.setScalar(s),u.book.coverMat.emissiveIntensity=n?.3:.22,u.book.lamp.visible=u.book.glow.visible=!n,oh(u.burnL));let r=t?ie((u.burnL-.25)/.15,0,1)*(1-.7*ie((u.burnL-.9)/.1,0,1)):0,o=(t?.35+.6*r:0)+(u.ballFlare||0);if(u.flare+=(o-u.flare)*Math.min(1,i*2.5),u.bookFire+=(r-u.bookFire)*Math.min(1,i*2),e.bookFlames.forEach((l,c)=>{l.visible=u.bookFire>.02,l.material.uniforms.P.value=u.bookFire*(.85+.2*Math.sin(u.time*3+c));let h=u.fireSpot||u.book.grp.position;l.position.set(h.x+(c-.5)*.06,h.y+.2,h.z-.05-c*.03)}),!t||t.ash)return;t.t+=i,u.burnL=Math.min(1,u.burnL+i/24),t.rt+=i,t.rt>.1&&u.charrer&&(t.rt=0,dh(u.burnL,!0,u.time),u.coverTex.needsUpdate=!0,oh(u.burnL)),u.fly||u.fireSpot.copy(u.book.grp.position);let a=ie((u.burnL-.93)/.07,0,1);if(a>0&&(u.book.grp.scale.setScalar(1-a*.97),V0(u.fireSpot,a)),u.burnL>=1){t.ash=!0,u.book.grp.visible=!1,u.ashes=!0;for(let l of u.room.ev)l.life=l.max;u.hooks.onBookBurn&&u.hooks.onBookBurn(1),zn(!1),u.hooks.sfx&&u.hooks.sfx("fireLevel",0),Pe("Burned to ashes. Tap here to buy a new copy",!0);return}!u.poker.held&&u.label.textContent!==ya()&&Pe(ya(),()=>zn(!0))}function W0(){!u.burning||u.burning.ash||(zn(!1),u.burning=null,u.bookVel.set(0,0,0),u.bookSpin=0,u.charrer&&(dh(u.burnL,!1,0),u.coverTex.needsUpdate=!0),u.hooks.sfx&&(u.hooks.sfx("hiss"),u.hooks.sfx("fireLevel",0)),Pe(""),to(.85,.45),u.hooks.onBookBurn&&u.hooks.onBookBurn(u.burnL))}var Zi=.065,Kr=18,Xs=14,$n=.03,jS=(i,t,e)=>{let n=ie((e-i)/(t-i),0,1);return n*n*(3-2*n)};function q0(i,t){return t-Math.min(t+.001,.007)*Math.exp(-i*12)+.006*Math.sin(Dt*Math.min(1,i*1.1))*(1-i*.4)}function R0(i,t){return Zi+(Math.sin(i*37+t)*.5+Math.sin(i*91+t*3)*.3+Math.sin(i*173+t*7)*.2)*.012}var ah=()=>Ma.clone().add(new N(.085,0,.18));function QS(){try{return u.hooks.coverInfo&&u.hooks.coverInfo().torn||{}}catch{return{}}}function X0(){return u.active&&!u.closed&&u.cover.ang>=Dt&&!u.turn&&!u.fly&&!u.toss&&!u.grounded&&!u.burning&&!u.soaking&&!u.ashes&&!u.poker.held&&!u.pinch&&!u.rip&&!u.lifting}function tE(i){!u||u.ptr!==i||i.mode!=="pending"||!X0()||eE(i)&&(i.mode="rip")}function eE(i){let t=i.L0,{pw:e,ph:n}=we;if(!t||Math.abs(t.y)>n/2||Math.abs(t.x)>e||Math.abs(t.x)<e*Zi+.004)return!1;let s=t.x<0?-1:1,r=s<0?$i(u.spread):Ji(u.spread);if(r<u.first||r>=u.num)return!1;let o=QS()[r];if(o&&!o.taped)return!1;let a=r+s,l=a>=u.first&&a<u.num?[r,a]:[r],c=xa(Wn),h=xa(Je),f=new $t(1,1,Kr,Xs),d=new $t(1,1,Kr,Xs),p=new $t(1,1,1,Xs),g=new et(f,c),v=new et(d,h),m=new et(p,c);u.book.grp.add(g,v,m),Rn(c,r),Rn(h,a),u.mats.push(c,h);let x=u.rip={p:r,mate:a,leaf:l,side:s,phase:"grab",L0:t.clone(),Lc:t.clone(),y0:i.y0,yc:i.y0,k:0,kSnd:0,free:0,ret:1,cr:0,mf:g,mb:v,ms:m,front:c,back:h,seed:Math.random()*50,lift:(s<0?u.lift.l:u.lift.r)+9e-4,own:[]};x.ab=[];let y=f.attributes.uv,w=d.attributes.uv;for(let T=0;T<=Xs;T++)for(let M=0;M<=Kr;M++){let E=1-T/Xs,F=s>0?M:Kr-M,I=F===0?R0(E,x.seed):Zi+(1-Zi)*F/Kr,B=s>0?I:1-I,H=T*(Kr+1)+M;x.ab.push([I,E]),y.setXY(H,B,E),w.setXY(H,1-B,E)}y.needsUpdate=w.needsUpdate=!0;let b=p.attributes.position,A=p.attributes.uv;for(let T=0;T<=Xs;T++)for(let M=0;M<=1;M++){let E=1-T/Xs,F=s>0?M===0:M===1,I=F?0:R0(E,x.seed),B=T*2+M;b.setXYZ(B,s*e*I,(E-.5)*n,q0(I,x.lift)),A.setXY(B,s>0?I:1-I,E)}return b.needsUpdate=A.needsUpdate=!0,p.computeVertexNormals(),Rn(s>0?u.book.right.material:u.book.left.material,r+2*s),Y0(),u.hooks.sfx&&u.hooks.sfx("tap"),Pe("Pull down hard to tear it out"),!0}function Y0(){let i=u.rip,{pw:t,ph:e}=we,n=i.mf.geometry.attributes.position,s=i.mb.geometry.attributes.position,r=new pt(i.Lc.x-i.L0.x,i.Lc.y-i.L0.y),o;i.phase==="grab"||i.phase==="ret"?(r.length()>.06&&r.setLength(.06),r.multiplyScalar(i.ret),o=(.008+r.length()*.45+i.k*.02)*i.ret):o=.03+r.length()*.25,i.D=r,i.lz=o;let a=ie(Math.abs(i.L0.x)/t,Zi+.08,1),l=ie(i.L0.y/e+.5,0,1),c=Math.max(.2,Math.pow((a-Zi)/(1-Zi),1.3)),h=1-i.k;for(let f=0;f<i.ab.length;f++){let[d,p]=i.ab[f],g=Math.exp(-Math.pow(Math.hypot((d-a)*t,(p-l)*e)/.11,2)),v=Math.min(1.15,Math.pow(Math.max(0,d-Zi)/(1-Zi),1.3)/c*(.4+.6*g));i.k>0&&(v=Math.max(v,jS(h-.05,h+.03,p)*(.3+.7*g))),v=Ys(v,1,i.free);let m=i.side*t*d+r.x*v,x=(p-.5)*e+r.y*v,y=q0(d,i.lift)+o*v+Math.sin(Dt*ie(v,0,1))*.006;n.setXYZ(f,m,x,y),s.setXYZ(f,m,x,y)}n.needsUpdate=s.needsUpdate=!0,i.mf.geometry.computeVertexNormals(),i.mb.geometry.computeVertexNormals(),i.mf.geometry.computeBoundingSphere(),i.mb.geometry.computeBoundingSphere()}function nE(i,t){let e=u.rip;if(!e)return;let n=ba(i,t);n&&e.Lc.copy(n),e.yc=t}function Z0(){let i=u.rip;if(i){if(i.phase==="grab"){i.phase="ret",Pe("");return}if(i.phase==="free"){i.phase="crumple",i.cr=0,Pe("");let t=i.mf.geometry.attributes.position;i.snap=Float32Array.from(t.array),i.c0=new N(i.L0.x+i.D.x,i.L0.y+i.D.y,i.lz+.01),i.front.flatShading=i.back.flatShading=!0,i.front.needsUpdate=i.back.needsUpdate=!0,i.ms.visible=!1,u.hooks.sfx&&u.hooks.sfx("crumple"),Cn(0)}}}function lh(){let i=u.rip;if(i){u.rip=null;for(let t of[i.mf,i.mb,i.ms])t.parent&&t.parent.remove(t),t.geometry.dispose();u.mats=u.mats.filter(t=>t!==i.front&&t!==i.back),i.front.dispose(),i.back.dispose(),u.active&&eo(u.spread)}}function iE(){let i=u.rip;i.phase="free";for(let t of i.leaf){let e=u.cache.get(t);e&&(u.cache.delete(t),e.tex&&i.own.push(e.tex),e.old&&e.old.dispose())}u.mats=u.mats.filter(t=>t!==i.front&&t!==i.back),u.hooks.sfx&&u.hooks.sfx("rip"),u.hooks.onTear&&u.hooks.onTear(i.leaf),eo(u.spread),Pe("Let go to crumple it up")}function sE(i){let t=u.rip;if(!t)return;if(t.phase==="grab"){let l=u.canvas.clientHeight||innerHeight,c=ie((t.yc-t.y0)/(l*.2),0,1);c>t.k&&(t.k=c,t.k-t.kSnd>.07&&(t.kSnd=t.k,u.hooks.sfx&&u.hooks.sfx("tear",.5+t.k*.6))),t.k>=1&&iE()}if(t.phase==="free"&&(t.free=Math.min(1,t.free+i/.18)),t.phase==="ret"&&(t.ret=Math.max(0,t.ret-i/.22),t.k=Math.max(0,t.k-i*5),t.ret<=0)){lh();return}if(t.phase!=="crumple"){Y0();return}t.cr=Math.min(1,t.cr+i/.5);let e=hh(t.cr),n=u.book.grp;n.updateMatrixWorld();let s=t.c0.clone().lerp(n.worldToLocal(ah()),e),r=t.mf.geometry.attributes.position,o=t.mb.geometry.attributes.position,a=t.snap;for(let l=0;l<t.ab.length;l++){let[c,h]=t.ab[l],f=c*7.5+h*3.1,d=h*Dt,p=1+.35*Math.sin(c*23+h*17)*Math.sin(h*29-c*11),g=s.x+Math.sin(d)*Math.cos(f)*$n*p,v=s.y+Math.cos(d)*$n*p,m=s.z+Math.sin(d)*Math.sin(f)*$n*p,x=Math.sin(Dt*e)*.012*Math.sin(c*31+h*13),y=Ys(a[l*3],g,e)+x,w=Ys(a[l*3+1],v,e)-x,b=Ys(a[l*3+2],m,e)+x;r.setXYZ(l,y,w,b),o.setXYZ(l,y,w,b)}if(r.needsUpdate=o.needsUpdate=!0,t.mf.geometry.computeVertexNormals(),t.mb.geometry.computeVertexNormals(),t.cr>=1){let l=t.own.find(h=>h&&h.image)||null;for(let h of t.own)h!==l&&h.dispose();let c=$0(l,t.p,t.leaf);c.m.position.copy(ah()),c.held=!0,u.ballHeld=c,lh(),u.hooks.onPageFate&&u.hooks.onPageFate(c.leaf,"crumpled"),u.burning||Pe("Flick the paper ball into the fire")}}function rE(){let i=new as(1,2),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),o=1+.22*Math.sin(n*9.1+s*4.3)*Math.sin(s*7.7+r*8.9)*Math.sin(r*6.3+n*5.1)+.08*Math.sin(n*21+r*17);t.setXYZ(e,n*o,s*o,r*o)}return i.computeVertexNormals(),i}function $0(i,t,e){u.ballGeo=u.ballGeo||rE();let n=new Bt({map:i,emissiveMap:i,emissive:N0,emissiveIntensity:.18,roughness:.95,flatShading:!0,color:i?16777215:15788248}),s=new et(u.ballGeo,n);s.scale.setScalar($n),s.rotation.set(Math.random()*6,Math.random()*6,0),u.scene.add(s);let r={m:s,map:i,p:t,leaf:e,r:$n,v:null,w:new N,held:!1,fly:null,burn:null,still:0,thrown:!1};return u.balls.push(r),r}function Id(i){u.balls=u.balls.filter(t=>t!==i),u.ballHeld===i&&(u.ballHeld=null),u.scene.remove(i.m),i.m.material.dispose(),i.map&&i.map.dispose(),i.flame&&(u.scene.remove(i.flame),i.flame.geometry.dispose(),i.flame.material.dispose())}function oE(){for(let i of[...u.balls])Id(i);u.ballHeld=null}function aE(i){let t=new Set,e=uh(u.coverInfo&&u.coverInfo.seed||7);for(let n of Object.keys(i||{})){let s=i[n];if(!s||s.taped||s.fate!=="crumpled")continue;let r=s.leaf||[+n],o=Math.min(...r);if(t.has(o))continue;t.add(o);let a=$0(null,o,r);if(u.env==="rain"){let l,c,h=0;do l=-1.6+e()*3.2,c=-4.5-e()*.9;while(ih(l,c,.15)&&++h<20);a.m.position.set(l,St.groundY+$n,c)}else a.m.position.set(-1.15+e()*1.75,Jt.y0+$n,Jt.z+.14+e()*.26);Promise.resolve(u.hooks.pageCanvas&&u.hooks.pageCanvas(o,420,{raw:!0})).then(l=>{if(!l||!u.balls.includes(a))return;a.map=bn(l);let c=a.m.material;c.map=c.emissiveMap=a.map,c.color.set(16777215),c.needsUpdate=!0}).catch(()=>{})}}function J0(i,t){let e=u.ballHeld;if(!e)return;u.ballHeld=null,e.held=!1;let n=ie(-t,0,4.5)*(u.env==="rain"?1.25:1),s=ie(i*1.4,-2.2,2.2);e.v=new N(s*.95,.45+n*1.15,-n*1.85),e.w.set(-4-Math.random()*6,(Math.random()-.5)*6,(Math.random()-.5)*6),e.still=0,e.thrown=!0,u.burning||Pe(""),u.hooks.sfx&&u.hooks.sfx("swish")}function lE(i){u.ballHeld||i.burn!=null||i.sog!=null||(i.v=null,i.fly={t:0,from:i.m.position.clone()},u.ballHeld=i,u.poker.held&&zn(!1),Cn(0),u.hooks.sfx&&u.hooks.sfx("tap"))}function cE(i,t){let e=u.canvas.getBoundingClientRect(),n=null,s=44;for(let r of u.balls){if(r.held||r.fly||r.burn!=null||r.sog!=null)continue;let o=r.m.position.clone().project(u.camera);if(o.z>1)continue;let a=Math.hypot(e.left+(o.x+1)/2*e.width-i,e.top+(1-o.y)/2*e.height-t);a<s&&(s=a,n=r)}return n}function _a(i){Pe(i),clearTimeout(u.blT),u.blT=setTimeout(()=>{u&&u.label.textContent===i&&Pe("")},2600)}function hE(i){i.burn=0;let t=new et(new $t(.24,.36),Ud(3.3+Math.random()*4));t.renderOrder=3,u.scene.add(t),i.flame=t;let e=i.m.material;e.emissiveMap=null,e.emissive.set(16734736),e.needsUpdate=!0,Sa(i.m.position,22,1),u.hooks.sfx&&u.hooks.sfx("whoosh",.45),!u.burning&&i.thrown&&_a(`Page ${i.p+1} is burning`)}function uE(i,t){let e=i.m.position,n=i.r,s=i.v,r=!1,o=4,a=t/o;for(let c=0;c<o;c++){let h=e.z;s.y-=9.8*a,e.addScaledVector(s,a),e.y>St.eaveY-n&&e.z>St.eaveZ&&(e.y=St.eaveY-n,s.y=-Math.abs(s.y)*.3),h>=St.edgeZ&&e.z<St.edgeZ&&e.y<St.porchY-n*.3&&(e.z=St.edgeZ,s.z=Math.abs(s.z)*.35);let f=e.z>St.edgeZ&&Math.abs(e.x)<St.porchW,d=(f?St.porchY:St.groundY)+n;e.y<d&&(e.y=d,r=!0,!f&&ih(e.x,e.z)&&i.sog==null?(i.sog=0,u.garden.splash(e,.3),u.hooks.sfx&&u.hooks.sfx("splash",.3),s.set(s.x*.2,0,s.z*.2)):(s.y=Math.abs(s.y)>.5?-s.y*.35:0,s.x*=.8,s.z*=.8)),Math.abs(e.x)>6&&(e.x=Math.sign(e.x)*6,s.x*=-.3),e.z<-10.7&&(e.z=-10.7,s.z*=-.3),e.z>.8&&(e.z=.8,s.z*=-.3)}let l=Math.hypot(s.x,s.z);if(r){let c=i.sog!=null?.02:.12;s.x*=Math.pow(c,t),s.z*=Math.pow(c,t),i.w.multiplyScalar(Math.pow(.02,t)),l>.01&&i.m.rotateOnWorldAxis(new N(s.z,0,-s.x).normalize(),l/n*t)}else i.w.lengthSq()>1e-4&&i.m.rotateOnWorldAxis(i.w.clone().normalize(),i.w.length()*t);i.still=r&&s.length()<.05?i.still+t:0,i.still>.2&&(i.v=null,i.thrown&&i.sog==null&&(i.thrown=!1,u.ballHeld||(u.ballHeld=i,i.back=u.time+.7,_a("Missed!"))))}function dE(i,t){if(u.env==="rain")return uE(i,t);let e=i.m.position,n=i.r,s=Jt.y0+Jt.h,r=Jt.z+.745,o=(Jt.w+1.4)/2,a=i.v,l=!1,c=0,h=4,f=t/h;for(let p=0;p<h;p++){let g=e.z;a.y-=9.8*f,e.addScaledVector(a,f);let v=Math.abs(e.x)<Jt.w/2-n&&e.y<s-n&&e.y>Jt.y0-.05;if(g-n>=Jt.z&&e.z-n<Jt.z&&!v&&(e.z=Jt.z+n,c=Math.max(c,Math.abs(a.z)),a.z=-a.z*.35,a.x*=.8),e.z<Jt.z){let m=Jt.z-Jt.depth+.05+n,x=Jt.w/2-.1,y=wa()+.02;e.z<m&&(e.z=m,c=Math.max(c,Math.abs(a.z)),a.z=-a.z*.35),Math.abs(e.x)>x&&(e.x=Math.sign(e.x)*x,a.x=-a.x*.35),e.y>s-n&&(e.y=s-n,a.y=-Math.abs(a.y)*.2),e.y<y&&(e.y=y,l=!0,c=Math.max(c,-a.y),a.y=Math.abs(a.y)>.5?-a.y*.3:0,a.x*=.75,a.z*=.75,i.inFire=!0)}else{let m=e.z<=r&&Math.abs(e.x)<o,x=(m?Jt.y0:0)+n;e.y<x&&(e.y=x,l=!0,c=Math.max(c,-a.y),a.y=Math.abs(a.y)>.5?-a.y*.35:0,a.x*=.8,a.z*=.8),Math.abs(e.x)>4.2&&(e.x=Math.sign(e.x)*4.2,a.x*=-.3),e.z>.8&&(e.z=.8,a.z*=-.3)}}c>1.2&&u.hooks.sfx&&u.hooks.sfx("tap");let d=Math.hypot(a.x,a.z);l?(a.x*=Math.pow(.12,t),a.z*=Math.pow(.12,t),i.w.multiplyScalar(Math.pow(.02,t)),d>.01&&i.m.rotateOnWorldAxis(new N(a.z,0,-a.x).normalize(),d/n*t)):i.w.lengthSq()>1e-4&&i.m.rotateOnWorldAxis(i.w.clone().normalize(),i.w.length()*t),i.still=l&&a.length()<.05?i.still+t:0,i.inFire&&i.burn==null&&hE(i),i.still>.2&&(i.v=null,i.thrown&&i.burn==null&&(i.thrown=!1,e.z>=Jt.z&&e.z<=r&&Math.abs(e.x)<o&&e.y>Jt.y0-.01?!u.burning&&!u.ballHeld&&_a("Missed! Tap the paper ball to pick it up"):u.ballHeld||(u.ballHeld=i,i.back=u.time+.7,u.burning||_a("Missed!"))))}function fE(i){u.ballFlare=0;for(let t of[...u.balls]){let e=t.m;if(t.back&&u.time>t.back&&(t.back=0,t.fly={t:0,from:e.position.clone()}),t.fly){t.fly.t=Math.min(1,t.fly.t+i/.6);let n=hh(t.fly.t);e.position.lerpVectors(t.fly.from,ah(),n),e.position.y+=.35*4*n*(1-n),e.rotateX(i*6),t.fly.t>=1&&(t.fly=null,t.held=!0,t.inFire=!1,u.burning||Pe("Flick the paper ball into the fire"))}else t.held?(e.position.copy(ah()),e.position.y+=Math.sin(u.time*2.2)*.002,e.rotateY(i*.25)):t.v&&dE(t,i);if(t.sog!=null){t.sog=Math.min(1,t.sog+i/2.6);let n=t.sog,s=e.material;s.color.setRGB(1,1,1).lerp(new wt(.55,.57,.56),n),s.emissiveIntensity=.18*(1-n),e.scale.set($n*(1+n*.35),$n*(1-n*.7),$n*(1+n*.35)),t.v||(e.position.y=St.groundY+$n*(1-n*.7)-n*.02),(!t.sr||u.time-t.sr>.9)&&(t.sr=u.time,u.garden.ripple(e.position.x,e.position.z,.12)),n>=1&&(Id(t),u.hooks.onPageFate&&u.hooks.onPageFate(t.leaf,"soggy"),u.ballHeld||_a(`Page ${t.p+1} turned to mush`));continue}if(t.burn!=null){t.burn=Math.min(1,t.burn+i/2.4);let n=t.burn,s=e.material;s.color.setRGB(1,1,1).lerp(new wt(.09,.07,.06),Math.min(1,n*1.6)),s.emissiveIntensity=(.25+.5*Math.sin(u.time*11+t.p)*.5+.5)*Math.sin(Dt*Math.min(1,n*1.2))*.9,n>.75&&e.scale.setScalar($n*(1-(n-.75)/.25*.85));let r=t.flame;r.material.uniforms.T.value=u.time*1.3,r.material.uniforms.P.value=Math.sin(Dt*Math.min(1,n*1.25))*1.05,r.position.set(e.position.x,e.position.y+.15,e.position.z+.02),u.ballFlare=Math.max(u.ballFlare,.3*Math.sin(Dt*n)),n>=1&&(Sa(e.position,14,.6),Id(t),u.hooks.onPageFate&&u.hooks.onPageFate(t.leaf,"burned"))}}}function pE(i){let t=u.poker;if(!(!u.poking||t.vel.length()<.1)){for(let e of u.balls)if(!(e.held||e.fly)&&e.m.position.distanceTo(t.tip)<e.r+.035){let n=t.vel.clone();n.y=0,n.length()>2&&n.setLength(2),e.v=(e.v||new N).addScaledVector(n,7*i),e.v.y=Math.max(e.v.y,Math.min(.6,n.length()*.2)),e.still=0,(!e.hit||u.time-e.hit>.3)&&(e.hit=u.time,u.hooks.sfx&&u.hooks.sfx("tap"))}}}function mE(i){let t=new Bt({color:1709588,roughness:.45,metalness:.8}),e=new Bt({color:10122032,roughness:.35,metalness:.9}),n=new Me;i.add(n),n.visible=!1;let s=new et(new fe(.007,.007,1,10),t);n.add(s);let r=new et(new fe(.006,.004,.07,8),t);n.add(r);let o=new et(new Di(.035,.007,8,20),e);n.add(o);let a=new et(new En(.009,10,8),new Ze({color:16738848}));n.add(a);let l=new Me;i.add(l);let c=new et(new fe(.07,.08,.02,20),t);c.position.y=.01,l.add(c);let h=new et(new fe(.008,.008,.62,8),t);h.position.y=.32,l.add(h);let f=new et(new Di(.03,.006,8,16,Dt),e);f.position.set(0,.6,0),f.rotation.y=Dt/2,l.add(f);let d=new et(new En(.016,12,10),e);d.position.y=.64,l.add(d);let p=new Me;l.add(p);let g=new et(new fe(.007,.007,.66,10),t);g.position.set(.032,.3,0),p.add(g);let v=new et(new Di(.03,.007,8,20),e);v.position.set(.032,.66,0),v.rotation.y=Dt/2,p.add(v);let m=new et(new fe(.006,.004,.06,8),t);m.position.set(.05,0,0),m.rotation.z=.9,p.add(m),l.position.set(Jt.w/2+.07,Jt.y0,Jt.z+.09),l.rotation.y=-.7;let x=new et(new fe(.09,.09,.75,8),new Ze({visible:!1}));return x.position.y=.36,l.add(x),Object.assign(n,{shaft:s,hook:r,ring:o,glow:a,stand:l,hung:p,hit:x,tip:new N,vel:new N,heat:0,held:!1})}function gE(i,t){return u.env!=="fire"?!1:(fh(i,t),Ea.intersectObject(u.poker.hit,!1).length>0)}function zn(i){let t=u.poker;if(t.held!==i){if(t.held=i,t.hung.visible=!i,t.visible=i,u.poking=!1,i){let e=new N(.12,wa()+.2,u.room.fz+.25);t.goal=e.clone(),t.tip.copy(e),t.vel.set(0,0,0),j0(e),t.heat=0,u.hooks.sfx&&u.hooks.sfx("tap"),u.burning||(u.watch="fire",kn())}else!u.burning&&!u.toss&&!u.grounded&&u.active&&(u.watch=null,kn());u.burning&&!u.burning.ash?i?Pe("Drag to poke the book. Tap here to put the poker back",()=>zn(!1)):Pe(ya(),()=>zn(!0)):!u.burning&&!u.ashes&&Pe(i?"Drag to poke the fire. Tap here to put the poker back":"",i?()=>zn(!1):null)}}var wa=()=>u.room.gy+.07,Nd=.7,K0=2.6;function xE(){u.burning||u.ashes||(Pe(`Zoom ${Math.round(u.zoom*100)}%`),clearTimeout(u.zlT),u.zlT=setTimeout(()=>{u&&!u.burning&&!u.ashes&&!u.poker.held&&Pe("")},900))}function Ld(i,t){fh(i,t);let e=new N(0,.5,.87).normalize(),n=new mn().setFromNormalAndCoplanarPoint(e,new N(0,wa()+.08,u.room.fz)),s=new N;return Ea.ray.intersectPlane(n,s)?(s.x=ie(s.x,-Jt.w/2+.07,Jt.w/2-.07),s.y=ie(s.y,Jt.y0+.02,Jt.y0+.6),s.z=ie(s.z,Jt.z-Jt.depth+.06,Jt.z+.32),s):null}function vE(i){let t=u.poker;if(!t.held||!t.goal)return;let e=t.tip.clone();t.tip.lerp(t.goal,1-Math.exp(-i*24));let n=t.tip.clone().sub(e).divideScalar(Math.max(i,.001));t.vel.lerp(n,.6),j0(t.tip),t.heat=Math.min(1,t.heat+i*.4*(u.burning?1:.5)),t.glow.material.color.setRGB(.3+.7*t.heat,.12+.3*t.heat*t.heat,.05),yE(i),_E(i),pE(i)}function Sa(i,t=14,e=.8){let n=u.room.ev;for(let s=0;s<t;s++){let r=n[(u.evi=(u.evi||0)+1)%n.length];r.life=0,r.max=.5+Math.random()*.9,r.x=i.x,r.y=i.y,r.z=i.z,r.vx=(Math.random()-.5)*.7,r.vy=.3+Math.random()*e}}function yE(i){let t=u.room,e=u.poker,n=e.vel.clone();n.y=0;let s=n.length(),r=0,o=0;for(let a of t.logs){let l=a.m,c=new N(0,1,0).applyQuaternion(l.quaternion).normalize();if(u.poking&&s>.1){let h=l.position.clone().addScaledVector(c,-a.len/2),f=c.clone().multiplyScalar(a.len),d=ie(e.tip.clone().sub(h).dot(f)/f.lengthSq(),0,1),p=h.clone().addScaledVector(f,d);if(p.distanceTo(e.tip)<a.r+.035){let v=n.clone();v.length()>2.5&&v.setLength(2.5),a.v.addScaledVector(v,4*i);let m=new N().crossVectors(c,new N(0,1,0)).normalize();a.roll+=v.dot(m)/a.r*.25*i*10,l.rotateOnWorldAxis(new N(0,1,0),(d-.5)*v.length()*i*2),(!a.hit||u.time-a.hit>.3)&&(a.hit=u.time,Sa(p,16),u.hooks.sfx&&u.hooks.sfx("thud",.3))}}l.position.addScaledVector(a.v,i),a.v.multiplyScalar(Math.pow(.03,i)),Math.abs(a.roll)>.001&&(l.rotateOnWorldAxis(c,a.roll*i),a.roll*=Math.pow(.05,i)),l.position.x=ie(l.position.x,-Jt.w/2+.3,Jt.w/2-.3),l.position.z=ie(l.position.z,t.fz-.24,t.fz+.22),r+=l.position.x-a.home.x,o+=l.position.z-a.home.z}r/=t.logs.length,o/=t.logs.length;for(let a of t.flames)a.position.x+=(a.userData.home.x+r*.8-a.position.x)*Math.min(1,i*3),a.position.z+=(a.userData.home.z+o*.8-a.position.z)*Math.min(1,i*3)}function _E(i){let t=u.ash,e=u.poker;if(!t.visible||!u.poking||!u.burning)return;let n=t.position.clone().sub(e.tip);n.y=0;let s=e.vel.clone();s.y=0,n.length()<t.scale.x+.03&&s.length()>.08&&(t.position.addScaledVector(s,i*.6),t.position.x=ie(t.position.x,-.6,.6),t.position.z=ie(t.position.z,u.room.fz-.25,u.room.fz+.25),t.scale.x=Math.min(.2,t.scale.x*(1+i*.8)),t.scale.z=Math.min(.17,t.scale.z*(1+i*.6)),t.scale.y=Math.max(.02,t.scale.y*(1-i*.5)),Math.random()<i*12&&Sa(t.position,3,.4))}function j0(i){let t=u.poker,e=u.camera,n=new N,s=new N,r=new N;e.getWorldDirection(n),s.crossVectors(n,e.up).normalize(),r.crossVectors(s,n).normalize();let o=e.position.clone().addScaledVector(n,.35).addScaledVector(s,.2).addScaledVector(r,-.28),a=i.clone().sub(o),l=a.length(),c=o.clone().addScaledVector(a,.5);t.shaft.position.copy(c),t.shaft.scale.y=l,t.shaft.quaternion.setFromUnitVectors(new N(0,1,0),a.clone().normalize()),t.ring.position.copy(o),t.ring.quaternion.copy(t.shaft.quaternion),t.hook.position.copy(i).add(new N(0,.03,0)),t.glow.position.copy(i)}function ME(i){let t=u.burning;if(!t||t.ash||u.fly)return;let e=u.book.grp,n=u.bookVel;if(u.poker.visible&&u.poking){let l=e.position.clone().sub(u.poker.tip);if(l.y=0,l.length()<.14&&u.poker.vel.length()>.1){let h=u.poker.vel.clone();if(h.y=0,h.length()>2.2&&h.setLength(2.2),n.addScaledVector(h,7*i),n.y=Math.max(n.y,Math.min(1,h.length()*.38)),u.bookSpin+=(Math.random()-.5)*h.length()*4,!u.lastHit||u.time-u.lastHit>.25){u.lastHit=u.time;for(let f=0;f<18;f++){let d=u.room.ev[(u.evi=(u.evi||0)+1)%u.room.ev.length];d.life=0,d.max=.6+Math.random(),d.x=e.position.x,d.y=e.position.y,d.z=e.position.z,d.vx=(Math.random()-.5)*.6,d.vy=.4+Math.random()*.8}u.hooks.sfx&&u.hooks.sfx("thud",.4)}}}let s=wa()+.1;n.y-=4.5*i,e.position.addScaledVector(n,i),e.position.y<=s&&(e.position.y=s,n.y<-.4&&u.hooks.sfx&&u.hooks.sfx("thud",.25),n.y=Math.abs(n.y)>.5?-n.y*.3:0,n.x*=Math.pow(.01,i),n.z*=Math.pow(.01,i),u.bookSpin*=Math.pow(.03,i));let r=.34,o=u.room.fz-.06,a=u.room.fz+.26;Math.abs(e.position.x)>r&&(e.position.x=Math.sign(e.position.x)*r,n.x*=-.4),e.position.z<o&&(e.position.z=o,n.z*=-.4),e.position.z>a&&(e.position.z=a,n.z*=-.4),Math.abs(u.bookSpin)>.01&&e.rotateOnWorldAxis(new N(0,1,0),u.bookSpin*i),e.position.y>s+.01?(e.rotateX(n.length()*i*4),e.rotateZ(u.bookSpin*i*.5)):u.restQ&&e.quaternion.slerp(u.restQ,Math.min(1,i*5))}function bE(i){i=i==="rain"?"rain":"fire",i==="rain"&&!u.garden&&(u.garden=w0(u.scene,u.renderer,u.assetBase)),u.env=i;let t=i==="rain";u.fireGrp.visible=!t,u.garden&&(u.garden.grp.visible=t),u.scene.background.set(t?8160907:459779),u.scene.fog.color.set(t?8160907:459779),u.scene.fog.near=t?3:5,u.scene.fog.far=t?24:11,u.renderer.toneMappingExposure=t?1.05:1.25;let e=u.book;e.lamp.color.set(t?16769728:16758904),e.glow.color.set(t?11058379:16747072),t&&!u.sashiko&&(u.sashiko=S0(),u.sashiko.repeat.set(2.4,1.7)),u.plaid||(u.plaid=u.lap.material.map),u.lap.material.map=t?u.sashiko:u.plaid,u.lap.material.color.set(t?14212324:12630192),u.lap.material.needsUpdate=!0}function wE(i){let t=u.toss,e=u.book.grp,n=.03,s=!1,r=0,o=4,a=i/o;for(let l=0;l<o;l++){let c=e.position,h=c.z;t.v.y-=9.8*a,c.addScaledVector(t.v,a),t.w.lengthSq()>1e-4&&e.rotateOnWorldAxis(t.w.clone().normalize(),t.w.length()*a),c.y>St.eaveY-.06&&c.z>St.eaveZ&&(c.y=St.eaveY-.06,t.v.y=-Math.abs(t.v.y)*.3),h>=St.edgeZ&&c.z<St.edgeZ&&c.y<St.porchY-.01&&(c.z=St.edgeZ,r=Math.max(r,Math.abs(t.v.z)),t.v.z=Math.abs(t.v.z)*.3);let f=c.z>St.edgeZ&&Math.abs(c.x)<St.porchW,d=(f?St.porchY:St.groundY)+n;if(c.y<d){c.y=d,s=!0,r=Math.max(r,-t.v.y);let p=!f&&ih(c.x,c.z);p?(t.wet||(t.wet=p,u.garden.splash(c,ie(-t.v.y/3,.35,1)),u.hooks.sfx&&u.hooks.sfx("splash",ie(-t.v.y/3,.4,1))),t.v.y=0,t.v.x*=.25,t.v.z*=.25,t.w.multiplyScalar(.2)):(t.v.y=Math.abs(t.v.y)>.6?-t.v.y*.3:0,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.55))}Math.abs(c.x)>6&&(c.x=Math.sign(c.x)*6,t.v.x*=-.3),c.z<-10.7&&(c.z=-10.7,t.v.z*=-.3),c.z>.8&&(c.z=.8,t.v.z*=-.3)}if(r>1.1&&!t.wet&&u.hooks.sfx&&u.hooks.sfx("thud",Math.min(1,r/4)),t.still=s&&t.v.length()<.3?t.still+i:0,t.still>.2||t.wet&&s&&t.v.length()<.6){u.toss=null;let l=new Ge().setFromQuaternion(e.quaternion,"YXZ").y;t.wet?(u.restQ=new Ve().setFromEuler(new Ge(-Dt/2,l,0,"YXZ")),u.soaking={t:0,rt:0,rip:0,y:St.groundY-.003},u.fireSpot=e.position.clone(),u.watch="fire",kn(),Pe(Fd(),null)):(u.grounded={q:new Ve().setFromEuler(new Ge(-Dt/2,l,0,"YXZ")),t:u.time},Pe("Missed!"))}}function Fd(){let i=Math.round(u.wetL*100);return(u.wetL>=1?"Completely waterlogged":`Soaking up water ${i}%`)+". Tap the book to pull it out"}function SE(i){let t=u.soaking;if(!t)return;let e=u.book.grp;t.t+=i,t.rt+=i,t.rip+=i,u.wetL=Math.min(1,u.wetL+i/12),u.crinkle=Math.max(u.crinkle,u.wetL),e.quaternion.slerp(u.restQ,Math.min(1,i*4)),e.position.y+=(t.y-u.wetL*.012+Math.sin(u.time*1.7)*.0015-e.position.y)*Math.min(1,i*3),t.rip>.8&&(t.rip=0,u.garden.ripple(e.position.x,e.position.z,.25)),t.rt>.3&&(t.rt=0,u.charrer&&(dh(u.burnL,!1,0),u.coverTex.needsUpdate=!0),kd(),u.label.textContent!==Fd()&&Pe(Fd(),null))}function Q0(){u.soaking&&(u.soaking=null,Pe(""),u.hooks.sfx&&u.hooks.sfx("splash",.35),u.garden.splash(u.book.grp.position,.35),to(.85,.45),u.hooks.onBookSoak&&u.hooks.onBookSoak(u.wetL))}var Ma=new N(0,.66,-.36),EE=-Dt/2+1.05;function Hd(){let i=new Ve().setFromEuler(new Ge(EE,0,0));return{q:i,n:new N(0,0,1).applyQuaternion(i),up:new N(0,1,0).applyQuaternion(i)}}function Vd(){let i=u.camera,t=Math.tan(i.fov*Dt/360),e=t*i.aspect;return Math.max(we.pw/2*1.08/e,we.ph/2*1.05/t)}function Yi(){let i=u.camera,t=Math.tan(i.fov*Dt/360),e=t*i.aspect,n=Vd()/u.zoom;return{x:Math.max(0,we.pw/2+.006-e*n),y:Math.max(0,we.ph/2+.006-t*n)}}function Bd(i,t){let e=u.camera,n=Math.tan(e.fov*Dt/360),s=n*e.aspect,{q:r,n:o,up:a}=Hd();if(u.watch==="fire"&&u.env==="rain"){let m=u.fireSpot&&u.soaking?u.fireSpot:new N(St.puddles[0].x,St.groundY,St.puddles[0].z);return{pos:new N(m.x*.6,St.groundY+1.3,m.z+2.1),tgt:new N(m.x,St.groundY+.05,m.z-.1),up:new N(0,1,0)}}if(u.watch==="fire"){let m=Jt.z-Jt.depth*.45;return{pos:new N(.12,Jt.y0+.55,Jt.z+1.2),tgt:new N(.09,Jt.y0+.22,m+.1),up:new N(0,1,0)}}if(u.watch==="spot"&&u.spot)return{pos:u.spot.clone().add(new N(0,.65,.85)),tgt:u.spot.clone(),up:new N(0,1,0)};if(!i){let m=we.pw*2+.018,x=m/2/(s*.995),y=new N(0,-.5,-.87).normalize(),w=Ma.clone().sub(y.clone().multiplyScalar(x)),b=w.clone().add(y.clone().applyAxisAngle(new N(1,0,0),Math.atan(n*.42)));return{pos:w,tgt:b,up:new N(0,1,0)}}let l=Vd()/u.zoom,c=Yi(),h=t||u.pan,f=Math.max(0,n*l-we.ph/2),d=ie(h.x,-c.x,c.x),p=ie(h.y,-c.y,c.y)+f*.55,g=(i<0?u.lift.l:u.lift.r)+.0045,v=new N(i*we.pw/2+d,p,g).applyQuaternion(r).add(Ma);return{pos:v.clone().add(o.clone().multiplyScalar(l)),tgt:v,up:a}}function kn(i){let t=Bd(u.view.side);u.camGoal={pos:t.pos,tgt:t.tgt,up:t.up},(i||!u.camCur)&&(u.camCur={pos:t.pos.clone(),tgt:t.tgt.clone(),up:t.up.clone()}),u.camT=i?1:0,u.camFrom={pos:u.camCur.pos.clone(),tgt:u.camCur.tgt.clone(),up:u.camCur.up.clone()}}function TE(i){if(!u.camGoal)return;let t=u.camCur,e=u.turn;if(e&&e.follow&&!u.watch){let s=e.dir>0?e.theta/Dt:1-e.theta/Dt,r=s*s*(3-2*s),o=Bd(e.follow),a=Bd(-e.follow);t.pos.lerpVectors(o.pos,a.pos,r),t.tgt.lerpVectors(o.tgt,a.tgt,r),t.up.lerpVectors(o.up,a.up,r).normalize(),u.camT=1}else{u.camT=Math.min(1,u.camT+i/.6);let s=hh(u.camT),r=u.camFrom,o=u.camGoal;t.pos.lerpVectors(r.pos,o.pos,s),t.tgt.lerpVectors(r.tgt,o.tgt,s),t.up.lerpVectors(r.up,o.up,s).normalize()}let n=u.camera;n.position.copy(t.pos),u.view.side||(n.position.x+=Math.sin(u.time*.21)*.004,n.position.y+=Math.sin(u.time*.29)*.003),n.up.copy(t.up),n.lookAt(t.tgt)}var Ea=new Ls,C0=new pt;function fh(i,t){let e=u.canvas.getBoundingClientRect();C0.set((i-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1),Ea.setFromCamera(C0,u.camera)}function ba(i,t){fh(i,t);let e=u.book.grp;e.updateMatrixWorld();let n=new N(0,0,1).applyQuaternion(e.quaternion),s=new mn().setFromNormalAndCoplanarPoint(n,e.position),r=new N;return Ea.ray.intersectPlane(s,r)?e.worldToLocal(r):null}function Pd(i,t){return fh(i,t),Ea.intersectObject(u.book.grp,!0).length>0}function Dd(i){return!i||Math.abs(i.y)>we.ph/2+.008?!1:u.closed||u.cover.target<Dt?i.x>-.006&&i.x<we.pw+.008:Math.abs(i.x)<we.pw+.008}var ch=i=>i-u.first>0&&(i-u.first)%2===1?-1:1;function Cn(i){u.view.side!==i&&(u.view.side=i,kn(),zd(),u.hooks.onView&&u.hooks.onView(i))}function tg(){let i=[...u.touches.values()];return Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}function jr(i){let t=u.view.side;if(!t){i<0&&u.spread===0?va():sh(i);return}i>0?t<0?rh(u.spread)&&Cn(1):sh(1):t>0?u.spread>0?Cn(-1):va():sh(-1)}function AE(i){if(u.hooks.onInteract&&u.hooks.onInteract(),u.touches.set(i.pointerId,{x:i.clientX,y:i.clientY}),u.touches.size===2){u.ptr&&clearTimeout(u.ptr.hold),u.rip&&u.rip.phase==="grab"&&Z0(),u.turn&&u.turn.target==null&&(u.turn.target=u.turn.dir>0?0:Dt),u.lifting&&(u.lifting=null,to(.3,.02)),u.ptr=null;let e=[...u.touches.values()];u.pinch={d0:tg(),mx:(e[0].x+e[1].x)/2,my:(e[0].y+e[1].y)/2,done:!1,z0:u.zoom};return}if(u.ptr||u.pinch)return;let t=u.ptr={id:i.pointerId,x0:i.clientX,y0:i.clientY,t0:performance.now(),L0:ba(i.clientX,i.clientY),hist:[],mode:"pending"};X0()&&(t.hold=setTimeout(()=>tE(t),380));try{u.canvas.setPointerCapture(i.pointerId)}catch{}}function RE(i){if(u.touches.has(i.pointerId)&&u.touches.set(i.pointerId,{x:i.clientX,y:i.clientY}),u.pinch&&u.touches.size>=2&&!u.pinch.done){let s=tg()/Math.max(1,u.pinch.d0);if(u.fly||u.burning||u.soaking||u.ashes)return;if(u.closed||u.cover.target<Dt){s>1.18&&(u.pinch.done=!0,z0());return}if(s<.85&&!u.view.side&&!u.turn){u.pinch.done=!0,va();return}if(s>1.18&&!u.view.side){u.pinch.done=!0;let r=ba(u.pinch.mx,u.pinch.my);Cn(r&&r.x<0&&u.spread>0?-1:rh(u.spread)?1:-1)}else if(u.view.side&&!u.turn){if(u.pinch.zoomed=!0,u.zoom=ie(u.pinch.z0*s,Nd,K0),u.pinch.z0*s<Nd*.82){u.pinch.done=!0,u.pinch.zoomed=!1,u.zoom=u.pinch.z0,Cn(0);return}kn(!0),xE()}return}let t=u.ptr;if(!t||t.id!==i.pointerId)return;let e=i.clientX-t.x0,n=i.clientY-t.y0;if(t.hist.push([i.clientX,i.clientY,i.timeStamp]),t.hist.length>6&&t.hist.shift(),t.mode==="rip"){nE(i.clientX,i.clientY);return}if(t.mode==="pending"&&Math.hypot(e,n)>8)if(clearTimeout(t.hold),u.ballHeld&&!u.ballHeld.fly&&!u.view.side&&n<0&&Math.abs(n)>Math.abs(e)&&!(u.closed&&Dd(t.L0)))t.mode="ball";else if(u.poker.held&&!u.fly&&!u.toss){t.mode="poke",u.poking=!0;let s=Ld(i.clientX,i.clientY);s&&(u.poker.goal=s)}else if(u.burning||u.soaking)t.mode="none";else if(u.closed&&!u.fly&&!u.burning&&!u.toss&&!u.grounded&&Dd(t.L0)){t.mode="lift";let s=u.book.grp;u.lifting={base:s.position.clone()},u.hooks.sfx&&u.hooks.sfx("tap")}else if(u.view.side&&!u.closed&&!u.turn&&(Yi().x>5e-4||Yi().y>5e-4))t.mode="pan",t.pan0={x:ie(u.pan.x,-Yi().x,Yi().x),y:ie(u.pan.y,-Yi().y,Yi().y)};else if(!u.closed&&!u.fly&&!u.burning&&u.cover.ang>=Dt&&Math.abs(e)>Math.abs(n)&&!u.turn){let s=t.L0?t.L0.x<0?-1:1:e>0?-1:1;s>0&&e<0||s<0&&e>0?s<0&&u.spread===0?(va(),t.mode="none"):t.mode=O0(s)?"turn":"none":t.mode=u.view.side?"slide":"none"}else!u.closed&&u.view.side&&n>0&&Math.abs(n)>Math.abs(e)*1.3&&!u.fly&&!u.burning?t.mode="down":t.mode="none";if(t.mode==="pan"){let s=u.canvas.clientWidth||innerWidth,r=u.camera,o=Math.tan(r.fov*Dt/360)*r.aspect,a=2*o*(Vd()/u.zoom)/s,l=Yi();u.pan={x:ie(t.pan0.x-e*a,-l.x,l.x),y:ie(t.pan0.y+n*a,-l.y,l.y)},t.over={x:t.pan0.x-e*a-u.pan.x,y:t.pan0.y+n*a-u.pan.y,mpp:a},kn(!0);return}if(t.mode==="poke"){let s=Ld(i.clientX,i.clientY);s&&(u.poker.goal=s);return}if(t.mode==="lift"&&u.lifting){let s=u.canvas.clientWidth||innerWidth,r=.9/s,o=u.book.grp,a=new N(1,0,0),l=new N(0,1,0);o.position.copy(u.lifting.base).addScaledVector(a,e*r*.45).addScaledVector(l,Math.max(-.02,-n*r*.5)+.03).add(new N(0,0,.06)),o.quaternion.copy(Hd().q),o.rotateX(ie(-n/600,-.2,.5)),o.rotateY(ie(e/900,-.3,.3))}if(t.mode==="turn"&&u.turn){let s=ba(i.clientX,i.clientY),r,o=u.canvas.clientWidth||innerWidth;u.view.side?r=u.turn.dir>0?ie(-e/(o*.75),0,1)*Dt:Dt-ie(e/(o*.75),0,1)*Dt:s?r=Math.acos(ie(s.x/(we.pw*.92),-1,1)):r=u.turn.dir>0?ie(-e/200,0,1)*Dt:Dt-ie(e/200,0,1)*Dt,u.turn.theta=ie(r,0,Dt),u.turn.target=null,Od(u.turn.theta)}}function P0(i){if(u.touches.delete(i.pointerId),u.pinch){if(u.touches.size===0){if(u.pinch.zoomed){let d=Yi();u.pan={x:ie(u.pan.x,-d.x,d.x),y:ie(u.pan.y,-d.y,d.y)},u.hooks.onZoom&&u.hooks.onZoom(u.zoom,u.pan)}u.pinch=null}return}let t=u.ptr;if(!t||t.id!==i.pointerId)return;if(u.ptr=null,clearTimeout(t.hold),t.mode==="rip"){Z0();return}let e=t.hist,n=e[e.length-1],s=e[0],r=e.length>1?Math.max(1,n[2]-s[2]):1,o=e.length>1?(n[0]-s[0])/r:0,a=e.length>1?(n[1]-s[1])/r:0;if(t.mode==="poke"){u.poking=!1;return}if(t.mode==="ball"){a<-.4&&i.timeStamp-n[2]<220&&J0(o,a);return}if(t.mode==="lift"){let d=u.canvas.clientWidth||innerWidth;a<-.4&&i.timeStamp-n[2]<220?G0(o,a):(u.lifting=null,to(.35,.03));return}if(t.mode==="turn"&&u.turn){let d=u.turn,p=d.dir>0,g=p?d.theta>Dt/2||o<-.25:d.theta<Dt/2||o>.25;p&&o>.25&&(g=!1),!p&&o<-.25&&(g=!1),d.target=p?g?Dt:0:g?0:Dt;return}if(t.mode==="pan"){u.hooks.onZoom&&u.hooks.onZoom(u.zoom,u.pan);let d=t.over;if(!d)return;d.x/d.mpp>70?jr(1):d.x/d.mpp<-70?jr(-1):d.y/d.mpp>90&&Math.abs(d.x/d.mpp)<40&&Cn(0);return}if(t.mode==="down"){i.clientY-t.y0>60&&Cn(0);return}if(t.mode==="slide"){let d=i.clientX-t.x0;d<-50&&u.view.side<0&&rh(u.spread)?Cn(1):d>50&&u.view.side>0&&u.spread>0&&Cn(-1);return}if(t.mode!=="pending"||performance.now()-t.t0>400)return;if(!u.fly&&!u.toss&&gE(i.clientX,i.clientY)){zn(!u.poker.held);return}if(!u.fly&&!u.toss&&!u.ballHeld&&!u.rip){let d=cE(i.clientX,i.clientY);if(d){lE(d);return}}if(u.rip||u.poker.held&&!u.burning||u.toss)return;if(u.grounded){Pd(i.clientX,i.clientY)&&(u.grounded=null,Pe(""),to(.8,.35));return}if(u.ashes){u.hooks.onTap&&u.hooks.onTap();return}if(u.burning){Pd(i.clientX,i.clientY)&&W0();return}if(u.soaking){Pd(i.clientX,i.clientY)&&Q0();return}if(u.fly)return;let l=ba(i.clientX,i.clientY),c=Dd(l);if(u.closed||u.cover.target<Dt){c?z0():u.hooks.onTap&&u.hooks.onTap();return}if(u.cover.ang<Dt)return;if(!u.view.side){if(!c){u.hooks.onTap&&u.hooks.onTap();return}if(l.x>we.pw*.62)return jr(1);if(l.x<-we.pw*.62)return jr(-1);Cn(l.x<0?u.spread>0?-1:1:rh(u.spread)?1:-1);return}if(!c){Cn(0);return}let h=u.canvas.getBoundingClientRect(),f=(i.clientX-h.left)/h.width;f>.72?jr(1):f<.28?jr(-1):u.hooks.onTap&&u.hooks.onTap()}function CE(i){if(!u||!u.active)return;u.raf=requestAnimationFrame(Gd);let t=Math.min(.05,(i-(u.last||i))/1e3);u.last=i,u.time+=t;let e=u.room,n=u.time,s=u.book;if(u.env==="rain"){u.garden.update(n,t,u.camera),s.lamp.intensity=.75,s.glow.intensity=.9;for(let r of u.mats)r.emissiveIntensity=.2}else{for(let c of e.flames)c.material.uniforms.T.value=n;for(let c of e.bookFlames)c.material.uniforms.T.value=n*1.2;e.ember.material.uniforms.T.value=n;let r=.82+.1*Math.sin(n*7.3)+.06*Math.sin(n*13.1+1)+.05*Math.sin(n*2.3),o=1+u.flare*.7;e.fire.intensity=11*r*o,e.fire2.intensity=1.2*(1.6-r),e.halo.material.opacity=(.32+.12*r)*o,e.logMat.emissiveIntensity=.9+.5*Math.sin(n*1.7)*Math.sin(n*.9),e.fire.position.x=Math.sin(n*3.1)*.03,s.lamp.intensity=.55+.35*r,s.glow.intensity=(1.1+.6*(r-.82)*5)*o;let a=.27+.05*r;for(let c of u.mats)c.emissiveIntensity=a;let l=e.embers.geometry.attributes.position;e.ev.forEach((c,h)=>{c.life+=t,c.life>c.max&&(c.life=0,c.max=1.2+Math.random()*2.2,c.x=(Math.random()-.5)*.5,c.y=e.gy+.1,c.z=e.fz+(Math.random()-.5)*.2,c.vx=(Math.random()-.5)*.05,c.vy=.25+Math.random()*.35+u.flare*.3),c.vx+=Math.sin(n*3+h)*.08*t,c.x+=c.vx*t,c.y+=c.vy*t;let f=c.y<Jt.y0+Jt.h+.3;l.setXYZ(h,c.x,f?c.y:-10,c.z)}),l.needsUpdate=!0}if(WS(t),sE(t),fE(t),H0(t),JS(t),$S(t),vE(t),ME(t),SE(t),KS(t),TE(t),u.grounded&&(u.book.grp.quaternion.slerp(u.grounded.q,Math.min(1,t*6)),u.time-u.grounded.t>.7&&(u.grounded=null,Pe(""),u.watch=null,to(.75,.4))),u.renderer.render(u.scene,u.camera),!u.checked){u.checked=!0;let r=u.renderer.getContext();if(r.isContextLost&&r.isContextLost())throw new Error("3D graphics are unavailable right now")}}function Gd(i){try{CE(i)}catch(t){u&&(u.active=!1,cancelAnimationFrame(u.raf)),u&&u.hooks.onError&&u.hooks.onError(t)}}function PE(i,t,e={}){if(u){u.hooks=t;return}let n=document.createElement("canvas");n.className="fside",i.prepend(n),n.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none";let s=document.createElement("div");s.className="fslabel",s.style.cssText="position:absolute;left:0;right:0;margin:auto;width:max-content;max-width:86%;bottom:calc(env(safe-area-inset-bottom) + 96px);padding:9px 15px;border-radius:18px;background:rgba(30,16,8,.72);color:#ffd9a8;font:600 14px -apple-system,system-ui,sans-serif;text-align:center;pointer-events:none;opacity:0;transition:opacity .3s;z-index:2;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)",i.append(s);let r=new Fr({canvas:n,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio||1,2)),r.outputColorSpace=Se,r.toneMapping=Us,r.toneMappingExposure=1.25;let o=new Li;o.background=new wt(459779),o.fog=new Ts(459779,5,11);let a=new on(60,1,.02,30);u={canvas:n,label:s,renderer:r,scene:o,camera:a,hooks:t,active:!1,time:0,num:0,spread:0,page:0,view:{side:0},cache:new Map,mats:[],lift:{l:.002,r:.002,T:.01},first:0,turn:null,ptr:null,touches:new Map,pinch:null,cover:{ang:Dt,target:Dt},ashes:!1,bookFire:0,bookVel:new N,bookSpin:0,poking:!1,fireSpot:new N,closed:!1,closing:!1,fly:null,burning:null,lifting:null,flare:0,burnL:0,watch:null,toss:null,grounded:null,zoom:1,pan:{x:0,y:0},rip:null,balls:[],ballHeld:null,ballFlare:0,stale:new Map,soaking:null,wetL:0,crinkle:0},u.blank=Rd(""),u.endpaper=Rd("Ex Libris"),u.loadingTex=Rd("\u2026"),u.assetBase=e.assetBase||"assets/",u.env="fire",u.fireGrp=new Me,o.add(u.fireGrp),u.room=OS(u.fireGrp,u.assetBase),u.room.bookFlames=[0,1].map(l=>{let c=new et(new $t(.38,.5),Ud(7.3+l*2.1));return c.rotation.y=l?.5:-.4,c.visible=!1,c.renderOrder=3,u.fireGrp.add(c),c}),u.lap=zS(o),u.book=kS(o),u.poker=mE(u.fireGrp),u.ash=ZS(),s.addEventListener("click",l=>{l.stopPropagation(),u.labelAct&&u.labelAct()}),u.mats=[u.book.left.material,u.book.right.material,u.book.turnF.material,u.book.turnB.material],n.addEventListener("pointerdown",AE),n.addEventListener("pointermove",RE),n.addEventListener("pointerup",P0),n.addEventListener("pointercancel",P0),addEventListener("resize",()=>setTimeout(eg,60)),document.addEventListener("visibilitychange",()=>{u.active&&(document.hidden?(cancelAnimationFrame(u.raf),u.raf=0):(u.last=0,u.raf=requestAnimationFrame(Gd)))})}function eg(){if(!u)return;let i=u.canvas.clientWidth||innerWidth,t=u.canvas.clientHeight||innerHeight;u.renderer.setSize(i,t,!1),u.camera.aspect=i/t,u.camera.fov=ie(2*Math.atan(Math.tan(18*Dt/180)/u.camera.aspect)*180/Dt,40,72),u.camera.updateProjectionMatrix(),kn(!0)}function IE(i){if(!u)return;if(u.rip){for(let r of u.rip.own)r.dispose();lh()}oE();for(let[,r]of u.cache)r.tex&&r.tex.dispose(),r.old&&r.old.dispose();u.cache.clear();for(let[,r]of u.stale)r.dispose();u.stale.clear(),bE(i.env),u.soaking=null,u.num=i.num,u.first=i.skipFirst&&i.num>2?1:0,u.turn=null,u.fly=null,u.burning=null,u.lifting=null,u.toss=null,u.grounded=null,u.flare=0,u.watch=null,Pe(""),u.zoom=ie(i.zoom||1,Nd,K0),u.pan=i.pan?{x:+i.pan.x||0,y:+i.pan.y||0}:{x:0,y:1},u.cover.ang=u.cover.target=Dt,u.closed=!1,u.closing=!1,u.ashes=!1,u.bookFire=0,u.bookVel.set(0,0,0),u.bookSpin=0,u.poking=!1,u.poker.held=!0,zn(!1),u.ash.visible=!1,u.viewBefore=0,u.hooks.sfx&&u.hooks.sfx("fireLevel",0),u.book.grp.visible=!0,u.book.grp.scale.setScalar(1);let t=i.ratio&&i.ratio>.8&&i.ratio<2?i.ratio:1.47;we.ph=we.pw*t;for(let r of[u.book.left,u.book.right])r.geometry.dispose(),r.geometry=L0(r===u.book.left?-1:1);let e=new $t(we.pw,we.ph,32,10),n=e.clone(),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setX(r,1-s.getX(r));u.book.turnF.geometry.dispose(),u.book.turnB.geometry.dispose(),u.book.turnF.geometry=e,u.book.turnB.geometry=n,HS(),eo(D0(i.page||0)),u.view.side=i.close?ch(i.page||0):0,u.touches.clear(),u.pinch=null,XS(),aE(u.coverInfo&&u.coverInfo.torn),u.canvas.style.display="block",u.active=!0,eg(),H0(0),u.last=0,u.checked=!1,cancelAnimationFrame(u.raf),u.raf=requestAnimationFrame(Gd)}function NE(){if(u){if(u.burning&&!u.burning.ash&&W0(),u.soaking&&Q0(),u.poker.held&&zn(!1),u.ptr&&clearTimeout(u.ptr.hold),u.rip){let i=u.rip;(i.phase==="free"||i.phase==="crumple")&&u.hooks.onPageFate&&u.hooks.onPageFate(i.leaf,"crumpled");for(let t of i.own)t.dispose();u.active=!1,lh()}u.active=!1,cancelAnimationFrame(u.raf),u.raf=0,u.canvas.style.display="none",Pe(""),u.turn=null,u.ptr=null,u.touches.clear(),u.pinch=null,u.fly=null,u.lifting=null,u.toss=null,u.grounded=null}}function LE(i){if(!u||!u.active||u.turn||u.closed)return;i=ie(i,u.first,u.num-1);let t=D0(i);t!==u.spread&&eo(t),u.view.side&&ch(i)!==u.view.side&&(u.view.side=ch(i),kn()),u.page=i}function FE(i){if(u){for(let[t,e]of[...u.cache]){if(i&&!i.includes(t))continue;let n=e.tex||e.old;if(e.tex&&e.old&&e.old.dispose(),n){let s=u.stale.get(t);s&&s!==n&&s.dispose(),u.stale.set(t,n)}u.cache.delete(t)}for(let t of u.mats)t.userData.p!=null&&Rn(t,t.userData.p);for(let[t,e]of[...u.stale])u.cache.has(t)||(e.dispose(),u.stale.delete(t))}}function BE(i){u&&(u.view.side=i,kn(),zd())}function DE(){return u&&{env:u.env,soaking:!!u.soaking,wet:u.wetL,crinkle:u.crinkle,rip:u.rip&&{phase:u.rip.phase,k:u.rip.k,p:u.rip.p},balls:u.balls.map(i=>({p:i.p,held:i.held,fly:!!i.fly||!!i.back,moving:!!i.v,burn:i.burn,x:+i.m.position.x.toFixed(3),y:+i.m.position.y.toFixed(3),z:+i.m.position.z.toFixed(3)})),spread:u.spread,page:u.page,side:u.view.side,turning:!!u.turn,num:u.num,closed:u.closed,cover:u.cover.ang,burning:!!u.burning,burn:u.burnL,flying:!!u.fly,tossing:!!u.toss,grounded:!!u.grounded,zoom:u.zoom,pan:u.pan,held:u.poker.held,ashes:u.ashes,first:u.first}}function UE(){return!!(u&&u.active)}function OE(i,t){let e=u.book.grp;e.updateMatrixWorld();let n=e.localToWorld(new N(i,t,.003)).project(u.camera),s=u.canvas.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}function zE(i=0,t=-2){u&&u.closed&&G0(i,t)}function kE(i,t,e){if(!u)return;let n=Ld(i,t);n&&(u.poker.goal=n),u.poking=e!=="up"}function HE(){zn(!0)}function VE(i){u&&(u.burnL=i)}function GE(){let i=u.poker.stand.localToWorld(new N(0,.36,0)).project(u.camera),t=u.canvas.getBoundingClientRect();return{x:t.left+(i.x+1)/2*t.width,y:t.top+(1-i.y)/2*t.height}}function WE(i=0,t=-2){u&&J0(i,t)}function qE(i=0){let t=u.balls[i];if(!t)return null;let e=t.m.position.clone().project(u.camera),n=u.canvas.getBoundingClientRect();return{x:n.left+(e.x+1)/2*n.width,y:n.top+(1-e.y)/2*n.height}}function XE(i){u&&(u.wetL=i,u.crinkle=Math.max(u.crinkle,i),kd())}function YE(){u&&va()}window.Lib3D=Ed;window.Fireside=Wd;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
