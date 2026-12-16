(()=>{var _g=Object.defineProperty;var mf=(i,t)=>{for(var e in t)_g(i,e,{get:t[e],enumerable:!0})};var Ld={};mf(Ld,{_bookCloseup:()=>zE,_dropAt:()=>OE,_shoot:()=>RE,_throw:()=>UE,afterOpen:()=>IE,bookRect:()=>LE,debug:()=>DE,hoopReset:()=>SE,hoopSpot:()=>EE,hoopState:()=>TE,init:()=>_E,open:()=>PE,scrollToTop:()=>FE,setActive:()=>CE,setBooks:()=>ME,setHoopBest:()=>AE,setInsets:()=>bE,setMode:()=>wE,showOptions:()=>NE,stats:()=>BE});var rp=0,hu=1,op=2;var Hs=1,ap=2,Br=3,Xn=0,je=1,Xe=2,Vs=0,Dr=1,qe=2,uu=3,du=4,lp=5;var Gs=100,cp=101,hp=102,up=103,dp=104,fp=200,pp=201,mp=202,gp=203,fu=204,pu=205,xp=206,yp=207,vp=208,_p=209,Mp=210,bp=211,wp=212,Ep=213,Sp=214,gl=0,xl=1,yl=2,Mr=3,vl=4,_l=5,Ml=6,bl=7,mu=0,Tp=1,Ap=2,vi=0,gu=1,xu=2,yu=3,Ws=4,vu=5,_u=6,Mu=7;var bu=300,qs=301,Ur=302,ec=303,nc=304,wn=1e3,pi=1001,wl=1002,cn=1003,Rp=1004;var ea=1005;var En=1006,ic=1007;var Gi=1008;var Cn=1009,wu=1010,Eu=1011,Or=1012,sc=1013,si=1014,Yn=1015,ri=1016,rc=1017,oc=1018,Xs=1020,Su=35902,Tu=35899,Au=1021,Ru=1022,oi=1023,Ui=1026,Wi=1027,ac=1028,lc=1029,xs=1030,cc=1031;var hc=1033,na=33776,ia=33777,sa=33778,ra=33779,uc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,xc=37496,yc=37488,vc=37489,oa=37490,_c=37491,Mc=37808,bc=37809,wc=37810,Ec=37811,Sc=37812,Tc=37813,Ac=37814,Rc=37815,Cc=37816,Pc=37817,Ic=37818,Nc=37819,Lc=37820,Fc=37821,Bc=36492,Dc=36494,Uc=36495,Oc=36283,zc=36284,aa=36285,kc=36286;var Ro=2300,El=2301,fl=2302,Kh=2303,jh=2400,Qh=2401,tu=2402;var Cp=3200;var Hc=0,Pp=1,qi="",Ee="srgb",Co="srgb-linear",Po="linear",Re="srgb";var pl=7680;var Ip=519,Np=512,Lp=513,Fp=514,Cu=515,Bp=516,Dp=517,Pu=518,Iu=519,Nu=35044;var Lu="300 es",Wn=2e3,br=2001;function Mg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=wr("canvas");return i.style.display="block",i}var gf={},Er=null;function Io(...i){let t="THREE."+i.shift();Er?Er("log",t,...i):console.log(t,...i)}function Op(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Op(i);let t="THREE."+i.shift();if(Er)Er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Op(i);let t="THREE."+i.shift();if(Er)Er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function So(...i){let t=i.join(" ");t in gf||(gf[t]=!0,Jt(...i))}function zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var kp={[gl]:gl,[yl]:Ml,[vl]:vl,[Mr]:_l,[xl]:xl,[Ml]:yl,[bl]:bl,[_l]:Mr},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eh=Math.PI/180,Sl=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function wg(i,t){return(i%t+t)%t}function Sh(i,t,e){return(1-e)*i+e*t}function Hp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vp(i,t){if(t.constructor===Float32Array)return i;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gp(i,t){if(t.constructor===Float32Array)return i;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zu=class zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var gt=zu,Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(f!==y||l!==d||c!==p||h!==m){let g=l*d+c*p+h*m+f*y;g<0&&(d=-d,p=-p,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);x=Math.sin(x*v)/w,a=Math.sin(a*v)/w,l=l*x+d*a,c=c*x+p*a,h=h*x+m*a,f=f*x+y*a}else{l=l*x+d*a,c=c*x+p*a,h=h*x+m*a,f=f*x+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*p-c*d,t[e+1]=l*m+h*d+c*f-a*p,t[e+2]=c*m+h*p+a*d-l*f,t[e+3]=h*m-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"YXZ":this._x=d*h*f+c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"ZXY":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f-d*p*m;break;case"ZYX":this._x=d*h*f-c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f+d*p*m;break;case"YZX":this._x=d*h*f+c*p*m,this._y=c*p*f+d*h*m,this._z=c*h*m-d*p*f,this._w=c*h*f-d*p*m;break;case"XZY":this._x=d*h*f-c*p*m,this._y=c*p*f-d*h*m,this._z=c*h*m+d*p*f,this._w=c*h*f+d*p*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ku=class ku{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Th.copy(this).projectOnVector(t),this.sub(Th)}reflect(t){return this.sub(Th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ku.prototype.isVector3=!0;var N=ku,Th=new N,xf=new Ve,Hu=class Hu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],m=n[8],y=s[0],g=s[3],x=s[6],v=s[1],w=s[4],b=s[7],T=s[2],S=s[5],M=s[8];return r[0]=o*y+a*v+l*T,r[3]=o*g+a*w+l*S,r[6]=o*x+a*b+l*M,r[1]=c*y+h*v+f*T,r[4]=c*g+h*w+f*S,r[7]=c*x+h*b+f*M,r[2]=d*y+p*v+m*T,r[5]=d*g+p*w+m*S,r[8]=d*x+p*b+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,p=c*r-o*l,m=e*f+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return So("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return So("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return So("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hu.prototype.isMatrix3=!0;var re=Hu,Ah=new re,yf=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let i={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Re&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Re&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Co]:{primaries:t,whitePoint:n,transfer:Po,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}var ve=Eg();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{er===void 0&&(er=wr("canvas")),er.width=t.width,er.height=t.height;let s=er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sg=0,Sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Rh(s[o].image)):r.push(Rh(s[o]))}else r=Rh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Tg=0,Ch=new N,$e=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=En,o=Gi,a=oi,l=Cn,c=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ys(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=bu;$e.DEFAULT_ANISOTROPY=1;var Vu=class Vu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(p+1)/2,T=(x+1)/2,S=(h+d)/4,M=(f+y)/4,E=(m+g)/4;return w>b&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=M/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=E/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=M/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vu.prototype.isVector4=!0;var Pe=Vu,Al=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var tc=class tc{constructor(t,e,n,s,r,o,a,l,c,h,f,d,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,p,m,y,g)}set(t,e,n,s,r,o,a,l,c,h,f,d,p,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=d,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,m=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,m=c*h,y=c*f;e[0]=d+y*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,m=c*h,y=c*f;e[0]=d-y*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*f,m=a*h,y=a*f;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-d*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+m,e[10]=d-y*f}else if(t.order==="XZY"){let d=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ag,t,Rg)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),rs.crossVectors(n,Ln),rs.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),rs.crossVectors(n,Ln)),rs.normalize(),Ua.crossVectors(Ln,rs),s[0]=rs.x,s[4]=Ua.x,s[8]=Ln.x,s[1]=rs.y,s[5]=Ua.y,s[9]=Ln.y,s[2]=rs.z,s[6]=Ua.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],m=n[2],y=n[6],g=n[10],x=n[14],v=n[3],w=n[7],b=n[11],T=n[15],S=s[0],M=s[4],E=s[8],L=s[12],P=s[1],B=s[5],k=s[9],O=s[13],I=s[2],U=s[6],z=s[10],W=s[14],et=s[3],V=s[7],$=s[11],Q=s[15];return r[0]=o*S+a*P+l*I+c*et,r[4]=o*M+a*B+l*U+c*V,r[8]=o*E+a*k+l*z+c*$,r[12]=o*L+a*O+l*W+c*Q,r[1]=h*S+f*P+d*I+p*et,r[5]=h*M+f*B+d*U+p*V,r[9]=h*E+f*k+d*z+p*$,r[13]=h*L+f*O+d*W+p*Q,r[2]=m*S+y*P+g*I+x*et,r[6]=m*M+y*B+g*U+x*V,r[10]=m*E+y*k+g*z+x*$,r[14]=m*L+y*O+g*W+x*Q,r[3]=v*S+w*P+b*I+T*et,r[7]=v*M+w*B+b*U+T*V,r[11]=v*E+w*k+b*z+T*$,r[15]=v*L+w*O+b*W+T*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],m=t[3],y=t[7],g=t[11],x=t[15],v=l*p-c*d,w=a*p-c*f,b=a*d-l*f,T=o*p-c*h,S=o*d-l*h,M=o*f-a*h;return e*(y*v-g*w+x*b)-n*(m*v-g*T+x*S)+s*(m*w-y*T+x*M)-r*(m*b-y*S+g*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],m=t[12],y=t[13],g=t[14],x=t[15],v=e*a-n*o,w=e*l-s*o,b=e*c-r*o,T=n*l-s*a,S=n*c-r*a,M=s*c-r*l,E=h*y-f*m,L=h*g-d*m,P=h*x-p*m,B=f*g-d*y,k=f*x-p*y,O=d*x-p*g,I=v*O-w*k+b*B+T*P-S*L+M*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=(a*O-l*k+c*B)*U,t[1]=(s*k-n*O-r*B)*U,t[2]=(y*M-g*S+x*T)*U,t[3]=(d*S-f*M-p*T)*U,t[4]=(l*P-o*O-c*L)*U,t[5]=(e*O-s*P+r*L)*U,t[6]=(g*b-m*M-x*w)*U,t[7]=(h*M-d*b+p*w)*U,t[8]=(o*k-a*P+c*E)*U,t[9]=(n*P-e*k-r*E)*U,t[10]=(m*S-y*b+x*v)*U,t[11]=(f*b-h*S-p*v)*U,t[12]=(a*L-o*B-l*E)*U,t[13]=(e*B-n*L+s*E)*U,t[14]=(y*w-m*T-g*v)*U,t[15]=(h*T-f*w+d*v)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,p=r*h,m=r*f,y=o*h,g=o*f,x=a*f,v=l*c,w=l*h,b=l*f,T=n.x,S=n.y,M=n.z;return s[0]=(1-(y+x))*T,s[1]=(p+b)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(p-b)*S,s[5]=(1-(d+x))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+w)*M,s[9]=(g-v)*M,s[10]=(1-(d+y))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=nr.set(s[0],s[1],s[2]).length(),a=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let c=1/o,h=1/a,f=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,e.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Wn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Wn)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===br)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Wn)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===br)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};tc.prototype.isMatrix4=!0;var me=tc,nr=new N,ti=new me,Ag=new N(0,0,0),Rg=new N(1,1,1),rs=new N,Ua=new N,Ln=new N,_f=new me,Mf=new Ve,Ge=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _f.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_f,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cg=0,bf=new N,ir=new Ve,Pi=new me,Oa=new N,po=new N,Pg=new N,Ig=new Ve,wf=new N(1,0,0),Ef=new N(0,1,0),Sf=new N(0,0,1),Tf={type:"added"},Ng={type:"removed"},sr={type:"childadded",child:null},Ph={type:"childremoved",child:null},Qe=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Ge,n=new Ve,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new re}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(wf,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(Sf,t)}translateOnAxis(t,e){return bf.copy(t).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wf,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(Sf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(po,Oa,this.up):Pi.lookAt(Oa,po,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Pi),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tf),sr.child=t,this.dispatchEvent(sr),sr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ng),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tf),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,Pg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,Ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qe.DEFAULT_UP=new N(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Me=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},za={h:0,s:0,l:0};function Ih(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=wg(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ih(o,r,t+1/3),this.g=Ih(o,r,t),this.b=Ih(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=Wp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return ve.workingToColorSpace(xn.copy(this),t),Math.round(pe(xn.r*255,0,255))*65536+Math.round(pe(xn.g*255,0,255))*256+Math.round(pe(xn.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Ee){ve.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(za);let n=Sh(os.h,za.h,e),s=Sh(os.s,za.s,e),r=Sh(os.l,za.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new vt;vt.NAMES=Wp;var Ls=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oi=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new N,Ii=new N,Nh=new N,Ni=new N,rr=new N,or=new N,Af=new N,Lh=new N,Fh=new N,Bh=new N,Dh=new Pe,Uh=new Pe,Oh=new Pe,Bi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ii.subVectors(n,e),Nh.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ii),l=ei.dot(Nh),c=Ii.dot(Ii),h=Ii.dot(Nh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Dh.setScalar(0),Uh.setScalar(0),Oh.setScalar(0),Dh.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,n),Oh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Oh,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ii.subVectors(t,e),ei.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ei.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),Lh.subVectors(t,n);let l=rr.dot(Lh),c=or.dot(Lh);if(l<=0&&c<=0)return e.copy(n);Fh.subVectors(t,s);let h=rr.dot(Fh),f=or.dot(Fh);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(rr,o);Bh.subVectors(t,r);let p=rr.dot(Bh),m=or.dot(Bh);if(m>=0&&p<=m)return e.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(or,a);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return Af.subVectors(r,s),a=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(Af,a);let x=1/(g+y+d);return o=y*x,a=d*x,e.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Ha.subVectors(this.max,mo),ar.subVectors(t.a,mo),lr.subVectors(t.b,mo),cr.subVectors(t.c,mo),as.subVectors(lr,ar),ls.subVectors(cr,lr),Rs.subVectors(ar,cr);let e=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Rs.z,Rs.y,as.z,0,-as.x,ls.z,0,-ls.x,Rs.z,0,-Rs.x,-as.y,as.x,0,-ls.y,ls.x,0,-Rs.y,Rs.x,0];return!zh(e,ar,lr,cr,Ha)||(e=[1,0,0,0,1,0,0,0,1],!zh(e,ar,lr,cr,Ha))?!1:(Va.crossVectors(as,ls),e=[Va.x,Va.y,Va.z],zh(e,ar,lr,cr,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new N,new N,new N,new N,new N,new N,new N,new N],ni=new N,ka=new gi,ar=new N,lr=new N,cr=new N,as=new N,ls=new N,Rs=new N,mo=new N,Ha=new N,Va=new N,Cs=new N;function zh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ze=new N,Ga=new gt,Fg=0,Le=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?Vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ga.fromBufferAttribute(this,e),Ga.applyMatrix3(t),this.setXY(e,Ga.x,Ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gp(t,this.array)}};var Lo=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fo=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bg=new gi,go=new N,kh=new N,xi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(kh)),this.expandByPoint(go.copy(t.center).sub(kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dg=0,Gn=new me,Hh=new Qe,hr=new N,Fn=new gi,xo=new gi,an=new N,Ae=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mg(t)?Fo:Lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Fn.min,xo.min),Fn.expandByPoint(an),an.addVectors(Fn.max,xo.max),Fn.expandByPoint(an)):(Fn.expandByPoint(xo.min),Fn.expandByPoint(xo.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(hr.fromBufferAttribute(t,c),an.add(hr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new N,l[L]=new N;let h=new N,f=new N,d=new N,p=new gt,m=new gt,y=new gt,g=new N,x=new N;function v(L,P,B){c[L]=c[P]=c[B]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,B),p.fromBufferAttribute(r,L),m.fromBufferAttribute(r,P),y.fromBufferAttribute(r,B),f.sub(h),d.sub(h),m.sub(p),y.sub(p);let k=1/(m.x*y.y-y.x*m.y);isFinite(k)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(k),x.copy(d).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(k),a[L].add(g),a[P].add(g),a[B].add(g),l[L].add(x),l[P].add(x),l[B].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,P=w.length;L<P;++L){let B=w[L],k=B.start,O=B.count;for(let I=k,U=k+O;I<U;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new N,T=new N,S=new N,M=new N;function E(L){S.fromBufferAttribute(s,L),M.copy(S);let P=a[L];b.copy(P),b.sub(S.multiplyScalar(S.dot(P))).normalize(),T.crossVectors(M,P);let k=T.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,k)}for(let L=0,P=n.count;L<P;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let x=0;x<h;x++)d[m++]=c[p++]}return new Le(d,h,f)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nu,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new N,Bo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Vc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gp(t,this.data.array)}},Vh=new N,Ug=new N,Og=new re,yn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vh.subVectors(n,e).cross(Ug.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Og.getNormalMatrix(t),s=this.coplanarPoint(Vh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zg=0,ii=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Dr,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=pu,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rn=class extends ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ur,yo=new N,dr=new N,fr=new N,pr=new gt,vo=new gt,qp=new me,Wa=new N,_o=new N,qa=new N,Cf=new gt,Gh=new gt,Pf=new gt,Dn=class extends Qe{constructor(t=new Rn){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cl(e,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Bo(n,3,0,!1)),ur.setAttribute("uv",new Bo(n,2,3,!1))}this.geometry=ur,this.material=t,this.center=new gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),qp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Xa(Wa.set(-.5,-.5,0),fr,o,dr,s,r),Xa(_o.set(.5,-.5,0),fr,o,dr,s,r),Xa(qa.set(.5,.5,0),fr,o,dr,s,r),Cf.set(0,0),Gh.set(1,0),Pf.set(1,1);let a=t.ray.intersectTriangle(Wa,_o,qa,!1,yo);if(a===null&&(Xa(_o.set(-.5,.5,0),fr,o,dr,s,r),Gh.set(0,1),a=t.ray.intersectTriangle(Wa,qa,_o,!1,yo),a===null))return;let l=t.ray.origin.distanceTo(yo);l<t.near||l>t.far||e.push({distance:l,point:yo.clone(),uv:Bi.getInterpolation(yo,Wa,_o,qa,Cf,Gh,Pf,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Xa(i,t,e,n,s,r){pr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(vo.x=r*pr.x-s*pr.y,vo.y=s*pr.x+r*pr.y):vo.copy(pr),i.copy(t),i.x+=vo.x,i.y+=vo.y,i.applyMatrix4(qp)}var Fi=new N,Wh=new N,Ya=new N,Za=new N,Fs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wh.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ya),a=Za.dot(this.direction),l=-Za.dot(Ya),c=Za.lengthSq(),h=Math.abs(1-o*o),f,d,p,m;if(h>0)if(f=o*l-a,d=o*a-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let y=1/h;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wh).addScaledVector(Ya,d),p}intersectSphere(t,e){if(t.radius<0)return null;Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,p=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=n.x-o.x,v=n.y-o.y,w=n.z-o.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h),M,E,L,P,B,k,O,I,U,z,W,et;if(b>=T&&b>=S?(L=l,k=f,U=m,et=x,l>=0?(M=c,E=h,P=d,B=p,O=y,I=g,z=v,W=w):(M=h,E=c,P=p,B=d,O=g,I=y,z=w,W=v)):T>=S?(L=c,k=d,U=y,et=v,c>=0?(M=h,E=l,P=p,B=f,O=g,I=m,z=w,W=x):(M=l,E=h,P=f,B=p,O=m,I=g,z=x,W=w)):(L=h,k=p,U=g,et=w,h>=0?(M=l,E=c,P=f,B=d,O=m,I=y,z=x,W=v):(M=c,E=l,P=d,B=f,O=y,I=m,z=v,W=x)),L===0)return null;let V=M/L,$=E/L,Q=1/L,at=P-V*k,_t=B-$*k,tt=O-V*U,ft=I-$*U,wt=z-V*et,Bt=W-$*et,Mt=wt*ft-Bt*tt,zt=at*Bt-_t*wt,ge=tt*_t-ft*at;if(s){if(Mt<0||zt<0||ge<0)return null}else if((Mt<0||zt<0||ge<0)&&(Mt>0||zt>0||ge>0))return null;let Wt=Mt+zt+ge;if(Wt===0)return null;let It=Q*(Mt*k+zt*U+ge*et);return(Wt>0?It<0:It>0)?null:this.at(It/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},If=new me,Ps=new Fs,$a=new xi,Nf=new N,Ja=new N,Ka=new N,ja=new N,qh=new N,Qa=new N,Lf=new N,tl=new N,nt=class extends Qe{constructor(t=new Ae,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(qh.fromBufferAttribute(f,t),o?Qa.addScaledVector(qh,h):Qa.addScaledVector(qh.sub(e),h))}e.add(Qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!($a.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere($a,Nf)===null||Ps.origin.distanceToSquared(Nf)>(t.far-t.near)**2))&&(If.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(If),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=o[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,T=w;b<T;b+=3){let S=a.getX(b),M=a.getX(b+1),E=a.getX(b+2);s=el(this,x,t,n,c,h,f,S,M,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let v=a.getX(g),w=a.getX(g+1),b=a.getX(g+2);s=el(this,o,t,n,c,h,f,v,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=o[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,T=w;b<T;b+=3){let S=b,M=b+1,E=b+2;s=el(this,x,t,n,c,h,f,S,M,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let v=g,w=g+1,b=g+2;s=el(this,o,t,n,c,h,f,v,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function kg(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xn,a),l===null)return null;tl.copy(a),tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tl);return c<e.near||c>e.far?null:{distance:c,point:tl.clone(),object:i}}function el(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ja),i.getVertexPosition(l,Ka),i.getVertexPosition(c,ja);let h=kg(i,t,e,n,Ja,Ka,ja,Lf);if(h){let f=new N;Bi.getBarycoord(Lf,Ja,Ka,ja,f),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,l,c,f,new gt)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,a,l,c,f,new gt)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};Bi.getNormal(Ja,Ka,ja,d.normal),h.face=d,h.barycoord=f}return h}var Do=class extends $e{constructor(t=null,e=1,n=1,s,r,o,a,l,c=cn,h=cn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uo=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new me,Ff=new me,nl=[],Bf=new gi,Hg=new me,Mo=new nt,bo=new xi,hs=class extends nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),Bf.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(Bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),bo.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Mo.geometry=this.geometry,Mo.material=this.material,Mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Ff.multiplyMatrices(n,mr),Mo.matrixWorld=Ff,Mo.raycast(t,nl);for(let o=0,a=nl.length;o<a;o++){let l=nl[o];l.instanceId=r,l.object=this,e.push(l)}nl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Do(new Float32Array(s*this.count),s,this.count,ac,Yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Is=new xi,Vg=new gt(.5,.5),il=new N,us=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],m=r[8],y=r[9],g=r[10],x=r[11],v=r[12],w=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,x-m,T-v).normalize(),s[1].setComponents(c+o,p+h,x+m,T+v).normalize(),s[2].setComponents(c+a,p+f,x+y,T+w).normalize(),s[3].setComponents(c-a,p-f,x-y,T-w).normalize(),n)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,p-d,x-g,T-b).normalize();else if(s[4].setComponents(c-l,p-d,x-g,T-b).normalize(),e===Wn)s[5].setComponents(c+l,p+d,x+g,T+b).normalize();else if(e===br)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=Vg.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Df=new me,Pl=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Df.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(Df,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Rr=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Il=new N,Nl=new N,Uf=new me,wo=new Fs,sl=new xi,Xh=new N,Of=new N,Ll=class extends Qe{constructor(t=new Ae,e=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Il.fromBufferAttribute(e,s-1),Nl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Il.distanceTo(Nl);t.setAttribute("lineDistance",new fe(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,t.ray.intersectsSphere(sl)===!1)return;Uf.copy(s).invert(),wo.copy(t.ray).applyMatrix4(Uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){let x=h.getX(y),v=h.getX(y+1),w=rl(this,t,wo,l,x,v,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(p),x=rl(this,t,wo,l,y,g,m-1);x&&e.push(x)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){let x=rl(this,t,wo,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=rl(this,t,wo,l,m-1,p,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Il.fromBufferAttribute(a,s),Nl.fromBufferAttribute(a,r),e.distanceSqToSegment(Il,Nl,Xh,Of)>n)return;Xh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xh);if(!(c<t.near||c>t.far))return{distance:c,point:Of.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var zf=new N,kf=new N,Bs=class extends Ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)zf.fromBufferAttribute(e,s),kf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zf.distanceTo(kf);t.setAttribute("lineDistance",new fe(n,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qn=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hf=new me,eu=new Fs,ol=new xi,al=new N,Un=class extends Qe{constructor(t=new Ae,e=new qn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;Hf.copy(s).invert(),eu.copy(t.ray).applyMatrix4(Hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=d,y=p;m<y;m++){let g=c.getX(m);al.fromBufferAttribute(f,g),Vf(al,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=d,y=p;m<y;m++)al.fromBufferAttribute(f,m),Vf(al,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vf(i,t,e,n,s,r,o){let a=eu.distanceSqToPoint(i);if(a<e){let l=new N;eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends $e{constructor(t=[],e=qs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},On=class extends $e{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends $e{constructor(t,e,n=si,s,r,o,a=cn,l=cn,c,h=Ui,f=1){if(h!==Ui&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends zi{constructor(t,e=si,n=qs,s,r,o=cn,a=cn,l,c=Ui){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ko=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ae=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function m(y,g,x,v,w,b,T,S,M,E,L){let P=b/M,B=T/E,k=b/2,O=T/2,I=S/2,U=M+1,z=E+1,W=0,et=0,V=new N;for(let $=0;$<z;$++){let Q=$*B-O;for(let at=0;at<U;at++){let _t=at*P-k;V[y]=_t*v,V[g]=Q*w,V[x]=I,c.push(V.x,V.y,V.z),V[y]=0,V[g]=0,V[x]=S>0?1:-1,h.push(V.x,V.y,V.z),f.push(at/M),f.push(1-$/E),W+=1}}for(let $=0;$<E;$++)for(let Q=0;Q<M;Q++){let at=d+Q+U*$,_t=d+Q+U*($+1),tt=d+(Q+1)+U*($+1),ft=d+(Q+1)+U*$;l.push(at,_t,ft),l.push(_t,tt,ft),et+=6}a.addGroup(p,et,L),p+=et,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ki=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ue=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],m=0,y=[],g=n/2,x=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(p,2));function v(){let b=new N,T=new N,S=0,M=(e-t)/n;for(let E=0;E<=r;E++){let L=[],P=E/r,B=P*(e-t)+t;for(let k=0;k<=s;k++){let O=k/s,I=O*l+a,U=Math.sin(I),z=Math.cos(I);T.x=B*U,T.y=-P*n+g,T.z=B*z,f.push(T.x,T.y,T.z),b.set(U,M,z).normalize(),d.push(b.x,b.y,b.z),p.push(O,1-P),L.push(m++)}y.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let P=y[L][E],B=y[L+1][E],k=y[L+1][E+1],O=y[L][E+1];(t>0||L!==0)&&(h.push(P,B,O),S+=3),(e>0||L!==r-1)&&(h.push(B,k,O),S+=3)}c.addGroup(x,S,0),x+=S}function w(b){let T=m,S=new gt,M=new N,E=0,L=b===!0?t:e,P=b===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,g*P,0),d.push(0,P,0),p.push(.5,.5),m++;let B=m;for(let k=0;k<=s;k++){let I=k/s*l+a,U=Math.cos(I),z=Math.sin(I);M.x=L*z,M.y=g*P,M.z=L*U,f.push(M.x,M.y,M.z),d.push(0,P,0),S.x=U*.5+.5,S.y=z*.5*P+.5,p.push(S.x,S.y),m++}for(let k=0;k<s;k++){let O=T+k,I=B+k;b===!0?h.push(I,I+1,O):h.push(I+1,I,O),E+=3}c.addGroup(x,E,b===!0?1:2),x+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ho=class i extends ue{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fl=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new N,b=new N,T=new N;for(let S=0;S<e.length;S+=3)p(e[S+0],w),p(e[S+1],b),p(e[S+2],T),l(w,b,T,v)}function l(v,w,b,T){let S=T+1,M=[];for(let E=0;E<=S;E++){M[E]=[];let L=v.clone().lerp(b,E/S),P=w.clone().lerp(b,E/S),B=S-E;for(let k=0;k<=B;k++)k===0&&E===S?M[E][k]=L:M[E][k]=L.clone().lerp(P,k/B)}for(let E=0;E<S;E++)for(let L=0;L<2*(S-E)-1;L++){let P=Math.floor(L/2);L%2===0?(d(M[E][P+1]),d(M[E+1][P]),d(M[E][P])):(d(M[E][P+1]),d(M[E+1][P+1]),d(M[E+1][P]))}}function c(v){let w=new N;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(v),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let v=new N;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let b=g(v)/2/Math.PI+.5,T=x(v)/Math.PI+.5;o.push(b,1-T)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){let w=o[v+0],b=o[v+2],T=o[v+4],S=Math.max(w,b,T),M=Math.min(w,b,T);S>.9&&M<.1&&(w<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,w){let b=v*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function m(){let v=new N,w=new N,b=new N,T=new N,S=new gt,M=new gt,E=new gt;for(let L=0,P=0;L<r.length;L+=9,P+=6){v.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),b.set(r[L+6],r[L+7],r[L+8]),S.set(o[P+0],o[P+1]),M.set(o[P+2],o[P+3]),E.set(o[P+4],o[P+5]),T.copy(v).add(w).add(b).divideScalar(3);let B=g(T);y(S,P+0,v,B),y(M,P+2,w,B),y(E,P+4,b,B)}}function y(v,w,b,T){T<0&&v.x===1&&(o[w]=v.x-1),b.x===0&&b.z===0&&(o[w]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new me;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(pe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends Cr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Gf=new N,Wf=new N,Yh=new Fu,Zh=new Fu,$h=new Fu,ds=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wf.subVectors(s[0],s[1]).add(s[0]),c=Wf);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Yh.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,y,g),Zh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,y,g),$h.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Zh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),$h.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Yh.calc(l),Zh.calc(l),$h.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Gg(i,t){let e=1-i;return e*e*t}function Wg(i,t){return 2*(1-i)*i*t}function qg(i,t){return i*i*t}function To(i,t,e,n){return Gg(i,t)+Wg(i,e)+qg(i,n)}function Xg(i,t){let e=1-i;return e*e*e*t}function Yg(i,t){let e=1-i;return 3*e*e*i*t}function Zg(i,t){return 3*(1-i)*i*i*t}function $g(i,t){return i*i*i*t}function Ao(i,t,e,n,s){return Xg(i,t)+Yg(i,e)+Zg(i,n)+$g(i,s)}var Vo=class extends zn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends zn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y),Ao(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends zn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends zn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends zn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(To(t,s.x,r.x,o.x),To(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends zn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(To(t,s.x,r.x,o.x),To(t,s.y,r.y,o.y),To(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(qf(a,l.x,c.x,h.x,f.x),qf(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Ol=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:ds,CubicBezierCurve:Vo,CubicBezierCurve3:Dl,EllipseCurve:Cr,LineCurve:Go,LineCurve3:Ul,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:qo,SplineCurve:Xo}),zl=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ol[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ol[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ds=class extends zl{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Go(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wo(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Vo(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Cr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pr=class extends Ds{constructor(t){super(t),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ds().fromJSON(s))}return this}};function Jg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ex(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let d=e;d<s;d+=e){let p=i[d],m=i[d+1];p<a&&(a=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Yo(r,o,e,a,l,c,0),o}function Xp(i,t,e,n,s){let r;if(s===dx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Xf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Xf(o/n|0,i[o],i[o+1],r);return r&&Ir(r,r.next)&&($o(r),r=r.next),r}function Us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ir(e,e.next)||He(e.prev,e,e.next)===0)){if($o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ox(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jg(i,n,s,r):Kg(i)){t.push(l.i,i.i,c.i),$o(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Qg(Us(i),t),Yo(i,t,e,n,s,r,2)):o===2&&tx(i,t,e,n,s,r):Yo(Us(i),t,e,n,s,r,1);break}}}function Kg(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=p&&Eo(s,a,r,l,o,c,m.x,m.y)&&He(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(He(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,p=Math.min(a,l,c),m=Math.min(h,f,d),y=Math.max(a,l,c),g=Math.max(h,f,d),x=nu(p,m,t,e,n),v=nu(y,g,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=x&&b&&b.z<=v;){if(w.x>=p&&w.x<=y&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&Eo(a,h,l,f,c,d,w.x,w.y)&&He(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=p&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Eo(a,h,l,f,c,d,b.x,b.y)&&He(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=x;){if(w.x>=p&&w.x<=y&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&Eo(a,h,l,f,c,d,w.x,w.y)&&He(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=y&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Eo(a,h,l,f,c,d,b.x,b.y)&&He(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Qg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ir(n,s)&&Zp(n,e,e.next,s)&&Zo(n,s)&&Zo(s,n)&&(t.push(n.i,e.i,s.i),$o(e),$o(e.next),e=i=s),e=e.next}while(e!==i);return Us(e)}function tx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cx(o,a)){let l=$p(o,a);o=Us(o,o.next),l=Us(l,l.next),Yo(o,t,e,n,s,r,0),Yo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ex(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Xp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(lx(c))}s.sort(nx);for(let r=0;r<s.length;r++)e=ix(s[r],e);return e}function nx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ix(i,t){let e=sx(i,t);if(!e)return t;let n=$p(e,i);return Us(n,n.next),Us(e,e.next)}function sx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ir(i,e))return e;do{if(Ir(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Zo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&rx(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function rx(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function ox(i,t,e,n){let s=i;do s.z===0&&(s.z=nu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ax(s)}function ax(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function nu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Eo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Yp(i,t,e,n,s,r,o,a)}function cx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hx(i,t)&&(Zo(i,t)&&Zo(t,i)&&ux(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||Ir(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ir(i,t){return i.x===t.x&&i.y===t.y}function Zp(i,t,e,n){let s=cl(He(i,t,e)),r=cl(He(i,t,n)),o=cl(He(e,n,i)),a=cl(He(e,n,t));return!!(s!==r&&o!==a||s===0&&ll(i,e,t)||r===0&&ll(i,n,t)||o===0&&ll(e,i,n)||a===0&&ll(e,t,n))}function ll(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function cl(i){return i>0?1:i<0?-1:0}function hx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zo(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function ux(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $p(i,t){let e=iu(i.i,i.x,i.y),n=iu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xf(i,t,e,n){let s=iu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function iu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var su=class{static triangulate(t,e,n=2){return Jg(t,e,n)}},Ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yf(t),Zf(n,t);let o=t.length;e.forEach(Yf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Zf(n,e[l]);let a=su.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Jo=class i extends Ae{constructor(t=new Pr([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:fx,w,b=!1,T,S,M,E;if(x){w=x.getSpacedPoints(h),b=!0,d=!1;let st=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,st),S=new N,M=new N,E=new N}d||(g=0,p=0,m=0,y=0);let L=a.extractPoints(c),P=L.shape,B=L.holes;if(!Ns.isClockWise(P)){P=P.reverse();for(let st=0,lt=B.length;st<lt;st++){let ut=B[st];Ns.isClockWise(ut)&&(B[st]=ut.reverse())}}function O(st){let ut=10000000000000001e-36,Et=st[0];for(let yt=1;yt<=st.length;yt++){let Zt=yt%st.length,Ot=st[Zt],ee=Ot.x-Et.x,he=Ot.y-Et.y,le=ee*ee+he*he,G=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Et.x),Math.abs(Et.y)),ze=ut*G*G;if(le<=ze){st.splice(Zt,1),yt--;continue}Et=Ot}}O(P),B.forEach(O);let I=B.length,U=P;for(let st=0;st<I;st++){let lt=B[st];P=P.concat(lt)}function z(st,lt,ut){return lt||Qt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(lt,ut)}let W=P.length;function et(st,lt,ut){let Et,yt,Zt,Ot=st.x-lt.x,ee=st.y-lt.y,he=ut.x-st.x,le=ut.y-st.y,G=Ot*Ot+ee*ee,ze=Ot*le-ee*he;if(Math.abs(ze)>Number.EPSILON){let ce=Math.sqrt(G),Se=Math.sqrt(he*he+le*le),At=lt.x-ee/ce,De=lt.y+Ot/ce,Yt=ut.x-le/Se,jt=ut.y+he/Se,F=((Yt-At)*le-(jt-De)*he)/(Ot*le-ee*he);Et=At+Ot*F-st.x,yt=De+ee*F-st.y;let A=Et*Et+yt*yt;if(A<=2)return new gt(Et,yt);Zt=Math.sqrt(A/2)}else{let ce=!1;Ot>Number.EPSILON?he>Number.EPSILON&&(ce=!0):Ot<-Number.EPSILON?he<-Number.EPSILON&&(ce=!0):Math.sign(ee)===Math.sign(le)&&(ce=!0),ce?(Et=-ee,yt=Ot,Zt=Math.sqrt(G)):(Et=Ot,yt=ee,Zt=Math.sqrt(G/2))}return new gt(Et/Zt,yt/Zt)}let V=[];for(let st=0,lt=U.length,ut=lt-1,Et=st+1;st<lt;st++,ut++,Et++)ut===lt&&(ut=0),Et===lt&&(Et=0),V[st]=et(U[st],U[ut],U[Et]);let $=[],Q,at=V.concat();for(let st=0,lt=I;st<lt;st++){let ut=B[st];Q=[];for(let Et=0,yt=ut.length,Zt=yt-1,Ot=Et+1;Et<yt;Et++,Zt++,Ot++)Zt===yt&&(Zt=0),Ot===yt&&(Ot=0),Q[Et]=et(ut[Et],ut[Zt],ut[Ot]);$.push(Q),at=at.concat(Q)}let _t;if(g===0)_t=Ns.triangulateShape(U,B);else{let st=[],lt=[];for(let ut=0;ut<g;ut++){let Et=ut/g,yt=p*Math.cos(Et*Math.PI/2),Zt=m*Math.sin(Et*Math.PI/2)+y;for(let Ot=0,ee=U.length;Ot<ee;Ot++){let he=z(U[Ot],V[Ot],Zt);zt(he.x,he.y,-yt),Et===0&&st.push(he)}for(let Ot=0,ee=I;Ot<ee;Ot++){let he=B[Ot];Q=$[Ot];let le=[];for(let G=0,ze=he.length;G<ze;G++){let ce=z(he[G],Q[G],Zt);zt(ce.x,ce.y,-yt),Et===0&&le.push(ce)}Et===0&&lt.push(le)}}_t=Ns.triangulateShape(st,lt)}let tt=_t.length,ft=m+y;for(let st=0;st<W;st++){let lt=d?z(P[st],at[st],ft):P[st];b?(M.copy(T.normals[0]).multiplyScalar(lt.x),S.copy(T.binormals[0]).multiplyScalar(lt.y),E.copy(w[0]).add(M).add(S),zt(E.x,E.y,E.z)):zt(lt.x,lt.y,0)}for(let st=1;st<=h;st++)for(let lt=0;lt<W;lt++){let ut=d?z(P[lt],at[lt],ft):P[lt];b?(M.copy(T.normals[st]).multiplyScalar(ut.x),S.copy(T.binormals[st]).multiplyScalar(ut.y),E.copy(w[st]).add(M).add(S),zt(E.x,E.y,E.z)):zt(ut.x,ut.y,f/h*st)}for(let st=g-1;st>=0;st--){let lt=st/g,ut=p*Math.cos(lt*Math.PI/2),Et=m*Math.sin(lt*Math.PI/2)+y;for(let yt=0,Zt=U.length;yt<Zt;yt++){let Ot=z(U[yt],V[yt],Et);zt(Ot.x,Ot.y,f+ut)}for(let yt=0,Zt=B.length;yt<Zt;yt++){let Ot=B[yt];Q=$[yt];for(let ee=0,he=Ot.length;ee<he;ee++){let le=z(Ot[ee],Q[ee],Et);b?zt(le.x,le.y+w[h-1].y,w[h-1].x+ut):zt(le.x,le.y,f+ut)}}}wt(),Bt();function wt(){let st=s.length/3;if(d){let lt=0,ut=W*lt;for(let Et=0;Et<tt;Et++){let yt=_t[Et];ge(yt[2]+ut,yt[1]+ut,yt[0]+ut)}lt=h+g*2,ut=W*lt;for(let Et=0;Et<tt;Et++){let yt=_t[Et];ge(yt[0]+ut,yt[1]+ut,yt[2]+ut)}}else{for(let lt=0;lt<tt;lt++){let ut=_t[lt];ge(ut[2],ut[1],ut[0])}for(let lt=0;lt<tt;lt++){let ut=_t[lt];ge(ut[0]+W*h,ut[1]+W*h,ut[2]+W*h)}}n.addGroup(st,s.length/3-st,0)}function Bt(){let st=s.length/3,lt=0;Mt(U,lt),lt+=U.length;for(let ut=0,Et=B.length;ut<Et;ut++){let yt=B[ut];Mt(yt,lt),lt+=yt.length}n.addGroup(st,s.length/3-st,1)}function Mt(st,lt){let ut=st.length;for(;--ut>=0;){let Et=ut,yt=ut-1;yt<0&&(yt=st.length-1);for(let Zt=0,Ot=h+g*2;Zt<Ot;Zt++){let ee=W*Zt,he=W*(Zt+1),le=lt+Et+ee,G=lt+yt+ee,ze=lt+yt+he,ce=lt+Et+he;Wt(le,G,ze,ce)}}}function zt(st,lt,ut){l.push(st),l.push(lt),l.push(ut)}function ge(st,lt,ut){It(st),It(lt),It(ut);let Et=s.length/3,yt=v.generateTopUV(n,s,Et-3,Et-2,Et-1);Lt(yt[0]),Lt(yt[1]),Lt(yt[2])}function Wt(st,lt,ut,Et){It(st),It(lt),It(Et),It(lt),It(ut),It(Et);let yt=s.length/3,Zt=v.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);Lt(Zt[0]),Lt(Zt[1]),Lt(Zt[3]),Lt(Zt[1]),Lt(Zt[2]),Lt(Zt[3])}function It(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Lt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return px(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ol[s.type]().fromJSON(s)),new i(n,t.options)}},fx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-f),new gt(d,1-m),new gt(y,1-x)]:[new gt(a,1-l),new gt(h,1-f),new gt(p,1-m),new gt(g,1-x)]}};function px(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class i extends Fl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $t=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,p=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let v=x*d-o;for(let w=0;w<c;w++){let b=w*f-r;m.push(b,-v,0),y.push(0,0,1),g.push(w/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let w=v+c*x,b=v+c*(x+1),T=v+1+c*(x+1),S=v+1+c*x;p.push(w,b,S),p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vn=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,d=new N,p=[],m=[],y=[],g=[];for(let x=0;x<=n;x++){let v=[],w=x/n,b=o+w*a,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),M=0;x===0&&o===0?M=.5/e:x===n&&l===Math.PI&&(M=-.5/e);for(let E=0;E<=e;E++){let L=E/e,P=s+L*r;f.x=-S*Math.cos(P),f.y=T,f.z=S*Math.sin(P),m.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(L+M,1-w),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<e;v++){let w=h[x][v+1],b=h[x][v],T=h[x+1][v],S=h[x+1][v+1];(x!==0||o>0)&&p.push(w,b,S),(x!==n-1||l<Math.PI)&&p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hi=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new N,p=new N,m=new N;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let x=0;x<=s;x++){let v=x/s*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),f.push(x/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,w=(s+1)*(y-1)+g,b=(s+1)*y+g;l.push(x,v,b),l.push(v,w,b)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Os=class i extends Ae{constructor(t=new qo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new gt,h=new N,f=[],d=[],p=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(p,2));function y(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),v(),x()}function g(w){h=t.getPointAt(w/e,h);let b=o.normals[w],T=o.binormals[w];for(let S=0;S<=s;S++){let M=S/s*Math.PI*2,E=Math.sin(M),L=-Math.cos(M);l.x=L*b.x+E*T.x,l.y=L*b.y+E*T.y,l.z=L*b.z+E*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let w=1;w<=e;w++)for(let b=1;b<=s;b++){let T=(s+1)*(w-1)+(b-1),S=(s+1)*w+(b-1),M=(s+1)*w+b,E=(s+1)*(w-1)+b;m.push(T,S,E),m.push(S,M,E)}}function v(){for(let w=0;w<=e;w++)for(let b=0;b<=s;b++)c.x=w/e,c.y=b/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ol[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($f(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($f(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function $f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Jp={clone:Ys,merge:_n},gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gx,this.fragmentShader=xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=mx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},kl=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dt=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Hl=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,a=2*e-n;break;case tu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qh:o=t,l=2*n-e;break;case tu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,x=-d*g+2*d*y-d*m,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,w=(-1-p)*g+(1.5+p)*y+.5*m,b=p*g-p*y;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+v*o[c+T]+w*o[l+T]+b*o[f+T];return r}},Wl=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},ql=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends ps{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let d=a*2,p=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=p*d+m*2,v=f[x],w=f[x+1],b=t*d+m*2,T=h[b],S=h[b+1],M=vx(n,e,v,T,s);r[m]=Kp(M,y,w,S,g)}return r}};function Kp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Kp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=yx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),hl(t.settings)&&(n.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case fl:e=this.InterpolantFactoryMethodSmooth;break;case Kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;hl(this.settings)&&(Jf(this.settings.inTangents,t),Jf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;hl(this.settings)&&(Kf(this.settings.inTangents,t),Kf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&bg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let m=0;m!==n;++m){let y=e[f+m];if(y!==e[d+m]||y!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=El;var ms=class extends kn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Ro;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="color";var Zl=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";var $l=class extends ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ko=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends kn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ro;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="vector";var ml={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(jf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!jf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jp=new Kl,Nr=class{constructor(t){this.manager=t!==void 0?t:jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=new WeakMap,jl=class extends Nr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ml.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=xr.get(o);f===void 0&&(f=[],xr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=wr("img");function l(){h(),e&&e(this);let f=xr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}xr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),ml.remove(`image:${t}`);let d=xr.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(f)}xr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ml.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var yi=class extends Nr{constructor(t){super(t)}load(t,e,n,s){let r=new $e,o=new jl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Lr=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vi=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jh=new me,Qf=new N,tp=new N,jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qf),tp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ul=new N,dl=new Ve,fi=new N,Qo=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ul,dl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ul,dl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new N,ep=new gt,np=new gt,ln=class extends Qo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sl*2*Math.atan(Math.tan(Eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,ep,np),e.subVectors(np,ep)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ru=class extends jo{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Sn=class extends Lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ta=class extends Qo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ou=class extends jo{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yr=-90,vr=1,Fr=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(yr,vr,t,e);s.layers=this.layers,this.add(s);let r=new ln(yr,vr,t,e);r.layers=this.layers,this.add(r);let o=new ln(yr,vr,t,e);o.layers=this.layers,this.add(o);let a=new ln(yr,vr,t,e);a.layers=this.layers,this.add(a);let l=new ln(yr,vr,t,e);l.layers=this.layers,this.add(l);let c=new ln(yr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ql=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Du="\\[\\]\\.:\\/",_x=new RegExp("["+Du+"]","g"),Uu="[^"+Du+"]",Mx="[^"+Du.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",Uu),wx=/(WCOD+)?/.source.replace("WCOD",Mx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),Tx=new RegExp("^"+bx+wx+Ex+Sx+"$"),Ax=["material","materials","bones","map"],au=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(t){let e=Tx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=au;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fT=new Float32Array(1);var ip=new me,ks=class{constructor(t,e,n=0,s=1/0){this.ray=new Fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ip.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ip),this}intersectObject(t,e=!0,n=[]){return lu(t,this,n,e),n.sort(sp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lu(t[s],this,n,e);return n.sort(sp),n}};function sp(i,t){return i.distance-t.distance}function lu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)lu(r[o],t,e,!0)}}var Gu=class Gu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Gu.prototype.isMatrix2=!0;var cu=Gu;function Ou(i,t,e,n){let s=Rx(n);switch(e){case Au:return i*t;case ac:return i*t/s.components*s.byteLength;case lc:return i*t/s.components*s.byteLength;case xs:return i*t*2/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case Ru:return i*t*3/s.components*s.byteLength;case oi:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case fc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case gc:case yc:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xc:case oa:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bc:case Dc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rx(i){switch(i){case Cn:case wu:return{byteLength:1,components:1};case Or:case Eu:case ri:return{byteLength:2,components:1};case rc:case oc:return{byteLength:2,components:4};case si:case sc:case Yn:return{byteLength:4,components:1};case Su:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _m(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Px(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<f.length;p++){let m=f[d],y=f[p];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,m=f.length;p<m;p++){let y=f[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ux=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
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
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ty=`#define PI 3.141592653589793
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
} // validated`,ey=`vec3 transformedNormal = objectNormal;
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
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ay=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,my=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xy=`#ifdef USE_GRADIENTMAP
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
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,My=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,by=`#ifdef USE_ENVMAP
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
#endif`,wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ay=`PhysicalMaterial material;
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
#endif`,Ry=`uniform sampler2D dfgLUT;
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
}`,Cy=`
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ny=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,By=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ky=`#if defined( USE_POINTS_UV )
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
#endif`,Hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wy=`#if defined( USE_MORPHCOLORS )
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
#endif`,qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`#ifdef USE_MORPHTARGETS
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
#endif`,Yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,tv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mv=`float getShadowMask() {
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,yv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,_v=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform float backgroundBlurriness;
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,qv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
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
}`,Zv=`#define MATCAP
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
}`,$v=`#define MATCAP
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
}`,Jv=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,Qv=`#define PHONG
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
}`,t_=`#define STANDARD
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
}`,e_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Ix,alphahash_pars_fragment:Nx,alphamap_fragment:Lx,alphamap_pars_fragment:Fx,alphatest_fragment:Bx,alphatest_pars_fragment:Dx,aomap_fragment:Ux,aomap_pars_fragment:Ox,batching_pars_vertex:zx,batching_vertex:kx,begin_vertex:Hx,beginnormal_vertex:Vx,bsdfs:Gx,iridescence_fragment:Wx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:Yx,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:$x,color_fragment:Jx,color_pars_fragment:Kx,color_pars_vertex:jx,color_vertex:Qx,common:ty,defaultnormal_vertex:ey,displacementmap_pars_vertex:ny,displacementmap_vertex:iy,emissivemap_fragment:sy,emissivemap_pars_fragment:ry,colorspace_fragment:oy,colorspace_pars_fragment:ay,envmap_fragment:ly,envmap_common_pars_fragment:cy,envmap_pars_fragment:hy,envmap_pars_vertex:uy,envmap_physical_pars_fragment:by,envmap_vertex:dy,fog_vertex:fy,fog_pars_vertex:py,fog_fragment:my,fog_pars_fragment:gy,gradientmap_pars_fragment:xy,lightmap_pars_fragment:yy,lights_lambert_fragment:vy,lights_lambert_pars_fragment:_y,lights_pars_begin:My,lights_toon_fragment:wy,lights_toon_pars_fragment:Ey,lights_phong_fragment:Sy,lights_phong_pars_fragment:Ty,lights_physical_fragment:Ay,lights_physical_pars_fragment:Ry,lights_fragment_begin:Cy,lights_fragment_maps:Py,lights_fragment_end:Iy,lightprobes_pars_fragment:Ny,logdepthbuf_fragment:Ly,logdepthbuf_pars_fragment:Fy,logdepthbuf_pars_vertex:By,logdepthbuf_vertex:Dy,map_fragment:Uy,map_pars_fragment:Oy,map_particle_fragment:zy,map_particle_pars_fragment:ky,metalnessmap_fragment:Hy,metalnessmap_pars_fragment:Vy,morphinstance_vertex:Gy,morphcolor_vertex:Wy,morphnormal_vertex:qy,morphtarget_pars_vertex:Xy,morphtarget_vertex:Yy,normal_fragment_begin:Zy,normal_fragment_maps:$y,normal_pars_fragment:Jy,normal_pars_vertex:Ky,normal_vertex:jy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:tv,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:sv,packing:rv,premultiplied_alpha_fragment:ov,project_vertex:av,dithering_fragment:lv,dithering_pars_fragment:cv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:dv,shadowmap_pars_vertex:fv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:xv,skinning_vertex:yv,skinnormal_vertex:vv,specularmap_fragment:_v,specularmap_pars_fragment:Mv,tonemapping_fragment:bv,tonemapping_pars_fragment:wv,transmission_fragment:Ev,transmission_pars_fragment:Sv,uv_pars_fragment:Tv,uv_pars_vertex:Av,uv_vertex:Rv,worldpos_vertex:Cv,background_vert:Pv,background_frag:Iv,backgroundCube_vert:Nv,backgroundCube_frag:Lv,cube_vert:Fv,cube_frag:Bv,depth_vert:Dv,depth_frag:Uv,distance_vert:Ov,distance_frag:zv,equirect_vert:kv,equirect_frag:Hv,linedashed_vert:Vv,linedashed_frag:Gv,meshbasic_vert:Wv,meshbasic_frag:qv,meshlambert_vert:Xv,meshlambert_frag:Yv,meshmatcap_vert:Zv,meshmatcap_frag:$v,meshnormal_vert:Jv,meshnormal_frag:Kv,meshphong_vert:jv,meshphong_frag:Qv,meshphysical_vert:t_,meshphysical_frag:e_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:r_,shadow_vert:o_,shadow_frag:a_,sprite_vert:l_,sprite_frag:c_},Nt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Mi={basic:{uniforms:_n([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:_n([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:_n([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:_n([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:_n([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new vt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:_n([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:_n([Nt.points,Nt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:_n([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:_n([Nt.common,Nt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:_n([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:_n([Nt.sprite,Nt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:_n([Nt.common,Nt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:_n([Nt.lights,Nt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Mi.physical={uniforms:_n([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Gc={r:0,b:0,g:0},h_=new me,Mm=new re;Mm.set(-1,0,0,0,1,0,0,0,1);function u_(i,t,e,n,s,r){let o=new vt(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function p(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let b=v.backgroundBlurriness>0;w=t.get(w,b)}return w}function m(v){let w=!1,b=p(v);b===null?g(o,a):b&&b.isColor&&(g(b,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,w){let b=p(w);b&&b.isCubeTexture?(c===void 0&&(c=new nt(new ae(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Ys(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mm),c.material.toneMapped=ve.getTransfer(b.colorSpace)!==Re,(h!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new nt(new $t(2,2),new Ke({name:"BackgroundMaterial",uniforms:Ys(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ve.getTransfer(b.colorSpace)!==Re,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,w){v.getRGB(Gc,Bu(i)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,w,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),a=w,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:y,dispose:x}}function d_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(B,k,O,I,U){let z=!1,W=f(B,I,O,k);r!==W&&(r=W,c(r.object)),z=p(B,I,O,U),z&&m(B,I,O,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(B,k,O,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function f(B,k,O,I){let U=I.wireframe===!0,z=n[k.id];z===void 0&&(z={},n[k.id]=z);let W=B.isInstancedMesh===!0?B.id:0,et=z[W];et===void 0&&(et={},z[W]=et);let V=et[O.id];V===void 0&&(V={},et[O.id]=V);let $=V[U];return $===void 0&&($=d(l()),V[U]=$),$}function d(B){let k=[],O=[],I=[];for(let U=0;U<e;U++)k[U]=0,O[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:I,object:B,attributes:{},index:null}}function p(B,k,O,I){let U=r.attributes,z=k.attributes,W=0,et=O.getAttributes();for(let V in et)if(et[V].location>=0){let Q=U[V],at=z[V];if(at===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(at=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(at=B.instanceColor)),Q===void 0||Q.attribute!==at||at&&Q.data!==at.data)return!0;W++}return r.attributesNum!==W||r.index!==I}function m(B,k,O,I){let U={},z=k.attributes,W=0,et=O.getAttributes();for(let V in et)if(et[V].location>=0){let Q=z[V];Q===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(Q=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(Q=B.instanceColor));let at={};at.attribute=Q,Q&&Q.data&&(at.data=Q.data),U[V]=at,W++}r.attributes=U,r.attributesNum=W,r.index=I}function y(){let B=r.newAttributes;for(let k=0,O=B.length;k<O;k++)B[k]=0}function g(B){x(B,0)}function x(B,k){let O=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;O[B]=1,I[B]===0&&(i.enableVertexAttribArray(B),I[B]=1),U[B]!==k&&(i.vertexAttribDivisor(B,k),U[B]=k)}function v(){let B=r.newAttributes,k=r.enabledAttributes;for(let O=0,I=k.length;O<I;O++)k[O]!==B[O]&&(i.disableVertexAttribArray(O),k[O]=0)}function w(B,k,O,I,U,z,W){W===!0?i.vertexAttribIPointer(B,k,O,U,z):i.vertexAttribPointer(B,k,O,I,U,z)}function b(B,k,O,I){y();let U=I.attributes,z=O.getAttributes(),W=k.defaultAttributeValues;for(let et in z){let V=z[et];if(V.location>=0){let $=U[et];if($===void 0&&(et==="instanceMatrix"&&B.instanceMatrix&&($=B.instanceMatrix),et==="instanceColor"&&B.instanceColor&&($=B.instanceColor)),$!==void 0){let Q=$.normalized,at=$.itemSize,_t=t.get($);if(_t===void 0)continue;let tt=_t.buffer,ft=_t.type,wt=_t.bytesPerElement,Bt=ft===i.INT||ft===i.UNSIGNED_INT||$.gpuType===sc;if($.isInterleavedBufferAttribute){let Mt=$.data,zt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,ge=$.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Wt=0;Wt<V.locationSize;Wt++)x(V.location+Wt,Mt.meshPerAttribute);B.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)g(V.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Wt=0;Wt<V.locationSize;Wt++)w(V.location+Wt,at/V.locationSize,ft,Q,zt*wt,(ge+at/V.locationSize*Wt)*wt,Bt)}else{if($.isInstancedBufferAttribute){for(let Mt=0;Mt<V.locationSize;Mt++)x(V.location+Mt,$.meshPerAttribute);B.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Mt=0;Mt<V.locationSize;Mt++)g(V.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Mt=0;Mt<V.locationSize;Mt++)w(V.location+Mt,at/V.locationSize,ft,Q,at*wt,at/V.locationSize*Mt*wt,Bt)}}else if(W!==void 0){let Q=W[et];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(V.location,Q);break;case 3:i.vertexAttrib3fv(V.location,Q);break;case 4:i.vertexAttrib4fv(V.location,Q);break;default:i.vertexAttrib1fv(V.location,Q)}}}}v()}function T(){L();for(let B in n){let k=n[B];for(let O in k){let I=k[O];for(let U in I){let z=I[U];for(let W in z)h(z[W].object),delete z[W];delete I[U]}}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let k=n[B.id];for(let O in k){let I=k[O];for(let U in I){let z=I[U];for(let W in z)h(z[W].object),delete z[W];delete I[U]}}delete n[B.id]}function M(B){for(let k in n){let O=n[k];for(let I in O){let U=O[I];if(U[B.id]===void 0)continue;let z=U[B.id];for(let W in z)h(z[W].object),delete z[W];delete U[B.id]}}}function E(B){for(let k in n){let O=n[k],I=B.isInstancedMesh===!0?B.id:0,U=O[I];if(U!==void 0){for(let z in U){let W=U[z];for(let et in W)h(W[et].object),delete W[et];delete U[z]}delete O[I],Object.keys(O).length===0&&delete n[k]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function f_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function p_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==oi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let E=M===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Cn&&M!==Yn&&!E&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:S}}function m_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,w=v*4,b=x.clippingState||null;l.value=b,b=h(m,d,w,p);for(let T=0;T!==w;++T)b[T]=e[T];x.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=p+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,b=p;w!==y;++w,b+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var ha=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ae(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Vs});r.uniforms.tEquirect.value=e;let o=new nt(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=En),new Fr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qp=256,g_=3,x_=20,bm=256,wm=16,y_=3,v_=new N,__=new vt,kr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new nt(new ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=v_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(__));let g=new Fr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qp,Hp(t))}_fromTexture(t,e){t.mapping===qs||t.mapping===Ur?this._setSize(t.image.length===0?Qp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tm(t,!1,!1),n=Math.log2(t)-g_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qs||t.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=em()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M_(),this._integrationMaterial=b_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-y_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(bm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=w_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function tm(i,t,e){return new ha(i,{minFilter:Gi,generateMipmaps:t,type:ri,colorSpace:Co,depthBuffer:e})}function ua(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:je,blending:Vs,depthTest:!1,depthWrite:!1})}function M_(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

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
	`)}function b_(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function w_(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x_}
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
	`)}function em(){return ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nm(){return ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function E_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===ec||p===nc)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new ha(m.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===ec||p===nc,y=p===qs||p===Ur;if(m||y){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new kr(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return m&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new kr(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,p){return p===ec?d.mapping=qs:p===nc&&(d.mapping=Ur),d}function l(d){let p=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function S_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&So("WebGLRenderer: "+n+" extension not supported."),s}}}function T_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=y!==null?y.array.length:g.array.length/3-1,w=g.count>=65535?Fo:Lo,b=new w(Math.ceil(v/3)*6,1),T=b.array;if(y!==null){let M=y.array;x=y.version;for(let E=0,L=0;E<v;E+=3){let P=M[E+0],B=M[E+1],k=M[E+2];T[L++]=P,T[L++]=B,T[L++]=B,T[L++]=k,T[L++]=k,T[L++]=P}}else{x=g.version;for(let M=0,E=0;M<v;M+=3){let L=M+0,P=M+1,B=M+2;T[E++]=L,T[E++]=P,T[E++]=P,T[E++]=B,T[E++]=B,T[E++]=L}}b.version=x;let S=r.get(m);S&&t.remove(S),r.set(m,b)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function A_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let y=0;for(let g=0;g<p;g++)y+=d[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C_(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let L=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;p===!0&&(w=1),m===!0&&(w=2),y===!0&&(w=3);let b=a.attributes.position.count*w,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*f),M=new No(S,b,T,f);M.type=Yn,M.needsUpdate=!0;let E=w*4;for(let P=0;P<f;P++){let B=g[P],k=x[P],O=v[P],I=b*T*4*P;for(let U=0;U<B.count;U++){let z=U*E;p===!0&&(s.fromBufferAttribute(B,U),S[I+z+0]=s.x,S[I+z+1]=s.y,S[I+z+2]=s.z,S[I+z+3]=0),m===!0&&(s.fromBufferAttribute(k,U),S[I+z+4]=s.x,S[I+z+5]=s.y,S[I+z+6]=s.z,S[I+z+7]=0),y===!0&&(s.fromBufferAttribute(O,U),S[I+z+8]=s.x,S[I+z+9]=s.y,S[I+z+10]=s.z,S[I+z+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:M,size:new gt(b,T)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function P_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var I_={[gu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[Ws]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function N_(i,t,e,n,s,r){let o=new Bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ae;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let f=new kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(h,f),p=new ta(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,v=null,w=[],b=!1;this.setSize=function(T,S){o.setSize(T,S),a!==null&&a.setSize(T,S),l!==null&&l.setSize(T,S);for(let M=0;M<w.length;M++){let E=w[M];E.setSize&&E.setSize(T,S)}},this.setEffects=function(T){w=T,b=w.length>0&&w[0].isRenderPass===!0;let S=o.width,M=o.height;w.length>0&&a===null&&(a=new Bn(S,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(S,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(L=>L.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new zi(S,M),r===!0&&(c.format=Wi,c.type=Xs)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let L=0;L<w.length;L++){let P=w[L];P.setSize&&P.setSize(S,M),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,S){if(g||T.toneMapping===vi&&w.length===0)return!1;if(v=S,S!==null){let M=S.width,E=S.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return b===!1&&T.setRenderTarget(o),x=T.toneMapping,T.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(T,S){T.toneMapping=x,g=!0;let M=o,E=a;for(let L=0;L<w.length;L++){let P=w[L];P.enabled!==!1&&(P.render(T,E,M,S),P.needsSwap!==!1&&(M=E,E=E===a?l:a))}if(m!==T.outputColorSpace||y!==T.toneMapping){m=T.outputColorSpace,y=T.toneMapping,f.defines={},ve.getTransfer(m)===Re&&(f.defines.SRGB_TRANSFER="");let L=I_[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,T.setRenderTarget(v),T.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Em=new $e,Sm=new zi(1,1),Tm=new zo(1),Am=new No,Rm=new Rl,Cm=new Oo,im=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qc(i,t){let e=sm[t];e===void 0&&(e=new Int32Array(t),sm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function U_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;am.set(n),i.uniformMatrix2fv(this.addr,!1,am),en(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;om.set(n),i.uniformMatrix3fv(this.addr,!1,om),en(e,n)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;rm.set(n),i.uniformMatrix4fv(this.addr,!1,rm),en(e,n)}}function k_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Xc(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xc(Sm):r=Em,e.setTexture2D(t||r,s)}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rm,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xc(Tm):r=Cm,e.setTextureCube(t||r,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Am,s)}function j_(i){switch(i){case 5126:return L_;case 35664:return F_;case 35665:return B_;case 35666:return D_;case 35674:return U_;case 35675:return O_;case 35676:return z_;case 5124:case 35670:return k_;case 35667:case 35671:return H_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return q_;case 36295:return X_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return K_}}function Q_(i,t){i.uniform1fv(this.addr,t)}function tM(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function eM(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function nM(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function iM(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sM(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rM(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function oM(i,t){i.uniform1iv(this.addr,t)}function aM(i,t){i.uniform2iv(this.addr,t)}function lM(i,t){i.uniform3iv(this.addr,t)}function cM(i,t){i.uniform4iv(this.addr,t)}function hM(i,t){i.uniform1uiv(this.addr,t)}function uM(i,t){i.uniform2uiv(this.addr,t)}function dM(i,t){i.uniform3uiv(this.addr,t)}function fM(i,t){i.uniform4uiv(this.addr,t)}function pM(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xc(Sm):o=Em;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function mM(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rm,r[o])}function gM(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xc(Tm):o=Cm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function xM(i,t,e){let n=this.cache,s=t.length,r=qc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Am,r[o])}function yM(i){switch(i){case 5126:return Q_;case 35664:return tM;case 35665:return eM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return oM;case 35667:case 35671:return aM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return dM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return xM}}var Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j_(e.type)}},Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yM(e.type)}},Zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function lm(i,t){i.seq.push(t),i.map[t.id]=t}function vM(i,t,e){let n=i.name,s=n.length;for(Wu.lastIndex=0;;){let r=Wu.exec(n),o=Wu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lm(e,c===void 0?new Xu(a,i,t):new Yu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Zu(a),lm(e,f)),e=f}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);vM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _M=37297,MM=0;function bM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hm=new re;function wM(i){ve._getMatrix(hm,ve.workingColorSpace,i);let t=`mat3( ${hm.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Po:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function um(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bM(i.getShaderSource(t),a)}else return r}function EM(i,t){let e=wM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SM={[gu]:"Linear",[xu]:"Reinhard",[yu]:"Cineon",[Ws]:"ACESFilmic",[_u]:"AgX",[Mu]:"Neutral",[vu]:"Custom"};function TM(i,t){let e=SM[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new N;function AM(){ve.getLuminanceCoefficients(Wc);let i=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function CM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function PM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ca(i){return i!==""}function dm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var IM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(i){return i.replace(IM,NM)}function NM(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(i){return i.replace(LM,FM)}function FM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var BM={[Hs]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function DM(i){return BM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var UM={[Ur]:"ENVMAP_MODE_REFRACTION"};function OM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":UM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zM={[mu]:"ENVMAP_BLENDING_MULTIPLY",[Tp]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function kM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zM[i.combine]||"ENVMAP_BLENDING_NONE"}function HM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=DM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=OM(e),f=kM(e),d=RM(e),p=CM(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ca).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(y=[mm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[mm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?de.tonemapping_pars_fragment:"",e.toneMapping!==vi?TM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,EM("linearToOutputTexel",e.outputColorSpace),AM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=$u(o),o=dm(o,e),o=fm(o,e),a=$u(a),a=dm(a,e),a=fm(a,e),o=pm(o),a=pm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+y+o,w=x+g+a,b=cm(s,s.VERTEX_SHADER,v),T=cm(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(P){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",k=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(T)||"",I=B.trim(),U=k.trim(),z=O.trim(),W=!0,et=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,T);else{let V=um(s,b,"vertex"),$=um(s,T,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+V+`
`+$)}else I!==""?Jt("WebGLProgram: Program Info Log:",I):(U===""||z==="")&&(et=!1);et&&(P.diagnostics={runnable:W,programLog:I,vertexShader:{log:U,prefix:y},fragmentShader:{log:z,prefix:g}})}s.deleteShader(b),s.deleteShader(T),M=new zr(s,m),E=PM(s,m)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,_M)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=MM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}var VM=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ku(t),e.set(t,n)),n}},Ku=class{constructor(t){this.id=VM++,this.code=t,this.usedTimes=0}};function GM(i){return i===xs||i===oa||i===aa}function WM(i,t,e,n,s,r){let o=new Tr,a=new Ju,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,E,L,P,B,k){let O=P.fog,I=B.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=t.get(M.envMap||U,z),et=d[M.type],V=n.precision;M.precision!==null&&(V=n.getMaxPrecision(M.precision),V!==M.precision&&Jt("WebGLProgram.getParameters:",M.precision,"not supported, using",V,"instead."));let $=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=$!==void 0?$.length:0,at=0;I.morphAttributes.position!==void 0&&(at=1),I.morphAttributes.normal!==void 0&&(at=2),I.morphAttributes.color!==void 0&&(at=3);let _t,tt,ft,wt;if(et){let Tt=Mi[et];_t=Tt.vertexShader,tt=Tt.fragmentShader}else{_t=M.vertexShader,tt=M.fragmentShader;let Tt=a.getVertexShaderStage(M),we=a.getFragmentShaderStage(M);a.update(M,Tt,we),ft=Tt.id,wt=we.id}let Bt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),zt=B.isInstancedMesh===!0,ge=B.isBatchedMesh===!0,Wt=!!M.map,It=!!M.matcap,Lt=!!W,st=Lt&&W.isPMREMTexture===!0,lt=!!M.aoMap,ut=!!M.lightMap,Et=!!M.bumpMap&&M.wireframe===!1,yt=!!M.normalMap,Zt=!!M.displacementMap,Ot=!!M.emissiveMap,ee=!!M.metalnessMap,he=!!M.roughnessMap,le=M.anisotropy>0,G=M.clearcoat>0,ze=M.diffuseRoughness>0,ce=M.dispersion>0,Se=M.retroreflectivity>0,At=M.iridescence>0,De=M.sheen>0,Yt=M.transmission>0,jt=le&&!!M.anisotropyMap,F=G&&!!M.clearcoatMap,A=G&&!!M.clearcoatNormalMap,Y=G&&!!M.clearcoatRoughnessMap,mt=ze&&!!M.diffuseRoughnessMap,ct=At&&!!M.iridescenceMap,X=At&&!!M.iridescenceThicknessMap,J=De&&!!M.sheenColorMap,q=De&&!!M.sheenRoughnessMap,j=!!M.specularMap,ht=!!M.specularColorMap,D=!!M.specularIntensityMap,rt=Yt&&!!M.transmissionMap,ot=Yt&&!!M.thicknessMap,St=!!M.gradientMap,xt=!!M.alphaMap,bt=M.alphaTest>0,qt=!!M.alphaHash,se=!!M.extensions,pt=vi;M.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Ut=st?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ie={shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:_t,fragmentShader:tt,defines:M.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:V,batching:ge,batchingColor:ge&&B._colorsTexture!==null,instancing:zt,instancingColor:zt&&B.instanceColor!==null,instancingMorph:zt&&B.morphTexture!==null,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Wt,matcap:It,envMap:Lt,envMapMode:Lt&&W.mapping,envMapPMREM:st,envMapMaxLod:st?Ut.length-1:null,envMapSize:st?Ut[0].width:null,aoMap:lt,lightMap:ut,bumpMap:Et,normalMap:yt,displacementMap:Zt,emissiveMap:Ot,normalMapObjectSpace:yt&&M.normalMapType===Pp,normalMapTangentSpace:yt&&M.normalMapType===Hc,packedNormalMap:yt&&M.normalMapType===Hc&&GM(M.normalMap.format),metalnessMap:ee,roughnessMap:he,anisotropy:le,anisotropyMap:jt,clearcoat:G,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:Y,diffuseRoughness:ze,diffuseRoughnessMap:mt,dispersion:ce,retroreflection:Se,iridescence:At,iridescenceMap:ct,iridescenceThicknessMap:X,sheen:De,sheenColorMap:J,sheenRoughnessMap:q,specularMap:j,specularColorMap:ht,specularIntensityMap:D,transmission:Yt,transmissionMap:rt,thicknessMap:ot,gradientMap:St,opaque:M.transparent===!1&&M.blending===Dr&&M.alphaToCoverage===!1,alphaMap:xt,alphaTest:bt,alphaHash:qt,combine:M.combine,mapUv:Wt&&p(M.map.channel),aoMapUv:lt&&p(M.aoMap.channel),lightMapUv:ut&&p(M.lightMap.channel),bumpMapUv:Et&&p(M.bumpMap.channel),normalMapUv:yt&&p(M.normalMap.channel),displacementMapUv:Zt&&p(M.displacementMap.channel),emissiveMapUv:Ot&&p(M.emissiveMap.channel),metalnessMapUv:ee&&p(M.metalnessMap.channel),roughnessMapUv:he&&p(M.roughnessMap.channel),anisotropyMapUv:jt&&p(M.anisotropyMap.channel),clearcoatMapUv:F&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:X&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:J&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(M.sheenRoughnessMap.channel),specularMapUv:j&&p(M.specularMap.channel),specularColorMapUv:ht&&p(M.specularColorMap.channel),specularIntensityMapUv:D&&p(M.specularIntensityMap.channel),transmissionMapUv:rt&&p(M.transmissionMap.channel),thicknessMapUv:ot&&p(M.thicknessMap.channel),alphaMapUv:xt&&p(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(yt||le),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(Wt||xt),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&yt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:at,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Wt&&M.map.isVideoTexture===!0&&ve.getTransfer(M.map.colorSpace)===Re,decodeVideoTextureEmissive:Ot&&M.emissiveMap.isVideoTexture===!0&&ve.getTransfer(M.emissiveMap.colorSpace)===Re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xe,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:se&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&M.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function y(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)E.push(L),E.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(g(E,M),x(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function g(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function v(M){let E=d[M.type],L;if(E){let P=Mi[E];L=Jp.clone(P.uniforms)}else L=M.uniforms;return L}function w(M,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new HM(i,E,M,s),c.push(L),h.set(E,L)),L}function b(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function T(M){a.remove(M)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function qM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function XM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,m,y,g,x){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},i[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=m,v.materialVariant=o(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=g,v.group=x),t++,v}function l(d,p,m,y,g,x,v){v.reversedDepth===!0&&(g=-g);let w=a(d,p,m,y,g,x);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(d,p,m,y,g,x){let v=a(d,p,m,y,g,x);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||XM),n.length>1&&n.sort(p||gm),s.length>1&&s.sort(p||gm)}function f(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function YM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new xm,i.set(n,[o])):s>=r.length?(o=new xm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ZM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new vt};break;case"SpotLight":e={position:new N,direction:new N,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function $M(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var JM=0;function KM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jM(i){let t=new ZM,e=$M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new me,o=new me;function a(c){let h=0,f=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let p=0,m=0,y=0,g=0,x=0,v=0,w=0,b=0,T=0,S=0,M=0,E=0,L=0,P=0;c.sort(KM);for(let k=0,O=c.length;k<O;k++){let I=c[k],U=I.color,z=I.intensity,W=I.distance,et=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===xs?et=I.shadow.map.texture:et=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*z,f+=U.g*z,d+=U.b*z;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],z);P++}else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,Q=e.get(I);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=et;let at=$.getViewportCount();for(let _t=0;_t<at;_t++)n.sunShadowMatrix[y+_t]=$.getMatrix(_t),n.sunShadowCascade[y+_t]=$._cascadeData[_t];y+=at,m++}n.sun[p]=V,p++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,Q=e.get(I);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=et,n.directionalShadowMatrix[g]=I.shadow.matrix,T++}n.directional[g]=V,g++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(U).multiplyScalar(z),V.distance=W,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[v]=V;let $=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,$.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[v]=$.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=et,M++}v++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(U).multiplyScalar(z),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=V,w++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let $=I.shadow,Q=e.get(I);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,Q.shadowCameraNear=$.camera.near,Q.shadowCameraFar=$.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=et,n.pointShadowMatrix[x]=I.shadow.matrix,S++}n.point[x]=V,x++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(z),V.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[b]=V,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let B=n.hash;(B.sunLength!==p||B.directionalLength!==g||B.pointLength!==x||B.spotLength!==v||B.rectAreaLength!==w||B.hemiLength!==b||B.numSunShadows!==m||B.numDirectionalShadows!==T||B.numPointShadows!==S||B.numSpotShadows!==M||B.numSpotMaps!==E||B.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=x,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,B.sunLength=p,B.directionalLength=g,B.pointLength=x,B.spotLength=v,B.rectAreaLength=w,B.hemiLength=b,B.numSunShadows=m,B.numDirectionalShadows=T,B.numPointShadows=S,B.numSpotShadows=M,B.numSpotMaps=E,B.numLightProbes=P,n.version=JM++)}function l(c,h){let f=0,d=0,p=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let b=c[v];if(b.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),f++}else if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(b.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),m++}else if(b.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function ym(i){let t=new jM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function QM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ym(i),t.set(s,[a])):r>=o.length?(a=new ym(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eb=`uniform sampler2D shadow_pass;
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
}`,nb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ib=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],vm=new me,la=new N,qu=new N;function sb(i,t,e){let n=new us,s=new gt,r=new gt,o=new Pe,a=new Hl,l=new Vl,c={},h=e.maxTextureSize,f={[Xn]:je,[je]:Xn,[Xe]:Xe},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:tb,fragmentShader:eb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ae;m.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let x=this.type;this.render=function(S,M,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===ap&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Vs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=x!==this.type;O&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=S.length;I<U;I++){let z=S[I],W=z.shadow;if(W===void 0){Jt("WebGLShadowMap:",z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let et=W.getFrameExtents();s.multiply(et),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,W.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=V,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Br){if(z.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Bn(s.x,s.y,{format:xs,type:ri,minFilter:En,magFilter:En,generateMipmaps:!1}),W.map.texture.name=z.name+".shadowMap",W.map.depthTexture=new zi(s.x,s.y,Yn),W.map.depthTexture.name=z.name+".shadowMapDepth",W.map.depthTexture.format=Ui,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=cn,W.map.depthTexture.magFilter=cn}else z.isPointLight?(W.map=new ha(s.x),W.map.depthTexture=new zo(s.x,si)):(W.map=new Bn(s.x,s.y),W.map.depthTexture=new zi(s.x,s.y,si)),W.map.depthTexture.name=z.name+".shadowMap",W.map.depthTexture.format=Ui,this.type===Hs?(W.map.depthTexture.compareFunction=V?Pu:Cu,W.map.depthTexture.minFilter=En,W.map.depthTexture.magFilter=En):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=cn,W.map.depthTexture.magFilter=cn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let $=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();z.isPointLight!==!0&&W.updateMatrices(z,E);let Q=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let at=0;at<$;at++){let _t=W.getCamera(at);if(z.isPointLight){let tt=W.camera,ft=W.matrix,wt=z.distance||tt.far;wt!==tt.far&&(tt.far=wt,tt.updateProjectionMatrix()),la.setFromMatrixPosition(z.matrixWorld),tt.position.copy(la),qu.copy(tt.position),qu.add(nb[at]),tt.up.copy(ib[at]),tt.lookAt(qu),tt.updateMatrixWorld(),ft.makeTranslation(-la.x,-la.y,-la.z),vm.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(vm,tt.coordinateSystem,tt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,at),i.clear();else{at===0&&(i.setRenderTarget(W.map),i.clear());let tt=W.getViewport(at);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),k.viewport(o)}n=W.getFrustum(at),b(M,E,_t,z,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Br&&v(W,E),W.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(L,P,B)};function v(S,M){let E=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Bn(s.x,s.y,{format:xs,type:ri}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(M,null,E,d,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(M,null,E,p,y,null)}function w(S,M,E,L){let P=null,B=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)P=B;else if(P=E.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let k=P.uuid,O=M.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let U=I[O];U===void 0&&(U=P.clone(),I[O]=U,M.addEventListener("dispose",T)),P=U}if(P.visible=M.visible,P.wireframe=M.wireframe,L===Br?P.side=M.shadowSide!==null?M.shadowSide:M.side:P.side=M.shadowSide!==null?M.shadowSide:f[M.side],P.alphaMap=M.alphaMap,P.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,P.map=M.map,P.clipShadows=M.clipShadows,P.clippingPlanes=M.clippingPlanes,P.clipIntersection=M.clipIntersection,P.displacementMap=M.displacementMap,P.displacementScale=M.displacementScale,P.displacementBias=M.displacementBias,P.wireframeLinewidth=M.wireframeLinewidth,P.linewidth=M.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=E}return P}function b(S,M,E,L,P,B){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===Br)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let I=t.update(S),U=S.material;if(Array.isArray(U)){let z=I.groups;for(let W=0,et=z.length;W<et;W++){let V=z[W],$=U[V.materialIndex];if($&&$.visible){let Q=w(S,$,L,B);S.onBeforeShadow(i,S,M,E,I,Q,V),i.renderBufferDirect(E,null,I,Q,S,V),S.onAfterShadow(i,S,M,E,I,Q,V)}}}else if(U.visible){let z=w(S,U,L,B);S.onBeforeShadow(i,S,M,E,I,z,null),i.renderBufferDirect(E,null,I,z,S,null),S.onAfterShadow(i,S,M,E,I,z,null)}}let O=S.children;for(let I=0,U=O.length;I<U;I++)b(O[I],M,E,L,P,B)}function T(S){S.target.removeEventListener("dispose",T);for(let E in c){let L=c[E],P=S.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function rb(i,t){function e(){let D=!1,rt=new Pe,ot=null,St=new Pe(0,0,0,0);return{setMask:function(xt){ot!==xt&&!D&&(i.colorMask(xt,xt,xt,xt),ot=xt)},setLocked:function(xt){D=xt},setClear:function(xt,bt,qt,se,pt){pt===!0&&(xt*=se,bt*=se,qt*=se),rt.set(xt,bt,qt,se),St.equals(rt)===!1&&(i.clearColor(xt,bt,qt,se),St.copy(rt))},reset:function(){D=!1,ot=null,St.set(-1,0,0,0)}}}function n(){let D=!1,rt=!1,ot=null,St=null,xt=null;return{setReversed:function(bt){if(rt!==bt){let qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),rt=bt;let se=xt;xt=null,this.setClear(se)}},getReversed:function(){return rt},setTest:function(bt){bt?Mt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(bt){ot!==bt&&!D&&(i.depthMask(bt),ot=bt)},setFunc:function(bt){if(rt&&(bt=kp[bt]),St!==bt){switch(bt){case gl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=bt}},setLocked:function(bt){D=bt},setClear:function(bt){xt!==bt&&(xt=bt,rt&&(bt=1-bt),i.clearDepth(bt))},reset:function(){D=!1,ot=null,St=null,xt=null,rt=!1}}}function s(){let D=!1,rt=null,ot=null,St=null,xt=null,bt=null,qt=null,se=null,pt=null;return{setTest:function(Ut){D||(Ut?Mt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Ut){rt!==Ut&&!D&&(i.stencilMask(Ut),rt=Ut)},setFunc:function(Ut,ie,Tt){(ot!==Ut||St!==ie||xt!==Tt)&&(i.stencilFunc(Ut,ie,Tt),ot=Ut,St=ie,xt=Tt)},setOp:function(Ut,ie,Tt){(bt!==Ut||qt!==ie||se!==Tt)&&(i.stencilOp(Ut,ie,Tt),bt=Ut,qt=ie,se=Tt)},setLocked:function(Ut){D=Ut},setClear:function(Ut){pt!==Ut&&(i.clearStencil(Ut),pt=Ut)},reset:function(){D=!1,rt=null,ot=null,St=null,xt=null,bt=null,qt=null,se=null,pt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,m=[],y=null,g=!1,x=null,v=null,w=null,b=null,T=null,S=null,M=null,E=new vt(0,0,0),L=0,P=!1,B=null,k=null,O=null,I=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,et=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=et>=1):V.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=et>=2);let $=null,Q={},at=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),tt=new Pe().fromArray(at),ft=new Pe().fromArray(_t);function wt(D,rt,ot,St){let xt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(D,bt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<ot;qt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(rt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return bt}let Bt={};Bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Mr),Et(!1),yt(hu),Mt(i.CULL_FACE),lt(Vs);function Mt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function zt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ge(D,rt){return d[D]!==rt?(i.bindFramebuffer(D,rt),d[D]=rt,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=rt),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Wt(D,rt){let ot=m,St=!1;if(D){ot=p.get(rt),ot===void 0&&(ot=[],p.set(rt,ot));let xt=D.textures;if(ot.length!==xt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,qt=xt.length;bt<qt;bt++)ot[bt]=i.COLOR_ATTACHMENT0+bt;ot.length=xt.length,St=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,St=!0);St&&i.drawBuffers(ot)}function It(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let Lt={[Gs]:i.FUNC_ADD,[cp]:i.FUNC_SUBTRACT,[hp]:i.FUNC_REVERSE_SUBTRACT};Lt[up]=i.MIN,Lt[dp]=i.MAX;let st={[fp]:i.ZERO,[pp]:i.ONE,[mp]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[Mp]:i.SRC_ALPHA_SATURATE,[vp]:i.DST_COLOR,[xp]:i.DST_ALPHA,[gp]:i.ONE_MINUS_SRC_COLOR,[pu]:i.ONE_MINUS_SRC_ALPHA,[_p]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[bp]:i.CONSTANT_COLOR,[wp]:i.ONE_MINUS_CONSTANT_COLOR,[Ep]:i.CONSTANT_ALPHA,[Sp]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(D,rt,ot,St,xt,bt,qt,se,pt,Ut){if(D===Vs){g===!0&&(zt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),D!==lp){if(D!==x||Ut!==P){if((v!==Gs||T!==Gs)&&(i.blendEquation(i.FUNC_ADD),v=Gs,T=Gs),Ut)switch(D){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qe:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",D);break}else switch(D){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qe:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",D);break}w=null,b=null,S=null,M=null,E.set(0,0,0),L=0,x=D,P=Ut}return}xt=xt||rt,bt=bt||ot,qt=qt||St,(rt!==v||xt!==T)&&(i.blendEquationSeparate(Lt[rt],Lt[xt]),v=rt,T=xt),(ot!==w||St!==b||bt!==S||qt!==M)&&(i.blendFuncSeparate(st[ot],st[St],st[bt],st[qt]),w=ot,b=St,S=bt,M=qt),(se.equals(E)===!1||pt!==L)&&(i.blendColor(se.r,se.g,se.b,pt),E.copy(se),L=pt),x=D,P=!1}function ut(D,rt){D.side===Xe?zt(i.CULL_FACE):Mt(i.CULL_FACE);let ot=D.side===je;rt&&(ot=!ot),Et(ot),D.blending===Dr&&D.transparent===!1?lt(Vs):lt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let St=D.stencilWrite;a.setTest(St),St&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){B!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),B=D)}function yt(D){D!==rp?(Mt(i.CULL_FACE),D!==k&&(D===hu?i.cullFace(i.BACK):D===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),k=D}function Zt(D){D!==O&&(W&&i.lineWidth(D),O=D)}function Ot(D,rt,ot){D?(Mt(i.POLYGON_OFFSET_FILL),(I!==rt||U!==ot)&&(I=rt,U=ot,o.getReversed()&&(rt=-rt,ot=-ot),i.polygonOffset(rt,ot))):zt(i.POLYGON_OFFSET_FILL)}function ee(D){D?Mt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function he(D){D===void 0&&(D=i.TEXTURE0+z-1),$!==D&&(i.activeTexture(D),$=D)}function le(D,rt,ot){ot===void 0&&($===null?ot=i.TEXTURE0+z-1:ot=$);let St=Q[ot];St===void 0&&(St={type:void 0,texture:void 0},Q[ot]=St),(St.type!==D||St.texture!==rt)&&($!==ot&&(i.activeTexture(ot),$=ot),i.bindTexture(D,rt||Bt[D]),St.type=D,St.texture=rt)}function G(){let D=Q[$];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function Se(){try{i.texSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function At(){try{i.texSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function De(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function jt(){try{i.texStorage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function F(){try{i.texStorage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function A(){try{i.texImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function Y(){try{i.texImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function mt(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function ct(D,rt){f[D]!==rt&&(i.pixelStorei(D,rt),f[D]=rt)}function X(D){tt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function J(D){ft.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ft.copy(D))}function q(D,rt){let ot=c.get(rt);ot===void 0&&(ot=new WeakMap,c.set(rt,ot));let St=ot.get(D);St===void 0&&(St=i.getUniformBlockIndex(rt,D.name),i.uniformBlockBinding(rt,St,St),ot.set(D,St))}function j(D,rt,ot){let xt=c.get(rt).get(D);l[xt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,ot),l[xt]=ot)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,Q={},d={},l={},p=new WeakMap,m=[],y=null,g=!1,x=null,v=null,w=null,b=null,T=null,S=null,M=null,E=new vt(0,0,0),L=0,P=!1,B=null,k=null,O=null,I=null,U=null,tt.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:zt,bindFramebuffer:ge,drawBuffers:Wt,useProgram:It,setBlending:lt,setMaterial:ut,setFlipSided:Et,setCullFace:yt,setLineWidth:Zt,setPolygonOffset:Ot,setScissorTest:ee,activeTexture:he,bindTexture:le,unbindTexture:G,compressedTexImage2D:ze,compressedTexImage3D:ce,texImage2D:A,texImage3D:Y,pixelStorei:ct,getParameter:mt,updateUBOMapping:q,uniformBlockBinding:j,texStorage2D:jt,texStorage3D:F,texSubImage2D:Se,texSubImage3D:At,compressedTexSubImage2D:De,compressedTexSubImage3D:Yt,scissor:X,viewport:J,reset:ht}}function ob(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,f=new Set,d,p=new WeakMap,m=new Set,y=new FinalizationRegistry(F=>m.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,A){return g?new OffscreenCanvas(F,A):wr("canvas")}function v(F,A,Y){let mt=1,ct=jt(F);if((ct.width>Y||ct.height>Y)&&(mt=Y/Math.max(ct.width,ct.height)),mt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let X=Math.floor(mt*ct.width),J=Math.floor(mt*ct.height);d===void 0&&(d=x(X,J));let q=A?x(X,J):d;return q.width=X,q.height=J,q.getContext("2d").drawImage(F,0,0,X,J),Jt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+X+"x"+J+")."),q}else return"data"in F&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),F;return F}function w(F){return F.generateMipmaps}function b(F){i.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,A,Y,mt,ct,X=!1){if(F!==null){if(i[F]!==void 0)return i[F];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let J;mt&&(J=t.get("EXT_texture_norm16"),J||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=A;if(A===i.RED&&(Y===i.FLOAT&&(q=i.R32F),Y===i.HALF_FLOAT&&(q=i.R16F),Y===i.UNSIGNED_BYTE&&(q=i.R8),Y===i.UNSIGNED_SHORT&&J&&(q=J.R16_EXT),Y===i.SHORT&&J&&(q=J.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.R8UI),Y===i.UNSIGNED_SHORT&&(q=i.R16UI),Y===i.UNSIGNED_INT&&(q=i.R32UI),Y===i.BYTE&&(q=i.R8I),Y===i.SHORT&&(q=i.R16I),Y===i.INT&&(q=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(q=i.RG32F),Y===i.HALF_FLOAT&&(q=i.RG16F),Y===i.UNSIGNED_BYTE&&(q=i.RG8),Y===i.UNSIGNED_SHORT&&J&&(q=J.RG16_EXT),Y===i.SHORT&&J&&(q=J.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.RG8UI),Y===i.UNSIGNED_SHORT&&(q=i.RG16UI),Y===i.UNSIGNED_INT&&(q=i.RG32UI),Y===i.BYTE&&(q=i.RG8I),Y===i.SHORT&&(q=i.RG16I),Y===i.INT&&(q=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(q=i.RGB16UI),Y===i.UNSIGNED_INT&&(q=i.RGB32UI),Y===i.BYTE&&(q=i.RGB8I),Y===i.SHORT&&(q=i.RGB16I),Y===i.INT&&(q=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),Y===i.UNSIGNED_INT&&(q=i.RGBA32UI),Y===i.BYTE&&(q=i.RGBA8I),Y===i.SHORT&&(q=i.RGBA16I),Y===i.INT&&(q=i.RGBA32I)),A===i.RGB&&(Y===i.UNSIGNED_SHORT&&J&&(q=J.RGB16_EXT),Y===i.SHORT&&J&&(q=J.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),A===i.RGBA){let j=X?Po:ve.getTransfer(ct);Y===i.FLOAT&&(q=i.RGBA32F),Y===i.HALF_FLOAT&&(q=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(q=j===Re?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&J&&(q=J.RGBA16_EXT),Y===i.SHORT&&J&&(q=J.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(F,A){let Y;return F?A===null||A===si||A===Xs?Y=i.DEPTH24_STENCIL8:A===Yn?Y=i.DEPTH32F_STENCIL8:A===Or&&(Y=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===si||A===Xs?Y=i.DEPTH_COMPONENT24:A===Yn?Y=i.DEPTH_COMPONENT32F:A===Or&&(Y=i.DEPTH_COMPONENT16),Y}function E(F,A){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==cn&&F.minFilter!==En?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function L(F){let A=new WeakRef(F);n.get(F).__ref=A,m.add(A),y.register(F,A,A)}function P(F){let A=n.get(F).__ref;A!==void 0&&(m.delete(A),y.unregister(A))}function B(F){O(F.target)}function k(F){I(F.target)}function O(F){F.removeEventListener("dispose",B),P(F),z(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function I(F){F.removeEventListener("dispose",k),P(F),et(F)}function U(){for(let F of m){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):O(A))}m.clear(),f.clear()}function z(F){let A=n.get(F);if(A.__webglInit===void 0)return;let Y=F.source,mt=p.get(Y);if(mt){let ct=mt[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&W(F),Object.keys(mt).length===0&&p.delete(Y)}n.remove(F)}function W(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let Y=F.source,mt=p.get(Y);delete mt[A.__cacheKey],o.memory.textures--}function et(F){let A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Y=F.depthTexture;if(Y&&Y.renderTarget===F&&O(Y),F.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(A.__webglFramebuffer[ct]))for(let X=0;X<A.__webglFramebuffer[ct].length;X++)i.deleteFramebuffer(A.__webglFramebuffer[ct][X]);else i.deleteFramebuffer(A.__webglFramebuffer[ct]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ct])}else{if(Array.isArray(A.__webglFramebuffer))for(let ct=0;ct<A.__webglFramebuffer.length;ct++)i.deleteFramebuffer(A.__webglFramebuffer[ct]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ct=0;ct<A.__webglColorRenderbuffer.length;ct++)A.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ct]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let mt=F.textures;for(let ct=0,X=mt.length;ct<X;ct++){let J=n.get(mt[ct]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(mt[ct])}n.remove(F)}let V=0;function $(){V=0}function Q(){return V}function at(F){V=F}function _t(){let F=V;return F>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,F}function tt(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function ft(F,A){let Y=n.get(F);if(F.isVideoTexture&&De(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Y.__version!==F.version){let mt=F.image;if(mt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(Y,F,A);return}}else F.isExternalTexture&&(Y.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function wt(F,A){let Y=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){ut(Y,F,A);return}else F.isExternalTexture&&(Y.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function Bt(F,A){let Y=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){ut(Y,F,A);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function Mt(F,A){let Y=n.get(F);if(F.version>0&&Y.__version!==F.version){Et(Y,F,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let zt={[wn]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},ge={[cn]:i.NEAREST,[Rp]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[ic]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Wt={[Np]:i.NEVER,[Iu]:i.ALWAYS,[Lp]:i.LESS,[Cu]:i.LEQUAL,[Fp]:i.EQUAL,[Pu]:i.GEQUAL,[Bp]:i.GREATER,[Dp]:i.NOTEQUAL};function It(F,A){if(A.type===Yn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===En||A.magFilter===ic||A.magFilter===ea||A.magFilter===Gi||A.minFilter===En||A.minFilter===ic||A.minFilter===ea||A.minFilter===Gi)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,zt[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,zt[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,zt[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,ge[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,ge[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Wt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===cn||A.minFilter!==ea&&A.minFilter!==Gi||A.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Lt(F,A){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",B),L(A));let mt=A.source,ct=p.get(mt);ct===void 0&&(ct={},p.set(mt,ct));let X=tt(A);if(X!==F.__cacheKey){ct[X]===void 0&&(ct[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ct[X].usedTimes++;let J=ct[F.__cacheKey];J!==void 0&&(ct[F.__cacheKey].usedTimes--,J.usedTimes===0&&W(A)),F.__cacheKey=X,F.__webglTexture=ct[X].texture}return Y}function st(F,A,Y){return Math.floor(Math.floor(F/Y)/A)}function lt(F,A,Y,mt){let X=F.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Y,mt,A.data);else{X.sort((D,rt)=>D.start-rt.start);let J=0;for(let D=1;D<X.length;D++){let rt=X[J],ot=X[D],St=rt.start+rt.count,xt=st(ot.start,A.width,4),bt=st(rt.start,A.width,4);ot.start<=St+1&&xt===bt&&st(ot.start+ot.count-1,A.width,4)===xt?rt.count=Math.max(rt.count,ot.start+ot.count-rt.start):(++J,X[J]=ot)}X.length=J+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let D=0,rt=X.length;D<rt;D++){let ot=X[D],St=Math.floor(ot.start/4),xt=Math.ceil(ot.count/4),bt=St%A.width,qt=Math.floor(St/A.width),se=xt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,bt,qt,se,pt,Y,mt,A.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function ut(F,A,Y){let mt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(mt=i.TEXTURE_3D);let ct=Lt(F,A),X=A.source;e.bindTexture(mt,F.__webglTexture,i.TEXTURE0+Y);let J=n.get(X);if(X.version!==J.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let pt=ve.getPrimaries(ve.workingColorSpace),Ut=A.colorSpace===qi?null:ve.getPrimaries(A.colorSpace),ie=A.colorSpace===qi||pt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let j=v(A.image,!1,s.maxTextureSize);j=Yt(A,j);let ht=r.convert(A.format,A.colorSpace),D=r.convert(A.type),rt=S(A.internalFormat,ht,D,A.normalized,A.colorSpace,A.isVideoTexture);It(mt,A);let ot,St=A.mipmaps,xt=A.isVideoTexture!==!0,bt=J.__version===void 0||ct===!0,qt=X.dataReady,se=E(A,j);if(A.isDepthTexture)rt=M(A.format===Wi,A.type),bt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,rt,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,rt,j.width,j.height,0,ht,D,null));else if(A.isDataTexture)if(St.length>0){xt&&bt&&e.texStorage2D(i.TEXTURE_2D,se,rt,St[0].width,St[0].height);for(let pt=0,Ut=St.length;pt<Ut;pt++)ot=St[pt],xt?qt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,ot.width,ot.height,ht,D,ot.data):e.texImage2D(i.TEXTURE_2D,pt,rt,ot.width,ot.height,0,ht,D,ot.data);A.generateMipmaps=!1}else xt?(bt&&e.texStorage2D(i.TEXTURE_2D,se,rt,j.width,j.height),qt&&lt(A,j,ht,D)):e.texImage2D(i.TEXTURE_2D,0,rt,j.width,j.height,0,ht,D,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,rt,St[0].width,St[0].height,j.depth);for(let pt=0,Ut=St.length;pt<Ut;pt++)if(ot=St[pt],A.format!==oi)if(ht!==null)if(xt){if(qt)if(A.layerUpdates.size>0){let ie=Ou(ot.width,ot.height,A.format,A.type);for(let Tt of A.layerUpdates){let we=ot.data.subarray(Tt*ie/ot.data.BYTES_PER_ELEMENT,(Tt+1)*ie/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Tt,ot.width,ot.height,1,ht,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,ot.width,ot.height,j.depth,ht,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,rt,ot.width,ot.height,j.depth,0,ot.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,ot.width,ot.height,j.depth,ht,D,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,rt,ot.width,ot.height,j.depth,0,ht,D,ot.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{xt&&bt&&e.texStorage2D(i.TEXTURE_2D,se,rt,St[0].width,St[0].height);for(let pt=0,Ut=St.length;pt<Ut;pt++)ot=St[pt],A.format!==oi?ht!==null?xt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,ot.width,ot.height,ht,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,rt,ot.width,ot.height,0,ot.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?qt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,ot.width,ot.height,ht,D,ot.data):e.texImage2D(i.TEXTURE_2D,pt,rt,ot.width,ot.height,0,ht,D,ot.data)}else if(A.isDataArrayTexture)if(xt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,rt,j.width,j.height,j.depth),qt)if(A.layerUpdates.size>0){let pt=Ou(j.width,j.height,A.format,A.type);for(let Ut of A.layerUpdates){let ie=j.data.subarray(Ut*pt/j.data.BYTES_PER_ELEMENT,(Ut+1)*pt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,j.width,j.height,1,ht,D,ie)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,D,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,j.width,j.height,j.depth,0,ht,D,j.data);else if(A.isData3DTexture)xt?(bt&&e.texStorage3D(i.TEXTURE_3D,se,rt,j.width,j.height,j.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,D,j.data)):e.texImage3D(i.TEXTURE_3D,0,rt,j.width,j.height,j.depth,0,ht,D,j.data);else if(A.isFramebufferTexture){if(bt)if(xt)e.texStorage2D(i.TEXTURE_2D,se,rt,j.width,j.height);else{let pt=j.width,Ut=j.height;for(let ie=0;ie<se;ie++)e.texImage2D(i.TEXTURE_2D,ie,rt,pt,Ut,0,ht,D,null),pt>>=1,Ut>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),j.parentNode!==pt){pt.appendChild(j),f.add(A),pt.onpaint=Ut=>{let ie=Ut.changedElements;for(let Tt of f)ie.includes(Tt.image)&&(Tt.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let ie=i.RGBA,Tt=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Tt,we,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(xt&&bt){let pt=jt(St[0]);e.texStorage2D(i.TEXTURE_2D,se,rt,pt.width,pt.height)}for(let pt=0,Ut=St.length;pt<Ut;pt++)ot=St[pt],xt?qt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,ht,D,ot):e.texImage2D(i.TEXTURE_2D,pt,rt,ht,D,ot);A.generateMipmaps=!1}else if(xt){if(bt){let pt=jt(j);e.texStorage2D(i.TEXTURE_2D,se,rt,pt.width,pt.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,D,j)}else e.texImage2D(i.TEXTURE_2D,0,rt,ht,D,j);w(A)&&A.mipmapsAutoUpdate===!0&&b(mt),J.__version=X.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Et(F,A,Y){if(A.image.length!==6)return;let mt=Lt(F,A),ct=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Y);let X=n.get(ct);if(ct.version!==X.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);let J=ve.getPrimaries(ve.workingColorSpace),q=A.colorSpace===qi?null:ve.getPrimaries(A.colorSpace),j=A.colorSpace===qi||J===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ht=A.isCompressedTexture||A.image[0].isCompressedTexture,D=A.image[0]&&A.image[0].isDataTexture,rt=[];for(let Tt=0;Tt<6;Tt++)!ht&&!D?rt[Tt]=v(A.image[Tt],!0,s.maxCubemapSize):rt[Tt]=D?A.image[Tt].image:A.image[Tt],rt[Tt]=Yt(A,rt[Tt]);let ot=rt[0],St=r.convert(A.format,A.colorSpace),xt=r.convert(A.type),bt=S(A.internalFormat,St,xt,A.normalized,A.colorSpace),qt=A.isVideoTexture!==!0,se=X.__version===void 0||mt===!0,pt=ct.dataReady,Ut=E(A,ot);It(i.TEXTURE_CUBE_MAP,A);let ie;if(A.isDepthTexture){if(bt=M(A.format===Wi,A.type),se)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,ot.width,ot.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,ot.width,ot.height,0,St,xt,null)}else if(ht){qt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,bt,ot.width,ot.height);for(let Tt=0;Tt<6;Tt++){ie=rt[Tt].mipmaps;for(let we=0;we<ie.length;we++){let We=ie[we];A.format!==oi?St!==null?qt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,we,0,0,We.width,We.height,St,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,we,bt,We.width,We.height,0,We.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,we,0,0,We.width,We.height,St,xt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,we,bt,We.width,We.height,0,St,xt,We.data)}}}else{if(ie=A.mipmaps,qt&&se){ie.length>0&&Ut++;let Tt=jt(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,bt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(D){qt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,rt[Tt].width,rt[Tt].height,St,xt,rt[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,rt[Tt].width,rt[Tt].height,0,St,xt,rt[Tt].data);for(let we=0;we<ie.length;we++){let rn=ie[we].image[Tt].image;qt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,we+1,0,0,rn.width,rn.height,St,xt,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,we+1,bt,rn.width,rn.height,0,St,xt,rn.data)}}else{qt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,St,xt,rt[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,St,xt,rt[Tt]);for(let we=0;we<ie.length;we++){let We=ie[we];qt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,we+1,0,0,St,xt,We.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,we+1,bt,St,xt,We.image[Tt])}}}w(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),X.__version=ct.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function yt(F,A,Y,mt,ct,X){let J=r.convert(Y.format,Y.colorSpace),q=r.convert(Y.type),j=S(Y.internalFormat,J,q,Y.normalized,Y.colorSpace),ht=n.get(A),D=n.get(Y);if(D.__renderTarget=A,!ht.__hasExternalTextures){let rt=Math.max(1,A.width>>X),ot=Math.max(1,A.height>>X);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,X,j,rt,ot,A.depth,0,J,q,null):e.texImage2D(ct,X,j,rt,ot,0,J,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ct,D.__webglTexture,0,Se(A)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ct,D.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(F,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let mt=A.depthTexture,ct=mt&&mt.isDepthTexture?mt.type:null,X=M(A.stencilBuffer,ct),J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(A),X,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(A),X,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,X,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,F)}else{let mt=A.textures;for(let ct=0;ct<mt.length;ct++){let X=mt[ct],J=r.convert(X.format,X.colorSpace),q=r.convert(X.type),j=S(X.internalFormat,J,q,X.normalized,X.colorSpace);At(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(A),j,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(A),j,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,j,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(F,A,Y){let mt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(A.depthTexture);ct.__renderTarget=A;let X=mt?A.depthTexture.image[0]:A.depthTexture.image;(!ct.__webglTexture||X.width!==A.width||X.height!==A.height)&&(X.width=A.width,X.height=A.height,A.depthTexture.needsUpdate=!0),mt?Mt(A.depthTexture,0):ft(A.depthTexture,0);let J=ct.__webglTexture,q=Se(A),j=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,ht=A.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ui)At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,J,0);else if(A.depthTexture.format===Wi)At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(F){let A=n.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let mt=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),mt){let ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,mt.removeEventListener("dispose",ct)};mt.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=mt}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let mt=0;mt<6;mt++)Ot(A.__webglFramebuffer[mt],F,mt);else F.texture.mipmaps.length>0?Ot(A.__webglFramebuffer[0],F,0):Ot(A.__webglFramebuffer,F,0);else if(Y){A.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[mt]),A.__webglDepthbuffer[mt]===void 0)A.__webglDepthbuffer[mt]=i.createRenderbuffer(),Zt(A.__webglDepthbuffer[mt],F,!1);else{let ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,X)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Zt(A.__webglDepthbuffer,F,!1);else{let ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(F,A,Y){let mt=n.get(F);A!==void 0&&yt(mt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ee(F)}function le(F){let A=F.texture,Y=n.get(F),mt=n.get(A);F.addEventListener("dispose",k),L(F);let ct=F.textures,X=F.isWebGLCubeRenderTarget===!0,J=ct.length>1;if(J||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=A.version,o.memory.textures++),X){Y.__webglFramebuffer=[];for(let q=0;q<6;q++)if(A.mipmaps.length>0){Y.__webglFramebuffer[q]=[];for(let j=0;j<A.mipmaps.length;j++)Y.__webglFramebuffer[q][j]=i.createFramebuffer()}else Y.__webglFramebuffer[q]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let q=0;q<A.mipmaps.length;q++)Y.__webglFramebuffer[q]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(J)for(let q=0,j=ct.length;q<j;q++){let ht=n.get(ct[q]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&At(F)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let q=0;q<ct.length;q++){let j=ct[q];Y.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[q]);let ht=r.convert(j.format,j.colorSpace),D=r.convert(j.type),rt=S(j.internalFormat,ht,D,j.normalized,j.colorSpace,F.isXRRenderTarget===!0),ot=Se(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,rt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,Y.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(Y.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),It(i.TEXTURE_CUBE_MAP,A);for(let q=0;q<6;q++)if(A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)yt(Y.__webglFramebuffer[q][j],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,j);else yt(Y.__webglFramebuffer[q],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(J){for(let q=0,j=ct.length;q<j;q++){let ht=ct[q],D=n.get(ht),rt=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(rt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,D.__webglTexture),It(rt,ht),yt(Y.__webglFramebuffer,F,ht,i.COLOR_ATTACHMENT0+q,rt,0),w(ht)&&b(rt)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(q=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,mt.__webglTexture),It(q,A),A.mipmaps.length>0)for(let j=0;j<A.mipmaps.length;j++)yt(Y.__webglFramebuffer[j],F,A,i.COLOR_ATTACHMENT0,q,j);else yt(Y.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,q,0);w(A)?b(q):A.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&ee(F)}function G(F){let A=F.textures;for(let Y=0,mt=A.length;Y<mt;Y++){let ct=A[Y];if(w(ct)&&ct.mipmapsAutoUpdate===!0){let X=T(F),J=n.get(ct).__webglTexture;e.bindTexture(X,J),b(X),e.unbindTexture()}}}let ze=[];function ce(F){if(F.samples>0){if(At(F)===!1){let A=F.textures,Y=F.width,mt=F.height,ct=i.COLOR_BUFFER_BIT,X=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(F),q=A.length>1;if(q)for(let ht=0;ht<A.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let ht=0;ht<A.length;ht++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[ht]);let D=n.get(A[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,ct,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+ht),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ze.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ht=0;ht<A.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,J.__webglColorRenderbuffer[ht]);let D=n.get(A[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,D,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Se(F){return Math.min(s.maxSamples,F.samples)}function At(F){let A=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function De(F){let A=o.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function Yt(F,A){let Y=F.colorSpace,mt=F.format,ct=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==Co&&Y!==qi&&(ve.getTransfer(Y)===Re?(mt!==oi||ct!==Cn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",Y)),A}function jt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=$,this.getTextureUnits=Q,this.setTextureUnits=at,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=Bt,this.setTextureCube=Mt,this.rebindTextures=he,this.setupRenderTarget=le,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=At,this.dispose=U}function ab(i,t){function e(n,s=qi){let r,o=ve.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===Eu)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===sc)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Ru)return i.RGB;if(n===oi)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===lc)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===dc||n===fc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===xc||n===yc||n===vc||n===oa||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yc)return r.COMPRESSED_R11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===bc||n===wc||n===Ec||n===Sc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Nc||n===Lc||n===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===Dc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===zc||n===aa||n===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cb=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:lb,fragmentShader:cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new ju,x={},v=e.getContextAttributes(),w=null,b=null,T=[],S=[],M=new gt,E=null,L=null,P=new ln;P.viewport=new Pe;let B=new ln;B.viewport=new Pe;let k=[P,B],O=new Ql,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ft=T[tt];return ft===void 0&&(ft=new Ar,T[tt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(tt){let ft=T[tt];return ft===void 0&&(ft=new Ar,T[tt]=ft),ft.getGripSpace()},this.getHand=function(tt){let ft=T[tt];return ft===void 0&&(ft=new Ar,T[tt]=ft),ft.getHandSpace()};function z(tt){let ft=S.indexOf(tt.inputSource);if(ft===-1)return;let wt=T[ft];wt!==void 0&&(wt.update(tt.inputSource,tt.frame,c||o),wt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function W(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",et);for(let tt=0;tt<T.length;tt++){let ft=S[tt];ft!==null&&(S[tt]=null,T[tt].disconnect(ft))}I=null,U=null,g.reset();for(let tt in x)delete x[tt];if(t.setRenderTarget(w),p=null,d=null,f=null,s=null,b=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),L!==null){let tt=L.camera;tt.fov=L.fov,tt.zoom=L.zoom,tt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",W),s.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Bt=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Wi:Ui,Bt=v.stencil?Xs:si);let zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Bn(d.textureWidth,d.textureHeight,{format:oi,type:Cn,depthTexture:new zi(d.textureWidth,d.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Bn(p.framebufferWidth,p.framebufferHeight,{format:oi,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(tt){for(let ft=0;ft<tt.removed.length;ft++){let wt=tt.removed[ft],Bt=S.indexOf(wt);Bt>=0&&(S[Bt]=null,T[Bt].disconnect(wt))}for(let ft=0;ft<tt.added.length;ft++){let wt=tt.added[ft],Bt=S.indexOf(wt);if(Bt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=S.length){S.push(wt),Bt=zt;break}else if(S[zt]===null){S[zt]=wt,Bt=zt;break}if(Bt===-1)break}let Mt=T[Bt];Mt&&Mt.connect(wt)}}function V(tt,ft){ft===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ft.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ft=tt.near,wt=tt.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),O.near=B.near=P.near=ft,O.far=B.far=P.far=wt,(I!==O.near||U!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,U=O.far),O.layers.mask=tt.layers.mask|6,P.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let Bt=tt.parent,Mt=O.cameras;V(O,Bt);for(let zt=0;zt<Mt.length;zt++)V(Mt[zt],Bt);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&tt.isPerspectiveCamera&&(L={camera:tt,fov:tt.fov,zoom:tt.zoom}),$(tt,O,Bt)};function $(tt,ft,wt){wt===null?tt.matrix.copy(ft.matrixWorld):(tt.matrix.copy(wt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ft.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ft.projectionMatrix),tt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Sl*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(tt){return x[tt]};let Q=null;function at(tt,ft){if(h=ft.getViewerPose(c||o),m=ft,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Bt=!1;wt.length!==O.cameras.length&&(O.cameras.length=0,Bt=!0);for(let Wt=0;Wt<wt.length;Wt++){let It=wt[Wt],Lt=null;if(p!==null)Lt=p.getViewport(It);else{let lt=f.getViewSubImage(d,It);Lt=lt.viewport,Wt===0&&(t.setRenderTargetTextures(b,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(b))}let st=k[Wt];st===void 0&&(st=new ln,st.layers.enable(Wt),st.viewport=new Pe,k[Wt]=st),st.matrix.fromArray(It.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(It.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Wt===0&&(O.matrix.copy(st.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Bt===!0&&O.cameras.push(st)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Wt=f.getDepthInformation(wt[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Wt=0;Wt<wt.length;Wt++){let It=wt[Wt].camera;if(It){let Lt=x[It];Lt||(Lt=new ko,x[It]=Lt);let st=f.getCameraImage(It);Lt.sourceTexture=st}}}}for(let wt=0;wt<T.length;wt++){let Bt=S[wt],Mt=T[wt];Bt!==null&&Mt!==void 0&&Mt.update(Bt,ft,c||o)}Q&&Q(tt,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),m=null}let _t=new _m;_t.setAnimationLoop(at),this.setAnimationLoop=function(tt){Q=tt},this.dispose=function(){}}},hb=new me,Pm=new re;Pm.set(-1,0,0,0,1,0,0,0,1);function ub(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Bu(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,w,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&p(g,x,b)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,v,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===je&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===je&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),w=v.envMap,b=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(hb.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Pm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=w*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===je&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function db(i,t,e,n){let s={},r={};function o(v,w){let b=w.program;n.uniformBlockBinding(v,b,s[v.id])}function a(v,w){let b=s[v.id];b===void 0&&(m(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",g));let T=w.program;n.updateUBOMapping(v,T);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let w=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],b=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,M=b.length;S<M;S++){let E=b[S];if(Array.isArray(E))for(let L=0,P=E.length;L<P;L++)h(E[L],S,L,T);else h(E,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,b,T){if(d(v,w,b,T)===!0){let S=v.__offset,M=v.value;if(Array.isArray(M)){let E=0;for(let L=0;L<M.length;L++){let P=M[L],B=y(P,!0);f(P,v.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function f(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function d(v,w,b,T){let S=v.value,M=w+"_"+b;if(Array.isArray(S)){T[M]===void 0&&(T[M]=[]);let E=T[M],L=!1;for(let P=0;P<S.length;P++)p(S[P],E,P)===!0&&(L=!0);return L}return p(S,T,M)}function p(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{let T=w[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let w=v.uniforms,b=0,T=16;for(let M=0,E=w.length;M<E;M++){let L=Array.isArray(w[M])?w[M]:[w[M]];for(let P=0,B=L.length;P<B;P++){let k=L[P],O=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(w[M])||Array.isArray(k.value),U=b;for(let W=0,et=O.length;W<et;W++){let V=O[W],$=y(V,I),Q=b%T,at=Q%$.boundary,_t=Q+at;b+=at,_t!==0&&T-_t<$.storage&&(b+=T-_t),W===0&&(U=b),b+=$.storage}let z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new z((b-U)/Float32Array.BYTES_PER_ELEMENT),k.__offset=U}}let S=b%T;return S>0&&(b+=T-S),v.__size=b,v.__cache={},this}function y(v,w){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var fb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function pb(){return _i===null&&(_i=new Do(fb,16,16,xs,ri),_i.name="DFG_LUT",_i.minFilter=En,_i.magFilter=En,_i.wrapS=pi,_i.wrapT=pi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Hr=class{constructor(t={}){let{canvas:e=Up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Cn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=p,g=new Set([hc,cc,lc]),x=new Set([Cn,si,Or,Xs,rc,oc]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,S=null,M=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,k=null,O=null,I=null,U=null;this._outputColorSpace=Ee;let z=0,W=0,et=null,V=-1,$=null,Q=new Pe,at=new Pe,_t=null,tt=new vt(0),ft=0,wt=e.width,Bt=e.height,Mt=1,zt=null,ge=null,Wt=new Pe(0,0,wt,Bt),It=new Pe(0,0,wt,Bt),Lt=!1,st=new us,lt=new Pl,ut=!1,Et=!1,yt=new me,Zt=new N,Ot=new Pe,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function le(){return et===null?Mt:1}let G=n;function ze(R,H){return e.getContext(R,H)}let ce,Se,At,De,Yt,jt,F,A,Y,mt,ct,X,J,q,j,ht,D,rt,ot,St,xt,bt,qt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),G===null){let H="webgl2";if(G=ze(H,R),G===null)throw ze(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(R){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Qt("WebGLRenderer: "+R.message),R}function se(){ce=new S_(G),ce.init(),xt=new ab(G,ce),Se=new p_(G,ce,t,xt),At=new rb(G,ce),Se.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),O=G.createFramebuffer(),I=G.createFramebuffer(),U=G.createFramebuffer(),De=new R_(G),Yt=new qM,jt=new ob(G,ce,At,Yt,Se,xt,De),F=new E_(P),A=new Px(G),bt=new d_(G,A),Y=new T_(G,A,De,bt),mt=new P_(G,Y,A,bt,De),rt=new C_(G,Se,jt),j=new m_(Yt),ct=new WM(P,F,ce,Se,bt,j),X=new ub(P,Yt),J=new YM,q=new QM(ce),D=new u_(P,F,At,mt,m,l),ht=new sb(P,mt,Se),qt=new db(G,De,Se,At),ot=new f_(G,ce,De),St=new A_(G,ce,De),De.programs=ct.programs,P.capabilities=Se,P.extensions=ce,P.properties=Yt,P.renderLists=J,P.shadowMap=ht,P.state=At,P.info=De}y!==Cn&&(L=new N_(y,e.width,e.height,a,s,r));let pt=new Qu(P,G);this.xr=pt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(R){R!==void 0&&(Mt=R,this.setSize(wt,Bt,!1))},this.getSize=function(R){return R.set(wt,Bt)},this.setSize=function(R,H,it=!0){if(pt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=R,Bt=H,e.width=Math.floor(R*Mt),e.height=Math.floor(H*Mt),it===!0&&(e.style.width=R+"px",e.style.height=H+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(wt*Mt,Bt*Mt).floor()},this.setDrawingBufferSize=function(R,H,it){wt=R,Bt=H,Mt=it,e.width=Math.floor(R*it),e.height=Math.floor(H*it),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(y===Cn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Q)},this.getViewport=function(R){return R.copy(Wt)},this.setViewport=function(R,H,it,Z){R.isVector4?Wt.set(R.x,R.y,R.z,R.w):Wt.set(R,H,it,Z),At.viewport(Q.copy(Wt).multiplyScalar(le()).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,H,it,Z){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,H,it,Z),At.scissor(at.copy(It).multiplyScalar(le()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(R){At.setScissorTest(Lt=R)},this.setOpaqueSort=function(R){zt=R},this.setTransparentSort=function(R){ge=R},this.getClearColor=function(R){return R.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,it=!0){let Z=0;if(R){let K=!1;if(et!==null){let Ct=et.texture.format;K=g.has(Ct)}if(K){let Ct=et.texture.type,kt=x.has(Ct),Rt=D.getClearColor(),Ft=D.getClearAlpha(),Xt=Rt.r,oe=Rt.g,xe=Rt.b;kt?(v[0]=Xt,v[1]=oe,v[2]=xe,v[3]=Ft,G.clearBufferuiv(G.COLOR,0,v)):(w[0]=Xt,w[1]=oe,w[2]=xe,w[3]=Ft,G.clearBufferiv(G.COLOR,0,w))}else Z|=G.COLOR_BUFFER_BIT}H&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),D.dispose(),J.dispose(),q.dispose(),jt.dispose(),Yt.dispose(),F.dispose(),mt.dispose(),Y.dispose(),bt.dispose(),qt.dispose(),ct.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",rf),pt.removeEventListener("sessionend",of),Ss.stop()};function Ut(R){R.preventDefault(),Io("WebGLRenderer: Context Lost."),B=!0}function ie(){Io("WebGLRenderer: Context Restored."),B=!1;let R=De.autoReset,H=ht.enabled,it=ht.autoUpdate,Z=ht.needsUpdate,K=ht.type;se(),De.autoReset=R,ht.enabled=H,ht.autoUpdate=it,ht.needsUpdate=Z,ht.type=K}function Tt(R){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function we(R){let H=R.target;H.removeEventListener("dispose",we),We(H)}function We(R){rn(R),Yt.remove(R)}function rn(R){let H=Yt.get(R).programs;H!==void 0&&(H.forEach(function(it){ct.releaseProgram(it)}),R.isShaderMaterial&&ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,it,Z,K,Ct){H===null&&(H=ee);let kt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Rt=xg(R,H,it,Z,K);At.setMaterial(Z,kt);let Ft=it.index,Xt=1;if(Z.wireframe===!0){if(Ft=Y.getWireframeAttribute(it),Ft===void 0)return;Xt=2}let oe=it.drawRange,xe=it.attributes.position,Vt=oe.start*Xt,ye=(oe.start+oe.count)*Xt;Ct!==null&&(Vt=Math.max(Vt,Ct.start*Xt),ye=Math.min(ye,(Ct.start+Ct.count)*Xt)),Ft!==null?(Vt=Math.max(Vt,0),ye=Math.min(ye,Ft.count)):xe!=null&&(Vt=Math.max(Vt,0),ye=Math.min(ye,xe.count));let Ye=ye-Vt;if(Ye<0||Ye===1/0)return;bt.setup(K,Z,Rt,it,Ft);let Fe,Ne=ot;if(Ft!==null&&(Fe=A.get(Ft),Ne=St,Ne.setIndex(Fe)),K.isMesh)Z.wireframe===!0?(At.setLineWidth(Z.wireframeLinewidth*le()),Ne.setMode(G.LINES)):Ne.setMode(G.TRIANGLES);else if(K.isLine){let pn=Z.linewidth;pn===void 0&&(pn=1),At.setLineWidth(pn*le()),K.isLineSegments?Ne.setMode(G.LINES):K.isLineLoop?Ne.setMode(G.LINE_LOOP):Ne.setMode(G.LINE_STRIP)}else K.isPoints?Ne.setMode(G.POINTS):K.isSprite&&Ne.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Ne.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let pn=K._multiDrawStarts,Gt=K._multiDrawCounts,Mn=K._multiDrawCount,Te=Ft?A.get(Ft).bytesPerElement:1,Ts=Yt.get(Z).currentProgram.getUniforms();for(let mn=0;mn<Mn;mn++)Ts.setValue(G,"_gl_DrawID",mn),Ne.render(pn[mn]/Te,Gt[mn])}else if(K.isInstancedMesh)Ne.renderInstances(Vt,Ye,K.count);else if(it.isInstancedBufferGeometry){let pn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Gt=Math.min(it.instanceCount,pn);Ne.renderInstances(Vt,Ye,Gt)}else Ne.render(Vt,Ye)};function Es(R,H,it,Z){k!==null&&R.isNodeMaterial&&k.setObject(Z,R),ut===!0&&j.setState(R,it,!1),R.transparent===!0&&R.side===Xe&&R.forceSinglePass===!1?(R.side=je,R.needsUpdate=!0,fo(R,H,Z),R.side=Xn,R.needsUpdate=!0,fo(R,H,Z),R.side=Xe):fo(R,H,Z)}this.compile=function(R,H,it=null){it===null&&(it=R),k!==null&&k.renderStart(R,H,it),S=q.get(it),S.init(H),E.push(S),it.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),R!==it&&R.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,ut=j.init(this.clippingPlanes,Et),ut===!0&&j.setGlobalState(this.clippingPlanes,H),k!==null&&ht.render(S.state.shadowsArray,it,H);let Z=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ct=K.material;if(Ct)if(Array.isArray(Ct))for(let kt=0;kt<Ct.length;kt++){let Rt=Ct[kt];Es(Rt,it,H,K),Z.add(Rt)}else Es(Ct,it,H,K),Z.add(Ct)}),S=E.pop(),k!==null&&k.renderEnd(),Z},this.compileAsync=function(R,H,it=null){let Z=this.compile(R,H,it);return new Promise(K=>{function Ct(){if(Z.forEach(function(kt){let Ft=Yt.get(kt).currentProgram;(Ft===void 0||Ft.isReady())&&Z.delete(kt)}),Z.size===0){K(R);return}setTimeout(Ct,10)}ce.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let jn=null;function Ri(R){jn&&jn(R)}function rf(){Ss.stop()}function of(){Ss.start()}let Ss=new _m;Ss.setAnimationLoop(Ri),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(R){jn=R,pt.setAnimationLoop(R),R===null?Ss.stop():Ss.start()},pt.addEventListener("sessionstart",rf),pt.addEventListener("sessionend",of),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(R,H);let it=pt.enabled===!0&&pt.isPresenting===!0,Z=L!==null&&(et===null||it)&&L.begin(P,et);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(H),H=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,H,et),S=q.get(R,E.length),S.init(H),S.state.textureUnits=jt.getTextureUnits(),E.push(S),yt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?lt.setFromArrayCamera(H):st.setFromProjectionMatrix(yt,Wn,H.reversedDepth),Et=this.localClippingEnabled,ut=j.init(this.clippingPlanes,Et),T=J.get(R,M.length),T.init(),M.push(T),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let kt=P.xr.getDepthSensingMesh();kt!==null&&wh(kt,H,-1/0,P.sortObjects)}wh(R,H,0,P.sortObjects),T.finish(),k!==null&&k.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(zt,ge),he=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,he&&D.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ut===!0&&j.beginShadows();let K=S.state.shadowsArray;if(ht.render(K,R,H),ut===!0&&j.endShadows(),(Z&&L.hasRenderPass())===!1){let kt=T.opaque,Rt=T.transmissive;if(S.setupLights(),H.isArrayCamera){let Ft=H.cameras;if(Rt.length>0)for(let Xt=0,oe=Ft.length;Xt<oe;Xt++){let xe=Ft[Xt];lf(kt,Rt,R,xe)}he&&D.render(R);for(let Xt=0,oe=Ft.length;Xt<oe;Xt++){let xe=Ft[Xt];af(T,R,xe,xe.viewport)}}else Rt.length>0&&lf(kt,Rt,R,H),he&&D.render(R),af(T,R,H)}et!==null&&W===0&&(jt.updateMultisampleRenderTarget(et),jt.updateRenderTargetMipmap(et)),Z&&L.end(P),R.isScene===!0&&R.onAfterRender(P,R,H),bt.resetDefaultState(),V=-1,$=null,E.pop(),E.length>0?(S=E[E.length-1],jt.setTextureUnits(S.state.textureUnits),ut===!0&&j.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?T=M[M.length-1]:T=null,k!==null&&k.renderEnd()};function wh(R,H,it,Z){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)it=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let kt=H.isArrayCamera?lt:st;if(!R.frustumCulled||R.intersectsFrustum(kt)){Z&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);let Rt=mt.update(R),Ft=R.material;Ft.visible&&T.push(R,Rt,Ft,it,Ot.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let kt=H.isArrayCamera?lt:st;if(!R.frustumCulled||R.intersectsFrustum(kt)){let Rt=mt.update(R),Ft=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ot.copy(Rt.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(Ft)){let Xt=Rt.groups;for(let oe=0,xe=Xt.length;oe<xe;oe++){let Vt=Xt[oe],ye=Ft[Vt.materialIndex];ye&&ye.visible&&T.push(R,Rt,ye,it,Ot.z,Vt,H)}}else Ft.visible&&T.push(R,Rt,Ft,it,Ot.z,null,H)}}}let Ct=R.children;for(let kt=0,Rt=Ct.length;kt<Rt;kt++)wh(Ct[kt],H,it,Z)}function af(R,H,it,Z){let{opaque:K,transmissive:Ct,transparent:kt}=R;S.setupLightsView(it),ut===!0&&j.setGlobalState(P.clippingPlanes,it),Z&&At.viewport(Q.copy(Z)),K.length>0&&Ba(K,H,it),Ct.length>0&&Ba(Ct,H,it),kt.length>0&&Ba(kt,H,it),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function lf(R,H,it,Z){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Vt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Bn(1,1,{generateMipmaps:!0,type:Vt?ri:Cn,minFilter:Gi,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Ct=S.state.transmissionRenderTarget[Z.id],kt=Z.viewport||Q;Ct.setSize(kt.z*P.transmissionResolutionScale,kt.w*P.transmissionResolutionScale);let Rt=P.getRenderTarget(),Ft=P.getActiveCubeFace(),Xt=P.getActiveMipmapLevel();P.setRenderTarget(Ct),P.getClearColor(tt),ft=P.getClearAlpha(),ft<1&&P.setClearColor(16777215,.5),P.clear(),he&&D.render(it);let oe=P.toneMapping;P.toneMapping=vi;let xe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),ut===!0&&j.setGlobalState(P.clippingPlanes,Z),Ba(R,it,Z),jt.updateMultisampleRenderTarget(Ct),jt.updateRenderTargetMipmap(Ct),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ye=0,Ye=H.length;ye<Ye;ye++){let Fe=H[ye],{object:Ne,geometry:pn,material:Gt,group:Mn}=Fe;if(Gt.side===Xe&&Ne.layers.test(Z.layers)){let Te=Gt.side;Gt.side=je,Gt.needsUpdate=!0,cf(Ne,it,Z,pn,Gt,Mn),Gt.side=Te,Gt.needsUpdate=!0,Vt=!0}}Vt===!0&&(jt.updateMultisampleRenderTarget(Ct),jt.updateRenderTargetMipmap(Ct))}P.setRenderTarget(Rt,Ft,Xt),P.setClearColor(tt,ft),xe!==void 0&&(Z.viewport=xe),P.toneMapping=oe}function Ba(R,H,it){let Z=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Ct=R.length;K<Ct;K++){let kt=R[K],{object:Rt,geometry:Ft,group:Xt}=kt,oe=kt.material;oe.allowOverride===!0&&Z!==null&&(oe=Z),Rt.layers.test(it.layers)&&cf(Rt,H,it,Ft,oe,Xt)}}function cf(R,H,it,Z,K,Ct){k!==null&&K.isNodeMaterial&&k.setObject(R,K),R.onBeforeRender(P,H,it,Z,K,Ct),R.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(P,H,it,Z,R,Ct),K.transparent===!0&&K.side===Xe&&K.forceSinglePass===!1?(K.side=je,K.needsUpdate=!0,P.renderBufferDirect(it,H,Z,K,R,Ct),K.side=Xn,K.needsUpdate=!0,P.renderBufferDirect(it,H,Z,K,R,Ct),K.side=Xe):P.renderBufferDirect(it,H,Z,K,R,Ct),R.onAfterRender(P,H,it,Z,K,Ct)}function hf(R){let H=0;for(let it of R)it.texture!==null&&H++;return H}function fo(R,H,it){H.isScene!==!0&&(H=ee);let Z=Yt.get(R),K=S.state.lights,Ct=S.state.shadowsArray,kt=K.state.version,Rt=ct.getParameters(R,K.state,Ct,H,it,S.state.lightProbeGridArray),Ft=ct.getProgramCacheKey(Rt),Xt=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=F.get(R.envMap||Z.environment,oe),Z.envMapRotation=Z.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",we),Xt=new Map,Z.programs=Xt,Z.programVariants=new Map);let xe=Xt.get(Ft);if(xe!==void 0){if(Z.currentProgram===xe&&Z.lightsStateVersion===kt)return df(R,Rt),xe}else Rt.uniforms=ct.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,it,Rt),R.onBeforeCompile(Rt,P),xe=ct.acquireProgram(Rt,Ft),Xt.set(Ft,xe),Z.uniforms=Rt.uniforms;let Vt=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Vt.clippingPlanes=j.uniform),df(R,Rt),Z.needsLights=vg(R),Z.lightsStateVersion=kt,Z.needsLights&&(Vt.ambientLightColor.value=K.state.ambient,Vt.lightProbe.value=K.state.probe,Vt.sunLights.value=K.state.sun,Vt.sunLightShadows.value=K.state.sunShadow,Vt.directionalLights.value=K.state.directional,Vt.directionalLightShadows.value=K.state.directionalShadow,Vt.spotLights.value=K.state.spot,Vt.spotLightShadows.value=K.state.spotShadow,Vt.rectAreaLights.value=K.state.rectArea,Vt.ltc_1.value=K.state.rectAreaLTC1,Vt.ltc_2.value=K.state.rectAreaLTC2,Vt.pointLights.value=K.state.point,Vt.pointLightShadows.value=K.state.pointShadow,Vt.hemisphereLights.value=K.state.hemi,Vt.sunShadowMatrix.value=K.state.sunShadowMatrix,Vt.sunShadowCascade.value=K.state.sunShadowCascade,Vt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Vt.spotLightMatrix.value=K.state.spotLightMatrix,Vt.spotLightMap.value=K.state.spotLightMap,Vt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=hf(S.state.lightProbeGridArray),Z.currentProgram=xe,Z.uniformsList=null,xe}function gg(R,H,it,Z,K){let Ct=Yt.get(R),kt=Ct.currentProgram.id+","+Z+","+K,Rt=Ct.programVariants.get(kt);return Rt===void 0?(Rt=fo(R,H,it),Ct.programVariants.set(kt,Rt)):(Ct.currentProgram=Rt,Ct.uniformsList=null,Ct.outputColorSpace=Z,Ct.toneMapping=K),Rt}function uf(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=zr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function df(R,H){let it=Yt.get(R);it.outputColorSpace=H.outputColorSpace,it.batching=H.batching,it.batchingColor=H.batchingColor,it.instancing=H.instancing,it.instancingColor=H.instancingColor,it.instancingMorph=H.instancingMorph,it.skinning=H.skinning,it.morphTargets=H.morphTargets,it.morphNormals=H.morphNormals,it.morphColors=H.morphColors,it.morphTargetsCount=H.morphTargetsCount,it.numClippingPlanes=H.numClippingPlanes,it.numIntersection=H.numClipIntersection,it.vertexAlphas=H.vertexAlphas,it.vertexTangents=H.vertexTangents,it.toneMapping=H.toneMapping}function xg(R,H,it,Z,K){H.isScene!==!0&&(H=ee),jt.resetTextureUnits();let Ct=H.fog,kt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Rt=et===null?P.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ve.workingColorSpace,Ft=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Xt=F.get(Z.envMap||kt,Ft),oe=Z.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,xe=!!it.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Vt=!!it.morphAttributes.position,ye=!!it.morphAttributes.normal,Ye=!!it.morphAttributes.color,Fe=vi;Z.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Fe=P.toneMapping);let Ne=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,pn=Ne!==void 0?Ne.length:0,Gt=Yt.get(Z),Mn=S.state.lights;if(ut===!0&&(Et===!0||R!==$)){let ke=R===$&&Z.id===V;j.setState(Z,R,ke)}let Te=!1,Ts=!1;Z.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Mn.state.version||K.isBatchedMesh&&Gt.batching===!1||!K.isBatchedMesh&&Gt.batching===!0||K.isBatchedMesh&&Gt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Gt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Gt.instancing===!1||!K.isInstancedMesh&&Gt.instancing===!0||K.isSkinnedMesh&&Gt.skinning===!1||!K.isSkinnedMesh&&Gt.skinning===!0||K.isInstancedMesh&&Gt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Gt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Gt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Gt.instancingMorph===!1&&K.morphTexture!==null||Gt.envMap!==Xt||Z.fog===!0&&Gt.fog!==Ct||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==j.numPlanes||Gt.numIntersection!==j.numIntersection)||Gt.vertexAlphas!==oe||Gt.vertexTangents!==xe||Gt.morphTargets!==Vt||Gt.morphNormals!==ye||Gt.morphColors!==Ye||Gt.morphTargetsCount!==pn||Gt.numLightProbeGrids!==hf(S.state.lightProbeGridArray)?Te=!0:(Gt.outputColorSpace!==Rt||Gt.toneMapping!==Fe)&&(Ts=!0):(Te=!0,Gt.__version=Z.version);let mn=Gt.currentProgram;(Te===!0||Ts===!0)&&(mn=Ts===!0?gg(Z,H,K,Rt,Fe):fo(Z,H,K),k&&Z.isNodeMaterial&&k.onUpdateProgram(Z,mn,Gt));let Da=!1,ss=!1,As=!1,be=mn.getUniforms(),dn=Gt.uniforms;if(At.useProgram(mn.program)&&(Da=!0,ss=!0,As=!0),Z.id!==V&&(V=Z.id,ss=!0),Da||$!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),be.setValue(G,"projectionMatrix",R.projectionMatrix),be.setValue(G,"viewMatrix",R.matrixWorldInverse);let on=be.map.cameraPosition;on!==void 0&&on.setValue(G,Zt.setFromMatrixPosition(R.matrixWorld)),Se.logarithmicDepthBuffer&&be.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&be.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),$!==R&&($=R,ss=!0,As=!0)}if(Gt.needsLights&&(Mn.state.sunShadowMap.length>0&&be.setValue(G,"sunShadowMap",Mn.state.sunShadowMap,jt),Mn.state.directionalShadowMap.length>0&&be.setValue(G,"directionalShadowMap",Mn.state.directionalShadowMap,jt),Mn.state.spotShadowMap.length>0&&be.setValue(G,"spotShadowMap",Mn.state.spotShadowMap,jt),Mn.state.pointShadowMap.length>0&&be.setValue(G,"pointShadowMap",Mn.state.pointShadowMap,jt)),K.isSkinnedMesh){be.setOptional(G,K,"bindMatrix"),be.setOptional(G,K,"bindMatrixInverse");let ke=K.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),be.setValue(G,"boneTexture",ke.boneTexture,jt))}K.isBatchedMesh&&(be.setOptional(G,K,"batchingTexture"),be.setValue(G,"batchingTexture",K._matricesTexture,jt),be.setOptional(G,K,"batchingIdTexture"),be.setValue(G,"batchingIdTexture",K._indirectTexture,jt),be.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&be.setValue(G,"batchingColorTexture",K._colorsTexture,jt));let Qn=it.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&rt.update(K,it,mn),(ss||Gt.receiveShadow!==K.receiveShadow)&&(Gt.receiveShadow=K.receiveShadow,be.setValue(G,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(dn.envMapIntensity.value=H.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=pb()),ss){if(be.setValue(G,"toneMappingExposure",P.toneMappingExposure),Gt.needsLights&&yg(dn,As),Ct&&Z.fog===!0&&X.refreshFogUniforms(dn,Ct),X.refreshMaterialUniforms(dn,Z,Mt,Bt,S.state.transmissionRenderTarget[R.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let ke=b,on=0;for(let Ci of S.state.lightProbeGridArray)Ci.texture!==null&&(ke.textures[on]=Ci.texture,ke.min[on]=Ci.boundingBox.min,ke.max[on]=Ci.boundingBox.max,ke.resolution[on]=Ci.resolution,on++);for(let Ci in ke)ke[Ci].length=on;dn.probesSH.value=ke.textures,dn.probesMin.value=ke.min,dn.probesMax.value=ke.max,dn.probesResolution.value=ke.resolution}zr.upload(G,uf(Gt),dn,jt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(zr.upload(G,uf(Gt),dn,jt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&be.setValue(G,"center",K.center),be.setValue(G,"modelViewMatrix",K.modelViewMatrix),be.setValue(G,"normalMatrix",K.normalMatrix),be.setValue(G,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let ke=Z.uniformsGroups;for(let on=0,Ci=ke.length;on<Ci;on++){let pf=ke[on];qt.update(pf,mn),qt.bind(pf,mn)}}return mn}function yg(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function vg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(R,H,it){let Z=Yt.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Yt.get(R.texture).__webglTexture=H,Yt.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:it,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let it=Yt.get(R);it.__webglFramebuffer=H,it.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,it=0){et=R,z=H,W=it;let Z=null,K=!1,Ct=!1;if(R){let Rt=Yt.get(R);if(Rt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(G.FRAMEBUFFER,Rt.__webglFramebuffer),Q.copy(R.viewport),at.copy(R.scissor),_t=R.scissorTest,At.viewport(Q),At.scissor(at),At.setScissorTest(_t),V=-1;return}else if(Rt.__webglFramebuffer===void 0)jt.setupRenderTarget(R);else if(Rt.__hasExternalTextures)jt.rebindTextures(R,Yt.get(R.texture).__webglTexture,Yt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let oe=R.depthTexture;if(Rt.__boundDepthTexture!==oe){if(oe!==null&&Yt.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(R)}}let Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Ct=!0);let Xt=Yt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[H])?Z=Xt[H][it]:Z=Xt[H],K=!0):R.samples>0&&jt.useMultisampledRTT(R)===!1?Z=Yt.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?Z=Xt[it]:Z=Xt,Q.copy(R.viewport),at.copy(R.scissor),_t=R.scissorTest}else Q.copy(Wt).multiplyScalar(Mt).floor(),at.copy(It).multiplyScalar(Mt).floor(),_t=Lt;if(it!==0&&(Z=O),At.bindFramebuffer(G.FRAMEBUFFER,Z)&&At.drawBuffers(R,Z),At.viewport(Q),At.scissor(at),At.setScissorTest(_t),K){let Rt=Yt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Rt.__webglTexture,it)}else if(Ct){let Rt=H;for(let Ft=0;Ft<R.textures.length;Ft++){let Xt=Yt.get(R.textures[Ft]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ft,Xt.__webglTexture,it,Rt)}}else if(R!==null&&it!==0){let Rt=Yt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rt.__webglTexture,it)}V=-1};function ff(R){let H=Yt.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Se.textureFormatReadable(R.format),H.__typeReadable=Se.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,it,Z,K,Ct,kt,Rt=0){if(!(R&&R.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){At.bindFramebuffer(G.FRAMEBUFFER,Ft);try{let Xt=R.textures[Rt],oe=Xt.format,xe=Xt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let Vt=ff(Xt);if(Vt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Z&&it>=0&&it<=R.height-K&&G.readPixels(H,it,Z,K,xt.convert(oe),xt.convert(xe),Ct)}finally{let Xt=et!==null?Yt.get(et).__webglFramebuffer:null;At.bindFramebuffer(G.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,H,it,Z,K,Ct,kt,Rt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Yt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&kt!==void 0&&(Ft=Ft[kt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(H>=0&&H<=R.width-Z&&it>=0&&it<=R.height-K){At.bindFramebuffer(G.FRAMEBUFFER,Ft);let Xt=R.textures[Rt],oe=Xt.format,xe=Xt.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let Vt=ff(Xt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.bufferData(G.PIXEL_PACK_BUFFER,Ct.byteLength,G.STREAM_READ),G.readPixels(H,it,Z,K,xt.convert(oe),xt.convert(xe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Ye=et!==null?Yt.get(et).__webglFramebuffer:null;At.bindFramebuffer(G.FRAMEBUFFER,Ye);let Fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await zp(G,Fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ct),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ye),G.deleteSync(Fe),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,it=0){let Z=Math.pow(2,-it),K=Math.floor(R.image.width*Z),Ct=Math.floor(R.image.height*Z),kt=H!==null?H.x:0,Rt=H!==null?H.y:0;jt.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,it,0,0,kt,Rt,K,Ct),At.unbindTexture()},this.copyTextureToTexture=function(R,H,it=null,Z=null,K=0,Ct=0){let kt,Rt,Ft,Xt,oe,xe,Vt,ye,Ye,Fe=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(it!==null)kt=it.max.x-it.min.x,Rt=it.max.y-it.min.y,Ft=it.isBox3?it.max.z-it.min.z:1,Xt=it.min.x,oe=it.min.y,xe=it.isBox3?it.min.z:0;else{let be=Math.pow(2,-K);kt=Math.floor(Fe.width*be),Rt=Math.floor(Fe.height*be),R.isDataArrayTexture?Ft=Fe.depth:R.isData3DTexture?Ft=Math.floor(Fe.depth*be):Ft=1,Xt=0,oe=0,xe=0}Z!==null?(Vt=Z.x,ye=Z.y,Ye=Z.z):(Vt=0,ye=0,Ye=0);let Ne=xt.convert(H.format),pn=xt.convert(H.type),Gt;H.isData3DTexture?(jt.setTexture3D(H,0),Gt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(jt.setTexture2DArray(H,0),Gt=G.TEXTURE_2D_ARRAY):(jt.setTexture2D(H,0),Gt=G.TEXTURE_2D),At.activeTexture(G.TEXTURE0),At.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),At.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),At.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Mn=At.getParameter(G.UNPACK_ROW_LENGTH),Te=At.getParameter(G.UNPACK_IMAGE_HEIGHT),Ts=At.getParameter(G.UNPACK_SKIP_PIXELS),mn=At.getParameter(G.UNPACK_SKIP_ROWS),Da=At.getParameter(G.UNPACK_SKIP_IMAGES);At.pixelStorei(G.UNPACK_ROW_LENGTH,Fe.width),At.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe.height),At.pixelStorei(G.UNPACK_SKIP_PIXELS,Xt),At.pixelStorei(G.UNPACK_SKIP_ROWS,oe),At.pixelStorei(G.UNPACK_SKIP_IMAGES,xe);let ss=R.isDataArrayTexture||R.isData3DTexture,As=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let be=Yt.get(R),dn=Yt.get(H),Qn=Yt.get(be.__renderTarget),ke=Yt.get(dn.__renderTarget);At.bindFramebuffer(G.READ_FRAMEBUFFER,Qn.__webglFramebuffer),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let on=0;on<Ft;on++)ss&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.get(R).__webglTexture,K,xe+on),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.get(H).__webglTexture,Ct,Ye+on)),G.blitFramebuffer(Xt,oe,Xt+kt,oe+Rt,Vt,ye,Vt+kt,ye+Rt,G.DEPTH_BUFFER_BIT,G.NEAREST);At.bindFramebuffer(G.READ_FRAMEBUFFER,null),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Yt.has(R)){let be=Yt.get(R),dn=Yt.get(H);At.bindFramebuffer(G.READ_FRAMEBUFFER,I),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let Qn=0;Qn<Ft;Qn++)ss?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.__webglTexture,K,xe+Qn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,K),As?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dn.__webglTexture,Ct,Ye+Qn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,dn.__webglTexture,Ct),K!==0?G.blitFramebuffer(Xt,oe,Xt+kt,oe+Rt,Vt,ye,Vt+kt,ye+Rt,G.COLOR_BUFFER_BIT,G.NEAREST):As?G.copyTexSubImage3D(Gt,Ct,Vt,ye,Ye+Qn,Xt,oe,kt,Rt):G.copyTexSubImage2D(Gt,Ct,Vt,ye,Xt,oe,kt,Rt);At.bindFramebuffer(G.READ_FRAMEBUFFER,null),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else As?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Gt,Ct,Vt,ye,Ye,kt,Rt,Ft,Ne,pn,Fe.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Gt,Ct,Vt,ye,Ye,kt,Rt,Ft,Ne,Fe.data):G.texSubImage3D(Gt,Ct,Vt,ye,Ye,kt,Rt,Ft,Ne,pn,Fe):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ct,Vt,ye,kt,Rt,Ne,pn,Fe.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ct,Vt,ye,Fe.width,Fe.height,Ne,Fe.data):G.texSubImage2D(G.TEXTURE_2D,Ct,Vt,ye,kt,Rt,Ne,pn,Fe);At.pixelStorei(G.UNPACK_ROW_LENGTH,Mn),At.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Te),At.pixelStorei(G.UNPACK_SKIP_PIXELS,Ts),At.pixelStorei(G.UNPACK_SKIP_ROWS,mn),At.pixelStorei(G.UNPACK_SKIP_IMAGES,Da),Ct===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Gt),At.unbindTexture()},this.initRenderTarget=function(R){Yt.get(R).__webglFramebuffer===void 0&&jt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?jt.setTextureCube(R,0):R.isData3DTexture?jt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?jt.setTexture2DArray(R,0):jt.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){z=0,W=0,et=null,At.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var _s=class i{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new C);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new C);let n=this.elements,s=t.x,r=t.y,o=t.z;return e.x=n[0]*s+n[1]*r+n[2]*o,e.y=n[3]*s+n[4]*r+n[5]*o,e.z=n[6]*s+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new i);let n=this.elements,s=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],f=n[5],d=n[6],p=n[7],m=n[8],y=s[0],g=s[1],x=s[2],v=s[3],w=s[4],b=s[5],T=s[6],S=s[7],M=s[8];return r[0]=o*y+a*v+l*T,r[1]=o*g+a*w+l*S,r[2]=o*x+a*b+l*M,r[3]=c*y+h*v+f*T,r[4]=c*g+h*w+f*S,r[5]=c*x+h*b+f*M,r[6]=d*y+p*v+m*T,r[7]=d*g+p*w+m*S,r[8]=d*x+p*b+m*M,e}scale(t,e){e===void 0&&(e=new i);let n=this.elements,s=e.elements;for(let r=0;r!==3;r++)s[3*r+0]=t.x*n[3*r+0],s[3*r+1]=t.y*n[3*r+1],s[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new C);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,h,f=4,d;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){h=f;do d=f-h,r[d+s*o]+=r[d+s*a];while(--h);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){let p=r[o+s*a]/r[o+s*o];h=f;do d=f-h,r[d+s*a]=d<=o?0:r[d+s*a]-r[d+s*o]*p;while(--h)}}while(--l);if(e.z=r[2*s+3]/r[2*s+2],e.y=(r[1*s+3]-r[1*s+2]*e.z)/r[1*s+1],e.x=(r[0*s+3]-r[0*s+2]*e.z-r[0*s+1]*e.y)/r[0*s+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new i);let e=3,n=6,s=mb,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,l=a,c,h=n,f;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=h;do f=h-c,s[f+n*r]+=s[f+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){let d=s[r+n*o]/s[r+n*r];c=h;do f=h-c,s[f+n*o]=f<=r?0:s[f+n*o]-s[f+n*r]*d;while(--c)}}while(--a);r=2;do{o=r-1;do{let d=s[r+n*o]/s[r+n*r];c=n;do f=n-c,s[f+n*o]=s[f+n*o]-s[f+n*r]*d;while(--c)}while(o--)}while(--r);r=2;do{let d=1/s[r+n*r];c=n;do f=n-c,s[f+n*r]=s[f+n*r]*d;while(--c)}while(r--);r=2;do{o=2;do{if(f=s[e+o+n*r],isNaN(f)||f===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,f)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,s=t.z,r=t.w,o=e+e,a=n+n,l=s+s,c=e*o,h=e*a,f=e*l,d=n*a,p=n*l,m=s*l,y=r*o,g=r*a,x=r*l,v=this.elements;return v[0]=1-(d+m),v[1]=h-x,v[2]=f+g,v[3]=h+x,v[4]=1-(c+m),v[5]=p-y,v[6]=f-g,v[7]=p+y,v[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new i);let e=this.elements,n=t.elements,s;return n[0]=e[0],n[4]=e[4],n[8]=e[8],s=e[1],n[1]=e[3],n[3]=s,s=e[2],n[2]=e[6],n[6]=s,s=e[5],n[5]=e[7],n[7]=s,t}},mb=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],C=class i{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new i);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*s,e.y=l*n-o*r,e.z=o*s-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new i(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new i(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new _s([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,s=Math.sqrt(t*t+e*e+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=Math.sqrt(e*e+n*n+s*s);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=s*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s)}scale(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z;return e.x=t*n,e.y=t*s,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new i),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new i),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let s=gb,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=xb;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,t)):(o.set(0,1,0),s.cross(o,t)),s.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let s=this.x,r=this.y,o=this.z;n.x=s+(t.x-s)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Im),Im.almostEquals(t,e)}clone(){return new i(this.x,this.y,this.z)}};C.ZERO=new C(0,0,0);C.UNIT_X=new C(1,0,0);C.UNIT_Y=new C(0,1,0);C.UNIT_Z=new C(0,0,1);var gb=new C,xb=new C,Im=new C,Hn=class i{constructor(t){t===void 0&&(t={}),this.lowerBound=new C,this.upperBound=new C,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Nm),c=Nm),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new i().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound,o=s.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound;return e.x<=s.x&&n.x>=r.x&&e.y<=s.y&&n.y>=r.y&&e.z<=s.z&&n.z>=r.z}getCorners(t,e,n,s,r,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),s.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=Lm,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(s,r,o,a,l,c,h,f);for(let d=0;d!==8;d++){let p=n[d];t.pointToLocal(p,p)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Lm,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(s,r,o,a,l,c,h,f);for(let d=0;d!==8;d++){let p=n[d];t.pointToWorld(p,p)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,s=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,f=(this.lowerBound.z-n.z)*o,d=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(f,d)),m=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(f,d));return!(m<0||p>m)}},Nm=new C,Lm=[new C,new C,new C,new C,new C,new C,new C,new C],jc=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:s}=e;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(t,e,n){let{index:s}=t,{index:r}=e;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Qc=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let s=n[t].indexOf(e);return s!==-1&&n[t].splice(s,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,t)}return this}},fn=class i{constructor(t,e,n,s){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=t,this.y=e,this.z=n,this.w=s}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new C),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=yb,s=vb;t.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+s*c-r*l,e.y=s*h+o*l+r*a-n*c,e.z=r*h+o*c+n*l-s*a,e.w=o*h-n*a-s*l-r*c,e}inverse(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+s*s+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new C);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*s,f=c*s+l*n-o*r,d=c*r+o*s-a*n,p=-o*n-a*s-l*r;return e.x=h*c+p*-o+f*-l-d*-a,e.y=f*c+p*-a+d*-o-h*-l,e.z=d*c+p*-l+h*-a-f*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,s,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){let f=o*o,d=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*d-2*p),s=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*f-2*p)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=s,t.x=r}setFromEuler(t,e,n,s){s===void 0&&(s="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):s==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,f=t.w,d,p,m,y,g;return p=s*l+r*c+o*h+a*f,p<0&&(p=-p,l=-l,c=-c,h=-h,f=-f),1-p>1e-6?(d=Math.acos(p),m=Math.sin(d),y=Math.sin((1-e)*d)/m,g=Math.sin(e*d)/m):(y=1-e,g=e),n.x=y*s+g*l,n.y=y*r+g*c,n.z=y*o+g*h,n.w=y*a+g*f,n}integrate(t,e,n,s){s===void 0&&(s=new i);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,f=this.w,d=e*.5;return s.x+=d*(r*f+o*h-a*c),s.y+=d*(o*f+a*l-r*h),s.z+=d*(a*f+r*c-o*l),s.w+=d*(-r*l-o*c-a*h),s}},yb=new C,vb=new C,_b={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ht=class i{constructor(t){t===void 0&&(t={}),this.id=i.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ht.idCounter=0;Ht.types=_b;var Ce=class i{constructor(t){t===void 0&&(t={}),this.position=new C,this.quaternion=new fn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return i.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return i.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),n.vsub(t,s),e.conjugate(Fm),Fm.vmult(s,s),s}static pointToWorldFrame(t,e,n,s){return s===void 0&&(s=new C),e.vmult(n,s),s.vadd(t,s),s}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new C),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),e.w*=-1,e.vmult(n,s),e.w*=-1,s}},Fm=new fn,od=class i extends Ht{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=t;super({type:Ht.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let s=new C;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],s),s.normalize();let h=!1;for(let f=0;f!==n.length;f++)if(n[f].almostEquals(s)||n[f].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let s=0;s<this.faces[t].length;s++)if(!this.vertices[this.faces[t][s]])throw new Error(`Vertex ${this.faces[t][s]} not found!`);let e=this.faceNormals[t]||new C;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[t].length;s++)console.warn(`.vertices[${this.faces[t][s]}] = Vec3(${this.vertices[this.faces[t][s]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,e)}static computeNormal(t,e,n,s){let r=new C,o=new C;e.vsub(t,o),n.vsub(e,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(t,e,n,s,r,o,a,l,c){let h=new C,f=-1,d=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),r.vmult(h,h);let y=h.dot(o);y>d&&(d=y,f=m)}let p=[];for(let m=0;m<n.faces[f].length;m++){let y=n.vertices[n.faces[f][m]],g=new C;g.copy(y),r.vmult(g,g),s.vadd(g,g),p.push(g)}f>=0&&this.clipFaceAgainstHull(o,t,e,p,a,l,c)}findSeparatingAxis(t,e,n,s,r,o,a,l){let c=new C,h=new C,f=new C,d=new C,p=new C,m=new C,y=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let x=0;x!==g.uniqueAxes.length;x++){n.vmult(g.uniqueAxes[x],c);let v=g.testSepAxis(c,t,e,n,s,r);if(v===!1)return!1;v<y&&(y=v,o.copy(c))}else{let x=a?a.length:g.faces.length;for(let v=0;v<x;v++){let w=a?a[v]:v;c.copy(g.faceNormals[w]),n.vmult(c,c);let b=g.testSepAxis(c,t,e,n,s,r);if(b===!1)return!1;b<y&&(y=b,o.copy(c))}}if(t.uniqueAxes)for(let x=0;x!==t.uniqueAxes.length;x++){r.vmult(t.uniqueAxes[x],h);let v=g.testSepAxis(h,t,e,n,s,r);if(v===!1)return!1;v<y&&(y=v,o.copy(h))}else{let x=l?l.length:t.faces.length;for(let v=0;v<x;v++){let w=l?l[v]:v;h.copy(t.faceNormals[w]),r.vmult(h,h);let b=g.testSepAxis(h,t,e,n,s,r);if(b===!1)return!1;b<y&&(y=b,o.copy(h))}}for(let x=0;x!==g.uniqueEdges.length;x++){n.vmult(g.uniqueEdges[x],d);for(let v=0;v!==t.uniqueEdges.length;v++)if(r.vmult(t.uniqueEdges[v],p),d.cross(p,m),!m.almostZero()){m.normalize();let w=g.testSepAxis(m,t,e,n,s,r);if(w===!1)return!1;w<y&&(y=w,o.copy(m))}}return s.vsub(e,f),f.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,s,r,o){let a=this;i.project(a,t,n,s,td),i.project(e,t,r,o,ed);let l=td[0],c=td[1],h=ed[0],f=ed[1];if(l<f||h<c)return!1;let d=l-f,p=h-c;return d<p?d:p}calculateLocalInertia(t,e){let n=new C,s=new C;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],s=this.vertices[e[0]];return-n.dot(s)}clipFaceAgainstHull(t,e,n,s,r,o,a){let l=new C,c=new C,h=new C,f=new C,d=new C,p=new C,m=new C,y=new C,g=this,x=[],v=s,w=x,b=-1,T=Number.MAX_VALUE;for(let P=0;P<g.faces.length;P++){l.copy(g.faceNormals[P]),n.vmult(l,l);let B=l.dot(t);B<T&&(T=B,b=P)}if(b<0)return;let S=g.faces[b];S.connectedFaces=[];for(let P=0;P<g.faces.length;P++)for(let B=0;B<g.faces[P].length;B++)S.indexOf(g.faces[P][B])!==-1&&P!==b&&S.connectedFaces.indexOf(P)===-1&&S.connectedFaces.push(P);let M=S.length;for(let P=0;P<M;P++){let B=g.vertices[S[P]],k=g.vertices[S[(P+1)%M]];B.vsub(k,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),f.copy(this.faceNormals[b]),n.vmult(f,f),e.vadd(f,f),h.cross(f,d),d.negate(d),p.copy(B),n.vmult(p,p),e.vadd(p,p);let O=S.connectedFaces[P];m.copy(this.faceNormals[O]);let I=this.getPlaneConstantOfFace(O);y.copy(m),n.vmult(y,y);let U=I-y.dot(e);for(this.clipFaceAgainstPlane(v,w,y,U);v.length;)v.shift();for(;w.length;)v.push(w.shift())}m.copy(this.faceNormals[b]);let E=this.getPlaneConstantOfFace(b);y.copy(m),n.vmult(y,y);let L=E-y.dot(e);for(let P=0;P<v.length;P++){let B=y.dot(v[P])+L;if(B<=r&&(console.log(`clamped: depth=${B} to minDist=${r}`),B=r),B<=o){let k=v[P];if(B<=1e-6){let O={point:k,normal:y,depth:B};a.push(O)}}}}clipFaceAgainstPlane(t,e,n,s){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+s;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+s,r<0)if(o<0){let f=new C;f.copy(c),e.push(f)}else{let f=new C;l.lerp(c,r/(r-o),f),e.push(f)}else if(o<0){let f=new C;l.lerp(c,r/(r-o),f),e.push(f),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new C);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],s[r]),t.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new C);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let s=e[n].lengthSquared();s>t&&(t=s)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,s){let r=this.vertices,o,a,l,c,h,f,d=new C;for(let p=0;p<r.length;p++){d.copy(r[p]),e.vmult(d,d),t.vadd(d,d);let m=d;(o===void 0||m.x<o)&&(o=m.x),(c===void 0||m.x>c)&&(c=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(l===void 0||m.z<l)&&(l=m.z),(f===void 0||m.z>f)&&(f=m.z)}n.set(o,a,l),s.set(c,h,f)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new C);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,s=this.vertices;if(e){for(let r=0;r<n;r++){let o=s[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=s[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new C;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=s[a],c=e[n[a][0]],h=new C;t.vsub(c,h);let f=l.dot(h),d=new C;o.vsub(c,d);let p=l.dot(d);if(f<0&&p>0||f>0&&p<0)return!1}return r?1:-1}static project(t,e,n,s,r){let o=t.vertices.length,a=bb,l=0,c=0,h=wb,f=t.vertices;h.setZero(),Ce.vectorToLocalFrame(n,s,e,a),Ce.pointToLocalFrame(n,s,h,h);let d=h.dot(a);c=l=f[0].dot(a);for(let p=1;p<o;p++){let m=f[p].dot(a);m>l&&(l=m),m<c&&(c=m)}if(c-=d,l-=d,c>l){let p=c;c=l,l=p}r[0]=l,r[1]=c}},td=[],ed=[],Mb=new C,bb=new C,wb=new C,Tn=class i extends Ht{constructor(t){super({type:Ht.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,s=C,r=[new s(-t,-e,-n),new s(t,-e,-n),new s(t,e,-n),new s(-t,e,-n),new s(-t,-e,n),new s(t,-e,n),new s(t,e,n),new s(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new od({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new C),i.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let s=t;n.x=1/12*e*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*e*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*e*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(t,e){let n=t,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)vs.set(r[o][0],r[o][1],r[o][2]),e.vmult(vs,vs),t.vadd(vs,vs),n(vs.x,vs.y,vs.z)}calculateWorldAABB(t,e,n,s){let r=this.halfExtents;bi[0].set(r.x,r.y,r.z),bi[1].set(-r.x,r.y,r.z),bi[2].set(-r.x,-r.y,r.z),bi[3].set(-r.x,-r.y,-r.z),bi[4].set(r.x,-r.y,-r.z),bi[5].set(r.x,r.y,-r.z),bi[6].set(-r.x,r.y,-r.z),bi[7].set(r.x,-r.y,r.z);let o=bi[0];e.vmult(o,o),t.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=bi[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,f=l.z;c>s.x&&(s.x=c),h>s.y&&(s.y=h),f>s.z&&(s.z=f),c<n.x&&(n.x=c),h<n.y&&(n.y=h),f<n.z&&(n.z=f)}}},vs=new C,bi=[new C,new C,new C,new C,new C,new C,new C,new C],gd={DYNAMIC:1,STATIC:2,KINEMATIC:4},xd={AWAKE:0,SLEEPY:1,SLEEPING:2},te=class i extends Qc{constructor(t){t===void 0&&(t={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new C,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new C,this.previousPosition=new C,this.interpolatedPosition=new C,this.initPosition=new C,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new C,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new C,this.force=new C;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?i.STATIC:i.DYNAMIC,typeof t.type==typeof i.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new C,this.quaternion=new fn,this.initQuaternion=new fn,this.previousQuaternion=new fn,this.interpolatedQuaternion=new fn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new C,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new C,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new C,this.invInertia=new C,this.invInertiaWorld=new _s,this.invMassSolve=0,this.invInertiaSolve=new C,this.invInertiaWorldSolve=new _s,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new C(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new C(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Hn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new C,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,t===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;e===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(i.sleepyEvent)):e===i.SLEEPY&&n>s?this.wakeUp():e===i.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new C),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new C),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}addShape(t,e,n){let s=new C,r=new fn;return e&&s.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,s=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,s=t.length,r=Eb,o=Sb,a=this.quaternion,l=this.aabb,c=Tb;for(let h=0;h!==s;h++){let f=t[h];a.vmult(e[h],r),r.vadd(this.position,r),a.mult(n[h],o),f.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=Ab,s=Rb;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(e,n),n.mmult(s,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=Pb;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=Ib,s=Nb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyForce(n,s)}applyTorque(t){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=e,s=Lb;s.copy(t),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=Fb;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=Bb,s=Db;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyImpulse(n,s)}updateMassProperties(){let t=Ub;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Tn.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new C;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,f=this.invInertiaWorld,d=this.linearFactor,p=h*t;s.x+=a.x*p*d.x,s.y+=a.y*p*d.y,s.z+=a.z*p*d.z;let m=f.elements,y=this.angularFactor,g=l.x*y.x,x=l.y*y.y,v=l.z*y.z;r.x+=t*(m[0]*g+m[1]*x+m[2]*v),r.y+=t*(m[3]*g+m[4]*x+m[5]*v),r.z+=t*(m[6]*g+m[7]*x+m[8]*v),o.x+=s.x*t,o.y+=s.y*t,o.z+=s.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};te.idCounter=0;te.COLLIDE_EVENT_NAME="collide";te.DYNAMIC=gd.DYNAMIC;te.STATIC=gd.STATIC;te.KINEMATIC=gd.KINEMATIC;te.AWAKE=xd.AWAKE;te.SLEEPY=xd.SLEEPY;te.SLEEPING=xd.SLEEPING;te.wakeupEvent={type:"wakeup"};te.sleepyEvent={type:"sleepy"};te.sleepEvent={type:"sleep"};var Eb=new C,Sb=new fn,Tb=new Hn,Ab=new _s,Rb=new _s,Cb=new _s,Pb=new C,Ib=new C,Nb=new C,Lb=new C,Fb=new C,Bb=new C,Db=new C,Ub=new C,th=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&te.STATIC)!==0||t.sleepState===te.SLEEPING)&&((e.type&te.STATIC)!==0||e.sleepState===te.SLEEPING))}intersectionTest(t,e,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,s):this.doBoundingSphereBroadphase(t,e,n,s)}doBoundingSphereBroadphase(t,e,n,s){let r=Ob;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),s.push(e))}doBoundingBoxBroadphase(t,e,n,s){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),s.push(e))}makePairsUnique(t,e){let n=zb,s=kb,r=Hb,o=t.length;for(let a=0;a!==o;a++)s[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=s[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(s[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new C;t.position.vsub(e.position,n);let s=t.shapes[0],r=e.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Ob=new C;new C;new fn;new C;var zb={keys:[]},kb=[],Hb=[];new C;var hR=new C;new C;var ad=class extends th{constructor(){super()}collisionPairs(t,e,n){let s=t.bodies,r=s.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let s=0;s<t.bodies.length;s++){let r=t.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Xr=class{constructor(){this.rayFromWorld=new C,this.rayToWorld=new C,this.hitNormalWorld=new C,this.hitPointWorld=new C,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,s,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},Xm,Ym,Zm,$m,Jm,Km,jm,yd={CLOSEST:1,ANY:2,ALL:4};Xm=Ht.types.SPHERE;Ym=Ht.types.PLANE;Zm=Ht.types.BOX;$m=Ht.types.CYLINDER;Jm=Ht.types.CONVEXPOLYHEDRON;Km=Ht.types.HEIGHTFIELD;jm=Ht.types.TRIMESH;var Zn=class i{get[Xm](){return this._intersectSphere}get[Ym](){return this._intersectPlane}get[Zm](){return this._intersectBox}get[$m](){return this._intersectConvex}get[Jm](){return this._intersectConvex}get[Km](){return this._intersectHeightfield}get[jm](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new C),e===void 0&&(e=new C),this.from=t.clone(),this.to=e.clone(),this.direction=new C,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new Xr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||i.ANY,this.result=e.result||new Xr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Bm),nd.length=0,t.broadphase.aabbQuery(t,Bm,nd),this.intersectBodies(nd),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=Vb,r=Gb;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],s),s.vadd(t.position,s),this.intersectShape(l,r,s,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,s=t.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,s){let r=this.from;if(rw(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,s,t)}_intersectBox(t,e,n,s,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,s,r)}_intersectPlane(t,e,n,s,r){let o=this.from,a=this.to,l=this.direction,c=new C(0,0,1);e.vmult(c,c);let h=new C;o.vsub(n,h);let f=h.dot(c);a.vsub(n,h);let d=h.dot(c);if(f*d>0||o.distanceTo(a)<f)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let m=new C,y=new C,g=new C;o.vsub(n,m);let x=-c.dot(m)/p;l.scale(x,y),o.vadd(y,g),this.reportIntersection(c,g,r,s,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,s=this.to,r=this.from;e.x=Math.min(s.x,r.x),e.y=Math.min(s.y,r.y),e.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(t,e,n,s,r){t.data,t.elementSize;let o=Wb;o.from.copy(this.from),o.to.copy(this.to),Ce.pointToLocalFrame(n,e,o.from,o.from),Ce.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=qb,l,c,h,f;l=c=0,h=f=t.data.length-1;let d=new Hn;o.getAABB(d),t.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(d.upperBound.x,d.upperBound.y,a,!0),h=Math.min(h,a[0]+1),f=Math.min(f,a[1]+1);for(let p=l;p<h;p++)for(let m=c;m<f;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(p,m,d),!!d.overlapsRay(o)){if(t.getConvexTrianglePillar(p,m,!1),Ce.pointToWorldFrame(n,e,t.pillarOffset,Yc),this._intersectConvex(t.pillarConvex,e,Yc,s,r,Dm),this.result.shouldStop)return;t.getConvexTrianglePillar(p,m,!0),Ce.pointToWorldFrame(n,e,t.pillarOffset,Yc),this._intersectConvex(t.pillarConvex,e,Yc,s,r,Dm)}}}_intersectSphere(t,e,n,s,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),f=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,d=h**2-4*c*f,p=Xb,m=Yb;if(!(d<0))if(d===0)o.lerp(a,d,p),p.vsub(n,m),m.normalize(),this.reportIntersection(m,p,r,s,-1);else{let y=(-h-Math.sqrt(d))/(2*c),g=(-h+Math.sqrt(d))/(2*c);if(y>=0&&y<=1&&(o.lerp(a,y,p),p.vsub(n,m),m.normalize(),this.reportIntersection(m,p,r,s,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,p),p.vsub(n,m),m.normalize(),this.reportIntersection(m,p,r,s,-1))}}_intersectConvex(t,e,n,s,r,o){let a=Zb,l=Um,c=o&&o.faceList||null,h=t.faces,f=t.vertices,d=t.faceNormals,p=this.direction,m=this.from,y=this.to,g=m.distanceTo(y),x=c?c.length:h.length,v=this.result;for(let w=0;!v.shouldStop&&w<x;w++){let b=c?c[w]:w,T=h[b],S=d[b],M=e,E=n;l.copy(f[T[0]]),M.vmult(l,l),l.vadd(E,l),l.vsub(m,l),M.vmult(S,a);let L=p.dot(a);if(Math.abs(L)<this.precision)continue;let P=a.dot(l)/L;if(!(P<0)){p.scale(P,Pn),Pn.vadd(m,Pn),ai.copy(f[T[0]]),M.vmult(ai,ai),E.vadd(ai,ai);for(let B=1;!v.shouldStop&&B<T.length-1;B++){wi.copy(f[T[B]]),Ei.copy(f[T[B+1]]),M.vmult(wi,wi),M.vmult(Ei,Ei),E.vadd(wi,wi),E.vadd(Ei,Ei);let k=Pn.distanceTo(m);!(i.pointInTriangle(Pn,ai,wi,Ei)||i.pointInTriangle(Pn,wi,ai,Ei))||k>g||this.reportIntersection(a,Pn,r,s,b)}}}}_intersectTrimesh(t,e,n,s,r,o){let a=Kb,l=iw,c=sw,h=Um,f=jb,d=Qb,p=tw,m=nw,y=ew,g=t.indices;t.vertices;let x=this.from,v=this.to,w=this.direction;c.position.copy(n),c.quaternion.copy(e),Ce.vectorToLocalFrame(n,e,w,f),Ce.pointToLocalFrame(n,e,x,d),Ce.pointToLocalFrame(n,e,v,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,d.x*=t.scale.x,d.y*=t.scale.y,d.z*=t.scale.z,p.vsub(d,f),f.normalize();let b=d.distanceSquared(p);t.tree.rayQuery(this,c,l);for(let T=0,S=l.length;!this.result.shouldStop&&T!==S;T++){let M=l[T];t.getNormal(M,a),t.getVertex(g[M*3],ai),ai.vsub(d,h);let E=f.dot(a),L=a.dot(h)/E;if(L<0)continue;f.scale(L,Pn),Pn.vadd(d,Pn),t.getVertex(g[M*3+1],wi),t.getVertex(g[M*3+2],Ei);let P=Pn.distanceSquared(d);!(i.pointInTriangle(Pn,wi,ai,Ei)||i.pointInTriangle(Pn,ai,wi,Ei))||P>b||(Ce.vectorToWorldFrame(e,a,y),Ce.pointToWorldFrame(n,e,Pn,m),this.reportIntersection(y,m,r,s,M))}l.length=0}reportIntersection(t,e,n,s,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(o,a,t,e,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,s){s.vsub(e,$s),n.vsub(e,da),t.vsub(e,id);let r=$s.dot($s),o=$s.dot(da),a=$s.dot(id),l=da.dot(da),c=da.dot(id),h,f;return(h=l*a-o*c)>=0&&(f=r*c-o*a)>=0&&h+f<r*l-o*o}};Zn.CLOSEST=yd.CLOSEST;Zn.ANY=yd.ANY;Zn.ALL=yd.ALL;var Bm=new Hn,nd=[],da=new C,id=new C,Vb=new C,Gb=new fn,Pn=new C,ai=new C,wi=new C,Ei=new C;new C;new Xr;var Dm={faceList:[0]},Yc=new C,Wb=new Zn,qb=[],Xb=new C,Yb=new C,Zb=new C,$b=new C,Jb=new C,Um=new C,Kb=new C,jb=new C,Qb=new C,tw=new C,ew=new C,nw=new C;new Hn;var iw=[],sw=new Ce,$s=new C,Zc=new C;function rw(i,t,e){e.vsub(i,$s);let n=$s.dot(t);return t.scale(n,Zc),Zc.vadd(i,Zc),e.distanceTo(Zc)}var Yr=class i extends th{static checkBounds(t,e,n){let s,r;n===0?(s=t.position.x,r=e.position.x):n===1?(s=t.position.y,r=e.position.y):n===2&&(s=t.position.z,r=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=s+o;return r-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let s=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)t[r+1]=t[r];t[r+1]=s}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let s=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)t[r+1]=t[r];t[r+1]=s}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let s=t[e],r;for(r=e-1;r>=0&&!(t[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)t[r+1]=t[r];t[r+1]=s}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let s=e.indexOf(n.body);s!==-1&&e.splice(s,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let s=this.axisList,r=s.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=s[a];for(l=a+1;l<r;l++){let h=s[l];if(this.needBroadphaseCollision(c,h)){if(!i.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let s=0;s!==n;s++){let r=t[s];r.aabbNeedsUpdate&&r.updateAABB()}e===0?i.insertionSortX(t):e===1?i.insertionSortY(t):e===2&&i.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,s=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let m=a[p],y=m.position.x;t+=y,e+=y*y;let g=m.position.y;n+=g,s+=g*g;let x=m.position.z;r+=x,o+=x*x}let h=e-t*t*c,f=s-n*n*c,d=o-r*r*c;h>f?h>d?this.axisIndex=0:this.axisIndex=2:f>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let s=this.axisIndex,r="x";s===1&&(r="y"),s===2&&(r="z");let o=this.axisList;e.lowerBound[r],e.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},eh=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},ld=class i{constructor(t,e,n){n===void 0&&(n={}),n=eh.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};ld.idCounter=0;var nh=class{constructor(){this.spatial=new C,this.rotational=new C}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},ga=class i{constructor(t,e,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new nh,this.jacobianElementB=new nh,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let s=e,r=t,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(t,e,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-s*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,h=s.invMassSolve;return r.scale(c,Om),a.scale(h,zm),n.invInertiaWorldSolve.vmult(o,km),s.invInertiaWorldSolve.vmult(l,Hm),t.multiplyVectors(Om,km)+e.multiplyVectors(zm,Hm)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,$c),c+=$c.dot(t.rotational),l.vmult(e.rotational,$c),c+=$c.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=ow;s.vlambda.addScaledVector(s.invMassSolve*t,e.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(e.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};ga.idCounter=0;var Om=new C,zm=new C,km=new C,Hm=new C,$c=new C,ow=new C,cd=class extends ga{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new C,this.rj=new C,this.ni=new C}computeB(t){let e=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=aw,c=lw,h=s.velocity,f=s.angularVelocity;s.force,s.torque;let d=r.velocity,p=r.angularVelocity;r.force,r.torque;let m=cw,y=this.jacobianElementA,g=this.jacobianElementB,x=this.ni;o.cross(x,l),a.cross(x,c),x.negate(y.spatial),l.negate(y.rotational),g.spatial.copy(x),g.rotational.copy(c),m.copy(r.position),m.vadd(a,m),m.vsub(s.position,m),m.vsub(o,m);let v=x.dot(m),w=this.restitution+1,b=w*d.dot(x)-w*h.dot(x)+p.dot(c)-f.dot(l),T=this.computeGiMf();return-v*e-b*n-t*T}getImpactVelocityAlongNormal(){let t=hw,e=uw,n=dw,s=fw,r=pw;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(s,e),t.vsub(e,r),this.ni.dot(r)}},aw=new C,lw=new C,cw=new C,hw=new C,uw=new C,dw=new C,fw=new C,pw=new C;var uR=new C,dR=new C;var fR=new C,pR=new C;new C;new C;var mR=new C,gR=new C;var xR=new C,yR=new C,ih=class extends ga{constructor(t,e,n){super(t,e,-n,n),this.ri=new C,this.rj=new C,this.t=new C}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=mw,o=gw,a=this.t;n.cross(a,r),s.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),f=this.computeGiMf();return-h*e-t*f}},mw=new C,gw=new C,li=class i{constructor(t,e,n){n=eh.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};li.idCounter=0;var ci=class i{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=i.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};ci.idCounter=0;var vR=new C,_R=new C,MR=new C,bR=new C,wR=new C,ER=new C,SR=new C,TR=new C,AR=new C,RR=new C,CR=new C;var PR=new C,IR=new C;new C;new C;new C;var NR=new C,LR=new C,FR=new C;new Zn;new C;var BR=new C,DR=new C,UR=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],OR=new C;var zR=new C,kR=new C,HR=new C;var VR=new C,GR=new C,WR=new C,qR=new C;var XR=new C,YR=new C,ZR=new C;var $R=new C,JR=new C;var KR=new C,jR=new C,QR=new C,tC=new C,eC=new C,nC=new C,iC=new C;var Zr=class extends Ht{constructor(){super({type:Ht.types.PLANE}),this.worldNormal=new C,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new C),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,s){Xi.set(0,0,1),e.vmult(Xi,Xi);let r=Number.MAX_VALUE;n.set(-r,-r,-r),s.set(r,r,r),Xi.x===1?s.x=t.x:Xi.x===-1&&(n.x=t.x),Xi.y===1?s.y=t.y:Xi.y===-1&&(n.y=t.y),Xi.z===1?s.z=t.z:Xi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Xi=new C;var sC=new C,rC=new C,oC=new C,aC=new C,lC=new C,cC=new C,hC=new C,uC=new C,dC=new C;var fC=new C,pC=new Hn;var mC=new C,gC=new Hn,xC=new C,yC=new C,vC=new C,_C=new C,MC=new C,bC=new C,wC=new C,EC=new Hn,SC=new C,TC=new Ce,AC=new Hn,hd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},ud=class extends hd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,f,d,p,m,y,g;if(a!==0)for(let b=0;b!==c;b++)l[b].updateSolveMassProperties();let x=yw,v=vw,w=xw;x.length=a,v.length=a,w.length=a;for(let b=0;b!==a;b++){let T=o[b];w[b]=0,v[b]=T.computeB(h),x[b]=1/T.computeC()}if(a!==0){for(let S=0;S!==c;S++){let M=l[S],E=M.vlambda,L=M.wlambda;E.set(0,0,0),L.set(0,0,0)}for(n=0;n!==s;n++){m=0;for(let S=0;S!==a;S++){let M=o[S];f=v[S],d=x[S],g=w[S],y=M.computeGWlambda(),p=d*(f-y-M.eps*g),g+p<M.minForce?p=M.minForce-g:g+p>M.maxForce&&(p=M.maxForce-g),w[S]+=p,m+=p>0?p:-p,M.addToWlambda(p)}if(m*m<r)break}for(let S=0;S!==c;S++){let M=l[S],E=M.velocity,L=M.angularVelocity;M.vlambda.vmul(M.linearFactor,M.vlambda),E.vadd(M.vlambda,E),M.wlambda.vmul(M.angularFactor,M.wlambda),L.vadd(M.wlambda,L)}let b=o.length,T=1/h;for(;b--;)o[b].multiplier=w[b]*T}return n}},xw=[],yw=[],vw=[];var RC=te.STATIC;var dd=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},fd=class extends dd{constructor(){super(...arguments),this.type=C}constructObject(){return new C}},Oe={sphereSphere:Ht.types.SPHERE,spherePlane:Ht.types.SPHERE|Ht.types.PLANE,boxBox:Ht.types.BOX|Ht.types.BOX,sphereBox:Ht.types.SPHERE|Ht.types.BOX,planeBox:Ht.types.PLANE|Ht.types.BOX,convexConvex:Ht.types.CONVEXPOLYHEDRON,sphereConvex:Ht.types.SPHERE|Ht.types.CONVEXPOLYHEDRON,planeConvex:Ht.types.PLANE|Ht.types.CONVEXPOLYHEDRON,boxConvex:Ht.types.BOX|Ht.types.CONVEXPOLYHEDRON,sphereHeightfield:Ht.types.SPHERE|Ht.types.HEIGHTFIELD,boxHeightfield:Ht.types.BOX|Ht.types.HEIGHTFIELD,convexHeightfield:Ht.types.CONVEXPOLYHEDRON|Ht.types.HEIGHTFIELD,sphereParticle:Ht.types.PARTICLE|Ht.types.SPHERE,planeParticle:Ht.types.PLANE|Ht.types.PARTICLE,boxParticle:Ht.types.BOX|Ht.types.PARTICLE,convexParticle:Ht.types.PARTICLE|Ht.types.CONVEXPOLYHEDRON,cylinderCylinder:Ht.types.CYLINDER,sphereCylinder:Ht.types.SPHERE|Ht.types.CYLINDER,planeCylinder:Ht.types.PLANE|Ht.types.CYLINDER,boxCylinder:Ht.types.BOX|Ht.types.CYLINDER,convexCylinder:Ht.types.CONVEXPOLYHEDRON|Ht.types.CYLINDER,heightfieldCylinder:Ht.types.HEIGHTFIELD|Ht.types.CYLINDER,particleCylinder:Ht.types.PARTICLE|Ht.types.CYLINDER,sphereTrimesh:Ht.types.SPHERE|Ht.types.TRIMESH,planeTrimesh:Ht.types.PLANE|Ht.types.TRIMESH},pd=class{get[Oe.sphereSphere](){return this.sphereSphere}get[Oe.spherePlane](){return this.spherePlane}get[Oe.boxBox](){return this.boxBox}get[Oe.sphereBox](){return this.sphereBox}get[Oe.planeBox](){return this.planeBox}get[Oe.convexConvex](){return this.convexConvex}get[Oe.sphereConvex](){return this.sphereConvex}get[Oe.planeConvex](){return this.planeConvex}get[Oe.boxConvex](){return this.boxConvex}get[Oe.sphereHeightfield](){return this.sphereHeightfield}get[Oe.boxHeightfield](){return this.boxHeightfield}get[Oe.convexHeightfield](){return this.convexHeightfield}get[Oe.sphereParticle](){return this.sphereParticle}get[Oe.planeParticle](){return this.planeParticle}get[Oe.boxParticle](){return this.boxParticle}get[Oe.convexParticle](){return this.convexParticle}get[Oe.cylinderCylinder](){return this.convexConvex}get[Oe.sphereCylinder](){return this.sphereConvex}get[Oe.planeCylinder](){return this.planeConvex}get[Oe.boxCylinder](){return this.boxConvex}get[Oe.convexCylinder](){return this.convexConvex}get[Oe.heightfieldCylinder](){return this.heightfieldCylinder}get[Oe.particleCylinder](){return this.particleCylinder}get[Oe.sphereTrimesh](){return this.sphereTrimesh}get[Oe.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new fd,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new cd(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=s.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(t,e){let n=t.bi,s=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,f=o.material||s.material;if(h&&f&&h.friction>=0&&f.friction>=0&&(c=h.friction*f.friction),c>0){let d=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+s.invMass;p>0&&(p=1/p);let m=this.frictionEquationPool,y=m.length?m.pop():new ih(n,s,d*p),g=m.length?m.pop():new ih(n,s,d*p);return y.bi=g.bi=n,y.bj=g.bj=s,y.minForce=g.minForce=-d*p,y.maxForce=g.maxForce=d*p,y.ri.copy(t.ri),y.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(y.t,g.t),y.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),y.enabled=g.enabled=t.enabled,e.push(y,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];Zs.setZero(),Wr.setZero(),qr.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Zs.vadd(e.ni,Zs),Wr.vadd(e.ri,Wr),qr.vadd(e.rj,qr)):(Zs.vsub(e.ni,Zs),Wr.vadd(e.rj,Wr),qr.vadd(e.ri,qr));let o=1/t;Wr.scale(o,n.ri),qr.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),Zs.normalize(),Zs.tangents(n.t,s.t)}getContacts(t,e,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let l=bw,c=ww,h=_w,f=Mw;for(let d=0,p=t.length;d!==p;d++){let m=t[d],y=e[d],g=null;m.material&&y.material&&(g=n.getContactMaterial(m.material,y.material)||null);let x=m.type&te.KINEMATIC&&y.type&te.STATIC||m.type&te.STATIC&&y.type&te.KINEMATIC||m.type&te.KINEMATIC&&y.type&te.KINEMATIC;for(let v=0;v<m.shapes.length;v++){m.quaternion.mult(m.shapeOrientations[v],l),m.quaternion.vmult(m.shapeOffsets[v],h),h.vadd(m.position,h);let w=m.shapes[v];for(let b=0;b<y.shapes.length;b++){y.quaternion.mult(y.shapeOrientations[b],c),y.quaternion.vmult(y.shapeOffsets[b],f),f.vadd(y.position,f);let T=y.shapes[b];if(!(w.collisionFilterMask&T.collisionFilterGroup&&T.collisionFilterMask&w.collisionFilterGroup)||h.distanceTo(f)>w.boundingSphereRadius+T.boundingSphereRadius)continue;let S=null;w.material&&T.material&&(S=n.getContactMaterial(w.material,T.material)||null),this.currentContactMaterial=S||g||n.defaultContactMaterial;let M=w.type|T.type,E=this[M];if(E){let L=!1;w.type<T.type?L=E.call(this,w,T,h,f,l,c,m,y,w,T,x):L=E.call(this,T,w,f,h,c,l,y,m,w,T,x),L&&x&&(n.shapeOverlapKeeper.set(w.id,T.id),n.bodyOverlapKeeper.set(m.id,y.id))}}}}}sphereSphere(t,e,n,s,r,o,a,l,c,h,f){if(f)return n.distanceSquared(s)<(t.radius+e.radius)**2;let d=this.createContactEquation(a,l,t,e,c,h);s.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(t.radius,d.ri),d.rj.scale(-e.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(a.position,d.ri),d.rj.vadd(s,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(t,e,n,s,r,o,a,l,c,h,f){let d=this.createContactEquation(a,l,t,e,c,h);if(d.ni.set(0,0,1),o.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(t.radius,d.ri),n.vsub(s,Jc),d.ni.scale(d.ni.dot(Jc),Vm),Jc.vsub(Vm,d.rj),-Jc.dot(d.ni)<=t.radius){if(f)return!0;let p=d.ri,m=d.rj;p.vadd(n,p),p.vsub(a.position,p),m.vadd(s,m),m.vsub(l.position,m),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,f)}sphereBox(t,e,n,s,r,o,a,l,c,h,f){let d=this.v3pool,p=$w;n.vsub(s,Kc),e.getSideNormals(p,o);let m=t.radius,y=!1,g=Kw,x=jw,v=Qw,w=null,b=0,T=0,S=0,M=null;for(let z=0,W=p.length;z!==W&&y===!1;z++){let et=Xw;et.copy(p[z]);let V=et.length();et.normalize();let $=Kc.dot(et);if($<V+m&&$>0){let Q=Yw,at=Zw;Q.copy(p[(z+1)%3]),at.copy(p[(z+2)%3]);let _t=Q.length(),tt=at.length();Q.normalize(),at.normalize();let ft=Kc.dot(Q),wt=Kc.dot(at);if(ft<_t&&ft>-_t&&wt<tt&&wt>-tt){let Bt=Math.abs($-V-m);if((M===null||Bt<M)&&(M=Bt,T=ft,S=wt,w=V,g.copy(et),x.copy(Q),v.copy(at),b++,f))return!0}}}if(b){y=!0;let z=this.createContactEquation(a,l,t,e,c,h);g.scale(-m,z.ri),z.ni.copy(g),z.ni.negate(z.ni),g.scale(w,g),x.scale(T,x),g.vadd(x,g),v.scale(S,v),g.vadd(v,z.rj),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),z.rj.vadd(s,z.rj),z.rj.vsub(l.position,z.rj),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}let E=d.get(),L=Jw;for(let z=0;z!==2&&!y;z++)for(let W=0;W!==2&&!y;W++)for(let et=0;et!==2&&!y;et++)if(E.set(0,0,0),z?E.vadd(p[0],E):E.vsub(p[0],E),W?E.vadd(p[1],E):E.vsub(p[1],E),et?E.vadd(p[2],E):E.vsub(p[2],E),s.vadd(E,L),L.vsub(n,L),L.lengthSquared()<m*m){if(f)return!0;y=!0;let V=this.createContactEquation(a,l,t,e,c,h);V.ri.copy(L),V.ri.normalize(),V.ni.copy(V.ri),V.ri.scale(m,V.ri),V.rj.copy(E),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),V.rj.vadd(s,V.rj),V.rj.vsub(l.position,V.rj),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}d.release(E),E=null;let P=d.get(),B=d.get(),k=d.get(),O=d.get(),I=d.get(),U=p.length;for(let z=0;z!==U&&!y;z++)for(let W=0;W!==U&&!y;W++)if(z%3!==W%3){p[W].cross(p[z],P),P.normalize(),p[z].vadd(p[W],B),k.copy(n),k.vsub(B,k),k.vsub(s,k);let et=k.dot(P);P.scale(et,O);let V=0;for(;V===z%3||V===W%3;)V++;I.copy(n),I.vsub(O,I),I.vsub(B,I),I.vsub(s,I);let $=Math.abs(et),Q=I.length();if($<p[V].length()&&Q<m){if(f)return!0;y=!0;let at=this.createContactEquation(a,l,t,e,c,h);B.vadd(O,at.rj),at.rj.copy(at.rj),I.negate(at.ni),at.ni.normalize(),at.ri.copy(at.rj),at.ri.vadd(s,at.ri),at.ri.vsub(n,at.ri),at.ri.normalize(),at.ri.scale(m,at.ri),at.ri.vadd(n,at.ri),at.ri.vsub(a.position,at.ri),at.rj.vadd(s,at.rj),at.rj.vsub(l.position,at.rj),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult)}}d.release(P,B,k,O,I)}planeBox(t,e,n,s,r,o,a,l,c,h,f){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,f)}convexConvex(t,e,n,s,r,o,a,l,c,h,f,d,p){let m=p1;if(!(n.distanceTo(s)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,s,o,m,d,p)){let y=[],g=m1;t.clipAgainstHull(n,r,e,s,o,m,-100,100,y);let x=0;for(let v=0;v!==y.length;v++){if(f)return!0;let w=this.createContactEquation(a,l,t,e,c,h),b=w.ri,T=w.rj;m.negate(w.ni),y[v].normal.negate(g),g.scale(y[v].depth,g),y[v].point.vadd(g,b),T.copy(y[v].point),b.vsub(n,b),T.vsub(s,T),b.vadd(n,b),b.vsub(a.position,b),T.vadd(s,T),T.vsub(l.position,T),this.result.push(w),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(w,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(t,e,n,s,r,o,a,l,c,h,f){let d=this.v3pool;n.vsub(s,t1);let p=e.faceNormals,m=e.faces,y=e.vertices,g=t.radius,x=!1;for(let v=0;v!==y.length;v++){let w=y[v],b=s1;o.vmult(w,b),s.vadd(b,b);let T=i1;if(b.vsub(n,T),T.lengthSquared()<g*g){if(f)return!0;x=!0;let S=this.createContactEquation(a,l,t,e,c,h);S.ri.copy(T),S.ri.normalize(),S.ni.copy(S.ri),S.ri.scale(g,S.ri),b.vsub(s,S.rj),S.ri.vadd(n,S.ri),S.ri.vsub(a.position,S.ri),S.rj.vadd(s,S.rj),S.rj.vsub(l.position,S.rj),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult);return}}for(let v=0,w=m.length;v!==w&&x===!1;v++){let b=p[v],T=m[v],S=r1;o.vmult(b,S);let M=o1;o.vmult(y[T[0]],M),M.vadd(s,M);let E=a1;S.scale(-g,E),n.vadd(E,E);let L=l1;E.vsub(M,L);let P=L.dot(S),B=c1;if(n.vsub(M,B),P<0&&B.dot(S)>0){let k=[];for(let O=0,I=T.length;O!==I;O++){let U=d.get();o.vmult(y[T[O]],U),s.vadd(U,U),k.push(U)}if(qw(k,S,n)){if(f)return!0;x=!0;let O=this.createContactEquation(a,l,t,e,c,h);S.scale(-g,O.ri),S.negate(O.ni);let I=d.get();S.scale(-P,I);let U=d.get();S.scale(-g,U),n.vsub(s,O.rj),O.rj.vadd(U,O.rj),O.rj.vadd(I,O.rj),O.rj.vadd(s,O.rj),O.rj.vsub(l.position,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),d.release(I),d.release(U),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult);for(let z=0,W=k.length;z!==W;z++)d.release(k[z]);return}else for(let O=0;O!==T.length;O++){let I=d.get(),U=d.get();o.vmult(y[T[(O+1)%T.length]],I),o.vmult(y[T[(O+2)%T.length]],U),s.vadd(I,I),s.vadd(U,U);let z=e1;U.vsub(I,z);let W=n1;z.unit(W);let et=d.get(),V=d.get();n.vsub(I,V);let $=V.dot(W);W.scale($,et),et.vadd(I,et);let Q=d.get();if(et.vsub(n,Q),$>0&&$*$<z.lengthSquared()&&Q.lengthSquared()<g*g){if(f)return!0;let at=this.createContactEquation(a,l,t,e,c,h);et.vsub(s,at.rj),et.vsub(n,at.ni),at.ni.normalize(),at.ni.scale(g,at.ri),at.rj.vadd(s,at.rj),at.rj.vsub(l.position,at.rj),at.ri.vadd(n,at.ri),at.ri.vsub(a.position,at.ri),this.result.push(at),this.createFrictionEquationsFromContact(at,this.frictionResult);for(let _t=0,tt=k.length;_t!==tt;_t++)d.release(k[_t]);d.release(I),d.release(U),d.release(et),d.release(Q),d.release(V);return}d.release(I),d.release(U),d.release(et),d.release(Q),d.release(V)}for(let O=0,I=k.length;O!==I;O++)d.release(k[O])}}}planeConvex(t,e,n,s,r,o,a,l,c,h,f){let d=h1,p=u1;p.set(0,0,1),r.vmult(p,p);let m=0,y=d1;for(let g=0;g!==e.vertices.length;g++)if(d.copy(e.vertices[g]),o.vmult(d,d),s.vadd(d,d),d.vsub(n,y),p.dot(y)<=0){if(f)return!0;let v=this.createContactEquation(a,l,t,e,c,h),w=f1;p.scale(p.dot(y),w),d.vsub(w,w),w.vsub(n,v.ri),v.ni.copy(p),d.vsub(s,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(s,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,f)}sphereHeightfield(t,e,n,s,r,o,a,l,c,h,f){let d=e.data,p=t.radius,m=e.elementSize,y=A1,g=T1;Ce.pointToLocalFrame(s,o,n,g);let x=Math.floor((g.x-p)/m)-1,v=Math.ceil((g.x+p)/m)+1,w=Math.floor((g.y-p)/m)-1,b=Math.ceil((g.y+p)/m)+1;if(v<0||b<0||x>d.length||w>d[0].length)return;x<0&&(x=0),v<0&&(v=0),w<0&&(w=0),b<0&&(b=0),x>=d.length&&(x=d.length-1),v>=d.length&&(v=d.length-1),b>=d[0].length&&(b=d[0].length-1),w>=d[0].length&&(w=d[0].length-1);let T=[];e.getRectMinMax(x,w,v,b,T);let S=T[0],M=T[1];if(g.z-p>M||g.z+p<S)return;let E=this.result;for(let L=x;L<v;L++)for(let P=w;P<b;P++){let B=E.length,k=!1;if(e.getConvexTrianglePillar(L,P,!1),Ce.pointToWorldFrame(s,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.sphereConvex(t,e.pillarConvex,n,y,r,o,a,l,t,e,f)),f&&k||(e.getConvexTrianglePillar(L,P,!0),Ce.pointToWorldFrame(s,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.sphereConvex(t,e.pillarConvex,n,y,r,o,a,l,t,e,f)),f&&k))return!0;if(E.length-B>2)return}}boxHeightfield(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,f)}convexHeightfield(t,e,n,s,r,o,a,l,c,h,f){let d=e.data,p=e.elementSize,m=t.boundingSphereRadius,y=E1,g=S1,x=w1;Ce.pointToLocalFrame(s,o,n,x);let v=Math.floor((x.x-m)/p)-1,w=Math.ceil((x.x+m)/p)+1,b=Math.floor((x.y-m)/p)-1,T=Math.ceil((x.y+m)/p)+1;if(w<0||T<0||v>d.length||b>d[0].length)return;v<0&&(v=0),w<0&&(w=0),b<0&&(b=0),T<0&&(T=0),v>=d.length&&(v=d.length-1),w>=d.length&&(w=d.length-1),T>=d[0].length&&(T=d[0].length-1),b>=d[0].length&&(b=d[0].length-1);let S=[];e.getRectMinMax(v,b,w,T,S);let M=S[0],E=S[1];if(!(x.z-m>E||x.z+m<M))for(let L=v;L<w;L++)for(let P=b;P<T;P++){let B=!1;if(e.getConvexTrianglePillar(L,P,!1),Ce.pointToWorldFrame(s,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.convexConvex(t,e.pillarConvex,n,y,r,o,a,l,null,null,f,g,null)),f&&B||(e.getConvexTrianglePillar(L,P,!0),Ce.pointToWorldFrame(s,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.convexConvex(t,e.pillarConvex,n,y,r,o,a,l,null,null,f,g,null)),f&&B))return!0}}sphereParticle(t,e,n,s,r,o,a,l,c,h,f){let d=v1;if(d.set(0,0,1),s.vsub(n,d),d.lengthSquared()<=t.radius*t.radius){if(f)return!0;let m=this.createContactEquation(l,a,e,t,c,h);d.normalize(),m.rj.copy(d),m.rj.scale(t.radius,m.rj),m.ni.copy(d),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,s,r,o,a,l,c,h,f){let d=g1;d.set(0,0,1),a.quaternion.vmult(d,d);let p=x1;if(s.vsub(a.position,p),d.dot(p)<=0){if(f)return!0;let y=this.createContactEquation(l,a,e,t,c,h);y.ni.copy(d),y.ni.negate(y.ni),y.ri.set(0,0,0);let g=y1;d.scale(d.dot(s),g),s.vsub(g,g),y.rj.copy(g),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,n,s,r,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,f)}convexParticle(t,e,n,s,r,o,a,l,c,h,f){let d=-1,p=M1,m=b1,y=null,g=_1;if(g.copy(s),g.vsub(n,g),r.conjugate(Gm),Gm.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let x=0,v=t.faces.length;x!==v;x++){let w=[t.worldVertices[t.faces[x][0]]],b=t.worldFaceNormals[x];s.vsub(w[0],Wm);let T=-b.dot(Wm);if(y===null||Math.abs(T)<Math.abs(y)){if(f)return!0;y=T,d=x,p.copy(b)}}if(d!==-1){let x=this.createContactEquation(l,a,e,t,c,h);p.scale(y,m),m.vadd(s,m),m.vsub(n,m),x.rj.copy(m),p.negate(x.ni),x.ri.set(0,0,0);let v=x.ri,w=x.rj;v.vadd(s,v),v.vsub(l.position,v),w.vadd(n,w),w.vsub(a.position,w),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,s,r,o,a,l,c,h,f){return this.convexHeightfield(e,t,s,n,o,r,l,a,c,h,f)}particleCylinder(t,e,n,s,r,o,a,l,c,h,f){return this.convexParticle(e,t,s,n,o,r,l,a,c,h,f)}sphereTrimesh(t,e,n,s,r,o,a,l,c,h,f){let d=Iw,p=Nw,m=Lw,y=Fw,g=Bw,x=Dw,v=kw,w=Pw,b=Rw,T=Hw;Ce.pointToLocalFrame(s,o,n,g);let S=t.radius;v.lowerBound.set(g.x-S,g.y-S,g.z-S),v.upperBound.set(g.x+S,g.y+S,g.z+S),e.getTrianglesInAABB(v,T);let M=Cw,E=t.radius*t.radius;for(let O=0;O<T.length;O++)for(let I=0;I<3;I++)if(e.getVertex(e.indices[T[O]*3+I],M),M.vsub(g,b),b.lengthSquared()<=E){if(w.copy(M),Ce.pointToWorldFrame(s,o,w,M),M.vsub(n,b),f)return!0;let U=this.createContactEquation(a,l,t,e,c,h);U.ni.copy(b),U.ni.normalize(),U.ri.copy(U.ni),U.ri.scale(t.radius,U.ri),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),U.rj.copy(M),U.rj.vsub(l.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}for(let O=0;O<T.length;O++)for(let I=0;I<3;I++){e.getVertex(e.indices[T[O]*3+I],d),e.getVertex(e.indices[T[O]*3+(I+1)%3],p),p.vsub(d,m),g.vsub(p,x);let U=x.dot(m);g.vsub(d,x);let z=x.dot(m);if(z>0&&U<0&&(g.vsub(d,x),y.copy(m),y.normalize(),z=x.dot(y),y.scale(z,x),x.vadd(d,x),x.distanceTo(g)<t.radius)){if(f)return!0;let et=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,et.ni),et.ni.normalize(),et.ni.scale(t.radius,et.ri),et.ri.vadd(n,et.ri),et.ri.vsub(a.position,et.ri),Ce.pointToWorldFrame(s,o,x,x),x.vsub(l.position,et.rj),Ce.vectorToWorldFrame(o,et.ni,et.ni),Ce.vectorToWorldFrame(o,et.ri,et.ri),this.result.push(et),this.createFrictionEquationsFromContact(et,this.frictionResult)}}let L=Uw,P=Ow,B=zw,k=Aw;for(let O=0,I=T.length;O!==I;O++){e.getTriangleVertices(T[O],L,P,B),e.getNormal(T[O],k),g.vsub(L,x);let U=x.dot(k);if(k.scale(U,x),g.vsub(x,x),U=x.distanceTo(g),Zn.pointInTriangle(x,L,P,B)&&U<t.radius){if(f)return!0;let z=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,z.ni),z.ni.normalize(),z.ni.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),Ce.pointToWorldFrame(s,o,x,x),x.vsub(l.position,z.rj),Ce.vectorToWorldFrame(o,z.ni,z.ni),Ce.vectorToWorldFrame(o,z.ri,z.ri),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}}T.length=0}planeTrimesh(t,e,n,s,r,o,a,l,c,h,f){let d=new C,p=Ew;p.set(0,0,1),r.vmult(p,p);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,d);let y=new C;y.copy(d),Ce.pointToWorldFrame(s,o,y,d);let g=Sw;if(d.vsub(n,g),p.dot(g)<=0){if(f)return!0;let v=this.createContactEquation(a,l,t,e,c,h);v.ni.copy(p);let w=Tw;p.scale(g.dot(p),w),d.vsub(w,w),v.ri.copy(w),v.ri.vsub(a.position,v.ri),v.rj.copy(d),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},Zs=new C,Wr=new C,qr=new C,_w=new C,Mw=new C,bw=new fn,ww=new fn,Ew=new C,Sw=new C,Tw=new C,Aw=new C,Rw=new C;new C;var Cw=new C,Pw=new C,Iw=new C,Nw=new C,Lw=new C,Fw=new C,Bw=new C,Dw=new C,Uw=new C,Ow=new C,zw=new C,kw=new Hn,Hw=[],Jc=new C,Vm=new C,Vw=new C,Gw=new C,Ww=new C;function qw(i,t,e){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=Vw;i[(r+1)%s].vsub(o,a);let l=Gw;a.cross(t,l);let c=Ww;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Kc=new C,Xw=new C,Yw=new C,Zw=new C,$w=[new C,new C,new C,new C,new C,new C],Jw=new C,Kw=new C,jw=new C,Qw=new C,t1=new C,e1=new C,n1=new C,i1=new C,s1=new C,r1=new C,o1=new C,a1=new C,l1=new C,c1=new C;new C;new C;var h1=new C,u1=new C,d1=new C,f1=new C,p1=new C,m1=new C,g1=new C,x1=new C,y1=new C,v1=new C,Gm=new fn,_1=new C;new C;var M1=new C,Wm=new C,b1=new C,w1=new C,E1=new C,S1=[0],T1=new C,A1=new C,sh=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>s[a];)a++;c=h===s[a],c||qm(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=s[l];for(;h>n[a];)a++;c=n[a]===h,c||qm(e,h)}}};function qm(i,t){i.push((t&4294901760)>>16,t&65535)}var sd=(i,t)=>i<t?`${i}-${t}`:`${t}-${i}`,md=class{constructor(){this.data={keys:[]}}get(t,e){let n=sd(t,e);return this.data[n]}set(t,e,n){let s=sd(t,e);this.get(t,e)||this.data.keys.push(s),this.data[s]=n}delete(t,e){let n=sd(t,e),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},$r=class extends Qc{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new C,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new C,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new ad,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new ud,this.constraints=[],this.narrowphase=new pd(this),this.collisionMatrix=new jc,this.collisionMatrixPrevious=new jc,this.bodyOverlapKeeper=new sh,this.shapeOverlapKeeper=new sh,this.contactmaterials=[],this.contactMaterialTable=new md,this.defaultMaterial=new ci("default"),this.defaultContactMaterial=new li(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Xr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,s){return n===void 0&&(n={}),n.mode=Zn.ALL,n.from=t,n.to=e,n.callback=s,rd.intersectWorld(this,n)}raycastAny(t,e,n,s){return n===void 0&&(n={}),n.mode=Zn.ANY,n.from=t,n.to=e,n.result=s,rd.intersectWorld(this,n)}raycastClosest(t,e,n,s){return n===void 0&&(n={}),n.mode=Zn.CLOSEST,n.from=t,n.to=e,n.result=s,rd.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof te&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,s=n.indexOf(t);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let s=e[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=nn.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let s=n-this.lastCallTime;this.step(t,s,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let s=nn.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(nn.now()-s>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=N1,s=L1,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,f=te.DYNAMIC,d=-1/0,p=this.constraints,m=I1;l.length();let y=l.x,g=l.y,x=l.z,v=0;for(c&&(d=nn.now()),v=0;v!==r;v++){let O=o[v];if(O.type===f){let I=O.force,U=O.mass;I.x+=U*y,I.y+=U*g,I.z+=U*x}}for(let O=0,I=this.subsystems.length;O!==I;O++)this.subsystems[O].update();c&&(d=nn.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(h.broadphase=nn.now()-d);let w=p.length;for(v=0;v!==w;v++){let O=p[v];if(!O.collideConnected)for(let I=n.length-1;I>=0;I-=1)(O.bodyA===n[I]&&O.bodyB===s[I]||O.bodyB===n[I]&&O.bodyA===s[I])&&(n.splice(I,1),s.splice(I,1))}this.collisionMatrixTick(),c&&(d=nn.now());let b=P1,T=e.length;for(v=0;v!==T;v++)b.push(e[v]);e.length=0;let S=this.frictionEquations.length;for(v=0;v!==S;v++)m.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,e,b,this.frictionEquations,m),c&&(h.narrowphase=nn.now()-d),c&&(d=nn.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let M=e.length;for(let O=0;O!==M;O++){let I=e[O],U=I.bi,z=I.bj,W=I.si,et=I.sj,V;if(U.material&&z.material?V=this.getContactMaterial(U.material,z.material)||this.defaultContactMaterial:V=this.defaultContactMaterial,V.friction,U.material&&z.material&&(U.material.friction>=0&&z.material.friction>=0&&U.material.friction*z.material.friction,U.material.restitution>=0&&z.material.restitution>=0&&(I.restitution=U.material.restitution*z.material.restitution)),a.addEquation(I),U.allowSleep&&U.type===te.DYNAMIC&&U.sleepState===te.SLEEPING&&z.sleepState===te.AWAKE&&z.type!==te.STATIC){let $=z.velocity.lengthSquared()+z.angularVelocity.lengthSquared(),Q=z.sleepSpeedLimit**2;$>=Q*2&&(U.wakeUpAfterNarrowphase=!0)}if(z.allowSleep&&z.type===te.DYNAMIC&&z.sleepState===te.SLEEPING&&U.sleepState===te.AWAKE&&U.type!==te.STATIC){let $=U.velocity.lengthSquared()+U.angularVelocity.lengthSquared(),Q=U.sleepSpeedLimit**2;$>=Q*2&&(z.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(U,z,!0),this.collisionMatrixPrevious.get(U,z)||(fa.body=z,fa.contact=I,U.dispatchEvent(fa),fa.body=U,z.dispatchEvent(fa)),this.bodyOverlapKeeper.set(U.id,z.id),this.shapeOverlapKeeper.set(W.id,et.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=nn.now()-d,d=nn.now()),v=0;v!==r;v++){let O=o[v];O.wakeUpAfterNarrowphase&&(O.wakeUp(),O.wakeUpAfterNarrowphase=!1)}for(w=p.length,v=0;v!==w;v++){let O=p[v];O.update();for(let I=0,U=O.equations.length;I!==U;I++){let z=O.equations[I];a.addEquation(z)}}a.solve(t,this),c&&(h.solve=nn.now()-d),a.removeAllEquations();let E=Math.pow;for(v=0;v!==r;v++){let O=o[v];if(O.type&f){let I=E(1-O.linearDamping,t),U=O.velocity;U.scale(I,U);let z=O.angularVelocity;if(z){let W=E(1-O.angularDamping,t);z.scale(W,z)}}}this.dispatchEvent(C1),c&&(d=nn.now());let P=this.stepnumber%(this.quatNormalizeSkip+1)===0,B=this.quatNormalizeFast;for(v=0;v!==r;v++)o[v].integrate(t,P,B);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=nn.now()-d),this.stepnumber+=1,this.dispatchEvent(R1);let k=!0;if(this.allowSleep)for(k=!1,v=0;v!==r;v++){let O=o[v];O.sleepTick(this.time),O.sleepState!==te.SLEEPING&&(k=!0)}this.hasActiveBodies=k}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Yi,Zi),t){for(let r=0,o=Yi.length;r<o;r+=2)pa.bodyA=this.getBodyById(Yi[r]),pa.bodyB=this.getBodyById(Yi[r+1]),this.dispatchEvent(pa);pa.bodyA=pa.bodyB=null}if(e){for(let r=0,o=Zi.length;r<o;r+=2)ma.bodyA=this.getBodyById(Zi[r]),ma.bodyB=this.getBodyById(Zi[r+1]),this.dispatchEvent(ma);ma.bodyA=ma.bodyB=null}Yi.length=Zi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(Yi,Zi),n){for(let r=0,o=Yi.length;r<o;r+=2){let a=this.getShapeById(Yi[r]),l=this.getShapeById(Yi[r+1]);$i.shapeA=a,$i.shapeB=l,a&&($i.bodyA=a.body),l&&($i.bodyB=l.body),this.dispatchEvent($i)}$i.bodyA=$i.bodyB=$i.shapeA=$i.shapeB=null}if(s){for(let r=0,o=Zi.length;r<o;r+=2){let a=this.getShapeById(Zi[r]),l=this.getShapeById(Zi[r+1]);Ji.shapeA=a,Ji.shapeB=l,a&&(Ji.bodyA=a.body),l&&(Ji.bodyB=l.body),this.dispatchEvent(Ji)}Ji.bodyA=Ji.bodyB=Ji.shapeA=Ji.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let s=t[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new Hn;var rd=new Zn,nn=globalThis.performance||{};if(!nn.now){let i=Date.now();nn.timing&&nn.timing.navigationStart&&(i=nn.timing.navigationStart),nn.now=()=>Date.now()-i}new C;var R1={type:"postStep"},C1={type:"preStep"},fa={type:te.COLLIDE_EVENT_NAME,body:null,contact:null},P1=[],I1=[],N1=[],L1=[],Yi=[],Zi=[],pa={type:"beginContact",bodyA:null,bodyB:null},ma={type:"endContact",bodyA:null,bodyB:null},$i={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Ji={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Ki=40,hi=3.05,Js=.2286,rh=.24,Ks=[{name:"Layup",d:1.6,a:-.5,pts:1},{name:"Free throw",d:4.6,a:0,pts:2},{name:"Left elbow",d:4.9,a:-.42,pts:2},{name:"Right elbow",d:4.9,a:.42,pts:2},{name:"Left wing three",d:6.9,a:-.75,pts:3},{name:"Top of the key three",d:7.1,a:0,pts:3},{name:"Right corner three",d:6.8,a:1.3,pts:3},{name:"Half court",d:14,a:.05,pts:5}],xa=(i,t,e)=>Math.max(t,Math.min(e,i));function vd(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new On(n);return s.colorSpace=Ee,s.anisotropy=4,s}function F1(){return vd(512,300,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#4a2a14"),n.addColorStop(1,"#2e1a0c"),i.fillStyle=n,i.fillRect(0,0,t,e);for(let s=0;s<400;s++)i.fillStyle=`rgba(0,0,0,${Math.random()*.12})`,i.fillRect(0,Math.random()*e,t,1);i.strokeStyle="#d9a64a",i.lineWidth=10,i.strokeRect(10,10,t-20,e-20),i.lineWidth=3,i.strokeRect(26,26,t-52,e-52),i.lineWidth=7,i.strokeRect(t/2-90,e-150,180,120),i.fillStyle="#d9a64a",i.font="italic 600 30px Georgia, serif",i.textAlign="center",i.fillText("Ex Libris",t/2,70)})}function B1(){return vd(1024,1024,(i,t,e)=>{i.clearRect(0,0,t,e);let n=t/16,s=o=>t/2+o*n,r=o=>1.6*n+o*n;i.strokeStyle="rgba(232,186,96,.75)",i.lineWidth=6,i.beginPath(),i.arc(s(0),r(0),6.75*n,Math.PI*.08,Math.PI*.92),i.stroke(),i.strokeRect(s(-2.45),r(-1.6),4.9*n,5.8*n),i.beginPath(),i.arc(s(0),r(4.2),1.8*n,0,Math.PI*2),i.stroke(),i.beginPath(),i.moveTo(s(-8),r(12.4)),i.lineTo(s(8),r(12.4)),i.stroke(),i.beginPath(),i.arc(s(0),r(14.2),1.8*n,Math.PI,Math.PI*2),i.stroke()})}function D1(){return vd(512,1024,(i,t,e)=>{i.fillStyle="#1e1008",i.fillRect(0,0,t,e);let n=7,s=e/n,r=["#5a1d14","#2c3d2a","#6b4a1e","#1f2a3d","#7a2f1c","#3d2a14","#4a3a24","#26322a","#5e3b1c","#2e1f33"];for(let o=0;o<n;o++){let a=6,l=(o+1)*s-14;for(;a<t-10;){let c=12+Math.random()*22,h=s*(.62+Math.random()*.3);i.fillStyle=r[Math.random()*r.length|0],i.fillRect(a,l-h,c,h),i.fillStyle="rgba(220,170,80,.55)",i.fillRect(a+2,l-h+10,c-4,3),i.fillRect(a+2,l-18,c-4,3),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(a+c-3,l-h,3,h),a+=c+(Math.random()<.1?14:1)}i.fillStyle="#4a2c16",i.fillRect(0,l,t,14),i.fillStyle="rgba(255,200,120,.15)",i.fillRect(0,l,t,2)}})}function t0(i,t){let{woodMat:e,glowTex:n,dotTex:s}=t,r=new Me;r.position.set(Ki,0,0),i.scene.add(r);let o=new nt(new $t(16,20),e(new vt(10119742),4,5,0,.45));o.rotation.x=-Math.PI/2,o.position.z=8.4,o.receiveShadow=!0,r.add(o);let a=new nt(new $t(16,16),new Dt({map:B1(),transparent:!0,roughness:.5,metalness:.3}));a.rotation.x=-Math.PI/2,a.position.set(0,.004,6.4),a.receiveShadow=!0,r.add(a);let l=new nt(new $t(16,9),e(new vt(3810324),5,3,Math.PI/2,.85));l.position.set(0,4.5,-1.6),l.receiveShadow=!0,r.add(l);for(let V of[-1,1]){let $=new nt(new $t(20,9),e(new vt(3021840),6,3,Math.PI/2,.85));$.position.set(V*7,4.5,8.4),$.rotation.y=-V*Math.PI/2,$.receiveShadow=!0,r.add($)}let c=D1(),h=e(new vt(4860950),.5,2,Math.PI/2);for(let V of[-1,1])for(let $ of[0,1]){let Q=V*(2.9+$*2.4),at=new nt(new ae(2.3,4.6,.5),h);at.position.set(Q,2.3,-1.3),at.castShadow=at.receiveShadow=!0,r.add(at);let _t=new nt(new $t(2.05,4.3),new Dt({map:c,roughness:.8}));_t.position.set(Q,2.3,-1.04),r.add(_t);for(let tt of[-1,1]){let ft=new Dn(new Rn({map:n,color:16756832,transparent:!0,depthWrite:!1,blending:qe,opacity:.6}));ft.position.set(Q+tt*1.2,3.4,-.95),ft.scale.set(.8,.8,1),r.add(ft)}}let f=new Dt({color:2759698,metalness:.7,roughness:.4}),d=new Dt({color:14263882,metalness:.9,roughness:.28,emissive:3809288}),p=new nt(new ue(.07,.09,3.6,16),f);p.position.set(0,1.8,-1.05),p.castShadow=!0,r.add(p);let m=new nt(new ae(.12,.12,.65),f);m.position.set(0,3.3,-.72),r.add(m);let y=new nt(new ae(1.83,1.07,.05),[f,f,f,f,new Dt({map:F1(),roughness:.5}),f]);y.position.set(0,2.9+.535,-.405),y.castShadow=!0,y.receiveShadow=!0,r.add(y);let g=new nt(new Hi(Js,.011,10,40),d);g.rotation.x=Math.PI/2,g.position.set(0,hi,0),g.castShadow=!0,r.add(g);let x=new nt(new ae(.1,.05,.16),d);x.position.set(0,hi-.02,-.3),r.add(x);let v=14,w=Js,b=.12,T=.42,S=[];for(let V=0;V<v;V++){let $=V/v*Math.PI*2,Q=(V+.5)/v*Math.PI*2,at=(V+1)/v*Math.PI*2;for(let _t=0;_t<3;_t++){let tt=-_t*T/3,ft=-(_t+1)*T/3,wt=w+(b-w)*_t/3,Bt=w+(b-w)*(_t+1)/3,Mt=_t%2?Q:$,zt=_t%2?$+(at-$):Q;S.push(Math.cos(Mt)*wt,tt,Math.sin(Mt)*wt,Math.cos(zt)*Bt,ft,Math.sin(zt)*Bt),S.push(Math.cos(zt)*wt,tt,Math.sin(zt)*wt,Math.cos(Mt)*Bt,ft,Math.sin(Mt)*Bt)}}let M=new Ae;M.setAttribute("position",new fe(S,3));let E=new Bs(M,new Rr({color:15918796,transparent:!0,opacity:.85}));E.position.set(0,hi,0),r.add(E);let L=new $r({gravity:new C(0,-9.8,0)});L.allowSleep=!0,L.broadphase=new Yr(L);let P=new ci("book"),B=new ci("floor"),k=new ci("rim"),O=new ci("board");L.addContactMaterial(new li(P,B,{friction:.55,restitution:.08})),L.addContactMaterial(new li(P,k,{friction:.3,restitution:.2})),L.addContactMaterial(new li(P,O,{friction:.3,restitution:.3})),L.addContactMaterial(new li(P,P,{friction:.5,restitution:.05}));let I=(V,$,Q,at,_t,tt)=>{let ft=new te({mass:0,material:_t||B});return ft.addShape(V),ft.position.set($,Q,at),tt&&ft.quaternion.copy(tt),L.addBody(ft),ft},U=new te({mass:0,material:B});U.addShape(new Zr),U.quaternion.setFromEuler(-Math.PI/2,0,0),L.addBody(U),I(new Tn(new C(.915,.535,.15)),0,2.9+.535,-.38-.15,O),I(new Tn(new C(8,5,.5)),0,5,-1.6),I(new Tn(new C(.5,5,12)),-7.4,5,8),I(new Tn(new C(.5,5,12)),7.4,5,8),I(new Tn(new C(8,5,.5)),0,5,18.9),I(new Tn(new C(.05,.025,.08)),0,hi-.02,-.3,k);let z=24,W=2*Math.PI*Js/z*1.08;for(let V=0;V<z;V++){let $=(V+.5)/z*Math.PI*2,Q=new fn;Q.setFromEuler(0,-$,0),I(new Tn(new C(.011,.011,W/2)),Math.cos($)*Js,hi,Math.sin($)*Js,k,Q)}let et={R:i,H:r,world:L,mat:P,acc:0,net:E,rim:g,shots:[],ready:null,readyIdx:0,spot:1,score:0,streak:0,best:0,made:0,att:0,cam:{p:new N,t:new N},camFrom:null,camT:1,aim:null,swish:0,flash:0,sparks:null,dotTex:s};return e0(et,et.spot,et.cam),et}function e0(i,t,e){let n=Ks[t];e.p.set(Ki+Math.sin(n.a)*n.d,1.62,Math.cos(n.a)*n.d);let s=n.d>10?2.4:2.55;return e.t.set(Ki,s+(n.d<3?.25:0),0),e}function U1(i){let t=Ks[i.spot];return{name:t.name,pts:t.pts,index:i.spot,count:Ks.length}}function oh(i,t){i.camFrom={p:i.cam.p.clone(),t:i.cam.t.clone()},i.camT=0,i.spot=(t+Ks.length)%Ks.length}function O1(i){let t=[...i.R.books.values()],e=t.length?t[i.readyIdx++%t.length]:null,n=new Me,s=e?e.wv||e.w:.68,r=1,o=e?e.t:.16,a=e?e.spineMat:new Dt({color:5905684,roughness:.6}),l=e?e.coverMat:a,c=new Dt({map:i.R.tex.edge,roughness:.9}),h=new nt(new ae(s,r,o),[c,a,c,c,l,a]);return h.castShadow=!0,n.add(h),n.scale.setScalar(rh),n.userData.half=new C(s/2*rh,r/2*rh,o/2*rh),i.R.scene.add(n),n}function ya(i){i.ready||(i.ready=O1(i))}function n0(i,t,e){ya(i),i.aim={x0:t,y0:e,x:t,y:e,hist:[{x:t,y:e,t:performance.now()}]}}function i0(i,t,e){let n=i.aim;if(n)for(n.x=t,n.y=e,n.hist.push({x:t,y:e,t:performance.now()});n.hist.length>24;)n.hist.shift()}function s0(i,t,e,n){let s=i.aim;if(i.aim=null,!s||!i.ready)return;let r=performance.now(),o=s.hist.filter(d=>r-d.t<110);if(o.length<2)return;let a=o[o.length-1],l=o[0],c=Math.max(30,a.t-l.t)/1e3,h=(a.x-l.x)/c,f=(a.y-l.y)/c;-f<350||a.y-s.y0>-25||_d(i,h,f,n)}function _d(i,t,e,n){let s=i.R,r=i.ready;i.ready=null;let o=Ks[i.spot],a=r.position.clone();a.x-=Ki;let l=new N(-a.x,0,-a.z).normalize(),c=xa(t/Math.max(600,-e),-1,1)*.28*.45;l.applyAxisAngle(new N(0,1,0),-c);let h=Math.hypot(a.x,a.z),f=(61+xa((4-h)*5,0,12))*Math.PI/180,d=xa(2.6+-e*.0023,2.5,15.5),p=hi+.03-a.y,m=Math.cos(f),y=2*m*m*(h*Math.tan(f)-p);if(y>0){let w=Math.sqrt(9.8*h*h/y),b=(d-w)/w;Math.abs(b)<.3?d=w*(1+b*.3):d=w*(1+Math.sign(b)*(.09+(Math.abs(b)-.3)))}let g=l.multiplyScalar(d*Math.cos(f));g.y=d*Math.sin(f);let x=new te({mass:.45,material:i.mat,linearDamping:.03,angularDamping:.08,allowSleep:!0,sleepSpeedLimit:.15,sleepTimeLimit:.4});x.addShape(new Tn(r.userData.half)),x.position.set(a.x,a.y,a.z),x.quaternion.copy(r.quaternion),x.velocity.set(g.x,g.y,g.z);let v=new N(l.z,0,-l.x).normalize();for(x.angularVelocity.set(v.x*-4+(Math.random()-.5)*1.5,(Math.random()-.5)*1.5,v.z*-4+(Math.random()-.5)*1.5),i.world.addBody(x),i.att++,i.shots.push({g:r,body:x,t:0,prevY:a.y,scored:!1,done:!1,cover:0});i.shots.length>7;){let w=i.shots.shift();i.world.removeBody(w.body),s.scene.remove(w.g),w.done||r0(i,w,n)}setTimeout(()=>ya(i),450),n&&n({type:"shot"})}function r0(i,t,e){t.done||(t.done=!0,t.scored||(i.streak=0,e&&e({type:"miss"})))}function o0(i,t,e,n){let s=e0(i,i.spot,{p:new N,t:new N});if(i.camT<1&&i.camFrom){i.camT=Math.min(1,i.camT+t/.9);let r=i.camT<.5?4*i.camT**3:1-Math.pow(-2*i.camT+2,3)/2;i.cam.p.lerpVectors(i.camFrom.p,s.p,r),i.cam.t.lerpVectors(i.camFrom.t,s.t,r)}else i.cam.p.copy(s.p),i.cam.t.copy(s.t);if(i.ready){let r=new N;e.getWorldDirection(r);let o=new N(0,1,0).applyQuaternion(e.quaternion),a=new N(1,0,0).applyQuaternion(e.quaternion),l=0,c=0;i.aim&&(l=xa((i.aim.x-i.aim.x0)/400,-.25,.25),c=xa((i.aim.y-i.aim.y0)/400,-.3,.3));let h=e.position.clone().addScaledVector(r,.85).addScaledVector(o,-.34-c*.5).addScaledVector(a,l*.5);i.ready.position.lerp(h,.45);let f=e.quaternion.clone().multiply(new Ve().setFromEuler(new Ge(-.35+c,l*1.2,l*-.6)));i.ready.quaternion.slerp(f,.4)}if(i.shots.length)for(i.acc=Math.min((i.acc||0)+t,.1);i.acc>=1/240;){i.world.step(1/240),i.acc-=1/240;for(let r of i.shots){let o=r.body,a=o.position,l=Math.hypot(a.x,a.z);a.y<hi&&a.y>hi-.45&&l<Js*1.05&&(o.velocity.x*=.985,o.velocity.z*=.985,o.velocity.y<-2.5&&(o.velocity.y*=.992),o.velocity.x-=a.x*.35,o.velocity.z-=a.z*.35),a.y<.25&&o.angularVelocity.scale(.995,o.angularVelocity)}}for(let r of i.shots){let o=r.body,a=o.position;if(r.t+=t,r.g.position.set(a.x+Ki,a.y,a.z),r.g.quaternion.copy(o.quaternion),!r.scored&&r.prevY>hi&&a.y<=hi&&Math.hypot(a.x,a.z)<Js-.02&&o.velocity.y<0){r.scored=!0,r.done=!0;let l=Ks[i.spot].pts*(i.streak>=2?2:1);i.score+=l,i.streak++,i.made++,i.best=Math.max(i.best,i.score),i.swish=1,i.flash=1,z1(i),n&&n({type:"make",pts:l,onFire:i.streak>=3}),setTimeout(()=>oh(i,i.spot+1),650)}r.prevY=a.y,!r.done&&(r.t>4.5||a.y<.5&&r.t>1.2||o.sleepState===te.SLEEPING)&&r0(i,r,n)}if(i.swish>0){i.swish=Math.max(0,i.swish-t*1.6);let r=i.swish;i.net.scale.set(1-r*.25,1+Math.sin(r*18)*.12*r,1-r*.25),i.net.rotation.y+=t*r*6}if(i.flash>0&&(i.flash=Math.max(0,i.flash-t*1.5),i.rim.material.emissive.setRGB(.23+i.flash*.9,.12+i.flash*.55,.03+i.flash*.1)),i.sparks){let r=i.sparks;r.t+=t;let o=r.pts.geometry.attributes.position;for(let a=0;a<o.count;a++)o.setXYZ(a,o.getX(a)+r.v[a].x*t,o.getY(a)+r.v[a].y*t,o.getZ(a)+r.v[a].z*t),r.v[a].y-=3*t;o.needsUpdate=!0,r.pts.material.opacity=Math.max(0,1-r.t/1.2),r.t>1.3&&(i.R.scene.remove(r.pts),r.pts.geometry.dispose(),i.sparks=null)}}function z1(i){i.sparks&&i.R.scene.remove(i.sparks.pts);let t=60,e=new Ae,n=new Float32Array(t*3),s=[];for(let o=0;o<t;o++){n[o*3]=Ki,n[o*3+1]=hi,n[o*3+2]=0;let a=Math.random()*Math.PI*2,l=.6+Math.random()*1.6;s.push(new N(Math.cos(a)*l,.5+Math.random()*2,Math.sin(a)*l))}e.setAttribute("position",new Le(n,3));let r=new Un(e,new qn({map:i.dotTex,color:16767120,size:.09,transparent:!0,depthWrite:!1,blending:qe}));r.frustumCulled=!1,i.R.scene.add(r),i.sparks={pts:r,v:s,t:0}}function Md(i){return{score:i.score,streak:i.streak,best:i.best,made:i.made,att:i.att,...U1(i)}}function a0(i){i.score=0,i.streak=0,i.made=0,i.att=0,oh(i,1)}function l0(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new On(s);return n&&(r.colorSpace=Ee),r.anisotropy=4,r}function c0(){return l0(384,768,(i,t,e)=>{let r=[],o=["#f4b841","#e89a2c","#f6d37a","#7fb04a","#4c8a3a","#2f6b3a","#b8452f","#d06a2a","#3f6fa8","#f2e4b0","#9fc75a","#c98a2e"];for(let d=0;d<70;d++)r.push([Math.random()*168,Math.random()*336,o[Math.random()*o.length|0]]);for(let d=0;d<12;d++){let p=d/12*Math.PI*2;r.push([168/2+Math.cos(p)*168*.19,336*.27+Math.sin(p)*168*.19,d%2?"#b8452f":"#f4b841"])}r.push([168/2,336*.27,"#3f6fa8"]);let a=i.createImageData(168,336),l=a.data,c=d=>[parseInt(d.slice(1,3),16),parseInt(d.slice(3,5),16),parseInt(d.slice(5,7),16)];for(let d=0;d<336;d++)for(let p=0;p<168;p++){let m=1e9,y=1e9,g=null;for(let T of r){let S=(T[0]-p)**2+(T[1]-d)**2;S<m?(y=m,m=S,g=T[2]):S<y&&(y=S)}let x=(d*168+p)*4;if(Math.sqrt(y)-Math.sqrt(m)<2.1){l[x]=30,l[x+1]=22,l[x+2]=14,l[x+3]=255;continue}let w=c(g),b=(Math.random()-.5)*18+(1-Math.sqrt(m)/24)*22;l[x]=Math.min(255,w[0]+b),l[x+1]=Math.min(255,w[1]+b),l[x+2]=Math.min(255,w[2]+b),l[x+3]=255}let h=document.createElement("canvas");h.width=168,h.height=336,h.getContext("2d").putImageData(a,0,0),i.imageSmoothingEnabled=!0,i.drawImage(h,0,0,t,e),i.strokeStyle="#1e160e",i.lineWidth=14,i.beginPath(),i.moveTo(7,e),i.lineTo(7,t/2),i.arc(t/2,t/2,t/2-7,Math.PI,0),i.lineTo(t-7,e),i.closePath(),i.stroke(),i.lineWidth=9,i.beginPath(),i.moveTo(t/2,t*.55),i.lineTo(t/2,e),i.stroke();for(let d of[e*.48,e*.74])i.beginPath(),i.moveTo(0,d),i.lineTo(t,d),i.stroke();i.beginPath(),i.arc(t/2,t*.54,t*.22,0,Math.PI*2),i.stroke();let f=i.createRadialGradient(t/2,e*.42,10,t/2,e*.42,e*.6);f.addColorStop(0,"rgba(255,250,220,.22)"),f.addColorStop(1,"rgba(255,250,220,0)"),i.fillStyle=f,i.fillRect(0,0,t,e),i.globalCompositeOperation="destination-in",i.fillStyle="#000",i.beginPath(),i.moveTo(0,e),i.lineTo(0,t/2),i.arc(t/2,t/2,t/2,Math.PI,0),i.lineTo(t,e),i.closePath(),i.fill()})}function h0(){return l0(512,1024,(i,t,e)=>{i.fillStyle="#1e1008",i.fillRect(0,0,t,e);let n=7,s=e/n,r=["#5a1d14","#2c3d2a","#6b4a1e","#1f2a3d","#7a2f1c","#3d2a14","#4a3a24","#26322a","#5e3b1c","#2e1f33","#3a4a2a"];for(let o=0;o<n;o++){let a=6,l=(o+1)*s-14;for(;a<t-10;){if(Math.random()<.04){let d=s*.7;i.save(),i.translate(a,l),i.rotate(-.25),i.fillStyle=r[Math.random()*r.length|0],i.fillRect(0,-d,16,d),i.restore(),a+=30;continue}let c=12+Math.random()*22,h=s*(.62+Math.random()*.3);i.fillStyle=r[Math.random()*r.length|0],i.fillRect(a,l-h,c,h),i.fillStyle="rgba(220,170,80,.55)",i.fillRect(a+2,l-h+10,c-4,3),i.fillRect(a+2,l-18,c-4,3),c>22&&(i.fillStyle="rgba(220,170,80,.4)",i.fillRect(a+c/2-1,l-h*.7,2,h*.35)),i.fillStyle="rgba(255,255,255,.06)",i.fillRect(a+2,l-h,3,h),i.fillStyle="rgba(0,0,0,.35)",i.fillRect(a+c-3,l-h,3,h),a+=c+(Math.random()<.1?14:1)}i.fillStyle="#4a2c16",i.fillRect(0,l,t,14),i.fillStyle="rgba(255,200,120,.15)",i.fillRect(0,l,t,2)}})}var Jr=-40;function u0(i,t,e){let n=new Pr;return n.moveTo(-i/2,0),n.lineTo(-i/2,t-e),n.absarc(0,t-e,e,Math.PI,0,!0),n.lineTo(i/2,0),n.lineTo(-i/2,0),n}function d0(i,t){let{woodMat:e,glowTex:n,shaftTex:s,rugTex:r,paperTex:o}=t,a=new Me;a.position.set(Jr,0,0),i.scene.add(a);let l=(It,Lt,st,lt,ut=!0)=>(It.position.set(Lt,st,lt),It.castShadow=ut,It.receiveShadow=!0,a.add(It),It),c=new nt(new $t(10,10),e(new vt(9067058),3,3,0,.5));c.rotation.x=-Math.PI/2,l(c,0,0,3,!1);let h=new nt(new ki(1.3,48),new Dt({map:r,roughness:1}));h.rotation.x=-Math.PI/2,h.scale.set(1.3,1,1),l(h,-.1,.006,1.7,!1);let f=new nt(new $t(10,8),e(new vt(3810326),4,3,Math.PI/2,.85));l(f,0,4,-.62,!1);let d=1.5,p=2.9,m=1.05,y=new nt(new $t(d,d*2*(p/d)/2*1),new Je({map:c0(),transparent:!0,alphaTest:.4,toneMapped:!1,fog:!1}));y.geometry=new $t(d,p),y.material.color.setRGB(1.05,1,.92),l(y,0,m+p/2,-.58,!1);let g=new Dn(new Rn({map:n,color:16767392,transparent:!0,opacity:.3,depthWrite:!1,blending:qe}));g.scale.set(3.6,4.6,1),l(g,0,m+p*.55,-.2,!1);let x=u0(d+.34,p+.17,(d+.34)/2),v=u0(d,p,d/2);x.holes.push(new Ds(v.getPoints(40).reverse()));let w=new Jo(x,{depth:.24,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:40}),b=e(new vt(4860950),.6,.6,0,.6);l(new nt(w,b),0,m,-.66),l(new nt(new ae(d+.6,.08,.5),b),0,m-.04,-.38),l(new nt(new ae(2.3,.5,.7),e(new vt(5911576),1,.3)),0,.25,-.25);let T=new Dt({color:2902566,roughness:.92,metalness:0,sheen:1}),S=new nt(new ae(2.2,.14,.64),T);l(S,0,.57,-.24);let M=(It,Lt,st)=>{let lt=new nt(new vn(.22,20,14),new Dt({color:Lt,roughness:.9}));lt.scale.set(1.1,.85,.45),lt.rotation.z=st,l(lt,It,.82,-.43)};M(-.88,3103274,.25),M(-.6,12092974,-.1),M(.95,6956056,-.2);let E=new Me,L=new Dt({map:o,roughness:.95,side:Xe});for(let It of[-1,1]){let Lt=new nt(new ae(.2,.012,.27),L);Lt.position.set(It*.1,.008,0),Lt.rotation.z=It*-.12,Lt.castShadow=!0,E.add(Lt)}let P=new nt(new ae(.43,.008,.29),new Dt({color:5905684,roughness:.6}));P.position.y=-.004,E.add(P),E.position.set(.28,.655,-.12),E.rotation.y=.35,a.add(E);let B=new nt(new ue(.045,.035,.08,20),new Dt({color:15919832,roughness:.3}));l(B,.55,m+.04,-.3);let k=h0(),O=e(new vt(4860950),.5,2,Math.PI/2);for(let It of[-1,1]){let Lt=It*1.85;l(new nt(new ae(1.6,4.6,.5),O),Lt,2.3,-.4);let st=new nt(new $t(1.4,4.3),new Dt({map:k,roughness:.8}));l(st,Lt,2.3,-.14,!1),l(new nt(new ae(1.75,.14,.62),O),Lt,4.65,-.36)}let I=new Dt({color:13145406,metalness:.85,roughness:.3});l(new nt(new ue(.018,.018,1.55,10),I),-1.05,.78,.55),l(new nt(new ue(.16,.18,.03,24),I),-1.05,.015,.55);let U=new nt(new ue(.14,.26,.3,28,1,!0),new Dt({color:15913882,emissive:16752704,emissiveIntensity:1.6,side:Xe,roughness:.8}));l(U,-1.05,1.62,.55,!1);let z=new Dn(new Rn({map:n,color:16756832,transparent:!0,opacity:.85,depthWrite:!1,blending:qe}));z.scale.set(1.6,1.6,1),l(z,-1.05,1.58,.6,!1);let W=new Me;W.position.set(1.15,0,1.75),a.add(W);let et=e(new vt(6963748),.3,.3),V=new Dt({color:1709072,metalness:.7,roughness:.45}),$=24,Q=.19,at=.32,_t=.82,tt=new nt(new ue(.05,.05,$*Q+1.2,12),V);tt.position.y=($*Q+1.2)/2,tt.castShadow=!0,W.add(tt);let ft=[];for(let It=0;It<$;It++){let Lt=2.3+It*at,st=(It+1)*Q,lt=new nt(new ae(_t,.045,.34),et);lt.position.set(Math.cos(Lt)*_t/2,st,-Math.sin(Lt)*_t/2),lt.rotation.y=Lt,lt.castShadow=lt.receiveShadow=!0,W.add(lt),ft.push(new N(Math.cos(Lt)*(_t-.04),st+.45,-Math.sin(Lt)*(_t-.04)))}let wt=new hs(new ue(.01,.01,.9,6),V,ft.length),Bt=new me;ft.forEach((It,Lt)=>{Bt.makeTranslation(It.x,It.y,It.z),wt.setMatrixAt(Lt,Bt)}),wt.castShadow=!0,W.add(wt);let Mt=new ds(Array.from({length:$+1},(It,Lt)=>{let st=2.3+Lt*at;return new N(Math.cos(st)*(_t-.04),(Lt+1)*Q+.9,-Math.sin(st)*(_t-.04))})),zt=new nt(new Os(Mt,160,.028,8,!1),e(new vt(5911576),.2,2));zt.castShadow=!0,W.add(zt);let ge=new Me;a.add(ge);for(let It=0;It<5;It++){let Lt=new nt(new $t(.45+Math.random()*.4,5.5),new Je({map:s,color:[16765066,16769704,14217376,16760944,16771256][It],transparent:!0,opacity:.1,depthWrite:!1,blending:qe,side:Xe}));Lt.geometry.translate(0,-2.75,0),Lt.position.set(-.5+It*.25,m+p*.7-It%2*.4,-.5),Lt.rotation.set(-.95-Math.random()*.2,(Math.random()-.5)*.35,.12-It*.06),ge.add(Lt)}let Wt=new nt(new $t(1.6,2.6),new Je({map:y.material.map,transparent:!0,opacity:.16,depthWrite:!1,blending:qe}));return Wt.rotation.x=-Math.PI/2,Wt.rotation.z=.15,Wt.position.set(.1,.012,1.9),a.add(Wt),{G:a,rays:ge,halo:g,lampGlow:z,shade:U,pose:{p:new N(Jr+.1,1.85,6.2),t:new N(Jr-.05,1.55,0)},lampPos:new N(Jr-1.05,1.62,.6)}}function f0(i,t){i.rays.children.forEach((n,s)=>{n.material.opacity=.075+Math.sin(t*.35+s*1.9)*.03}),i.halo.material.opacity=.28+Math.sin(t*.4)*.05;let e=.92+Math.sin(t*6.1)*.03+Math.sin(t*11.7)*.02;i.lampGlow.material.opacity=.8*e,i.shade.material.emissiveIntensity=1.6*e}var Td=1,$n=1.42,hn=.62,js=.075,di=.14,V1=-26,jr=hn/2,ba=jr+.55,Qs=Math.PI*2,sn=(i,t,e)=>Math.max(t,Math.min(e,i)),va=(i,t,e)=>i+(t-i)*e,bd=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,G1=i=>1-Math.pow(1-i,3),_;function p0(i,t=!0){let e=new yi().load(i,()=>{_&&(_.dirty=!0,_.texN=(_.texN||0)+1,_.texN>=2&&(_.woodReady=!0,Ad(_.rows||4),eo()))});return t&&(e.colorSpace=Ee),e.wrapS=e.wrapT=wn,e.anisotropy=4,e}function ji(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new On(s);return n&&(r.colorSpace=Ee),r.anisotropy=4,r}function W1(){return ji(256,64,(i,t,e)=>{i.fillStyle="#efe2c4",i.fillRect(0,0,t,e);for(let s=0;s<e;s+=1){let r=200+Math.random()*40|0;i.fillStyle=`rgba(${r-40},${r-60},${r-100},${Math.random()*.35})`,i.fillRect(0,s,t,1)}let n=i.createLinearGradient(0,0,t,0);n.addColorStop(0,"rgba(120,80,30,.25)"),n.addColorStop(.08,"rgba(0,0,0,0)"),n.addColorStop(.92,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(120,80,30,.25)"),i.fillStyle=n,i.fillRect(0,0,t,e)})}function q1(){return ji(256,256,(i,t,e)=>{i.fillStyle="#f2e4c6",i.fillRect(0,0,t,e);let n=i.getImageData(0,0,t,e),s=n.data;for(let o=0;o<s.length;o+=4){let a=(Math.random()-.5)*14;s[o]+=a,s[o+1]+=a,s[o+2]+=a*.8}i.putImageData(n,0,0);let r=i.createRadialGradient(t/2,e/2,t*.2,t/2,e/2,t*.75);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(110,70,20,.28)"),i.fillStyle=r,i.fillRect(0,0,t,e),i.fillStyle="rgba(60,40,20,.16)";for(let o=40;o<e-30;o+=11)i.fillRect(28,o,t-56-(Math.random()*40|0),2)})}function _0(){return ji(64,64,(i,t,e)=>{let n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.55)"),n.addColorStop(.6,"rgba(255,255,255,.12)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)},!1)}function X1(){return ji(128,512,(i,t,e)=>{let n=i.createLinearGradient(0,0,t,0);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.3,"rgba(255,255,255,.7)"),n.addColorStop(.5,"rgba(255,255,255,1)"),n.addColorStop(.7,"rgba(255,255,255,.7)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,t,e),i.globalCompositeOperation="destination-in";let s=i.createLinearGradient(0,0,0,e);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.6,"rgba(0,0,0,.45)"),s.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=s,i.fillRect(0,0,t,e)},!1)}function Y1(i="255,190,100"){return ji(128,128,(t,e,n)=>{let s=t.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,`rgba(${i},1)`),s.addColorStop(.2,`rgba(${i},.55)`),s.addColorStop(.55,`rgba(${i},.12)`),s.addColorStop(1,`rgba(${i},0)`),t.fillStyle=s,t.fillRect(0,0,e,n)},!1)}function Z1(i,t){return ji(360,520,(e,n,s)=>{let r=`hsl(${t},45%,22%)`;e.fillStyle=r,e.fillRect(0,0,n,s);let o=e.getImageData(0,0,n,s),a=o.data;for(let m=0;m<a.length;m+=4){let y=(Math.random()-.5)*18;a[m]+=y,a[m+1]+=y,a[m+2]+=y}e.putImageData(o,0,0),e.strokeStyle="rgba(232,186,96,.85)",e.lineWidth=4,e.strokeRect(22,22,n-44,s-44),e.lineWidth=1.5,e.strokeRect(32,32,n-64,s-64),e.fillStyle="#e8ba60",e.textAlign="center",e.font="600 34px Georgia, serif";let l=String(i).split(/\s+/),c=[],h="";for(let m of l){let y=h?h+" "+m:m;e.measureText(y).width>n-90&&h?(c.push(h),h=m):h=y}h&&c.push(h);let f=c.slice(0,6),d=s/2-(f.length-1)*21;for(let m of f)e.fillText(m,n/2,d),d+=42;let p=e.createLinearGradient(0,0,n,0);p.addColorStop(0,"rgba(0,0,0,.45)"),p.addColorStop(.07,"rgba(255,255,255,.06)"),p.addColorStop(.12,"rgba(0,0,0,0)"),e.fillStyle=p,e.fillRect(0,0,n,s)})}function $1(i,t){return ji(256,72,(e,n,s)=>{e.clearRect(0,0,n,s);let r=14,o=8,a=8,l=n-16,c=s-16;e.beginPath(),e.roundRect(o,a,l,c,r);let h=e.createLinearGradient(0,a,0,a+c);t==="new"?(h.addColorStop(0,"#c8a6ff"),h.addColorStop(1,"#6b3fd6")):(h.addColorStop(0,"#f8dc98"),h.addColorStop(.5,"#d9a64a"),h.addColorStop(1,"#9a6a22")),e.fillStyle=h,e.fill(),e.strokeStyle="rgba(60,30,5,.6)",e.lineWidth=2,e.stroke(),e.fillStyle="rgba(255,255,255,.35)",e.fillRect(o+10,a+4,l-20,3),e.fillStyle=t==="new"?"#fff":"#2a1608",e.font="700 34px -apple-system, Helvetica, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,n/2,s/2+2),e.fillStyle="rgba(40,20,5,.7)";for(let f of[o+14,o+l-14])e.beginPath(),e.arc(f,s/2,4,0,Qs),e.fill()})}function J1(i){let t=new Ae,e=new Float32Array(i*3),n=new Float32Array(i);for(let o=0;o<i;o++)e[o*3]=Math.random(),e[o*3+1]=Math.random(),e[o*3+2]=Math.random(),n[o]=Math.random();t.setAttribute("position",new Le(e,3)),t.setAttribute("seed",new Le(n,1));let s=new Ke({transparent:!0,depthWrite:!1,blending:qe,uniforms:{uTime:{value:0},uBox:{value:new N(6,7,4)},uOrigin:{value:new N},uMap:{value:_0()},uPx:{value:1},uFocus:{value:4},uAlpha:{value:1}},vertexShader:`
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
      }`}),r=new Un(t,s);return r.frustumCulled=!1,r.renderOrder=10,r}var IC=new Ve;function K1(i){try{let e=document.createElement("canvas");e.width=e.height=24;let n=e.getContext("2d");n.drawImage(i,0,0,24,24);let s=n.getImageData(0,0,24,24).data,r=(c,h)=>{let f=0,d=0,p=0,m=0;for(let y=0;y<24;y++)for(let g=c;g<h;g++){let x=(y*24+g)*4;f+=s[x],d+=s[x+1],p+=s[x+2],m++}return[f/m,d/m,p/m]},o=r(0,3),a=r(0,24),l=[0,1,2].map(c=>(o[c]*.7+a[c]*.3)/255);return new vt().setRGB(l[0],l[1],l[2],Ee)}catch{return new vt(.3,.15,.08)}}function j1(i){let t=0;for(let e of String(i))t=t*31+e.charCodeAt(0)|0;return[8,18,28,140,160,210,350,0][Math.abs(t)%8]}function Q1(i){let t=i.ratio||1.45,e=1,n=sn(e/t,.55,.85),s=sn(.07+(i.pages||200)*75e-5,.09,.32)*(1+.95*(i.swell||0)),r=.018,o=new Me;o.userData.id=i.id;let a=new Me;o.add(a);let l=new Dt({color:3807756,roughness:.55,metalness:.05}),c=new Dt({map:_.tex.edge,roughness:.9}),h=new Dt({map:_.tex.paper,roughness:.95}),f=-n/2+.006,d=n-.04,p=s-r*2-.008,m=new nt(new ae(d,e-.04,p),[c,l,c,c,h,h]);m.position.x=n/2-.008-d/2,m.castShadow=!0,m.receiveShadow=!0,a.add(m);let y=new nt(new ae(m.position.x-d/2-f,e-.04,p),l);y.position.x=f+(m.position.x-d/2-f)/2,a.add(y);let g=new Me;g.position.set(f,0,-s/2+r/2),a.add(g);let x=new nt(new ae(n-.006,e,r),[l,l,l,l,_.paperInside||l,l]);x.position.x=(n-.006)/2,x.castShadow=!0,g.add(x);let v=new ue(s/2+.002,s/2+.002,e+.002,14,1,!1,Math.PI,Math.PI),w=new nt(v,l);w.position.x=f,w.scale.x=.38,w.castShadow=!0,a.add(w);let b=new Me;b.position.set(f,0,s/2-r/2),a.add(b);let T=new Dt({color:16777215,roughness:.45,metalness:0}),S=new Dt({map:_.tex.paper,roughness:.95}),M=new nt(new ae(n-.006,e,r),[l,l,l,l,T,S]);M.position.x=(n-.006)/2,M.castShadow=!0,b.add(M);let E=new nt(new $t(n*1.6,e*1.3),new Je({map:_.tex.glow,transparent:!0,opacity:0,depthWrite:!1,blending:qe}));E.position.set(.02,0,s/2-r*1.5+.004),a.add(E);let L=new nt(new $t(.52,.146),new Dt({transparent:!0,roughness:.35,metalness:.6,emissive:2759173}));_.scene.add(L);let P={id:i.id,edgeMat:c,paperMat:h,insideMat:S,grp:o,inner:a,hinge:b,backHinge:g,backAng:0,backV:0,frontV:0,ph:Math.random()*10,front:M,coverMat:T,spineMat:l,glow:E,plate:L,w:n,h:e,t:s,info:{},state:"shelf",slot:-1,coverAng:0,coverVel:0,body:null,target:new N,yaw:(Math.random()<.5?-1:1)*(.12+Math.random()*.16),lean:-.05-Math.random()*.04,lift:0};return _.scene.add(o),M0(P,i),P}function M0(i,t){if(i.info.cover!==t.cover||i.info.title!==t.title)if(i.coverMat.map&&i.coverMat.map.dispose(),t.cover){let n=new Image;n.onload=()=>{let s=new $e(n);s.colorSpace=Ee,s.anisotropy=4,s.needsUpdate=!0,i.coverMat.map=s,i.coverMat.color.set(16777215),i.coverMat.needsUpdate=!0;let r=K1(n);r.multiplyScalar(.92),i.spineMat.color.copy(r),_.dirty=!0;let o=sn(i.h/(n.height/n.width),.5,.9);i.inner.scale.x=o/i.w,i.wv=o},n.src=t.cover}else{let n=j1(t.title);i.coverMat.map=Z1(t.title||"Untitled",n),i.coverMat.needsUpdate=!0,i.spineMat.color.setHSL(n/360,.45,.2,Ee)}if((i.info.plate!==t.plate||i.info.plateKind!==t.plateKind)&&(i.plate.material.map&&i.plate.material.map.dispose(),i.plate.material.map=$1(t.plate||"",t.plateKind),i.plate.material.needsUpdate=!0),(i.info.burn||0)!==(t.burn||0)||(i.info.swell||0)!==(t.swell||0)||(i.info.wet||0)!==(t.wet||0)){let n=sn(t.burn||0,0,1),s=new vt(1,1,1).lerp(new vt(.16,.11,.08),Math.pow(n,.7));s.multiply(new vt(1,1,1).lerp(new vt(.9,.8,.6),(t.swell||0)*.6).lerp(new vt(.6,.62,.6),(t.wet||0)*.7)),i.edgeMat.color.copy(s),i.paperMat.color.copy(s),i.insideMat.color.copy(new vt(1,1,1).lerp(new vt(.5,.38,.28),n)),_.dirty=!0}let e=(t.burn||0)>=.999;e!==!!i.ash&&(i.ash=e,i.inner.visible=!e,e&&!i.heap&&(i.heap=new nt(tE(),eE()),i.heap.castShadow=i.heap.receiveShadow=!0,i.grp.add(i.heap)),i.heap&&(i.heap.visible=e,i.heap.position.set(0,-i.h/2-.004,0),i.heap.rotation.set(-i.lean,0,0),i.heap.scale.set(Math.min(.36,i.w*.5),.2,.27)),_.dirty=!0),i.info={...t}}function tE(){if(_.ashGeo)return _.ashGeo;let i=new vn(1,40,16,0,Qs,0,Math.PI/2),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),o=Math.atan2(r,n),a=1+.14*Math.sin(o*3+1)+.08*Math.sin(o*7+2)+.05*Math.sin(n*19+r*23),l=Math.pow(Math.max(0,s),1.25)*(1+.22*Math.sin(n*9+1)*Math.cos(r*8)+.12*Math.sin(n*23-r*17));t.setXYZ(e,n*a,l,r*a)}return i.computeVertexNormals(),_.ashGeo=i}function eE(){if(_.ashMat)return _.ashMat;let i=ji(256,256,(t,e,n)=>{t.fillStyle="#8d8a85",t.fillRect(0,0,e,n);for(let s=0;s<9e3;s++){let r=Math.random(),o=r<.12?18+Math.random()*20:r<.3?82+Math.random()*12:48+Math.random()*30;t.fillStyle=`hsla(30,${Math.random()*6}%,${o}%,${.35+Math.random()*.5})`,t.fillRect(Math.random()*e,Math.random()*n,1+Math.random()*3,1+Math.random()*2)}for(let s=0;s<26;s++)t.fillStyle=`rgba(${12+Math.random()*20|0},${10+Math.random()*14|0},${8+Math.random()*10|0},.85)`,t.beginPath(),t.ellipse(Math.random()*e,Math.random()*n,2+Math.random()*6,1+Math.random()*3,Math.random()*3,0,Qs),t.fill()});return i.wrapS=i.wrapT=wn,i.repeat.set(2,1),_.ashMat=new Dt({map:i,color:13028047,roughness:1})}function m0(i){_.scene.remove(i.grp),_.scene.remove(i.plate),i.grp.traverse(t=>{t.geometry&&t!==i.heap&&t.geometry.dispose()}),i.coverMat.map&&i.coverMat.map.dispose(),i.plate.material.map&&i.plate.material.map.dispose(),i.body&&_.world.removeBody(i.body)}function Ms(i,t=1,e=1,n=0,s=.62){if(!_.woodReady)return new Dt({color:i.clone().multiplyScalar(1.6),roughness:s});let r=_.tex.wood.clone();r.repeat.set(t,e),r.rotation=n;let o=_.tex.woodBump.clone();return o.repeat.set(t,e),o.rotation=n,new Dt({map:r,bumpMap:o,bumpScale:1.2,color:i,roughness:s,metalness:0})}function Si(i,t,e,n,s,r,o,a=!0){let l=new nt(new ae(i,t,e),n);return l.position.set(s,r,o),l.castShadow=a,l.receiveShadow=!0,_.caseGroup.add(l),l}function Kr(i,t,e,n,s,r){let o=new te({mass:0,type:te.STATIC,material:_.physMat});return o.addShape(new Tn(new C(i/2,t/2,e/2))),o.position.set(n,s,r),_.world.addBody(o),_.caseBodies.push(o),o}function Ad(i){_.caseGroup&&(_.scene.remove(_.caseGroup),_.caseGroup.traverse(w=>{w.geometry&&w.geometry.dispose()}));for(let w of _.caseBodies)_.world.removeBody(w);_.caseBodies=[],_.caseGroup=new Me,_.scene.add(_.caseGroup),_.rows=i;let t=_.cols,e=t*Td+.16,n=0,s=-i*$n;_.caseW=e,_.caseTop=n,_.caseBottom=s,_.floorY=s-.32;let r=new vt(6175264),o=new vt(4532506),a=new vt(8213556),l=Ms(o,.5,2.2,Math.PI/2),c=Ms(a,.9,.125),h=Ms(new vt(3810838),1.3,i*.55,Math.PI/2,.75),f=Ms(r,1,.2),d=Si(e+.02,i*$n+.1,.05,h,0,(n+s)/2,-hn/2-.03,!1);for(let w of[-1,1]){let b=w*(e/2+di/2);Si(di,i*$n+.5,hn+.12,l,b,(n+s)/2+.05,.02),Si(di*.45,i*$n+.4,.03,f,b,(n+s)/2+.05,hn/2+.09,!1),Kr(di,i*$n+4,hn+2.2,b,(n+s)/2,.5)}Si(e+di*2+.22,.14,hn+.3,f,0,n+.32,.06),Si(e+di*2+.12,.1,hn+.22,l,0,n+.2,.05),Si(e+di*2+.3,.05,hn+.36,f,0,n+.415,.07);for(let w=0;w<=i;w++){let b=n-w*$n;Si(e,js,hn,c,0,b-js/2,0),Si(e,js*1.5,.045,f,0,b-js*.6,hn/2+.02),Kr(e,js,hn,0,b-js/2,0)}Si(e+di*2+.06,.26,hn+.16,l,0,s-.2,.04),Kr(e+di*2+.06,.26,hn+.16,0,s-.2,.04);let p=Ms(new vt(2758154),4,6,Math.PI/2,.85),m=new nt(new $t(e+12,i*$n+14),p);m.position.set(0,(n+s)/2,-hn/2-.1),m.receiveShadow=!0,_.caseGroup.add(m);let y=Ms(new vt(8014374),3,3,0,.55),g=new nt(new $t(e+12,10),y);g.rotation.x=-Math.PI/2,g.position.set(0,_.floorY,3),g.receiveShadow=!0,_.caseGroup.add(g);let x=new nt(new ki(1.5,48),new Dt({map:_.tex.rug,roughness:1}));x.rotation.x=-Math.PI/2,x.position.set(0,_.floorY+.005,1.6),x.scale.set(1.4,1,1),x.receiveShadow=!0,_.caseGroup.add(x);let v=new te({mass:0,material:_.physMat});v.addShape(new Zr),v.quaternion.setFromEuler(-Math.PI/2,0,0),v.position.set(0,_.floorY,0),_.world.addBody(v),_.caseBodies.push(v),Kr(e+8,i*$n+20,.2,0,(n+s)/2,-hn/2-.12),Kr(e+8,i*$n+20,.2,0,(n+s)/2,ba+.9),Kr(e+8,.2,6,0,n+3,0),_.sconces=[];for(let w=1;w<i;w+=3)for(let b of[-1,1]){let T=b*(e/2+di+.02),S=n-w*$n+.2,M=Si(.05,.26,.08,new Dt({color:9071152,metalness:.8,roughness:.35}),T,S-.1,hn/2+.12,!1),E=new Dn(new Rn({map:_.tex.glow,color:16756832,transparent:!0,depthWrite:!1,blending:qe}));E.position.set(T,S+.08,hn/2+.16),E.scale.set(.9,.9,1),_.caseGroup.add(E);let L=new Dn(new Rn({map:_.tex.glow,color:16773312,transparent:!0,depthWrite:!1,blending:qe}));L.position.copy(E.position),L.scale.set(.16,.24,1),_.caseGroup.add(L),_.sconces.push({flame:E,core:L,ph:Math.random()*10})}}function nE(){return ji(512,512,(i,t,e)=>{i.fillStyle="#3a0f0c",i.fillRect(0,0,t,e);let n=t/2,s=e/2,r=["#6a1a14","#c8923c","#1d2a3a","#7a2218","#d6a24a","#203024","#5a1410"];for(let l=0;l<7;l++)i.strokeStyle=r[l],i.lineWidth=10+l*2,i.beginPath(),i.arc(n,s,240-l*30,0,Qs),i.stroke();for(let l=0;l<3;l++)for(let c=0;c<24;c++){let h=c/24*Qs+l*.13,f=200-l*55;i.fillStyle=["#e0b05a","#9a2a1a","#2a4a5a"][l],i.beginPath(),i.ellipse(n+Math.cos(h)*f,s+Math.sin(h)*f,9,4,h,0,Qs),i.fill()}let o=i.getImageData(0,0,t,e),a=o.data;for(let l=0;l<a.length;l+=4){let c=(Math.random()-.5)*30;a[l]+=c,a[l+1]+=c,a[l+2]+=c}i.putImageData(o,0,0)})}function iE(i,t){let e=Math.floor(i/_.cols),n=i%_.cols,s=-_.caseW/2+.08+(n+.5)*Td,r=_.caseTop-(e+1)*$n+t.h/2+.005,o=jr-.13-t.t/2;return new N(s,r,o)}function Ma(){let i=[];for(let t of _.books.values())t.state==="shelf"&&i.push(t);return i}function Qr(i){let t=new Map;for(let e of Ma())e!==i&&e.slot>=0&&t.set(e.slot,e);return t}function hh(i,t=0){let e=t;for(;i.has(e);)e++;return e}function b0(i,t,e){let n=Qr(t),s=new Map;s.set(t,i);let r=n.get(i);if(!r)return s;let o=Math.floor(i/_.cols),a=o*_.cols,l=a+_.cols-1,c=-1;for(let h=i+1;h<=l;h++)if(!n.has(h)){c=h;break}if(c>=0){for(let h=i;h<c;h++)s.set(n.get(h),h+1);return s}for(let h=i-1;h>=a;h--)if(!n.has(h)){c=h;break}if(c>=0){for(let h=c+1;h<=i;h++)s.set(n.get(h),h-1);return s}return e!=null&&e>=0?(s.set(r,e),s):(s.set(r,hh(n,i+1)),s)}function eo(){let i=_.drag&&_.drag.plan;for(let t of Ma()){t.slot<0&&(t.slot=hh(Qr(t)));let e=i&&i.has(t)?i.get(t):t.slot;t.target.copy(iE(e,t))}_.order=Ma().sort((t,e)=>t.slot-e.slot).map(t=>t.id)}function sE(){let i=Ma(),t=-1;for(let n of i)t=Math.max(t,n.slot);let e=i.length+(_.drag?1:0);return Math.max(5,Math.ceil(e/_.cols)+1,Math.floor(t/_.cols)+1)}function rE(){let i={};for(let t of Ma())t.slot>=0&&(i[t.id]=t.slot);return i}function wd(){eo(),_.cb.onOrder&&_.cb.onOrder(_.order.slice(),fE(),rE())}function no(i,t){i.body&&_.world.removeBody(i.body);let e=new te({mass:t==="dyn"?1:0,type:t==="dyn"?te.DYNAMIC:te.KINEMATIC,material:_.physMat,linearDamping:.08,angularDamping:.12,allowSleep:!0,sleepSpeedLimit:.25,sleepTimeLimit:.6});return e.addShape(new Tn(new C(i.w/2,i.h/2,i.t/2))),e.position.copy(i.grp.position),e.quaternion.copy(i.grp.quaternion),e.userData={book:i},t==="dyn"&&e.addEventListener("collide",n=>oE(i,n)),_.world.addBody(e),i.body=e,e}function oE(i,t){let e=t.body.userData?.book,n=0;try{n=Math.abs(t.contact.getImpactVelocityAlongNormal())}catch{}n>2.2&&_.cb.onImpact&&_.cb.onImpact(Math.min(1,n/10)),e&&e.state==="shelf"&&!e.ash&&n>4.2&&_.knock.push({b:e,v:i.body.velocity.clone()})}function lh(i,t,e){i.state="loose";let n=no(i,"dyn");t&&n.velocity.copy(t),e&&n.angularVelocity.copy(e),n.wakeUp()}var ch=new ks,Rd=new gt;function w0(i,t){let e=_.canvas.getBoundingClientRect();Rd.set((i-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1)}function aE(i,t){w0(i,t),ch.setFromCamera(Rd,_.camera);let e=[];for(let r of _.books.values())r.grp.visible&&e.push(r.grp);let n=ch.intersectObjects(e,!0)[0];if(!n)return null;let s=n.object;for(;s&&!s.userData.id;)s=s.parent;return s?_.books.get(s.userData.id):null}function lE(i,t){let e=_.canvas.getBoundingClientRect(),n=null,s=70;for(let r of _.books.values()){if(r.state!=="loose"||!r.body||r.body.velocity.length()<.6)continue;let o=r.grp.position.clone().project(_.camera),a=(o.x+1)/2*e.width+e.left,l=(1-o.y)/2*e.height+e.top,c=Math.hypot(a-i,l-t);c<s&&(s=c,n=r)}return n}function Cd(i,t,e){w0(i,t),ch.setFromCamera(Rd,_.camera);let n=new yn(new N(0,0,1),-e),s=new N;return ch.ray.intersectPlane(n,s)||s.set(0,0,e)}function cE(i){if(_.active&&_.view==="hoops"&&_.mode==="hoops"&&_.hoop&&!_.xfading){_.canvas.setPointerCapture?.(i.pointerId),_.hptr={id:i.pointerId,sx:i.clientX,sy:i.clientY},n0(_.hoop,i.clientX,i.clientY);return}if(_.active&&!_.opening&&_.mode==="home"&&_.view==="nook"){_.canvas.setPointerCapture?.(i.pointerId),_.ptr={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),sx:i.clientX,sy:i.clientY,hist:[],mode:"pending",book:null,homeOnly:!0};return}if(!_.active||_.opening||_.mode!=="library"||_.view!=="room")return;_.canvas.setPointerCapture?.(i.pointerId);let t={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),sx:i.clientX,sy:i.clientY,hist:[],mode:"pending"};if(t.book=aE(i.clientX,i.clientY)||lE(i.clientX,i.clientY),_.ptr=t,_.scrollVel=0,t.book&&t.book.state==="loose"&&t.book.body&&t.book.body.velocity.length()>.6){x0(t);return}t.book&&(t.timer=setTimeout(()=>{_.ptr===t&&t.mode==="pending"&&x0(t)},230))}function hE(i){if(_.hptr&&_.hptr.id===i.pointerId){i0(_.hoop,i.clientX,i.clientY);return}let t=_.ptr;if(!t||t.id!==i.pointerId)return;let e=performance.now();for(t.hist.push({x:i.clientX,y:i.clientY,t:e});t.hist.length>8;)t.hist.shift();let n=i.clientX-t.sx,s=i.clientY-t.sy;if(t.mode==="pending"&&Math.hypot(n,s)>9&&(clearTimeout(t.timer),t.mode=Math.abs(n)>Math.abs(s)*1.4?"hswipe":"scroll"),t.mode==="scroll"&&!t.homeOnly)_.scroll=sn(_.scroll-(i.clientY-t.y)*_.wpp,_.scrollMin-.4,_.scrollMax+.4),_.dirty=!0;else if(t.mode==="hold"){let r=Cd(i.clientX,i.clientY,ba);_.drag.goal.copy(r),_.drag.sx=i.clientX,_.drag.sy=i.clientY,Pd()}t.x=i.clientX,t.y=i.clientY}function uE(i){let t=i.hist;if(t.length<2)return{vx:0,vy:0};let e=t[0],n=t[t.length-1],s=Math.max(16,n.t-e.t)/1e3;return performance.now()-n.t>90?{vx:0,vy:0}:{vx:(n.x-e.x)/s,vy:(n.y-e.y)/s}}function g0(i){if(_.hptr&&_.hptr.id===i.pointerId){let n=_.hptr;_.hptr=null;let s=i.clientX-n.sx,r=i.clientY-n.sy;if(Math.abs(s)>80&&Math.abs(s)>Math.abs(r)*2){_.hoop.aim=null,_.cb.onSwipe&&_.cb.onSwipe(s<0?1:-1);return}s0(_.hoop,i.clientX,i.clientY,wa);return}let t=_.ptr;if(!t||t.id!==i.pointerId)return;_.ptr=null,clearTimeout(t.timer);let e=uE(t);if(t.mode==="pending"){t.book&&_.cb.onOpen&&_.cb.onOpen(t.book.id);return}if(!(t.homeOnly&&t.mode!=="hswipe")){if(t.mode==="scroll"){_.scrollVel=-e.vy*_.wpp;return}if(t.mode==="hswipe"){let n=i.clientX-t.sx;Math.abs(n)>60&&_.cb.onSwipe&&_.cb.onSwipe(n<0?1:-1);return}t.mode==="hold"&&Id(i.clientX,i.clientY,e)}}function x0(i){let t=i.book;if(t.ash){i.mode="none",_.cb.onMenu&&_.cb.onMenu(t.id);return}i.mode="hold";let e=t.state==="shelf";t.body&&t.state==="loose"&&(_.world.removeBody(t.body),t.body=null),t.state="held";let n=Cd(i.x,i.y,ba);_.drag={b:t,goal:n,insert:void 0,plan:null,from:e?t.slot:-1,sx:i.x,sy:i.y,x0:i.x,y0:i.y,wasShelf:e,prev:t.grp.position.clone()},no(t,"kin"),_.cb.onHold&&_.cb.onHold(!0),navigator.vibrate&&navigator.vibrate(8),Pd(),_.dirty=!0}function E0(i,t){let e=_.optEl;if(!e)return!1;let n=e.getBoundingClientRect();return i>n.left-20&&i<n.right+20&&t>n.top-20&&t<n.bottom+30}function dE(i){let t=Math.floor((_.caseTop-i.y)/$n);if(t<0||t>=_.rows||Math.abs(i.x)>_.caseW/2+.2)return null;let e=sn(Math.floor((i.x+_.caseW/2-.08)/Td),0,_.cols-1);return t*_.cols+e}function Pd(){let i=_.drag;if(!i)return;let t=E0(i.sx,i.sy);_.optEl&&_.optEl.classList.toggle("hot",t);let e=t?null:dE(i.goal);e!==i.insert&&(i.insert=e,i.plan=e==null?null:b0(e,i.b,i.from),eo())}function Id(i,t,e){let n=_.drag,s=n.b,r=n.plan;_.drag=null,_.cb.onHold&&_.cb.onHold(!1);let o=Math.hypot(e.vx,e.vy),l=n.x0!=null&&Math.hypot(i-n.x0,t-n.y0)<14&&o<400||E0(i,t),c=_.wpp;if(l)y0(s,n.wasShelf?n.from:-1),_.cb.onMenu&&_.cb.onMenu(s.id);else if(o>650){let h=new C(e.vx*c*1.15,-e.vy*c*1.15+2,-(1.5+Math.random()*2.5)),f=o*c*.9;s.slot=-1,lh(s,h,new C((Math.random()-.5)*f,(Math.random()-.5)*f,(Math.random()-.5)*f)),s.coverVel+=.4}else if(r){for(let[h,f]of r)h.slot=f;y0(s,r.get(s))}else s.slot=-1,lh(s,new C(e.vx*c*.5,-e.vy*c*.5,-1),null);S0(),wd(),_.dirty=!0}function y0(i,t){i.body&&(_.world.removeBody(i.body),i.body=null),i.state="shelf",i.slot=t!=null&&t>=0&&!Qr(i).has(t)?t:hh(Qr(i)),no(i,"kin")}function fE(){let i={};for(let t of _.books.values())if(t.state==="loose"&&t.body){let e=t.body.position,n=t.body.quaternion;i[t.id]=[e.x,e.y,e.z,n.x,n.y,n.z,n.w].map(s=>+s.toFixed(3))}return i}function S0(){let i=sE();i!==_.rows&&(Ad(i),eo(),T0())}function T0(){let i=_.visH;isFinite(_.scroll)||(_.scroll=0),isFinite(i)&&(_.scrollMin=0,_.scrollMax=Math.max(0,_.caseTop-_.floorY+.9-(i-_.insetTopW-_.insetBotW)),_.scroll=sn(_.scroll,_.scrollMin,_.scrollMax))}function to(){let i=_.canvas.clientWidth,t=_.canvas.clientHeight;!i||!t||(_.renderer.setSize(i,t,!1),_.camera.aspect=i/t,_.camera.fov=44,pE(i,t),_.view&&_.view!=="room"&&Nd())}function pE(i,t){let e=_.camera.fov*Math.PI/180,n=_.caseW+di*2+.45;_.dist=n/(2*Math.tan(e/2)*_.camera.aspect),_.visH=2*_.dist*Math.tan(e/2),_.wpp=_.visH/t,_.insetTopW=_.insetTop*_.wpp,_.insetBotW=_.insetBot*_.wpp,_.camera.updateProjectionMatrix(),_.scene.fog.near=_.dist+1.5,_.scene.fog.far=_.dist+14,_.dust.material.uniforms.uBox.value.set(6,7,4);let s=_.key.shadow.camera;s.top=_.visH/2+.8,s.bottom=-_.visH/2-.8,s.left=-2.8,s.right=2.8,s.far=20,s.updateProjectionMatrix(),_.dust.material.uniforms.uPx.value=_.renderer.getPixelRatio()*t/700,T0(),_.dirty=!0}function mE(i){let e=_.caseTop+.55-_.scroll+_.insetTopW-_.visH/2,n={p:new N(0,e+.12,jr+_.dist),t:new N(0,e,0)},s={p:new N(-.5,_.caseTop-1.2,jr+_.dist+3.2),t:new N(.2,_.caseTop-1.9,0)},r=bd(_.modeT);return i.p.lerpVectors(s.p,n.p,r),i.t.lerpVectors(s.t,n.t,r),i}function gE(i){let t=_.books.get(i);return!t||_.opening?Promise.resolve(!1):new Promise(e=>{_.opening={b:t,t0:performance.now(),from:t.grp.position.clone(),fromQ:t.grp.quaternion.clone(),res:e,fired:!1,sparks:[]},t.body&&(_.world.removeBody(t.body),t.body=null),t.state="opening",_.dirty=!0,xE()})}function xE(){let t=new Ae,e=new Float32Array(120);t.setAttribute("position",new Le(e,3));let n=new qn({map:_.tex.dot,color:16767120,size:.05,transparent:!0,depthWrite:!1,blending:qe,opacity:0}),s=new Un(t,n);s.frustumCulled=!1,_.scene.add(s);let r=[];for(let o=0;o<40;o++){let a=Math.random()*Qs,l=.4+Math.random()*1.2;r.push(new N(Math.cos(a)*l,Math.sin(a)*l+.6,(Math.random()-.2)*.6))}_.sparks={pts:s,vel:r,t:0,started:!1}}function yE(i,t){let e=_.opening;if(!e){v0(t);return}let n=e.b,s=(i-e.t0)/1e3,r=_.camera,o=new N;r.getWorldDirection(o);let a=new N().crossVectors(o,r.up).normalize(),l=Math.tan(r.fov*Math.PI/360),c=Math.max(2.2,2*n.w/(.88*2*l*r.aspect));e.od=c;let h=r.position.clone().addScaledVector(o,c),f=r.quaternion.clone(),d=.5,p=1.25,m=1.75;if(s<d){let y=G1(s/d);n.grp.position.lerpVectors(e.from,h,y),n.grp.position.y+=Math.sin(y*Math.PI)*.25,n.grp.quaternion.slerpQuaternions(e.fromQ,f,y),n.grp.scale.setScalar(1+y*.05),_.dim=y*.82}else if(s<p){let y=bd((s-d)/(p-d));if(n.grp.position.copy(h).addScaledVector(a,n.w/2*y),n.grp.quaternion.copy(f),n.coverAng=-Math.PI*.985*y,n.glow.material.opacity=sn((s-d-.25)/.4,0,1)*.95,!e.fired&&s>d+.15&&(e.fired=!0,_.cb.onOpenStart&&_.cb.onOpenStart(n.id)),_.sparks&&!_.sparks.started&&s>d+.3){_.sparks.started=!0;let g=n.grp.position.clone().addScaledVector(o,-.05),x=_.sparks.pts.geometry.attributes.position;for(let v=0;v<x.count;v++)x.setXYZ(v,g.x+n.w/2,g.y,g.z);_.sparks.pts.material.opacity=1,x.needsUpdate=!0}}else if(s<m){let y=bd((s-p)/(m-p)),g=h.clone().addScaledVector(a,n.w/2),x=r.position.clone().addScaledVector(o,.3);n.grp.position.lerpVectors(g,x,y),n.grp.quaternion.copy(f),_.fade=sn((s-p-.22)/.28,0,1)}else{_.fade=1;let y=e.res;_.opening=null,y(!0)}v0(t)}function v0(i){if(!_.sparks||!_.sparks.started)return;let t=_.sparks;t.t+=i;let e=t.pts.geometry.attributes.position;for(let n=0;n<e.count;n++)e.setXYZ(n,e.getX(n)+t.vel[n].x*i,e.getY(n)+t.vel[n].y*i,e.getZ(n)+t.vel[n].z*i),t.vel[n].y-=.6*i;e.needsUpdate=!0,t.pts.material.opacity=Math.max(0,1-t.t/1.1),t.t>1.2&&A0()}function A0(){_.sparks&&(_.scene.remove(_.sparks.pts),_.sparks.pts.geometry.dispose(),_.sparks.pts.material.dispose(),_.sparks=null)}function vE(i){let t=_.books.get(i);if(!t)return;A0(),t.coverAng=0,t.backAng=0,t.frontV=t.backV=0,t.glow.material.opacity=0,t.grp.scale.setScalar(1),t.state==="opening"&&(t.state="shelf",(t.slot<0||Qr(t).has(t.slot))&&(t.slot=hh(Qr(t))),no(t,"kin")),eo();let e=t.target;t.grp.position.copy(e),_.dim=0,_.fade=0,_.dirty=!0}function Ed(){return _.hoop||(_.hoop=t0(_,{woodMat:Ms,glowTex:_.tex.glow,dotTex:_.tex.dot}),_.hoopBest&&(_.hoop.best=_.hoopBest),ya(_.hoop)),_.hoop}function Sd(){return _.nook&&(_.nook.wood||!_.woodReady)||(_.nook&&(_.scene.remove(_.nook.G),_.nook.G.traverse(i=>{i.geometry&&i.geometry.dispose()})),_.nook=d0(_,{woodMat:Ms,glowTex:_.tex.glow,shaftTex:_.tex.shaft,rugTex:_.tex.rug,paperTex:_.tex.paper}),_.nook.wood=!!_.woodReady),_.nook}function Nd(){let i=_.key.shadow.camera;if(_.view==="nook"){_.scene.fog.near=7,_.scene.fog.far=24,i.top=5,i.bottom=-3,i.left=-4,i.right=4,i.far=22,_.camera.fov=50,_.dust.material.uniforms.uBox.value.set(5,5,6),i.updateProjectionMatrix(),_.camera.updateProjectionMatrix();return}if(_.view==="hoops")_.scene.fog.near=16,_.scene.fog.far=40,i.top=6,i.bottom=-6,i.left=-7,i.right=7,i.far=30,_.camera.fov=58;else{_.camera.fov=44,to();return}i.updateProjectionMatrix(),_.camera.updateProjectionMatrix(),_.dust.material.uniforms.uBox.value.set(9,6,9)}function wa(i){_.cb.onHoop&&_.cb.onHoop(i,Md(_.hoop))}var ui={p:new N,t:new N},_a=new Ve,ah=new Ge;function R0(i){if(!_.active){_.raf=0;return}_.raf=requestAnimationFrame(R0);let t=Math.min(.05,(i-(_.last||i))/1e3);_.last=i;let e=_.canvas.clientWidth,n=_.canvas.clientHeight;e&&n&&(e!==_.lastW||n!==_.lastH)&&(_.lastW=e,_.lastH=n,to()),_.time+=t;let s=_.mode==="hoops"?"hoops":_.mode==="home"?"nook":"room";s!==_.view?(_.xfading=!0,_.xf=Math.min(1,_.xf+t/.22),_.xf>=1&&(s==="hoops"&&Ed(),s==="nook"&&Sd(),_.view=s,Nd())):_.xf>0&&(_.xf=Math.max(0,_.xf-t/.3),_.xf===0&&(_.xfading=!1));let r=1;if(_.modeT!==r&&(_.modeT=r>_.modeT?Math.min(1,_.modeT+t/.55):Math.max(0,_.modeT-t/.55)),isFinite(_.scroll)||(_.scroll=0),isFinite(_.scrollVel)||(_.scrollVel=0),(!_.ptr||_.ptr.mode!=="scroll")&&(_.scroll+=_.scrollVel*t,_.scrollVel*=Math.pow(.04,t),_.scroll<_.scrollMin&&(_.scroll=va(_.scroll,_.scrollMin,1-Math.pow(5e-4,t)),_.scrollVel=0),_.scroll>_.scrollMax&&(_.scroll=va(_.scroll,_.scrollMax,1-Math.pow(5e-4,t)),_.scrollVel=0)),_.drag){let h=_.canvas.clientHeight,f=_.drag.sy,d=90;f<_.insetTop+d?_.scroll=sn(_.scroll-(1-(f-_.insetTop)/d)*3.5*t,_.scrollMin,_.scrollMax):f>h-_.insetBot-d&&(_.scroll=sn(_.scroll+(1-(h-_.insetBot-f)/d)*3.5*t,_.scrollMin,_.scrollMax)),_.drag.goal.copy(Cd(_.drag.sx,_.drag.sy,ba)),Pd()}if(_.view==="hoops"&&_.hoop)ui.p.copy(_.hoop.cam.p),ui.t.copy(_.hoop.cam.t);else if(_.view==="nook"&&_.nook)Sd(),ui.p.copy(_.nook.pose.p),ui.t.copy(_.nook.pose.t),ui.p.x+=Math.sin(_.time*.11)*.08,ui.p.y+=Math.sin(_.time*.17)*.04;else if(_.closeup){let h=_.closeup.grp.position;ui.t.copy(h),ui.p.set(h.x-1.5,h.y+.35,h.z+2.4)}else mE(ui);for(_.camera.position.copy(ui.p),_.camera.position.x+=Math.sin(_.time*.23)*.012,_.camera.position.y+=Math.sin(_.time*.31)*.008,_.camera.lookAt(ui.t);_.knock.length;){let h=_.knock.shift();if(h.b.state!=="shelf")continue;h.b.slot=-1;let f=h.v;lh(h.b,new C(f.x*.5,f.y*.3+1,f.z*.5),new C(Math.random()*3,Math.random()*3,Math.random()*3)),wd()}if(_.drag){let h=_.drag.b,f=h.grp,d=f.position.clone();f.position.lerp(_.drag.goal,1-Math.pow(1e-4,t));let p=f.position.clone().sub(d).divideScalar(Math.max(t,.001));ah.set(sn(-p.y*.05,-.5,.5)+.15,sn(p.x*.04,-.5,.5),sn(-p.x*.06,-.6,.6)),_a.setFromEuler(ah),f.quaternion.slerp(_a,1-Math.pow(.002,t)),f.scale.setScalar(va(f.scale.x,1.12,1-Math.pow(.001,t))),h.body&&(h.body.position.copy(f.position),h.body.quaternion.copy(f.quaternion),h.body.velocity.set(p.x,p.y,p.z)),h.coverVel+=sn(p.length()*.02,0,.3)*t*8}let o=!1;for(let h of _.books.values())if(h.state==="loose"&&h.body&&h.body.sleepState!==te.SLEEPING){o=!0;break}o||_.drag?(_.world.step(1/60,t,3),_.dirty=!0,_.settled=!1):_.settled||(_.settled=!0,wd());for(let h of _.books.values()){if(h.state==="shelf"){let f=h.grp;f.position.lerp(h.target,1-Math.pow(2e-5,t)),ah.set(h.lean,h.yaw,0),_a.setFromEuler(ah),f.quaternion.slerp(_a,1-Math.pow(5e-4,t)),f.scale.setScalar(va(f.scale.x,1,1-Math.pow(.001,t))),h.body&&(h.body.position.copy(h.target),h.body.quaternion.copy(_a)),h.plate.visible=!0,h.plate.position.set(h.target.x,h.target.y-h.h/2-js*.62,hn/2+.046),h.plate.scale.setScalar(.85)}else if(h.plate.visible=!1,h.state==="loose"&&h.body){h.grp.position.copy(h.body.position),h.grp.quaternion.copy(h.body.quaternion),h.grp.scale.setScalar(va(h.grp.scale.x,1,.2));let f=h.body.angularVelocity.length(),d=h.body.velocity.length();h.body.sleepState!==te.SLEEPING&&(h.coverVel+=sn(f*.05+d*.02,0,.6)*t*10)}if(h.state!=="opening"){let f=sn(h.coverVel,0,1.3);h.coverVel*=Math.pow(.08,t);let d=-f*(.75+.25*Math.sin(_.time*7.1+h.ph)),p=f*(.6+.4*Math.sin(_.time*5.7+h.ph*1.7));h.frontV+=((d-h.coverAng)*70-h.frontV*9)*t,h.coverAng=sn(h.coverAng+h.frontV*t,-2.9,0),h.backV+=((p-h.backAng)*55-h.backV*8)*t,h.backAng=sn(h.backAng+h.backV*t,0,2.9),(h.coverAng===0||h.coverAng===-2.9)&&(h.frontV*=-.3),(h.backAng===0||h.backAng===2.9)&&(h.backV*=-.3)}h.hinge.rotation.y=h.coverAng,h.backHinge.rotation.y=h.backAng}yE(i,t),_.view==="hoops"&&_.hoop&&o0(_.hoop,t,_.camera,wa);let a=_.camera.position.y-.12;if(_.view==="nook"&&_.nook){let h=Jr;f0(_.nook,_.time),_.key.position.set(h-1.6,6.5,-4.5),_.key.target.position.set(h+.6,0,2.2),_.key.target.updateMatrixWorld(),_.lampL.position.copy(_.nook.lampPos),_.lampR.position.set(h+1.6,2.6,2.2)}else if(_.view==="hoops"){let h=Ki;_.key.position.set(h-4,9,7),_.key.target.position.set(h,1.5,1.5),_.key.target.updateMatrixWorld(),_.lampL.position.set(h-2.6,3.6,.6),_.lampR.position.set(h+2.6,3.2,1.2)}else _.key.position.set(-3.2,a+4.5,4.5),_.key.target.position.set(.3,a-.6,0),_.key.target.updateMatrixWorld(),_.lampL.position.set(-_.caseW/2-.1,a+1.1,1.4),_.lampR.position.set(_.caseW/2+.2,a-1.2,1.5);let l=.9+Math.sin(_.time*7.3)*.04+Math.sin(_.time*13.1)*.03+Math.sin(_.time*2.1)*.03;_.lampL.intensity=2.3*l,_.lampR.intensity=1.7*(1.9-l);for(let h of _.sconces){let f=.85+Math.sin(_.time*9+h.ph)*.08+Math.sin(_.time*23+h.ph)*.05;h.flame.material.opacity=f,h.core.scale.set(.16*f,.24*f,1)}_.shafts.visible=_.view==="room",_.view==="hoops"?_.shafts.position.set(Ki-1,2.5,1.5):_.shafts.position.set(_.camera.position.x*.5,_.camera.position.y+.4,jr+.5),_.shafts.children.forEach((h,f)=>{h.material.opacity=(.055+Math.sin(_.time*.4+f*1.7)*.02)*(1-_.dim)});let c=_.dust.material.uniforms;c.uTime.value=_.time,c.uOrigin.value.set(_.camera.position.x,_.camera.position.y-.3,jr+1.2),c.uFocus.value=_.dist*.55,c.uAlpha.value=1-_.dim*.7,_.dimPlane.material.opacity=_.dim,_.dimPlane.position.copy(_.camera.position).add(new N(0,0,-(_.opening&&_.opening.od||3)-.5).applyQuaternion(_.camera.quaternion)),_.dimPlane.quaternion.copy(_.camera.quaternion),_.canvas.style.opacity=String(1-Math.max(_.fade,_.xf)),_.renderer.render(_.scene,_.camera)}function _E(i,t){let e=new Hr({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1});e.setPixelRatio(Math.min(devicePixelRatio||1,2)),e.outputColorSpace=Ee,e.toneMapping=Ws,e.toneMappingExposure=1.45,e.shadowMap.enabled=!0,e.shadowMap.type=Hs;let n=new Oi;n.background=new vt(853764),n.fog=new Ls(853764,12,30);let s=new ln(44,1,.05,80),r=new $r({gravity:new C(0,V1,0)});r.allowSleep=!0,r.broadphase=new Yr(r);let o=new ci("m");r.addContactMaterial(new li(o,o,{friction:.45,restitution:.22})),r.defaultContactMaterial.friction=.45,_={canvas:i,renderer:e,scene:n,camera:s,world:r,physMat:o,cb:t||{},books:new Map,order:[],cols:3,rows:0,caseBodies:[],knock:[],scroll:0,scrollVel:0,scrollMin:0,scrollMax:0,insetTop:120,insetBot:100,mode:"library",view:"room",xf:0,xfading:!1,modeT:1,time:0,active:!1,dim:0,fade:0,dirty:!0,settled:!0,sconces:[]},_.tex={wood:p0(t.assetBase+"wood.jpg"),woodBump:p0(t.assetBase+"wood_bump.jpg",!1),edge:W1(),paper:q1(),dot:_0(),glow:Y1(),rug:nE()},_.paperInside=new Dt({map:_.tex.paper,roughness:.95}),n.add(new Vi(16769720,2757640,.75));let a=new zs(16766362,3.2);a.castShadow=!0,a.shadow.mapSize.set(1024,1024);let l=a.shadow.camera;l.left=-3,l.right=3,l.top=4,l.bottom=-4,l.near=1,l.far=14,a.shadow.bias=-8e-4,a.shadow.normalBias=.02,a.shadow.radius=4,n.add(a),n.add(a.target),_.key=a,_.lampL=new Sn(16751168,2.3,5.5,1.6),n.add(_.lampL),_.lampR=new Sn(16747056,1.7,5,1.6),n.add(_.lampR);let c=new Me,h=X1();_.tex.shaft=h;for(let f=0;f<3;f++){let d=new nt(new $t(.55+f*.25,7),new Je({map:h,color:16765066,transparent:!0,opacity:.06,depthWrite:!1,blending:qe,side:Xe}));d.position.set(-1.3+f*.75,1.6,-.2-f*.25),d.rotation.z=-.55,c.add(d)}n.add(c),_.shafts=c,_.dust=J1(260),n.add(_.dust),_.dimPlane=new nt(new $t(30,30),new Je({color:525314,transparent:!0,opacity:0,depthWrite:!1})),_.dimPlane.renderOrder=5,n.add(_.dimPlane),Ad(4),_.optEl=document.createElement("div"),_.optEl.className="l3-opt",_.optEl.innerHTML="<span>\u22EF</span> Book options",_.optEl.hidden=!0,i.parentElement.appendChild(_.optEl),i.style.touchAction="none",i.addEventListener("pointerdown",cE),i.addEventListener("pointermove",hE),i.addEventListener("pointerup",g0),i.addEventListener("pointercancel",g0),addEventListener("resize",()=>setTimeout(to,50)),to()}function ME(i,t={}){if(!_)return;t.cols&&t.cols!==_.cols&&(_.cols=t.cols);let e=new Set(i.map(a=>a.id));for(let[a,l]of _.books)e.has(a)||(m0(l),_.books.delete(a));let n=t.loose||{};for(let a of i){let l=_.books.get(a.id);if(l&&l.state==="shelf"&&(l.info.swell||0)!==(a.swell||0)){let c=l.slot;m0(l),_.books.delete(a.id),l=null,_.reslot=_.reslot||{},_.reslot[a.id]=c}if(l)M0(l,a);else{l=Q1(a),_.books.set(a.id,l),_.reslot&&_.reslot[a.id]!=null&&(l.slot=_.reslot[a.id],delete _.reslot[a.id]);let c=n[a.id];c&&(l.grp.position.set(c[0],c[1],c[2]),l.grp.quaternion.set(c[3],c[4],c[5],c[6]),lh(l))}}let s=t.slots||{},r=new Set;for(let a of i){let l=_.books.get(a.id);if(l.state!=="shelf")continue;let c=s[a.id];Number.isInteger(c)&&c>=0&&!r.has(c)?(l.slot=c,r.add(c)):l.slot>=0&&!r.has(l.slot)?r.add(l.slot):l.slot=-1}for(let a of i){let l=_.books.get(a.id);if(l.state==="shelf"&&l.slot<0){let c=0;for(;r.has(c);)c++;l.slot=c,r.add(c)}}for(let a of _.books.values())a.state==="shelf"&&!a.body&&no(a,"kin");let o=!_.rows||_.firstLayout!==!0;if(S0(),eo(),to(),o){for(let a of _.books.values())a.state==="shelf"&&a.grp.position.copy(a.target);_.firstLayout=!0}for(let a of _.books.values())a.state==="shelf"&&a.grp.position.lengthSq()===0&&a.grp.position.copy(a.target);_.dirty=!0}function bE(i,t){_&&(_.insetTop=i,_.insetBot=t,to())}function wE(i,t){_&&(_.mode=i,t&&(_.view=i==="hoops"?"hoops":i==="home"?"nook":"room",_.view==="hoops"&&Ed(),_.view==="nook"&&Sd(),Nd()),i==="hoops"&&_.woodReady&&Ed())}function EE(i){_&&_.hoop&&(oh(_.hoop,_.hoop.spot+i),wa({type:"spot"}))}function SE(){_&&_.hoop&&(a0(_.hoop),wa({type:"reset"}))}function TE(){return _&&_.hoop?Md(_.hoop):null}function AE(i){_&&(_.hoopBest=i,_.hoop&&(_.hoop.best=Math.max(_.hoop.best,i)))}function RE(i,t){_&&_.hoop&&(ya(_.hoop),_.hoop.ready.position.copy(_.camera.position).add(new N(0,-.34,-.85).applyQuaternion(_.camera.quaternion)),_d(_.hoop,i,t,wa))}function CE(i){_&&(_.active=i,i&&!_.raf&&(_.last=0,_.raf=requestAnimationFrame(R0)))}function PE(i){return gE(i)}function IE(i){vE(i)}function NE(i){_&&_.optEl&&(_.optEl.hidden=!i,_.optEl.classList.remove("hot"))}function LE(i){let t=_&&_.books.get(i);if(!t)return null;let e=t.grp.position.clone().project(_.camera),n=_.canvas.getBoundingClientRect();return{x:(e.x+1)/2*n.width+n.left,y:(1-e.y)/2*n.height+n.top}}function FE(){_&&(_.scroll=0,_.scrollVel=0)}function BE(){return _?{calls:_.renderer.info.render.calls,tris:_.renderer.info.render.triangles,books:_.books.size,rows:_.rows,scroll:_.scroll,scrollMax:_.scrollMax,order:_.order.slice(),states:[..._.books.values()].map(i=>i.state)}:null}function DE(){return _}function UE(i,t,e){let n=_.books.get(i);n&&(_.drag={b:n,goal:n.grp.position.clone(),insert:null,sx:0,sy:0,wasShelf:!0,from:n.slot},n.state="held",n.grp.position.z=ba,no(n,"kin"),Id(200,400,{vx:t,vy:e}))}function OE(i,t){let e=_.books.get(i);if(!e)return;let n=e.state==="shelf"?e.slot:-1;e.state="held",_.drag={b:e,goal:e.grp.position.clone(),insert:t,plan:b0(t,e,n),from:n,sx:0,sy:0,wasShelf:n>=0},Id(200,400,{vx:0,vy:0})}function zE(i){let t=_.books.get(i);_.closeup=t}var sf={};mf(sf,{_burn:()=>aT,_close:()=>uT,_hold:()=>oT,_poke:()=>rT,_screen:()=>iT,_soak:()=>hT,_standScreen:()=>lT,_throw:()=>sT,_throwBall:()=>cT,active:()=>nT,close:()=>KS,init:()=>$S,open:()=>JS,refreshPages:()=>QS,setPage:()=>jS,setView:()=>tT,state:()=>eT,turnPage:()=>ph});var Jn=Math.PI,uh=(i,t,e)=>Math.max(t,Math.min(e,i));function bs(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ea(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Sa(i,t=!0,e){let n=new On(i);return t&&(n.colorSpace=Ee),n.anisotropy=8,e&&(n.wrapS=n.wrapT=wn),n}var dt={porchY:0,edgeZ:-1.3,eaveZ:-1.65,eaveY:1.5,groundY:-.5,porchW:4.5,puddles:[{x:.1,z:-5.6,rx:1.35,rz:.85},{x:-2.25,z:-4.3,rx:.55,rz:.3},{x:2.5,z:-7.3,rx:.75,rz:.38}]};function Fd(i,t,e=0){for(let n of dt.puddles)if(((i-n.x)/(n.rx+e))**2+((t-n.z)/(n.rz+e))**2<.8)return n;return null}dt.cols=[];var Qi=new N,Be=new N,dh=new N;function Bd(i,t,e,n=.35,s=new N){let r=null;for(let o of dt.cols){let a,l;if(o.t==="box"){let h=Math.cos(o.ry||0),f=Math.sin(o.ry||0),d=i.x-o.x,p=i.z-o.z,m=d*h-p*f,y=d*f+p*h,g=i.y-o.y;if(Math.abs(m)>o.hx+e||Math.abs(g)>o.hy+e||Math.abs(y)>o.hz+e)continue;let x=uh(m,-o.hx,o.hx),v=uh(g,-o.hy,o.hy),w=uh(y,-o.hz,o.hz);if(Be.set(m-x,g-v,y-w),a=Be.length(),a>e)continue;if(a<1e-6){let S=o.hx-Math.abs(m),M=o.hy-Math.abs(g),E=o.hz-Math.abs(y);S<M&&S<E?Be.set(Math.sign(m)||1,0,0):M<E?Be.set(0,Math.sign(g)||1,0):Be.set(0,0,Math.sign(y)||1),l=e+Math.min(S,M,E)}else Be.divideScalar(a),l=e-a;let b=Be.x*h+Be.z*f,T=-Be.x*f+Be.z*h;Be.set(b,Be.y,T)}else if(o.t==="ell"){let h=o.rx+e,f=o.ry+e,d=o.rz+e,p=(i.x-o.x)/h,m=(i.y-o.y)/f,y=(i.z-o.z)/d,g=Math.hypot(p,m,y);if(g>=1)continue;Be.set(p/h,m/f,y/d),Be.lengthSq()<1e-12&&Be.set(0,1,0),Be.normalize();let x=g>1e-6?1/g:1;dh.set(o.x+(i.x-o.x)*x,o.y+(i.y-o.y)*x,o.z+(i.z-o.z)*x),i.copy(dh),l=0}else{Qi.set(o.bx-o.ax,o.by-o.ay,o.bz-o.az);let h=Qi.lengthSq(),f=uh(((i.x-o.ax)*Qi.x+(i.y-o.ay)*Qi.y+(i.z-o.az)*Qi.z)/h,0,1);if(dh.set(o.ax+Qi.x*f,o.ay+Qi.y*f,o.az+Qi.z*f),Be.copy(i).sub(dh),a=Be.length(),a>=o.r+e)continue;a<1e-6?Be.set(0,0,1):Be.divideScalar(a),l=o.r+e-a}l&&i.addScaledVector(Be,l);let c=t.dot(Be);if(c<0){t.addScaledVector(Be,-(1+n)*c);let h=Qi.copy(t).addScaledVector(Be,-t.dot(Be));t.addScaledVector(h,-.2)}r=s.copy(Be)}return r}var F0=`
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}`;function kE(){let t=Ea(1024,1024),e=Ea(1024,1024),n=t.getContext("2d"),s=e.getContext("2d"),r=bs(41);n.fillStyle="#4b4c4a",n.fillRect(0,0,1024,1024),s.fillStyle="#808080",s.fillRect(0,0,1024,1024);for(let o=0;o<1024;o+=16){for(let[a,l,c]of[["rgba(0,0,0,.28)",0,5],["rgba(255,255,255,.07)",7,4]]){n.strokeStyle=a,n.lineWidth=c,n.beginPath();for(let h=0;h<=1024;h+=16){let f=o+l+Math.sin(h*.011+o*.3)*1.2;h?n.lineTo(h,f):n.moveTo(h,f)}n.stroke()}s.strokeStyle="rgba(0,0,0,.55)",s.lineWidth=6,s.beginPath(),s.moveTo(0,o+1),s.lineTo(1024,o+1),s.stroke(),s.strokeStyle="rgba(255,255,255,.35)",s.lineWidth=5,s.beginPath(),s.moveTo(0,o+9),s.lineTo(1024,o+9),s.stroke()}for(let o=0;o<26e3;o++){let a=r()*1024,l=r()*1024,c=1+r()*2.6,h=30+r()*45,f=r()<.5;n.fillStyle=`hsl(${30+r()*30},${4+r()*6}%,${f?h*.7:h}%)`,n.beginPath(),n.ellipse(a,l,c,c*(.6+r()*.4),r()*3,0,7),n.fill(),r()<.3&&(n.fillStyle="rgba(255,255,255,.18)",n.fillRect(a-c*.3,l-c*.5,1,1)),s.fillStyle=`rgba(255,255,255,${.1+r()*.2})`,s.beginPath(),s.arc(a,l,c,0,7),s.fill()}return{map:Sa(t,!0,1),bump:Sa(e,!1,1)}}function Dd(i,t,e,n=256,s=6e3){let r=Ea(n,n),o=r.getContext("2d"),a=bs(e);o.fillStyle=i,o.fillRect(0,0,n,n);for(let l=0;l<s;l++){let c=a();o.fillStyle=t(c,a),o.fillRect(a()*n,a()*n,1+a()*3,1+a()*3)}return Sa(r,!0,1)}var HE=()=>Dd("#3e5a26",(i,t)=>`hsla(${80+t()*30},${35+t()*25}%,${16+i*26}%,.7)`,7,256,9e3),fh=(i,t)=>Dd(`hsl(${i},38%,${t}%)`,(e,n)=>`hsla(${i-10+n()*25},${30+n()*30}%,${t*.5+e*t*1.1}%,.75)`,i|0,256,7e3),VE=()=>Dd("#6c6d68",(i,t)=>t()<.12?`hsla(90,30%,${25+i*15}%,.5)`:`hsla(40,${t()*8}%,${25+i*45}%,.45)`,13,256,9e3);function C0(){let i=Ea(256,512),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,512);e.addColorStop(0,"#f6d9a2"),e.addColorStop(1,"#e8b56a"),t.fillStyle=e,t.fillRect(0,0,256,512),t.strokeStyle="#3a2716",t.lineWidth=7;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,512),t.stroke();for(let n=0;n<=512;n+=64)t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();return Sa(i)}function GE(i=3,t=.18,e=3.1){let n=new fs(1,i),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r),c=1+t*(Math.sin(o*e*1.7+a*2.3)*Math.sin(a*e*1.3+l*2.9)*Math.sin(l*e*1.9+o*1.1))+t*.5*Math.sin(o*11+l*13+a*7);s.setXYZ(r,o*c,a*c,l*c)}return n.computeVertexNormals(),n}function P0(i,t=.6){let e=new fs(1,2),n=e.attributes.position,s=i*1.37;for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),l=n.getZ(r),c=1+.22*Math.sin(o*2.3+s)*Math.cos(l*2.1-s)+.1*Math.sin(a*5+o*4+s);n.setXYZ(r,o*c,Math.max(-.2,a)*c*t,l*c)}return e.computeVertexNormals(),e}function WE(i,t){let e=i.attributes.position,n=[],s=t*2.1;for(let a=0;a<e.count;a+=3){let l=[0,1,2].map(d=>new N().fromBufferAttribute(e,a+d)),c=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0])).normalize(),h=l[0].clone().add(l[1]).add(l[2]).divideScalar(3),f=.74+.13*Math.sin(h.x*5+s)*Math.cos(h.z*4-s)+.06*Math.sin(h.x*13+h.z*11);if(!(c.y<f))for(let d of l){let p=d.length()||1;n.push(d.x*(1+.035/p),d.y*(1+.035/p)+.006,d.z*(1+.035/p))}}let r=new Ae;r.setAttribute("position",new fe(n,3)),r.computeVertexNormals();let o=[];for(let a=0;a<n.length;a+=3)o.push(n[a]*.8+.5,n[a+2]*.8+.5);return r.setAttribute("uv",new fe(o,2)),r}function I0(){return new Ke({uniforms:{T:{value:0}},side:je,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision mediump float;varying vec3 vD;uniform float T;${F0}
void main(){float y=vD.y;vec2 q=vD.xz/(max(y,0.)+.18)*1.4+vec2(T*.012,T*.004);
 float c=fbm(q)*.75+fbm(q*2.7-vec2(T*.02,0.))*.35;
 vec3 lo=vec3(.42,.46,.49),hi=vec3(.74,.77,.79);
 vec3 col=mix(lo,hi,smoothstep(.35,.85,c));
 col=mix(col,vec3(.6,.64,.66),smoothstep(.25,-.02,y)); // rain haze at the horizon
 gl_FragColor=vec4(col,1.);}`})}function qE(i,t){return new Ke({uniforms:{T:i.T,IMP:i.IMP,C:{value:new Pe(t.x,t.z,t.rx,t.rz)},FOG:i.FOG},transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW;varying float vZ;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 v=viewMatrix*w;vZ=-v.z;gl_Position=projectionMatrix*v;}",fragmentShader:`precision highp float;varying vec3 vW;varying float vZ;uniform float T;uniform vec4 IMP[6];uniform vec4 C;uniform vec4 FOG;${F0}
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
}`})}function N0(i,t,e){let n=bs(e.seed||5),s=new Float32Array(i*6),r=new Float32Array(i*8),o=new Float32Array(i*2);for(let h=0;h<i;h++){let f=e.xs?e.xs(h,n):t.x0+n()*(t.x1-t.x0),d=e.zs?e.zs(h,n):t.z0+Math.pow(n(),e.bias||1.5)*(t.z1-t.z0),p=n(),m=e.sp*(.8+n()*.4);for(let y=0;y<2;y++)r.set([f,p,d,m],(h*2+y)*4),o[h*2+y]=y}let a=new Ae;a.setAttribute("position",new Le(s,3)),a.setAttribute("a",new Le(r,4)),a.setAttribute("e",new Le(o,1));let l=new Ke({uniforms:{T:e.T,Y0:{value:t.y0},Y1:{value:t.y1},LEN:{value:e.len},AL:{value:e.alpha}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 a;attribute float e;uniform float T,Y0,Y1,LEN;varying float vA;
void main(){float H=Y1-Y0;float y=Y0+mod(a.y*H-T*a.w,H);vec3 p=vec3(a.x+(y-Y0)*.04,y+e*LEN*a.w/7.,a.z);
 vA=1.-e*.85;vec4 mv=modelViewMatrix*vec4(p,1.);vA*=smoothstep(30.,6.,-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:"precision mediump float;varying float vA;uniform float AL;void main(){gl_FragColor=vec4(.82,.86,.9,vA*AL);}"}),c=new Bs(a,l);return c.frustumCulled=!1,c}var B0={value:600};function L0(i,t,e,n=1){let s=bs(77),r=new Float32Array(i*3),o=new Float32Array(i);for(let h=0;h<i;h++){let f=e(s);r.set(f,h*3),o[h]=s()}let a=new Ae;a.setAttribute("position",new Le(r,3)),a.setAttribute("s",new Le(o,1));let l=new Ke({uniforms:{T:t,SZ:{value:n},PX:B0},transparent:!0,depthWrite:!1,vertexShader:`attribute float s;uniform float T,SZ,PX;varying float vT;
float hh(float n){return fract(sin(n)*43758.5453);}
void main(){float c=T*1.6+s*17.;float k=floor(c);vT=fract(c);vec3 p=position+vec3(hh(k+s*91.)-.5,0.,hh(k*1.3+s*37.)-.5)*.6;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(.02+vT*.09)*SZ*PX/-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:`precision mediump float;varying float vT;void main(){vec2 q=gl_PointCoord*2.-1.;q.y*=2.4;float d=length(q);
 float a=smoothstep(.55,.85,d)*smoothstep(1.,.85,d)*(1.-vT)*.55;if(a<.01)discard;gl_FragColor=vec4(.85,.88,.9,a);}`}),c=new Un(a,l);return c.frustumCulled=!1,c}function D0(i,t,e){let n=new Me;i.add(n);let s={value:0},r={value:Array.from({length:6},()=>new Pe(0,0,-99,0))},o={value:new Pe(.486,.525,.545,24)},a={T:s,IMP:r,FOG:o},l=null;try{let X=new Oi;X.add(new nt(new vn(10,32,16),I0()));let J=new nt(new ki(10,24),new Je({color:1842971}));J.rotation.x=-Jn/2,J.position.y=-.4,X.add(J);let q=new kr(t);l=q.fromScene(X,.03).texture,q.dispose()}catch{}let c=X=>new Dt(Object.assign({envMap:l,envMapIntensity:.7},X)),h=new nt(new vn(26,32,16),I0());h.renderOrder=-1,n.add(h);let f=new yi().load(e+"wood.jpg");f.colorSpace=Ee,f.wrapS=f.wrapT=wn,f.repeat.set(3,1.4),f.anisotropy=8;let d=new yi().load(e+"wood_bump.jpg");d.wrapS=d.wrapT=wn,d.repeat.copy(f.repeat);let p=c({map:f,bumpMap:d,bumpScale:1.5,color:8018498,roughness:.42}),m=new nt(new ae(dt.porchW*2,.08,2.9),p);m.position.set(0,-.04,dt.edgeZ+1.45),n.add(m);let y=c({map:f,color:3877406,roughness:.55}),g=new nt(new ae(dt.porchW*2,.2,.14),y);g.position.set(0,-.15,dt.edgeZ+.05),n.add(g);let x=new nt(new $t(dt.porchW*2,.3),new Je({color:723464}));x.position.set(0,-.4,dt.edgeZ+.12),n.add(x),dt.cols.length=0;let v=dt.cols;for(let X of[-2.1,.4,3.3]){let J=new nt(new ae(.11,dt.eaveY+.2,.11),y);J.position.set(X,(dt.eaveY+.2)/2-.02,dt.edgeZ+.07),n.add(J),v.push({t:"box",x:X,y:J.position.y,z:dt.edgeZ+.07,hx:.055,hy:(dt.eaveY+.2)/2,hz:.055})}let w=new Dt({color:2759956,roughness:.8}),b=new nt(new $t(dt.porchW*2.2,3.6),w);b.position.set(0,dt.eaveY+.32,dt.eaveZ+1.75),b.rotation.x=Jn/2-.17,n.add(b);for(let X=-4.8;X<=4.8;X+=.32){let J=new nt(new ae(.05,.07,3.6),w);J.position.set(X,dt.eaveY+.27,dt.eaveZ+1.75),J.rotation.x=-.17,n.add(J)}let T=new nt(new ae(dt.porchW*2.2,.16,.05),y);T.position.set(0,dt.eaveY+.02,dt.eaveZ),n.add(T);let S=new nt(new ae(dt.porchW*2,.1,.1),y);S.position.set(0,dt.eaveY-.05,dt.edgeZ+.07),n.add(S),v.push({t:"box",x:0,y:dt.eaveY+.02,z:dt.eaveZ,hx:dt.porchW*1.1,hy:.08,hz:.025},{t:"box",x:0,y:dt.eaveY-.05,z:dt.edgeZ+.07,hx:dt.porchW,hy:.05,hz:.05});let M=new nt(new $t(2.6,1.85),new Dt({map:C0(),emissive:16760944,emissiveIntensity:.9,emissiveMap:null,roughness:1}));M.material.emissiveMap=M.material.map,M.position.set(1.15,.93,1.6),M.rotation.y=Jn,n.add(M);let E=kE();E.map.repeat.set(6,5),E.bump.repeat.set(6,5);let L=new nt(new $t(30,25),c({map:E.map,bumpMap:E.bump,bumpScale:2.5,color:6974052,roughness:.78,envMapIntensity:.12}));L.rotation.x=-Jn/2,L.position.set(0,dt.groundY,-12.4),n.add(L);let P=dt.puddles.map(X=>{let J=new nt(new $t(X.rx*2.3,X.rz*2.3),qE(a,X));return J.rotation.x=-Jn/2,J.position.set(X.x,dt.groundY+.006,X.z),J.renderOrder=1,n.add(J),J}),B=c({map:VE(),color:10132114,roughness:.5,envMapIntensity:.5}),k=new Dt({map:HE(),color:11057296,roughness:.95});[[-.45,-1.85,.26],[-.75,-2.55,.24],[-.5,-3.3,.27],[-.95,-4,.23],[-1.35,-4.75,.25]].forEach(([X,J,q],j)=>{let ht=new nt(P0(j+3,.25),B);ht.scale.set(q,q,q*.85),ht.position.set(X,dt.groundY-.01,J),ht.rotation.y=j,n.add(ht),v.push({t:"ell",x:X,y:dt.groundY-.01,z:J,rx:q*1.1,ry:q*.3,rz:q*1.05})}),[[1.2,-4.6,.32],[-1.9,-6,.45],[2.1,-5.4,.25],[.9,-8.2,.5],[-3.2,-7.4,.38]].forEach(([X,J,q],j)=>{let ht=P0(j+11,.7),D=new nt(ht,B);D.scale.setScalar(q),D.position.set(X,dt.groundY-.05,J),D.rotation.y=j*1.7,n.add(D);let rt=new nt(WE(ht,j+31),k);rt.scale.setScalar(q),rt.position.copy(D.position),rt.rotation.y=D.rotation.y,n.add(rt),v.push({t:"ell",x:X,y:dt.groundY-.05,z:J,rx:q*1.12,ry:q*.9,rz:q*1.12})});let O=GE(3,.12,2.4);[[1.9,-6.4,.75,.35],[-.8,-7.6,.9,.38],[2.9,-8.6,.8,.4],[-2.6,-8.4,.7,.3],[.4,-7,.45,.18]].forEach(([X,J,q,j])=>{let ht=new nt(O,k);ht.scale.set(q,j,q*.8),ht.position.set(X,dt.groundY-.03,J),n.add(ht),v.push({t:"ell",x:X,y:dt.groundY-.03,z:J,rx:q,ry:j,rz:q*.8})});let I=new Dt({map:fh(105,22),color:13161648,roughness:.9});[[2.4,-6.2,.55],[1.6,-7,.45],[-2.2,-7.2,.5],[-1.4,-8.2,.62],[3.6,-6.8,.6],[-3.5,-6,.55]].forEach(([X,J,q],j)=>{let ht=new nt(O,I);ht.scale.set(q,q*.7,q*.85),ht.position.set(X,dt.groundY+q*.35,J),ht.rotation.y=j,n.add(ht),v.push({t:"ell",x:X,y:dt.groundY+q*.35,z:J,rx:q*.95,ry:q*.7,rz:q*.9})});let U=new Me;U.position.set(-1.45,dt.groundY,-6.55),n.add(U);let z=B,W=(X,J,q=1,j=q)=>{let ht=new nt(X,z);return ht.position.y=J,ht.scale.set(q,1,j),U.add(ht),ht};W(new ue(.24,.27,.12,6),.06),W(new ue(.075,.09,.5,10),.37),W(new ue(.22,.16,.09,6),.66),W(new ae(.24,.24,.24),.82),W(new ue(.04,.36,.2,6),1.04),W(new vn(.05,10,8),1.17);let et=new Je({color:16757335});for(let X=0;X<4;X++){let J=new nt(new $t(.13,.13),et),q=X*Jn/2;J.position.set(Math.sin(q)*.1205,.82,Math.cos(q)*.1205),J.rotation.y=q,U.add(J)}let V=U.position.x,$=U.position.z,Q=dt.groundY;v.push({t:"cap",ax:V,ay:Q,az:$,bx:V,by:Q+.1,bz:$,r:.26},{t:"cap",ax:V,ay:Q,az:$,bx:V,by:Q+.62,bz:$,r:.09},{t:"cap",ax:V,ay:Q+.7,az:$,bx:V,by:Q+1.02,bz:$,r:.2},{t:"ell",x:V,y:Q+1.04,z:$,rx:.34,ry:.12,rz:.34});let at=new Sn(16754768,1.6,4,1.6);at.position.set(-1.45,dt.groundY+.82,-6.3),n.add(at);let _t=new Dt({color:2826523,roughness:.9}),tt=new Dt({map:fh(110,14),color:11846820,roughness:.9}),ft=new Dt({map:fh(88,28),color:13687984,roughness:.9}),wt=(X,J,q,j,ht,D,rt=.3)=>{let ot=bs(D),St=[];for(let Ut=0;Ut<=5;Ut++)St.push(new N(Math.sin(Ut*1.1+D)*rt*Ut/5,Ut/5*q,Math.cos(Ut*.9+D)*rt*.5*Ut/5));let xt=new ds(St),bt=new nt(new Os(xt,16,q*.03,7),_t);bt.position.set(X,dt.groundY,J),n.add(bt);for(let Ut=0;Ut<5;Ut++){let ie=xt.getPoint(Ut/5),Tt=xt.getPoint((Ut+1)/5);v.push({t:"cap",ax:X+ie.x,ay:dt.groundY+ie.y,az:J+ie.z,bx:X+Tt.x,by:dt.groundY+Tt.y,bz:J+Tt.z,r:q*.03+.01})}for(let Ut=0;Ut<ht;Ut++){let ie=.45+.55*Ut/Math.max(1,ht-1),Tt=xt.getPoint(Math.min(1,ie)),we=ot()*Jn*2,We=(1-ie)*q*.45+.15,rn=new N(Tt.x+Math.cos(we)*We,Tt.y+.05,Tt.z+Math.sin(we)*We*.6),Es=new nt(new ue(q*.008,q*.014,We,5),_t);Es.position.set(X+(Tt.x+rn.x)/2,dt.groundY+(Tt.y+rn.y)/2,J+(Tt.z+rn.z)/2),Es.lookAt(X+rn.x,dt.groundY+rn.y,J+rn.z),Es.rotateX(Jn/2),n.add(Es);let jn=(.35+ot()*.25)*q*.32+.2,Ri=new nt(O,j);Ri.scale.set(jn,jn*.38,jn*.8),Ri.position.set(X+rn.x,dt.groundY+rn.y+jn*.12,J+rn.z),Ri.rotation.y=ot()*6,n.add(Ri),v.push({t:"ell",x:Ri.position.x,y:Ri.position.y,z:Ri.position.z,rx:jn*.95,ry:jn*.38,rz:jn*.9})}let qt=xt.getPoint(1),se=new nt(O,j),pt=q*.17+.2;se.scale.set(pt,pt*.5,pt*.8),se.position.set(X+qt.x,dt.groundY+qt.y+pt*.1,J+qt.z),n.add(se),v.push({t:"ell",x:se.position.x,y:se.position.y,z:se.position.z,rx:pt*.95,ry:pt*.5,rz:pt*.85})};wt(-2.6,-8.9,2.6,tt,5,3,.5),wt(2,-9.4,3.2,ft,7,8,.35),wt(-.4,-10.2,2.2,tt,4,12,.4),wt(3.9,-7.6,2.4,tt,4,21,.6);let Bt=new Dt({map:fh(115,12),color:9083528,roughness:1});for(let X=0;X<14;X++){let J=bs(X+90),q=new nt(O,Bt),j=1.4+J()*1.4;q.scale.set(j,j*(.7+J()*.4),j),q.position.set(-11+X*1.7+J(),dt.groundY+j*.35+J()*.6,-13.5-J()*3.5),n.add(q)}for(let X=0;X<6;X++){let J=bs(X+140),q=-9+X*3.4+J(),j=2.6+J()*1.6,ht=new nt(new ue(.08,.14,j,6),_t);ht.position.set(q,dt.groundY+j/2,-12.6-J()),n.add(ht);let D=new nt(O,Bt),rt=1.4+J();D.scale.set(rt*1.3,rt*.8,rt),D.position.set(q,dt.groundY+j,-12.6),n.add(D)}let Mt=new Dt({color:8220232,roughness:.55}),zt=new ue(.02,.02,1.6,6),ge=-10.9,Wt=Math.round(16/.045),It=new hs(zt,Mt,Wt),Lt=new me;for(let X=0;X<Wt;X++)Lt.makeTranslation(-8+X*.045,dt.groundY+.8,ge+X%2*.01),It.setMatrixAt(X,Lt);n.add(It);for(let X of[.35,.95,1.45]){let J=new nt(new ue(.03,.03,16,8),Mt);J.rotation.z=Jn/2,J.position.set(0,dt.groundY+X,ge+.05),n.add(J)}for(let X=-7.2;X<=7.2;X+=1.8){let J=new nt(new ue(.045,.045,1.75,8),_t);J.position.set(X,dt.groundY+.87,ge+.07),n.add(J)}let st=new Me;st.position.set(3.4,dt.groundY,-9.6),st.rotation.y=-.5,n.add(st);let lt=new nt(new ae(1.5,1.15,1.2),new Dt({color:4865072,roughness:.9}));lt.position.y=.575,st.add(lt);let ut=new nt(new $t(.9,.55),new Je({map:C0(),color:16765072}));ut.position.set(0,.65,.601),st.add(ut);let Et=new nt(new Ho(1.25,.7,4),new Dt({color:2301980,roughness:.6,envMap:l,envMapIntensity:.4}));Et.position.y=1.5,Et.rotation.y=Jn/4,Et.scale.set(1.15,1,1),st.add(Et),v.push({t:"box",x:3.4,y:dt.groundY+.575,z:-9.6,hx:.75,hy:.575,hz:.6,ry:-.5},{t:"ell",x:3.4,y:dt.groundY+1.2,z:-9.6,rx:1.15,ry:.55,rz:1.15});let yt=new Sn(16756832,1.2,3,1.5);yt.position.set(3.2,dt.groundY+.7,-9),n.add(yt);let Zt=N0(2600,{x0:-7,x1:7,z0:dt.eaveZ-.05,z1:-15,y0:dt.groundY,y1:7},{T:s,sp:7.5,len:.2,alpha:.42,bias:1.6,seed:5});n.add(Zt);let Ot=N0(70,{y0:dt.groundY,y1:dt.eaveY-.04},{T:s,sp:4.2,len:.09,alpha:.8,seed:9,xs:(X,J)=>-4.5+X*.13+J()*.03,zs:()=>dt.eaveZ-.02});n.add(Ot);let ee=L0(700,s,X=>{let J=-1.9-Math.pow(X(),1.3)*11;return[(X()-.5)*(6+-J*1.1),dt.groundY+.01,J]});n.add(ee);let he=L0(60,s,X=>[-4.5+X()*9,dt.groundY+.01,dt.eaveZ-.02],1.3);n.add(he);let le=120,G=new Float32Array(le*3),ze=[];for(let X=0;X<le;X++)ze.push({life:9,x:0,y:-99,z:0,vx:0,vy:0,vz:0});let ce=new Ae;ce.setAttribute("position",new Le(G,3));let Se=new Un(ce,new qn({color:13621468,size:.018,transparent:!0,opacity:.8,depthWrite:!1}));Se.frustumCulled=!1,n.add(Se);let At=0,De=0;function Yt(X,J=1){let q=Math.round(14+40*J);for(let j=0;j<q;j++){let ht=ze[At=(At+1)%le],D=Math.random()*Jn*2,rt=(.4+Math.random()*1.2)*(.5+J*.6);Object.assign(ht,{life:0,x:X.x,y:dt.groundY+.02,z:X.z,vx:Math.cos(D)*rt*.6,vz:Math.sin(D)*rt*.6,vy:1+Math.random()*2.2*J})}jt(X.x,X.z,J)}function jt(X,J,q=.5){r.value[De=(De+1)%6].set(X,J,s.value,q)}let F=new Vi(12174796,3948600,1.05);n.add(F);let A=new zs(14081506,.5);A.position.set(1.5,6,-2),n.add(A);let Y=new Sn(16761992,1.3,0,1.4);Y.position.set(.4,1.3,1.2),n.add(Y);let mt=new gt;function ct(X,J,q){s.value=X,h.material.uniforms.T.value=X,q&&(t.getDrawingBufferSize(mt),B0.value=mt.y/(2*Math.tan(q.fov*Jn/360))),at.intensity=1.6*(.92+.08*Math.sin(X*9.1)*Math.sin(X*3.7));let j=Se.geometry.attributes.position;for(let ht=0;ht<le;ht++){let D=ze[ht];D.life<1.2&&(D.life+=J,D.vy-=9.8*J,D.x+=D.vx*J,D.y+=D.vy*J,D.z+=D.vz*J,D.y<dt.groundY&&(D.life=9,D.y=-99)),j.setXYZ(ht,D.x,D.life<1.2?D.y:-99,D.z)}j.needsUpdate=!0}return{grp:n,update:ct,splash:Yt,ripple:jt,envMap:l}}function U0(){let t=Ea(512,512),e=t.getContext("2d"),n=bs(4);e.fillStyle="#1d2a44",e.fillRect(0,0,512,512);let s=e.getImageData(0,0,512,512),r=s.data;for(let a=0;a<r.length;a+=4){let l=(n()-.5)*16;r[a]+=l,r[a+1]+=l,r[a+2]+=l*1.2}e.putImageData(s,0,0),e.strokeStyle="rgba(225,228,235,.75)",e.lineWidth=2.2,e.setLineDash([7,5]);for(let a=0;a<=512;a+=32)e.beginPath(),e.moveTo(a,0),e.lineTo(a,512),e.stroke(),e.beginPath(),e.moveTo(0,a),e.lineTo(512,a),e.stroke();e.setLineDash([]),e.lineWidth=2;for(let a=16;a<512;a+=32)for(let l=16;l<512;l+=32)e.beginPath(),e.moveTo(a-6,l),e.lineTo(a+6,l),e.moveTo(a,l-6),e.lineTo(a,l+6),e.stroke();return Sa(t,!0,1)}var Kt=(i,t,e)=>Math.max(t,Math.min(e,i)),ws=(i,t,e)=>i+(t-i)*e,$d=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Pt=Math.PI,u=null;function Ia(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function An(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function un(i,t=!0,e){let n=new On(i);return t&&(n.colorSpace=Ee),n.anisotropy=8,e&&(n.wrapS=n.wrapT=wn),n}function O0(i,t=0){let n=An(1024,1024),s=An(1024,1024),r=n.getContext("2d"),o=s.getContext("2d"),a=Ia(i);r.fillStyle="#2c251f",r.fillRect(0,0,1024,1024),o.fillStyle="#000",o.fillRect(0,0,1024,1024);let l=[],c=0;for(;c<1024;){let h=64+a()*60;1024-c-h<50&&(h=1024-c),l.push([c,h]),c+=h}for(let[h,f]of l){let d=-a()*120,p=d,m=[];for(;d<1024+p;){let y=f*(1+a()*1.4);m.push([d,y]),d+=y}for(let[y,g]of m)for(let x of[0,1024,-1024]){let v=y+x+3+a()*3,w=y+x+g-3-a()*3,b=h+3+a()*3,T=h+f-3-a()*3;if(w<0||v>1024)continue;let S=Math.min(w-v,T-b)*(.12+a()*.14),M=()=>(a()-.5)*8,E=[[v+S,b+M()],[(v+w)/2+M()*2,b+M()*.6],[w-S,b+M()],[w+M()*.5,b+S],[w+M()*.6,(b+T)/2],[w+M()*.5,T-S],[w-S,T+M()],[(v+w)/2,T+M()*.6],[v+S,T+M()],[v+M()*.5,T-S],[v+M()*.6,(b+T)/2],[v+M()*.5,b+S]],L=I=>{I.beginPath(),E.forEach((U,z)=>z?I.lineTo(U[0],U[1]):I.moveTo(U[0],U[1])),I.closePath()},P=20+a()*22,B=4+a()*12+t,k=26+a()*22;L(r),r.fillStyle=`hsl(${P},${B}%,${k}%)`,r.fill(),r.save(),L(r),r.clip();let O=r.createLinearGradient(v,b,w*.3+v*.7,T);O.addColorStop(0,"rgba(255,240,220,.12)"),O.addColorStop(1,"rgba(0,0,0,.18)"),r.fillStyle=O,r.fillRect(v-5,b-5,w-v+10,T-b+10);for(let I=0;I<220;I++)r.fillStyle=`rgba(${a()<.55?"0,0,0":"255,235,210"},${a()*.08})`,r.fillRect(v+a()*(w-v),b+a()*(T-b),1+a()*3,1+a()*2.5);for(let I=0;I<3;I++){r.strokeStyle="rgba(0,0,0,.22)",r.lineWidth=1,r.beginPath();let U=v+a()*(w-v),z=b+a()*(T-b);r.moveTo(U,z),r.lineTo(U+(a()-.5)*60,z+(a()-.5)*30),r.stroke()}r.lineWidth=3,r.strokeStyle="rgba(0,0,0,.2)",L(r),r.stroke(),r.restore(),L(o),o.fillStyle=`rgb(${190+a()*50|0},${190+a()*50|0},${190+a()*50|0})`,o.fill(),o.save(),L(o),o.clip(),o.lineWidth=14,o.strokeStyle="rgba(0,0,0,.55)",L(o),o.stroke();for(let I=0;I<160;I++)o.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*.12})`,o.fillRect(v+a()*(w-v),b+a()*(T-b),1+a()*3,1+a()*3);o.restore()}}return{map:un(n,!0,1),bump:un(s,!1,1)}}function XE(){let t=An(512,512),e=t.getContext("2d");e.fillStyle="#2a2e38",e.fillRect(0,0,512,512);let n=[[0,60,"rgba(70,78,96,.7)"],[90,14,"rgba(150,130,110,.45)"],[140,40,"rgba(25,28,36,.7)"],[210,8,"rgba(160,60,40,.35)"],[260,60,"rgba(70,78,96,.7)"],[350,14,"rgba(150,130,110,.45)"],[400,40,"rgba(25,28,36,.7)"],[470,8,"rgba(160,60,40,.35)"]];for(let[o,a,l]of n)e.fillStyle=l,e.fillRect(o,0,a,512),e.fillRect(0,o,512,a);let s=e.getImageData(0,0,512,512),r=s.data;for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=(a+o)%4<2?10:-10,h=(Math.random()-.5)*26+c;r[l]+=h,r[l+1]+=h,r[l+2]+=h}return e.putImageData(s,0,0),un(t,!0,1)}function YE(){let i=An(256,512),t=i.getContext("2d"),e=Ia(3);t.fillStyle="#2b1a0f",t.fillRect(0,0,256,512);for(let n=0;n<300;n++)t.fillStyle=`rgba(${e()<.5?"10,6,3":"90,60,36"},${.2+e()*.4})`,t.fillRect(e()*256,e()*512,2+e()*6,20+e()*90);return un(i,!0,1)}function ZE(){let i=An(256,512),t=i.getContext("2d"),e=Ia(9);t.fillStyle="#000",t.fillRect(0,0,256,512);for(let n=0;n<90;n++){let s=e()*256,r=e()*512;t.strokeStyle=`rgba(255,${80+e()*100|0},20,${.4+e()*.6})`,t.lineWidth=1+e()*2.5,t.beginPath(),t.moveTo(s,r),t.lineTo(s+(e()-.5)*20,r+10+e()*50),t.stroke()}return un(i,!0,1)}function $E(){let i=An(128,128),t=i.getContext("2d");t.fillStyle="#7a5030",t.fillRect(0,0,128,128);for(let e=1;e<9;e++)t.strokeStyle=`rgba(50,25,10,${.25+e%2*.2})`,t.lineWidth=2,t.beginPath(),t.arc(64,64,e*7,0,7),t.stroke();return t.strokeStyle="#140a05",t.lineWidth=10,t.beginPath(),t.arc(64,64,62,0,7),t.stroke(),un(i)}function JE(){let i=An(256,256),t=i.getContext("2d");t.fillStyle="#4a2414",t.fillRect(0,0,256,256);let e=t.getImageData(0,0,256,256),n=e.data;for(let s=0;s<n.length;s+=4){let r=(Math.random()-.5)*18;n[s]+=r,n[s+1]+=r*.7,n[s+2]+=r*.5}return t.putImageData(e,0,0),un(i,!0,1)}function KE(){let i=An(64,256),t=i.getContext("2d");t.fillStyle="#e9dcc0",t.fillRect(0,0,64,256);for(let e=0;e<64;e++)t.fillStyle=`rgba(120,95,60,${Math.random()*.35})`,t.fillRect(e,0,1,256);return un(i)}function jE(){let i=u.coverInfo&&u.coverInfo.seed||7;if(u.wetEdge&&u.wetEdge.seed===i)return u.wetEdge.t;u.wetEdge&&u.wetEdge.t.dispose();let t=256,e=512,n=An(t,e),s=n.getContext("2d"),r=Ia(i*3+1);s.fillStyle="#e4d9c2",s.fillRect(0,0,t,e);let o=[];for(let c=0;c<t;){let h=12+r()*26;o.push({u:c,w:h,ph:r()*6,sh:(r()-.5)*.16}),c+=h}let a=(c,h)=>Math.sin(h*.011+c.ph)*2.2+Math.sin(h*.037+c.ph*2)*.8;for(let c of o){s.fillStyle=c.sh>0?`rgba(255,250,236,${c.sh})`:`rgba(70,52,30,${-c.sh})`,s.beginPath();for(let f=0;f<=e;f+=8){let d=c.u+a(c,f);f?s.lineTo(d,f):s.moveTo(d,f)}for(let f=e;f>=0;f-=8)s.lineTo(c.u+c.w+a(c,f),f);s.fill();for(let f=1.5;f<c.w-1;f+=1.6+r()*1.2){s.strokeStyle=`rgba(105,82,52,${.06+r()*.16})`,s.lineWidth=.8,s.beginPath();for(let d=0;d<=e;d+=8){let p=c.u+f+a(c,d)+Math.sin(d*.05+f)*.3;d?s.lineTo(p,d):s.moveTo(p,d)}s.stroke()}let h=.8+r()*1.8;s.strokeStyle=`rgba(45,32,18,${.35+r()*.3})`,s.lineWidth=h,s.beginPath();for(let f=0;f<=e;f+=6){let d=c.u+c.w+a(c,f)*.5;f?s.lineTo(d,f):s.moveTo(d,f)}s.stroke()}for(let c=0;c<3;c++){let h=e*(.15+r()*.7);s.strokeStyle=`rgba(140,98,48,${.16+r()*.14})`,s.lineWidth=2+r()*4,s.beginPath();for(let f=0;f<=t;f+=4){let d=h+Math.sin(f*.05+c)*9+Math.sin(f*.17)*3;f?s.lineTo(f,d):s.moveTo(f,d)}s.stroke()}let l=un(n);return u.wetEdge={seed:i,t:l},l}function QE(){let i=An(128,128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),un(i)}function Ud(i){let t=An(256,380),e=t.getContext("2d");return e.fillStyle="#f4ecdc",e.fillRect(0,0,256,380),i&&(e.fillStyle="rgba(120,90,50,.45)",e.font="italic 22px Georgia,serif",e.textAlign="center",e.fillText(i,128,196)),un(t)}var G0=`
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return v;}`;function Jd(i){return new Ke({uniforms:{T:{value:0},S:{value:i},P:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision mediump float;varying vec2 vUv;uniform float T,S,P;${G0}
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
}`,transparent:!0,depthWrite:!1,blending:qe,side:Xe})}function tS(){return new Ke({uniforms:{T:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision mediump float;varying vec2 vUv;uniform float T;${G0}
void main(){vec2 p=vUv*vec2(14.,6.);float c=n(p*2.+vec2(0.,T*.2));float g=n(p*.7-vec2(T*.15,0.));
 float k=smoothstep(.45,.9,c*.6+g*.6);float e=smoothstep(.5,.1,length((vUv-.5)*vec2(1.,1.8)));
 vec3 col=mix(vec3(.08,.05,.04),vec3(1.,.32,.05),k)+vec3(1.,.7,.3)*pow(k,4.)*.6;
 gl_FragColor=vec4(col*e,e);}`,transparent:!0,depthWrite:!1})}var ne={z:-3,w:1.6,h:1.1,y0:.32,depth:.75};function z0(i,t=1.6){let e=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;for(let r=0;r<s.count;r++){let o=Math.abs(n.getX(r)),a=Math.abs(n.getY(r)),l=e.getX(r),c=e.getY(r),h=e.getZ(r);a>.5?s.setXY(r,l/t,h/t):o>.5?s.setXY(r,h/t,c/t):s.setXY(r,l/t,c/t)}return i}function io(i,t,e,n,s,r){let o=new $t(e-t,s-n);o.translate((t+e)/2,(n+s)/2,r);let a=o.attributes.uv,l=o.attributes.position;for(let c=0;c<a.count;c++)a.setXY(c,l.getX(c)/1.6,l.getY(c)/1.6);return new nt(o,i)}function eS(i,t){let e=O0(11),n=O0(23,6),s=new Dt({map:e.map,bumpMap:e.bump,bumpScale:2,roughness:.95,color:11576474}),r=new Dt({map:n.map,bumpMap:n.bump,bumpScale:2,roughness:.95,color:6180936}),{z:o,w:a,h:l,y0:c,depth:h}=ne,f=-a/2,d=a/2,p=c+l,m=4.5,y=3.4,g=new Me;i.add(g),g.add(io(s,-m,f,0,y,o),io(s,d,m,0,y,o),io(s,f,d,p,y,o),io(s,f,d,0,c,o));let x=io(r,f+.2,d-.2,c,p,o-h);g.add(x);for(let lt of[-1,1]){let ut=new $t(Math.hypot(h,.2),l),Et=new nt(ut,r);Et.position.set(lt*(a/2-.1),c+l/2,o-h/2),Et.rotation.y=lt*(Pt/2-Math.atan2(.2,h)*-1)*-1,Et.rotation.y=-lt*(Pt/2)+lt*Math.atan2(.2,h),g.add(Et)}let v=new nt(new $t(a,h),new Dt({color:2761244,roughness:1}));v.rotation.x=-Pt/2,v.position.set(0,c+.001,o-h/2),g.add(v);let w=new nt(new $t(a,h),new Dt({color:788486,roughness:1}));w.rotation.x=Pt/2,w.position.set(0,p,o-h/2),g.add(w);let b=new nt(z0(new ae(a+.5,.26,.2)),s);b.position.set(0,p+.13,o+.06),g.add(b);let T=new Dt({map:e.map,bumpMap:e.bump,bumpScale:2,roughness:.9,color:10127480}),S=new nt(z0(new ae(a+1.4,c,.75),1.1),T);S.position.set(0,c/2,o+.37),g.add(S);let M=new $e,E=new yi().load(t+"wood.jpg",lt=>{M.image=lt.image,M.needsUpdate=!0});E.colorSpace=Ee,E.wrapS=E.wrapT=wn,E.repeat.set(3,3),E.anisotropy=8;let L=new nt(new $t(12,12),new Dt({map:E,color:6965812,roughness:.8}));L.rotation.x=-Pt/2,L.position.z=-2,g.add(L),M.colorSpace=Ee,M.wrapS=M.wrapT=wn,M.repeat.set(4,.5),M.anisotropy=8;let P=new Dt({map:M,color:5913124,roughness:.75}),B=new nt(new ae(m*2,.3,.32),P);B.position.set(0,y-.15,o+.12),g.add(B);for(let lt of[-1.4,1.4]){let ut=new nt(new ae(.28,.26,4),P);ut.position.set(lt,y+.1,o+2),g.add(ut)}let k=new nt(new $t(12,8),new Dt({color:1313799,roughness:1}));k.rotation.x=Pt/2,k.position.set(0,y+.24,-1),g.add(k);for(let lt of[-1,1]){let ut=io(s,-4,4,0,y,0);ut.rotation.y=-lt*Pt/2,ut.position.set(lt*m,0,o+4),ut.scale.set(1,1,1),g.add(ut)}let O=new Dt({color:1315088,roughness:.5,metalness:.7}),I=o-h*.48,U=c+.1;for(let lt=0;lt<7;lt++){let ut=new nt(new ue(.009,.009,.34,6),O);ut.rotation.x=Pt/2,ut.position.set(-.33+lt*.11,U,I),g.add(ut)}for(let lt of[-1,1]){let ut=new nt(new ue(.011,.011,.72,6),O);ut.rotation.z=Pt/2,ut.position.set(0,U,I+lt*.17),g.add(ut);for(let Et of[-.36,.36]){let yt=new nt(new ue(.012,.012,lt>0?.26:.14,6),O);if(yt.position.set(Et,U+(lt>0?.1:.04),I+lt*.17),g.add(yt),lt>0){let Ot=new nt(new vn(.024,10,8),O);Ot.position.set(Et,U+.24,I+.17),g.add(Ot)}let Zt=new nt(new ue(.01,.01,.12,6),O);Zt.position.set(Et,c+.05,I+lt*.17),g.add(Zt)}}let z=new nt(new $t(.9,.5),tS());z.rotation.x=-Pt/2,z.position.set(0,c+.006,I),g.add(z);let W=YE(),et=ZE(),V=$E(),$=new Dt({map:W,emissiveMap:et,emissive:16742960,emissiveIntensity:1,roughness:.9,color:9075306}),Q=new Dt({map:V,emissiveMap:V,emissive:4200456,roughness:.9}),at=[[-.05,U+.06,I+.02,.62,.055,0,.25,0],[.05,U+.065,I-.06,.58,.05,0,-.4,.05],[0,U+.14,I-.02,.5,.045,.9,.1,.35]],_t=[];for(let[lt,ut,Et,yt,Zt,Ot,ee,he]of at){let le=new nt(new ue(Zt,Zt*1.08,yt,14,1),[$,Q,Q]);le.rotation.set(Ot,ee,Pt/2+he),le.position.set(lt,ut,Et),g.add(le),_t.push({m:le,r:Zt,len:yt,v:new N,roll:0,home:le.position.clone()})}let tt=[];[[0,0,.78,1.05,0],[-.12,.03,.55,.8,.6],[.14,-.03,.55,.85,-.55],[0,-.08,.7,.95,.25]].forEach(([lt,ut,Et,yt,Zt],Ot)=>{let ee=new nt(new $t(Et,yt),Jd(Ot*1.37+.2));ee.position.set(lt,U+.04+yt/2,I+ut),ee.rotation.y=Zt,ee.renderOrder=2,ee.userData.home=ee.position.clone(),g.add(ee),tt.push(ee)});let wt=QE(),Bt=new Dn(new Rn({map:wt,color:16742960,transparent:!0,opacity:.5,depthWrite:!1,blending:qe}));Bt.scale.set(2.6,2,1),Bt.position.set(0,U+.35,I-.3),g.add(Bt);let Mt=70,zt=new Float32Array(Mt*3),ge=[];for(let lt=0;lt<Mt;lt++)ge.push({life:Math.random()*3,max:1.5+Math.random()*2,x:0,y:0,z:0,vx:0,vy:0});let Wt=new Ae;Wt.setAttribute("position",new Le(zt,3));let It=new Un(Wt,new qn({map:wt,color:16752704,size:.025,transparent:!0,depthWrite:!1,blending:qe}));g.add(It);let Lt=new Sn(16754792,11,0,1.7);Lt.position.set(0,U+.45,I-.02),g.add(Lt);let st=new Sn(16742960,1.2,0,2);return st.position.set(0,U+.2,I-.1),g.add(st),i.add(new Vi(5914672,1050628,.35)),{flames:tt,ember:z,embers:It,ev:ge,fire:Lt,fire2:st,halo:Bt,logMat:$,fz:I,gy:U,logs:_t}}function nS(i){let t=new $t(1.6,1.1,40,30),e=t.attributes.position;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),l=Math.exp(-Math.pow((o-.17)/.17,2))*.07+Math.exp(-Math.pow((o+.17)/.17,2))*.07,c=Math.sin(o*9+a*4)*.012+Math.sin(o*23-a*7)*.005,h=-Math.pow(Math.max(0,Math.abs(o)-.32),2)*1.6;e.setZ(r,l*(1-Math.max(0,a-.2))+c+h)}t.computeVertexNormals();let n=XE();n.repeat.set(2.4,1.7);let s=new nt(t,new Dt({map:n,roughness:1,color:12630192}));return s.rotation.x=-Pt/2,s.position.set(0,.44,-.26),i.add(s),s}var _e={pw:.16,ph:.235},ao=.0022,iS=new vt(16769732);function W0(i){let t=new $t(_e.pw,_e.ph,24,12);return t.translate(i*_e.pw/2,0,0),t}function Kd(i,t){let e=.005*(u&&u.crinkle||0);return e?e*Math.min(1,i*3)*(Math.sin(i*34+1.3+Math.sin(t*13+i*2)*1.1)*.6+Math.sin(t*29-i*7)*.25+.5):0}function tr(i,t=0){let e=u&&u.crinkle||0;return e?(i=Kt(i,0,1),1+e*(.15+1.45*Math.pow(i,1.3))+e*.4*i*i*(Math.sin(t*31+1.7)*.6+Math.sin(t*67+i*5)*.4)):1}function k0(i,t,e){let n=i.attributes.position,s=e-4e-4;for(let r=0;r<n.count;r++){let o=Math.abs(n.getX(r))/_e.pw,a=n.getY(r);n.setZ(r,e-Math.min(e+.001,.007)*Math.exp(-o*12)+.006*Math.sin(Pt*Math.min(1,o*1.1))*(1-o*.4)+Kd(o,a)+s*(tr(o,a)-1))}n.needsUpdate=!0,i.computeVertexNormals()}function Ta(i,t){let e=u&&u.crinkle||0,n=i.geometry,s=n.attributes.position,r=n.userData.base||(n.userData.base=Float32Array.from(s.array)),o=[i.position.x,i.scale.x,i.scale.y,e].map(a=>a.toFixed(5)).join();if(i.userData.key!==o){i.userData.key=o;for(let a=0;a<s.count;a++){let l=r[a*3],c=r[a*3+1],h=r[a*3+2],f=i.position.x+l*i.scale.x,d=Math.abs(f)/_e.pw,p=c*i.scale.y,m=h+.5;if(h=-.5+m*tr(d,p),e){let y=Math.pow(Kt(l*t+.5,0,1),6);l+=t*e*y*.035*Math.sin(Pt*m)*(.65+.35*Math.sin(p*53+2))}s.setXYZ(a,l,c,h)}s.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingSphere()}}function lo(i=Xn){let t=u&&u.look||Aa.fire;return new Dt({roughness:.92,color:t.paper,emissive:t.emi,emissiveIntensity:t.ei,side:i,alphaTest:.5})}var Aa={fire:{paper:new vt(16777215),emi:iS,ei:.3,cover:new vt(16767152),coverEi:.22,lamp:[16758904,.8],glow:[16747072,1.4]},rain:{paper:new vt(11581375),emi:new vt(10003634),ei:.05,cover:new vt(10465474),coverEi:.06,lamp:[12109526,.35],glow:[9348282,.45]}};function sS(){let i=new ae(1,1,1,14,10,4),t=i.attributes.normal,e=i.attributes.uv,n=i.attributes.position;for(let s=0;s<t.count;s++)Math.abs(t.getY(s))>.5&&e.setXY(s,n.getZ(s)+.5,n.getX(s)+.5);return i}function rS(i){let t=new Me;i.add(t);let e=new Dt({map:JE(),roughness:.7,side:Xe}),n=new Dt({map:KE(),roughness:.95}),s=new Dt({roughness:.55,color:16777215,emissive:16767152,emissiveIntensity:.22}),r=new Dt({map:u.endpaper,roughness:.95}),o=new nt(new ae(1,1,.003),e);o.position.z=-.0025,t.add(o);let a=new Me;t.add(a);let l=new nt(new ae(1,1,.003),[e,e,e,e,s,r]);a.add(l);let c=new nt(new ue(.01,.01,1,12,1,!1,0,Pt),e);c.rotation.y=Pt/2,c.position.z=-.004,t.add(c);let h=new nt(new ue(1,1,1,16,1,!0,0,Pt),e);h.rotation.y=Pt,h.visible=!1,t.add(h);let f=[-1,1].map(P=>{let B=new nt(sS(),n);return t.add(B),B}),d=P=>{let B=new nt(W0(P),lo());return t.add(B),B},p=d(-1),m=d(1),y=new Me;t.add(y);let g=new $t(_e.pw,_e.ph,32,10),x=g.clone(),v=x.attributes.uv;for(let P=0;P<v.count;P++)v.setX(P,1-v.getX(P));let w=new nt(g,lo(Xn)),b=new nt(x,lo(je));w.visible=b.visible=!1,t.add(w,b);let T=new Ve().setFromEuler(new Ge(fg,0,0)),S=P=>P.applyQuaternion(T).add(ho),M=new Sn(16758904,.8,1.3,1.2);M.position.copy(S(new N(-.2,.28,.38))),i.add(M);let E=new Sn(16747072,1.4,1.4,1.4);E.position.copy(S(new N(.35,.05,.5))),i.add(E);let L=new Dt({roughness:1,alphaTest:.5,color:16777215});return{grp:t,stubs:y,left:p,right:m,blocks:f,turnF:w,turnB:b,lamp:M,glow:E,back:o,hinge:a,front:l,spine:c,spineC:h,coverMat:s,edge:n,dryEdge:n.map,leather:e,body:L,inside:r,shrink:1}}function oS(){let i=u.book,{pw:t,ph:e}=_e,n=t+ao,s=e+ao*2;i.back.scale.set(n,s,1),i.back.position.x=n/2,i.front.scale.set(n,s,1),i.front.position.x=n/2,i.spine.scale.y=s,i.spineC.scale.y=s,i.blocks.forEach((r,o)=>{let a=o?1:-1;r.scale.x=t-.022,r.scale.y=e-.003,r.position.x=a*(t/2+.0095)})}function q0(i){let t=u.cache;if(i<u.first||i>=u.num)return i<u.first?u.endBurnt||u.endpaper:u.blank;let e=t.get(i);if(!e){let n=u.stale.get(i);u.stale.delete(i),e={tex:null,loading:!0,used:0,old:n},t.set(i,e),Promise.resolve(u.hooks.pageCanvas&&u.hooks.pageCanvas(i,1100,{side:yh(i)})).then(s=>{if(!(!u||!s||u.cache.get(i)!==e)){if(e.loading=!1,e.tex=un(s),e.tex.anisotropy=u.renderer.capabilities.getMaxAnisotropy(),e.old){let r=e.old;e.old=null,setTimeout(()=>r.dispose(),0)}for(let r of u.mats)r.userData.p===i&&In(r,i)}}).catch(()=>{e.loading=!1})}if(e.used=performance.now(),t.size>10){let n=[...t.entries()].filter(([s])=>!u.mats.some(r=>r.userData.p===s)).sort((s,r)=>s[1].used-r[1].used);for(;t.size>10&&n.length;){let[s,r]=n.shift();r.tex&&r.tex.dispose(),r.old&&r.old.dispose(),t.delete(s)}}return e.tex||e.old||u.loadingTex}function In(i,t){i.userData.p=t;let e=q0(t);i.map=e,i.emissiveMap=e,i.needsUpdate=!0}var kd=i=>i-u.first>>1;function X0(){let i=bS(),t=[];u.gone=new Set;let e=n=>{let s=i[n];return s&&!s.taped||u.tornNow&&u.tornNow.has(n)};for(let n=u.first;n<u.num;n+=2)e(n)||n+1<u.num&&e(n+1)?u.gone.add(kd(n)):t.push(n,n+1);u.seq=t,u.real=t.filter(n=>n<u.num).length}var oo=i=>i<0?u.first-1:i<u.seq.length?u.seq[i]:u.num,ns=i=>oo(2*i-1),is=i=>oo(2*i),mh=i=>is(i)<u.num,aS=()=>u.seq?u.real:u.num-u.first;function lS(i){if(i<u.first)return-1;let t=u.seq.indexOf(i);return t>=0?t:(t=u.seq.findIndex(e=>e>i),t<0?Math.max(0,u.real-1):t)}function cS(){let i=u.spread;for(let t of[oo(2*i+1),oo(2*i+2),oo(2*i-2),oo(2*i-3)])t>=u.first&&t<u.num&&q0(t)}function hS(i){let t=u.stubTex;if(t.has(i))return t.get(i);let e={t:null};return t.set(i,e),Promise.resolve(u.hooks.pageCanvas&&u.hooks.pageCanvas(i,360,{raw:!0})).then(n=>{if(!(!u||u.stubTex!==t||!n)){e.t=un(n);for(let s of u.stubs.children)s.userData.p===i&&(s.material.map=s.material.emissiveMap=e.t,s.material.color.copy(u.look.paper),s.material.needsUpdate=!0)}}).catch(()=>{}),e}function Y0(){for(let i of[...u.stubs.children])u.stubs.remove(i),i.geometry.dispose(),i.material.dispose()}function uS(i){if(Y0(),!u.gone||!u.gone.size)return;let t=ns(i),e=is(i),n=t>=u.first?kd(t):-1,s=e<u.num?kd(e):1e9,r=[...u.gone].filter(f=>f>n&&f<s).sort((f,d)=>f-d);if(!r.length)return;r.length>14&&(r=r.filter((f,d)=>d%Math.ceil(r.length/14)===0));let{pw:o,ph:a}=_e,l=f=>f+4e-4-Math.min(f+.0014,.007),c=Math.max(-6e-4,Math.min(l(u.lift.l),l(u.lift.r)))+5e-4,h=r.length;r.forEach((f,d)=>{let p=u.first+2*f,m=f*7.31+3,y=1.5+.9*(Math.sin(m*5.3)*.5+.5),g=new $t(1,1,1,Ti),x=g.attributes.position,v=g.attributes.uv;for(let E=0;E<=Ti;E++)for(let L=0;L<=1;L++){let P=1-E/Ti,B=L?Hd(P,m)*y+Math.sin(P*23+m)*.012:0,k=E*2+L;x.setXYZ(k,o*B,(P-.5)*a,0),v.setXY(k,B,P)}x.needsUpdate=v.needsUpdate=!0,g.computeVertexNormals();let w=hS(p),b=lo(Xe);b.alphaTest=0,w.t?b.map=b.emissiveMap=w.t:b.color.copy(u.look.paper).multiplyScalar(.95);let T=new nt(g,b);T.userData.p=p;let S=h>1?d/(h-1):.5,M=Pt*(.36+.28*S)+Math.sin(m*3.7)*.06;T.position.set((S-.5)*.0012,0,c),T.rotation.y=-M,u.stubs.add(T)})}var Z0=i=>Math.floor((Math.max(lS(i),0)+1)/2),$0=()=>Math.floor(u.real/2);function uo(i){u.spread=i=Kt(i,0,$0()),In(u.book.left.material,ns(i)),In(u.book.right.material,is(i));let t=u.real>0?Kt(2*i/u.real,0,1):0,e=Kt((u.first+aS())*9e-5,.006,.028);u.lift.T=e;let n=Math.max(.0012,e*t),s=Math.max(.0012,e*(1-t));u.lift.l=n,u.lift.r=s;let[r,o]=u.book.blocks;r.scale.z=n,r.position.z=n/2,o.scale.z=s,o.position.z=s/2,Ta(r,-1),Ta(o,1),k0(u.book.left.geometry,-1,n+4e-4),k0(u.book.right.geometry,1,s+4e-4),uS(i),cS()}function jd(i){let{pw:t}=_e,e=[u.book.turnF.geometry,u.book.turnB.geometry],n=ws(u.lift.r,u.lift.l,i/Pt)+.0012,s=33,r=t/(s-1),o=Math.sin(i)*.9,a=[],l=[],c=0,h=n;for(let d=0;d<s;d++){let p=d/(s-1);a.push(c),l.push(h);let m=i+o*p*p*(u.turn&&u.turn.dir<0?-1:1);c+=Math.cos(m)*r,h+=Math.sin(m)*r}let f=ws(u.lift.r,u.lift.l,i/Pt);for(let d of e){let p=d.attributes.position;for(let m=0;m<p.count;m++){let y=m%s,g=y/(s-1),x=p.getY(m);p.setX(m,a[y]),p.setZ(m,l[y]+Kd(g,x)+f*(tr(g,x)-1))}p.needsUpdate=!0,d.computeVertexNormals()}}function J0(i){let t=u.spread;if(i>0&&t>=$0()||i<0&&t<=0)return null;let e=u.book;return i>0?(In(e.turnF.material,is(t)),In(e.turnB.material,ns(t+1)),In(e.right.material,is(t+1))):(In(e.turnF.material,is(t-1)),In(e.turnB.material,ns(t)),In(e.left.material,ns(t-1))),e.turnF.visible=e.turnB.visible=!0,u.turn={dir:i,theta:i>0?0:Pt,target:null,from:t,follow:u.view.side===(i>0?1:-1)?u.view.side:0},jd(u.turn.theta),u.turn}function dS(i){let t=u.turn;if(!t)return;u.turn=null;let e=u.book;e.turnF.visible=e.turnB.visible=!1,uo(i?t.from+t.dir:t.from),t.follow&&(i&&(u.view.side=-t.follow),Vn(!0)),i&&(u.hooks.onTurn&&u.hooks.onTurn(t.dir),vh())}function fS(i){let t=u.turn;if(!t||t.target==null)return;let e=t.target-t.theta;t.theta+=Math.sign(e)*Math.min(Math.abs(e),5.5*i*(.35+Math.abs(e))),jd(t.theta),Math.abs(t.target-t.theta)<.002&&dS(t.target===(t.dir>0?Pt:0))}function ph(i){if(u.turn||u.rip||u.soaking||u.closed||u.fly||u.burning||u.toss||u.grounded)return!1;let t=J0(i);return t?(t.target=i>0?Pt:0,!0):!1}function vh(){let i=u.spread,e=u.view.side<0?ns(i):is(i);e>=u.num&&(e=ns(i)),e<u.first&&(e=u.first),u.page=Kt(e,0,u.num-1),u.hooks.onPage&&u.hooks.onPage(u.page)}function Ra(){u.turn||u.rip||u.fly||u.burning||u.soaking||u.ashes||(u.viewBefore=u.view.side,u.cover.target=0,u.closing=!0,Nn(0),u.hooks.sfx&&u.hooks.sfx("swish"))}function K0(){u.cover.target=Pt,u.closed=!1,u.viewBefore&&Nn(u.viewBefore),u.hooks.sfx&&u.hooks.sfx("swish")}function pS(){return-(_e.pw+ao)/2*(1-u.cover.ang/Pt)}function j0(){let i=tf().q;return{p:ho.clone().add(new N(pS(),0,0).applyQuaternion(i)),q:i}}function Q0(i){let t=u.cover,e=u.book;if(t.ang!==t.target){let m=t.target-t.ang;t.ang+=Math.sign(m)*Math.min(Math.abs(m),i*4.2*(.3+Math.abs(m)/Pt)),Math.abs(t.target-t.ang)<.003&&(t.ang=t.target)}t.ang===0&&u.closing&&(u.closing=!1,u.closed=!0);let n=t.ang/Pt,s=ws(u.lift.T,u.lift.r,n),r=e.blocks[1];r.scale.z=s,r.position.z=s/2;let o=t.ang<=Pt*.5,{pw:a}=_e,l=a/2+.0095+(a-.022)*e.shrink/2,c=o?.003:a/2+.0095-(a-.022)*e.shrink/2;r.scale.x=l-c,r.position.x=(c+l)/2,Ta(r,1);let h=s*tr(0),f=Math.atan2(s*(tr(1)-tr(0)),a)*(1-n);e.hinge.rotation.y=-(t.ang+f),e.hinge.position.z=ws(h+.0017,-.0025,n);let d=t.ang>Pt-.01;e.left.visible=d,e.blocks[0].visible=d,e.right.visible=!o,e.stubs.visible=d;let p=u.burnL<.6;if(e.spine.visible=p&&!o,e.spineC.visible=p&&o,o){let y=h+.0034,g=(y- -.004)/2;e.spineC.position.set(.0015,0,-.004+g),e.spineC.scale.x=.0035+g*.55,e.spineC.scale.z=g}if(!u.fly&&!u.burning&&!u.soaking&&!u.lifting&&!u.toss&&!u.grounded){let m=j0();e.grp.position.copy(m.p),e.grp.quaternion.copy(m.q)}}function mS(){let i=u.hooks.coverInfo?u.hooks.coverInfo():null;if(!i)return;u.coverInfo=i,u.burnL=i.burn||0,u.wetL=i.wet||0,u.crinkle=i.crinkle||0,u.charrer=null,Qd(),u.endBurnt=null,u.book.inside.map=u.endpaper,u.book.inside.alphaTest=0,u.book.inside.needsUpdate=!0;let t=e=>{if(!(!u||u.coverInfo!==i)&&(u.charrer=u.hooks.makeCharrer?u.hooks.makeCharrer(e,i.seed,i.title):null,!!u.charrer&&(_h(u.burnL,!1,0),u.burnL>=.999&&(u.ashes=!0,u.ashGlow=0,u.book.grp.visible=!1,tg(ho.clone().add(new N(0,-.03,.02)),1.4),Ie("Only ashes left. Tap here to buy a new copy",!0)),u.coverTex&&u.coverTex.dispose(),u.coverTex=un(u.charrer.canvas),u.book.coverMat.map=u.coverTex,u.book.coverMat.emissiveMap=u.coverTex,u.book.coverMat.needsUpdate=!0,gh(u.burnL),u.burnL>0&&u.hooks.charPage))){let n=An(u.endpaper.image.width*2,u.endpaper.image.height*2);n.getContext("2d").drawImage(u.endpaper.image,0,0,n.width,n.height),Promise.resolve(u.hooks.charPage(n,-1)).then(()=>{if(!(!u||u.coverInfo!==i)){u.endBurnt=un(n),u.book.inside.map=u.endBurnt,u.book.inside.alphaTest=.5,u.book.inside.needsUpdate=!0;for(let s of u.mats)s.userData.p!=null&&s.userData.p<u.first&&In(s,s.userData.p)}})}};if(i.src){let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=i.src}else t(null)}function _h(i,t,e){u.charrer.set(i,t,e),(u.wetL>0||u.crinkle>0)&&u.hooks.wetCover&&u.hooks.wetCover(u.charrer.canvas,u.wetL,u.crinkle,u.coverInfo?u.coverInfo.seed:1)}function gS(){if(!u.charrer)return;let i=u.charrer.canvas,t=i.width,e=i.height;(!u.bodyCv||u.bodyCv.width!==t||u.bodyCv.height!==e)&&(u.bodyCv=An(t,e),u.bodyTex&&u.bodyTex.dispose(),u.bodyTex=un(u.bodyCv),u.book.body.map=u.bodyTex,u.book.body.needsUpdate=!0);let n=i.getContext("2d").getImageData(0,0,t,e),s=n.data;for(let r=0;r<s.length;r+=4){let o=(r*2654435761>>>24)/255;s[r]=18+o*22,s[r+1]=13+o*14,s[r+2]=10+o*10}u.bodyCv.getContext("2d").putImageData(n,0,0),u.bodyTex.needsUpdate=!0}function gh(i){let t=Kt(i/.7,0,1),e=u.book;e.edge.color.copy(new vt(1,1,1).lerp(new vt(.26,.17,.11),Math.pow(t,.8))),e.leather.color.copy(new vt(1,1,1).lerp(new vt(.3,.22,.17),t));let n=1-.3*Kt((i-.4)/.6,0,1);e.back.scale.x=(_e.pw+ao)*n,e.back.scale.y=(_e.ph+ao*2)*n,e.back.position.x=(_e.pw+ao)/2,e.blocks.forEach(l=>{l.scale.y=(_e.ph-.003)*n}),e.shrink=n,Ta(e.blocks[0],-1),Ta(e.blocks[1],1),e.coverMat.alphaTest=i>.4?.5:0,e.coverMat.needsUpdate=!0;let s=i>.45&&u.charrer;s&&gS(),e.blocks.forEach(l=>{l.material=s?e.body:e.edge}),e.back.material=s?e.body:e.leather;for(let l=0;l<4;l++)e.front.material[l]=s?e.body:e.leather;e.front.material[5]=s?e.body:e.inside,i>.7&&e.edge.color.lerp(new vt(.08,.06,.05),Kt((i-.7)/.2,0,1));let r=u.wetL||0,o=u.crinkle||0,a=o>.02?jE():e.dryEdge;e.edge.map!==a&&(e.edge.map=a,e.edge.needsUpdate=!0),(r||o)&&(e.edge.color.multiply(new vt(1,1,1).lerp(new vt(.9,.82,.64),o*.6).lerp(new vt(.62,.62,.58),r*.8)),e.leather.color.multiplyScalar(1-.45*r))}function Qd(){gh(u.burnL);let i=Math.round((u.crinkle||0)*30);i!==u.swellK&&(u.swellK=i,u.turn||uo(u.spread))}function Ca(){let i=Math.round(u.burnL*100),t=u.burnL;return`${t<.3?`Scorched ${i}%`:t<.7?`On fire! ${i}%`:`Charred black ${i}%`}. Tap the book to pull it out, or tap here to grab the poker`}function Ie(i,t){u.label.textContent=i||"",u.label.style.opacity=i?1:0,u.label.style.pointerEvents=t?"auto":"none",u.labelAct=typeof t=="function"?t:t?()=>u.hooks.onNewCopy&&u.hooks.onNewCopy():null}function xS(){let i=new vn(1,24,12,0,Pt*2,0,Pt/2),t=i.attributes.position;for(let h=0;h<t.count;h++){let f=t.getX(h),d=t.getY(h),p=t.getZ(h),m=1+.25*Math.sin(f*9)*Math.cos(p*7)+.15*Math.sin(f*23+p*19);t.setXYZ(h,f*m,d*.35*m,p*m)}i.computeVertexNormals();let e=An(256,256),n=e.getContext("2d"),s=An(256,256),r=s.getContext("2d"),o=Ia(5);n.fillStyle="#8f8b86",n.fillRect(0,0,256,256),r.fillStyle="#000",r.fillRect(0,0,256,256);for(let h=0;h<9e3;h++){let f=o(),d=f<.14?14+o()*18:f<.34?80+o()*14:46+o()*30;n.fillStyle=`hsla(30,${o()*6}%,${d}%,${.35+o()*.5})`,n.fillRect(o()*256,o()*256,1+o()*3,1+o()*2)}for(let h=0;h<30;h++)n.fillStyle=`rgba(${14+o()*20|0},${11+o()*12|0},${9+o()*8|0},.85)`,n.beginPath(),n.ellipse(o()*256,o()*256,2+o()*7,1+o()*3,o()*3,0,7),n.fill();for(let h=0;h<70;h++){let f=o()*256,d=o()*256,p=1+o()*3.5,m=r.createRadialGradient(f,d,0,f,d,p*2.2);m.addColorStop(0,"rgba(255,170,90,1)"),m.addColorStop(1,"rgba(255,60,0,0)"),r.fillStyle=m,r.fillRect(f-p*3,d-p*3,p*6,p*6)}let a=un(e,!0,1),l=un(s,!0,1);a.repeat.set(2,2),l.repeat.set(2,2);let c=new nt(i,new Dt({map:a,color:11187390,roughness:1,emissive:16734746,emissiveMap:l,emissiveIntensity:0}));return c.visible=!1,u.scene.add(c),c}function tg(i,t){let e=u.ash;e.visible=t>0,e.position.copy(i),e.position.y-=.02,e.scale.set(.09*t+.001,.09*t+.001,.07*t+.001)}function eg(i,t){let e=Kt(-t,0,4.5)*(u.env==="rain"?1.25:1),n=Kt(i*1.4,-2.2,2.2);u.lifting=null,u.watch=null,u.toss={v:new N(n*.95,.45+e*1.15,-e*1.85),w:new N(-1.5-e*1.6+(Math.random()-.5)*2,n*1.5+(Math.random()-.5),(Math.random()-.5)*3),still:0,inBox:!1},Vn(),u.hooks.sfx&&u.hooks.sfx("tap")}var Od=()=>Na()+.1;function yS(i){let t=u.toss;if(!t)return;if(u.env==="rain")return GS(i);let e=u.book.grp,n=.06,s=ne.y0+ne.h,r=ne.z+.745,o=(ne.w+1.4)/2,a=!1,l=0,c=4,h=i/c;for(let f=0;f<c;f++){let d=e.position,p=d.z;t.v.y-=9.8*h,d.addScaledVector(t.v,h),t.w.lengthSq()>1e-4&&e.rotateOnWorldAxis(t.w.clone().normalize(),t.w.length()*h);let m=Math.abs(d.x)<ne.w/2-.07&&d.y<s-.05&&d.y>ne.y0-.05;if(p-n>=ne.z&&d.z-n<ne.z&&!m&&(d.z=ne.z+n,l=Math.max(l,Math.abs(t.v.z)),t.v.z=-t.v.z*.3,t.v.x*=.8,t.w.multiplyScalar(.6)),d.z<ne.z){t.inBox=!0;let y=ne.z-ne.depth+.09,g=ne.w/2-.12;d.z<y&&(d.z=y,l=Math.max(l,Math.abs(t.v.z)),t.v.z=-t.v.z*.3),Math.abs(d.x)>g&&(d.x=Math.sign(d.x)*g,t.v.x=-t.v.x*.3),d.y>s-.06&&(d.y=s-.06,t.v.y=-Math.abs(t.v.y)*.2),d.y<Od()&&(d.y=Od(),a=!0,l=Math.max(l,-t.v.y),t.v.y=Math.abs(t.v.y)>.6?-t.v.y*.25:0,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.6))}else{let y=d.z<=r&&Math.abs(d.x)<o,g=y?ne.y0+.02:.02;d.y<g&&(d.y=g,a=!0,l=Math.max(l,-t.v.y),t.v.y=Math.abs(t.v.y)>.6?-t.v.y*.3:0,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.55)),Math.abs(d.x)>4.2&&(d.x=Math.sign(d.x)*4.2,t.v.x*=-.3),d.z>.8&&(d.z=.8,t.v.z*=-.3)}}if(l>1.1&&u.hooks.sfx&&u.hooks.sfx("thud",Math.min(1,l/4)),t.still=a&&t.v.length()<.3?t.still+i:0,t.still>.25){u.toss=null;let f=new Ge().setFromQuaternion(e.quaternion,"YXZ").y;e.position.z<ne.z?(u.restQ=new Ve().setFromEuler(new Ge(-.62,Kt(f,-.6,.6),0,"YXZ")),e.position.y=Od(),u.bookVel.set(0,0,0),u.bookSpin=0,u.burning={t:0,rt:0},u.fireSpot=e.position.clone(),u.watch="fire",Vn(),u.hooks.sfx&&(u.hooks.sfx("whoosh"),u.hooks.sfx("fireLevel",.9)),La(e.position,40,1.2),Ie(Ca(),()=>Kn(!0))):(u.grounded={q:new Ve().setFromEuler(new Ge(-Pt/2,f,0,"YXZ")),t:u.time},Ie("Missed!"))}}function co(i=.8,t=.4){let e=j0();u.fly={t:0,dur:i,from:{p:u.book.grp.position.clone(),q:u.book.grp.quaternion.clone()},to:e,arc:t,spin:0,then:"lap"}}function vS(i){let t=u.fly;if(!t)return;t.t=Math.min(1,t.t+i/t.dur);let e=t.then==="fire"?t.t:$d(t.t),n=u.book.grp;if(n.position.lerpVectors(t.from.p,t.to.p,e),n.position.y+=t.arc*4*e*(1-e),n.quaternion.slerpQuaternions(t.from.q,t.to.q,e),t.spin&&n.rotateZ(t.spin*Math.sin(e*Pt)),t.t>=1)if(u.fly=null,t.then==="fire"){u.burning={t:0,rt:0},u.fireSpot=u.book.grp.position.clone(),u.restQ=u.book.grp.quaternion.clone(),u.hooks.sfx&&(u.hooks.sfx("thud"),u.hooks.sfx("whoosh"),u.hooks.sfx("fireLevel",.9));for(let s of u.room.ev)s.life=s.max;Ie(Ca(),()=>Kn(!0))}else u.watch=null,Vn()}function _S(i){let t=u.burning,e=u.room,n=!!(t||u.toss&&u.toss.inBox),s=n?.45:1;u.litK!==s&&(u.litK=s,u.book.coverMat.color.setScalar(s),u.book.coverMat.emissiveIntensity=n?.3:u.coverEmi,gh(u.burnL));let r=t?Kt((u.burnL-.25)/.15,0,1)*(1-.7*Kt((u.burnL-.9)/.1,0,1)):0,o=(t?.35+.6*r:0)+(u.ballFlare||0);if(u.flare+=(o-u.flare)*Math.min(1,i*2.5),u.bookFire+=(r-u.bookFire)*Math.min(1,i*2),e.bookFlames.forEach((l,c)=>{l.visible=u.bookFire>.02,l.material.uniforms.P.value=u.bookFire*(.85+.2*Math.sin(u.time*3+c));let h=u.fireSpot||u.book.grp.position;l.position.set(h.x+(c-.5)*.06,h.y+.2,h.z-.05-c*.03)}),!t||t.ash)return;t.t+=i,u.burnL=Math.min(1,u.burnL+i/24),t.rt+=i,t.rt>.1&&u.charrer&&(t.rt=0,_h(u.burnL,!0,u.time),u.coverTex.needsUpdate=!0,gh(u.burnL)),u.fly||u.fireSpot.copy(u.book.grp.position);let a=Kt((u.burnL-.93)/.07,0,1);if(a>0&&(u.book.grp.scale.setScalar(1-a*.97),tg(u.fireSpot,a),u.ashGlow=1),u.burnL>=1){t.ash=!0,u.book.grp.visible=!1,u.ashes=!0,u.ashGlow=1;for(let l of u.room.ev)l.life=l.max;u.hooks.onBookBurn&&u.hooks.onBookBurn(1),Kn(!1),u.hooks.sfx&&u.hooks.sfx("fireLevel",0),Ie("Burned to ashes. Tap here to buy a new copy",!0);return}!u.poker.held&&u.label.textContent!==Ca()&&Ie(Ca(),()=>Kn(!0))}function ng(){!u.burning||u.burning.ash||(Kn(!1),u.burning=null,u.bookVel.set(0,0,0),u.bookSpin=0,u.charrer&&(_h(u.burnL,!1,0),u.coverTex.needsUpdate=!0),u.hooks.sfx&&(u.hooks.sfx("hiss"),u.hooks.sfx("fireLevel",0)),Ie(""),co(.85,.45),u.hooks.onBookBurn&&u.hooks.onBookBurn(u.burnL))}var es=.065,so=18,Ti=14,Ai=.03,MS=(i,t,e)=>{let n=Kt((e-i)/(t-i),0,1);return n*n*(3-2*n)};function ig(i,t,e=.5){let n=(e-.5)*_e.ph;return t-Math.min(t+.001,.007)*Math.exp(-i*12)+.006*Math.sin(Pt*Math.min(1,i*1.1))*(1-i*.4)+Kd(i,n)+(t-9e-4)*(tr(i,n)-1)}function Hd(i,t){return es+(Math.sin(i*37+t)*.5+Math.sin(i*91+t*3)*.3+Math.sin(i*173+t*7)*.2)*.012}var Vd=()=>ho.clone().add(new N(.085,0,.18));function bS(){try{return u.hooks.coverInfo&&u.hooks.coverInfo().torn||{}}catch{return{}}}function sg(){return u.active&&!u.closed&&u.cover.ang>=Pt&&!u.turn&&!u.fly&&!u.toss&&!u.grounded&&!u.burning&&!u.soaking&&!u.ashes&&!u.poker.held&&!u.pinch&&!u.rip&&!u.lifting}function wS(i){!u||u.ptr!==i||i.mode!=="pending"||!sg()||ES(i)&&(i.mode="rip")}function ES(i){let t=i.L0,{pw:e,ph:n}=_e;if(!t||Math.abs(t.y)>n/2||Math.abs(t.x)>e||Math.abs(t.x)<e*es+.004)return!1;let s=t.x<0?-1:1,r=s<0?ns(u.spread):is(u.spread);if(r<u.first||r>=u.num)return!1;let o=r+s,a=o>=u.first&&o<u.num?[r,o]:[r],l=lo(Xn),c=lo(je),h=new $t(1,1,so,Ti),f=new $t(1,1,so,Ti),d=new $t(1,1,1,Ti),p=new nt(h,l),m=new nt(f,c),y=new nt(d,l);u.book.grp.add(p,m,y),In(l,r),In(c,o),u.mats.push(l,c);let g=u.rip={p:r,mate:o,leaf:a,side:s,phase:"grab",L0:t.clone(),Lc:t.clone(),y0:i.y0,yc:i.y0,k:0,kSnd:0,free:0,ret:1,cr:0,mf:p,mb:m,ms:y,front:l,back:c,seed:Math.random()*50,lift:(s<0?u.lift.l:u.lift.r)+9e-4,own:[]};g.ab=[];let x=h.attributes.uv,v=f.attributes.uv;for(let T=0;T<=Ti;T++)for(let S=0;S<=so;S++){let M=1-T/Ti,E=s>0?S:so-S,L=E===0?Hd(M,g.seed):es+(1-es)*E/so,P=s>0?L:1-L,B=T*(so+1)+S;g.ab.push([L,M]),x.setXY(B,P,M),v.setXY(B,1-P,M)}x.needsUpdate=v.needsUpdate=!0;let w=d.attributes.position,b=d.attributes.uv;for(let T=0;T<=Ti;T++)for(let S=0;S<=1;S++){let M=1-T/Ti,E=s>0?S===0:S===1,L=E?0:Hd(M,g.seed),P=T*2+S;w.setXYZ(P,s*e*L,(M-.5)*n,ig(L,g.lift,M)),b.setXY(P,s>0?L:1-L,M)}return w.needsUpdate=b.needsUpdate=!0,d.computeVertexNormals(),In(s>0?u.book.right.material:u.book.left.material,s>0?is(u.spread+1):ns(u.spread-1)),rg(),u.hooks.sfx&&u.hooks.sfx("tap"),Ie("Pull down hard to tear it out"),!0}function rg(){let i=u.rip,{pw:t,ph:e}=_e,n=i.mf.geometry.attributes.position,s=i.mb.geometry.attributes.position,r=new gt(i.Lc.x-i.L0.x,i.Lc.y-i.L0.y),o;i.phase==="grab"||i.phase==="ret"?(r.length()>.06&&r.setLength(.06),r.multiplyScalar(i.ret),o=(.008+r.length()*.45+i.k*.02)*i.ret):o=.03+r.length()*.25,i.D=r,i.lz=o;let a=Kt(Math.abs(i.L0.x)/t,es+.08,1),l=Kt(i.L0.y/e+.5,0,1),c=Math.max(.2,Math.pow((a-es)/(1-es),1.3)),h=1-i.k;for(let f=0;f<i.ab.length;f++){let[d,p]=i.ab[f],m=Math.exp(-Math.pow(Math.hypot((d-a)*t,(p-l)*e)/.11,2)),y=Math.min(1.15,Math.pow(Math.max(0,d-es)/(1-es),1.3)/c*(.4+.6*m));i.k>0&&(y=Math.max(y,MS(h-.05,h+.03,p)*(.3+.7*m))),y=ws(y,1,i.free);let g=i.side*t*d+r.x*y,x=(p-.5)*e+r.y*y,v=ig(d,i.lift,p)+o*y+Math.sin(Pt*Kt(y,0,1))*.006;n.setXYZ(f,g,x,v),s.setXYZ(f,g,x,v)}n.needsUpdate=s.needsUpdate=!0,i.mf.geometry.computeVertexNormals(),i.mb.geometry.computeVertexNormals(),i.mf.geometry.computeBoundingSphere(),i.mb.geometry.computeBoundingSphere()}function SS(i,t){let e=u.rip;if(!e)return;let n=Pa(i,t);n&&e.Lc.copy(n),e.yc=t}function og(){let i=u.rip;if(i){if(i.phase==="grab"){i.phase="ret",Ie("");return}if(i.phase==="free"){i.phase="crumple",i.cr=0,Ie("");let t=i.mf.geometry.attributes.position;i.snap=Float32Array.from(t.array),i.c0=new N(i.L0.x+i.D.x,i.L0.y+i.D.y,i.lz+.01),i.front.flatShading=i.back.flatShading=!0,i.front.needsUpdate=i.back.needsUpdate=!0,i.ms.visible=!1,u.hooks.sfx&&u.hooks.sfx("crumple"),Nn(0)}}}function xh(){let i=u.rip;if(i){u.rip=null;for(let t of[i.mf,i.mb,i.ms])t.parent&&t.parent.remove(t),t.geometry.dispose();u.mats=u.mats.filter(t=>t!==i.front&&t!==i.back),i.front.dispose(),i.back.dispose(),u.active&&uo(u.spread)}}function TS(){let i=u.rip;i.phase="free";for(let t of i.leaf){let e=u.cache.get(t);e&&(u.cache.delete(t),e.tex&&i.own.push(e.tex),e.old&&e.old.dispose())}u.mats=u.mats.filter(t=>t!==i.front&&t!==i.back),u.hooks.sfx&&u.hooks.sfx("rip"),u.hooks.onTear&&u.hooks.onTear(i.leaf);for(let t of i.leaf)u.tornNow.add(t);X0(),i.side<0&&(u.spread=Math.max(0,u.spread-1)),uo(u.spread),vh(),Ie("Let go to crumple it up")}function AS(i){let t=u.rip;if(!t)return;if(t.phase==="grab"){let l=u.canvas.clientHeight||innerHeight,c=Kt((t.yc-t.y0)/(l*.2),0,1);c>t.k&&(t.k=c,t.k-t.kSnd>.07&&(t.kSnd=t.k,u.hooks.sfx&&u.hooks.sfx("tear",.5+t.k*.6))),t.k>=1&&TS()}if(t.phase==="free"&&(t.free=Math.min(1,t.free+i/.18)),t.phase==="ret"&&(t.ret=Math.max(0,t.ret-i/.22),t.k=Math.max(0,t.k-i*5),t.ret<=0)){xh();return}if(t.phase!=="crumple"){rg();return}t.cr=Math.min(1,t.cr+i/.5);let e=$d(t.cr),n=u.book.grp;n.updateMatrixWorld();let s=t.c0.clone().lerp(n.worldToLocal(Vd()),e),r=t.mf.geometry.attributes.position,o=t.mb.geometry.attributes.position,a=t.snap;for(let l=0;l<t.ab.length;l++){let[c,h]=t.ab[l],f=c*7.5+h*3.1,d=h*Pt,p=1+.35*Math.sin(c*23+h*17)*Math.sin(h*29-c*11),m=s.x+Math.sin(d)*Math.cos(f)*Ai*p,y=s.y+Math.cos(d)*Ai*p,g=s.z+Math.sin(d)*Math.sin(f)*Ai*p,x=Math.sin(Pt*e)*.012*Math.sin(c*31+h*13),v=ws(a[l*3],m,e)+x,w=ws(a[l*3+1],y,e)-x,b=ws(a[l*3+2],g,e)+x;r.setXYZ(l,v,w,b),o.setXYZ(l,v,w,b)}if(r.needsUpdate=o.needsUpdate=!0,t.mf.geometry.computeVertexNormals(),t.mb.geometry.computeVertexNormals(),t.cr>=1){let l=t.own.find(f=>f&&f.image)||null;for(let f of t.own)f!==l&&f.dispose();let c=u.ballHeld;c&&(c.held=!1,c.v=new N(.15,.4,.05),c.w.set(3,1,2),c.still=0,c.thrown=!1);let h=CS(l,t.p,t.leaf);h.m.position.copy(Vd()),h.held=!0,u.ballHeld=h,xh(),u.hooks.onPageFate&&u.hooks.onPageFate(h.leaf,"crumpled"),u.burning||Ie("Flick to throw it")}}function RS(){let i=new fs(1,2),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),o=1+.22*Math.sin(n*9.1+s*4.3)*Math.sin(s*7.7+r*8.9)*Math.sin(r*6.3+n*5.1)+.08*Math.sin(n*21+r*17);t.setXYZ(e,n*o,s*o,r*o)}return i.computeVertexNormals(),i}function CS(i,t,e){u.ballGeo=u.ballGeo||RS();let n=u.look||Aa.fire,s=new Dt({map:i,emissiveMap:i,emissive:n.emi,emissiveIntensity:n.ei*.6,roughness:.95,flatShading:!0,color:n.paper}),r=new nt(u.ballGeo,s);r.scale.setScalar(Ai),r.rotation.set(Math.random()*6,Math.random()*6,0),u.scene.add(r);let o={m:r,map:i,p:t,leaf:e,r:Ai,v:null,w:new N,held:!1,burn:null,still:0,thrown:!1};return u.balls.push(o),o}function Gd(i){u.balls=u.balls.filter(t=>t!==i),u.ballHeld===i&&(u.ballHeld=null),u.scene.remove(i.m),i.m.material.dispose(),i.map&&i.map.dispose(),i.flame&&(u.scene.remove(i.flame),i.flame.geometry.dispose(),i.flame.material.dispose())}function ag(){for(let i of[...u.balls])Gd(i);u.ballHeld=null}function lg(i,t){let e=u.ballHeld;if(!e)return;u.ballHeld=null,e.held=!1;let n=Kt(-t,0,4.5)*(u.env==="rain"?1.25:1),s=Kt(i*1.4,-2.2,2.2);e.v=new N(s*.95,.45+n*1.15,-n*1.85),e.w.set(-4-Math.random()*6,(Math.random()-.5)*6,(Math.random()-.5)*6),e.still=0,e.thrown=!0,u.burning||Ie(""),u.hooks.sfx&&u.hooks.sfx("swish"),u.view.side&&Nn(0)}function Mh(i){Ie(i),clearTimeout(u.blT),u.blT=setTimeout(()=>{u&&u.label.textContent===i&&Ie("")},2600)}function PS(i){i.burn=0;let t=new nt(new $t(.24,.36),Jd(3.3+Math.random()*4));t.renderOrder=3,u.scene.add(t),i.flame=t;let e=i.m.material;e.emissiveMap=null,e.emissive.set(16734736),e.needsUpdate=!0,La(i.m.position,22,1),u.hooks.sfx&&u.hooks.sfx("whoosh",.45),!u.burning&&i.thrown&&Mh(`Page ${i.p+1} is burning`)}var cg=new N;function IS(i,t){let e=i.m.position,n=i.r,s=i.v,r=!1,o=4,a=t/o;for(let c=0;c<o;c++){let h=e.z;s.y-=9.8*a,e.addScaledVector(s,a),e.y>dt.eaveY-n&&e.z>dt.eaveZ&&(e.y=dt.eaveY-n,s.y=-Math.abs(s.y)*.3),h>=dt.edgeZ&&e.z<dt.edgeZ&&e.y<dt.porchY-n*.3&&(e.z=dt.edgeZ,s.z=Math.abs(s.z)*.35);let f=e.z>dt.edgeZ&&Math.abs(e.x)<dt.porchW,d=(f?dt.porchY:dt.groundY)+n;if(e.y<d&&(e.y=d,r=!0,!f&&Fd(e.x,e.z)&&i.sog==null?(i.sog=0,u.garden.splash(e,.3),u.hooks.sfx&&u.hooks.sfx("splash",.3),s.set(s.x*.2,0,s.z*.2)):(s.y=Math.abs(s.y)>.5?-s.y*.35:0,s.x*=.8,s.z*=.8)),i.sog==null){let p=Bd(e,s,n,.4,cg);p&&(p.y>.5?r=!0:i.w.multiplyScalar(.7))}Math.abs(e.x)>6&&(e.x=Math.sign(e.x)*6,s.x*=-.3),e.z<-10.7&&(e.z=-10.7,s.z*=-.3),e.z>.8&&(e.z=.8,s.z*=-.3)}let l=Math.hypot(s.x,s.z);if(r){let c=i.sog!=null?.02:.12;s.x*=Math.pow(c,t),s.z*=Math.pow(c,t),i.w.multiplyScalar(Math.pow(.02,t)),l>.01&&i.m.rotateOnWorldAxis(new N(s.z,0,-s.x).normalize(),l/n*t)}else i.w.lengthSq()>1e-4&&i.m.rotateOnWorldAxis(i.w.clone().normalize(),i.w.length()*t);i.still=r&&s.length()<.05?i.still+t:0,i.still>.2&&(i.v=null,i.thrown&&i.sog==null&&(i.thrown=!1,!u.ballHeld&&!u.rip&&Mh("Missed!")))}function NS(i,t){if(u.env==="rain")return IS(i,t);let e=i.m.position,n=i.r,s=ne.y0+ne.h,r=ne.z+.745,o=(ne.w+1.4)/2,a=i.v,l=!1,c=0,h=4,f=t/h;for(let p=0;p<h;p++){let m=e.z;a.y-=9.8*f,e.addScaledVector(a,f);let y=Math.abs(e.x)<ne.w/2-n&&e.y<s-n&&e.y>ne.y0-.05;if(m-n>=ne.z&&e.z-n<ne.z&&!y&&(e.z=ne.z+n,c=Math.max(c,Math.abs(a.z)),a.z=-a.z*.35,a.x*=.8),e.z<ne.z){let g=ne.z-ne.depth+.05+n,x=ne.w/2-.1,v=Na()+.02;e.z<g&&(e.z=g,c=Math.max(c,Math.abs(a.z)),a.z=-a.z*.35),Math.abs(e.x)>x&&(e.x=Math.sign(e.x)*x,a.x=-a.x*.35),e.y>s-n&&(e.y=s-n,a.y=-Math.abs(a.y)*.2),e.y<v&&(e.y=v,l=!0,c=Math.max(c,-a.y),a.y=Math.abs(a.y)>.5?-a.y*.3:0,a.x*=.75,a.z*=.75,i.inFire=!0)}else{let g=e.z<=r&&Math.abs(e.x)<o,x=(g?ne.y0:0)+n;e.y<x&&(e.y=x,l=!0,c=Math.max(c,-a.y),a.y=Math.abs(a.y)>.5?-a.y*.35:0,a.x*=.8,a.z*=.8),Math.abs(e.x)>4.2&&(e.x=Math.sign(e.x)*4.2,a.x*=-.3),e.z>.8&&(e.z=.8,a.z*=-.3)}}c>1.2&&u.hooks.sfx&&u.hooks.sfx("tap");let d=Math.hypot(a.x,a.z);l?(a.x*=Math.pow(.12,t),a.z*=Math.pow(.12,t),i.w.multiplyScalar(Math.pow(.02,t)),d>.01&&i.m.rotateOnWorldAxis(new N(a.z,0,-a.x).normalize(),d/n*t)):i.w.lengthSq()>1e-4&&i.m.rotateOnWorldAxis(i.w.clone().normalize(),i.w.length()*t),i.still=l&&a.length()<.05?i.still+t:0,i.inFire&&i.burn==null&&PS(i),i.still>.2&&(i.v=null,i.thrown&&i.burn==null&&(i.thrown=!1,!u.burning&&!u.ballHeld&&!u.rip&&Mh("Missed!")))}function LS(i){u.ballFlare=0;for(let t of[...u.balls]){let e=t.m;if(t.held?(e.position.copy(Vd()),e.position.y+=Math.sin(u.time*2.2)*.002,e.rotateY(i*.25)):t.v&&NS(t,i),t.sog!=null){t.sog=Math.min(1,t.sog+i/2.6);let n=t.sog,s=e.material;s.color.copy(u.look.paper).lerp(new vt(.42,.45,.46),n),s.emissiveIntensity=u.look.ei*.6*(1-n),e.scale.set(Ai*(1+n*.35),Ai*(1-n*.7),Ai*(1+n*.35)),t.v||(e.position.y=dt.groundY+Ai*(1-n*.7)-n*.02),(!t.sr||u.time-t.sr>.9)&&(t.sr=u.time,u.garden.ripple(e.position.x,e.position.z,.12)),n>=1&&(Gd(t),u.hooks.onPageFate&&u.hooks.onPageFate(t.leaf,"soggy"),u.ballHeld||Mh(`Page ${t.p+1} turned to mush`));continue}if(t.burn!=null){t.burn=Math.min(1,t.burn+i/2.4);let n=t.burn,s=e.material;s.color.copy(u.look.paper).lerp(new vt(.09,.07,.06),Math.min(1,n*1.6)),s.emissiveIntensity=(.25+.5*Math.sin(u.time*11+t.p)*.5+.5)*Math.sin(Pt*Math.min(1,n*1.2))*.9,n>.75&&e.scale.setScalar(Ai*(1-(n-.75)/.25*.85));let r=t.flame;r.material.uniforms.T.value=u.time*1.3,r.material.uniforms.P.value=Math.sin(Pt*Math.min(1,n*1.25))*1.05,r.position.set(e.position.x,e.position.y+.15,e.position.z+.02),u.ballFlare=Math.max(u.ballFlare,.3*Math.sin(Pt*n)),n>=1&&(La(e.position,14,.6),Gd(t),u.hooks.onPageFate&&u.hooks.onPageFate(t.leaf,"burned"))}}}function FS(i){let t=u.poker;if(!(!u.poking||t.vel.length()<.1)){for(let e of u.balls)if(!e.held&&e.m.position.distanceTo(t.tip)<e.r+.035){let n=t.vel.clone();n.y=0,n.length()>2&&n.setLength(2),e.v=(e.v||new N).addScaledVector(n,7*i),e.v.y=Math.max(e.v.y,Math.min(.6,n.length()*.2)),e.still=0,(!e.hit||u.time-e.hit>.3)&&(e.hit=u.time,u.hooks.sfx&&u.hooks.sfx("tap"))}}}function BS(i){let t=new Dt({color:1709588,roughness:.45,metalness:.8}),e=new Dt({color:10122032,roughness:.35,metalness:.9}),n=new Me;i.add(n),n.visible=!1;let s=new nt(new ue(.007,.007,1,10),t);n.add(s);let r=new nt(new ue(.006,.004,.07,8),t);n.add(r);let o=new nt(new Hi(.035,.007,8,20),e);n.add(o);let a=new nt(new vn(.009,10,8),new Je({color:16738848}));n.add(a);let l=new Me;i.add(l);let c=new nt(new ue(.07,.08,.02,20),t);c.position.y=.01,l.add(c);let h=new nt(new ue(.008,.008,.62,8),t);h.position.y=.32,l.add(h);let f=new nt(new Hi(.03,.006,8,16,Pt),e);f.position.set(0,.6,0),f.rotation.y=Pt/2,l.add(f);let d=new nt(new vn(.016,12,10),e);d.position.y=.64,l.add(d);let p=new Me;l.add(p);let m=new nt(new ue(.007,.007,.66,10),t);m.position.set(.032,.3,0),p.add(m);let y=new nt(new Hi(.03,.007,8,20),e);y.position.set(.032,.66,0),y.rotation.y=Pt/2,p.add(y);let g=new nt(new ue(.006,.004,.06,8),t);g.position.set(.05,0,0),g.rotation.z=.9,p.add(g),l.position.set(ne.w/2+.07,ne.y0,ne.z+.09),l.rotation.y=-.7;let x=new nt(new ue(.09,.09,.75,8),new Je({visible:!1}));return x.position.y=.36,l.add(x),Object.assign(n,{shaft:s,hook:r,ring:o,glow:a,stand:l,hung:p,hit:x,tip:new N,vel:new N,heat:0,held:!1})}function DS(i,t){return u.env!=="fire"?!1:(bh(i,t),Fa.intersectObject(u.poker.hit,!1).length>0)}function Kn(i){let t=u.poker;if(t.held!==i){if(t.held=i,t.hung.visible=!i,t.visible=i,u.poking=!1,i){let e=new N(.12,Na()+.2,u.room.fz+.25);t.goal=e.clone(),t.tip.copy(e),t.vel.set(0,0,0),ug(e),t.heat=0,u.hooks.sfx&&u.hooks.sfx("tap"),u.burning||(u.watch="fire",Vn())}else!u.burning&&!u.toss&&!u.grounded&&u.active&&(u.watch=null,Vn());u.burning&&!u.burning.ash?i?Ie("Drag to poke the book. Tap here to put the poker back",()=>Kn(!1)):Ie(Ca(),()=>Kn(!0)):!u.burning&&!u.ashes&&Ie(i?"Drag to poke the fire. Tap here to put the poker back":"",i?()=>Kn(!1):null)}}var Na=()=>u.room.gy+.07,Wd=.7,hg=2.6;function US(){u.burning||u.ashes||(Ie(`Zoom ${Math.round(u.zoom*100)}%`),clearTimeout(u.zlT),u.zlT=setTimeout(()=>{u&&!u.burning&&!u.ashes&&!u.poker.held&&Ie("")},900))}function qd(i,t){bh(i,t);let e=new N(0,.5,.87).normalize(),n=new yn().setFromNormalAndCoplanarPoint(e,new N(0,Na()+.08,u.room.fz)),s=new N;return Fa.ray.intersectPlane(n,s)?(s.x=Kt(s.x,-ne.w/2+.07,ne.w/2-.07),s.y=Kt(s.y,ne.y0+.02,ne.y0+.6),s.z=Kt(s.z,ne.z-ne.depth+.06,ne.z+.32),s):null}function OS(i){let t=u.poker;if(!t.held||!t.goal)return;let e=t.tip.clone();t.tip.lerp(t.goal,1-Math.exp(-i*24));let n=t.tip.clone().sub(e).divideScalar(Math.max(i,.001));t.vel.lerp(n,.6),ug(t.tip),t.heat=Math.min(1,t.heat+i*.4*(u.burning?1:.5)),t.glow.material.color.setRGB(.3+.7*t.heat,.12+.3*t.heat*t.heat,.05),zS(i),kS(i),FS(i)}function La(i,t=14,e=.8){let n=u.room.ev;for(let s=0;s<t;s++){let r=n[(u.evi=(u.evi||0)+1)%n.length];r.life=0,r.max=.5+Math.random()*.9,r.x=i.x,r.y=i.y,r.z=i.z,r.vx=(Math.random()-.5)*.7,r.vy=.3+Math.random()*e}}function zS(i){let t=u.room,e=u.poker,n=e.vel.clone();n.y=0;let s=n.length(),r=0,o=0;for(let a of t.logs){let l=a.m,c=new N(0,1,0).applyQuaternion(l.quaternion).normalize();if(u.poking&&s>.1){let h=l.position.clone().addScaledVector(c,-a.len/2),f=c.clone().multiplyScalar(a.len),d=Kt(e.tip.clone().sub(h).dot(f)/f.lengthSq(),0,1),p=h.clone().addScaledVector(f,d);if(p.distanceTo(e.tip)<a.r+.035){let y=n.clone();y.length()>2.5&&y.setLength(2.5),a.v.addScaledVector(y,4*i);let g=new N().crossVectors(c,new N(0,1,0)).normalize();a.roll+=y.dot(g)/a.r*.25*i*10,l.rotateOnWorldAxis(new N(0,1,0),(d-.5)*y.length()*i*2),(!a.hit||u.time-a.hit>.3)&&(a.hit=u.time,La(p,16),u.hooks.sfx&&u.hooks.sfx("thud",.3))}}l.position.addScaledVector(a.v,i),a.v.multiplyScalar(Math.pow(.03,i)),Math.abs(a.roll)>.001&&(l.rotateOnWorldAxis(c,a.roll*i),a.roll*=Math.pow(.05,i)),l.position.x=Kt(l.position.x,-ne.w/2+.3,ne.w/2-.3),l.position.z=Kt(l.position.z,t.fz-.24,t.fz+.22),r+=l.position.x-a.home.x,o+=l.position.z-a.home.z}r/=t.logs.length,o/=t.logs.length;for(let a of t.flames)a.position.x+=(a.userData.home.x+r*.8-a.position.x)*Math.min(1,i*3),a.position.z+=(a.userData.home.z+o*.8-a.position.z)*Math.min(1,i*3)}function kS(i){let t=u.ash,e=u.poker;if(!t.visible||!u.poking||!u.burning)return;let n=t.position.clone().sub(e.tip);n.y=0;let s=e.vel.clone();s.y=0,n.length()<t.scale.x+.03&&s.length()>.08&&(t.position.addScaledVector(s,i*.6),t.position.x=Kt(t.position.x,-.6,.6),t.position.z=Kt(t.position.z,u.room.fz-.25,u.room.fz+.25),t.scale.x=Math.min(.2,t.scale.x*(1+i*.8)),t.scale.z=Math.min(.17,t.scale.z*(1+i*.6)),t.scale.y=Math.max(.02,t.scale.y*(1-i*.5)),Math.random()<i*12&&La(t.position,3,.4))}function ug(i){let t=u.poker,e=u.camera,n=new N,s=new N,r=new N;e.getWorldDirection(n),s.crossVectors(n,e.up).normalize(),r.crossVectors(s,n).normalize();let o=e.position.clone().addScaledVector(n,.35).addScaledVector(s,.2).addScaledVector(r,-.28),a=i.clone().sub(o),l=a.length(),c=o.clone().addScaledVector(a,.5);t.shaft.position.copy(c),t.shaft.scale.y=l,t.shaft.quaternion.setFromUnitVectors(new N(0,1,0),a.clone().normalize()),t.ring.position.copy(o),t.ring.quaternion.copy(t.shaft.quaternion),t.hook.position.copy(i).add(new N(0,.03,0)),t.glow.position.copy(i)}function HS(i){let t=u.burning;if(!t||t.ash||u.fly)return;let e=u.book.grp,n=u.bookVel;if(u.poker.visible&&u.poking){let l=e.position.clone().sub(u.poker.tip);if(l.y=0,l.length()<.14&&u.poker.vel.length()>.1){let h=u.poker.vel.clone();if(h.y=0,h.length()>2.2&&h.setLength(2.2),n.addScaledVector(h,7*i),n.y=Math.max(n.y,Math.min(1,h.length()*.38)),u.bookSpin+=(Math.random()-.5)*h.length()*4,!u.lastHit||u.time-u.lastHit>.25){u.lastHit=u.time;for(let f=0;f<18;f++){let d=u.room.ev[(u.evi=(u.evi||0)+1)%u.room.ev.length];d.life=0,d.max=.6+Math.random(),d.x=e.position.x,d.y=e.position.y,d.z=e.position.z,d.vx=(Math.random()-.5)*.6,d.vy=.4+Math.random()*.8}u.hooks.sfx&&u.hooks.sfx("thud",.4)}}}let s=Na()+.1;n.y-=4.5*i,e.position.addScaledVector(n,i),e.position.y<=s&&(e.position.y=s,n.y<-.4&&u.hooks.sfx&&u.hooks.sfx("thud",.25),n.y=Math.abs(n.y)>.5?-n.y*.3:0,n.x*=Math.pow(.01,i),n.z*=Math.pow(.01,i),u.bookSpin*=Math.pow(.03,i));let r=.34,o=u.room.fz-.06,a=u.room.fz+.26;Math.abs(e.position.x)>r&&(e.position.x=Math.sign(e.position.x)*r,n.x*=-.4),e.position.z<o&&(e.position.z=o,n.z*=-.4),e.position.z>a&&(e.position.z=a,n.z*=-.4),Math.abs(u.bookSpin)>.01&&e.rotateOnWorldAxis(new N(0,1,0),u.bookSpin*i),e.position.y>s+.01?(e.rotateX(n.length()*i*4),e.rotateZ(u.bookSpin*i*.5)):u.restQ&&e.quaternion.slerp(u.restQ,Math.min(1,i*5))}function VS(i){i=i==="rain"?"rain":"fire",i==="rain"&&!u.garden&&(u.garden=D0(u.scene,u.renderer,u.assetBase)),u.env=i;let t=i==="rain";u.fireGrp.visible=!t,u.garden&&(u.garden.grp.visible=t),u.scene.background.set(t?8160907:459779),u.scene.fog.color.set(t?8160907:459779),u.scene.fog.near=t?3:5,u.scene.fog.far=t?24:11,u.renderer.toneMappingExposure=t?1.05:1.25;let e=u.book,n=u.look=Aa[i];e.lamp.color.set(n.lamp[0]),e.glow.color.set(n.glow[0]);for(let s of u.mats)s.color.copy(n.paper),s.emissive.copy(n.emi),s.emissiveIntensity=n.ei;e.coverMat.emissive.copy(n.cover),e.coverMat.emissiveIntensity=u.coverEmi=n.coverEi,u.litK=null,t&&!u.sashiko&&(u.sashiko=U0(),u.sashiko.repeat.set(2.4,1.7)),u.plaid||(u.plaid=u.lap.material.map),u.lap.material.map=t?u.sashiko:u.plaid,u.lap.material.color.set(t?14212324:12630192),u.lap.material.needsUpdate=!0}function GS(i){let t=u.toss,e=u.book.grp,n=.03,s=!1,r=0,o=4,a=i/o;for(let l=0;l<o;l++){let c=e.position,h=c.z;t.v.y-=9.8*a,c.addScaledVector(t.v,a),t.w.lengthSq()>1e-4&&e.rotateOnWorldAxis(t.w.clone().normalize(),t.w.length()*a),c.y>dt.eaveY-.06&&c.z>dt.eaveZ&&(c.y=dt.eaveY-.06,t.v.y=-Math.abs(t.v.y)*.3),h>=dt.edgeZ&&c.z<dt.edgeZ&&c.y<dt.porchY-.01&&(c.z=dt.edgeZ,r=Math.max(r,Math.abs(t.v.z)),t.v.z=Math.abs(t.v.z)*.3);let f=c.z>dt.edgeZ&&Math.abs(c.x)<dt.porchW,d=(f?dt.porchY:dt.groundY)+n;if(c.y<d){c.y=d,s=!0,r=Math.max(r,-t.v.y);let p=!f&&Fd(c.x,c.z);p?(t.wet||(t.wet=p,u.garden.splash(c,Kt(-t.v.y/3,.35,1)),u.hooks.sfx&&u.hooks.sfx("splash",Kt(-t.v.y/3,.4,1))),t.v.y=0,t.v.x*=.25,t.v.z*=.25,t.w.multiplyScalar(.2)):(t.v.y=Math.abs(t.v.y)>.6?-t.v.y*.3:0,t.v.x*=.7,t.v.z*=.7,t.w.multiplyScalar(.55))}if(!t.wet){let p=Bd(c,t.v,.05,.3,cg);p&&(r=Math.max(r,t.v.length()*.6),t.w.multiplyScalar(.6),p.y>.5&&(s=!0))}Math.abs(c.x)>6&&(c.x=Math.sign(c.x)*6,t.v.x*=-.3),c.z<-10.7&&(c.z=-10.7,t.v.z*=-.3),c.z>.8&&(c.z=.8,t.v.z*=-.3)}if(r>1.1&&!t.wet&&u.hooks.sfx&&u.hooks.sfx("thud",Math.min(1,r/4)),t.still=s&&t.v.length()<.3?t.still+i:0,t.still>.2||t.wet&&s&&t.v.length()<.6){u.toss=null;let l=new Ge().setFromQuaternion(e.quaternion,"YXZ").y;t.wet?(u.restQ=new Ve().setFromEuler(new Ge(-Pt/2,l,0,"YXZ")),u.soaking={t:0,rt:0,rip:0,y:dt.groundY-.003},u.fireSpot=e.position.clone(),u.watch="fire",Vn(),Ie(Xd(),null)):(u.grounded={q:new Ve().setFromEuler(new Ge(-Pt/2,l,0,"YXZ")),t:u.time},Ie("Missed!"))}}function Xd(){let i=Math.round(u.wetL*100);return(u.wetL>=1?"Completely waterlogged":`Soaking up water ${i}%`)+". Tap the book to pull it out"}function WS(i){let t=u.soaking;if(!t)return;let e=u.book.grp;t.t+=i,t.rt+=i,t.rip+=i,u.wetL=Math.min(1,u.wetL+i/12),u.crinkle=Math.max(u.crinkle,u.wetL),e.quaternion.slerp(u.restQ,Math.min(1,i*4)),e.position.y+=(t.y-u.wetL*.012+Math.sin(u.time*1.7)*.0015-e.position.y)*Math.min(1,i*3),t.rip>.8&&(t.rip=0,u.garden.ripple(e.position.x,e.position.z,.25)),t.rt>.3&&(t.rt=0,u.charrer&&(_h(u.burnL,!1,0),u.coverTex.needsUpdate=!0),Qd(),u.label.textContent!==Xd()&&Ie(Xd(),null))}function dg(){u.soaking&&(u.soaking=null,Ie(""),u.hooks.sfx&&u.hooks.sfx("splash",.35),u.garden.splash(u.book.grp.position,.35),co(.85,.45),u.hooks.onBookSoak&&u.hooks.onBookSoak(u.wetL))}var ho=new N(0,.66,-.36),fg=-Pt/2+1.05;function tf(){let i=new Ve().setFromEuler(new Ge(fg,0,0));return{q:i,n:new N(0,0,1).applyQuaternion(i),up:new N(0,1,0).applyQuaternion(i)}}function ef(){let i=u.camera,t=Math.tan(i.fov*Pt/360),e=t*i.aspect;return Math.max(_e.pw/2*1.08/e,_e.ph/2*1.05/t)}function ts(){let i=u.camera,t=Math.tan(i.fov*Pt/360),e=t*i.aspect,n=ef()/u.zoom;return{x:Math.max(0,_e.pw/2+.006-e*n),y:Math.max(0,_e.ph/2+.006-t*n)}}function Yd(i,t){let e=u.camera,n=Math.tan(e.fov*Pt/360),s=n*e.aspect,{q:r,n:o,up:a}=tf();if(u.watch==="fire"&&u.env==="rain"){let g=u.fireSpot&&u.soaking?u.fireSpot:new N(dt.puddles[0].x,dt.groundY,dt.puddles[0].z);return{pos:new N(g.x*.6,dt.groundY+1.3,g.z+2.1),tgt:new N(g.x,dt.groundY+.05,g.z-.1),up:new N(0,1,0)}}if(u.watch==="fire"){let g=ne.z-ne.depth*.45;return{pos:new N(.12,ne.y0+.55,ne.z+1.2),tgt:new N(.09,ne.y0+.22,g+.1),up:new N(0,1,0)}}if(u.watch==="spot"&&u.spot)return{pos:u.spot.clone().add(new N(0,.65,.85)),tgt:u.spot.clone(),up:new N(0,1,0)};if(!i){let g=_e.pw*2+.018,x=g/2/(s*.995),v=new N(0,-.5,-.87).normalize(),w=ho.clone().sub(v.clone().multiplyScalar(x)),b=w.clone().add(v.clone().applyAxisAngle(new N(1,0,0),Math.atan(n*.42)));return{pos:w,tgt:b,up:new N(0,1,0)}}let l=ef()/u.zoom,c=ts(),h=t||u.pan,f=Math.max(0,n*l-_e.ph/2),d=Kt(h.x,-c.x,c.x),p=Kt(h.y,-c.y,c.y)+f*.55,m=(i<0?u.lift.l:u.lift.r)+.0045,y=new N(i*_e.pw/2+d,p,m).applyQuaternion(r).add(ho);return{pos:y.clone().add(o.clone().multiplyScalar(l)),tgt:y,up:a}}function Vn(i){let t=Yd(u.view.side);u.camGoal={pos:t.pos,tgt:t.tgt,up:t.up},(i||!u.camCur)&&(u.camCur={pos:t.pos.clone(),tgt:t.tgt.clone(),up:t.up.clone()}),u.camT=i?1:0,u.camFrom={pos:u.camCur.pos.clone(),tgt:u.camCur.tgt.clone(),up:u.camCur.up.clone()}}function qS(i){if(!u.camGoal)return;let t=u.camCur,e=u.turn;if(e&&e.follow&&!u.watch){let s=e.dir>0?e.theta/Pt:1-e.theta/Pt,r=s*s*(3-2*s),o=Yd(e.follow),a=Yd(-e.follow);t.pos.lerpVectors(o.pos,a.pos,r),t.tgt.lerpVectors(o.tgt,a.tgt,r),t.up.lerpVectors(o.up,a.up,r).normalize(),u.camT=1}else{u.camT=Math.min(1,u.camT+i/.6);let s=$d(u.camT),r=u.camFrom,o=u.camGoal;t.pos.lerpVectors(r.pos,o.pos,s),t.tgt.lerpVectors(r.tgt,o.tgt,s),t.up.lerpVectors(r.up,o.up,s).normalize()}let n=u.camera;n.position.copy(t.pos),u.view.side||(n.position.x+=Math.sin(u.time*.21)*.004,n.position.y+=Math.sin(u.time*.29)*.003),n.up.copy(t.up),n.lookAt(t.tgt)}var Fa=new ks,H0=new gt;function bh(i,t){let e=u.canvas.getBoundingClientRect();H0.set((i-e.left)/e.width*2-1,-(t-e.top)/e.height*2+1),Fa.setFromCamera(H0,u.camera)}function Pa(i,t){bh(i,t);let e=u.book.grp;e.updateMatrixWorld();let n=new N(0,0,1).applyQuaternion(e.quaternion),s=new yn().setFromNormalAndCoplanarPoint(n,e.position),r=new N;return Fa.ray.intersectPlane(s,r)?e.worldToLocal(r):null}function zd(i,t){return bh(i,t),Fa.intersectObject(u.book.grp,!0).length>0}function Zd(i){return!i||Math.abs(i.y)>_e.ph/2+.008?!1:u.closed||u.cover.target<Pt?i.x>-.006&&i.x<_e.pw+.008:Math.abs(i.x)<_e.pw+.008}var yh=i=>i-u.first>0&&(i-u.first)%2===1?-1:1;function Nn(i){u.view.side!==i&&(u.view.side=i,Vn(),vh(),u.hooks.onView&&u.hooks.onView(i))}function pg(){let i=[...u.touches.values()];return Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}function ro(i){let t=u.view.side;if(!t){i<0&&u.spread===0?Ra():ph(i);return}i>0?t<0?mh(u.spread)&&Nn(1):ph(1):t>0?u.spread>0?Nn(-1):Ra():ph(-1)}function XS(i){if(u.hooks.onInteract&&u.hooks.onInteract(),u.touches.set(i.pointerId,{x:i.clientX,y:i.clientY}),u.touches.size===2){u.ptr&&clearTimeout(u.ptr.hold),u.rip&&u.rip.phase==="grab"&&og(),u.turn&&u.turn.target==null&&(u.turn.target=u.turn.dir>0?0:Pt),u.lifting&&(u.lifting=null,co(.3,.02)),u.ptr=null;let e=[...u.touches.values()];u.pinch={d0:pg(),mx:(e[0].x+e[1].x)/2,my:(e[0].y+e[1].y)/2,done:!1,z0:u.zoom};return}if(u.ptr||u.pinch)return;let t=u.ptr={id:i.pointerId,x0:i.clientX,y0:i.clientY,t0:performance.now(),L0:Pa(i.clientX,i.clientY),hist:[],mode:"pending"};sg()&&(t.hold=setTimeout(()=>wS(t),380));try{u.canvas.setPointerCapture(i.pointerId)}catch{}}function YS(i){if(u.touches.has(i.pointerId)&&u.touches.set(i.pointerId,{x:i.clientX,y:i.clientY}),u.pinch&&u.touches.size>=2&&!u.pinch.done){let s=pg()/Math.max(1,u.pinch.d0);if(u.fly||u.burning||u.soaking||u.ashes)return;if(u.closed||u.cover.target<Pt){s>1.18&&(u.pinch.done=!0,K0());return}if(s<.85&&!u.view.side&&!u.turn){u.pinch.done=!0,Ra();return}if(s>1.18&&!u.view.side){u.pinch.done=!0;let r=Pa(u.pinch.mx,u.pinch.my);Nn(r&&r.x<0&&u.spread>0?-1:mh(u.spread)?1:-1)}else if(u.view.side&&!u.turn){if(u.pinch.zoomed=!0,u.zoom=Kt(u.pinch.z0*s,Wd,hg),u.pinch.z0*s<Wd*.82){u.pinch.done=!0,u.pinch.zoomed=!1,u.zoom=u.pinch.z0,Nn(0);return}Vn(!0),US()}return}let t=u.ptr;if(!t||t.id!==i.pointerId)return;let e=i.clientX-t.x0,n=i.clientY-t.y0;if(t.hist.push([i.clientX,i.clientY,i.timeStamp]),t.hist.length>6&&t.hist.shift(),t.mode==="rip"){SS(i.clientX,i.clientY);return}if(t.mode==="pending"&&Math.hypot(e,n)>8)if(clearTimeout(t.hold),u.ballHeld&&n<0&&Math.abs(n)>Math.abs(e)&&!(u.closed&&Zd(t.L0)))t.mode="ball";else if(u.poker.held&&!u.fly&&!u.toss){t.mode="poke",u.poking=!0;let s=qd(i.clientX,i.clientY);s&&(u.poker.goal=s)}else if(u.burning||u.soaking)t.mode="none";else if(u.closed&&!u.fly&&!u.burning&&!u.toss&&!u.grounded&&Zd(t.L0)){t.mode="lift";let s=u.book.grp;u.lifting={base:s.position.clone()},u.hooks.sfx&&u.hooks.sfx("tap")}else if(u.view.side&&!u.closed&&!u.turn&&(ts().x>5e-4||ts().y>5e-4))t.mode="pan",t.pan0={x:Kt(u.pan.x,-ts().x,ts().x),y:Kt(u.pan.y,-ts().y,ts().y)};else if(!u.closed&&!u.fly&&!u.burning&&u.cover.ang>=Pt&&Math.abs(e)>Math.abs(n)&&!u.turn){let s=t.L0?t.L0.x<0?-1:1:e>0?-1:1;s>0&&e<0||s<0&&e>0?s<0&&u.spread===0?(Ra(),t.mode="none"):t.mode=J0(s)?"turn":"none":t.mode=u.view.side?"slide":"none"}else!u.closed&&u.view.side&&n>0&&Math.abs(n)>Math.abs(e)*1.3&&!u.fly&&!u.burning?t.mode="down":t.mode="none";if(t.mode==="pan"){let s=u.canvas.clientWidth||innerWidth,r=u.camera,o=Math.tan(r.fov*Pt/360)*r.aspect,a=2*o*(ef()/u.zoom)/s,l=ts();u.pan={x:Kt(t.pan0.x-e*a,-l.x,l.x),y:Kt(t.pan0.y+n*a,-l.y,l.y)},t.over={x:t.pan0.x-e*a-u.pan.x,y:t.pan0.y+n*a-u.pan.y,mpp:a},Vn(!0);return}if(t.mode==="poke"){let s=qd(i.clientX,i.clientY);s&&(u.poker.goal=s);return}if(t.mode==="lift"&&u.lifting){let s=u.canvas.clientWidth||innerWidth,r=.9/s,o=u.book.grp,a=new N(1,0,0),l=new N(0,1,0);o.position.copy(u.lifting.base).addScaledVector(a,e*r*.45).addScaledVector(l,Math.max(-.02,-n*r*.5)+.03).add(new N(0,0,.06)),o.quaternion.copy(tf().q),o.rotateX(Kt(-n/600,-.2,.5)),o.rotateY(Kt(e/900,-.3,.3))}if(t.mode==="turn"&&u.turn){let s=Pa(i.clientX,i.clientY),r,o=u.canvas.clientWidth||innerWidth;u.view.side?r=u.turn.dir>0?Kt(-e/(o*.75),0,1)*Pt:Pt-Kt(e/(o*.75),0,1)*Pt:s?r=Math.acos(Kt(s.x/(_e.pw*.92),-1,1)):r=u.turn.dir>0?Kt(-e/200,0,1)*Pt:Pt-Kt(e/200,0,1)*Pt,u.turn.theta=Kt(r,0,Pt),u.turn.target=null,jd(u.turn.theta)}}function V0(i){if(u.touches.delete(i.pointerId),u.pinch){if(u.touches.size===0){if(u.pinch.zoomed){let d=ts();u.pan={x:Kt(u.pan.x,-d.x,d.x),y:Kt(u.pan.y,-d.y,d.y)},u.hooks.onZoom&&u.hooks.onZoom(u.zoom,u.pan)}u.pinch=null}return}let t=u.ptr;if(!t||t.id!==i.pointerId)return;if(u.ptr=null,clearTimeout(t.hold),t.mode==="rip"){og();return}let e=t.hist,n=e[e.length-1],s=e[0],r=e.length>1?Math.max(1,n[2]-s[2]):1,o=e.length>1?(n[0]-s[0])/r:0,a=e.length>1?(n[1]-s[1])/r:0;if(t.mode==="poke"){u.poking=!1;return}if(t.mode==="ball"){a<-.4&&i.timeStamp-n[2]<220&&lg(o,a);return}if(t.mode==="lift"){let d=u.canvas.clientWidth||innerWidth;a<-.4&&i.timeStamp-n[2]<220?eg(o,a):(u.lifting=null,co(.35,.03));return}if(t.mode==="turn"&&u.turn){let d=u.turn,p=d.dir>0,m=p?d.theta>Pt/2||o<-.25:d.theta<Pt/2||o>.25;p&&o>.25&&(m=!1),!p&&o<-.25&&(m=!1),d.target=p?m?Pt:0:m?0:Pt;return}if(t.mode==="pan"){u.hooks.onZoom&&u.hooks.onZoom(u.zoom,u.pan);let d=t.over;if(!d)return;d.x/d.mpp>70?ro(1):d.x/d.mpp<-70?ro(-1):d.y/d.mpp>90&&Math.abs(d.x/d.mpp)<40&&Nn(0);return}if(t.mode==="down"){i.clientY-t.y0>60&&Nn(0);return}if(t.mode==="slide"){let d=i.clientX-t.x0;d<-50&&u.view.side<0&&mh(u.spread)?Nn(1):d>50&&u.view.side>0&&u.spread>0&&Nn(-1);return}if(t.mode!=="pending"||performance.now()-t.t0>400)return;if(!u.fly&&!u.toss&&DS(i.clientX,i.clientY)){Kn(!u.poker.held);return}if(u.rip||u.poker.held&&!u.burning||u.toss)return;if(u.grounded){zd(i.clientX,i.clientY)&&(u.grounded=null,Ie(""),co(.8,.35));return}if(u.ashes){u.hooks.onTap&&u.hooks.onTap();return}if(u.burning){zd(i.clientX,i.clientY)&&ng();return}if(u.soaking){zd(i.clientX,i.clientY)&&dg();return}if(u.fly)return;let l=Pa(i.clientX,i.clientY),c=Zd(l);if(u.closed||u.cover.target<Pt){c?K0():u.hooks.onTap&&u.hooks.onTap();return}if(u.cover.ang<Pt)return;if(!u.view.side){if(!c){u.hooks.onTap&&u.hooks.onTap();return}if(l.x>_e.pw*.62)return ro(1);if(l.x<-_e.pw*.62)return ro(-1);Nn(l.x<0?u.spread>0?-1:1:mh(u.spread)?1:-1);return}if(!c){Nn(0);return}let h=u.canvas.getBoundingClientRect(),f=(i.clientX-h.left)/h.width;f>.72?ro(1):f<.28?ro(-1):u.hooks.onTap&&u.hooks.onTap()}function ZS(i){if(!u||!u.active)return;u.raf=requestAnimationFrame(nf);let t=Math.min(.05,(i-(u.last||i))/1e3);u.last=i,u.time+=t;let e=u.room,n=u.time,s=u.book;if(u.env==="rain")u.garden.update(n,t,u.camera),s.lamp.intensity=Aa.rain.lamp[1],s.glow.intensity=Aa.rain.glow[1];else{for(let c of e.flames)c.material.uniforms.T.value=n;for(let c of e.bookFlames)c.material.uniforms.T.value=n*1.2;e.ember.material.uniforms.T.value=n;let r=.82+.1*Math.sin(n*7.3)+.06*Math.sin(n*13.1+1)+.05*Math.sin(n*2.3),o=1+u.flare*.7;e.fire.intensity=11*r*o,e.fire2.intensity=1.2*(1.6-r),e.halo.material.opacity=(.32+.12*r)*o,e.logMat.emissiveIntensity=.9+.5*Math.sin(n*1.7)*Math.sin(n*.9),e.fire.position.x=Math.sin(n*3.1)*.03,s.lamp.intensity=.55+.35*r,s.glow.intensity=(1.1+.6*(r-.82)*5)*o;let a=.27+.05*r;for(let c of u.mats)c.emissiveIntensity=a;let l=e.embers.geometry.attributes.position;e.ev.forEach((c,h)=>{c.life+=t,c.life>c.max&&(c.life=0,c.max=1.2+Math.random()*2.2,c.x=(Math.random()-.5)*.5,c.y=e.gy+.1,c.z=e.fz+(Math.random()-.5)*.2,c.vx=(Math.random()-.5)*.05,c.vy=.25+Math.random()*.35+u.flare*.3),c.vx+=Math.sin(n*3+h)*.08*t,c.x+=c.vx*t,c.y+=c.vy*t;let f=c.y<ne.y0+ne.h+.3;l.setXYZ(h,c.x,f?c.y:-10,c.z)}),l.needsUpdate=!0}if(u.ash.visible&&(u.ashGlow=Math.max(0,(u.ashGlow||0)-t/9),u.ash.material.emissiveIntensity=u.ashGlow*u.ashGlow*(1.1+.35*Math.sin(n*5.3)*Math.sin(n*2.1))),fS(t),AS(t),LS(t),Q0(t),vS(t),yS(t),OS(t),HS(t),WS(t),_S(t),qS(t),u.grounded&&(u.book.grp.quaternion.slerp(u.grounded.q,Math.min(1,t*6)),u.time-u.grounded.t>.7&&(u.grounded=null,Ie(""),u.watch=null,co(.75,.4))),u.renderer.render(u.scene,u.camera),!u.checked){u.checked=!0;let r=u.renderer.getContext();if(r.isContextLost&&r.isContextLost())throw new Error("3D graphics are unavailable right now")}}function nf(i){try{ZS(i)}catch(t){u&&(u.active=!1,cancelAnimationFrame(u.raf)),u&&u.hooks.onError&&u.hooks.onError(t)}}function $S(i,t,e={}){if(u){u.hooks=t;return}let n=document.createElement("canvas");n.className="fside",i.prepend(n),n.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none";let s=document.createElement("div");s.className="fslabel",s.style.cssText="position:absolute;left:0;right:0;margin:auto;width:max-content;max-width:86%;bottom:calc(env(safe-area-inset-bottom) + 96px);padding:9px 15px;border-radius:18px;background:rgba(30,16,8,.72);color:#ffd9a8;font:600 14px -apple-system,system-ui,sans-serif;text-align:center;pointer-events:none;opacity:0;transition:opacity .3s;z-index:2;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)",i.append(s);let r=new Hr({canvas:n,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio||1,2)),r.outputColorSpace=Ee,r.toneMapping=Ws,r.toneMappingExposure=1.25;let o=new Oi;o.background=new vt(459779),o.fog=new Ls(459779,5,11);let a=new ln(60,1,.02,30);u={canvas:n,label:s,renderer:r,scene:o,camera:a,hooks:t,active:!1,time:0,num:0,spread:0,page:0,view:{side:0},cache:new Map,mats:[],lift:{l:.002,r:.002,T:.01},first:0,turn:null,ptr:null,touches:new Map,pinch:null,cover:{ang:Pt,target:Pt},ashes:!1,bookFire:0,bookVel:new N,bookSpin:0,poking:!1,fireSpot:new N,closed:!1,closing:!1,fly:null,burning:null,lifting:null,flare:0,burnL:0,watch:null,toss:null,grounded:null,zoom:1,pan:{x:0,y:0},rip:null,balls:[],ballHeld:null,ballFlare:0,stale:new Map,soaking:null,wetL:0,crinkle:0},u.blank=Ud(""),u.endpaper=Ud("Ex Libris"),u.loadingTex=Ud("\u2026"),u.assetBase=e.assetBase||"assets/",u.env="fire",u.fireGrp=new Me,o.add(u.fireGrp),u.room=eS(u.fireGrp,u.assetBase),u.room.bookFlames=[0,1].map(l=>{let c=new nt(new $t(.38,.5),Jd(7.3+l*2.1));return c.rotation.y=l?.5:-.4,c.visible=!1,c.renderOrder=3,u.fireGrp.add(c),c}),u.lap=nS(o),u.book=rS(o),u.stubs=u.book.stubs,u.stubTex=new Map,u.tornNow=new Set,u.poker=BS(u.fireGrp),u.ash=xS(),s.addEventListener("click",l=>{l.stopPropagation(),u.labelAct&&u.labelAct()}),u.mats=[u.book.left.material,u.book.right.material,u.book.turnF.material,u.book.turnB.material],n.addEventListener("pointerdown",XS),n.addEventListener("pointermove",YS),n.addEventListener("pointerup",V0),n.addEventListener("pointercancel",V0),addEventListener("resize",()=>setTimeout(mg,60)),document.addEventListener("visibilitychange",()=>{u.active&&(document.hidden?(cancelAnimationFrame(u.raf),u.raf=0):(u.last=0,u.raf=requestAnimationFrame(nf)))})}function mg(){if(!u)return;let i=u.canvas.clientWidth||innerWidth,t=u.canvas.clientHeight||innerHeight;u.renderer.setSize(i,t,!1),u.camera.aspect=i/t,u.camera.fov=Kt(2*Math.atan(Math.tan(18*Pt/180)/u.camera.aspect)*180/Pt,40,72),u.camera.updateProjectionMatrix(),Vn(!0)}function JS(i){if(!u)return;if(u.rip){for(let r of u.rip.own)r.dispose();xh()}ag();for(let[,r]of u.cache)r.tex&&r.tex.dispose(),r.old&&r.old.dispose();u.cache.clear();for(let[,r]of u.stale)r.dispose();u.stale.clear(),Y0();for(let[,r]of u.stubTex)r.t&&r.t.dispose();u.stubTex=new Map,u.tornNow=new Set,VS(i.env),u.soaking=null,u.num=i.num,u.first=i.skipFirst&&i.num>2?1:0,u.turn=null,u.fly=null,u.burning=null,u.lifting=null,u.toss=null,u.grounded=null,u.flare=0,u.watch=null,Ie(""),u.zoom=Kt(i.zoom||1,Wd,hg),u.pan=i.pan?{x:+i.pan.x||0,y:+i.pan.y||0}:{x:0,y:1},u.cover.ang=u.cover.target=Pt,u.closed=!1,u.closing=!1,u.ashes=!1,u.bookFire=0,u.bookVel.set(0,0,0),u.bookSpin=0,u.poking=!1,u.poker.held=!0,Kn(!1),u.ash.visible=!1,u.viewBefore=0,u.hooks.sfx&&u.hooks.sfx("fireLevel",0),u.book.grp.visible=!0,u.book.grp.scale.setScalar(1);let t=i.ratio&&i.ratio>.8&&i.ratio<2?i.ratio:1.47;_e.ph=_e.pw*t;for(let r of[u.book.left,u.book.right])r.geometry.dispose(),r.geometry=W0(r===u.book.left?-1:1);let e=new $t(_e.pw,_e.ph,32,10),n=e.clone(),s=n.attributes.uv;for(let r=0;r<s.count;r++)s.setX(r,1-s.getX(r));u.book.turnF.geometry.dispose(),u.book.turnB.geometry.dispose(),u.book.turnF.geometry=e,u.book.turnB.geometry=n,X0(),oS(),uo(Z0(i.page||0)),u.view.side=i.close?yh(i.page||0):0,u.touches.clear(),u.pinch=null,mS(),u.canvas.style.display="block",u.active=!0,mg(),Q0(0),u.last=0,u.checked=!1,cancelAnimationFrame(u.raf),u.raf=requestAnimationFrame(nf)}function KS(){if(u){u.burning&&!u.burning.ash&&ng(),u.soaking&&dg(),u.poker.held&&Kn(!1),u.ptr&&clearTimeout(u.ptr.hold);for(let i of u.balls){let t=i.burn!=null?"burned":i.sog!=null?"soggy":null;t&&u.hooks.onPageFate&&u.hooks.onPageFate(i.leaf,t)}if(ag(),u.rip){let i=u.rip;(i.phase==="free"||i.phase==="crumple")&&u.hooks.onPageFate&&u.hooks.onPageFate(i.leaf,"crumpled");for(let t of i.own)t.dispose();u.active=!1,xh()}u.active=!1,cancelAnimationFrame(u.raf),u.raf=0,u.canvas.style.display="none",Ie(""),u.turn=null,u.ptr=null,u.touches.clear(),u.pinch=null,u.fly=null,u.lifting=null,u.toss=null,u.grounded=null}}function jS(i){if(!u||!u.active||u.turn||u.closed)return;i=Kt(i,u.first,u.num-1);let t=Z0(i);t!==u.spread&&uo(t),u.view.side&&yh(i)!==u.view.side&&(u.view.side=yh(i),Vn()),u.page=i}function QS(i){if(u){for(let[t,e]of[...u.cache]){if(i&&!i.includes(t))continue;let n=e.tex||e.old;if(e.tex&&e.old&&e.old.dispose(),n){let s=u.stale.get(t);s&&s!==n&&s.dispose(),u.stale.set(t,n)}u.cache.delete(t)}for(let t of u.mats)t.userData.p!=null&&In(t,t.userData.p);for(let[t,e]of[...u.stale])u.cache.has(t)||(e.dispose(),u.stale.delete(t))}}function tT(i){u&&(u.view.side=i,Vn(),vh())}function eT(){return u&&{env:u.env,soaking:!!u.soaking,wet:u.wetL,crinkle:u.crinkle,rip:u.rip&&{phase:u.rip.phase,k:u.rip.k,p:u.rip.p},balls:u.balls.map(i=>({p:i.p,held:i.held,sog:i.sog,moving:!!i.v,burn:i.burn,x:+i.m.position.x.toFixed(3),y:+i.m.position.y.toFixed(3),z:+i.m.position.z.toFixed(3)})),spread:u.spread,page:u.page,side:u.view.side,turning:!!u.turn,num:u.num,closed:u.closed,cover:u.cover.ang,burning:!!u.burning,burn:u.burnL,flying:!!u.fly,tossing:!!u.toss,grounded:!!u.grounded,zoom:u.zoom,pan:u.pan,held:u.poker.held,ashes:u.ashes,first:u.first}}function nT(){return!!(u&&u.active)}function iT(i,t){let e=u.book.grp;e.updateMatrixWorld();let n=e.localToWorld(new N(i,t,.003)).project(u.camera),s=u.canvas.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}function sT(i=0,t=-2){u&&u.closed&&eg(i,t)}function rT(i,t,e){if(!u)return;let n=qd(i,t);n&&(u.poker.goal=n),u.poking=e!=="up"}function oT(){Kn(!0)}function aT(i){u&&(u.burnL=i)}function lT(){let i=u.poker.stand.localToWorld(new N(0,.36,0)).project(u.camera),t=u.canvas.getBoundingClientRect();return{x:t.left+(i.x+1)/2*t.width,y:t.top+(1-i.y)/2*t.height}}function cT(i=0,t=-2){u&&lg(i,t)}function hT(i){u&&(u.wetL=i,u.crinkle=Math.max(u.crinkle,i),Qd())}function uT(){u&&Ra()}window.Lib3D=Ld;window.Fireside=sf;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
